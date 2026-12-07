// Warung Senja — sound.
// One job: every sound the game makes, synthesised live with WebAudio.
// No audio files, no network: a pluck for a click, a chime for a pickup,
// a low thunk for a lock, a short pentatonic phrase for the win. The context
// is created lazily on the first user gesture, so autoplay rules never
// break the boot, and M mutes everything.

import { state } from './state.js';

let ctx = null;
let master = null;

function audio() {
  if (state.muted) return null;
  try {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.22;
      master.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function tone(freq, startIn, dur, type = 'sine', vol = 0.5) {
  const ac = audio();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  const t0 = ac.currentTime + startIn;
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(vol, t0 + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  osc.connect(gain);
  gain.connect(master);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

// A soft wooden pluck for clicks and footsteps.
export function playClick() {
  tone(620, 0, 0.09, 'triangle', 0.35);
}

// Two rising notes: something joined the inventory.
export function playPickup() {
  tone(523, 0, 0.16, 'sine', 0.5);
  tone(784, 0.09, 0.22, 'sine', 0.5);
}

// A low thunk plus a click: a lock opening, a dark corner lit.
export function playUnlock() {
  tone(180, 0, 0.14, 'square', 0.22);
  tone(392, 0.1, 0.18, 'triangle', 0.45);
}

// The recipe is home: a short pentatonic phrase (slendro flavour).
export function playWin() {
  const notes = [523, 587, 659, 784, 880, 1047];
  notes.forEach((freq, i) => tone(freq, i * 0.13, 0.4, 'sine', 0.5));
}
