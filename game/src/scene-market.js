// Scene 2 — Lantern Night Market: stalls, string lights and festival crowds.
// variant 0 is the original picture, variant 1 carries the ten changes.
import { skyGradient, disc, ring, box, roundBox, tri, poly, strokeLine, ellipse, seededScatter } from './art.js';

export const marketScene = {
  id: 'market',
  title: 'Scene 2 · Lantern Night Market',
  subtitle: 'Medium glow — colours hide in the crowd',
  timeLimit: 210,
  diffs: [
    { x: 530, y: 68, r: 42, label: 'the crescent moon filled in' },
    { x: 206, y: 118, r: 38, label: 'one paper lantern turned blue' },
    { x: 112, y: 232, r: 46, label: 'the fruit stall awning changed stripes' },
    { x: 142, y: 352, r: 44, label: 'the oranges became green apples' },
    { x: 330, y: 196, r: 40, label: 'the hanging sign swapped star for fish' },
    { x: 438, y: 386, r: 46, label: 'the shopper swapped hat for umbrella' },
    { x: 540, y: 292, r: 44, label: 'a balloon popped from the bunch' },
    { x: 88, y: 104, r: 40, label: 'the round window went dark' },
    { x: 282, y: 438, r: 44, label: 'the drummer traded drum for guitar' },
    { x: 472, y: 168, r: 38, label: 'the teapot lost its steam curl' },
  ],
  draw(ctx, variant) {
    const v = variant;
    skyGradient(ctx, [[0, '#141b3d'], [0.55, '#33255c'], [0.78, '#6b3560'], [1, '#6b3560']]);
    seededScatter(9911, 110, (a, b, c) => {
      disc(ctx, 6 + a * 596, 8 + b * 210, c > 0.85 ? 2.4 : 1.4, 'rgba(255,246,220,0.9)');
    });
    // moon (difference 1)
    if (v === 0) {
      disc(ctx, 530, 68, 30, '#ffeeb8');
      disc(ctx, 546, 58, 26, '#1a2148');
    } else {
      disc(ctx, 530, 68, 30, '#ffeeb8');
      disc(ctx, 520, 60, 6, '#e8d49a');
      disc(ctx, 540, 80, 4, '#e8d49a');
    }
    ring(ctx, 530, 68, 40, 'rgba(255,238,184,0.3)', 7);
    // back buildings with lit windows
    const blocks = [
      { x: 0, w: 150, h: 250, c: '#2c2a52' },
      { x: 150, w: 130, h: 205, c: '#382c5c' },
      { x: 280, w: 140, h: 235, c: '#2c2a52' },
      { x: 420, w: 188, h: 215, c: '#413063' },
    ];
    blocks.forEach((b, bi) => {
      box(ctx, b.x, 330 - b.h, b.w, b.h, b.c);
      seededScatter(500 + bi * 77, 24, (a, bb, c, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        box(ctx, b.x + 16 + col * ((b.w - 40) / 3), 330 - b.h + 18 + row * 32, 15, 20, a > 0.4 ? '#ffd98a' : '#1d1a3a');
      });
    });
    // round window (difference 8)
    disc(ctx, 88, 104, 24, v === 0 ? '#ffe9a8' : '#1d1a3a');
    ring(ctx, 88, 104, 24, '#8a6a4a', 5);
    strokeLine(ctx, 64, 104, 112, 104, '#8a6a4a', 4);
    strokeLine(ctx, 88, 80, 88, 128, '#8a6a4a', 4);
    // string lights across the street (difference 2: one lantern colour)
    stringLights(ctx, -10, 96, 300, 150, 618, 92, v);
    stringLights(ctx, -10, 168, 310, 214, 618, 160, -1);
    // hanging sign (difference 5)
    strokeLine(ctx, 330, 128, 330, 162, '#c9a86a', 4);
    roundBox(ctx, 296, 162, 68, 68, 10, '#f4e3c2');
    ctx.strokeStyle = '#8a5a2b';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(296, 162, 68, 68, 10);
    ctx.stroke();
    if (v === 0) star(ctx, 330, 196, 24, '#e07a2f');
    else fishSign(ctx, 330, 196);
    // left fruit stall (differences 3 awning, 4 fruit)
    stallFrame(ctx, 24, 252, 196, 210);
    awning(ctx, 14, 214, 216, v === 0 ? ['#d64550', '#fff6dd'] : ['#15917b', '#fff6dd']);
    box(ctx, 34, 372, 176, 16, '#7a4a2b');
    crateFruit(ctx, 52, 330, v === 0 ? '#f28c28' : '#7ac74f', v === 0 ? '#c96a12' : '#4e8f35');
    crateFruit(ctx, 128, 330, '#d64550', '#9c2b36');
    crateFruit(ctx, 90, 292, '#ffd94d', '#d9a91f');
    box(ctx, 34, 388, 176, 74, '#5f3a22');
    seededScatter(31337, 8, (a, b, c, i) => {
      box(ctx, 46 + i * 21, 400, 14, 44, i % 2 ? '#6e452a' : '#54331e');
    });
    hangingLantern(ctx, 52, 268, '#ff8fab');
    hangingLantern(ctx, 196, 268, '#ffd94d');
    // right tea stall (difference 10: teapot steam)
    stallFrame(ctx, 404, 252, 184, 210);
    awning(ctx, 394, 214, 204, ['#3f6d8e', '#fff6dd']);
    box(ctx, 414, 372, 164, 16, '#7a4a2b');
    box(ctx, 414, 388, 164, 74, '#5f3a22');
    // teapot on the counter
    ellipse(ctx, 472, 352, 30, 21, '#c0392b');
    disc(ctx, 472, 332, 8, '#7c241a');
    poly(ctx, [[498, 344], [524, 330], [526, 342], [500, 356]], '#c0392b');
    ctx.strokeStyle = '#7c241a';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(446, 350, 14, Math.PI * 0.6, Math.PI * 1.7);
    ctx.stroke();
    if (v === 0) {
      ctx.strokeStyle = 'rgba(255,246,220,0.9)';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(472, 318);
      ctx.bezierCurveTo(458, 300, 486, 292, 472, 272);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(492, 322);
      ctx.bezierCurveTo(482, 306, 502, 298, 494, 282);
      ctx.stroke();
    }
    cup(ctx, 428, 362);
    cup(ctx, 540, 362);
    hangingLantern(ctx, 428, 268, '#7fd0e8');
    hangingLantern(ctx, 564, 268, '#ff8fab');
    // street
    poly(ctx, [[0, 512], [210, 462], [398, 462], [608, 512]], '#3d2c4e');
    box(ctx, 0, 462, 608, 50, '#453257');
    seededScatter(777, 60, (a, b, c) => {
      ellipse(ctx, 10 + a * 588, 470 + b * 36, 10 + c * 14, 3.5, 'rgba(255,217,138,0.16)');
    });
    // shoppers (difference 6: hat vs umbrella)
    person(ctx, 268, 452, '#15917b', '#f2c49b', 'bun');
    person(ctx, 330, 466, '#e07a2f', '#8a5a3b', 'cap');
    if (v === 0) {
      person(ctx, 438, 452, '#7a4a9e', '#f2c49b', 'hat');
    } else {
      person(ctx, 438, 452, '#7a4a9e', '#f2c49b', 'bun');
      ctx.fillStyle = '#d64550';
      ctx.beginPath();
      ctx.arc(438, 372, 44, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      for (let i = 0; i < 5; i++) {
        const a = Math.PI + (i / 4) * Math.PI;
        strokeLine(ctx, 438, 372, 438 + Math.cos(a) * 44, 372 + Math.sin(a) * 44, '#9c2b36', 3);
      }
      strokeLine(ctx, 438, 372, 438, 420, '#5b4030', 4);
    }
    person(ctx, 150, 470, '#3f6d8e', '#c98a5e', 'bun');
    // musician (difference 9: drum vs guitar)
    person(ctx, 282, 486, '#c0392b', '#8a5a3b', 'cap');
    if (v === 0) {
      ellipse(ctx, 282, 448, 30, 12, '#f4e3c2');
      box(ctx, 252, 448, 60, 26, '#b5502f');
      ellipse(ctx, 282, 474, 30, 10, '#8a3b20');
      strokeLine(ctx, 258, 420, 274, 442, '#c9a86a', 4);
      strokeLine(ctx, 306, 420, 290, 442, '#c9a86a', 4);
    } else {
      ellipse(ctx, 282, 452, 26, 30, '#d98e4a');
      disc(ctx, 282, 452, 10, '#5b4030');
      strokeLine(ctx, 296, 430, 326, 402, '#8a5a2b', 9);
      box(ctx, 320, 392, 16, 14, '#5b4030');
    }
    // balloon bunch (difference 7)
    strokeLine(ctx, 540, 392, 540, 330, '#f4e3c2', 2.5);
    balloon(ctx, 518, 300, '#d64550');
    balloon(ctx, 562, 296, '#ffd94d');
    balloon(ctx, 540, 268, '#3f9fd0');
    if (v === 0) balloon(ctx, 540, 314, '#7ac74f');
    // cat on a crate, plant pots
    box(ctx, 356, 452, 42, 34, '#b0824f');
    ellipse(ctx, 377, 444, 15, 10, '#e8e2d5');
    disc(ctx, 389, 433, 9, '#e8e2d5');
    tri(ctx, 382, 427, 385, 417, 389, 426, '#e8e2d5');
    tri(ctx, 391, 426, 396, 417, 398, 428, '#e8e2d5');
    disc(ctx, 386, 432, 1.8, '#24344d');
    disc(ctx, 393, 432, 1.8, '#24344d');
    potPlant(ctx, 36, 486);
    potPlant(ctx, 572, 486);
  },
};

function stringLights(ctx, x1, y1, mx, my, x2, y2, variant) {
  ctx.strokeStyle = 'rgba(20,16,40,0.85)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(mx, my + 44, x2, y2);
  ctx.stroke();
  const colors = ['#ffd94d', '#ff8fab', '#7fd0e8', '#ffb35c', '#b8e986'];
  for (let i = 1; i < 12; i++) {
    const t = i / 12;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (my + 44) + t * t * y2;
    let color = colors[i % colors.length];
    if (variant === 1 && Math.abs(x - 206) < 30 && y < 150) color = '#2f7fd0';
    if (variant === 0 && Math.abs(x - 206) < 30 && y < 150) color = '#ff5c5c';
    strokeLine(ctx, x, y, x, y + 9, '#141028', 2.5);
    ellipse(ctx, x, y + 20, 10, 13, color);
    ring(ctx, x, y + 20, 15, color + '55', 5);
  }
}

function stallFrame(ctx, x, y, w, h) {
  strokeLine(ctx, x + 6, y + h, x + 6, y, '#5b4030', 8);
  strokeLine(ctx, x + w - 6, y + h, x + w - 6, y, '#5b4030', 8);
  box(ctx, x, y, w, 14, '#6e452a');
}

function awning(ctx, x, y, w, pair) {
  const stripes = 8;
  for (let i = 0; i < stripes; i++) {
    const sx = x + (i * w) / stripes;
    poly(ctx, [[sx, y + 34], [sx + 12, y], [sx + w / stripes + 12, y], [sx + w / stripes, y + 34]], pair[i % 2]);
    disc(ctx, sx + w / stripes / 2, y + 36, w / stripes / 2, pair[i % 2]);
  }
}

function crateFruit(ctx, x, y, fruit, shade) {
  box(ctx, x, y + 26, 66, 24, '#a8743f');
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4 - (row === 2 ? 1 : 0); col++) {
      const cx = x + 12 + col * 15 + row * 7;
      const cy = y + 24 - row * 13;
      disc(ctx, cx, cy, 10, fruit);
      disc(ctx, cx - 3, cy - 3, 3, 'rgba(255,255,255,0.5)');
      ellipse(ctx, cx + 4, cy - 10, 5, 2.6, shade);
    }
  }
}

