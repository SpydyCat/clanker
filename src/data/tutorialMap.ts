/**
 * Tutorial map data — L-shaped tromino layout.
 *
 * Character legend (one char = one TILE_SIZE × TILE_SIZE pixel tile):
 *  ' ' – open floor (walkable)
 *  '#' – wall (outer edge of the L)
 *  'O' – obstacle / debris crate (solid, blocks movement)
 *  '.' – void (outside the L; skipped by the renderer)
 *
 * L-shape arms:
 *   TOP_ARM    cols 0-13, rows 0-19   (vertical bar of the L)
 *   BOTTOM_ARM cols 0-27, rows 9-19   (horizontal bar of the L)
 *
 * Both arms share the same bottom row (19) so the bottom wall is flush/even.
 *
 * Pixel dimensions at TILE_SIZE=32:
 *   Top arm:    448 × 672 px
 *   Bottom arm: 896 × 352 px
 *   Bounding box: 896 × 864 px (28 × 27 tiles)
 */

export const TILE_SIZE = 32;
export const MAP_COLS  = 28;   // 0-27
export const MAP_ROWS  = 20;   // 0-19

/** L-shape arm extents (tile indices, inclusive). */
export const TOP_ARM    = { c0: 0, c1: 13, r0: 0, r1: 19 } as const;
export const BOTTOM_ARM = { c0: 0, c1: 27, r0: 9, r1: 19 } as const;

/**
 * Obstacle (debris crate) blocks: [colStart, colEnd, rowStart, rowEnd].
 * Each is a 2×2 solid block.
 */
export const OBSTACLE_BLOCKS: ReadonlyArray<readonly [number, number, number, number]> = [
  [ 9, 10,  2,  3],   // top arm — tucked along right side
];

/**
 * World-space [centerX, topY] for each obstacle's "debris" label.
 * topY is the y of the top edge of the block so text anchored at
 * origin(0.5, 1) sits flush above the crate.
 */
export const DEBRIS_LABEL_POSITIONS: ReadonlyArray<readonly [number, number]> =
  OBSTACLE_BLOCKS.map(([c0, c1, r0]): readonly [number, number] => [
    ((c0 + c1 + 1) * TILE_SIZE) / 2,
    r0 * TILE_SIZE,
  ]);

// ── Tile character builder ────────────────────────────────────────────────────

function isInMap(c: number, r: number): boolean {
  const inTop = c >= TOP_ARM.c0 && c <= TOP_ARM.c1 && r >= TOP_ARM.r0 && r <= TOP_ARM.r1;
  const inBot = c >= BOTTOM_ARM.c0 && c <= BOTTOM_ARM.c1 && r >= BOTTOM_ARM.r0 && r <= BOTTOM_ARM.r1;
  return inTop || inBot;
}

function isObstacle(c: number, r: number): boolean {
  return OBSTACLE_BLOCKS.some(
    ([c0, c1, r0, r1]) => c >= c0 && c <= c1 && r >= r0 && r <= r1
  );
}

function getTile(c: number, r: number): string {
  if (!isInMap(c, r)) return ".";
  if (isObstacle(c, r)) return "O";
  const wall =
    !isInMap(c - 1, r) ||
    !isInMap(c + 1, r) ||
    !isInMap(c, r - 1) ||
    !isInMap(c, r + 1);
  return wall ? "#" : " ";
}

function buildMap(): readonly string[] {
  const rows: string[] = [];
  for (let r = 0; r < MAP_ROWS; r++) {
    let row = "";
    for (let c = 0; c < MAP_COLS; c++) row += getTile(c, r);
    rows.push(row);
  }
  return rows;
}

export const TUTORIAL_MAP: readonly string[] = buildMap();

// ── Spawn / hint positions ────────────────────────────────────────────────────

/** Player spawn: top-left of the top arm (col 2, row 3). */
export const PLAYER_SPAWN = { col: 2, row: 3 } as const;

/**
 * "WASD TO MOVE" floor label — just below the player's first steps
 * (col 4, row 7 — clear of all obstacles).
 */
export const WASD_HINT_POS = {
  x: TILE_SIZE * 4,
  y: TILE_SIZE * 7 + TILE_SIZE / 2,
} as const;

/** "LEFT CLICK TO ATTACK" floor label \u2014 below the single debris block. */
export const ATTACK_HINT_POS = {
  x: 10 * TILE_SIZE,        // centred on the block (cols 9\u201310)
  y: 4 * TILE_SIZE + 10,    // just below its bottom edge (row 3 bottom = 4*32)
} as const;

/** Scrap metal pickup — in the open right section of the shifted bottom arm. */
export const SCRAP_SPAWN = { col: 16, row: 15 } as const;

/**
 * Recycling machine — a 3×3 tile structure tucked into the bottom-left corner.
 * [colStart, colEnd, rowStart, rowEnd] (inclusive). Row 18 is the last floor
 * row above the bottom wall (row 19); col 1 is the first floor col.
 */
export const RECYCLER_BLOCK = { c0: 1, c1: 3, r0: 16, r1: 18 } as const;

/**
 * 3D Printer — a 6×9 tile structure in the bottom-right corner.
 * The long side is vertical. Right edge (col 26) sits against the right wall
 * (col 27); bottom edge (row 18) sits one tile above the bottom wall (row 19).
 */
export const PRINTER_BLOCK = { c0: 21, c1: 26, r0: 10, r1: 18 } as const;

/**
 * Printer door: an opening in the printer's left face, one tile above the
 * bottom wall. The player approaches from the open floor to the left and
 * presses E to enter the crafting / slot customization interface.
 */
export const PRINTER_DOOR = { col: 21, row: 18 } as const;

/**
 * Elevator — a compact 3×4 tile shaft in the open middle of the top arm, clear
 * of the debris crate, recycler, and printer. Riding it transitions the player
 * out of the tutorial and into the open world.
 */
export const ELEVATOR_BLOCK = { c0: 9, c1: 11, r0: 11, r1: 14 } as const;

/**
 * Elevator door: an opening in the shaft's south face. The player approaches
 * from the open floor below and presses E to descend to the open world.
 */
export const ELEVATOR_DOOR = { col: 10, row: 14 } as const;
