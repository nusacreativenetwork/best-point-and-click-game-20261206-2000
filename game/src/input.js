// Warung Senja — input.
// One job: turn mouse and keyboard into game decisions. Clicks walk Rani
// first and act only when she arrives (walking and using answer at once);
// the cursor changes over anything usable and says what a click will do.
// Keyboard: Space/click advances dialogue, H toggles hotspot names, M mutes,
// 1–9 picks an inventory item, Esc puts the item away.

import { GROUND_Y, INVENTORY_H, VIEW_H, VIEW_W, clamp } from './config.js';
import { state, resetGame } from './state.js';
import { hotspotAt, currentScene } from './scenes.js';
import { advanceDialogue, dialogueBusy } from './dialogue.js';
import { actOnHotspot, useItemOn, goToScene } from './puzzles.js';
import { slotRect, stripRect } from './inventory.js';
import { playClick } from './audio.js';

// Convert a pointer event to view coordinates (the canvas is scaled to fit).
export function toViewCoords(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * VIEW_W,
    y: ((clientY - rect.top) / rect.height) * VIEW_H,
  };
}

function inventorySlotAt(x, y) {
  const strip = stripRect();
  if (y < strip.y) return -1;
  for (let i = 0; i < state.inventory.length; i++) {
    const r = slotRect(i);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return i;
  }
  return -1;
}

// Queue a walk, then run `then` on arrival. If Rani is already close, act
// at once — the game never leaves the player waiting.
export function walkThen(x, then) {
  const targetX = clamp(x, 60, VIEW_W - 60);
  if (Math.abs(state.player.x - targetX) < 24) {
    then();
    return;
  }
  state.walkTarget = { x: targetX, then };
  state.player.moving = true;
  state.player.facing = targetX > state.player.x ? 1 : -1;
}

function handleSceneClick(x, y) {
  const hit = hotspotAt(state.scene, x, y);
  if (hit) {
    if (hit.kind === 'exit') {
      walkThen(hit.x + hit.w / 2, () => goToScene(hit.to, state.scene));
      return;
    }
    const item = state.selectedItem;
    walkThen(hit.standX, () => {
      if (item) {
        state.selectedItem = null;
        useItemOn(item, hit);
      } else {
        actOnHotspot(hit);
      }
    });
    return;
  }
  // Plain ground: just walk there.
  if (y > 300 && y < VIEW_H - INVENTORY_H) {
    state.selectedItem = null;
    walkThen(x, () => {});
  }
}

export function handleClick(canvas, clientX, clientY) {
  const { x, y } = toViewCoords(canvas, clientX, clientY);
  if (!state.started) {
    state.started = true;
    playClick();
    return;
  }
  if (state.flags.won && !state.dialogueOpen) {
    resetGame();
    state.started = true;
    return;
  }
  if (dialogueBusy()) {
    advanceDialogue();
    playClick();
    return;
  }
  const slot = inventorySlotAt(x, y);
  if (slot >= 0) {
    const id = state.inventory[slot];
    state.selectedItem = state.selectedItem === id ? null : id;
    playClick();
    return;
  }
  handleSceneClick(x, y);
  playClick();
}

export function handleMouseMove(canvas, clientX, clientY) {
  const { x, y } = toViewCoords(canvas, clientX, clientY);
  state.mouse = { x, y };
  state.hoveredItem = null;
  const slot = inventorySlotAt(x, y);
  if (slot >= 0) {
    state.hoveredItem = state.inventory[slot];
    canvas.style.cursor = 'pointer';
    state.hovered = null;
    return;
  }
  if (!state.started || dialogueBusy() || y > VIEW_H - INVENTORY_H) {
    state.hovered = null;
    canvas.style.cursor = 'default';
    return;
  }
  const hit = hotspotAt(state.scene, x, y);
  state.hovered = hit ? hit.id : null;
  canvas.style.cursor = hit ? 'pointer' : 'default';
}

export function handleKey(key) {
  if (key === ' ' || key === 'Enter') {
    if (!state.started) {
      state.started = true;
      return;
    }
    if (dialogueBusy()) {
      advanceDialogue();
      playClick();
    }
    return;
  }
  if (key === 'h' || key === 'H') {
    state.showLabels = !state.showLabels;
    return;
  }
  if (key === 'm' || key === 'M') {
    state.muted = !state.muted;
    return;
  }
  if (key === 'Escape') {
    state.selectedItem = null;
    return;
  }
  const digit = parseInt(key, 10);
  if (digit >= 1 && digit <= state.inventory.length) {
    const id = state.inventory[digit - 1];
    state.selectedItem = state.selectedItem === id ? null : id;
  }
}

export function attachInput(canvas) {
  canvas.addEventListener('click', (e) => handleClick(canvas, e.clientX, e.clientY));
  canvas.addEventListener('mousemove', (e) => handleMouseMove(canvas, e.clientX, e.clientY));
  window.addEventListener('keydown', (e) => {
    if (e.key === ' ') e.preventDefault();
    handleKey(e.key);
  });
}
