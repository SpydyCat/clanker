import { ITEM_SHAPES } from "../data/items.js";
import type { IInventory } from "./Inventory.js";

export interface PlacedItem {
  readonly instanceId: number;
  readonly id: string;
  readonly row: number;
  readonly col: number;
  readonly shape: readonly (readonly boolean[])[];
}

/**
 * GridInventory stores items in a fixed 2-D grid where each item occupies a
 * shaped footprint (like Oregon Trail or Escape from Tarkov). Raw salvage
 * takes large, irregular multi-cell shapes; refined materials are compact.
 *
 * Implements IInventory so it can be passed to RecyclerInterface and other
 * systems that use the shared inventory contract.
 */
export class GridInventory implements IInventory {
  private readonly grid: (number | null)[][];
  private readonly items = new Map<number, PlacedItem>();
  private nextId = 0;

  constructor(readonly cols: number, readonly rows: number) {
    this.grid = Array.from({ length: rows }, () =>
      Array<number | null>(cols).fill(null)
    );
  }

  /** Add `count` copies of itemId. Silently drops copies that do not fit. */
  add(itemId: string, count = 1): void {
    for (let i = 0; i < count; i++) this.placeOne(itemId);
  }

  /** Remove one instance per count. Returns true only when all were removed. */
  remove(itemId: string, count = 1): boolean {
    let removed = 0;
    for (const item of this.items.values()) {
      if (removed >= count) break;
      if (item.id !== itemId) continue;
      this.clearCells(item);
      this.items.delete(item.instanceId);
      removed++;
    }
    return removed === count;
  }

  count(itemId: string): number {
    let n = 0;
    for (const item of this.items.values()) if (item.id === itemId) n++;
    return n;
  }

  /** Aggregate view — compatible with legacy IInventory consumers. */
  getAll(): ReadonlyMap<string, number> {
    const m = new Map<string, number>();
    for (const item of this.items.values())
      m.set(item.id, (m.get(item.id) ?? 0) + 1);
    return m;
  }

  /** All placed items with their grid positions and shapes. */
  getItems(): readonly PlacedItem[] {
    return [...this.items.values()];
  }

  /** Move an existing instance to a new top-left grid position. */
  moveItem(instanceId: number, row: number, col: number): boolean {
    const item = this.items.get(instanceId);
    if (!item) return false;
    if (!this.fits(item.shape, row, col, instanceId)) return false;
    this.clearCells(item);
    this.stamp(instanceId, item.shape, row, col);
    this.items.set(instanceId, { ...item, row, col });
    return true;
  }

  /** Rotate an existing instance 90° clockwise if it still fits in the grid. */
  rotateItem(instanceId: number): boolean {
    const item = this.items.get(instanceId);
    if (!item) return false;
    const rotated = rotateClockwise(item.shape);
    if (!this.fits(rotated, item.row, item.col, instanceId)) return false;
    this.clearCells(item);
    this.stamp(instanceId, rotated, item.row, item.col);
    this.items.set(instanceId, { ...item, shape: rotated });
    return true;
  }

  private placeOne(itemId: string): boolean {
    const shape = ITEM_SHAPES[itemId];
    if (!shape) return false;
    const pos = this.findFit(shape);
    if (!pos) return false;
    const id = this.nextId++;
    const placedShape = cloneShape(shape);
    this.items.set(id, {
      instanceId: id,
      id: itemId,
      row: pos.row,
      col: pos.col,
      shape: placedShape,
    });
    this.stamp(id, placedShape, pos.row, pos.col);
    return true;
  }

  private findFit(
    shape: readonly (readonly boolean[])[]
  ): { row: number; col: number } | null {
    const sh = shape.length;
    const sw = Math.max(...shape.map(r => r.length), 0);
    for (let r = 0; r <= this.rows - sh; r++)
      for (let c = 0; c <= this.cols - sw; c++)
        if (this.fits(shape, r, c)) return { row: r, col: c };
    return null;
  }

  private fits(
    shape: readonly (readonly boolean[])[],
    sr: number,
    sc: number,
    ignoreId?: number
  ): boolean {
    if (sr < 0 || sc < 0) return false;
    for (let dr = 0; dr < shape.length; dr++)
      for (let dc = 0; dc < (shape[dr]?.length ?? 0); dc++)
        if (shape[dr][dc]) {
          const cell = this.grid[sr + dr]?.[sc + dc];
          if (cell === undefined || (cell !== null && cell !== ignoreId)) return false;
        }
    return true;
  }

  private stamp(
    id: number,
    shape: readonly (readonly boolean[])[],
    sr: number,
    sc: number
  ): void {
    for (let dr = 0; dr < shape.length; dr++)
      for (let dc = 0; dc < (shape[dr]?.length ?? 0); dc++)
        if (shape[dr][dc]) this.grid[sr + dr][sc + dc] = id;
  }

  private clearCells(item: PlacedItem): void {
    for (let dr = 0; dr < item.shape.length; dr++)
      for (let dc = 0; dc < (item.shape[dr]?.length ?? 0); dc++)
        if (item.shape[dr][dc]) this.grid[item.row + dr][item.col + dc] = null;
  }
}

function cloneShape(
  shape: readonly (readonly boolean[])[]
): readonly (readonly boolean[])[] {
  return shape.map(row => [...row]);
}

function rotateClockwise(
  shape: readonly (readonly boolean[])[]
): readonly (readonly boolean[])[] {
  const h = shape.length;
  const w = Math.max(...shape.map(r => r.length), 0);
  const out: boolean[][] = Array.from({ length: w }, () => Array<boolean>(h).fill(false));
  for (let r = 0; r < h; r++) {
    for (let c = 0; c < (shape[r]?.length ?? 0); c++) {
      if (!shape[r][c]) continue;
      out[c][h - 1 - r] = true;
    }
  }
  return out;
}
