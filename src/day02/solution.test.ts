import { describe, expect, it } from "vitest";
import { readInput } from "../utils/input.ts";
import { part1, part2 } from "./solution.ts";

const example = readInput(2, "input.txt");

// Paste the puzzle example into example.txt, set the expected values, and unskip.
describe("day 02", () => {
  it("part 1 solves the example", () => {
    expect(part1(example)).toBe(11);
  });

  it.skip("part 2 solves the example", () => {
    expect(part2(example)).toBe(0);
  });
});
