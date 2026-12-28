// Demo solution showing the shape of a day. Replace with the real Day 1 puzzle.
// Input: groups of numbers separated by blank lines.
// Part 1: largest group total. Part 2: sum of the three largest group totals.
import { lines } from "../utils/input.ts";

function getIds(input: string): string[] {
  return lines(input);
}

function parseIds(ids: string[]) {
  const map = new Map<string, number>();

  for (const id of ids) {
    if (!id) continue;
    const count = map.get(id);
    if (count) {
      map.set(id, count + 1);
    } else {
      map.set(id, 1);
    }
  };

  return Array.from(map);
}

export function part1(input: string) {
  const ids = parseIds(getIds(input));

  ids.sort(([_a, aVal], [_b, bVal]) => {
    return bVal - aVal;
  });

  let top3Product = 1;
  for (let i = 0; i < 3; i++) {
    const item = ids[i];
    if (!item) continue;
    const [k, v] = item;

    top3Product *= Number(k);
  }

  return top3Product;
}

export function part2(input: string) {
  const ids = parseIds(getIds(input));

  ids.sort(([_a, aVal], [_b, bVal]) => {
    return aVal - bVal;
  });

  console.log(ids);

  let bot3Product = 1;
  for (let i = 0; i < 3; i++) {
    const item = ids[i];
    if (!item) continue;
    const [k] = item;

    bot3Product *= Number(k);
  }

  return bot3Product;
}