function hangingLantern(ctx, x, y, color) {
  strokeLine(ctx, x, y - 22, x, y - 8, '#141028', 3);
  ellipse(ctx, x, y + 8, 15, 19, color);
  ring(ctx, x, y + 8, 22, color + '44', 7);
  box(ctx, x - 7, y - 13, 14, 6, '#8a5a2b');
  box(ctx, x - 7, y + 24, 14, 6, '#8a5a2b');
}

function person(ctx, cx, baseY, coat, skin, hair) {
  poly(ctx, [[cx - 17, baseY], [cx - 12, baseY - 58], [cx + 12, baseY - 58], [cx + 17, baseY]], coat);
  disc(ctx, cx, baseY - 72, 14, skin);
  if (hair === 'bun') {
    ctx.fillStyle = '#2e2118';
    ctx.beginPath();
    ctx.arc(cx, baseY - 76, 14, Math.PI, 0);
    ctx.fill();
    disc(ctx, cx, baseY - 92, 7, '#2e2118');
  } else if (hair === 'cap') {
    ctx.fillStyle = '#24344d';
    ctx.beginPath();
    ctx.arc(cx, baseY - 76, 14, Math.PI, 0);
    ctx.fill();
    ellipse(ctx, cx + 14, baseY - 76, 11, 4, '#24344d');
  } else if (hair === 'hat') {
    ellipse(ctx, cx, baseY - 82, 26, 7, '#ffd94d');
    box(ctx, cx - 13, baseY - 102, 26, 20, '#ffd94d');
    box(ctx, cx - 13, baseY - 88, 26, 7, '#d64550');
  }
  disc(ctx, cx - 5, baseY - 71, 1.9, '#24344d');
  disc(ctx, cx + 5, baseY - 71, 1.9, '#24344d');
  ctx.strokeStyle = '#24344d';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, baseY - 66, 5, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  roundBox(ctx, cx + 14, baseY - 44, 16, 22, 4, '#f4e3c2');
}

