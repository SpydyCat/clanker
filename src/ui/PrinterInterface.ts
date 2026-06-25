import Phaser from "phaser";
import type { IInventory } from "../systems/Inventory.js";
import { GridInventory } from "../systems/GridInventory.js";
import { EquipmentLoadout } from "../systems/EquipmentLoadout.js";
import {
  CRAFT_RECIPES,
  ITEM_COLORS,
  itemName,
  type CraftRecipe,
} from "../data/items.js";

// ── Panel geometry ────────────────────────────────────────────────────────────
const PW = 520;
const PH = 340;

const COLS         = 2;
const ROWS_VISIBLE = 3;
const CARD_W       = 234;  // (PW - 44px margin - 8px gap) / 2
const CARD_H       = 50;
const CARD_GAP_X   = 8;
const ROW_STEP     = CARD_H + 6;

// ── Item → compatible slot mapping ───────────────────────────────────────────
// Only the slots the android figure currently exposes (shoulders/chest/legs).
const ITEM_SLOTS: Readonly<Record<string, readonly string[]>> = {
  // Shoulders
  steel_shoulder_plate:    ["shoulders"],
  carbon_shoulder_plate:   ["shoulders"],
  tungsten_shoulder_plate: ["shoulders"],
  mounted_firearm:         ["shoulders"],
  rocket_launcher:         ["shoulders"],
  antenna:                 ["shoulders"],
  solar_panel:             ["shoulders"],
  // Chest
  steel_chest_plate:    ["chest"],
  carbon_chest_plate:   ["chest"],
  tungsten_chest_plate: ["chest"],
  battery:              ["chest"],
  big_lazer:            ["chest"],
  // Legs
  steel_leg_plate:    ["legs"],
  carbon_leg_plate:   ["legs"],
  tungsten_leg_plate: ["legs"],
  speedy_servos:      ["legs"],
  rocket_legs:        ["legs"],
};

// ── Android body-part slot definitions ───────────────────────────────────────
// dx/dy are offsets from the android centre (which is at panel-cx + 130, cy+10)
type SlotDef = { id: string; label: string; dx: number; dy: number; w: number; h: number };
const SLOT_DEFS: SlotDef[] = [
  { id: "shoulders", label: "Shoulders", dx:   0, dy: -72, w: 82, h: 22 },
  { id: "chest",     label: "Chest",     dx:   0, dy: -18, w: 44, h: 52 },
  { id: "legs",      label: "Legs",      dx:   0, dy:  48, w: 36, h: 52 },
];
// Static visual parts (head, arms) — not interactive
const ANDROID_VISUALS = [
  { dx:  0,  dy: -97, w: 30, h: 20 },   // head
  { dx: -31, dy: -18, w: 18, h: 52 },   // left upper arm
  { dx:  31, dy: -18, w: 18, h: 52 },   // right upper arm
];

// ── Colours ───────────────────────────────────────────────────────────────────
const C_SLOT_EMPTY    = 0x1a2636;
const C_SLOT_STROKE   = 0x304860;
const C_ANDROID_PART  = 0x162230;
const C_ANDROID_STROKE = 0x263848;

/**
 * PrinterInterface — two-page screen-fixed modal opened from the 3D Printer.
 *
 * Page 0 – CRAFTING : recipe list, press [1]/[2] to craft.
 * Page 1 – EQUIP    : android silhouette with drag-and-drop gear slots.
 *
 * Navigate between pages with ← / → arrow keys.
 */
export class PrinterInterface {
  private readonly scene: Phaser.Scene;
  private readonly inventory: GridInventory;
  private readonly loadout: EquipmentLoadout;

  private open = false;
  private currentPage = 0;

  // Always-visible modal chrome
  private readonly backdrop: Phaser.GameObjects.Rectangle;
  private readonly panel: Phaser.GameObjects.Rectangle;
  private readonly titleText: Phaser.GameObjects.Text;
  private readonly pageHint: Phaser.GameObjects.Text;

  // Craft-page objects
  private readonly craftHead: Phaser.GameObjects.Text;
  private craftScrollIndicator!: Phaser.GameObjects.Text;
  private craftScrollOffset = 0;
  private craftCards: Array<{ bg: Phaser.GameObjects.Rectangle; texts: Phaser.GameObjects.Text[] }> = [];
  private readonly onCraft: (() => void) | undefined;

  // Equip-page persistent objects
  private readonly equipHead: Phaser.GameObjects.Text;
  private readonly gearListHead: Phaser.GameObjects.Text;
  private readonly androidVisuals: Phaser.GameObjects.Rectangle[];
  private readonly slotRects = new Map<string, Phaser.GameObjects.Rectangle>();
  private readonly slotLabels = new Map<string, Phaser.GameObjects.Text>();

