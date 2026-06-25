import Phaser from "phaser";
import { GridInventory } from "../systems/GridInventory.js";
import { ITEM_COLORS } from "../data/items.js";

const CELL = 20;  // px per grid cell
const PAD  =  5;  // panel padding

/**
 * InventoryGridHud renders the player's grid inventory as a fixed HUD element
 * in the top-left corner. Items are shown as coloured blocks occupying their
 * shape footprints — irregular for raw salvage, compact for refined materials.
 */
export class InventoryGridHud {
  private readonly scene: Phaser.Scene;
  private readonly inv: GridInventory;
  private readonly ox: number;
  private readonly oy: number;
  private itemRects: Phaser.GameObjects.Rectangle[] = [];

  constructor(scene: Phaser.Scene, x: number, y: number, inv: GridInventory) {
    this.scene = scene;
    this.inv = inv;
    this.ox = x;
    this.oy = y;

    const w = PAD * 2 + inv.cols * CELL;
    const h = PAD * 2 + inv.rows * CELL;

    // Panel background
    scene.add
      .rectangle(x + w / 2, y + h / 2, w, h, 0x080e14)
      .setStrokeStyle(1, 0x1e2c3c)
      .setScrollFactor(0)
      .setDepth(198);

    // Grid lines
    const g = scene.add.graphics();
    g.lineStyle(1, 0x181f28, 1);
    for (let c = 0; c <= inv.cols; c++)
      g.lineBetween(x + PAD + c * CELL, y + PAD, x + PAD + c * CELL, y + PAD + inv.rows * CELL);
    for (let r = 0; r <= inv.rows; r++)
      g.lineBetween(x + PAD, y + PAD + r * CELL, x + PAD + inv.cols * CELL, y + PAD + r * CELL);
    g.setScrollFactor(0).setDepth(199);

    this.refresh();
  }

  /** Redraw all item blocks from the current inventory state. */
  refresh(): void {
    for (const r of this.itemRects) r.destroy();
    this.itemRects = [];

    for (const item of this.inv.getItems()) {
      const color = ITEM_COLORS[item.id] ?? 0x607080;
      for (let dr = 0; dr < item.shape.length; dr++) {
        for (let dc = 0; dc < (item.shape[dr]?.length ?? 0); dc++) {
          if (!item.shape[dr][dc]) continue;
          const rx = this.ox + PAD + (item.col + dc) * CELL + 1;
          const ry = this.oy + PAD + (item.row + dr) * CELL + 1;
          const rect = this.scene.add
            .rectangle(
              rx + (CELL - 2) / 2,
              ry + (CELL - 2) / 2,
              CELL - 2,
              CELL - 2,
              color,
              0.9
            )
            .setScrollFactor(0)
            .setDepth(200);
          this.itemRects.push(rect);
        }
      }
    }
  }
}
