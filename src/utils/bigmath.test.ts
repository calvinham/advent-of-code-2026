import { describe, expect, it } from "vitest";
import {
  bigInts,
  crt,
  gcdBig,
  lcmAll,
  lcmBig,
  modBig,
  modInverse,
  modPow,
  productBig,
  sumBig,
} from "./bigmath.ts";

describe("bigint helpers", () => {
  it("sums and multiplies past 2^53", () => {
    const big = 2n ** 60n;
    expect(sumBig([big, big])).toBe(2n ** 61n);
    expect(productBig([big, 4n])).toBe(2n ** 62n);
  });
  it("gcd / lcm", () => {
    expect(gcdBig(12n, -18n)).toBe(6n);
    expect(lcmBig(4n, 6n)).toBe(12n);
    expect(lcmAll([2, 3, 5n, 7])).toBe(210n);
  });
  it("modular arithmetic", () => {
    expect(modBig(-1n, 5n)).toBe(4n);
    expect(modPow(2n, 100n, 1_000_000_007n)).toBe(976371285n);
    expect(modInverse(3n, 11n)).toBe(4n);
    expect(() => modInverse(2n, 4n)).toThrow();
  });
  it("chinese remainder theorem", () => {
    // x ≡ 2 (mod 3), x ≡ 3 (mod 5), x ≡ 2 (mod 7) -> 23
    expect(crt([2n, 3n, 2n], [3n, 5n, 7n])).toBe(23n);
  });
  it("parses bigints from text", () => {
    expect(bigInts("a=12345678901234567890 b=-7")).toEqual([12345678901234567890n, -7n]);
  });
});
