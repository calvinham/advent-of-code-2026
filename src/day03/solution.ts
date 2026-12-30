import { grid as toGrid, lines } from "../utils/input.ts";

const getIsTree = (item: unknown) => {
  return typeof item === 'string' && item === '#';
}

export function part1(input: string): number {
  const grid = toGrid(input);

  if (!grid) return 0;

  let squares = 0;

  for (let i = 0; i < grid.length; i++) {
    const row = grid[i];
    if (!row) continue;

    for (let j = 0; j < row?.length; j++){
      if (j === row.length - 1) continue;
      
      if (!getIsTree(row[j] ?? "")) continue;

      const kStart: number = j + 1;
      
      for (let k = kStart; k < row.length; k++) {
        if (!getIsTree(row[k] ?? '')) continue;

        const bottomRow = grid[i + (k - j)];
        const bottomLeft = bottomRow?.[j];
        const bottomRight = bottomRow?.[k];

        if (getIsTree(bottomLeft) && getIsTree(bottomRight)) {
          squares += 1;
        }
      }
    }
  }


  return squares;
}

export function part2(input: string): number {
  const rows = lines(input);
  return rows.length;
}
