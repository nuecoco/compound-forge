// Compound Forge: the page wiring. Clicks and keys drive one ForgeGame; the
// ?shot= query stages a deterministic screenshot scene instead of a live game.
import { ForgeGame } from './game.js';
import { render } from './render.js';
import { stageShot } from './shots.js';

const game = new ForgeGame();
const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot !== null) {
  stageShot(shot, game);
} else {
  game.newGame();
}
render(game);

function refresh() {
  render(game);
  document.getElementById('sr-status').textContent = game.message;
}

document.getElementById('rack').addEventListener('click', (event) => {
  const tile = event.target.closest('.tile');
  if (tile === null) return;
  game.select(Number(tile.dataset.index));
  refresh();
});

document.getElementById('forgeBtn').addEventListener('click', () => {
  game.forge();
  refresh();
});

document.getElementById('clearBtn').addEventListener('click', () => {
  game.clearAnvil();
  refresh();
});

document.getElementById('newBtn').addEventListener('click', () => {
  game.newGame();
  game.start();
  refresh();
});

document.addEventListener('click', (event) => {
  if (event.target.id === 'startBtn') {
    game.start();
    refresh();
  }
  if (event.target.id === 'againBtn') {
    game.newGame();
    game.start();
    refresh();
  }
});

document.addEventListener('keydown', (event) => {
  if (game.screen === 'title' && event.key === 'Enter') {
    game.start();
    refresh();
    return;
  }
  if (game.screen === 'end' && (event.key === 'r' || event.key === 'R')) {
    game.newGame();
    game.start();
    refresh();
    return;
  }
  if (game.screen !== 'play') return;
  if (event.key >= '1' && event.key <= '8') {
    game.select(Number(event.key) - 1);
    refresh();
  } else if (event.key === 'Enter') {
    // Stop a focused FORGE button from also firing its click on Enter,
    // which would forge twice and overwrite the feedback message.
    event.preventDefault();
    game.forge();
    refresh();
  } else if (event.key === 'Backspace') {
    event.preventDefault();
    game.clearAnvil();
    refresh();
  } else if (event.key === 'r' || event.key === 'R') {
    game.newGame();
    game.start();
    refresh();
  }
});
