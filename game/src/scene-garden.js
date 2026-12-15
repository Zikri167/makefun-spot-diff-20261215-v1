// Scene 3 — The Glasshouse: arched panes, a fountain and very patient plants.
// variant 0 is the original picture, variant 1 carries the nine changes.
import { skyGradient, disc, ring, box, roundBox, tri, poly, strokeLine, ellipse, seededScatter } from './art.js';

export const gardenScene = {
  id: 'garden',
  title: 'Scene 3 · The Glasshouse',
  subtitle: 'Hard shade — small things, leafy hiding places',
  timeLimit: 180,
  diffs: [
    { x: 472, y: 122, r: 40, label: 'the butterfly changed its wings' },
    { x: 118, y: 188, r: 42, label: 'one sunflower turned into a daisy' },
    { x: 92, y: 438, r: 42, label: 'the watering can changed colour' },
    { x: 304, y: 322, r: 48, label: 'the fountain stopped splashing' },
    { x: 176, y: 116, r: 40, label: 'a hanging pot turned terracotta' },
    { x: 424, y: 214, r: 40, label: 'the little bird turned blue' },
    { x: 522, y: 448, r: 42, label: 'a mushroom sprouted overnight' },
    { x: 304, y: 84, r: 42, label: 'the roof finial lost its orb' },
    { x: 222, y: 452, r: 40, label: 'the gnome swapped his hat colour' },
  ],
  draw(ctx, variant) {
    const v = variant;
    skyGradient(ctx, [[0, '#bfe8d8'], [0.5, '#e6f4d2'], [1, '#cfe8b8']]);
    // glasshouse arches
    for (let i = 0; i < 4; i++) {
      const x = 40 + i * 150;
      ctx.strokeStyle = 'rgba(70,120,110,0.75)';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(x, 470);
      ctx.lineTo(x, 190);
      ctx.quadraticCurveTo(x, 60, x + 75, 44);
      ctx.quadraticCurveTo(x + 150, 60, x + 150, 190);
      ctx.lineTo(x + 150, 470);
      ctx.stroke();
    }
    for (const y of [150, 250, 350]) strokeLine(ctx, 0, y, 608, y, 'rgba(70,120,110,0.4)', 4);
    seededScatter(2468, 40, (a, b, c) => {
      ellipse(ctx, 20 + a * 568, 30 + b * 300, 26 + c * 30, 9 + c * 8, 'rgba(255,255,255,0.35)');
    });
    // roof finial (difference 8)
    strokeLine(ctx, 304, 96, 304, 58, '#3d6b5e', 6);
    if (v === 0) {
      disc(ctx, 304, 46, 15, '#e0a92f');
      ring(ctx, 304, 46, 21, 'rgba(224,169,47,0.45)', 6);
    } else {
      tri(ctx, 304, 34, 318, 62, 290, 62, '#3d6b5e');
    }
    // hanging pots (difference 5: middle pot colour)
    hangingPot(ctx, 92, 96, '#3f6d8e');
    hangingPot(ctx, 176, 116, v === 0 ? '#2e7d5b' : '#c05a2e');
    hangingPot(ctx, 428, 100, '#7a4a9e');
    hangingPot(ctx, 512, 128, '#b5502f');
    // butterfly (difference 1)
    butterfly(ctx, 472, 122, v === 0 ? '#e07a2f' : '#3f9fd0', v === 0 ? '#ffd94d' : '#b8e6ff');
    butterfly(ctx, 128, 196, '#ff8fab', '#ffd9e6');
    // back hedge + flower beds
    for (let x = 10; x < 608; x += 44) {
      disc(ctx, x + 20, 356, 34, x % 88 === 10 ? '#2e7d5b' : '#359668');
      disc(ctx, x + 6, 338, 24, '#3fa873');
    }
    seededScatter(1357, 90, (a, b, c) => {
      const cols = ['#ff8fab', '#ffd94d', '#fff6dd', '#c39bd3', '#ff7f6b'];
      disc(ctx, 12 + a * 584, 330 + b * 58, 4.6, cols[Math.floor(c * cols.length)]);
    });
    shelfPots(ctx);
    // sunflowers left (difference 2: middle head)
    sunflower(ctx, 62, 330, 1, false);
    sunflower(ctx, 118, 306, 1.15, v === 1);
    sunflower(ctx, 168, 336, 0.95, false);
    // tall leafy plants right + bird (difference 6)
    leafyPlant(ctx, 478, 392, 1.15);
    leafyPlant(ctx, 552, 404, 0.95);
    leafyPlant(ctx, 404, 400, 0.85);
    strokeLine(ctx, 386, 238, 478, 206, '#6b4632', 7);
    bird(ctx, 424, 214, v === 0 ? '#e07a2f' : '#2f7fd0');
    bird(ctx, 458, 204, '#7ac74f');
    // fountain centre (difference 4: water arcs)
    ellipse(ctx, 304, 436, 104, 30, '#8fb8c9');
    ellipse(ctx, 304, 428, 104, 30, '#bfe3f2');
    ellipse(ctx, 304, 428, 82, 21, '#7fc4de');
    box(ctx, 292, 356, 24, 72, '#9db8c4');
    ellipse(ctx, 304, 356, 52, 15, '#bfe3f2');
    ellipse(ctx, 304, 350, 52, 15, '#8fb8c9');
    box(ctx, 297, 316, 14, 36, '#9db8c4');
    disc(ctx, 304, 308, 11, '#c9dde6');
    if (v === 0) {
      ctx.strokeStyle = 'rgba(90,180,220,0.95)';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      for (const dx of [-64, -34, 34, 64]) {
        ctx.beginPath();
        ctx.moveTo(304, 306);
        ctx.quadraticCurveTo(304 + dx, 300, 304 + dx * 1.25, 424);
        ctx.stroke();
      }
      seededScatter(8642, 26, (a, b, c) => {
        disc(ctx, 232 + a * 144, 404 + b * 30, 3, 'rgba(255,255,255,0.9)');
      });
    }
    // stone path
    poly(ctx, [[262, 512], [292, 452], [316, 452], [352, 512]], '#d8cdb4');
    for (let i = 0; i < 4; i++) ellipse(ctx, 304, 466 + i * 13, 20 + i * 5, 6, '#c4b696');
    // ground beds
    box(ctx, 0, 452, 608, 60, '#5d8f4e');
    seededScatter(9753, 130, (a, b, c) => {
      strokeLine(ctx, 6 + a * 596, 470 + b * 38, 6 + a * 596 + (c - 0.5) * 8, 458 + b * 38, c > 0.5 ? '#6fa85c' : '#4e7d42', 2.6);
    });
    // watering can (difference 3)
    const can = v === 0 ? '#d64550' : '#2f7fd0';
    roundBox(ctx, 64, 424, 58, 42, 9, can);
    poly(ctx, [[118, 432], [156, 408], [164, 420], [122, 448]], can);
    disc(ctx, 162, 412, 9, can);
    ctx.strokeStyle = can;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(62, 444, 17, Math.PI * 0.5, Math.PI * 1.6);
    ctx.stroke();
    box(ctx, 64, 438, 58, 6, 'rgba(255,255,255,0.4)');
    // gnome (difference 9: hat)
    disc(ctx, 222, 446, 15, '#f2c49b');
    ellipse(ctx, 222, 466, 17, 15, '#f4f1ea');
    tri(ctx, 204, 440, 240, 440, 222, 396, v === 0 ? '#c0392b' : '#2e7d5b');
    disc(ctx, 216, 445, 2.4, '#24344d');
    disc(ctx, 228, 445, 2.4, '#24344d');
    disc(ctx, 222, 452, 4.6, '#e8a87c');
    roundBox(ctx, 206, 474, 32, 30, 8, '#3f6d8e');
    // mushrooms (difference 7: extra sprout)
    mushroom(ctx, 498, 478, 1);
    mushroom(ctx, 544, 486, 0.8);
    if (v === 1) mushroom(ctx, 522, 466, 1.25);
    // snail + terracotta pots row
    ellipse(ctx, 356, 488, 17, 9, '#c9b48a');
    disc(ctx, 348, 478, 13, '#e07a2f');
    ctx.strokeStyle = '#b5502f';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(348, 478, 7, 0, Math.PI * 1.7);
    ctx.stroke();
    strokeLine(ctx, 368, 482, 374, 468, '#c9b48a', 3.4);
    disc(ctx, 375, 466, 3.4, '#24344d');
    // bees
    bee(ctx, 238, 238);
    bee(ctx, 356, 176);
  },
};

