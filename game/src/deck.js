// The part rack: which word-parts the player holds, and how new ones arrive.
// A rack always holds RACK_SIZE parts and always holds at least one pair that
// forges into a real compound word, so the player is never stuck.
import { COMPOUNDS, PARTS, validPairs } from './words.js';
import { pick, shuffle } from './rng.js';

export const RACK_SIZE = 8;

/** Deal a fresh rack: both parts of two compounds, then random parts to fill. */
export function dealRack(rng) {
  const chosen = shuffle(COMPOUNDS, rng).slice(0, 2);
  const rack = chosen.flat();
  while (rack.length < RACK_SIZE) rack.push(pick(PARTS, rng));
  return shuffle(rack, rng);
}

/**
 * Replace the parts at `used` (rack indexes) with fresh draws, then make sure
 * the rack still holds a forgeable pair, and — when `lastParts` names the
 * parts of the last forged word — that one of its pairs shares a part with
 * that word, so a chain is always on the table for the player to find.
 */
export function refillRack(rack, used, rng, lastParts = []) {
  const next = rack.slice();
  for (const i of used) next[i] = pick(PARTS, rng);
  ensurePlayable(next, rng);
  ensureChainable(next, used, lastParts, rng);
  return next;
}

/**
 * If no pair in the rack shares a part with `lastParts`, plant one: pick a
 * compound that shares a part with the last forged word and put its two
 * parts into the freed slots. When the last word shares nothing with any
 * compound, the rack is left as it is.
 */
export function ensureChainable(rack, used, lastParts, rng) {
  if (lastParts.length === 0 || used.length < 2) return;
  const pairs = validPairs(rack);
  if (pairs.some(([i, j]) => lastParts.includes(rack[i]) || lastParts.includes(rack[j]))) return;
  const sharers = COMPOUNDS.filter(
    ([a, b]) =>
      (lastParts.includes(a) || lastParts.includes(b)) && !(a === lastParts[0] && b === lastParts[1]),
  );
  if (sharers.length === 0) return;
  const [a, b] = pick(sharers, rng);
  rack[used[0]] = a;
  rack[used[1]] = b;
}

/** If the rack holds no valid pair, swap one slot for a part that pairs up. */
export function ensurePlayable(rack, rng) {
  if (validPairs(rack).length > 0) return;
  const slot = Math.floor(rng() * rack.length);
  const others = rack.filter((_, i) => i !== slot);
  const mates = [];
  for (const [a, b] of COMPOUNDS) {
    if (others.includes(a)) mates.push(b);
    if (others.includes(b)) mates.push(a);
  }
  rack[slot] = mates.length > 0 ? pick(mates, rng) : pick(PARTS, rng);
}
