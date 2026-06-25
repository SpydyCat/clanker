import Phaser from "phaser";
import { Player } from "../entities/Player.js";
import {
  TILE_SIZE,
  WORLD_PX_WIDTH,
  WORLD_PX_HEIGHT,
  PLAYER_SPAWN,
  WORLD_FACTIONS,
  factionAt,
  districtAt,
  diffChunks,
  type ChunkData,
} from "../data/worldMap.js";

// ── Tile palette ────────────────────────────────────────────────────────────
const COL_WALL     = 0x39424f; // building wall (solid)
const COL_BUILDING = 0x1b2330; // building interior floor
const COL_DOOR     = 0x86b8e0; // building entrance
const COL_ROAD     = 0x20262e; // street
const COL_SIDEWALK = 0x2c333c; // sidewalk lining a road
const COL_VOID     = 0x0b0d10; // fallback

/** How many chunks out from the player's chunk to keep loaded (Chebyshev). */
const LOAD_RADIUS = 2;

interface LoadedChunk {
  readonly graphics: Phaser.GameObjects.Graphics;
  readonly bodies: Phaser.GameObjects.Rectangle[];
}

/**
 * WorldScene renders New Strausburg from the chunk-streamed `worldMap` data.
 * Only the chunks immediately around the player are materialised; as the player
 * moves, distant chunks are torn down and approaching ones are spawned in.
 */
export class WorldScene extends Phaser.Scene {
  private player!: Player;
  private solidGroup!: Phaser.Physics.Arcade.StaticGroup;
  private readonly loaded = new Map<string, LoadedChunk>();
  private locationLabel!: Phaser.GameObjects.Text;

  constructor() {
    super("WorldScene");
  }

  create(): void {
    this.loaded.clear();
    this.physics.world.setBounds(0, 0, WORLD_PX_WIDTH, WORLD_PX_HEIGHT);

    this.solidGroup = this.physics.add.staticGroup();

    // ── Player spawns on the neutral central crossroads ───────────────────────
    const spawnX = PLAYER_SPAWN.col * TILE_SIZE + TILE_SIZE / 2;
    const spawnY = PLAYER_SPAWN.row * TILE_SIZE + TILE_SIZE / 2;
    this.player = new Player(this, spawnX, spawnY);
    this.player.setDepth(10);
    this.physics.add.collider(this.player, this.solidGroup);

    // Materialise the chunks around the spawn before the first frame.
    this.streamChunks();

    // ── Camera ────────────────────────────────────────────────────────────────
    const cam = this.cameras.main;
    cam.setBounds(0, 0, WORLD_PX_WIDTH, WORLD_PX_HEIGHT);
    cam.startFollow(this.player, true, 0.12, 0.12);
    cam.fadeIn(350, 0, 0, 0);

    // ── HUD ───────────────────────────────────────────────────────────────────
    this.add
      .text(12, 12, "CLANKER  ·  New Strausburg", {
        fontFamily: "monospace",
        fontSize: "14px",
        color: "#5a7a8a",
      })
      .setScrollFactor(0)
      .setDepth(1000);

    this.locationLabel = this.add
      .text(12, 32, "", {
        fontFamily: "monospace",
        fontSize: "12px",
        color: "#9fb4c7",
      })
      .setScrollFactor(0)
      .setDepth(1000);
  }

  update(_time: number, delta: number): void {
    this.player.update(delta);
    this.streamChunks();
    this.updateLocationLabel();
  }

  // ── Chunk streaming ─────────────────────────────────────────────────────────

  /** Spawn chunks the player has approached and dispose of ones left behind. */
  private streamChunks(): void {
    const { toLoad, toUnload } = diffChunks(
      this.loaded.keys(),
      this.player.x,
      this.player.y,
      LOAD_RADIUS
    );

    if (toLoad.length === 0 && toUnload.length === 0) return;

    for (const chunk of toLoad) this.renderChunk(chunk);
    for (const key of toUnload) this.disposeChunk(key);
    this.solidGroup.refresh();
  }

  /** Build the visuals + wall bodies for a single chunk. */
  private renderChunk(chunk: ChunkData): void {
    const g = this.add.graphics().setDepth(0);
    const bodies: Phaser.GameObjects.Rectangle[] = [];

    for (let r = 0; r < chunk.tiles.length; r++) {
      const row = chunk.tiles[r];
      for (let c = 0; c < row.length; c++) {
        const tile = row[c];
        if (tile === ".") continue;

        const col = chunk.originCol + c;
        const rw  = chunk.originRow + r;
        const x   = col * TILE_SIZE;
        const y   = rw * TILE_SIZE;

        if (tile === "#") {
          const wall = this.add
            .rectangle(x + TILE_SIZE / 2, y + TILE_SIZE / 2, TILE_SIZE, TILE_SIZE, COL_WALL)
            .setDepth(1);
          this.solidGroup.add(wall);
          bodies.push(wall);
          continue;
        }

        g.fillStyle(this.tileColor(tile, col, rw), 1);
        g.fillRect(x, y, TILE_SIZE, TILE_SIZE);
      }
    }

    this.loaded.set(chunk.key, { graphics: g, bodies });
  }

  /** Tear down a chunk's visuals and wall bodies. */
  private disposeChunk(key: string): void {
    const entry = this.loaded.get(key);
    if (!entry) return;
    entry.graphics.destroy();
    for (const body of entry.bodies) body.destroy();
    this.loaded.delete(key);
  }

  private tileColor(tile: string, col: number, row: number): number {
    switch (tile) {
      case "B": return COL_BUILDING;
      case "D": return COL_DOOR;
      case "R": return COL_ROAD;
      case "S": return COL_SIDEWALK;
      case " ": return WORLD_FACTIONS[factionAt(col, row)].color;
      default:  return COL_VOID;
    }
  }

  // ── HUD ──────────────────────────────────────────────────────────────────────

  private updateLocationLabel(): void {
    const col = Math.floor(this.player.x / TILE_SIZE);
    const row = Math.floor(this.player.y / TILE_SIZE);
    const district = districtAt(col, row);
    const faction = WORLD_FACTIONS[factionAt(col, row)];

    const place = district ? district.name : "Grand Avenue";
    this.locationLabel.setText(`${place}  ·  ${faction.name}`);
  }
}
