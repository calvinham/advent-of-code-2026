import { lines } from "../utils/input.ts";

type Waypoint = 'r' | 'o' | 'y' | 'g' | 'b' | 'v';
class Waypoints {
  static VALS = {
    'r': 0,
    'o': 1,
    'y': 2,
    'g': 3,
    'b': 4,
    'v': 5
  } as const;
  
  static SEQ: Waypoint[] = ['r', 'o', 'y', 'g', 'b', 'v'];

  // static LONGEST_SEQ: Waypoint[] = 
  
  static COUNT = Waypoints.SEQ.length;

  static START: Waypoint = Waypoints.SEQ[0] ?? 'r';

  getDistance(path: Waypoint[]) {
    let prev: Waypoint = Waypoints.START;
    let distance = 0;

    if (!path) return distance;

    for (const [index, waypoint] of path.entries()) {
      const prevVal = Waypoints.VALS[prev];
      const val = Waypoints.VALS[waypoint];
      
      let dist = val - prevVal;
      if (dist <= 0) dist += Waypoints.COUNT;
      prev = waypoint;
      distance += dist;
    }

    return distance;
  }
  
}

export function part1(input: string): number {
  const rows = lines(input);
  const path = rows?.[0]?.split("") as Waypoint[];
 
  const handler = new Waypoints();

  return handler.getDistance(path);
}

// const MAX_DIST_ORDER: Waypoint[] = ['r', 'v', 'b', 'g', 'y', 'o'];

export function part2(input: string): number {
  const rows = lines(input);
  const path = rows?.[0]?.split("") as Waypoint[];





  return 0;
}
