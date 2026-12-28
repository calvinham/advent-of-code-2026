import { describe, expect, it } from "vitest";
import { blocks, grid, ints, lines } from "./input.ts";
import { counts, gcd, lcm, mod, range, sum } from "./math.ts";
import { inBounds, manhattan, neighbours4 } from "./grid.ts";

describe("input helpers", () => {
  it("splits lines and strips the trailing newline", () => {
    expect(lines("a\nb\nc\n")).toEqual(["a", "b", "c"]);
  });
  it("splits blocks on blank lines", () => {
    expect(blocks("1\n2\n\n3\n")).toEqual([["1", "2"], ["3"]]);
  });
  it("extracts signed integers", () => {
    expect(ints("x=-3, y=12 z7")).toEqual([-3, 12, 7]);
  });
  it("builds a character grid", () => {
    expect(grid("ab\ncd")).toEqual([
      ["a", "b"],
      ["c", "d"],
    ]);
  });
});

describe("math helpers", () => {
  it("sums and counts", () => {
    expect(sum([1, 2, 3])).toBe(6);
    expect(counts("aab")).toEqual(
      new Map([
        ["a", 2],
        ["b", 1],
      ]),
    );
  });
  it("gcd / lcm / mod", () => {
    expect(gcd(12, 18)).toBe(6);
    expect(lcm(4, 6)).toBe(12);
    expect(mod(-1, 5)).toBe(4);
  });
  it("range", () => {
    expect(range(0, 3)).toEqual([0, 1, 2]);
    expect(range(3, 0, -1)).toEqual([3, 2, 1]);
  });
});

describe("grid helpers", () => {
  const g = grid("abc\ndef");
  it("bounds and neighbours", () => {
    expect(inBounds(g, [1, 2])).toBe(true);
    expect(inBounds(g, [2, 0])).toBe(false);
    expect(neighbours4(g, [0, 0])).toEqual([
      [0, 1],
      [1, 0],
    ]);
  });
  it("manhattan distance", () => {
    expect(manhattan([0, 0], [2, 3])).toBe(5);
  });
});
