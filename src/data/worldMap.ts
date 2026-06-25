/**
 * World map data — New Strausburg.
 *
 * The open-world city is composed of four faction-controlled DISTRICTS arranged
 * in quadrants around a central neutral crossroads (the General Public plaza).
 * STREETS (a grand avenue, a cross boulevard, and a grid of internal roads)
 * divide each district into walkable blocks, and BUILDINGS — including each
 * faction's headquarters — sit inside those blocks.
 *
 * The world is far too large to render at once, so it is sliced into a regular
 * grid of CHUNKS. The scene only materialises the chunks immediately around the
 * player (see `chunksNear` / `loadChunk`) and discards the rest, streaming new
 * chunks in as the player approaches them.
 *
 *                       Grand Avenue (neutral)
 *                                │
 *        ┌─────────────┐        │        ┌─────────────┐
 *        │   THE MAFIA │        │        │   POLICE    │
 *        │  Harbor Old │        │        │ Civic Center│
 *        │     Town    │        │        │             │
 *        └─────────────┘        │        └─────────────┘
 *   ──────────────────── Cross Boulevard (neutral) ───────────────
 *        ┌─────────────┐        │        ┌─────────────┐
 *        │ PING LORDS  │        │        │    NPNO     │
 *        │ Maple Suburbs        │        │ The Bastion │
 *        │             │        │        │             │
 *        └─────────────┘        │        └─────────────┘
 *
 * Tile legend (one char = one TILE_SIZE × TILE_SIZE pixel tile):
 *  '.' – void (outside the world bounds; skipped by the renderer)
 *  ' ' – district ground (walkable)
 *  'R' – road / street (walkable)
 *  'S' – sidewalk lining a road (walkable)
 *  'B' – building interior floor (walkable)
 *  'D' – building door / entrance (walkable opening in a wall)
 *  '#' – building wall (solid, blocks movement)
 */

export const TILE_SIZE = 32;

// ── World dimensions ──────────────────────────────────────────────────────────

/** World size in tiles. 96 × 96 tiles = 3072 × 3072 px at TILE_SIZE=32. */
export const WORLD_COLS = 96;
export const WORLD_ROWS = 96;

export const WORLD_PX_WIDTH  = WORLD_COLS * TILE_SIZE;
export const WORLD_PX_HEIGHT = WORLD_ROWS * TILE_SIZE;

// ── Chunk grid ────────────────────────────────────────────────────────────────

/** A chunk is CHUNK_TILES × CHUNK_TILES tiles (16 × 16 = 512 × 512 px). */
export const CHUNK_TILES   = 16;
export const CHUNK_PX_SIZE = CHUNK_TILES * TILE_SIZE;

/** Number of chunks across each axis (96 / 16 = 6 → a 6 × 6 chunk grid). */
export const CHUNK_COLS = WORLD_COLS / CHUNK_TILES;
export const CHUNK_ROWS = WORLD_ROWS / CHUNK_TILES;

// ── Factions ──────────────────────────────────────────────────────────────────

export type FactionId = "mafia" | "police" | "ping_lords" | "npno" | "neutral";

export interface Faction {
  readonly id: FactionId;
  readonly name: string;
  /** Base tint used to wash the faction's district floor. */
  readonly color: number;
  /** Brighter accent used for that faction's roads / signage. */
  readonly accent: number;
}

/** The four territorial powers, plus the neutral General Public crossroads. */
export const WORLD_FACTIONS: Readonly<Record<FactionId, Faction>> = {
  mafia:      { id: "mafia",      name: "The Mafia",            color: 0x2a1d22, accent: 0x7a3b4a },
  police:     { id: "police",     name: "The Police Department", color: 0x161f2c, accent: 0x3f6fa8 },
  ping_lords: { id: "ping_lords", name: "The Ping Lords",        color: 0x16241c, accent: 0x49b06a },
  npno:       { id: "npno",       name: "NPNO",                  color: 0x231a16, accent: 0xb06a3a },
  neutral:    { id: "neutral",    name: "The General Public",    color: 0x12161c, accent: 0x4a5a70 },
} as const;

// ── Districts ─────────────────────────────────────────────────────────────────

/** Inclusive tile-space bounds. */
export interface Rect {
  readonly c0: number;
  readonly c1: number;
  readonly r0: number;
  readonly r1: number;
}

