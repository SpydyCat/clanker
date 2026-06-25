import Phaser from "phaser";

/**
 * BootScene handles early setup and asset loading. For Phase 0 there are no
 * external assets yet (the player is a generated rectangle), so it simply
 * transitions straight into the world.
 */
export class BootScene extends Phaser.Scene {
  constructor() {
    super("BootScene");
  }

  create(): void {
    this.scene.start("TutorialScene");
  }
}
