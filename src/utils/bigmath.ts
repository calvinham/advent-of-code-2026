// Arbitrary-precision math via bignumber.js, for answers beyond Number.MAX_SAFE_INTEGER (2^53 - 1)
// or anything needing exact decimals. Construct with big(x) and read results with .toString() / .toFixed().
import BigNumber from "bignumber.js";

export { BigNumber };

export type BigInput = BigNumber.Value;

/** Shorthand constructor: big(5), big("123456789012345678901234567890"). */
export function big(x: BigInput): BigNumber {
  return new BigNumber(x);
}

export function sumBig(xs: Iterable<BigInput>): BigNumber {
  let total = big(0);
  for (const x of xs) total = total.plus(x);
  return total;
}

export function productBig(xs: Iterable<BigInput>): BigNumber {
  let total = big(1);
  for (const x of xs) total = total.times(x);
  return total;
}

export function maxBig(xs: Iterable<BigInput>): BigNumber {
  return BigNumber.max(...[...xs]);
}

export function minBig(xs: Iterable<BigInput>): BigNumber {
  return BigNumber.min(...[...xs]);
}

export function gcdBig(a: BigInput, b: BigInput): BigNumber {
  let x = big(a).abs();
  let y = big(b).abs();
  while (!y.isZero()) [x, y] = [y, x.mod(y)];
  return x;
}

export function lcmBig(a: BigInput, b: BigInput): BigNumber {
  const x = big(a);
  const y = big(b);
  if (x.isZero() || y.isZero()) return big(0);
  return x.div(gcdBig(x, y)).times(y).abs();
}

/** LCM of many values; the classic "when do all cycles line up" answer. */
export function lcmAll(xs: Iterable<BigInput>): BigNumber {
  let acc = big(1);
  for (const x of xs) acc = lcmBig(acc, x);
  return acc;
}

/** Modulo that is always non-negative for positive m. */
export function modBig(n: BigInput, m: BigInput): BigNumber {
  const mm = big(m);
  return big(n).mod(mm).plus(mm).mod(mm);
}

/** (base ** exp) % m without overflowing intermediate values. Integers only. */
export function modPow(base: BigInput, exp: BigInput, m: BigInput): BigNumber {
  const mm = big(m);
  let result = big(1);
  let b = modBig(base, mm);
  let e = big(exp);
  while (e.isGreaterThan(0)) {
    if (e.mod(2).isEqualTo(1)) result = result.times(b).mod(mm);
    b = b.times(b).mod(mm);
    e = e.idiv(2);
  }
  return result;
}

/** Modular inverse of a mod m (m prime or gcd(a, m) = 1). Throws if none exists. */
export function modInverse(a: BigInput, m: BigInput): BigNumber {
  const mm = big(m);
  let [oldR, r] = [modBig(a, mm), mm];
  let [oldS, s] = [big(1), big(0)];
  while (!r.isZero()) {
    const q = oldR.idiv(r);
    [oldR, r] = [r, oldR.minus(q.times(r))];
    [oldS, s] = [s, oldS.minus(q.times(s))];
  }
  if (!oldR.isEqualTo(1))
    throw new Error(`${big(a).toString()} has no inverse mod ${mm.toString()}`);
  return modBig(oldS, mm);
}

/** Chinese Remainder Theorem for pairwise-coprime moduli. Returns the smallest x with x ≡ r_i (mod m_i). */
export function crt(remainders: BigInput[], moduli: BigInput[]): BigNumber {
  if (remainders.length !== moduli.length)
    throw new Error("remainders and moduli differ in length");
  const M = productBig(moduli);
  let x = big(0);
  for (let i = 0; i < moduli.length; i++) {
    const mi = big(moduli[i]!);
    const Mi = M.idiv(mi);
    x = x.plus(big(remainders[i]!).times(Mi).times(modInverse(Mi, mi)));
  }
  return modBig(x, M);
}

/** Extract all integers from a string as BigNumbers. */
export function bigInts(s: string): BigNumber[] {
  return (s.match(/-?\d+/g) ?? []).map(big);
}
