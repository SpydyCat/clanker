/**
 * Item catalog and crafting/recycling recipes.
 *
 * Item ids are stable string keys used by the Inventory and all UI. Display
 * names live here so the rest of the game never hard-codes user-facing text.
 *
 * The catalog and recipe economy mirror the CLANKER design guide: raw salvage
 * is recycled into refined materials, which the 3D Printer turns into tiered
 * armour plating, weapons, utility gear and munitions.
 */

export type ItemCategory =
  | "salvage"   // raw pickups fed into the Recycling Matrix
  | "material"  // refined manufacturing materials
  | "armor"     // chassis plating / knuckles
  | "weapon"    // offensive modules
  | "gear"      // utility / stealth / power modules
  | "ammo";     // munitions

export interface ItemDef {
  readonly id: string;
  readonly displayName: string;
  readonly category: ItemCategory;
}

export const ITEMS: Readonly<Record<string, ItemDef>> = {
  // ── Salvage (raw pickups) ────────────────────────────────────────────
  scrap_metal:        { id: "scrap_metal",        displayName: "Scrap Metal",          category: "salvage" },
  composite_scrap:    { id: "composite_scrap",    displayName: "Composite Scrap",      category: "salvage" },
  heavy_debris:       { id: "heavy_debris",       displayName: "Heavy Debris",         category: "salvage" },
  broken_electronics: { id: "broken_electronics", displayName: "Broken Electronics",   category: "salvage" },
  power_cell:         { id: "power_cell",         displayName: "Spent Power Cell",     category: "salvage" },
  synthetic_scrap:    { id: "synthetic_scrap",    displayName: "Industrial Synthetics",category: "salvage" },
  biomass:            { id: "biomass",            displayName: "Biomass",              category: "salvage" },

  // ── Refined materials ────────────────────────────────────────────
  steel:        { id: "steel",        displayName: "Steel",        category: "material" },
  copper:       { id: "copper",       displayName: "Copper",       category: "material" },
  lithium:      { id: "lithium",      displayName: "Lithium",      category: "material" },
  rubber:       { id: "rubber",       displayName: "Rubber",       category: "material" },
  gunpowder:    { id: "gunpowder",    displayName: "Gunpowder",    category: "material" },
  carbon_fiber: { id: "carbon_fiber", displayName: "Carbon Fiber", category: "material" },
  tungsten:     { id: "tungsten",     displayName: "Tungsten",     category: "material" },

  // ── Armour: shoulders ────────────────────────────────────────────
  steel_shoulder_plate:    { id: "steel_shoulder_plate",    displayName: "Steel Shoulder Plate",        category: "armor" },
  carbon_shoulder_plate:   { id: "carbon_shoulder_plate",   displayName: "Carbon Fiber Shoulder Plate", category: "armor" },
  tungsten_shoulder_plate: { id: "tungsten_shoulder_plate", displayName: "Tungsten Shoulder Plate",     category: "armor" },

  // ── Armour: chest ───────────────────────────────────────────────
  steel_chest_plate:    { id: "steel_chest_plate",    displayName: "Steel Chest Plate",        category: "armor" },
  carbon_chest_plate:   { id: "carbon_chest_plate",   displayName: "Carbon Fiber Chest Plate", category: "armor" },
  tungsten_chest_plate: { id: "tungsten_chest_plate", displayName: "Tungsten Chest Plate",     category: "armor" },

  // ── Armour: upper arms ─────────────────────────────────────────
  steel_upper_arm_plate:    { id: "steel_upper_arm_plate",    displayName: "Steel Upper Arm Plate",        category: "armor" },
  carbon_upper_arm_plate:   { id: "carbon_upper_arm_plate",   displayName: "Carbon Fiber Upper Arm Plate", category: "armor" },
  tungsten_upper_arm_plate: { id: "tungsten_upper_arm_plate", displayName: "Tungsten Upper Arm Plate",     category: "armor" },

  // ── Armour: forearms ──────────────────────────────────────────
  steel_forearm_plate:    { id: "steel_forearm_plate",    displayName: "Steel Forearm Plate",        category: "armor" },
  carbon_forearm_plate:   { id: "carbon_forearm_plate",   displayName: "Carbon Fiber Forearm Plate", category: "armor" },
  tungsten_forearm_plate: { id: "tungsten_forearm_plate", displayName: "Tungsten Forearm Plate",     category: "armor" },

  // ── Armour: hands (knuckles) ────────────────────────────────────
  steel_knuckles:    { id: "steel_knuckles",    displayName: "Steel Knuckles",        category: "armor" },
  carbon_knuckles:   { id: "carbon_knuckles",   displayName: "Carbon Fiber Knuckles", category: "armor" },
  tungsten_knuckles: { id: "tungsten_knuckles", displayName: "Tungsten Knuckles",     category: "armor" },

  // ── Armour: legs ──────────────────────────────────────────────
  steel_leg_plate:    { id: "steel_leg_plate",    displayName: "Steel Leg Plate",        category: "armor" },
  carbon_leg_plate:   { id: "carbon_leg_plate",   displayName: "Carbon Fiber Leg Plate", category: "armor" },
  tungsten_leg_plate: { id: "tungsten_leg_plate", displayName: "Tungsten Leg Plate",     category: "armor" },

  // ── Weapons ─────────────────────────────────────────────────
  mounted_firearm: { id: "mounted_firearm", displayName: "Mounted Firearm", category: "weapon" },
  rocket_launcher: { id: "rocket_launcher", displayName: "Rocket Launcher", category: "weapon" },
  big_lazer:       { id: "big_lazer",       displayName: "BIG LAZER",       category: "weapon" },
  chainsaw:        { id: "chainsaw",        displayName: "Chainsaw",        category: "weapon" },
  harpoon:         { id: "harpoon",         displayName: "Harpoon",         category: "weapon" },
  dart_launcher:   { id: "dart_launcher",   displayName: "Dart Launcher",   category: "weapon" },

  // ── Utility gear ──────────────────────────────────────────────
  antenna:       { id: "antenna",       displayName: "Antenna",      category: "gear" },
  solar_panel:   { id: "solar_panel",   displayName: "Solar Panel",  category: "gear" },
  battery:       { id: "battery",       displayName: "Battery",      category: "gear" },
  lockpicks:     { id: "lockpicks",     displayName: "Lockpicks",    category: "gear" },
  speedy_servos: { id: "speedy_servos", displayName: "Speedy Servos",category: "gear" },
  rocket_legs:   { id: "rocket_legs",   displayName: "Leg Rocket",   category: "gear" },

  // ── Munitions ───────────────────────────────────────────────
  ammo_4_5mm:    { id: "ammo_4_5mm",    displayName: "4.5mm Ammo",   category: "ammo" },
  ammo_5_56mm:   { id: "ammo_5_56mm",   displayName: "5.56mm Ammo",  category: "ammo" },
  ammo_13mm:     { id: "ammo_13mm",     displayName: "13mm Ammo",    category: "ammo" },
  ammo_buckshot: { id: "ammo_buckshot", displayName: "Buckshot Ammo",category: "ammo" },
  rpg_grenade:   { id: "rpg_grenade",   displayName: "Heavy RPG",    category: "ammo" },
  sedative_dart: { id: "sedative_dart", displayName: "Sedative Dart",category: "ammo" },
};

