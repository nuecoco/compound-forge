// Compound Forge: the game state and its rules. A game is ten forges. Each
// forge picks two parts from the rack, first then second: when they join into
// a real compound word the player scores; when they do not, a strike. Three
// strikes end the game early. A forged word that shares a part with the last
// forged word extends a chain and multiplies the points. Every four good
// forges raise the level, and higher levels pay more per letter.
import { compoundOf } from './words.js';
import { dealRack, refillRack } from './deck.js';
import { makeRng, randomSeed } from './rng.js';

export const FORGES_PER_GAME = 10;
export const MAX_STRIKES = 3;
export const LEVEL_EVERY = 4;

/** Points for a forged word: 5 per letter, times the level, times the chain. */
export function pointsFor(word, level, chain) {
  return Math.round(5 * word.length * level * chainMultiplier(chain));
}

/** The chain's score multiplier, capped at x3 however long the chain runs. */
export function chainMultiplier(chain) {
  return 1 + Math.min(chain, 4) * 0.5;
}

export class ForgeGame {
  constructor(seed = randomSeed()) {
    this.rng = makeRng(seed);
    this.best = 0;
    this.newGame();
  }

  newGame(seed) {
    if (seed !== undefined) this.rng = makeRng(seed);
    this.screen = 'title';
    this.rack = dealRack(this.rng);
    this.anvil = [null, null];
    this.score = 0;
    this.strikes = 0;
    this.forgesLeft = FORGES_PER_GAME;
    this.level = 1;
    this.chain = 0;
    this.goodForges = 0;
    this.lastParts = [];
    this.history = [];
    this.message = 'Pick two parts, first then second. Order matters.';
    this.messageKind = 'info';
  }

  start() {
    this.screen = 'play';
    this.message = 'Forge your first word!';
    this.messageKind = 'info';
  }

  /** Put rack part `index` on the anvil (first empty slot), or take it off. */
  select(index) {
    if (this.screen !== 'play') return;
    const part = this.rack[index];
    if (this.anvil[0] === index) {
      this.anvil = [null, this.anvil[1]];
      return;
    }
    if (this.anvil[1] === index) {
      this.anvil = [this.anvil[0], null];
      return;
    }
    if (this.anvil[0] === null) this.anvil[0] = index;
    else if (this.anvil[1] === null) this.anvil[1] = index;
  }

  clearAnvil() {
    this.anvil = [null, null];
  }

  /** Forge the two parts on the anvil, in the order they were picked. */
  forge() {
    if (this.screen !== 'play') return;
    const [i, j] = this.anvil;
    if (i === null || j === null) {
      this.message = 'Pick two parts first — then FORGE.';
      this.messageKind = 'info';
      return;
    }
    const first = this.rack[i];
    const second = this.rack[j];
    const word = compoundOf(first, second);
    this.forgesLeft -= 1;
    this.anvil = [null, null];
    if (word === null) {
      this.strikes += 1;
      this.chain = 0;
      this.message = `${first} + ${second} is scrap — strike ${this.strikes} of ${MAX_STRIKES}.`;
      this.messageKind = 'bad';
    } else {
      const shares = this.lastParts.includes(first) || this.lastParts.includes(second);
      this.chain = shares ? this.chain + 1 : 0;
      const points = pointsFor(word, this.level, this.chain);
      this.score += points;
      this.goodForges += 1;
      this.level = 1 + Math.floor(this.goodForges / LEVEL_EVERY);
      this.lastParts = [first, second];
      this.history.push({ word, points, chain: this.chain });
      this.rack = refillRack(this.rack, [i, j], this.rng, this.lastParts);
      const chainText = this.chain > 0 ? ` Chain x${chainMultiplier(this.chain)}!` : '';
      this.message = `${word}! +${points} points.${chainText}`;
      this.messageKind = 'good';
    }
    if (this.strikes >= MAX_STRIKES || this.forgesLeft <= 0) this.endGame();
  }

  endGame() {
    this.screen = 'end';
    this.best = Math.max(this.best, this.score);
    const reason =
      this.strikes >= MAX_STRIKES ? 'Three strikes — the forge went cold.' : 'Ten forges done — the forge cools.';
    this.message = reason;
    this.messageKind = 'info';
  }

  /** The best words forged this game, best first, at most five, each word once. */
  bestWords() {
    const best = new Map();
    for (const entry of this.history) {
      if (!best.has(entry.word) || best.get(entry.word).points < entry.points) {
        best.set(entry.word, entry);
      }
    }
    return [...best.values()].sort((a, b) => b.points - a.points).slice(0, 5);
  }
}
