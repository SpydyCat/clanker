import Phaser from "phaser";
import { Player } from "../entities/Player.js";
import { Scrap } from "../entities/Scrap.js";
import { DebrisBlock } from "../entities/DebrisBlock.js";
import { RecyclingMachine } from "../entities/RecyclingMachine.js";
import { Printer3D } from "../entities/Printer3D.js";
import { Elevator } from "../entities/Elevator.js";
import { GridInventory } from "../systems/GridInventory.js";
import { EquipmentLoadout } from "../systems/EquipmentLoadout.js";
import { RecyclerInterface } from "../ui/RecyclerInterface.js";
import { PrinterInterface } from "../ui/PrinterInterface.js";
import { InventoryModal } from "../ui/InventoryModal.js";
import {
  TILE_SIZE,
  MAP_COLS,
  MAP_ROWS,
  TUTORIAL_MAP,
  TOP_ARM,
  BOTTOM_ARM,
  OBSTACLE_BLOCKS,
  PLAYER_SPAWN,
  WASD_HINT_POS,
  ATTACK_HINT_POS,
  SCRAP_SPAWN,
  RECYCLER_BLOCK,
  PRINTER_BLOCK,
  PRINTER_DOOR,
  ELEVATOR_BLOCK,
  ELEVATOR_DOOR,
} from "../data/tutorialMap.js";

// ── Palette ───────────────────────────────────────────────────────────────────
const COL_FLOOR    = 0x0d1117;  // near-black floor
const COL_GRID     = 0x161e28;  // very subtle tile grid
const COL_WALL     = 0x253040;  // dark blue-grey perimeter wall
const COL_PICKUP   = "#e0c060"; // warm yellow pickup prompt
const COL_MACHINE  = "#6fe0a0"; // green recycler prompt
const COL_PRINTER  = "#bcd0ff"; // blue printer prompt
const COL_ELEVATOR = "#cdd8ec"; // brushed-steel elevator prompt

/** How close (px) the player must be to trigger the pickup prompt. */
const PICKUP_RANGE = TILE_SIZE * 1.5;

/** How close (px) the player must be to interact with the recycler. */
const RECYCLER_RANGE = TILE_SIZE * 3;

/** How close (px) the player must be to the printer door to enter. */
const ENTER_RANGE = TILE_SIZE * 1.8;

/** Player must be within this radius of a debris block to hit it. */
const ATTACK_RANGE = TILE_SIZE * 3.5;

/** Click must land within this radius of a block centre to register a hit. */
const CLICK_RANGE  = TILE_SIZE * 2.5;

/**
 * TutorialScene — L-shaped tromino level used to develop and demo mechanics.
 *
 * Current features:
 *  - WASD movement with physics collision against walls and debris crates.
 *  - Three 2×2 obstacle blocks labelled "debris" in world-space.
 *  - One piece of Scrap Metal on the floor.
 *  - [E] pickup binding: walk near the scrap and press E to add it to inventory.
 *  - Live inventory HUD fixed to the top-left corner.
 */
export class TutorialScene extends Phaser.Scene {
  private player!: Player;
  private scraps: Scrap[] = [];
  private debrisBlocks: DebrisBlock[] = [];
  private solidGroup!: Phaser.Physics.Arcade.StaticGroup;
  private recycler!: RecyclingMachine;
  private recyclerUI!: RecyclerInterface;
  private printer!: Printer3D;
  private printerUI!: PrinterInterface;
  private elevator!: Elevator;
  private inventoryModal!: InventoryModal;
  private inventory!: GridInventory;
  private loadout!: EquipmentLoadout;
  private pickupPrompt!: Phaser.GameObjects.Text;
  private recyclerPrompt!: Phaser.GameObjects.Text;
  private printerPrompt!: Phaser.GameObjects.Text;
  private elevatorPrompt!: Phaser.GameObjects.Text;
  private interactKey!: Phaser.Input.Keyboard.Key;
  private recycleKey!: Phaser.Input.Keyboard.Key;
  private scrollUpKey!: Phaser.Input.Keyboard.Key;
  private scrollDownKey!: Phaser.Input.Keyboard.Key;
  private pageLeftKey!: Phaser.Input.Keyboard.Key;
  private pageRightKey!: Phaser.Input.Keyboard.Key;
  private inventoryKey!: Phaser.Input.Keyboard.Key;
  private rotateInventoryKey!: Phaser.Input.Keyboard.Key;

