import Phaser from "phaser";
import { ItemEntity } from "../ItemEntity.js";

/** Munitions produced at the 3D Printer. */

export class Ammo45mmItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "ammo_4_5mm");
  }
}

export class Ammo556mmItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "ammo_5_56mm");
  }
}

export class Ammo13mmItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "ammo_13mm");
  }
}

export class BuckshotAmmoItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "ammo_buckshot");
  }
}

export class RpgGrenadeItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "rpg_grenade");
  }
}

export class SedativeDartItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "sedative_dart");
  }
}
