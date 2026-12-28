# Advent of Code 2026

Solutions in TypeScript. Tests run against the puzzle examples; the real inputs stay out of git.

## Setup

```sh
pnpm install
cp .env.example .env   # optional: add your AoC session cookie to auto-download inputs
```

## Daily loop

```sh
pnpm new 3              # scaffold src/day03/
pnpm fetch 3            # download input.txt (needs AOC_SESSION), or paste it in by hand
pnpm test:watch         # paste the example into example.txt, set expectations, make it pass
pnpm day 3              # run part1 and part2 against the real input, with timings
pnpm day 3 --example    # same, against example.txt
```

## Layout

```
src/
  dayNN/
    solution.ts        part1(input) and part2(input)
    solution.test.ts   example-based tests
    example.txt        example from the puzzle text (committed)
    input.txt          your personal input (gitignored)
  utils/
    input.ts           readInput, lines, blocks, ints, grid
    math.ts            sum, product, gcd, lcm, mod, counts, range
    bigmath.ts         bignumber.js: big, sumBig, lcmAll, modPow, modInverse, crt
    grid.ts            directions, neighbours, bounds, manhattan
scripts/               new-day, run, fetch-input
```

## Checks

```sh
pnpm typecheck
pnpm lint      # prettier --check
pnpm format
pnpm test
```

Inputs are gitignored because Advent of Code asks that they not be redistributed.