  // Equip-page dynamic (recreated on each show of equip page)
  private gearTiles: Phaser.GameObjects.Rectangle[] = [];
  private gearLabels: Phaser.GameObjects.Text[] = [];

  // Cached android centre for reposition on resize
  private aCX = 0;
  private aCY = 0;

  constructor(
    scene: Phaser.Scene,
    inventory: GridInventory,
    loadout: EquipmentLoadout,
    onCraft?: () => void
  ) {
    this.scene = scene;
    this.inventory = inventory;
    this.loadout = loadout;
    this.onCraft = onCraft;

    const cx = scene.scale.width / 2;
    const cy = scene.scale.height / 2;
    this.aCX = cx + 130;
    this.aCY = cy + 10;

    // ── Backdrop ─────────────────────────────────────────────────────────────
    this.backdrop = scene.add
      .rectangle(0, 0, scene.scale.width, scene.scale.height, 0x000000, 0.65)
      .setOrigin(0).setScrollFactor(0).setDepth(998);

    // ── Panel ─────────────────────────────────────────────────────────────────
    this.panel = scene.add
      .rectangle(cx, cy, PW, PH, 0x0b1520)
      .setStrokeStyle(2, 0x7fa0e0)
      .setScrollFactor(0).setDepth(999);

    // ── Chrome ────────────────────────────────────────────────────────────────
    this.titleText = scene.add
      .text(cx, cy - PH / 2 + 20, "3D  PRINTER", {
        fontFamily: "monospace", fontSize: "18px", color: "#bcd0ff",
      })
      .setOrigin(0.5, 0.5).setScrollFactor(0).setDepth(1000);

    this.pageHint = scene.add
      .text(cx, cy + PH / 2 - 15, "", {
        fontFamily: "monospace", fontSize: "12px", color: "#6a8aaa",
      })
      .setOrigin(0.5, 0.5).setScrollFactor(0).setDepth(1000);

    // ── Craft page ────────────────────────────────────────────────────────────
    const L = cx - PW / 2 + 22;
    const T = cy - PH / 2 + 44;
    this.craftHead = scene.add
      .text(L, T, "CRAFTING", {
        fontFamily: "monospace", fontSize: "14px", color: "#8fb0ff",
      })
      .setOrigin(0, 0).setScrollFactor(0).setDepth(1000);

    this.craftScrollIndicator = scene.add
      .text(cx, T + 26 + ROWS_VISIBLE * ROW_STEP + 4, "", {
        fontFamily: "monospace", fontSize: "11px", color: "#5a7898",
      })
      .setOrigin(0.5, 0).setScrollFactor(0).setDepth(1000);

    // ── Equip page persistent ─────────────────────────────────────────────────
    this.equipHead = scene.add
      .text(L, T, "CUSTOMIZATION", {
        fontFamily: "monospace", fontSize: "14px", color: "#8fb0ff",
      })
      .setOrigin(0, 0).setScrollFactor(0).setDepth(1000);

    this.gearListHead = scene.add
      .text(L, T + 24, "HELD GEAR  — drag to equip", {
        fontFamily: "monospace", fontSize: "11px", color: "#5a8090",
      })
      .setOrigin(0, 0).setScrollFactor(0).setDepth(1000);

    // ── Android static visuals ────────────────────────────────────────────────
    this.androidVisuals = ANDROID_VISUALS.map(p =>
      scene.add
        .rectangle(this.aCX + p.dx, this.aCY + p.dy, p.w, p.h, C_ANDROID_PART)
        .setStrokeStyle(1, C_ANDROID_STROKE)
        .setScrollFactor(0).setDepth(1000)
    );

    // ── Android slot rectangles (drop zones) ──────────────────────────────────
    for (const def of SLOT_DEFS) {
      const r = scene.add
        .rectangle(this.aCX + def.dx, this.aCY + def.dy, def.w, def.h, C_SLOT_EMPTY)
        .setStrokeStyle(1, C_SLOT_STROKE)
        .setScrollFactor(0).setDepth(1000);
      r.setInteractive({ dropZone: true });
      r.setData("slotId", def.id);
      this.slotRects.set(def.id, r);

      const lbl = scene.add
        .text(this.aCX + def.dx, this.aCY + def.dy, def.label, {
          fontFamily: "monospace", fontSize: "9px", color: "#4a6878",
        })
        .setOrigin(0.5, 0.5).setScrollFactor(0).setDepth(1001);
      this.slotLabels.set(def.id, lbl);
    }

    // ── Scene-level drag events ───────────────────────────────────────────────
    scene.input.on(
      "drag",
      (_ptr: unknown, obj: Phaser.GameObjects.Rectangle, dx: number, dy: number) => {
        if (!this.open || this.currentPage !== 1) return;
        if (!obj.getData("itemId")) return;
        obj.setPosition(dx, dy).setDepth(1005);
        const idx = this.gearTiles.indexOf(obj);
        if (idx >= 0) this.gearLabels[idx].setPosition(dx, dy).setDepth(1006);
      }
    );

    scene.input.on(
      "dragend",
      (_ptr: unknown, obj: Phaser.GameObjects.Rectangle, dropped: boolean) => {
        if (!this.open || this.currentPage !== 1) return;
        if (!obj.getData("itemId")) return;
        if (!dropped) {
          const ox = obj.getData("ox") as number;
          const oy = obj.getData("oy") as number;
          obj.setPosition(ox, oy).setDepth(1002);
          const idx = this.gearTiles.indexOf(obj);
          if (idx >= 0) this.gearLabels[idx].setPosition(ox, oy).setDepth(1003);
        }
      }
    );

    scene.input.on(
      "drop",
      (
        _ptr: unknown,
        obj: Phaser.GameObjects.Rectangle,
        dropZone: Phaser.GameObjects.Rectangle
      ) => {
        if (!this.open || this.currentPage !== 1) return;
        const itemId = obj.getData("itemId") as string | undefined;
        const slotId = dropZone.getData("slotId") as string | undefined;
        if (!itemId || !slotId) return;

        const compatible = ITEM_SLOTS[itemId]?.includes(slotId) ?? false;
        if (!compatible) {
          // snap back
          const ox = obj.getData("ox") as number;
          const oy = obj.getData("oy") as number;
          obj.setPosition(ox, oy).setDepth(1002);
          const idx = this.gearTiles.indexOf(obj);
          if (idx >= 0) this.gearLabels[idx].setPosition(ox, oy).setDepth(1003);
          return;
        }

        this.loadout.toggle(slotId, itemId, this.inventory as IInventory);
        this.showEquipPage();
      }
    );

    // ── Mouse-wheel scrolls the craft list ───────────────────────────────────
    scene.input.on(
      "wheel",
      (_ptr: unknown, _gos: unknown, _dx: number, dy: number) => {
        if (!this.open || this.currentPage !== 0) return;
        this.scrollCraft(dy > 0 ? 1 : -1);
      }
    );

    this.setModalVisible(false);
  }

