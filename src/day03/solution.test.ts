import { describe, expect, it } from "vitest";
import { lines, grid, readInput } from "../utils/input.ts";
import { part1, part2 } from "./solution.ts";

const example = readInput(3, "example.txt");

// Paste the puzzle example into example.txt, set the expected values, and unskip.

const test1 = `#..#
.##.
.##.
#..#
`;

const test2 = `#####
#####
#####
#####
#####
`;

describe("day 03", () => {
  it("part 1 solves the example", () => {
    // console.log(grid(example));
    console.log(grid(test1));
    expect(part1(test1)).toBe(2);
    expect(part1(test2)).toBe(30);
    // const sol = part1(readInput(3, 'input.txt'));
    // console.log(sol);
  });

  it.skip("part 2 solves the example", () => {
    expect(part2(example)).toBe(0);
  });
});