/** Unique fill colour for each item — used by inventory grid and equipment slots. */
export const ITEM_COLORS: Readonly<Record<string, number>> = {
  // Salvage
  scrap_metal:        0xb86a28,
  composite_scrap:    0x4a4f59,
  heavy_debris:       0x6d7a82,
  broken_electronics: 0x3f8f7a,
  power_cell:         0x7fae4b,
  synthetic_scrap:    0x55504a,
  biomass:            0x7a5436,
  // Materials
  steel:        0x7aafc8,
  copper:       0xc6772e,
  lithium:      0x9fe0b0,
  rubber:       0x3a3a42,
  gunpowder:    0x6b6b6b,
  carbon_fiber: 0x2c2f36,
  tungsten:     0xb9c4cc,
  // Armour — shoulders
  steel_shoulder_plate:    0x6f93b8,
  carbon_shoulder_plate:   0x33363d,
  tungsten_shoulder_plate: 0xaab6bf,
  // Armour — chest
  steel_chest_plate:    0x5f86b0,
  carbon_chest_plate:   0x2b2e34,
  tungsten_chest_plate: 0x9fb0bb,
  // Armour — upper arms
  steel_upper_arm_plate:    0x6b8fb4,
  carbon_upper_arm_plate:   0x2f323a,
  tungsten_upper_arm_plate: 0xa6b3bd,
  // Armour — forearms
  steel_forearm_plate:    0x678bb0,
  carbon_forearm_plate:   0x2b2e36,
  tungsten_forearm_plate: 0xa2afb9,
  // Armour — knuckles
  steel_knuckles:    0x7d9ec0,
  carbon_knuckles:   0x35383f,
  tungsten_knuckles: 0xb0bbc4,
  // Armour — legs
  steel_leg_plate:    0x5c83ad,
  carbon_leg_plate:   0x282b32,
  tungsten_leg_plate: 0x9caeb8,
  // Weapons
  mounted_firearm: 0xd97c2c,
  rocket_launcher: 0xc25b3a,
  big_lazer:       0xe04a86,
  chainsaw:        0xc9a02a,
  harpoon:         0x8a9bb0,
  dart_launcher:   0x7a9e6c,
  // Gear
  antenna:       0x9fb8c8,
  solar_panel:   0x3b5e8c,
  battery:       0x6fae5a,
  lockpicks:     0xb8a05a,
  speedy_servos: 0x5fb0a0,
  rocket_legs:   0xc2683a,
  // Ammo
  ammo_4_5mm:    0xb89a4a,
  ammo_5_56mm:   0xc2a24f,
  ammo_13mm:     0xcaa83a,
  ammo_buckshot: 0xb87a3a,
  rpg_grenade:   0xc0503a,
  sedative_dart: 0x6fae8c,
};