  constructor() {
    super("TutorialScene");
  }

  create(): void {
    const mapW = MAP_COLS * TILE_SIZE;  // 896
    const mapH = MAP_ROWS * TILE_SIZE;  // 864

    this.physics.world.setBounds(0, 0, mapW, mapH);
    this.inventory = new GridInventory(8, 6);
    this.loadout = new EquipmentLoadout();

    // ── Floor fill (two overlapping rects trace the L-shape) ──────────────────
    this.drawFloor();

    // ── Subtle tile grid (clipped to each arm) ────────────────────────────────
    this.drawGrid();

    // ── "WASD TO MOVE" painted on the floor, below player spawn ──────────────
    this.add
      .text(WASD_HINT_POS.x, WASD_HINT_POS.y, "WASD  TO  MOVE", {
        fontFamily: "monospace",
        fontSize: "20px",
        color: "#1c3a50",
      })
      .setOrigin(0, 0.5);
    // ── “LEFT CLICK TO ATTACK” below the debris block ──────────────────────────
    this.add
      .text(ATTACK_HINT_POS.x, ATTACK_HINT_POS.y, "LEFT CLICK TO ATTACK", {
        fontFamily: "monospace",
        fontSize: "12px",
        color: "#1c3a50",
      })
      .setOrigin(0.5, 0);
    // ── Walls + obstacle crates (static physics) ──────────────────────────────
    this.solidGroup = this.physics.add.staticGroup();
    this.buildTiles(this.solidGroup);

    // ── Destructible debris blocks (own their tiles + labels) ──────────────────
    this.buildDebrisBlocks();

    // ── "debris" labels above each obstacle block (world-space dev markers) ───

    // ── Scrap Metal pickup ─────────────────────────────────────────────────────
    // Floating prompt: repositions each frame to the nearest active scrap.
    this.pickupPrompt = this.add
      .text(0, 0, "[E] pick up  Scrap Metal", {
        fontFamily: "monospace",
        fontSize: "11px",
        color: COL_PICKUP,
      })
      .setOrigin(0.5, 1)
      .setDepth(50)
      .setVisible(false);

    this.spawnScrap(
      SCRAP_SPAWN.col * TILE_SIZE + TILE_SIZE / 2,
      SCRAP_SPAWN.row * TILE_SIZE + TILE_SIZE / 2
    );

    // ── Recycling machine (3×3 tiles, bottom-left corner) ─────────────────────
    const recSize = (RECYCLER_BLOCK.c1 - RECYCLER_BLOCK.c0 + 1) * TILE_SIZE;
    const recX = ((RECYCLER_BLOCK.c0 + RECYCLER_BLOCK.c1 + 1) * TILE_SIZE) / 2;
    const recY = ((RECYCLER_BLOCK.r0 + RECYCLER_BLOCK.r1 + 1) * TILE_SIZE) / 2;
    this.recycler = new RecyclingMachine(this, recX, recY, recSize);

    this.add
      .text(recX, RECYCLER_BLOCK.r0 * TILE_SIZE - 6, "recycle the scrap metal.", {
        fontFamily: "monospace",
        fontSize: "11px",
        color: COL_MACHINE,
      })
      .setOrigin(0.5, 1);

    this.recyclerPrompt = this.add
      .text(recX, RECYCLER_BLOCK.r0 * TILE_SIZE - 22, "[E] use  Recycling Matrix", {
        fontFamily: "monospace",
        fontSize: "11px",
        color: COL_MACHINE,
      })
      .setOrigin(0.5, 1)
      .setVisible(false);

    // ── 3D Printer (9×6 tiles, bottom-right corner) ───────────────────────────
    this.printer = new Printer3D(
      this, PRINTER_BLOCK, PRINTER_DOOR, TILE_SIZE, this.solidGroup
    );

    this.printerPrompt = this.add
      .text(this.printer.doorX, this.printer.doorY - TILE_SIZE, "[E] enter  3D Printer", {
        fontFamily: "monospace",
        fontSize: "11px",
        color: COL_PRINTER,
      })
      .setOrigin(0.5, 1)
      .setDepth(50)
      .setVisible(false);

    // ── Elevator (3×4 tiles, top arm) ─ rides down to the open world ────────
    this.elevator = new Elevator(
      this, ELEVATOR_BLOCK, ELEVATOR_DOOR, TILE_SIZE, this.solidGroup
    );

    this.elevatorPrompt = this.add
      .text(this.elevator.doorX, this.elevator.doorY + TILE_SIZE, "[E] ride  Elevator → New Strausburg", {
        fontFamily: "monospace",
        fontSize: "11px",
        color: COL_ELEVATOR,
      })
      .setOrigin(0.5, 0)
      .setDepth(50)
      .setVisible(false);

    // ── Player (rendered last = topmost) ─────────────────────────────────────
    const spawnX = PLAYER_SPAWN.col * TILE_SIZE + TILE_SIZE / 2;
    const spawnY = PLAYER_SPAWN.row * TILE_SIZE + TILE_SIZE / 2;
    this.player = new Player(this, spawnX, spawnY);

    this.physics.add.collider(this.player, this.solidGroup);
    this.physics.add.collider(this.player, this.recycler);

    // ── Camera ────────────────────────────────────────────────────────────────
    const cam = this.cameras.main;
    cam.setBounds(0, 0, mapW, mapH);
    cam.startFollow(this.player, true, 0.12, 0.12);

    // ── Keyboard ──────────────────────────────────────────────────────────────
    // Non-null assertion is safe: always in a browser keyboard context.
    const keyboard = this.input.keyboard!;
    this.interactKey = keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);
    this.recycleKey  = keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.R);
    this.scrollUpKey   = keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.UP);
    this.scrollDownKey = keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.DOWN);
    this.pageLeftKey   = keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT);
    this.pageRightKey  = keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT);
    this.inventoryKey = keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.TAB);
    this.rotateInventoryKey = keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.R);

    // Left-click = attack
    this.input.on("pointerdown", (pointer: Phaser.Input.Pointer) => {
      if (
        pointer.leftButtonDown()
        && !this.recyclerUI.isOpen
        && !this.printerUI.isOpen
        && !this.inventoryModal.isOpen
      ) {
        this.handleAttack(pointer);
      }
    });

    // ── HUD (fixed to screen) ─────────────────────────────────────────────────
    this.add
      .text(12, 12, "CLANKER  ·  Tutorial", {
        fontFamily: "monospace",
        fontSize: "14px",
        color: "#5a7a8a",
      })
      .setScrollFactor(0)
      .setDepth(202);

    // TAB modal inventory (drag + rotate), hidden by default
    this.inventoryModal = new InventoryModal(this, this.inventory);

    // ── Recycling interface (modal overlay, hidden until opened) ──────────────
    this.recyclerUI = new RecyclerInterface(this, this.inventory);

    // ── Printer interface (crafting + character customization) ────────────────
    this.printerUI = new PrinterInterface(
      this,
      this.inventory,
      this.loadout,
      () => this.refreshInventoryHud()
    );
  }

  update(_time: number, delta: number): void {
    if (
      Phaser.Input.Keyboard.JustDown(this.inventoryKey)
      && !this.recyclerUI.isOpen
      && !this.printerUI.isOpen
    ) {
      this.inventoryModal.toggle();
    }

    if (this.inventoryModal.isOpen) {
      this.player.stop();
      if (Phaser.Input.Keyboard.JustDown(this.rotateInventoryKey)) {
        if (this.inventoryModal.rotateSelected()) this.refreshInventoryHud();
      }
      return;
    }

    // While the recycler UI is open it captures input as a modal.
    if (this.recyclerUI.isOpen) {
      this.player.stop();
      if (Phaser.Input.Keyboard.JustDown(this.recycleKey)) {
        this.recyclerUI.recycle();
        this.refreshInventoryHud();
      }
      if (Phaser.Input.Keyboard.JustDown(this.interactKey)) {
        this.recyclerUI.hide();
      }
      return;
    }

    // While the printer UI is open it captures input as a modal.
    if (this.printerUI.isOpen) {
      this.player.stop();
      if (Phaser.Input.Keyboard.JustDown(this.scrollUpKey)) {
        this.printerUI.scrollCraft(-1);
      }
      if (Phaser.Input.Keyboard.JustDown(this.scrollDownKey)) {
        this.printerUI.scrollCraft(1);
      }
      if (Phaser.Input.Keyboard.JustDown(this.pageLeftKey)) {
        this.printerUI.prevPage();
      }
      if (Phaser.Input.Keyboard.JustDown(this.pageRightKey)) {
        this.printerUI.nextPage();
      }
      if (Phaser.Input.Keyboard.JustDown(this.interactKey)) {
        this.printerUI.hide();
      }
      return;
    }

    this.player.update(delta);
    if (this.checkPickup()) return;
    if (this.checkRecycler()) return;
    if (this.checkPrinter()) return;
    this.checkElevator();
  }

  // ── Pickup logic ──────────────────────────────────────────────────────────

  /**
   * Find the nearest active scrap in range, show the floating prompt above it,
   * and pick it up on E. Returns true if E was consumed (so checkRecycler skips).
   */
  private checkPickup(): boolean {
    let nearest: Scrap | undefined;
    let nearestDist = Infinity;
    for (const s of this.scraps) {
      if (!s.active) continue;
      const d = Phaser.Math.Distance.Between(this.player.x, this.player.y, s.x, s.y);
      if (d < PICKUP_RANGE && d < nearestDist) { nearest = s; nearestDist = d; }
    }

    if (!nearest) {
      this.pickupPrompt.setVisible(false);
      return false;
    }

    this.pickupPrompt.setPosition(nearest.x, nearest.y - 26).setVisible(true);

    if (Phaser.Input.Keyboard.JustDown(this.interactKey)) {
      this.inventory.add(nearest.itemId);
      nearest.destroy();
      this.pickupPrompt.setVisible(false);
      this.refreshInventoryHud();
      return true;
    }
    return false;
  }

  /** Show the recycler prompt when near; open the interface on E. */
  private checkRecycler(): boolean {
    const dist = Phaser.Math.Distance.Between(
      this.player.x,   this.player.y,
      this.recycler.x, this.recycler.y
    );
    const inRange = dist <= RECYCLER_RANGE;
    this.recyclerPrompt.setVisible(inRange);

    if (inRange && Phaser.Input.Keyboard.JustDown(this.interactKey)) {
      this.recyclerPrompt.setVisible(false);
      this.recyclerUI.show();
      return true;
    }
    return false;
  }

  /** Show the printer-door prompt when near; enter the interface on E. */
  private checkPrinter(): boolean {
    const dist = Phaser.Math.Distance.Between(
      this.player.x, this.player.y,
      this.printer.doorX, this.printer.doorY
    );
    const inRange = dist <= ENTER_RANGE;
    this.printerPrompt.setVisible(inRange);

    if (inRange && Phaser.Input.Keyboard.JustDown(this.interactKey)) {
      this.printerPrompt.setVisible(false);
      this.printerUI.show();
      return true;
    }
    return false;
  }

  /** Show the elevator-door prompt when near; ride to the open world on E. */
  private checkElevator(): boolean {
    const dist = Phaser.Math.Distance.Between(
      this.player.x, this.player.y,
      this.elevator.doorX, this.elevator.doorY
    );
    const inRange = dist <= ENTER_RANGE;
    this.elevatorPrompt.setVisible(inRange);

    if (inRange && Phaser.Input.Keyboard.JustDown(this.interactKey)) {
      this.elevatorPrompt.setVisible(false);
      this.player.stop();
      this.cameras.main.fadeOut(350, 0, 0, 0);
      this.cameras.main.once(
        Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE,
        () => this.scene.start("WorldScene")
      );
      return true;
    }
    return false;
  }

  private refreshInventoryHud(): void {
    this.inventoryModal.refresh();
  }

  // ── Attack (left-click) ───────────────────────────────────────────────────

  /**
   * Handle a left-click attack. Shows a brief crosshair at the click world
   * position. Hits the debris block that is both closest to the click AND
   * within ATTACK_RANGE of the player.
   */
  private handleAttack(pointer: Phaser.Input.Pointer): void {
    // Visual crosshair at click world position
    const world = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
    const fx = this.add.graphics();
    fx.lineStyle(2, 0xff8040, 1);
    fx.lineBetween(world.x - 5, world.y - 5, world.x + 5, world.y + 5);
    fx.lineBetween(world.x + 5, world.y - 5, world.x - 5, world.y + 5);
    this.time.delayedCall(150, () => fx.destroy());

    // Find the debris block nearest to the click within player range
    let target: DebrisBlock | undefined;
    let closestClick = Infinity;
    for (const block of this.debrisBlocks) {
      if (!block.isAlive) continue;
      const playerDist = Phaser.Math.Distance.Between(
        this.player.x, this.player.y, block.centerX, block.centerY
      );
      if (playerDist > ATTACK_RANGE) continue;
      const clickDist = Phaser.Math.Distance.Between(
        world.x, world.y, block.centerX, block.centerY
      );
      if (clickDist < CLICK_RANGE && clickDist < closestClick) {
        target = block;
        closestClick = clickDist;
      }
    }

    if (target) {
      target.hit();
      // Player flashes orange as attack confirmation
      this.player.setFillStyle(0xff8040);
      this.time.delayedCall(80, () => this.player.setFillStyle(this.player.baseColor));
    }
  }

  // ── Spawn helpers ─────────────────────────────────────────────────────────

  /** Spawn a Scrap at world position and register it in the scraps array. */
  private spawnScrap(x: number, y: number): void {
    this.scraps.push(new Scrap(this, x, y));
  }

  /** Create DebrisBlock instances from OBSTACLE_BLOCKS map data. */
  private buildDebrisBlocks(): void {
    for (const [c0, c1, r0, r1] of OBSTACLE_BLOCKS) {
      this.debrisBlocks.push(
        new DebrisBlock(
          this, c0, c1, r0, r1, TILE_SIZE, this.solidGroup,
          (x, y) => this.spawnScrap(x, y)
        )
      );
    }
  }

  // ── Map rendering helpers ──────────────────────────────────────────────────

  /**
   * Two overlapping floor rectangles that together trace the L-shape.
   * Void tiles (outside the L) remain the HTML background colour.
   */
  private drawFloor(): void {
    const topW = (TOP_ARM.c1 + 1) * TILE_SIZE;
    const topH = (TOP_ARM.r1 + 1) * TILE_SIZE;
    this.add.rectangle(topW / 2, topH / 2, topW, topH, COL_FLOOR);

    const botX0 = BOTTOM_ARM.c0 * TILE_SIZE;
    const botY0 = BOTTOM_ARM.r0 * TILE_SIZE;
    const botW  = (BOTTOM_ARM.c1 + 1) * TILE_SIZE - botX0;
    const botH  = (BOTTOM_ARM.r1 + 1) * TILE_SIZE - botY0;
    this.add.rectangle(botX0 + botW / 2, botY0 + botH / 2, botW, botH, COL_FLOOR);
  }

  /**
   * Grid lines clipped to each arm so they don't bleed into void space.
   */
  private drawGrid(): void {
    const g = this.add.graphics();
    g.lineStyle(1, COL_GRID, 1);

    // Top arm
    const tx1 = (TOP_ARM.c1 + 1) * TILE_SIZE;
    const ty1 = (TOP_ARM.r1 + 1) * TILE_SIZE;
    for (let x = 0; x <= tx1; x += TILE_SIZE) g.lineBetween(x, 0, x, ty1);
    for (let y = 0; y <= ty1; y += TILE_SIZE) g.lineBetween(0, y, tx1, y);

    // Bottom arm right-extension only (avoids re-drawing the join overlap)
    const bx0 = (TOP_ARM.c1 + 1) * TILE_SIZE;
    const bx1 = (BOTTOM_ARM.c1 + 1) * TILE_SIZE;
    const by0 = BOTTOM_ARM.r0 * TILE_SIZE;
    const by1 = (BOTTOM_ARM.r1 + 1) * TILE_SIZE;
    for (let x = bx0; x <= bx1; x += TILE_SIZE) g.lineBetween(x, by0, x, by1);
    for (let y = by0; y <= by1; y += TILE_SIZE) g.lineBetween(bx0, y, bx1, y);
  }

  /**
   * One Rectangle + static physics body per '#' (wall) only.
   * 'O' (obstacle) tiles are skipped — DebrisBlock manages them.
   * Void ('.') and floor (' ') tiles are also skipped.
   */
  private buildTiles(solidGroup: Phaser.Physics.Arcade.StaticGroup): void {
    for (let row = 0; row < MAP_ROWS; row++) {
      for (let col = 0; col < MAP_COLS; col++) {
        const ch = TUTORIAL_MAP[row][col];
        if (ch !== "#") continue;

        const cx    = col * TILE_SIZE + TILE_SIZE / 2;
        const cy    = row * TILE_SIZE + TILE_SIZE / 2;

        const rect = this.add.rectangle(cx, cy, TILE_SIZE, TILE_SIZE, COL_WALL);
        solidGroup.add(rect);
      }
    }
    solidGroup.refresh();
  }

}
