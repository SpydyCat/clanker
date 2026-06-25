import Phaser from "phaser";
import { BootScene } from "./scenes/BootScene.js";
import { TutorialScene } from "./scenes/TutorialScene.js";
import { WorldScene } from "./scenes/WorldScene.js";

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: "game",
  backgroundColor: "#0b0d10",
  scale: {
    mode: Phaser.Scale.RESIZE,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: "100%",
    height: "100%",
  },
  pixelArt: true,
  physics: {
    default: "arcade",
    arcade: {
      gravity: { x: 0, y: 0 },
      debug: false,
    },
  },
  scene: [BootScene, TutorialScene, WorldScene],
};

// eslint-disable-next-line no-new
new Phaser.Game(config);
