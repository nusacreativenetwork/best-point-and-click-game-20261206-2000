// Warung Senja — inventory.
// One job: the things Rani carries. Item definitions (name, picture, story
// note) and the strip at the bottom of the screen. The strip always shows at
// least the two objects Rani starts with, so the game reads as complete at
// a glance. Using an item on the world lives in puzzles.js.

import { state } from './state.js';
import { INVENTORY_H, PALETTE, VIEW_H, VIEW_W } from './config.js';

// Item catalogue. draw() paints the item's picture inside a 40x40 box.
export const ITEMS = {
  lentera: {
    name: 'Lentera',
    note: 'Lentera minyak peninggalan nenek. Cahayanya hangat dan setia.',
    draw(ctx, x, y) {
      ctx.fillStyle = '#3a2a1c';
      ctx.fillRect(x + 14, y + 4, 12, 4);
      ctx.fillStyle = '#8a5a33';
      ctx.fillRect(x + 10, y + 8, 20, 26);
      ctx.fillStyle = '#ffca6a';
      ctx.fillRect(x + 13, y + 11, 14, 20);
      ctx.fillStyle = '#2a1c10';
      ctx.fillRect(x + 17, y + 18, 6, 6);
      ctx.fillStyle = '#8a5a33';
      ctx.fillRect(x + 10, y + 34, 20, 3);
    },
  },
  koin: {
    name: 'Koin',
    note: 'Satu koin seribu — uang kembalian warung hari ini.',
    draw(ctx, x, y) {
      ctx.fillStyle = '#d9a441';
      ctx.beginPath();
      ctx.arc(x + 20, y + 20, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#8a6420';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x + 20, y + 20, 9, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#8a6420';
      ctx.font = 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Rp', x + 20, y + 21);
    },
  },
  sendok: {
    name: 'Sendok Kayu',
    note: 'Sendok kayu Pak Darso — sudah puluhan tahun menemani satenya.',
    draw(ctx, x, y) {
      ctx.strokeStyle = '#a8763e';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x + 12, y + 34);
      ctx.lineTo(x + 26, y + 12);
      ctx.stroke();
      ctx.fillStyle = '#c08a4e';
      ctx.beginPath();
      ctx.ellipse(x + 28, y + 10, 7, 9, 0.6, 0, Math.PI * 2);
      ctx.fill();
    },
  },
  kancing: {
    name: 'Kancing Kuningan',
    note: 'Kancing kuningan dari jaket seseorang. Bukti si pencuri pernah di gang.',
    draw(ctx, x, y) {
      ctx.fillStyle = '#c9a227';
      ctx.beginPath();
      ctx.arc(x + 20, y + 20, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#7a5c10';
      for (const [dx, dy] of [[-4, -4], [4, -4], [-4, 4], [4, 4]]) {
        ctx.beginPath();
        ctx.arc(x + 20 + dx, y + 20 + dy, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    },
  },
  kunci: {
    name: 'Kunci Tua',
    note: 'Kunci besi berkarat. Bentuknya cocok dengan gembok dapur tua.',
    draw(ctx, x, y) {
      ctx.strokeStyle = '#7d7468';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(x + 14, y + 14, 7, 0, Math.PI * 2);
      ctx.moveTo(x + 19, y + 19);
      ctx.lineTo(x + 30, y + 30);
      ctx.moveTo(x + 25, y + 25);
      ctx.lineTo(x + 30, y + 21);
      ctx.moveTo(x + 28, y + 28);
      ctx.lineTo(x + 33, y + 24);
      ctx.stroke();
    },
  },
  klepon: {
    name: 'Klepon',
    note: 'Klepon hijau isi gula merah — manis, kenyal, kesukaan kucing oranye.',
    draw(ctx, x, y) {
      ctx.fillStyle = '#4e9e57';
      for (const [dx, dy] of [[12, 22], [24, 16], [28, 26]]) {
        ctx.beginPath();
        ctx.arc(x + dx, y + dy, 8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#e8e0c8';
      ctx.beginPath();
      ctx.arc(x + 14, y + 24, 1.6, 0, Math.PI * 2);
      ctx.arc(x + 26, y + 18, 1.6, 0, Math.PI * 2);
      ctx.arc(x + 30, y + 28, 1.6, 0, Math.PI * 2);
      ctx.fill();
    },
  },
  sate: {
    name: 'Sate Ayam',
    note: 'Setusuk sate ayam Pak Darso, masih mengepul.',
    draw(ctx, x, y) {
      ctx.strokeStyle = '#c9b48f';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(x + 8, y + 32);
      ctx.lineTo(x + 32, y + 8);
      ctx.stroke();
      ctx.fillStyle = '#a85b2a';
      for (const [dx, dy] of [[12, 28], [18, 22], [24, 16]]) {
        ctx.beginPath();
        ctx.arc(x + dx, y + dy, 6, 0, Math.PI * 2);
        ctx.fill();
      }
    },
  },
  resep: {
    name: 'Halaman Resep',
    note: 'Halaman resep Sambal Senja, tulisan tangan nenek. Akhirnya kembali!',
    draw(ctx, x, y) {
      ctx.fillStyle = '#f2e3c6';
      ctx.fillRect(x + 10, y + 6, 20, 28);
      ctx.strokeStyle = '#8a5a33';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x + 10, y + 6, 20, 28);
      ctx.strokeStyle = '#5d3a24';
      ctx.lineWidth = 1.2;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo(x + 13, y + 12 + i * 5);
        ctx.lineTo(x + 27 - i * 2, y + 12 + i * 5);
        ctx.stroke();
      }
    },
  },
};

export function hasItem(id) {
  return state.inventory.includes(id);
}

export function addItem(id) {
  if (!hasItem(id)) state.inventory.push(id);
  state.toast = `Dapat: ${ITEMS[id].name}`;
  state.toastUntil = state.time + 2.5;
}

export function removeItem(id) {
  state.inventory = state.inventory.filter((item) => item !== id);
  if (state.selectedItem === id) state.selectedItem = null;
}

// Inventory strip geometry, shared with input.js hit-testing.
export function stripRect() {
  return { x: 0, y: VIEW_H - INVENTORY_H, w: VIEW_W, h: INVENTORY_H };
}

export function slotRect(index) {
  return { x: 16 + index * 56, y: VIEW_H - INVENTORY_H + 10, w: 48, h: 44 };
}

// Paint the strip: label, slots with item pictures, selected highlight.
export function drawInventory(ctx) {
  const strip = stripRect();
  ctx.fillStyle = PALETTE.inventoryBg;
  ctx.fillRect(strip.x, strip.y, strip.w, strip.h);
  ctx.fillStyle = '#3a2c4a';
  ctx.fillRect(strip.x, strip.y, strip.w, 2);
  ctx.fillStyle = PALETTE.textDim;
  ctx.font = '11px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('TAS RANI  —  klik benda, lalu klik tempat menggunakannya', 16, strip.y + 8 - 2);
  state.inventory.forEach((id, i) => {
    const r = slotRect(i);
    ctx.fillStyle = state.selectedItem === id ? '#4a3358' : PALETTE.inventorySlot;
    ctx.fillRect(r.x, r.y, r.w, r.h);
    ctx.strokeStyle = state.selectedItem === id ? PALETTE.accent : '#54455f';
    ctx.lineWidth = state.selectedItem === id ? 2.5 : 1.5;
    ctx.strokeRect(r.x + 0.5, r.y + 0.5, r.w - 1, r.h - 1);
    ITEMS[id].draw(ctx, r.x + 4, r.y + 2);
  });
  // Name of the hovered / selected item, right side of the strip.
  const shown = state.selectedItem ?? state.hoveredItem ?? null;
  if (shown && ITEMS[shown]) {
    ctx.fillStyle = PALETTE.textMain;
    ctx.font = 'bold 13px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(ITEMS[shown].name, VIEW_W - 16, strip.y + 22);
    ctx.fillStyle = PALETTE.textDim;
    ctx.font = '12px sans-serif';
    ctx.fillText(ITEMS[shown].note, VIEW_W - 16, strip.y + 42);
  } else {
    ctx.fillStyle = PALETTE.textDim;
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('Arahkan ke benda untuk melihat namanya', VIEW_W - 16, strip.y + 32);
  }
}
