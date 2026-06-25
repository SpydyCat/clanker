import Phaser from "phaser";

const MAX_HEALTH = 3;

/**
 * Colour of each tile depending on remaining health.
 * index 0 = full health (fresh brown), index 2 = one hit left (very dark).
 */
const HEALTH_COLORS: number[] = [0x5c3d1e, 0x3d2510, 0x251408];

/** The uninjured blue used by the player rectangle (mirrored from Player.ts). */
const PLAYER_BLUE = 0x46c0ff;

/**
 * DebrisBlock represents one destructible obstacle cluster on the map.
 * Each block spans a rectangular tile region; every tile gets its own static
 * physics body so the player is correctly blocked from all angles.
 *
 * On taking damage the tiles flash orange and then darken.
 * When health reaches zero the tiles are removed from the physics group and
 * the `onDie` callback fires (used by TutorialScene to spawn a scrap pickup).
 */
export class DebrisBlock {
  readonly centerX: number;
  readonly centerY: number;

  private health = MAX_HEALTH;
  private readonly tiles: Phaser.GameObjects.Rectangle[] = [];
  private readonly label: Phaser.GameObjects.Text;
  private readonly scene: Phaser.Scene;
  private readonly solidGroup: Phaser.Physics.Arcade.StaticGroup;
  private readonly onDie: (x: number, y: number) => void;

  constructor(
    scene: Phaser.Scene,
    c0: number,
    c1: number,
    r0: number,
    r1: number,
    tileSize: number,
    solidGroup: Phaser.Physics.Arcade.StaticGroup,
    onDie: (x: number, y: number) => void
  ) {
    this.scene      = scene;
    this.solidGroup = solidGroup;
    this.onDie      = onDie;

    // Visual centre of the whole block (used for proximity checks)
    this.centerX = ((c0 + c1 + 1) * tileSize) / 2;
    this.centerY = ((r0 + r1 + 1) * tileSize) / 2;

    // One Rectangle + static body per tile
    for (let r = r0; r <= r1; r++) {
      for (let c = c0; c <= c1; c++) {
        const x = c * tileSize + tileSize / 2;
        const y = r * tileSize + tileSize / 2;
        const rect = scene.add.rectangle(x, y, tileSize, tileSize, HEALTH_COLORS[0]);
        solidGroup.add(rect);
        this.tiles.push(rect);
      }
    }
    solidGroup.refresh();

    // "debris" label just above the block — removed when the block breaks
    this.label = scene.add
      .text(this.centerX, r0 * tileSize - 2, "debris", {
        fontFamily: "monospace",
        fontSize: "10px",
        color: "#c87020",
      })
      .setOrigin(0.5, 1);
  }

  get isAlive(): boolean {
    return this.health > 0;
  }

  /**
   * Apply one hit. Flashes the tiles orange, then settles to the
   * appropriate damage colour. On the last hit the block is destroyed
   * and `onDie` is called with the block's world-space centre.
   */
  hit(): void {
    if (!this.isAlive) return;
    this.health--;

    // Orange flash immediately
    for (const t of this.tiles) t.setFillStyle(0xffa040);

    if (this.health === 0) {
      // Brief flash then remove
      this.scene.time.delayedCall(120, () => this.die());
    } else {
      // Settle to the darker damage colour after the flash
      const colorIdx = MAX_HEALTH - this.health; // 1 → darker, 2 → darkest
      this.scene.time.delayedCall(90, () => {
        if (!this.isAlive) return; // a second hit landed during the flash window
        for (const t of this.tiles) {
          t.setFillStyle(HEALTH_COLORS[Math.min(colorIdx, HEALTH_COLORS.length - 1)]);
        }
      });
    }
  }

  private die(): void {
    for (const t of this.tiles) {
      this.solidGroup.remove(t, true, true); // removes from scene + destroys
    }
    this.solidGroup.refresh();
    this.label.destroy();
    this.onDie(this.centerX, this.centerY);
  }
}

// Re-export so callers that flash the player can use the canonical colour.
export { PLAYER_BLUE };