  get isOpen(): boolean { return this.open; }

  show(): void {
    const cx = this.scene.scale.width / 2;
    const cy = this.scene.scale.height / 2;
    this.aCX = cx + 130;
    this.aCY = cy + 10;

    this.backdrop.setSize(this.scene.scale.width, this.scene.scale.height);
    this.panel.setPosition(cx, cy);
    this.titleText.setPosition(cx, cy - PH / 2 + 20);
    this.pageHint.setPosition(cx, cy + PH / 2 - 15);

    const L = cx - PW / 2 + 22;
    const T = cy - PH / 2 + 44;
    this.craftScrollOffset = 0;
    this.craftHead.setPosition(L, T);
    this.craftScrollIndicator.setPosition(cx, T + 26 + ROWS_VISIBLE * ROW_STEP + 4);
    this.equipHead.setPosition(L, T);
    this.gearListHead.setPosition(L, T + 24);

    this.setModalVisible(true);
    this.open = true;
    this.goToPage(this.currentPage);
  }

  hide(): void {
    this.clearGearTiles();
    this.setModalVisible(false);
    this.open = false;
  }

  nextPage(): void { this.goToPage((this.currentPage + 1) % 2); }
  prevPage(): void { this.goToPage((this.currentPage + 1) % 2); }

  craft(index: number): boolean {
    const recipe = CRAFT_RECIPES[index];
    if (!recipe || !this.canAfford(recipe)) return false;
    for (const ing of recipe.inputs) this.inventory.remove(ing.id, ing.count);
    this.inventory.add(recipe.outputId, recipe.outputCount);
    this.onCraft?.();
    if (this.currentPage === 0) this.refreshCraftPage();
    return true;
  }

  // ── Internal ──────────────────────────────────────────────────────────────

