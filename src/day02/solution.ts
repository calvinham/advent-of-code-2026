import { lines } from "../utils/input.ts";

type WayPoint = 'r' | 'o' | 'y' | 'g' | 'b' | 'v';
class Waypoints {
  static VALS = {
    'r': 0,
    'o': 1,
    'y': 2,
    'g': 3,
    'b': 4,
    'v': 5
  } as const;
  
  static SEQ: WayPoint[] = ['r', 'o', 'y', 'g', 'b', 'v'];

  static COUNT = Waypoints.SEQ.length;

  static START: WayPoint = Waypoints.SEQ[0] ?? 'r';

  getDistance(path: WayPoint[]) {
    let prev: WayPoint = Waypoints.START;
    let distance = 0;

    if (!path || !path.length) return distance;

    for (const waypoint of path) {
      const prevVal = Waypoints.VALS[prev];
      const val = Waypoints.VALS[waypoint];
      
      let dist = val - prevVal;
      if (dist <= 0) dist += Waypoints.COUNT;
      prev = waypoint;
      distance += dist;
    }

    return distance;
  }

  sortWayPointsByMaxDistance() {
    const seq = [...Waypoints.SEQ];
    const reversed = seq.reverse();
    return [Waypoints.START, ...reversed.slice(0, Waypoints.COUNT - 1)];
  }

  getMaxDistance(path: WayPoint[]) {
    const byMaxDist = this.sortWayPointsByMaxDistance();

    const byWeight: WayPointMap<number> = byMaxDist.reduce((prev, curr, i) => {
      const weight = (i * -1) + 6;
      prev[curr] = weight;
      return prev;
    }, {} as WayPointMap<number>);

    const sortedPath = path.sort((a, b) => {
      const bWeight = byWeight[b];
      const aWeight = byWeight[a];
      return bWeight - aWeight;
    });

    const distance = this.getDistance(sortedPath);


    return distance;
  }
}

export function part1(input: string): number {
  const rows = lines(input);
  const path = rows?.[0]?.split("") as WayPoint[];
 
  const handler = new Waypoints();

  return handler.getDistance(path);
}

type WayPointMap<T> = Record<WayPoint, T>;

export function part2(input: string): number {
  const rows = lines(input);
  const path = rows?.[0]?.split("") as WayPoint[];

  const wp = new Waypoints();

  return wp.getMaxDistance(path);
}
