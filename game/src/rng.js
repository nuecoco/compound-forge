// A small seeded random source (mulberry32) so a screenshot scene with a fixed
// seed always deals the same rack, while a real game seeds from the clock.
export function makeRng(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A fresh integer seed from the clock, for a real game. */
export function randomSeed() {
  return (Date.now() % 2147483647) + 1;
}

/** Shuffle a copy of `items` with `rng`, in place on the copy. */
export function shuffle(items, rng) {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** One random element of `items` with `rng`. */
export function pick(items, rng) {
  return items[Math.floor(rng() * items.length)];
}
