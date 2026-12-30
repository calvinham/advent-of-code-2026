import { grid as toGrid, lines } from "../utils/input.ts";

class Afforestation {
  isTree(data: unknown) {
    return typeof data === 'string' && data === '#';
  }

  countSquares(grid: string[][]) {
    let squares = 0;

    for (let i = 0; i < grid.length; i++) {
      const row = grid[i];
      if (!row) continue;

      for (let j = 0; j < row?.length; j++){
        if (!this.isTree(row[j] ?? "")) continue;
        
        for (let k = j + 1; k < row.length; k++) {
          if (!this.isTree(row[k] ?? '')) continue;

          const bottomRow = grid[i + (k - j)];
          const bottomLeft = bottomRow?.[j];
          const bottomRight = bottomRow?.[k];

          if (this.isTree(bottomLeft) && this.isTree(bottomRight)) {
            squares += 1;
          }
        }
      }
    }

    return squares;
  }

  countSquaresRotational(grid: string[][]) {
    let squares = 0;

    for (let i = 0; i < grid.length; i++) {
      const row = grid[i];
      if (!row) continue;


      // count non-rotational
      for (let j = 0; j < row.length; j++){
        if (!this.isTree(row[j] ?? "")) continue;
        
        for (let k = j + 1; k < row.length; k++) {
          if (!this.isTree(row[k] ?? "")) continue;

          const bottomRow = grid[i + (k - j)];
          const bottomLeft = bottomRow?.[j];
          const bottomRight = bottomRow?.[k];

          if (this.isTree(bottomLeft) && this.isTree(bottomRight)) {
            squares += 1;
          }
        }
      }

      // count rotational
      for (let j = 0; j < row.length; j++) {

      }
    }

    return squares;
  }
}



export function part1(input: string): number {
  const grid = toGrid(input);

  if (!grid) return 0;

  const af = new Afforestation();

  return af.countSquares(grid);
}

export function part2(input: string): number {
  const rows = lines(input);
  return rows.length;
}
