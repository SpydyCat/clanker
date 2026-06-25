import { Inventory } from "./Inventory.js";

/**
 * EquipmentLoadout tracks what is currently equipped in each designated slot.
 * It is data-only so UI/scene code can share it without Phaser coupling.
 */
export class EquipmentLoadout {
  private armorSlot: string | null = null;
  private mountSlot: string | null = null;

  get armor(): string | null {
    return this.armorSlot;
  }

  get mount(): string | null {
    return this.mountSlot;
  }

  /**
   * Toggle one item in the armor slot.
   * If already equipped, unequips back to inventory.
   */
  toggleArmor(itemId: string, inventory: Inventory): boolean {
    return this.toggleSlot("armor", itemId, inventory);
  }

  /**
   * Toggle one item in the mount slot.
   * If already equipped, unequips back to inventory.
   */
  toggleMount(itemId: string, inventory: Inventory): boolean {
    return this.toggleSlot("mount", itemId, inventory);
  }

  private toggleSlot(
    slot: "armor" | "mount",
    itemId: string,
    inventory: Inventory
  ): boolean {
    const current = slot === "armor" ? this.armorSlot : this.mountSlot;

    // Unequip the same item
    if (current === itemId) {
      inventory.add(itemId, 1);
      if (slot === "armor") this.armorSlot = null;
      else this.mountSlot = null;
      return true;
    }

    // Need one item in inventory to equip
    if (!inventory.remove(itemId, 1)) return false;

    // Replace old equipped item, if any, back into inventory
    if (current) inventory.add(current, 1);

    if (slot === "armor") this.armorSlot = itemId;
    else this.mountSlot = itemId;
    return true;
  }
}
