import Phaser from "phaser";
import { Player } from "../entities/Player.js";

/** Size of the placeholder world in pixels. */
const WORLD_WIDTH = 2000;
const WORLD_HEIGHT = 2000;

/** Spacing of the background reference grid in pixels. */
const GRID_SPACING = 64;

/**
 * WorldScene is the main playfield for Phase 0: a large bounded area with a
 * reference grid, a player box that moves with WASD, and a camera that follows
 * the player.
 */
export class WorldScene extends Phaser.Scene {
  private player!: Player;

  constructor() {
    super("WorldScene");
  }

  create(): void {
    this.physics.world.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

    this.drawGrid();

    this.player = new Player(this, WORLD_WIDTH / 2, WORLD_HEIGHT / 2);

    const camera = this.cameras.main;
    camera.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
    camera.startFollow(this.player, true, 0.1, 0.1);

    this.addHint();
  }

  update(_time: number, delta: number): void {
    this.player.update(delta);
  }

  /** Draws a subtle grid so movement and the camera are visible. */
  private drawGrid(): void {
    const graphics = this.add.graphics();
    graphics.lineStyle(1, 0x1c2530, 1);

    for (let x = 0; x <= WORLD_WIDTH; x += GRID_SPACING) {
      graphics.lineBetween(x, 0, x, WORLD_HEIGHT);
    }
    for (let y = 0; y <= WORLD_HEIGHT; y += GRID_SPACING) {
      graphics.lineBetween(0, y, WORLD_WIDTH, y);
    }

    graphics.lineStyle(2, 0x2e3b48, 1);
    graphics.strokeRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
  }

  /** Fixed on-screen hint text that stays put while the camera moves. */
  private addHint(): void {
    this.add
      .text(12, 12, "CLANKER — Phase 0\nWASD to move", {
        fontFamily: "monospace",
        fontSize: "16px",
        color: "#9fb4c7",
      })
      .setScrollFactor(0)
      .setDepth(1000);
  }
}
