import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

/** Path to the directory for a given day, e.g. src/day03. */
export function dayDir(day: number): string {
  const here = dirname(fileURLToPath(import.meta.url));
  return join(here, "..", `day${String(day).padStart(2, "0")}`);
}

/** Read a puzzle input file for a day. Throws a helpful error if it's missing. */
export function readInput(day: number, file: "input.txt" | "example.txt" = "input.txt"): string {
  const path = join(dayDir(day), file);
  if (!existsSync(path)) {
    throw new Error(
      `Missing ${path}.\n` +
        (file === "input.txt"
          ? `Paste your puzzle input there, or run \`pnpm fetch ${day}\` with AOC_SESSION set.`
          : `Paste the example from the puzzle description there.`),
    );
  }
  return readFileSync(path, "utf8").replace(/\r\n/g, "\n").trimEnd();
}

/** Split input into lines (trailing newline removed). */
export function lines(input: string): string[] {
  return input.trimEnd().split("\n");
}

/** Split input into blank-line-separated blocks, each as an array of lines. */
export function blocks(input: string): string[][] {
  return input
    .trimEnd()
    .split(/\n\s*\n/)
    .map((b) => b.split("\n"));
}

/** Extract all integers (including negatives) from a string. */
export function ints(s: string): number[] {
  return (s.match(/-?\d+/g) ?? []).map(Number);
}

/** Parse input into a 2D grid of characters, indexed grid[row][col]. */
export function grid(input: string): string[][] {
  return lines(input).map((l) => [...l]);
}
