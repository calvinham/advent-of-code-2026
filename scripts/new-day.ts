import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const day = Number(process.argv[2]);
if (!Number.isInteger(day) || day < 1 || day > 25) {
  console.error("Usage: pnpm new <day 1-25>");
  process.exit(1);
}

const dd = String(day).padStart(2, "0");
const dir = join("src", `day${dd}`);
if (existsSync(dir)) {
  console.error(`${dir} already exists.`);
  process.exit(1);
}
mkdirSync(dir, { recursive: true });

writeFileSync(
  join(dir, "solution.ts"),
  `import { lines } from "../utils/input.ts";

export function part1(input: string): number {
  const rows = lines(input);
  return rows.length;
}

export function part2(input: string): number {
  const rows = lines(input);
  return rows.length;
}
`,
);

writeFileSync(
  join(dir, "solution.test.ts"),
  `import { describe, expect, it } from "vitest";
import { readInput } from "../utils/input.ts";
import { part1, part2 } from "./solution.ts";

const example = readInput(${day}, "example.txt");

// Paste the puzzle example into example.txt, set the expected values, and unskip.
describe("day ${dd}", () => {
  it.skip("part 1 solves the example", () => {
    expect(part1(example)).toBe(0);
  });

  it.skip("part 2 solves the example", () => {
    expect(part2(example)).toBe(0);
  });
});
`,
);

writeFileSync(join(dir, "example.txt"), "");

console.log(`Created ${dir}/`);
console.log(
  `  1. Paste the example into ${dir}/example.txt and set expected values in solution.test.ts`,
);
console.log(`  2. Put your input in ${dir}/input.txt (or run: pnpm fetch ${day})`);
console.log(`  3. pnpm test:watch   # red -> green`);
console.log(`  4. pnpm day ${day}      # run against the real input`);
