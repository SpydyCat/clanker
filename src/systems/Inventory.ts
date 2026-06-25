/**
 * Shared interface implemented by both Inventory and GridInventory.
 * Use this type in UI / system code so either backend can be substituted.
 */
export interface IInventory {
  add(itemId: string, count?: number): void;
  remove(itemId: string, count?: number): boolean;
  count(itemId: string): number;
  getAll(): ReadonlyMap<string, number>;
}

/**
 * Inventory tracks the player's held items as a string-keyed count map.
 * It is intentionally data-only (no Phaser dependency) so it can be shared
 * across scenes and serialised to localStorage later.
 */
export class Inventory implements IInventory {
  private readonly items = new Map<string, number>();

  /** Add `count` of `itemId` to the inventory (default count = 1). */
  add(itemId: string, count = 1): void {
    this.items.set(itemId, (this.items.get(itemId) ?? 0) + count);
  }

  /**
   * Remove up to `count` of `itemId`. Returns true if there was enough to
   * remove the full amount, false otherwise (in which case nothing changes).
   */
  remove(itemId: string, count = 1): boolean {
    const have = this.items.get(itemId) ?? 0;
    if (have < count) return false;
    const next = have - count;
    if (next === 0) this.items.delete(itemId);
    else this.items.set(itemId, next);
    return true;
  }

  /** Return how many of `itemId` are held (0 if not present). */
  count(itemId: string): number {
    return this.items.get(itemId) ?? 0;
  }

  /** Iterate all held items. */
  getAll(): ReadonlyMap<string, number> {
    return this.items;
  }
}
