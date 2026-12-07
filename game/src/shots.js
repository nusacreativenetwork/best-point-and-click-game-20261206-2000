// Warung Senja — staged screenshot states.
// One job: put the game into a photogenic, fully real state for the maker's
// screenshots (?shot=<name>). Every preset only sets flags, inventory and
// dialogue that real play can reach — nothing is faked, and the game keeps
// running from the staged state. No preset is used by normal play.

import { state } from './state.js';
import { say } from './dialogue.js';
import { addItem } from './inventory.js';

function base() {
  state.started = true;
  state.showLabels = true;
  state.time = 12; // fixed clock, so fireflies and stars sit still
}

const SHOTS = {
  // Cover: the stall at its best — Rani, Darso, three labelled hotspots,
  // a dialogue line open, and two objects in the inventory strip.
  cover() {
    base();
    state.scene = 'stall';
    state.player.x = 260;
    state.player.facing = 1;
    say([
      { speaker: 'Pak Darso', text: 'Tadi aku lihat bayangan kecil lari ke gang belakang. Ia menjatuhkan sesuatu yang berkilau...' },
    ]);
  },
  // The alley after the lantern has done its work: the button glints.
  alley() {
    base();
    state.scene = 'alley';
    state.flags.metDarso = true;
    state.flags.spoonFound = true;
    state.flags.spoonReturned = true;
    state.flags.hintGiven = true;
    state.flags.alleyLit = true;
    state.inventory = ['lentera', 'koin', 'kancing'];
    state.player.x = 300;
    state.player.facing = 1;
    say([
      { speaker: 'Rani', text: 'Dalam cahaya lentera... sebuah kancing kuningan! Si pencuri menjatuhkannya saat berlari.' },
    ]);
  },
  // The old kitchen: Si Oren curled on the nest, klepon on the table.
  kitchen() {
    base();
    state.scene = 'kitchen';
    state.flags.metDarso = true;
    state.flags.spoonReturned = true;
    state.flags.hintGiven = true;
    state.flags.alleyLit = true;
    state.flags.keyFound = true;
    state.flags.doorUnlocked = true;
    state.inventory = ['lentera', 'koin', 'kancing'];
    state.player.x = 220;
    state.player.facing = 1;
    say([
      { speaker: 'Si Oren', text: 'Mrrr... (Kucing oranye itu meringkuk erat di atas tumpukan kertas, matanya mengawasi Rani.)' },
    ]);
  },
  // The ending: the recipe is home, Darso's line remembers the spoon.
  ending() {
    base();
    state.scene = 'kitchen';
    state.flags.metDarso = true;
    state.flags.spoonReturned = true;
    state.flags.hintGiven = true;
    state.flags.alleyLit = true;
    state.flags.keyFound = true;
    state.flags.doorUnlocked = true;
    state.flags.kleponTaken = true;
    state.flags.catFed = true;
    state.flags.recipeFound = true;
    state.flags.won = true;
    state.inventory = ['lentera', 'koin', 'resep'];
    state.player.x = 480;
    state.player.facing = -1;
  },
};

export function applyShot(name) {
  if (name && SHOTS[name]) SHOTS[name]();
}
