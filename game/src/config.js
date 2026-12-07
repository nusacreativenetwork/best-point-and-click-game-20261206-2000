// Warung Senja — configuration and shared constants.
// One job: the numbers, colours and deterministic random source every other
// module reads. Nothing here draws, updates or talks to the player.

export const VIEW_W = 960;
export const VIEW_H = 600;
export const SCENE_H = 470; // painted scene; below it sit dialogue + inventory
export const GROUND_Y = 430; // the line the characters walk on
export const INVENTORY_H = 64;
export const WALK_SPEED = 150; // pixels per second

export const PALETTE = {
  duskSkyTop: '#2b1d4e',
  duskSkyMid: '#7a3b5e',
  duskSkyLow: '#e07840',
  stallAwning: '#b83a2e',
  stallAwningAlt: '#f2e3c6',
  woodDark: '#5d3a24',
  woodMid: '#8a5a33',
  woodLight: '#c08a4e',
  groundStall: '#4a2f22',
  groundAlley: '#241d2e',
  groundKitchen: '#3a2a1c',
  lanternGlow: '#ffca6a',
  raniScarf: '#c22e2e',
  raniDress: '#2e6f8e',
  raniSkin: '#e8b88a',
  darsoShirt: '#3f7d4e',
  darsoSkin: '#c98f5f',
  catOrange: '#e08a3c',
  dialogueBg: '#1d1426',
  dialogueBorder: '#ffca6a',
  inventoryBg: '#17101f',
  inventorySlot: '#2a1f38',
  textMain: '#f6ead2',
  textDim: '#c9b48f',
  accent: '#ffca6a',
};

// Deterministic random: the same seed always paints the same fireflies,
// smoke puffs and stars, so two runs of the game look byte-identical.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Small helper: clamp a value into a range.
export function clamp(value, min, max) {
  return value < min ? min : value > max ? max : value;
}
