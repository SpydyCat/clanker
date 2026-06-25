/**
 * Item catalog and crafting/recycling recipes.
 *
 * Item ids are stable string keys used by the Inventory and all UI. Display
 * names live here so the rest of the game never hard-codes user-facing text.
 */

export interface ItemDef {
  readonly id: string;
  readonly displayName: string;
}

export const ITEMS: Readonly<Record<string, ItemDef>> = {
  scrap_metal: { id: "scrap_metal", displayName: "Scrap Metal" },
  steel: { id: "steel", displayName: "Steel" },
  armor_plate: { id: "armor_plate", displayName: "Armor Plating" },
  mounted_firearm: { id: "mounted_firearm", displayName: "Mounted Firearm" },
};

/** Resolve an item's display name, falling back to its id if unknown. */
export function itemName(id: string): string {
  return ITEMS[id]?.displayName ?? id;
}

/** A single recycling conversion: `input` count of one item → `output`. */
export interface RecycleRecipe {
  readonly inputId: string;
  readonly inputCount: number;
  readonly outputId: string;
  readonly outputCount: number;
}

/**
 * Recipes available at the Recycling Matrix. Per the design guide, common
 * metal scrap refines into Steel.
 */
export const RECYCLE_RECIPES: ReadonlyArray<RecycleRecipe> = [
  { inputId: "scrap_metal", inputCount: 1, outputId: "steel", outputCount: 1 },
];

/** A single crafting input requirement. */
export interface CraftIngredient {
  readonly id: string;
  readonly count: number;
}

/** A craftable item produced at the 3D Printer from one or more ingredients. */
export interface CraftRecipe {
  readonly outputId: string;
  readonly outputCount: number;
  readonly inputs: ReadonlyArray<CraftIngredient>;
}

/**
 * Recipes available at the 3D Printer. For the tutorial the player can build
 * a piece of armor and a mounted firearm, both from refined Steel.
 */
export const CRAFT_RECIPES: ReadonlyArray<CraftRecipe> = [
  { outputId: "armor_plate", outputCount: 1, inputs: [{ id: "steel", count: 1 }] },
  { outputId: "mounted_firearm", outputCount: 1, inputs: [{ id: "steel", count: 1 }] },
];
