export type Point = readonly [row: number, col: number];

/** Up, right, down, left. */
export const DIRS4: readonly Point[] = [
  [-1, 0],
  [0, 1],
  [1, 0],
  [0, -1],
];

/** All eight neighbours, clockwise from up. */
export const DIRS8: readonly Point[] = [
  [-1, 0],
  [-1, 1],
  [0, 1],
  [1, 1],
  [1, 0],
  [1, -1],
  [0, -1],
  [-1, -1],
];

export function add([r1, c1]: Point, [r2, c2]: Point): Point {
  return [r1 + r2, c1 + c2];
}

export function inBounds<T>(g: readonly (readonly T[])[], [r, c]: Point): boolean {
  return r >= 0 && r < g.length && c >= 0 && c < (g[0]?.length ?? 0);
}

export function neighbours4<T>(g: readonly (readonly T[])[], p: Point): Point[] {
  return DIRS4.map((d) => add(p, d)).filter((q) => inBounds(g, q));
}

export function neighbours8<T>(g: readonly (readonly T[])[], p: Point): Point[] {
  return DIRS8.map((d) => add(p, d)).filter((q) => inBounds(g, q));
}

/** Stable string key for using points in Sets and Maps. */
export function key([r, c]: Point): string {
  return `${r},${c}`;
}

export function manhattan([r1, c1]: Point, [r2, c2]: Point): number {
  return Math.abs(r1 - r2) + Math.abs(c1 - c2);
}
