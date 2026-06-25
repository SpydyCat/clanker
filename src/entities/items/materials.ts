import Phaser from "phaser";
import { ItemEntity } from "../ItemEntity.js";

/** Refined manufacturing materials produced by the Recycling Matrix. */

export class SteelItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "steel");
  }
}

export class CopperItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "copper");
  }
}

export class LithiumItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "lithium");
  }
}

export class RubberItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "rubber");
  }
}

export class GunpowderItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "gunpowder");
  }
}

export class CarbonFiberItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "carbon_fiber");
  }
}

export class TungstenItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "tungsten");
  }
}
