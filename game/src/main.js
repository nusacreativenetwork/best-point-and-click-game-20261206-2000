// Warung Senja — main loop.
// One job: boot the game and run it. Each frame: advance the clock, walk
// Rani toward her target (and run whatever she was walking to do when she
// arrives), hand the recipe page over once the cat's thank-you dialogue has
// played out, then paint. Nothing about puzzles or pictures lives here.

import { GROUND_Y, INVENTORY_H, VIEW_H, VIEW_W, WALK_SPEED, clamp } from './config.js';
import { state } from './state.js';
import { render } from './render.js';
import { attachInput } from './input.js';
import { grantRecipePage } from './puzzles.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

function fitCanvas() {
  const scale = Math.min(window.innerWidth / VIEW_W, window.innerHeight / VIEW_H);
  canvas.style.width = `${Math.floor(VIEW_W * scale)}px`;
  canvas.style.height = `${Math.floor(VIEW_H * scale)}px`;
}

function update(dt) {
  state.time += dt;
  const p = state.player;
  if (state.walkTarget) {
    const dx = state.walkTarget.x - p.x;
    const step = WALK_SPEED * dt;
    if (Math.abs(dx) <= step) {
      p.x = state.walkTarget.x;
      p.moving = false;
      p.walkPhase = 0;
      const then = state.walkTarget.then;
      state.walkTarget = null;
      then();
    } else {
      p.x += Math.sign(dx) * step;
      p.facing = dx > 0 ? 1 : -1;
      p.walkPhase = (p.walkPhase + dt * 2.2) % 1;
    }
  }
  // The cat has been fed and Rani has finished talking: the page is hers.
  if (state.flags.catFed && !state.flags.recipeFound && !state.dialogueOpen && state.dialogue.length === 0) {
    grantRecipePage();
  }
}

let last = performance.now();
function frame(now) {
  const dt = clamp((now - last) / 1000, 0, 0.05);
  last = now;
  update(dt);
  ctx.setTransform(canvas.width / VIEW_W, 0, 0, canvas.height / VIEW_H, 0, 0);
  render(ctx);
  requestAnimationFrame(frame);
}

canvas.width = VIEW_W;
canvas.height = VIEW_H;
window.addEventListener('resize', fitCanvas);
fitCanvas();
attachInput(canvas);

// A staged state (?shot=...) is only for the maker's screenshots: it sets
// flags and dialogue exactly as real play would, then the game runs on.
applyShot(new URLSearchParams(window.location.search).get('shot'));
requestAnimationFrame(frame);

// Test hook: the play-test drives the same state the player sees.
window.__warungSenja = {
  state,
  version: '1.0.0',
};