function hangingPot(ctx, x, y, color) {
  strokeLine(ctx, x, 0, x, y - 26, 'rgba(61,107,94,0.8)', 3);
  poly(ctx, [[x - 24, y - 26], [x + 24, y - 26], [x + 15, y + 12], [x - 15, y + 12]], color);
  box(ctx, x - 26, y - 32, 52, 9, color);
  for (let i = -3; i <= 3; i++) {
    ellipse(ctx, x + i * 10, y - 44 - (3 - Math.abs(i)) * 5, 8, 15, i % 2 ? '#2e7d5b' : '#3fa873');
    strokeLine(ctx, x + i * 12, y + 8, x + i * 15, y + 34 + Math.abs(i) * 3, '#2e7d5b', 3.4);
    disc(ctx, x + i * 15, y + 38 + Math.abs(i) * 3, 5, '#359668');
  }
  disc(ctx, x - 12, y - 52, 5.5, '#ff8fab');
  disc(ctx, x + 14, y - 48, 5.5, '#ffd94d');
}

function butterfly(ctx, x, y, wing, spot) {
  ellipse(ctx, x - 17, y - 8, 18, 12, wing);
  ellipse(ctx, x + 17, y - 8, 18, 12, wing);
  ellipse(ctx, x - 13, y + 10, 13, 9, wing);
  ellipse(ctx, x + 13, y + 10, 13, 9, wing);
  disc(ctx, x - 18, y - 9, 5, spot);
  disc(ctx, x + 18, y - 9, 5, spot);
  ellipse(ctx, x, y, 5, 17, '#2e2a33');
  disc(ctx, x, y - 18, 6, '#2e2a33');
  strokeLine(ctx, x - 3, y - 22, x - 13, y - 34, '#2e2a33', 2.6);
  strokeLine(ctx, x + 3, y - 22, x + 13, y - 34, '#2e2a33', 2.6);
  disc(ctx, x - 14, y - 35, 3, wing);
  disc(ctx, x + 14, y - 35, 3, wing);
}

