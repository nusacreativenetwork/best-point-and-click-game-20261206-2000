// Warung Senja — game state.
// One job: the single mutable state object every module reads and writes,
// plus the helpers that reset it and track what the NPCs remember.

import { GROUND_Y } from './config.js';

// Every story fact the game needs to remember. Pak Darso and Si Oren the cat
// both read these flags, so they remember what Rani already did.
export function freshFlags() {
  return {
    metDarso: false, // Rani has talked to Pak Darso at least once
    spoonFound: false, // the wooden spoon is out from under the cart
    spoonReturned: false, // Darso got his spoon back (he owes Rani a hint)
    hintGiven: false, // Darso told Rani about the shiny thing in the alley
    alleyLit: false, // the lantern revealed what the dark corner hides
    buttonFound: false, // the brass button from the thief's jacket
    buttonShown: false, // Darso recognised the button
    keyFound: false, // the old key is out of the crate
    doorUnlocked: false, // the kitchen door stands open
    kleponTaken: false, // the klepon left the kitchen table
    sateBought: false, // Rani bought a satay skewer from Darso
    catFed: false, // Si Oren ate something sweet and left the nest
    recipeFound: false, // the stolen recipe page is back in Rani's hands
    won: false, // the ending screen is showing
  };
}

export function freshState() {
  return {
    scene: 'stall', // 'stall' | 'alley' | 'kitchen'
    flags: freshFlags(),
    // Inventory items are ids; their names and pictures live in inventory.js.
    inventory: ['lentera', 'koin'],
    selectedItem: null, // id of the inventory item armed for use, or null
    player: { x: 180, y: GROUND_Y, facing: 1, walkPhase: 0, moving: false },
    walkTarget: null, // { x, then } — walk here, then run `then`
    dialogue: [], // queued { speaker, text } lines waiting to be shown
    dialogueOpen: false,
    dialogueLine: null, // the line currently on screen
    showLabels: false, // hotspot name tags (H key, or the "?" button)
    hovered: null, // hotspot id under the mouse, or null
    mouse: { x: -1, y: -1 },
    muted: false,
    time: 0, // seconds since boot, drives idle animation only
    toast: null, // short one-line notice ("Dapat: Sendok Kayu")
    toastUntil: 0,
    started: false, // title screen dismissed
  };
}

// The one global the modules share. main.js owns it and hands it around.
export const state = freshState();

// Reset everything to a fresh morning, keeping the canvas alive.
export function resetGame() {
  const fresh = freshState();
  for (const key of Object.keys(fresh)) state[key] = fresh[key];
}