export interface District extends Rect {
  readonly id: string;
  readonly name: string;
  readonly faction: FactionId;
}

/**
 * Four quadrants. The 4-tile-wide avenue (cols 46–49) and boulevard
 * (rows 46–49) between them belong to no district → neutral ground.
 */
export const DISTRICTS: readonly District[] = [
  { id: "harbor_old_town", name: "Harbor Old Town", faction: "mafia",      c0: 0,  c1: 45, r0: 0,  r1: 45 },
  { id: "civic_center",    name: "Civic Center",    faction: "police",     c0: 50, c1: 95, r0: 0,  r1: 45 },
  { id: "maple_suburbs",   name: "Maple Suburbs",   faction: "ping_lords", c0: 0,  c1: 45, r0: 50, r1: 95 },
  { id: "the_bastion",     name: "The Bastion",     faction: "npno",       c0: 50, c1: 95, r0: 50, r1: 95 },
] as const;

// ── Streets ───────────────────────────────────────────────────────────────────

export type StreetOrientation = "horizontal" | "vertical";

export interface Street extends Rect {
  readonly id: string;
  readonly name: string;
  readonly orientation: StreetOrientation;
}

/**
 * Two grand neutral arteries split the city into quadrants; each district is
 * then sub-divided by an internal cross of two-lane roads, carving it into four
 * buildable blocks.
 */
export const STREETS: readonly Street[] = [
  // Grand neutral arteries.
  { id: "grand_avenue",    name: "Grand Avenue",    orientation: "vertical",   c0: 46, c1: 49, r0: 0,  r1: 95 },
  { id: "cross_boulevard", name: "Cross Boulevard", orientation: "horizontal", c0: 0,  c1: 95, r0: 46, r1: 49 },

  // Mafia (NW) internal grid.
  { id: "dock_road",   name: "Dock Road",   orientation: "horizontal", c0: 0,  c1: 45, r0: 22, r1: 23 },
  { id: "wharf_lane",  name: "Wharf Lane",  orientation: "vertical",   c0: 22, c1: 23, r0: 0,  r1: 45 },

  // Police (NE) internal grid.
  { id: "justice_way",  name: "Justice Way",  orientation: "horizontal", c0: 50, c1: 95, r0: 22, r1: 23 },
  { id: "precinct_row", name: "Precinct Row", orientation: "vertical",   c0: 72, c1: 73, r0: 0,  r1: 45 },

  // Ping Lords (SW) internal grid.
  { id: "maple_street", name: "Maple Street", orientation: "horizontal", c0: 0,  c1: 45, r0: 72, r1: 73 },
  { id: "router_drive", name: "Router Drive", orientation: "vertical",   c0: 22, c1: 23, r0: 50, r1: 95 },

  // NPNO (SE) internal grid.
  { id: "order_avenue", name: "Order Avenue", orientation: "horizontal", c0: 50, c1: 95, r0: 72, r1: 73 },
  { id: "rampart_road", name: "Rampart Road", orientation: "vertical",   c0: 72, c1: 73, r0: 50, r1: 95 },
] as const;

// ── Buildings ─────────────────────────────────────────────────────────────────

export interface Building extends Rect {
  readonly id: string;
  readonly name: string;
  readonly district: string;
  readonly faction: FactionId;
  /** Single perimeter tile that is carved open as an entrance. */
  readonly door: { readonly col: number; readonly row: number };
}

/**
 * Notable structures per district — each faction's HQ plus a couple of flavour
 * buildings. Footprints are kept clear of every street band, and each door sits
 * on the building perimeter facing nearby open ground / road.
 */
