import Phaser from "phaser";
import { ItemEntity } from "../ItemEntity.js";

/**
 * Salvage pickups — raw debris gathered in the world and fed into the
 * Recycling Matrix. `scrap_metal` keeps its dedicated Scrap entity (already in
 * use by the tutorial); the rest are defined here for future maps.
 */

export class ScrapMetalItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "scrap_metal");
  }
}

export class CompositeScrapItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "composite_scrap");
  }
}

export class HeavyDebrisItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "heavy_debris");
  }
}

export class BrokenElectronicsItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "broken_electronics");
  }
}

export class PowerCellItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "power_cell");
  }
}

export class SyntheticScrapItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "synthetic_scrap");
  }
}

export class BiomassItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "biomass");
  }
}