function sunflower(ctx, x, baseY, scale, isDaisy) {
  strokeLine(ctx, x, baseY, x, baseY - 92 * scale, '#2e7d5b', 6 * scale);
  ellipse(ctx, x - 17 * scale, baseY - 44 * scale, 17 * scale, 8 * scale, '#359668');
  ellipse(ctx, x + 17 * scale, baseY - 62 * scale, 17 * scale, 8 * scale, '#2e7d5b');
  const cy = baseY - 104 * scale;
  const petal = isDaisy ? '#ffffff' : '#ffc92e';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ellipse(ctx, x + Math.cos(a) * 24 * scale, cy + Math.sin(a) * 24 * scale, 13 * scale, 7 * scale, petal);
  }
  disc(ctx, x, cy, 17 * scale, isDaisy ? '#ffd94d' : '#7a4a21');
  if (!isDaisy) {
    seededScatter(x * 7, 14, (a, b) => {
      disc(ctx, x - 11 * scale + a * 22 * scale, cy - 11 * scale + b * 22 * scale, 2.2 * scale, '#5b3714');
    });
  }
}

function leafyPlant(ctx, x, baseY, scale) {
  poly(ctx, [[x - 26 * scale, baseY], [x + 26 * scale, baseY], [x + 18 * scale, baseY + 40 * scale], [x - 18 * scale, baseY + 40 * scale]], '#b5502f');
  box(ctx, x - 29 * scale, baseY - 9 * scale, 58 * scale, 11 * scale, '#c96a45');
  for (let i = -3; i <= 3; i++) {
    const lean = i * 13 * scale;
    ellipse(ctx, x + lean, baseY - (52 + (3 - Math.abs(i)) * 16) * scale, 12 * scale, 34 * scale, i % 2 ? '#2e7d5b' : '#3fa873');
  }
  disc(ctx, x - 18 * scale, baseY - 92 * scale, 6 * scale, '#ff8fab');
  disc(ctx, x + 20 * scale, baseY - 78 * scale, 6 * scale, '#ffd94d');
}

function bird(ctx, x, y, color) {
  ellipse(ctx, x, y, 19, 14, color);
  disc(ctx, x + 16, y - 10, 10, color);
  tri(ctx, x + 24, y - 12, x + 38, y - 8, x + 24, y - 4, '#e0a92f');
  disc(ctx, x + 18, y - 12, 2.6, '#16263e');
  ellipse(ctx, x - 3, y - 2, 12, 8, 'rgba(0,0,0,0.22)');
  tri(ctx, x - 16, y, x - 36, y + 12, x - 14, y + 10, color);
  strokeLine(ctx, x - 2, y + 13, x - 2, y + 22, '#5b4030', 3);
  strokeLine(ctx, x + 7, y + 13, x + 7, y + 22, '#5b4030', 3);
}

function mushroom(ctx, x, baseY, scale) {
  box(ctx, x - 7 * scale, baseY - 22 * scale, 14 * scale, 22 * scale, '#f4e3c2');
  ctx.fillStyle = '#d64550';
  ctx.beginPath();
  ctx.arc(x, baseY - 20 * scale, 21 * scale, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  disc(ctx, x - 9 * scale, baseY - 30 * scale, 4 * scale, '#fff6dd');
  disc(ctx, x + 7 * scale, baseY - 36 * scale, 3.4 * scale, '#fff6dd');
  disc(ctx, x + 1 * scale, baseY - 25 * scale, 2.8 * scale, '#fff6dd');
}

function bee(ctx, x, y) {
  ellipse(ctx, x - 6, y - 11, 10, 6, 'rgba(255,255,255,0.75)');
  ellipse(ctx, x + 7, y - 11, 10, 6, 'rgba(255,255,255,0.75)');
  ellipse(ctx, x, y, 15, 11, '#ffd94d');
  box(ctx, x - 6, y - 10, 6, 20, '#2e2a33');
  box(ctx, x + 4, y - 10, 6, 20, '#2e2a33');
}

function shelfPots(ctx) {
  box(ctx, 24, 196, 118, 9, '#8a6538');
  const cols = ['#c05a2e', '#3f6d8e', '#2e7d5b'];
  cols.forEach((c, i) => {
    const x = 48 + i * 40;
    poly(ctx, [[x - 14, 172], [x + 14, 172], [x + 10, 196], [x - 10, 196]], c);
    ellipse(ctx, x, 158, 9, 16, '#359668');
    ellipse(ctx, x - 11, 164, 7, 12, '#2e7d5b');
    ellipse(ctx, x + 11, 164, 7, 12, '#3fa873');
    disc(ctx, x, 146, 5, ['#ff8fab', '#ffd94d', '#c39bd3'][i]);
  });
}
