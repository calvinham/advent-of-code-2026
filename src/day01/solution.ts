// Demo solution showing the shape of a day. Replace with the real Day 1 puzzle.
// Input: groups of numbers separated by blank lines.
// Part 1: largest group total. Part 2: sum of the three largest group totals.
import { blocks } from "../utils/input.ts";
import { sum } from "../utils/math.ts";

function groupTotals(input: string): number[] {
  return blocks(input).map((group) => sum(group.map(Number)));
}

export function part1(input: string): number {
  return Math.max(...groupTotals(input));
}

export function part2(input: string): number {
  const sorted = groupTotals(input).sort((a, b) => b - a);
  return sum(sorted.slice(0, 3));
}