export const BUILDINGS: readonly Building[] = [
  // ── The Mafia — Harbor Old Town (NW) ──
  { id: "mafia_hq", name: "The Velvet Olive (Mafia HQ)", district: "harbor_old_town", faction: "mafia",
    c0: 30, c1: 41, r0: 30, r1: 41, door: { col: 35, row: 41 } },
  { id: "mafia_warehouse", name: "Dockside Warehouse", district: "harbor_old_town", faction: "mafia",
    c0: 4, c1: 16, r0: 4, r1: 14, door: { col: 10, row: 14 } },
  { id: "mafia_bar", name: "Knuckles' Bar", district: "harbor_old_town", faction: "mafia",
    c0: 28, c1: 38, r0: 4, r1: 12, door: { col: 33, row: 12 } },

  // ── The Police Department — Civic Center (NE) ──
  { id: "police_hq", name: "1st Precinct (Police HQ)", district: "civic_center", faction: "police",
    c0: 54, c1: 67, r0: 30, r1: 43, door: { col: 60, row: 43 } },
  { id: "police_court", name: "Hall of Justice", district: "civic_center", faction: "police",
    c0: 78, c1: 90, r0: 4, r1: 16, door: { col: 84, row: 16 } },
  { id: "police_impound", name: "Impound Lot", district: "civic_center", faction: "police",
    c0: 78, c1: 90, r0: 28, r1: 40, door: { col: 84, row: 40 } },

  // ── The Ping Lords — Maple Suburbs (SW) ──
  { id: "ping_hq", name: "The Basement (Ping Lords HQ)", district: "maple_suburbs", faction: "ping_lords",
    c0: 6, c1: 18, r0: 56, r1: 68, door: { col: 12, row: 68 } },
  { id: "ping_house_1", name: "Maple St. Residence", district: "maple_suburbs", faction: "ping_lords",
    c0: 28, c1: 38, r0: 56, r1: 66, door: { col: 33, row: 66 } },
  { id: "ping_house_2", name: "Cul-de-sac Home", district: "maple_suburbs", faction: "ping_lords",
    c0: 6, c1: 16, r0: 78, r1: 88, door: { col: 11, row: 88 } },

  // ── NPNO — The Bastion (SE) ──
  { id: "npno_hq", name: "The Bastion (NPNO HQ)", district: "the_bastion", faction: "npno",
    c0: 56, c1: 69, r0: 56, r1: 69, door: { col: 62, row: 69 } },
  { id: "npno_barracks", name: "Recruitment Barracks", district: "the_bastion", faction: "npno",
    c0: 78, c1: 90, r0: 54, r1: 66, door: { col: 84, row: 66 } },
  { id: "npno_radar", name: "Radar Array Compound", district: "the_bastion", faction: "npno",
    c0: 78, c1: 90, r0: 78, r1: 90, door: { col: 84, row: 90 } },
] as const;

// ── Tile composition ──────────────────────────────────────────────────────────

function inRect(c: number, r: number, rect: Rect): boolean {
  return c >= rect.c0 && c <= rect.c1 && r >= rect.r0 && r <= rect.r1;
}

function buildingAt(c: number, r: number): Building | undefined {
  return BUILDINGS.find(b => inRect(c, r, b));
}

function isRoad(c: number, r: number): boolean {
  if (c < 0 || c >= WORLD_COLS || r < 0 || r >= WORLD_ROWS) return false;
  return STREETS.some(s => inRect(c, r, s));
}

/**
 * Resolve the tile character at a world tile coordinate. Layers, in priority
 * order: buildings → roads → sidewalks → district ground.
 */
export function getWorldTile(c: number, r: number): string {
  if (c < 0 || c >= WORLD_COLS || r < 0 || r >= WORLD_ROWS) return ".";

  const building = buildingAt(c, r);
  if (building) {
    if (c === building.door.col && r === building.door.row) return "D";
    const onPerimeter =
      c === building.c0 || c === building.c1 || r === building.r0 || r === building.r1;
    return onPerimeter ? "#" : "B";
  }

  if (isRoad(c, r)) return "R";

  // Sidewalk: any non-road, non-building tile orthogonally touching a road.
  if (isRoad(c - 1, r) || isRoad(c + 1, r) || isRoad(c, r - 1) || isRoad(c, r + 1)) {
    return "S";
  }

  return " ";
}

/** Walkable tiles. Everything else ('#', '.') blocks movement. */
const WALKABLE_TILES = new Set([" ", "R", "S", "B", "D"]);

export function isWalkable(tile: string): boolean {
  return WALKABLE_TILES.has(tile);
}

export function isSolid(tile: string): boolean {
  return tile === "#";
}

// ── District / faction lookups ────────────────────────────────────────────────

export function districtAt(c: number, r: number): District | undefined {
  return DISTRICTS.find(d => inRect(c, r, d));
}

