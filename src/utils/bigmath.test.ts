import { describe, expect, it } from "vitest";
import {
  big,
  bigInts,
  crt,
  gcdBig,
  lcmAll,
  lcmBig,
  maxBig,
  modBig,
  modInverse,
  modPow,
  productBig,
  sumBig,
} from "./bigmath.ts";

const str = (xs: { toString(): string }[]) => xs.map((x) => x.toString());

describe("bignumber.js helpers", () => {
  it("sums and multiplies past 2^53", () => {
    const two60 = big(2).pow(60);
    expect(sumBig([two60, two60]).toString()).toBe(big(2).pow(61).toString());
    expect(productBig([two60, 4]).toString()).toBe(big(2).pow(62).toString());
    expect(maxBig([1, "99999999999999999999", 5]).toString()).toBe("99999999999999999999");
  });
  it("handles exact decimals", () => {
    expect(sumBig([0.1, 0.2]).toString()).toBe("0.3");
  });
  it("gcd / lcm", () => {
    expect(gcdBig(12, -18).toString()).toBe("6");
    expect(lcmBig(4, 6).toString()).toBe("12");
    expect(lcmAll([2, 3, "5", 7]).toString()).toBe("210");
  });
  it("modular arithmetic", () => {
    expect(modBig(-1, 5).toString()).toBe("4");
    expect(modPow(2, 100, 1_000_000_007).toString()).toBe("976371285");
    expect(modInverse(3, 11).toString()).toBe("4");
    expect(() => modInverse(2, 4)).toThrow();
  });
  it("chinese remainder theorem", () => {
    // x ≡ 2 (mod 3), x ≡ 3 (mod 5), x ≡ 2 (mod 7) -> 23
    expect(crt([2, 3, 2], [3, 5, 7]).toString()).toBe("23");
  });
  it("parses big integers from text", () => {
    expect(str(bigInts("a=12345678901234567890 b=-7"))).toEqual(["12345678901234567890", "-7"]);
  });
});
