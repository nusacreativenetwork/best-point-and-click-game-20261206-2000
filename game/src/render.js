// Warung Senja — rendering.
// One job: paint everything. Each scene gets its own painted background with
// a clear focal point (the glowing cart, the lit doorway, the cat's nest),
// then the characters, then the interface: hotspot labels, dialogue box,
// inventory strip, toast and title/ending screens. All art is drawn with
// canvas shapes in this file and character.js — no image files at all.

import { GROUND_Y, INVENTORY_H, PALETTE, SCENE_H, VIEW_H, VIEW_W, clamp, mulberry32 } from './config.js';
import { state } from './state.js';
import { SCENES } from './scenes.js';
import { drawRani, drawDarso, drawCat } from './character.js';
import { drawInventory, ITEMS } from './inventory.js';

const rng = mulberry32(20261206);
const STARS = Array.from({ length: 60 }, () => ({ x: rng() * VIEW_W, y: rng() * 150, r: 0.6 + rng() * 1.4, p: rng() * Math.PI * 2 }));
const FIREFLIES = Array.from({ length: 14 }, () => ({ x: rng() * VIEW_W, y: 200 + rng() * 220, p: rng() * Math.PI * 2, s: 0.4 + rng() * 0.8 }));

function sky(ctx, top, mid, low) {
  const g = ctx.createLinearGradient(0, 0, 0, SCENE_H);
  g.addColorStop(0, top);
  g.addColorStop(0.55, mid);
  g.addColorStop(1, low);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW_W, SCENE_H);
}