/** Which faction owns the territory at a tile (neutral on the grand arteries). */
export function factionAt(c: number, r: number): FactionId {
  return districtAt(c, r)?.faction ?? "neutral";
}

// ── Chunk streaming ───────────────────────────────────────────────────────────

export interface ChunkCoord {
  readonly cx: number;
  readonly cy: number;
}

export interface ChunkData extends ChunkCoord {
  /** Stable cache/lookup key, e.g. "2,3". */
  readonly key: string;
  /** Top-left tile coordinate of the chunk in world-tile space. */
  readonly originCol: number;
  readonly originRow: number;
  /** CHUNK_TILES rows of CHUNK_TILES characters each. */
  readonly tiles: readonly string[];
  /** Pixel-space bounds of the chunk in the world. */
  readonly bounds: { readonly x: number; readonly y: number; readonly w: number; readonly h: number };
}

export function chunkKey(cx: number, cy: number): string {
  return `${cx},${cy}`;
}

function isValidChunk(cx: number, cy: number): boolean {
  return cx >= 0 && cx < CHUNK_COLS && cy >= 0 && cy < CHUNK_ROWS;
}

/** The chunk that contains a world-space pixel position. */
export function chunkAtPixel(px: number, py: number): ChunkCoord {
  return {
    cx: Math.floor(px / CHUNK_PX_SIZE),
    cy: Math.floor(py / CHUNK_PX_SIZE),
  };
}

/**
 * All in-bounds chunk coordinates within `radius` chunks of the player's
 * current chunk (Chebyshev distance). radius=1 → up to a 3×3 block of chunks.
 */
export function chunksNear(px: number, py: number, radius = 1): ChunkCoord[] {
  const { cx, cy } = chunkAtPixel(px, py);
  const result: ChunkCoord[] = [];
  for (let dy = -radius; dy <= radius; dy++) {
    for (let dx = -radius; dx <= radius; dx++) {
      const nx = cx + dx;
      const ny = cy + dy;
      if (isValidChunk(nx, ny)) result.push({ cx: nx, cy: ny });
    }
  }
  return result;
}

const chunkCache = new Map<string, ChunkData>();

/** Generate (and memoise) the tile data for a single chunk on demand. */
export function loadChunk(cx: number, cy: number): ChunkData {
  const key = chunkKey(cx, cy);
  const cached = chunkCache.get(key);
  if (cached) return cached;

  const originCol = cx * CHUNK_TILES;
  const originRow = cy * CHUNK_TILES;

  const tiles: string[] = [];
  for (let r = 0; r < CHUNK_TILES; r++) {
    let row = "";
    for (let c = 0; c < CHUNK_TILES; c++) {
      row += getWorldTile(originCol + c, originRow + r);
    }
    tiles.push(row);
  }

  const data: ChunkData = {
    cx, cy, key, originCol, originRow, tiles,
    bounds: {
      x: originCol * TILE_SIZE,
      y: originRow * TILE_SIZE,
      w: CHUNK_PX_SIZE,
      h: CHUNK_PX_SIZE,
    },
  };

  chunkCache.set(key, data);
  return data;
}

/**
 * Reconcile currently-loaded chunk keys against the chunks the player should
 * now see. Returns which chunks to spawn and which to despawn — the scene can
 * feed `toLoad` into `loadChunk` and tear down `toUnload`.
 */
export function diffChunks(
  loadedKeys: Iterable<string>,
  px: number,
  py: number,
  radius = 1
): { toLoad: ChunkData[]; toUnload: string[] } {
  const want = chunksNear(px, py, radius);
  const wantKeys = new Set(want.map(({ cx, cy }) => chunkKey(cx, cy)));

  const loaded = new Set(loadedKeys);
  const toLoad = want
    .filter(({ cx, cy }) => !loaded.has(chunkKey(cx, cy)))
    .map(({ cx, cy }) => loadChunk(cx, cy));
  const toUnload = [...loaded].filter(k => !wantKeys.has(k));

  return { toLoad, toUnload };
}

// ── Spawn ─────────────────────────────────────────────────────────────────────

/**
 * Player spawn — the sidewalk at the south-west corner of the central
 * crossroads, neutral General Public ground where all four districts meet.
 */
export const PLAYER_SPAWN = { col: 44, row: 44 } as const;
