/**
 * Barrel export for every item entity, plus the shared base class.
 *
 * These pickups represent each catalog item in the world. Most are not wired
 * into the tutorial yet — they exist so future salvage spawns, loot drops and
 * printer outputs have a ready-made world representation.
 *
 * Note: `scrap_metal` also has a dedicated `Scrap` entity (entities/Scrap.ts)
 * that the tutorial currently uses for pickups.
 */
export { ItemEntity, ITEM_PICKUP_SIZE } from "../ItemEntity.js";

export * from "./salvage.js";
export * from "./materials.js";
export * from "./armor.js";
export * from "./weapons.js";
export * from "./gear.js";
export * from "./ammo.js";