function stars(ctx, time) {
  for (const s of STARS) {
    ctx.globalAlpha = 0.35 + 0.35 * Math.sin(time * 0.8 + s.p);
    ctx.fillStyle = '#ffe9b0';
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function fireflies(ctx, time) {
  for (const f of FIREFLIES) {
    const x = f.x + Math.sin(time * f.s + f.p) * 12;
    const y = f.y + Math.cos(time * f.s * 0.7 + f.p) * 8;
    ctx.globalAlpha = 0.3 + 0.4 * Math.abs(Math.sin(time * f.s + f.p));
    ctx.fillStyle = '#ffe27a';
    ctx.beginPath();
    ctx.arc(x, y, 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 4, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

// ---- Scene backgrounds ----

function paintStall(ctx, time) {
  sky(ctx, PALETTE.duskSkyTop, PALETTE.duskSkyMid, PALETTE.duskSkyLow);
  stars(ctx, time);
  // distant rooftops
  ctx.fillStyle = '#241a33';
  for (let i = 0; i < 6; i++) {
    const x = i * 170 - 20;
    ctx.beginPath();
    ctx.moveTo(x, 300);
    ctx.lineTo(x + 60, 235);
    ctx.lineTo(x + 120, 300);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffd98a';
    ctx.fillRect(x + 52, 262, 14, 12);
    ctx.fillStyle = '#241a33';
  }
  // string of paper lanterns — the warm focal line of the scene
  ctx.strokeStyle = '#1c1426';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 60);
  ctx.quadraticCurveTo(VIEW_W / 2, 130, VIEW_W, 55);
  ctx.stroke();
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    const x = 40 + t * (VIEW_W - 80);
    const y = 60 + Math.sin(t * Math.PI) * 55 + Math.sin(time * 1.2 + i) * 2;
    glow(ctx, x, y + 12, 34, 'rgba(255,202,106,0.55)');
    ctx.fillStyle = i % 2 ? '#e0473a' : '#f2c14e';
    ctx.beginPath();
    ctx.ellipse(x, y + 12, 13, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#7a1f16';
    ctx.fillRect(x - 4, y - 6, 8, 3);
  }
  // ground
  ctx.fillStyle = PALETTE.groundStall;
  ctx.fillRect(0, 400, VIEW_W, SCENE_H - 400);
  ctx.fillStyle = '#5d4030';
  ctx.fillRect(0, 400, VIEW_W, 6);
  // the cart — focal point, lit from within
  glow(ctx, 575, 330, 150, 'rgba(255,170,80,0.35)');
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(500, 360, 150, 14); // counter
  ctx.fillStyle = PALETTE.woodMid;
  ctx.fillRect(508, 374, 134, 56); // body
  ctx.fillStyle = PALETTE.stallAwning;
  ctx.beginPath();
  ctx.moveTo(490, 320);
  ctx.lineTo(660, 320);
  ctx.lineTo(645, 352);
  ctx.lineTo(505, 352);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.stallAwningAlt;
  for (let i = 0; i < 4; i++) ctx.fillRect(500 + i * 40, 320, 20, 32);
  // satay skewers over the coals
  ctx.fillStyle = '#ff7a3c';
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.ellipse(520 + i * 24, 356, 7, 3, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#3a2a1c';
  ctx.fillRect(512, 352, 8, 8);
  ctx.fillRect(630, 352, 8, 8);
  // the wok stall on the left
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(320, 380, 130, 50);
  ctx.fillStyle = '#2a2a30';
  ctx.beginPath();
  ctx.ellipse(385, 378, 52, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c22e2e';
  ctx.beginPath();
  ctx.ellipse(385, 376, 44, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  // steam
  ctx.strokeStyle = 'rgba(240,230,210,0.5)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    const sx = 365 + i * 20;
    ctx.beginPath();
    ctx.moveTo(sx, 368);
    ctx.quadraticCurveTo(sx + 6, 348 - Math.sin(time * 2 + i) * 4, sx, 330);
    ctx.stroke();
  }
  // menu board on the right
  ctx.fillStyle = PALETTE.woodMid;
  ctx.fillRect(790, 150, 110, 120);
  ctx.fillStyle = '#f2e3c6';
  ctx.fillRect(798, 158, 94, 104);
  ctx.fillStyle = '#5d3a24';
  ctx.font = 'bold 11px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('MENU', 806, 176);
  ctx.font = '10px sans-serif';
  ctx.fillText('Sate Ayam 10rb', 806, 194);
  ctx.fillText('Teh Melati 5rb', 806, 210);
  ctx.fillStyle = '#c22e2e';
  ctx.fillText('Sambal Senja', 806, 226);
  ctx.fillText('(HABIS)', 806, 240);
  fireflies(ctx, time);
}

function paintAlley(ctx, time) {
  sky(ctx, '#171226', '#2c1e3e', '#4a2c3a');
  stars(ctx, time);
  // leaning walls on both sides
  ctx.fillStyle = '#1d1526';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(150, 0);
  ctx.lineTo(110, SCENE_H);
  ctx.lineTo(0, SCENE_H);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#221a30';
  ctx.beginPath();
  ctx.moveTo(VIEW_W, 0);
  ctx.lineTo(VIEW_W - 140, 0);
  ctx.lineTo(VIEW_W - 100, SCENE_H);
  ctx.lineTo(VIEW_W, SCENE_H);
  ctx.closePath();
  ctx.fill();
  // ground
  ctx.fillStyle = PALETTE.groundAlley;
  ctx.fillRect(0, 400, VIEW_W, SCENE_H - 400);
  // poster
  ctx.fillStyle = '#e8d9b0';
  ctx.fillRect(520, 130, 90, 120);
  ctx.fillStyle = '#c22e2e';
  ctx.font = 'bold 11px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('LOMBA MASAK', 565, 152);
  ctx.fillStyle = '#2a1c12';
  ctx.font = '10px sans-serif';
  ctx.fillText('Pasar Senja', 565, 170);
  ctx.fillText('Besok subuh!', 565, 186);
  ctx.fillText('Hadiah 500rb', 565, 204);
  ctx.fillStyle = '#c22e2e';
  ctx.beginPath();
  ctx.arc(565, 228, 10, 0, Math.PI * 2);
  ctx.fill();
  // the old kitchen door — focal point, warm light seeping under it
  glow(ctx, 695, 330, 110, 'rgba(255,190,90,0.28)');
  ctx.fillStyle = '#4a2f1c';
  ctx.fillRect(640, 250, 110, 180);
  ctx.fillStyle = '#5d3a24';
  for (let i = 0; i < 4; i++) ctx.fillRect(648 + i * 26, 258, 18, 164);
  ctx.fillStyle = '#ffca6a';
  ctx.fillRect(646, 424, 98, 4); // light under the door
  ctx.fillStyle = state.flags.doorUnlocked ? '#8a6a3a' : '#c9a227';
  ctx.beginPath();
  ctx.arc(738, 345, 7, 0, Math.PI * 2);
  ctx.fill();
  if (!state.flags.doorUnlocked) {
    ctx.strokeStyle = '#8a6420';
    ctx.lineWidth = 3;
    ctx.strokeRect(730, 352, 16, 18);
  }
  // crate
  ctx.fillStyle = '#6a4a28';
  ctx.fillRect(380, 350, 120, 80);
  ctx.fillStyle = '#7d5a33';
  ctx.fillRect(388, 358, 104, 8);
  ctx.fillRect(388, 414, 104, 8);
  ctx.strokeStyle = '#4a2f1c';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(380, 350);
  ctx.lineTo(500, 430);
  ctx.moveTo(500, 350);
  ctx.lineTo(380, 430);
  ctx.stroke();
  // dark corner: a pool of darkness until the lantern reveals it
  if (!state.flags.alleyLit) {
    ctx.fillStyle = 'rgba(5,3,10,0.85)';
    ctx.beginPath();
    ctx.ellipse(190, 365, 85, 65, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(200,180,255,0.25)';
    ctx.font = 'italic 12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('gelap...', 190, 340);
  } else {
    glow(ctx, 190, 365, 95, 'rgba(255,202,106,0.5)');
    if (!state.flags.buttonFound) {
      ctx.fillStyle = '#c9a227';
      ctx.beginPath();
      ctx.arc(190, 392, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff2b0';
      ctx.beginPath();
      ctx.arc(188, 390, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // puddle with the moon's reflection
  ctx.fillStyle = 'rgba(120,140,200,0.35)';
  ctx.beginPath();
  ctx.ellipse(830, 430, 70, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,233,176,0.6)';
  ctx.beginPath();
  ctx.ellipse(830, 430, 18, 3, 0, 0, Math.PI * 2);
  ctx.fill();
}

function paintKitchen(ctx, time) {
  sky(ctx, '#241a20', '#3a2a24', '#5d3a28');
  // window with the market's glow
  ctx.fillStyle = '#1a1216';
  ctx.fillRect(420, 120, 110, 110);
  ctx.fillStyle = '#e07840';
  ctx.fillRect(430, 130, 90, 90);
  ctx.fillStyle = '#2b1d4e';
  ctx.beginPath();
  ctx.arc(505, 150, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffd98a';
  for (const [wx, wy] of [[445, 200], [470, 190], [495, 205]]) {
    ctx.fillRect(wx, wy, 8, 8);
  }
  ctx.strokeStyle = '#1a1216';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(475, 130);
  ctx.lineTo(475, 220);
  ctx.moveTo(430, 175);
  ctx.lineTo(520, 175);
  ctx.stroke();
  glow(ctx, 475, 175, 120, 'rgba(255,170,90,0.18)');
  // floor
  ctx.fillStyle = PALETTE.groundKitchen;
  ctx.fillRect(0, 400, VIEW_W, SCENE_H - 400);
  // spice rack — right wall
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(780, 180, 130, 130);
  const spiceColors = ['#c22e2e', '#d9a441', '#8a5a2e', '#4e7d3a', '#b83a2e'];
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4; col++) {
      ctx.fillStyle = spiceColors[(row + col) % spiceColors.length];
      ctx.fillRect(790 + col * 30, 192 + row * 38, 22, 28);
      ctx.fillStyle = '#f2e3c6';
      ctx.fillRect(790 + col * 30, 192 + row * 38, 22, 6);
    }
  }
  // old clay stove — left
  ctx.fillStyle = '#4a3430';
  ctx.beginPath();
  ctx.ellipse(165, 400, 60, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2a1c18';
  ctx.beginPath();
  ctx.ellipse(165, 388, 44, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  // table — centre, with the klepon while it is still there
  ctx.fillStyle = PALETTE.woodMid;
  ctx.fillRect(300, 360, 170, 14);
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(312, 374, 12, 56);
  ctx.fillRect(446, 374, 12, 56);
  if (!state.flags.kleponTaken) {
    ctx.fillStyle = '#4e9e57';
    for (const [kx, ky] of [[360, 348], [380, 342], [398, 350]]) {
      ctx.beginPath();
      ctx.arc(kx, ky, 8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#e8e0c8';
    ctx.fillRect(368, 336, 22, 4);
  }
  // the cat's nest of paper — focal point, right of centre
  ctx.fillStyle = '#e8dcc0';
  ctx.save();
  ctx.translate(660, 400);
  ctx.rotate(-0.06);
  ctx.fillRect(-42, -12, 84, 10);
  ctx.rotate(0.12);
  ctx.fillRect(-38, -4, 78, 9);
  ctx.restore();
  ctx.strokeStyle = '#8a7a5a';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(628, 392);
  ctx.lineTo(688, 390);
  ctx.moveTo(630, 400);
  ctx.lineTo(684, 398);
  ctx.stroke();
  drawCat(ctx, 660, 400, state.flags.catFed, time);
  // hanging dried chillies
  ctx.strokeStyle = '#3a2a1c';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(250, 60);
  ctx.lineTo(250, 110);
  ctx.stroke();
  ctx.fillStyle = '#c22e2e';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.ellipse(244 + i * 5, 118 + i * 8, 3.5, 8, 0.3, 0, Math.PI * 2);
    ctx.fill();
  }
}

// ---- Interface ----

function drawHotspotMarkers(ctx) {
  const scene = SCENES[state.scene];
  const show = state.showLabels || state.hovered;
  for (const hs of scene.hotspots) {
    const cx = hs.x + hs.w / 2;
    const cy = hs.y + hs.h / 2;
    const hovered = state.hovered === hs.id;
    // a small sparkle so every hotspot looks usable, even unlabelled
    ctx.globalAlpha = hovered ? 1 : 0.75;
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath();
    ctx.arc(cx, hs.y + 6, hovered ? 5 : 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    if (hovered) {
      ctx.strokeStyle = 'rgba(255,202,106,0.9)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.strokeRect(hs.x, hs.y, hs.w, hs.h);
      ctx.setLineDash([]);
    }
    if (state.showLabels || hovered) {
      ctx.font = 'bold 12px sans-serif';
      const label = `${hs.label} — ${hs.verb}`;
      const w = ctx.measureText(label).width + 14;
      const lx = clamp(cx - w / 2, 6, VIEW_W - w - 6);
      ctx.fillStyle = 'rgba(20,12,28,0.88)';
      ctx.beginPath();
      ctx.roundRect(lx, hs.y - 26, w, 20, 6);
      ctx.fill();
      ctx.fillStyle = '#ffe9a8';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, lx + w / 2, hs.y - 15);
    }
  }
  for (const ex of scene.exits) {
    const cx = ex.x + ex.w / 2;
    const cy = ex.y + ex.h / 2;
    const hovered = state.hovered === ex.id;
    ctx.fillStyle = hovered ? '#ffca6a' : '#e8dcc0';
    ctx.beginPath();
    ctx.moveTo(cx - 12, cy - 18);
    ctx.lineTo(cx + 12, cy);
    ctx.lineTo(cx - 12, cy + 18);
    ctx.closePath();
    ctx.fill();
    if (state.showLabels || hovered) {
      ctx.font = 'bold 12px sans-serif';
      const w = ctx.measureText(ex.label).width + 14;
      const lx = clamp(cx - w / 2, 6, VIEW_W - w - 6);
      ctx.fillStyle = 'rgba(20,12,28,0.88)';
      ctx.beginPath();
      ctx.roundRect(lx, ex.y - 26, w, 20, 6);
      ctx.fill();
      ctx.fillStyle = '#ffe9a8';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(ex.label, lx + w / 2, ex.y - 15);
    }
  }
}

function drawDialogue(ctx) {
  if (!state.dialogueOpen || !state.dialogueLine) return;
  const boxY = SCENE_H + 2;
  const boxH = 58;
  ctx.fillStyle = PALETTE.dialogueBg;
  ctx.beginPath();
  ctx.roundRect(12, boxY, VIEW_W - 24, boxH, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.dialogueBorder;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = PALETTE.accent;
  ctx.font = 'bold 13px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(state.dialogueLine.speaker, 28, boxY + 20);
  ctx.fillStyle = PALETTE.textMain;
  ctx.font = '14px sans-serif';
  wrapText(ctx, state.dialogueLine.text, 28, boxY + 42, VIEW_W - 90, 18);
  ctx.fillStyle = PALETTE.textDim;
  ctx.font = '11px sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(state.dialogue.length > 0 ? 'klik / spasi ▼' : 'klik / spasi ✕', VIEW_W - 28, boxY + boxH - 10);
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let yy = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, yy);
      line = word;
      yy += lineHeight;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, x, yy);
}

function drawTitle(ctx) {
  ctx.fillStyle = 'rgba(12,8,20,0.72)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.accent;
  ctx.font = 'bold 54px Georgia, serif';
  ctx.fillText('Warung Senja', VIEW_W / 2, 190);
  ctx.fillStyle = '#e8dcc0';
  ctx.font = 'italic 19px Georgia, serif';
  ctx.fillText('Misteri Halaman Resep yang Hilang', VIEW_W / 2, 228);
  ctx.fillStyle = PALETTE.textMain;
  ctx.font = '15px sans-serif';
  ctx.fillText('Halaman resep Sambal Senja milik nenek dicuri sebelum lomba masak.', VIEW_W / 2, 300);
  ctx.fillText('Bantu Rani menemukannya kembali — sebelum fajar menyingsing.', VIEW_W / 2, 324);
  ctx.fillStyle = PALETTE.accent;
  ctx.font = 'bold 17px sans-serif';
  ctx.fillText('▶  KLIK UNTUK MEMULAI', VIEW_W / 2, 400);
  ctx.fillStyle = PALETTE.textDim;
  ctx.font = '13px sans-serif';
  ctx.fillText('Klik tanah untuk berjalan • Klik benda & orang untuk berinteraksi • H: nama tempat • M: suara', VIEW_W / 2, 448);
}

function drawEnding(ctx) {
  ctx.fillStyle = 'rgba(16,8,4,0.86)';
  ctx.fillRect(0, 0, VIEW_W, SCENE_H);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffca6a';
  ctx.font = 'bold 40px Georgia, serif';
  ctx.fillText('Resepnya Kembali!', VIEW_W / 2, 180);
  ctx.fillStyle = '#f6ead2';
  ctx.font = '17px sans-serif';
  ctx.fillText('Rani memeluk halaman resep nenek erat-erat. Besok subuh,', VIEW_W / 2, 228);
  ctx.fillText('aroma Sambal Senja akan kembali memenuhi Pasar Senja.', VIEW_W / 2, 254);
  ctx.fillStyle = '#c9b48f';
  ctx.font = 'italic 15px Georgia, serif';
  const darsoNote = state.flags.spoonReturned
    ? 'Pak Darso tersenyum dari gerobaknya — sendok kayunya sudah kembali.'
    : 'Di kejauhan, Pak Darso melambaikan tangan dari gerobak satenya.';
  ctx.fillText(darsoNote, VIEW_W / 2, 292);
  ctx.fillText('Si Oren mendengkur puas di sudut dapur, perutnya penuh klepon.', VIEW_W / 2, 318);
  ctx.fillStyle = '#ffca6a';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText('— TAMAT —  Klik untuk bermain lagi', VIEW_W / 2, 372);
}

function drawToast(ctx) {
  if (!state.toast || state.time > state.toastUntil) return;
  ctx.font = 'bold 14px sans-serif';
  const w = ctx.measureText(state.toast).width + 28;
  ctx.fillStyle = 'rgba(20,12,28,0.9)';
  ctx.beginPath();
  ctx.roundRect(VIEW_W / 2 - w / 2, 20, w, 30, 8);
  ctx.fill();
  ctx.strokeStyle = PALETTE.accent;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = PALETTE.textMain;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(state.toast, VIEW_W / 2, 36);
}

function drawSceneBar(ctx) {
  const scene = SCENES[state.scene];
  ctx.fillStyle = 'rgba(12,8,20,0.66)';
  ctx.fillRect(0, 0, VIEW_W, 26);
  ctx.fillStyle = PALETTE.textMain;
  ctx.font = 'bold 13px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${scene.name}  ·  ${scene.sub}`, 12, 14);
  ctx.textAlign = 'right';
  ctx.fillStyle = PALETTE.textDim;
  ctx.font = '12px sans-serif';
  ctx.fillText('H: nama tempat  •  M: suara', VIEW_W - 12, 14);
}

// The cursor's answer: a floating tag near the mouse saying what a click
// will do, so the cursor itself tells the player what answers back.
function drawCursorTag(ctx) {
  if (state.mouse.x < 0 || state.dialogueOpen) return;
  const scene = SCENES[state.scene];
  let label = null;
  if (state.hovered) {
    const hs = scene.hotspots.find((h) => h.id === state.hovered);
    const ex = !hs && scene.exits.find((e) => e.id === state.hovered);
    const itemName = state.selectedItem ? ITEMS[state.selectedItem].name : null;
    if (hs) label = itemName ? `Pakai ${itemName} pada ${hs.label}` : `${hs.verb}: ${hs.label}`;
    else if (ex) label = ex.label;
  } else if (state.selectedItem) {
    label = `Pakai ${ITEMS[state.selectedItem].name} — klik sesuatu`;
  }
  if (!label) return;
  ctx.font = '12px sans-serif';
  const w = ctx.measureText(label).width + 16;
  const x = clamp(state.mouse.x + 14, 8, VIEW_W - w - 8);
  const y = clamp(state.mouse.y + 16, 8, VIEW_H - 24);
  ctx.fillStyle = 'rgba(20,12,28,0.92)';
  ctx.beginPath();
  ctx.roundRect(x, y, w, 22, 6);
  ctx.fill();
  ctx.strokeStyle = PALETTE.accent;
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = '#ffe9a8';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + 8, y + 12);
}

// One frame: background, characters, markers, interface.
export function render(ctx) {
  const time = state.time;
  ctx.clearRect(0, 0, VIEW_W, VIEW_H);
  if (state.scene === 'stall') paintStall(ctx, time);
  else if (state.scene === 'alley') paintAlley(ctx, time);
  else paintKitchen(ctx, time);

  // characters: Darso at his cart, the cat in its nest, Rani walking
  if (state.scene === 'stall') drawDarso(ctx, 700, GROUND_Y);
  drawRani(ctx, state.player.x, state.player.y, state.player.facing, state.player.walkPhase, state.player.moving);

  const ending = state.flags.won && !state.dialogueOpen;
  if (!ending) {
    drawHotspotMarkers(ctx);
    drawSceneBar(ctx);
  }
  drawDialogue(ctx);
  drawInventory(ctx);
  drawToast(ctx);
  drawCursorTag(ctx);
  if (!state.started) drawTitle(ctx);
  else if (ending) drawEnding(ctx);
}