function balloon(ctx, x, y, color) {
  ellipse(ctx, x, y, 19, 24, color);
  ellipse(ctx, x - 6, y - 8, 6, 9, 'rgba(255,255,255,0.45)');
  tri(ctx, x - 4, y + 24, x + 4, y + 24, x, y + 31, color);
}

function star(ctx, cx, cy, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const x = cx + Math.cos(a) * rad;
    const y = cy + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}

function fishSign(ctx, cx, cy) {
  ellipse(ctx, cx - 4, cy, 26, 15, '#3f9fd0');
  tri(ctx, cx + 18, cy, cx + 36, cy - 15, cx + 36, cy + 15, '#2f7fa8');
  disc(ctx, cx - 16, cy - 3, 3.4, '#fff6dd');
  ctx.strokeStyle = '#2f7fa8';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx - 2, cy, 12, -0.9, 0.9);
  ctx.stroke();
}

function cup(ctx, x, y) {
  poly(ctx, [[x - 13, y - 16], [x + 13, y - 16], [x + 9, y + 8], [x - 9, y + 8]], '#fff6dd');
  ellipse(ctx, x, y - 16, 13, 4, '#8a5a2b');
}

function potPlant(ctx, x, baseY) {
  poly(ctx, [[x - 16, baseY - 26], [x + 16, baseY - 26], [x + 11, baseY], [x - 11, baseY]], '#b5502f');
  for (let i = -2; i <= 2; i++) {
    ellipse(ctx, x + i * 9, baseY - 40 - Math.abs(i) * -4, 7, 16, '#2e7d5b');
  }
  disc(ctx, x, baseY - 52, 6, '#ff8fab');
}