const S = true;
const _ = false;

/**
 * Grid footprint for each item — rows of boolean arrays, true = occupied cell.
 * Raw salvage takes large irregular shapes; refined materials are compact;
 * gear sits in the middle.
 */
export const ITEM_SHAPES: Readonly<Record<string, readonly (readonly boolean[])[]>> = {
  // ── Salvage: large, irregular ────────────────────────────────────
  scrap_metal:        [[S, S, S], [S, _, S]],
  composite_scrap:    [[S, S], [S, S]],
  heavy_debris:       [[S, S, S], [S, S, S]],
  broken_electronics: [[S, S], [S, _]],
  power_cell:         [[S], [S]],
  synthetic_scrap:    [[S, S], [_, S]],
  biomass:            [[S, S], [S, S]],

  // ── Materials: compact ─────────────────────────────────────────
  steel:        [[S]],
  copper:       [[S]],
  lithium:      [[S]],
  rubber:       [[S]],
  gunpowder:    [[S]],
  carbon_fiber: [[S]],
  tungsten:     [[S]],

  // ── Armour: shoulders (2×1) ─────────────────────────────────────
  steel_shoulder_plate:    [[S, S]],
  carbon_shoulder_plate:   [[S, S]],
  tungsten_shoulder_plate: [[S, S]],

  // ── Armour: chest (2×3) ────────────────────────────────────────
  steel_chest_plate:    [[S, S], [S, S], [S, S]],
  carbon_chest_plate:   [[S, S], [S, S], [S, S]],
  tungsten_chest_plate: [[S, S], [S, S], [S, S]],

  // ── Armour: upper arms (1×2) ───────────────────────────────────
  steel_upper_arm_plate:    [[S], [S]],
  carbon_upper_arm_plate:   [[S], [S]],
  tungsten_upper_arm_plate: [[S], [S]],

  // ── Armour: forearms (1×2) ────────────────────────────────────
  steel_forearm_plate:    [[S], [S]],
  carbon_forearm_plate:   [[S], [S]],
  tungsten_forearm_plate: [[S], [S]],

  // ── Armour: knuckles (1×1) ────────────────────────────────────
  steel_knuckles:    [[S]],
  carbon_knuckles:   [[S]],
  tungsten_knuckles: [[S]],

  // ── Armour: legs (2×2) ────────────────────────────────────────
  steel_leg_plate:    [[S, S], [S, S]],
  carbon_leg_plate:   [[S, S], [S, S]],
  tungsten_leg_plate: [[S, S], [S, S]],

  // ── Weapons ────────────────────────────────────────────────
  mounted_firearm: [[_, S], [S, S], [_, S]],
  rocket_launcher: [[S, S, S]],
  big_lazer:       [[S, S, S], [S, S, S]],
  chainsaw:        [[S, S, S], [S, _, _]],
  harpoon:         [[S], [S], [S]],
  dart_launcher:   [[S], [S]],

  // ── Gear ───────────────────────────────────────────────────
  antenna:       [[S], [S], [S]],
  solar_panel:   [[S, S], [S, S]],
  battery:       [[S], [S]],
  lockpicks:     [[S]],
  speedy_servos: [[S, S]],
  rocket_legs:   [[S], [S], [S]],

  // ── Ammo ─────────────────────────────────────────────────
  ammo_4_5mm:    [[S]],
  ammo_5_56mm:   [[S]],
  ammo_13mm:     [[S, S]],
  ammo_buckshot: [[S, S]],
  rpg_grenade:   [[S], [S]],
  sedative_dart: [[S]],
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
 * Recipes available at the Recycling Matrix. Each salvage category refines into
 * its design-guide material. Common salvage yields more; rare salvage yields
 * scarce, high-tier materials at a 1:1 rate.
 */
export const RECYCLE_RECIPES: ReadonlyArray<RecycleRecipe> = [
  { inputId: "scrap_metal",        inputCount: 1, outputId: "steel",        outputCount: 2 },
  { inputId: "broken_electronics", inputCount: 1, outputId: "copper",       outputCount: 2 },
  { inputId: "power_cell",         inputCount: 1, outputId: "lithium",      outputCount: 1 },
  { inputId: "synthetic_scrap",    inputCount: 1, outputId: "rubber",       outputCount: 2 },
  { inputId: "biomass",            inputCount: 1, outputId: "gunpowder",    outputCount: 3 },
  { inputId: "composite_scrap",    inputCount: 1, outputId: "carbon_fiber", outputCount: 1 },
  { inputId: "heavy_debris",       inputCount: 1, outputId: "tungsten",     outputCount: 1 },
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
 * Recipes available at the 3D Printer, rebalanced to the design-guide economy.
 *
 * Ordering is deliberate: the first two entries are steel-only so they remain
 * craftable from the tutorial's scrap → steel loop. Higher tiers (carbon fiber,
 * tungsten) and advanced gear require salvage types not yet available in the
 * tutorial sandbox, so they exist as data ready for the full game.
 */
export const CRAFT_RECIPES: ReadonlyArray<CraftRecipe> = [
  // ── Tutorial-tier (steel only) ───────────────────────────────────
  { outputId: "steel_chest_plate",    outputCount: 1, inputs: [{ id: "steel", count: 3 }] },
  { outputId: "steel_shoulder_plate", outputCount: 1, inputs: [{ id: "steel", count: 3 }] },
  { outputId: "steel_leg_plate",      outputCount: 1, inputs: [{ id: "steel", count: 4 }] },
  { outputId: "steel_upper_arm_plate",outputCount: 1, inputs: [{ id: "steel", count: 3 }] },
  { outputId: "steel_forearm_plate",  outputCount: 1, inputs: [{ id: "steel", count: 3 }] },
  { outputId: "steel_knuckles",       outputCount: 1, inputs: [{ id: "steel", count: 2 }] },

  // ── Carbon fiber tier ──────────────────────────────────────────
  { outputId: "carbon_chest_plate",    outputCount: 1, inputs: [{ id: "carbon_fiber", count: 5 }, { id: "rubber", count: 3 }] },
  { outputId: "carbon_shoulder_plate", outputCount: 1, inputs: [{ id: "carbon_fiber", count: 4 }, { id: "rubber", count: 2 }] },
  { outputId: "carbon_leg_plate",      outputCount: 1, inputs: [{ id: "carbon_fiber", count: 4 }, { id: "rubber", count: 2 }] },
  { outputId: "carbon_upper_arm_plate",outputCount: 1, inputs: [{ id: "carbon_fiber", count: 3 }] },
  { outputId: "carbon_forearm_plate",  outputCount: 1, inputs: [{ id: "carbon_fiber", count: 3 }] },
  { outputId: "carbon_knuckles",       outputCount: 1, inputs: [{ id: "carbon_fiber", count: 2 }] },

  // ── Tungsten tier ────────────────────────────────────────────
  { outputId: "tungsten_chest_plate",    outputCount: 1, inputs: [{ id: "tungsten", count: 8 }] },
  { outputId: "tungsten_shoulder_plate", outputCount: 1, inputs: [{ id: "tungsten", count: 6 }] },
  { outputId: "tungsten_leg_plate",      outputCount: 1, inputs: [{ id: "tungsten", count: 6 }] },
  { outputId: "tungsten_upper_arm_plate",outputCount: 1, inputs: [{ id: "tungsten", count: 4 }] },
  { outputId: "tungsten_forearm_plate",  outputCount: 1, inputs: [{ id: "tungsten", count: 4 }] },
  { outputId: "tungsten_knuckles",       outputCount: 1, inputs: [{ id: "tungsten", count: 3 }] },

  // ── Weapons ────────────────────────────────────────────────
  { outputId: "mounted_firearm", outputCount: 1, inputs: [{ id: "steel", count: 4 }, { id: "copper", count: 2 }] },
  { outputId: "rocket_launcher", outputCount: 1, inputs: [{ id: "steel", count: 6 }, { id: "copper", count: 4 }, { id: "lithium", count: 2 }] },
  { outputId: "big_lazer",       outputCount: 1, inputs: [{ id: "copper", count: 8 }, { id: "lithium", count: 6 }, { id: "tungsten", count: 2 }] },
  { outputId: "chainsaw",        outputCount: 1, inputs: [{ id: "steel", count: 5 }, { id: "copper", count: 2 }, { id: "lithium", count: 2 }] },
  { outputId: "harpoon",         outputCount: 1, inputs: [{ id: "steel", count: 4 }, { id: "copper", count: 2 }, { id: "lithium", count: 1 }] },
  { outputId: "dart_launcher",   outputCount: 1, inputs: [{ id: "steel", count: 2 }, { id: "rubber", count: 2 }, { id: "lithium", count: 1 }] },

  // ── Utility gear ─────────────────────────────────────────────
  { outputId: "antenna",       outputCount: 1, inputs: [{ id: "copper", count: 2 }, { id: "lithium", count: 1 }] },
  { outputId: "solar_panel",   outputCount: 1, inputs: [{ id: "copper", count: 3 }, { id: "lithium", count: 2 }] },
  { outputId: "battery",       outputCount: 1, inputs: [{ id: "lithium", count: 4 }, { id: "copper", count: 2 }] },
  { outputId: "lockpicks",     outputCount: 1, inputs: [{ id: "steel", count: 2 }] },
  { outputId: "speedy_servos", outputCount: 1, inputs: [{ id: "steel", count: 4 }, { id: "copper", count: 3 }, { id: "rubber", count: 2 }] },
  { outputId: "rocket_legs",   outputCount: 1, inputs: [{ id: "steel", count: 4 }, { id: "gunpowder", count: 3 }, { id: "lithium", count: 2 }] },

  // ── Munitions ─────────────────────────────────────────────
  { outputId: "ammo_4_5mm",    outputCount: 10, inputs: [{ id: "steel", count: 1 }, { id: "gunpowder", count: 1 }] },
  { outputId: "ammo_5_56mm",   outputCount: 10, inputs: [{ id: "steel", count: 2 }, { id: "gunpowder", count: 2 }] },
  { outputId: "ammo_13mm",     outputCount: 10, inputs: [{ id: "steel", count: 3 }, { id: "gunpowder", count: 4 }] },
  { outputId: "ammo_buckshot", outputCount: 3,  inputs: [{ id: "steel", count: 5 }, { id: "gunpowder", count: 4 }] },
  { outputId: "rpg_grenade",   outputCount: 1,  inputs: [{ id: "steel", count: 10 }, { id: "gunpowder", count: 30 }] },
  { outputId: "sedative_dart", outputCount: 5,  inputs: [{ id: "steel", count: 5 }, { id: "lithium", count: 6 }] },
];
