import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const YEAR = 2026;

const day = Number(process.argv[2]);
if (!Number.isInteger(day) || day < 1 || day > 25) {
  console.error("Usage: pnpm fetch <day 1-25>");
  process.exit(1);
}

// Minimal .env loader so we don't need a dependency.
if (!process.env.AOC_SESSION && existsSync(".env")) {
  for (const line of readFileSync(".env", "utf8").split("\n")) {
    const m = line.match(/^\s*AOC_SESSION\s*=\s*(.+?)\s*$/);
    if (m?.[1]) process.env.AOC_SESSION = m[1].replace(/^["']|["']$/g, "");
  }
}

const session = process.env.AOC_SESSION;
if (!session) {
  console.error("AOC_SESSION is not set. Copy .env.example to .env and fill it in.");
  process.exit(1);
}

const dd = String(day).padStart(2, "0");
const dir = join("src", `day${dd}`);
if (!existsSync(dir)) {
  console.error(`${dir} does not exist. Run: pnpm new ${day}`);
  process.exit(1);
}
const target = join(dir, "input.txt");
if (existsSync(target)) {
  console.log(`${target} already exists; not overwriting.`);
  process.exit(0);
}

const res = await fetch(`https://adventofcode.com/${YEAR}/day/${day}/input`, {
  headers: {
    cookie: `session=${session}`,
    "user-agent": "github.com/calvinham/advent-of-code-2026 fetch-input script",
  },
});
if (!res.ok) {
  console.error(`Request failed: ${res.status} ${res.statusText}`);
  console.error(await res.text());
  process.exit(1);
}
writeFileSync(target, await res.text());
console.log(`Saved ${target}`);
