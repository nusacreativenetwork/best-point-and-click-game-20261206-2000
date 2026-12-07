// Warung Senja — character painters.
// One job: draw the people (and the cat) of the night market. Each painter
// takes a canvas context, a ground position and a pose, and nothing else.
// Silhouettes are deliberate: Rani reads as a small red headscarf and blue
// apron, Darso as a broad batik shirt and peci cap, Si Oren as orange fur.

import { PALETTE } from './config.js';

function ellipse(ctx, x, y, rx, ry) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

// Rani, the young cook. walkPhase 0..1 swings her legs; facing -1/1 flips her.
export function drawRani(ctx, x, y, facing, walkPhase, moving) {
  const bob = moving ? Math.sin(walkPhase * Math.PI * 2) * 2 : 0;
  const legSwing = moving ? Math.sin(walkPhase * Math.PI * 2) * 7 : 0;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(facing, 1);
  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ellipse(ctx, 0, 2, 20, 5);
  // legs
  ctx.strokeStyle = '#24303c';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-4, -26);
  ctx.lineTo(-4 + legSwing, 0);
  ctx.moveTo(4, -26);
  ctx.lineTo(4 - legSwing, 0);
  ctx.stroke();
  // dress / apron
  ctx.fillStyle = PALETTE.raniDress;
  ctx.beginPath();
  ctx.moveTo(-11, -52);
  ctx.quadraticCurveTo(0, -56, 11, -52);
  ctx.lineTo(14, -24);
  ctx.lineTo(-14, -24);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f2e3c6'; // apron
  ctx.beginPath();
  ctx.moveTo(-7, -50);
  ctx.lineTo(7, -50);
  ctx.lineTo(9, -26);
  ctx.lineTo(-9, -26);
  ctx.closePath();
  ctx.fill();
  // arms
  ctx.strokeStyle = PALETTE.raniSkin;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(-9, -48);
  ctx.lineTo(-13 + (moving ? legSwing * 0.6 : 0), -34);
  ctx.moveTo(9, -48);
  ctx.lineTo(13 - (moving ? legSwing * 0.6 : 0), -34);
  ctx.stroke();
  // head + red headscarf
  ctx.fillStyle = PALETTE.raniSkin;
  ellipse(ctx, 0, -60, 8, 9);
  ctx.fillStyle = PALETTE.raniScarf;
  ctx.beginPath();
  ctx.arc(0, -62, 11, Math.PI * 0.95, Math.PI * 2.05);
  ctx.quadraticCurveTo(12, -52, 6, -46);
  ctx.lineTo(-6, -46);
  ctx.quadraticCurveTo(-12, -52, -11, -62);
  ctx.closePath();
  ctx.fill();
  // scarf tail
  ctx.beginPath();
  ctx.moveTo(8, -54);
  ctx.quadraticCurveTo(16, -46, 12, -38);
  ctx.lineTo(6, -44);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// Pak Darso, the satay seller. Broad, still, batik shirt and black peci.
export function drawDarso(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ellipse(ctx, 0, 2, 30, 6);
  // legs (sarong)
  ctx.fillStyle = '#2e4a3a';
  roundRect(ctx, -14, -30, 28, 30, 6);
  // broad batik shirt
  ctx.fillStyle = PALETTE.darsoShirt;
  ctx.beginPath();
  ctx.moveTo(-22, -72);
  ctx.quadraticCurveTo(0, -80, 22, -72);
  ctx.lineTo(26, -28);
  ctx.lineTo(-26, -28);
  ctx.closePath();
  ctx.fill();
  // batik dots
  ctx.fillStyle = '#d9c27a';
  for (const [dx, dy] of [[-12, -62], [0, -56], [12, -62], [-6, -44], [8, -42]]) {
    ellipse(ctx, dx, dy, 2.5, 2.5);
  }
  // arms resting on the cart rail
  ctx.strokeStyle = PALETTE.darsoSkin;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-20, -66);
  ctx.lineTo(-30, -44);
  ctx.moveTo(20, -66);
  ctx.lineTo(30, -44);
  ctx.stroke();
  // head + peci
  ctx.fillStyle = PALETTE.darsoSkin;
  ellipse(ctx, 0, -84, 11, 12);
  ctx.fillStyle = '#1c1c22';
  ctx.beginPath();
  ctx.ellipse(0, -94, 11, 6, 0, Math.PI, 0);
  ctx.fill();
  // moustache + smile
  ctx.strokeStyle = '#2a1c12';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-6, -80);
  ctx.quadraticCurveTo(0, -77, 6, -80);
  ctx.stroke();
  ctx.restore();
}

// Si Oren, the orange cat who stole the recipe page. Sits curled on the nest
// until fed, then sits up, tail high, and leaves the page behind.
export function drawCat(ctx, x, y, fed, time) {
  ctx.save();
  ctx.translate(x, y);
  const tailSway = Math.sin(time * 1.6) * 4;
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ellipse(ctx, 0, 2, 22, 5);
  // tail
  ctx.strokeStyle = PALETTE.catOrange;
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-18, -8);
  ctx.quadraticCurveTo(-32, -18, -26 + tailSway, -34);
  ctx.stroke();
  if (fed) {
    // sitting up, alert
    ctx.fillStyle = PALETTE.catOrange;
    ellipse(ctx, 0, -14, 16, 14);
    ellipse(ctx, 10, -30, 8, 9); // head
    ctx.beginPath(); // ears
    ctx.moveTo(4, -36);
    ctx.lineTo(6, -44);
    ctx.lineTo(10, -37);
    ctx.moveTo(12, -37);
    ctx.lineTo(15, -44);
    ctx.lineTo(17, -36);
    ctx.closePath();
    ctx.fill();
  } else {
    // curled asleep on the nest of paper
    ctx.fillStyle = PALETTE.catOrange;
    ellipse(ctx, 0, -10, 20, 11);
    ellipse(ctx, 14, -16, 8, 7); // head resting
    ctx.beginPath(); // ears
    ctx.moveTo(8, -21);
    ctx.lineTo(10, -28);
    ctx.lineTo(13, -21);
    ctx.moveTo(14, -21);
    ctx.lineTo(17, -28);
    ctx.lineTo(19, -21);
    ctx.closePath();
    ctx.fill();
    // stripes
    ctx.strokeStyle = '#b96a24';
    ctx.lineWidth = 2;
    for (const sx of [-10, -2, 6]) {
      ctx.beginPath();
      ctx.moveTo(sx, -20);
      ctx.lineTo(sx + 2, -12);
      ctx.stroke();
    }
  }
  // eye
  ctx.fillStyle = '#222';
  if (fed) ellipse(ctx, 12, -31, 1.6, 2.2);
  else {
    ctx.strokeStyle = '#222';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(10, -31);
    ctx.lineTo(14, -31);
    ctx.stroke();
  }
  ctx.restore();
}
