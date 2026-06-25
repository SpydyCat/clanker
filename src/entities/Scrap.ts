import Phaser from "phaser";

const SCRAP_SIZE = 18;

/**
 * Scrap is a floor pickup that represents salvageable metal debris.
 * It has no physics body — proximity is checked by distance in TutorialScene.
 * Later phases will replace the coloured rectangle with a sprite sheet frame.
 */
export class Scrap extends Phaser.GameObjects.Rectangle {
  readonly itemId     = "scrap_metal" as const;
  readonly displayName = "Scrap Metal";

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, SCRAP_SIZE, SCRAP_SIZE, 0xc87941);
    scene.add.existing(this);
  }
}
