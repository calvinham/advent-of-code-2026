import { describe, expect, it } from "vitest";
import { readInput } from "../utils/input.ts";
import { part1, part2 } from "./solution.ts";

const example = readInput(1, "example.txt");

describe("day 01", () => {
  it("part 1 solves the example", () => {
    expect(part1(example)).toBe(24000);
  });

  it("part 2 solves the example", () => {
    expect(part2(example)).toBe(45000);
  });
});
