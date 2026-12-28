import { lines } from "../utils/input.ts";

const VALS = {
  'r': 0,
  'o': 1,
  'y': 2,
  'g': 3,
  'b': 4,
  'v': 5
} as const;

const WAYPOINT_COUNT = 6;

type Waypoint = keyof typeof VALS;

// const SEQ: Waypoint[] = ['r', 'o', 'y', 'g', 'b', 'v'];

const START: Waypoint = 'r';

export function part1(input: string): number {
  const rows = lines(input);
  const path = rows?.[0]?.split("") as Waypoint[];
  let prev: Waypoint = START;
  let distance = 0;

  if (!path) return distance;

  for (const [index, waypoint] of path.entries()) {
    const prevVal = VALS[prev];
    const val = VALS[waypoint];
    
    let dist = val - prevVal;
    if (dist <= 0) dist += WAYPOINT_COUNT;
    prev = waypoint;
    distance += dist;
  }

  return distance;
}

export function part2(input: string): number {
  const rows = lines(input);
  return rows.length;
}
