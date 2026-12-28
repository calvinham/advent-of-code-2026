import { describe, expect, it } from "vitest";
import { readInput } from "../utils/input.ts";
import { part1, part2 } from "./solution.ts";

const example = readInput(2, "example.txt");

// Paste the puzzle example into example.txt, set the expected values, and unskip.
describe("day 02", () => {
  it.skip("part 1 solves the example", () => {
    expect(part1("roygbv")).toBe(11);
  });

  it("part 2 solves the example", () => {
    expect(part2("vrvbvg")).toBe(33);
    expect(part2("groovyyoyo")).toBe(55);
    expect(part2("roygbvroygbvroygbv")).toBe(103);
  });

  it("solve part 2", () => {
    const val = part2(readInput(2, 'input.txt'));
    console.log(val);
  })
});
