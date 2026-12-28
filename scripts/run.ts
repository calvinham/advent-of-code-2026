import { pathToFileURL } from "node:url";
import { join } from "node:path";
import { readInput } from "../src/utils/input.ts";

const args = process.argv.slice(2);
const useExample = args.includes("--example");
const day = Number(args.find((a) => !a.startsWith("--")));
if (!Number.isInteger(day) || day < 1 || day > 25) {
  console.error("Usage: pnpm day <day 1-25> [--example]");
  process.exit(1);
}

const dd = String(day).padStart(2, "0");
const modPath = pathToFileURL(join(process.cwd(), "src", `day${dd}`, "solution.ts")).href;

type Solver = (input: string) => unknown;
const mod = (await import(modPath)) as { part1?: Solver; part2?: Solver };

const input = readInput(day, useExample ? "example.txt" : "input.txt");
console.log(`Day ${dd}${useExample ? " (example)" : ""}`);

for (const name of ["part1", "part2"] as const) {
  const fn = mod[name];
  if (!fn) continue;
  const start = performance.now();
  const result = fn(input);
  const ms = (performance.now() - start).toFixed(2);
  console.log(`  ${name}: ${String(result)}  (${ms} ms)`);
}