  private goToPage(page: number): void {
    this.currentPage = page;
    this.clearCraftCards();
    this.clearGearTiles();

    const isCraft = page === 0;
    this.craftHead.setVisible(isCraft);
    this.craftScrollIndicator.setVisible(isCraft);
    this.equipHead.setVisible(!isCraft);
    this.gearListHead.setVisible(!isCraft);
    this.androidVisuals.forEach(v => v.setVisible(!isCraft));
    this.slotRects.forEach(r => r.setVisible(!isCraft));
    this.slotLabels.forEach(l => l.setVisible(!isCraft));

    if (isCraft) {
      this.refreshCraftPage();
      this.pageHint.setText("[E] Close     [→] Equip Screen     ↑↓ or wheel to scroll");
    } else {
      this.showEquipPage();
      this.pageHint.setText("[E] Close     [←] Craft Screen     Drag gear to slot");
    }
  }

  private refreshCraftPage(): void {
    this.clearCraftCards();

    const cx = this.scene.scale.width / 2;
    const cy = this.scene.scale.height / 2;
    const L  = cx - PW / 2 + 22;
    const T  = cy - PH / 2 + 44;

    const totalRows = Math.ceil(CRAFT_RECIPES.length / COLS);
    const maxOffset = Math.max(0, totalRows - ROWS_VISIBLE);
    this.craftScrollOffset = Phaser.Math.Clamp(this.craftScrollOffset, 0, maxOffset);

    const colCX = [
      L + CARD_W / 2,
      L + CARD_W + CARD_GAP_X + CARD_W / 2,
    ];

    for (let slot = 0; slot < ROWS_VISIBLE * COLS; slot++) {
      const recipeIdx = this.craftScrollOffset * COLS + slot;
      if (recipeIdx >= CRAFT_RECIPES.length) continue;

      const recipe     = CRAFT_RECIPES[recipeIdx];
      const row        = Math.floor(slot / COLS);
      const col        = slot % COLS;
      const affordable = this.canAfford(recipe);

      const cardCX     = colCX[col];
      const cardCY     = T + 26 + row * ROW_STEP + CARD_H / 2;
      const bgColor    = affordable ? 0x1a2c3c : 0x0e1520;
      const strokeColor = affordable ? 0x4a7090 : 0x1e2e3c;

      const bg = this.scene.add
        .rectangle(cardCX, cardCY, CARD_W, CARD_H, bgColor)
        .setStrokeStyle(1, strokeColor)
        .setScrollFactor(0).setDepth(1001);

      if (affordable) {
        bg.setInteractive({ cursor: "pointer" });
        bg.on("pointerover", () => bg.setFillStyle(0x243848));
        bg.on("pointerout",  () => bg.setFillStyle(0x1a2c3c));
        bg.on("pointerdown", () => { this.craft(recipeIdx); });
      }

      const nameColor = affordable ? "#c8dff8" : "#3a5060";
      const costColor = affordable ? "#6090a8" : "#253040";

      const nameText = this.scene.add
        .text(
          cardCX - CARD_W / 2 + 8,
          cardCY - CARD_H / 2 + 7,
          itemName(recipe.outputId),
          { fontFamily: "monospace", fontSize: "12px", color: nameColor }
        )
        .setOrigin(0, 0).setScrollFactor(0).setDepth(1002);

      const costText = this.scene.add
        .text(
          cardCX - CARD_W / 2 + 8,
          cardCY - CARD_H / 2 + 24,
          recipe.inputs.map(ing => `${ing.count}\u00d7 ${itemName(ing.id)}`).join("  "),
          { fontFamily: "monospace", fontSize: "10px", color: costColor }
        )
        .setOrigin(0, 0).setScrollFactor(0).setDepth(1002);

      const texts: Phaser.GameObjects.Text[] = [nameText, costText];

      if (recipe.outputCount > 1) {
        texts.push(
          this.scene.add
            .text(
              cardCX + CARD_W / 2 - 6,
              cardCY - CARD_H / 2 + 7,
              `\u00d7${recipe.outputCount}`,
              { fontFamily: "monospace", fontSize: "10px", color: nameColor }
            )
            .setOrigin(1, 0).setScrollFactor(0).setDepth(1002)
        );
      }

      this.craftCards.push({ bg, texts });
    }

    // Scroll position indicator
    const first = this.craftScrollOffset * COLS + 1;
    const last  = Math.min((this.craftScrollOffset + ROWS_VISIBLE) * COLS, CRAFT_RECIPES.length);
    const range = `${first}\u2013${last} / ${CRAFT_RECIPES.length}`;
    const up    = this.craftScrollOffset > 0;
    const down  = this.craftScrollOffset < maxOffset;
    this.craftScrollIndicator
      .setText(`${up ? "\u25b2 " : ""}${range}${down ? " \u25bc" : ""}`)
      .setPosition(cx, T + 26 + ROWS_VISIBLE * ROW_STEP + 4);
  }

