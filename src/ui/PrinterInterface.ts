import Phaser from "phaser";
import { Inventory } from "../systems/Inventory.js";
import { EquipmentLoadout } from "../systems/EquipmentLoadout.js";
import { CRAFT_RECIPES, itemName, type CraftRecipe } from "../data/items.js";

const PANEL_W = 540;
const PANEL_H = 320;

/**
 * PrinterInterface is a screen-fixed modal shown when the player enters the
 * 3D Printer. It offers two panes:
 *   - CRAFTING: build a piece of armor [1] or a mounted firearm [2] from Steel.
 *   - CUSTOMIZATION: equip crafted gear into designated armor/mount slots.
 *
 * The owning scene drives input; this class handles display + craft/equip
 * actions.
 */
export class PrinterInterface {
  private readonly scene: Phaser.Scene;
  private readonly inventory: Inventory;
  private readonly loadout: EquipmentLoadout;

  private readonly container: Phaser.GameObjects.Container;
  private readonly backdrop: Phaser.GameObjects.Rectangle;
  private readonly craftText: Phaser.GameObjects.Text;
  private readonly equipText: Phaser.GameObjects.Text;
  private open = false;

  constructor(
    scene: Phaser.Scene,
    inventory: Inventory,
    loadout: EquipmentLoadout
  ) {
    this.scene = scene;
    this.inventory = inventory;
    this.loadout = loadout;

    const cx = scene.scale.width / 2;
    const cy = scene.scale.height / 2;

    this.backdrop = scene.add
      .rectangle(0, 0, scene.scale.width, scene.scale.height, 0x000000, 0.6)
      .setOrigin(0, 0)
      .setScrollFactor(0);

    const panel = scene.add
      .rectangle(0, 0, PANEL_W, PANEL_H, 0x101620)
      .setStrokeStyle(2, 0x7fa0e0)
      .setScrollFactor(0);

    const title = scene.add
      .text(0, -PANEL_H / 2 + 22, "3D  PRINTER", {
        fontFamily: "monospace",
        fontSize: "18px",
        color: "#bcd0ff",
      })
      .setOrigin(0.5, 0.5)
      .setScrollFactor(0);

    // Vertical divider between the two panes
    const divider = scene.add
      .rectangle(0, 14, 2, PANEL_H - 90, 0x2a3548)
      .setScrollFactor(0);

    // Left pane: crafting
    const craftHead = scene.add
      .text(-PANEL_W / 2 + 24, -PANEL_H / 2 + 52, "CRAFTING", {
        fontFamily: "monospace",
        fontSize: "14px",
        color: "#8fb0ff",
      })
      .setOrigin(0, 0)
      .setScrollFactor(0);

    this.craftText = scene.add
      .text(-PANEL_W / 2 + 24, -PANEL_H / 2 + 80, "", {
        fontFamily: "monospace",
        fontSize: "13px",
        color: "#d6e2ff",
        lineSpacing: 8,
      })
      .setOrigin(0, 0)
      .setScrollFactor(0);

    // Right pane: slot-based character customization
    const equipHead = scene.add
      .text(24, -PANEL_H / 2 + 52, "CUSTOMIZATION", {
        fontFamily: "monospace",
        fontSize: "14px",
        color: "#8fb0ff",
      })
      .setOrigin(0, 0)
      .setScrollFactor(0);

    this.equipText = scene.add
      .text(24, -PANEL_H / 2 + 86, "", {
        fontFamily: "monospace",
        fontSize: "13px",
        color: "#d6e2ff",
        lineSpacing: 8,
      })
      .setOrigin(0, 0)
      .setScrollFactor(0);

    const footer = scene.add
      .text(0, PANEL_H / 2 - 20, "[1]/[2] Craft     [A]/[F] Equip Slots     [E] Close", {
        fontFamily: "monospace",
        fontSize: "13px",
        color: "#8aa0c0",
      })
      .setOrigin(0.5, 0.5)
      .setScrollFactor(0);

    this.container = scene.add
      .container(cx, cy, [
        panel,
        title,
        divider,
        craftHead,
        this.craftText,
        equipHead,
        this.equipText,
        footer,
      ])
      .setScrollFactor(0)
      .setDepth(1000);

    this.setVisible(false);
  }

  get isOpen(): boolean {
    return this.open;
  }

  show(): void {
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
   * Craft the recipe at `index` if the player can afford every ingredient.
   * Returns true if an item was produced.
   */
  craft(index: number): boolean {
    const recipe = CRAFT_RECIPES[index];
    if (!recipe || !this.canAfford(recipe)) return false;

    for (const ing of recipe.inputs) this.inventory.remove(ing.id, ing.count);
    this.inventory.add(recipe.outputId, recipe.outputCount);
    this.refresh();
    return true;
  }

  /** Toggle armor equipment in the designated armor slot. */
  toggleArmor(): boolean {
    const changed = this.loadout.toggleArmor("armor_plate", this.inventory);
    if (changed) this.refresh();
    return changed;
  }

  /** Toggle mounted-firearm equipment in the designated mount slot. */
  toggleMount(): boolean {
    const changed = this.loadout.toggleMount("mounted_firearm", this.inventory);
    if (changed) this.refresh();
    return changed;
  }

  /** Rebuild both panes from current inventory + equipment slots. */
  refresh(): void {
    const craftLines: string[] = [];
    CRAFT_RECIPES.forEach((r, i) => {
      const ok = this.canAfford(r);
      const mark = ok ? ">" : "x";
      const cost = r.inputs
        .map((ing) => `${ing.count} ${itemName(ing.id)}`)
        .join(", ");
      craftLines.push(`${mark} [${i + 1}] ${itemName(r.outputId)}`);
      craftLines.push(`     ${cost}`);
    });
    this.craftText.setText(craftLines.join("\n"));

    const armor = this.loadout.armor ? itemName(this.loadout.armor) : "(empty)";
    const mount = this.loadout.mount ? itemName(this.loadout.mount) : "(empty)";
    const heldArmor = this.inventory.count("armor_plate");
    const heldMount = this.inventory.count("mounted_firearm");
    this.equipText.setText(
      [
        `Armor Slot: ${armor}`,
        `Mount Slot: ${mount}`,
        "",
        `[A] toggle ${itemName("armor_plate")}`,
        `[F] toggle ${itemName("mounted_firearm")}`,
        "",
        "HELD GEAR",
        `${itemName("armor_plate")} x${heldArmor}`,
        `${itemName("mounted_firearm")} x${heldMount}`,
      ].join("\n")
    );
  }

  private canAfford(recipe: CraftRecipe): boolean {
    return recipe.inputs.every((ing) => this.inventory.count(ing.id) >= ing.count);
  }

  private setVisible(v: boolean): void {
    this.container.setVisible(v);
    this.backdrop.setVisible(v);
  }
}
