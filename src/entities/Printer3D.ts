import Phaser from "phaser";

const COL_BODY  = 0x3a4a6a; // steely blue-grey printer chassis
const COL_TRIM  = 0x7fa0e0; // lighter trim/edge
const COL_DOOR  = 0x1a2436; // dark recessed doorway opening

interface TileRect {
  readonly c0: number;
  readonly c1: number;
  readonly r0: number;
  readonly r1: number;
}

interface DoorTile {
  readonly col: number;
  readonly row: number;
}

/**
 * Printer3D renders a large, permanent 9×6 fabrication structure with a single
 * door opening. Every tile except the door gets a static physics body so the
 * player collides with the chassis; the door tile is a walkable recess that the
 * player steps up to in order to "enter" the printer.
 */
export class Printer3D {
  /** World-space centre of the door opening (used for the enter prompt). */
  readonly doorX: number;
  readonly doorY: number;

  constructor(
    scene: Phaser.Scene,
    block: TileRect,
    door: DoorTile,
    tileSize: number,
    solidGroup: Phaser.Physics.Arcade.StaticGroup
  ) {
    this.doorX = door.col * tileSize + tileSize / 2;
    this.doorY = door.row * tileSize + tileSize / 2;

    for (let r = block.r0; r <= block.r1; r++) {
      for (let c = block.c0; c <= block.c1; c++) {
        const x = c * tileSize + tileSize / 2;
        const y = r * tileSize + tileSize / 2;

        if (c === door.col && r === door.row) {
          // Door opening — recessed, no physics body
          scene.add.rectangle(x, y, tileSize, tileSize, COL_DOOR)
            .setStrokeStyle(2, COL_TRIM);
          continue;
        }

        const rect = scene.add.rectangle(x, y, tileSize, tileSize, COL_BODY);
        solidGroup.add(rect);
      }
    }
    solidGroup.refresh();

    // Trim outline around the whole chassis
    const x0 = block.c0 * tileSize;
    const y0 = block.r0 * tileSize;
    const w  = (block.c1 - block.c0 + 1) * tileSize;
    const h  = (block.r1 - block.r0 + 1) * tileSize;
    scene.add
      .rectangle(x0 + w / 2, y0 + h / 2, w, h)
      .setStrokeStyle(2, COL_TRIM);

    // Label across the top of the chassis
    scene.add
      .text(x0 + w / 2, y0 + 6, "3D  PRINTER", {
        fontFamily: "monospace",
        fontSize: "13px",
        color: "#bcd0ff",
      })
      .setOrigin(0.5, 0);
  }
}