  private showEquipPage(): void {
    this.clearGearTiles();

    // Reposition slot rects to current android centre
    for (const def of SLOT_DEFS) {
      this.slotRects.get(def.id)?.setPosition(this.aCX + def.dx, this.aCY + def.dy);
      this.slotLabels.get(def.id)?.setPosition(this.aCX + def.dx, this.aCY + def.dy);
    }
    this.androidVisuals.forEach((v, i) => {
      const p = ANDROID_VISUALS[i];
      v.setPosition(this.aCX + p.dx, this.aCY + p.dy);
    });

    // Update slot colours + labels from loadout
    for (const def of SLOT_DEFS) {
      const equipped = this.loadout.getSlot(def.id);
      const r = this.slotRects.get(def.id)!;
      const l = this.slotLabels.get(def.id)!;
      if (equipped) {
        r.setFillStyle(ITEM_COLORS[equipped] ?? C_SLOT_EMPTY).setStrokeStyle(2, 0xffffff);
        l.setText(itemName(equipped)).setColor("#ffffff");
      } else {
        r.setFillStyle(C_SLOT_EMPTY).setStrokeStyle(1, C_SLOT_STROKE);
        l.setText(def.label).setColor("#4a6878");
      }
    }

    // Build gear tiles from equippable items in inventory
    const cx = this.scene.scale.width / 2;
    const cy = this.scene.scale.height / 2;
    const tileX = cx - PW / 2 + 82;
    const tileW = 130;
    const tileH = 30;
    let ty = cy - PH / 2 + 76;

    for (const [itemId, count] of this.inventory.getAll()) {
      if (!ITEM_SLOTS[itemId] || count <= 0) continue;
      const color = ITEM_COLORS[itemId] ?? 0x607080;

      const tile = this.scene.add
        .rectangle(tileX, ty, tileW, tileH, color, 0.88)
        .setStrokeStyle(1, 0x88aacc)
        .setScrollFactor(0).setDepth(1002);
      tile.setData("itemId", itemId);
      tile.setData("ox", tileX);
      tile.setData("oy", ty);
      tile.setInteractive({ draggable: true });

      const label = this.scene.add
        .text(tileX, ty, `${itemName(itemId)}  ×${count}`, {
          fontFamily: "monospace", fontSize: "11px", color: "#ffffff",
        })
        .setOrigin(0.5, 0.5).setScrollFactor(0).setDepth(1003);

      this.gearTiles.push(tile);
      this.gearLabels.push(label);
      ty += tileH + 8;
    }
  }

  private clearGearTiles(): void {
    for (const t of this.gearTiles) { t.disableInteractive(); t.destroy(); }
    for (const l of this.gearLabels) l.destroy();
    this.gearTiles = [];
    this.gearLabels = [];
  }

  private clearCraftCards(): void {
    for (const card of this.craftCards) {
      card.bg.disableInteractive();
      card.bg.destroy();
      for (const t of card.texts) t.destroy();
    }
    this.craftCards = [];
  }

  /** Scroll the craft recipe list by `delta` rows (+1 = down, -1 = up). */
  scrollCraft(delta: number): void {
    if (this.currentPage !== 0) return;
    const maxOffset = Math.max(0, Math.ceil(CRAFT_RECIPES.length / COLS) - ROWS_VISIBLE);
    this.craftScrollOffset = Phaser.Math.Clamp(this.craftScrollOffset + delta, 0, maxOffset);
    this.refreshCraftPage();
  }

  private canAfford(recipe: CraftRecipe): boolean {
    return recipe.inputs.every(ing => this.inventory.count(ing.id) >= ing.count);
  }

  private setModalVisible(v: boolean): void {
    this.backdrop.setVisible(v);
    this.panel.setVisible(v);
    this.titleText.setVisible(v);
    this.pageHint.setVisible(v);

    // Page content — shown only if the matching page is active (or all hidden)
    const showCraft = v && this.currentPage === 0;
    const showEquip = v && this.currentPage === 1;
    this.craftHead.setVisible(showCraft);
    this.craftScrollIndicator.setVisible(showCraft);
    for (const card of this.craftCards) {
      card.bg.setVisible(showCraft);
      for (const t of card.texts) t.setVisible(showCraft);
    }
    this.equipHead.setVisible(showEquip);
    this.gearListHead.setVisible(showEquip);
    this.androidVisuals.forEach(vis => vis.setVisible(showEquip));
    this.slotRects.forEach(r => r.setVisible(showEquip));
    this.slotLabels.forEach(l => l.setVisible(showEquip));
  }
}
