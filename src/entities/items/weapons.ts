import Phaser from "phaser";
import { ItemEntity } from "../ItemEntity.js";

/** Offensive weapon modules. */

export class MountedFirearmItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "mounted_firearm");
  }
}

export class RocketLauncherItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "rocket_launcher");
  }
}

export class BigLazerItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "big_lazer");
  }
}

export class ChainsawItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "chainsaw");
  }
}

export class HarpoonItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "harpoon");
  }
}

export class DartLauncherItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "dart_launcher");
  }
}
