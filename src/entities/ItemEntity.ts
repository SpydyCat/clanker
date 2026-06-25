import Phaser from "phaser";
import { ITEMS, ITEM_COLORS } from "../data/items.js";

/** Default world size (px) of a dropped item pickup. */
export const ITEM_PICKUP_SIZE = 18;

/**
 * ItemEntity is the shared base for every collectable item in the world.
 *
 * It mirrors the Scrap pickup pattern: a coloured rectangle carrying its
 * stable `itemId` and `displayName`, with no physics body (proximity is checked
 * by distance in the owning scene). Concrete subclasses simply bind an item id;
 * colour and name are resolved from the central item catalog so visuals stay in
 * sync with `items.ts`.
 *
 * Most concrete entities are not wired into the game yet — they exist so future
 * salvage, loot drops and printer outputs have a ready world representation.
 */
export class ItemEntity extends Phaser.GameObjects.Rectangle {
  readonly itemId: string;
  readonly displayName: string;

  constructor(scene: Phaser.Scene, x: number, y: number, itemId: string) {
    super(
      scene,
      x,
      y,
      ITEM_PICKUP_SIZE,
      ITEM_PICKUP_SIZE,
      ITEM_COLORS[itemId] ?? 0x808080
    );
    this.itemId = itemId;
    this.displayName = ITEMS[itemId]?.displayName ?? itemId;
    scene.add.existing(this);
  }
}
