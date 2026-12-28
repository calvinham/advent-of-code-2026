import { describe, expect, it } from "vitest";
import { readInput } from "../utils/input.ts";
import { part1, part2 } from "./solution.ts";

const example = readInput(1, "example.txt");

describe("day 01", () => {
  it("Get the product for the most common 3 ids", () => {
    const p1 = part1(example);
    console.log(p1);
  });

  it("Get the product for the least common 3 ids", () => {
    const p2 = part2(example);
    console.log(p2);
    expect(p2).toBe(120);
  });
});

