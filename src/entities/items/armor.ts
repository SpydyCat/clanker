import Phaser from "phaser";
import { ItemEntity } from "../ItemEntity.js";

/** Chassis armour plating and knuckles, by material tier and body slot. */

// ── Shoulders ─────────────────────────────────────────────────────────────────
export class SteelShoulderPlateItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "steel_shoulder_plate");
  }
}
export class CarbonShoulderPlateItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "carbon_shoulder_plate");
  }
}
export class TungstenShoulderPlateItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "tungsten_shoulder_plate");
  }
}

// ── Chest ─────────────────────────────────────────────────────────────────────
export class SteelChestPlateItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "steel_chest_plate");
  }
}
export class CarbonChestPlateItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "carbon_chest_plate");
  }
}
export class TungstenChestPlateItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "tungsten_chest_plate");
  }
}

// ── Upper arms ────────────────────────────────────────────────────────────────
export class SteelUpperArmPlateItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "steel_upper_arm_plate");
  }
}
export class CarbonUpperArmPlateItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "carbon_upper_arm_plate");
  }
}
export class TungstenUpperArmPlateItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "tungsten_upper_arm_plate");
  }
}

// ── Forearms ──────────────────────────────────────────────────────────────────
export class SteelForearmPlateItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "steel_forearm_plate");
  }
}
export class CarbonForearmPlateItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "carbon_forearm_plate");
  }
}
export class TungstenForearmPlateItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "tungsten_forearm_plate");
  }
}

// ── Hands (knuckles) ──────────────────────────────────────────────────────────
export class SteelKnucklesItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "steel_knuckles");
  }
}
export class CarbonKnucklesItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "carbon_knuckles");
  }
}
export class TungstenKnucklesItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "tungsten_knuckles");
  }
}

// ── Legs ──────────────────────────────────────────────────────────────────────
export class SteelLegPlateItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "steel_leg_plate");
  }
}
export class CarbonLegPlateItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "carbon_leg_plate");
  }
}
export class TungstenLegPlateItem extends ItemEntity {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "tungsten_leg_plate");
  }
}
