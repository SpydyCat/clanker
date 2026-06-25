import Phaser from "phaser";

/** Player movement speed in pixels per second. */
const MOVE_SPEED = 240;

/** Visual size of the placeholder player box in pixels. */
const PLAYER_SIZE = 28;

type MoveKeys = {
  up: Phaser.Input.Keyboard.Key;
  down: Phaser.Input.Keyboard.Key;
  left: Phaser.Input.Keyboard.Key;
  right: Phaser.Input.Keyboard.Key;
};

/**
 * Player is the protagonist android chassis. For Phase 0 it is a simple
 * physics-enabled rectangle controlled with WASD. Later phases will replace the
 * placeholder visual with a sprite and add equipment-driven behavior.
 */
export class Player extends Phaser.GameObjects.Rectangle {
  declare body: Phaser.Physics.Arcade.Body;

  private readonly keys: MoveKeys;
  private _baseColor = 0x46c0ff;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, PLAYER_SIZE, PLAYER_SIZE, 0x46c0ff);

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.body.setCollideWorldBounds(true);

    const keyboard = scene.input.keyboard;
    if (!keyboard) {
      throw new Error("Keyboard input is not available in this scene.");
    }

    this.keys = keyboard.addKeys({
      up: Phaser.Input.Keyboard.KeyCodes.W,
      down: Phaser.Input.Keyboard.KeyCodes.S,
      left: Phaser.Input.Keyboard.KeyCodes.A,
      right: Phaser.Input.Keyboard.KeyCodes.D,
    }) as MoveKeys;
  }

  update(_delta: number): void {
    const velocity = new Phaser.Math.Vector2(0, 0);

    if (this.keys.left.isDown) velocity.x -= 1;
    if (this.keys.right.isDown) velocity.x += 1;
    if (this.keys.up.isDown) velocity.y -= 1;
    if (this.keys.down.isDown) velocity.y += 1;

    velocity.normalize().scale(MOVE_SPEED);
    this.body.setVelocity(velocity.x, velocity.y);
  }

  /** Immediately halt movement (used when a modal UI takes over input). */
  stop(): void {
    this.body.setVelocity(0, 0);
  }

  /** The player's persistent chassis colour (restored after hit flashes). */
  get baseColor(): number {
    return this._baseColor;
  }

  /** Set the persistent chassis colour and apply it immediately. */
  setBaseColor(color: number): void {
    this._baseColor = color;
    this.setFillStyle(color);
  }
}
