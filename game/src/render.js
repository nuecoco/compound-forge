// Compound Forge: everything the player sees, drawn from the game state.
// Three screens share one page: the how-to-play title, the forge itself, and
// the end of a game. The title screen shows the rules, the controls and the
// twist in plain text, so a screenshot of it carries the whole game.
import { MAX_STRIKES, chainMultiplier } from './game.js';

const RULES = [
  ['1', 'Pick TWO parts from the rack — FIRST, then SECOND.'],
  ['2', 'If they join into a real compound word, you score. If not, a strike.'],
  ['3', 'ORDER MATTERS: SUN + FLOWER is SUNFLOWER, but FLOWER + SUN is scrap.'],
  ['4', 'Chain: a new word sharing a part with your last word pays more.'],
  ['5', 'Ten forges a game. Three strikes and the forge goes cold.'],
];

const CONTROLS = [
  'Click two tiles, or press keys 1–8, then FORGE (Enter).',
  'Backspace clears the anvil. R starts a new game.',
];

/** The how-to panel's HTML: the rules, the controls and the twist. */
export function howtoHtml() {
  const rules = RULES.map(([n, text]) => `<li><b>${n}</b><span>${text}</span></li>`).join('');
  const controls = CONTROLS.map((text) => `<li>${text}</li>`).join('');
  return `
    <h2>HOW TO PLAY</h2>
    <p class="twist">The twist: you forge compound words from parts — and the ORDER of the
    two parts decides whether the word is real.</p>
    <ol class="rules">${rules}</ol>
    <h3>CONTROLS</h3>
    <ul class="controls">${controls}</ul>
    <button id="startBtn" class="big-btn" type="button">START FORGING — press Enter</button>
    <p class="judge-note">A word game about forging compound words. Ten forges, three strikes,
    chains pay more — every rule is on this screen.</p>`;
}

function strikeDots(strikes) {
  let dots = '';
  for (let i = 0; i < MAX_STRIKES; i += 1) {
    dots += `<span class="strike${i < strikes ? ' spent' : ''}">●</span>`;
  }
  return dots;
}

function rackHtml(game) {
  return game.rack
    .map((part, i) => {
      const onAnvil = game.anvil.includes(i);
      const slot = game.anvil[0] === i ? 'first' : game.anvil[1] === i ? 'second' : '';
      return `<button type="button" class="tile${onAnvil ? ` on-anvil ${slot}` : ''}" data-index="${i}">
        <span class="key">${i + 1}</span><span class="part">${part}</span></button>`;
    })
    .join('');
}

function anvilHtml(game) {
  const [i, j] = game.anvil;
  const first = i === null ? '—' : game.rack[i];
  const second = j === null ? '—' : game.rack[j];
  return `
    <div class="slot${i === null ? ' empty' : ''}"><span class="slot-label">FIRST</span><span class="slot-part">${first}</span></div>
    <div class="plus">+</div>
    <div class="slot${j === null ? ' empty' : ''}"><span class="slot-label">SECOND</span><span class="slot-part">${second}</span></div>
    <div class="plus">=</div>
    <div class="slot result"><span class="slot-label">WORD</span><span class="slot-part">?</span></div>`;
}

function endHtml(game) {
  const best = game.bestWords();
  const rows = best.map((w) => `<li><span class="word">${w.word}</span><span class="pts">+${w.points}</span></li>`).join('');
  return `
    <h2>${game.strikes >= MAX_STRIKES ? 'THE FORGE WENT COLD' : 'TEN FORGES DONE'}</h2>
    <p class="final-score">Final score <b>${game.score}</b></p>
    <p class="final-sub">${game.message}</p>
    <h3>BEST WORDS FORGED</h3>
    ${best.length > 0 ? `<ol class="best-words">${rows}</ol>` : '<p>No words forged this game.</p>'}
    <button id="againBtn" class="big-btn" type="button">PLAY AGAIN — press R</button>`;
}

/** Redraw the whole page from the game state. */
export function render(game) {
  const root = document.getElementById('app');
  const scoreEl = document.getElementById('score');
  const levelEl = document.getElementById('level');
  const forgesEl = document.getElementById('forges');
  const strikesEl = document.getElementById('strikes');
  const chainEl = document.getElementById('chain');
  const bestEl = document.getElementById('best');
  scoreEl.textContent = String(game.score);
  levelEl.textContent = String(game.level);
  forgesEl.textContent = String(game.forgesLeft);
  strikesEl.innerHTML = strikeDots(game.strikes);
  chainEl.textContent = game.chain > 0 ? `CHAIN x${chainMultiplier(game.chain)}` : '—';
  chainEl.classList.toggle('hot', game.chain > 0);
  bestEl.textContent = String(game.best);

  const messageEl = document.getElementById('message');
  messageEl.textContent = game.message;
  messageEl.className = `message ${game.messageKind}`;

  const howto = document.getElementById('howto');
  const forge = document.getElementById('forge');
  const end = document.getElementById('end');
  howto.classList.toggle('hidden', game.screen !== 'title');
  forge.classList.toggle('hidden', game.screen === 'end');
  end.classList.toggle('hidden', game.screen !== 'end');

  if (game.screen === 'title') {
    howto.innerHTML = howtoHtml();
    document.getElementById('rack').innerHTML = rackHtml(game);
    document.getElementById('anvil').innerHTML = anvilHtml(game);
  } else if (game.screen === 'play') {
    document.getElementById('rack').innerHTML = rackHtml(game);
    document.getElementById('anvil').innerHTML = anvilHtml(game);
  } else {
    end.innerHTML = endHtml(game);
  }
}
