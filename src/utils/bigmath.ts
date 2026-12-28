// Helpers for native bigint, for puzzles whose answers exceed Number.MAX_SAFE_INTEGER (2^53 - 1).
// Use bigint literals (1n) or BigInt(x). Mixing bigint and number throws, so convert at the edges.

export function sumBig(xs: Iterable<bigint>): bigint {
  let total = 0n;
  for (const x of xs) total += x;
  return total;
}

export function productBig(xs: Iterable<bigint>): bigint {
  let total = 1n;
  for (const x of xs) total *= x;
  return total;
}

export function absBig(n: bigint): bigint {
  return n < 0n ? -n : n;
}

export function gcdBig(a: bigint, b: bigint): bigint {
  a = absBig(a);
  b = absBig(b);
  while (b !== 0n) [a, b] = [b, a % b];
  return a;
}

export function lcmBig(a: bigint, b: bigint): bigint {
  if (a === 0n || b === 0n) return 0n;
  return absBig(a / gcdBig(a, b)) * absBig(b);
}

/** LCM of many values; the classic "when do all cycles line up" answer. */
export function lcmAll(xs: Iterable<bigint | number>): bigint {
  let acc = 1n;
  for (const x of xs) acc = lcmBig(acc, BigInt(x));
  return acc;
}

/** Modulo that is always non-negative for positive m. */
export function modBig(n: bigint, m: bigint): bigint {
  return ((n % m) + m) % m;
}

/** (base ** exp) % m without overflowing intermediate values. */
export function modPow(base: bigint, exp: bigint, m: bigint): bigint {
  let result = 1n;
  base = modBig(base, m);
  while (exp > 0n) {
    if (exp & 1n) result = (result * base) % m;
    base = (base * base) % m;
    exp >>= 1n;
  }
  return result;
}

/** Modular inverse of a mod m (m prime or gcd(a, m) = 1). Throws if none exists. */
export function modInverse(a: bigint, m: bigint): bigint {
  let [oldR, r] = [modBig(a, m), m];
  let [oldS, s] = [1n, 0n];
  while (r !== 0n) {
    const q = oldR / r;
    [oldR, r] = [r, oldR - q * r];
    [oldS, s] = [s, oldS - q * s];
  }
  if (oldR !== 1n) throw new Error(`${a} has no inverse mod ${m}`);
  return modBig(oldS, m);
}

/** Chinese Remainder Theorem for pairwise-coprime moduli. Returns the smallest x with x ≡ r_i (mod m_i). */
export function crt(remainders: bigint[], moduli: bigint[]): bigint {
  if (remainders.length !== moduli.length)
    throw new Error("remainders and moduli differ in length");
  const M = productBig(moduli);
  let x = 0n;
  for (let i = 0; i < moduli.length; i++) {
    const mi = moduli[i]!;
    const Mi = M / mi;
    x += remainders[i]! * Mi * modInverse(Mi, mi);
  }
  return modBig(x, M);
}

/** Extract all integers from a string as bigints. */
export function bigInts(s: string): bigint[] {
  return (s.match(/-?\d+/g) ?? []).map(BigInt);
}
