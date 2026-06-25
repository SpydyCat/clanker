import Phaser from "phaser";

const DEFAULT_SIZE = 56;

/**
 * RecyclingMachine is a static interactable. The player collides with it and,
 * when standing nearby, can press E to open the recycling interface.
 * Placeholder visual is a green box; will be replaced with a sprite later.
 */
export class RecyclingMachine extends Phaser.GameObjects.Rectangle {
  constructor(scene: Phaser.Scene, x: number, y: number, size: number = DEFAULT_SIZE) {
    super(scene, x, y, size, size, 0x2f7d4f);
    this.setStrokeStyle(2, 0x6fe0a0);
    scene.add.existing(this);
    scene.physics.add.existing(this, true); // static body — player collides
  }
}
