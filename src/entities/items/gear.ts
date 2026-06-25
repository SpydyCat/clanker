import Phaser from "phaser";
import { ItemEntity } from "../ItemEntity.js";

/** Utility, stealth and power modules. */

export class AntennaItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "antenna");
  }
}

export class SolarPanelItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "solar_panel");
  }
}

export class BatteryItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "battery");
  }
}

export class LockpicksItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "lockpicks");
  }
}

export class SpeedyServosItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "speedy_servos");
  }
}

export class RocketLegsItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "rocket_legs");
  }
}
