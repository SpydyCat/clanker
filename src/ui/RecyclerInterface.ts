import Phaser from "phaser";
import type { IInventory } from "../systems/Inventory.js";
import { RECYCLE_RECIPES, itemName, type RecycleRecipe } from "../data/items.js";

const PANEL_W = 420;
const PANEL_H = 260;

/**
 * RecyclerInterface is a screen-fixed modal overlay shown when the player
 * interacts with the Recycling Machine. It renders the current inventory and
 * the available recycling recipes, and performs conversions against the shared
 * Inventory instance.
 *
 * The owning scene drives input; this class only handles display + the recycle
 * action itself.
 */
export class RecyclerInterface {
  private readonly scene: Phaser.Scene;
  private readonly inventory: IInventory;
  private readonly container: Phaser.GameObjects.Container;
  private readonly backdrop: Phaser.GameObjects.Rectangle;
  private readonly bodyText: Phaser.GameObjects.Text;
  private open = false;

  constructor(scene: Phaser.Scene, inventory: IInventory) {
    this.scene = scene;
    this.inventory = inventory;

    const cx = scene.scale.width / 2;
    const cy = scene.scale.height / 2;

    // Full-screen dimming backdrop
    this.backdrop = scene.add
      .rectangle(0, 0, scene.scale.width, scene.scale.height, 0x000000, 0.55)
      .setOrigin(0, 0)
      .setScrollFactor(0);

    const panel = scene.add
      .rectangle(0, 0, PANEL_W, PANEL_H, 0x121a22)
      .setStrokeStyle(2, 0x2f7d4f)
      .setScrollFactor(0);

    const title = scene.add
      .text(0, -PANEL_H / 2 + 22, "RECYCLING  MATRIX", {
        fontFamily: "monospace",
        fontSize: "18px",
        color: "#6fe0a0",
      })
      .setOrigin(0.5, 0.5)
      .setScrollFactor(0);

    this.bodyText = scene.add
      .text(-PANEL_W / 2 + 24, -PANEL_H / 2 + 52, "", {
        fontFamily: "monospace",
        fontSize: "14px",
        color: "#cfe6da",
        lineSpacing: 6,
      })
      .setOrigin(0, 0)
      .setScrollFactor(0);

    const footer = scene.add
      .text(0, PANEL_H / 2 - 20, "[R] Recycle     [E] Close", {
        fontFamily: "monospace",
        fontSize: "13px",
        color: "#8fb0a0",
      })
      .setOrigin(0.5, 0.5)
      .setScrollFactor(0);

    this.container = scene.add
      .container(cx, cy, [panel, title, this.bodyText, footer])
      .setScrollFactor(0)
      .setDepth(1000);

    this.setVisible(false);
  }

  get isOpen(): boolean {
    return this.open;
  }

  show(): void {
    // Re-centre in case the window was resized while closed
    this.container.setPosition(this.scene.scale.width / 2, this.scene.scale.height / 2);
    this.backdrop.setSize(this.scene.scale.width, this.scene.scale.height);
    this.refresh();
    this.setVisible(true);
    this.open = true;
  }

  hide(): void {
    this.setVisible(false);
    this.open = false;
  }

  /**
   * Run the first recipe whose input the player can afford. Returns true if a
   * conversion happened.
   */
  recycle(): boolean {
    const recipe = this.affordableRecipe();
    if (!recipe) return false;

    this.inventory.remove(recipe.inputId, recipe.inputCount);
    this.inventory.add(recipe.outputId, recipe.outputCount);
    this.refresh();
    return true;
  }

  /** Rebuild the panel body text from current inventory + recipes. */
  refresh(): void {
    const lines: string[] = ["HELD MATERIALS"];
    const held = this.inventory.getAll();
    if (held.size === 0) {
      lines.push("  (none)");
    } else {
      for (const [id, n] of held) lines.push(`  ${itemName(id)}  ×${n}`);
    }

    lines.push("", "RECIPES");
    for (const r of RECYCLE_RECIPES) {
      const ok = this.inventory.count(r.inputId) >= r.inputCount;
      const mark = ok ? ">" : "x";
      lines.push(
        `  ${mark} ${r.inputCount} ${itemName(r.inputId)} -> ${r.outputCount} ${itemName(r.outputId)}`
      );
    }

    this.bodyText.setText(lines.join("\n"));
  }

  private affordableRecipe(): RecycleRecipe | undefined {
    return RECYCLE_RECIPES.find(
      (r) => this.inventory.count(r.inputId) >= r.inputCount
    );
  }

  private setVisible(v: boolean): void {
    this.container.setVisible(v);
    this.backdrop.setVisible(v);
  }
}
