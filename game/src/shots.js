// The screenshot scenes behind ?shot=start|play|chain|end. Each one plays the
// real rules forward from a fresh game with a fixed seed, steered by a simple
// autopilot (always forge the highest-scoring valid pair in the rack), so the
// frame is what a short game really looks like and the same seed always gives
// the same frame.
import { validPairs } from './words.js';
import { pointsFor } from './game.js';

/** The autopilot's move: the valid pair in the rack worth the most points. */
export function autopilotMove(game) {
  const pairs = validPairs(game.rack);
  if (pairs.length === 0) return null;
  let best = pairs[0];
  let bestPoints = -1;
  for (const [i, j, word] of pairs) {
    const shares = game.lastParts.includes(game.rack[i]) || game.lastParts.includes(game.rack[j]);
    const chain = shares ? game.chain + 1 : 0;
    const points = pointsFor(word, game.level, chain);
    if (points > bestPoints) {
      bestPoints = points;
      best = [i, j, word];
    }
  }
  return best;
}

/**
 * The chain-seeking move: among valid pairs, prefer one sharing a part with
 * the last forged word (it extends the chain); otherwise the best pair.
 */
export function chainMove(game) {
  const pairs = validPairs(game.rack);
  if (pairs.length === 0) return null;
  const chained = pairs.filter(
    ([i, j]) => game.lastParts.includes(game.rack[i]) || game.lastParts.includes(game.rack[j]),
  );
  const pool = chained.length > 0 ? chained : pairs;
  let best = pool[0];
  let bestPoints = -1;
  for (const [i, j, word] of pool) {
    const shares = game.lastParts.includes(game.rack[i]) || game.lastParts.includes(game.rack[j]);
    const chain = shares ? game.chain + 1 : 0;
    const points = pointsFor(word, game.level, chain);
    if (points > bestPoints) {
      bestPoints = points;
      best = [i, j, word];
    }
  }
  return best;
}

/** Play `count` forges with the autopilot, or until the game ends. */
export function autopilotForges(game, count) {
  for (let n = 0; n < count; n += 1) {
    if (game.screen !== 'play') break;
    const move = autopilotMove(game);
    if (move === null) break;
    game.select(move[0]);
    game.select(move[1]);
    game.forge();
  }
}

/** Play forges with the chain-seeking pilot until a chain shows, or the game ends. */
export function chainForges(game) {
  for (let n = 0; n < 10 && game.screen === 'play'; n += 1) {
    const move = chainMove(game);
    if (move === null) break;
    game.select(move[0]);
    game.select(move[1]);
    game.forge();
    if (game.chain >= 1 && game.forgesLeft > 0) break;
  }
}

/**
 * Set `game` to the named scene (start, play, chain or end; any other name is
 * start) and return the seed the scene used.
 */
export function stageShot(name, game) {
  game.newGame(1);
  if (name !== 'play' && name !== 'chain' && name !== 'end') {
    return { seed: 1 };
  }
  game.start();
  if (name === 'end') {
    // Play well until the ten forges run out: the end screen with a real score.
    autopilotForges(game, 10);
    return { seed: 1 };
  }
  if (name === 'chain') {
    // Forge with the chain-seeking pilot until a chain is showing mid-game.
    chainForges(game);
    return { seed: 1 };
  }
  // play: five forges in, mid-game, with a forged word and points on screen.
  autopilotForges(game, 5);
  return { seed: 1 };
}
