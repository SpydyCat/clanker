import type { IInventory } from "./Inventory.js";

/**
 * EquipmentLoadout tracks what is equipped in each named chassis slot.
 * Uses IInventory so it works with both the legacy Inventory and GridInventory.
 */
export class EquipmentLoadout {
  private readonly slots = new Map<string, string>();

  /** Item id currently in `slotId`, or null if empty. */
  getSlot(slotId: string): string | null {
    return this.slots.get(slotId) ?? null;
  }

  /**
   * Toggle an item in a slot.
   * - If the slot holds the same item: unequip it back to inventory.
   * - If the slot holds something else: swap — old item returns, new item taken.
   * - If the slot is empty: equip the item (costs 1 from inventory).
   * Returns true if the state changed.
   */
  toggle(slotId: string, itemId: string, inventory: IInventory): boolean {
    const current = this.slots.get(slotId) ?? null;

    if (current === itemId) {
      // Unequip
      inventory.add(itemId, 1);
      this.slots.delete(slotId);
      return true;
    }

    if (!inventory.remove(itemId, 1)) return false; // not in inventory

    if (current) inventory.add(current, 1); // return displaced item

    this.slots.set(slotId, itemId);
    return true;
  }
}
