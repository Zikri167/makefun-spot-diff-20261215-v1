// Scene 1 — Dawn Harbor: lighthouse, sailboats, rooftops and a busy dock.
// variant 0 is the original picture, variant 1 carries the ten changes.
import { skyGradient, disc, ring, box, roundBox, tri, poly, strokeLine, ellipse, cloud, gull, seededScatter, windowGrid } from './art.js';

export const harborScene = {
  id: 'harbor',
  title: 'Scene 1 · Dawn Harbor',
  subtitle: 'Easy tide — big shapes, gentle tricks',
  timeLimit: 240,
  diffs: [
    { x: 472, y: 84, r: 48, label: 'the sun shrank and blushed' },
    { x: 94, y: 128, r: 40, label: 'the lighthouse lamp turned green' },
    { x: 312, y: 148, r: 36, label: 'the harbor flag changed colour' },
    { x: 218, y: 322, r: 52, label: 'the big sail went striped teal' },
    { x: 498, y: 386, r: 48, label: 'the little red boat sailed away' },
    { x: 392, y: 248, r: 40, label: 'one rooftop turned purple' },
    { x: 528, y: 196, r: 38, label: 'the clock hands moved' },
    { x: 158, y: 64, r: 36, label: 'an extra gull joined the sky' },
    { x: 118, y: 452, r: 42, label: 'a red barrel vanished from the dock' },
    { x: 338, y: 424, r: 38, label: 'the dock lantern went dark' },
  ],
  draw(ctx, variant) {
    const v = variant;
    skyGradient(ctx, [[0, '#2b4a7f'], [0.42, '#e8836b'], [0.62, '#f7c873'], [0.66, '#f9e2a8'], [1, '#f9e2a8']]);
    // sun (difference 1)
    if (v === 0) {
      disc(ctx, 472, 84, 40, '#ffd94d');
      ring(ctx, 472, 84, 48, 'rgba(255,217,77,0.55)', 7);
    } else {
      disc(ctx, 472, 84, 26, '#ff8fab');
      ring(ctx, 472, 84, 33, 'rgba(255,143,171,0.5)', 6);
    }
    cloud(ctx, 150, 108, 1.15, 'rgba(255,214,190,0.92)');
    cloud(ctx, 356, 62, 0.85, 'rgba(255,226,205,0.9)');
    cloud(ctx, 548, 150, 0.7, 'rgba(255,214,190,0.85)');
    cloud(ctx, 60, 170, 0.65, 'rgba(255,226,205,0.8)');
    gull(ctx, 250, 96, 1, '#24344d');
    gull(ctx, 292, 122, 0.8, '#24344d');
    gull(ctx, 408, 150, 0.9, '#24344d');
    if (v === 1) gull(ctx, 158, 64, 1.25, '#16263e'); // difference 8
    else gull(ctx, 158, 64, 0.001, '#00000000');
    // distant headlands
    poly(ctx, [[0, 300], [90, 224], [190, 262], [268, 300]], '#4a5d8a');
    poly(ctx, [[330, 300], [452, 232], [540, 268], [608, 300]], '#54679a');
    poly(ctx, [[90, 224], [122, 248], [66, 252]], '#dfe9f5');
    poly(ctx, [[452, 232], [482, 254], [428, 258]], '#dfe9f5');
    // lighthouse on its rock (difference 2: lamp colour + beam)
    poly(ctx, [[28, 336], [70, 300], [128, 300], [162, 336]], '#5b4a5e');
    for (let i = 0; i < 5; i++) {
      const y = 168 + i * 27;
      const w = 34 - i * -1.6;
      box(ctx, 94 - w / 2, y, w, 27, i % 2 === 0 ? '#f4f1ea' : '#d64550');
    }
    box(ctx, 72, 150, 44, 20, '#24344d');
    tri(ctx, 66, 150, 122, 150, 94, 122, '#24344d');
    if (v === 0) {
      disc(ctx, 94, 160, 9, '#ffe45e');
      poly(ctx, [[103, 152], [238, 118], [238, 168], [103, 168]], 'rgba(255,228,94,0.34)');
    } else {
      disc(ctx, 94, 160, 9, '#37e08b');
    }
    box(ctx, 87, 262, 14, 24, '#24344d');
    disc(ctx, 94, 232, 6, '#ffe9a8');
    // clock tower (difference 7: hands)
    box(ctx, 508, 214, 42, 92, '#8a5a44');
    tri(ctx, 500, 214, 558, 214, 529, 178, '#3f6d8e');
    disc(ctx, 529, 196, 17, '#fff6dd');
    ring(ctx, 529, 196, 17, '#24344d', 3);
    if (v === 0) {
      strokeLine(ctx, 529, 196, 529, 184, '#24344d', 3.4);
      strokeLine(ctx, 529, 196, 539, 201, '#24344d', 3.4);
    } else {
      strokeLine(ctx, 529, 196, 518, 188, '#24344d', 3.4);
      strokeLine(ctx, 529, 196, 529, 209, '#24344d', 3.4);
    }
    // waterfront houses (difference 6: one roof)
    const houses = [
      { x: 168, w: 62, h: 58, wall: '#f2d5a0', roof: '#b5502f' },
      { x: 234, w: 56, h: 72, wall: '#cfe3ef', roof: '#3f6d8e' },
      { x: 294, w: 66, h: 54, wall: '#f6c9b8', roof: '#7a4a7e' },
      { x: 364, w: 58, h: 66, wall: '#e8efc9', roof: v === 0 ? '#e07a2f' : '#8b3fa0' },
      { x: 426, w: 62, h: 56, wall: '#f2d5a0', roof: '#b5502f' },
    ];
    houses.forEach((h, i) => {
      box(ctx, h.x, 306 - h.h, h.w, h.h, h.wall);
      tri(ctx, h.x - 5, 306 - h.h, h.x + h.w + 5, 306 - h.h, h.x + h.w / 2, 306 - h.h - 30, h.roof);
      windowGrid(ctx, h.x + 9, 306 - h.h + 10, 3, 2, '#ffe9a8', '#5b7a99', 700 + i * 31);
      box(ctx, h.x + h.w / 2 - 7, 306 - 24, 14, 24, '#6b4632');
    });
    // harbor flag pole (difference 3)
    strokeLine(ctx, 312, 306, 312, 118, '#3a2e28', 5);
    disc(ctx, 312, 114, 6, '#ffd94d');
    if (v === 0) poly(ctx, [[312, 122], [356, 134], [312, 148]], '#d64550');
    else poly(ctx, [[312, 122], [356, 134], [312, 148]], '#2f7fd0');
    // sea
    skyGradientSea(ctx);
    seededScatter(4242, 90, (a, b, c) => {
      const x = 8 + a * 592;
      const y = 318 + b * 128;
      strokeLine(ctx, x, y, x + 12 + c * 22, y, c > 0.6 ? 'rgba(255,233,168,0.75)' : 'rgba(190,230,245,0.55)', 2.6);
    });
    // big sailboat (difference 4: sail)
    strokeLine(ctx, 218, 392, 218, 262, '#5b4030', 5);
    if (v === 0) {
      tri(ctx, 224, 268, 224, 384, 282, 384, '#fff6dd');
      tri(ctx, 212, 282, 212, 384, 162, 384, '#f2d5a0');
    } else {
      tri(ctx, 224, 268, 224, 384, 282, 384, '#15917b');
      tri(ctx, 224, 300, 224, 340, 262, 340, '#fff6dd');
      tri(ctx, 224, 352, 224, 384, 274, 384, '#fff6dd');
      tri(ctx, 212, 282, 212, 384, 162, 384, '#f2d5a0');
    }
    poly(ctx, [[158, 390], [292, 390], [268, 416], [182, 416]], '#8a4b2a');
    box(ctx, 158, 386, 134, 7, '#5b4030');
    disc(ctx, 206, 402, 6, '#ffe9a8');
    disc(ctx, 232, 402, 6, '#ffe9a8');
    disc(ctx, 258, 402, 6, '#ffe9a8');
    poly(ctx, [[218, 262], [244, 269], [218, 278]], '#d64550');
    // little red boat (difference 5: present / gone)
    if (v === 0) {
      strokeLine(ctx, 498, 402, 498, 330, '#5b4030', 4);
      tri(ctx, 503, 336, 503, 398, 542, 398, '#fff6dd');
      tri(ctx, 493, 348, 493, 398, 462, 398, '#ffd9d9');
      poly(ctx, [[452, 402], [552, 402], [534, 424], [468, 424]], '#c0392b');
      box(ctx, 452, 398, 100, 6, '#7c241a');
    } else {
      ellipse(ctx, 498, 412, 46, 7, 'rgba(190,230,245,0.5)');
      ellipse(ctx, 498, 424, 30, 5, 'rgba(190,230,245,0.35)');
    }
    // buoy + jumping fish
    disc(ctx, 392, 428, 13, '#e07a2f');
    box(ctx, 379, 424, 26, 7, '#fff6dd');
    disc(ctx, 392, 412, 5, '#d64550');
    poly(ctx, [[70, 404], [96, 390], [104, 406], [96, 418]], '#7fd0e8');
    tri(ctx, 70, 404, 56, 392, 58, 414, '#4aa8c9');
    disc(ctx, 96, 402, 3, '#16263e');
    // dock
    box(ctx, 0, 452, 608, 60, '#7a5a3d');
    for (let x = 0; x < 608; x += 38) strokeLine(ctx, x, 452, x, 512, '#5f4430', 3);
    box(ctx, 0, 452, 608, 8, '#96714c');
    // crates and barrels (difference 9: red barrel)
    box(ctx, 176, 410, 44, 42, '#b0824f');
    strokeLine(ctx, 176, 410, 220, 452, '#8a6538', 4);
    strokeLine(ctx, 220, 410, 176, 452, '#8a6538', 4);
    box(ctx, 188, 376, 36, 34, '#c79a63');
    strokeLine(ctx, 188, 376, 224, 410, '#9c7748', 4);
    barrel(ctx, 66, 452, '#3f6d8e');
    if (v === 0) barrel(ctx, 118, 452, '#c0392b');
    barrel(ctx, 560, 452, '#2e7d5b');
    // dock lantern (difference 10)
    strokeLine(ctx, 338, 452, 338, 384, '#24344d', 6);
    roundBox(ctx, 322, 356, 32, 40, 6, '#24344d');
    if (v === 0) {
      disc(ctx, 338, 376, 12, '#ffe45e');
      ring(ctx, 338, 376, 24, 'rgba(255,228,94,0.45)', 8);
    } else {
      disc(ctx, 338, 376, 12, '#43536b');
    }
    tri(ctx, 316, 356, 360, 356, 338, 338, '#16263e');
    // cat sitting by the crates
    ellipse(ctx, 262, 440, 17, 12, '#2e2a33');
    disc(ctx, 276, 426, 10, '#2e2a33');
    tri(ctx, 268, 420, 272, 408, 276, 419, '#2e2a33');
    tri(ctx, 278, 419, 284, 408, 287, 420, '#2e2a33');
    disc(ctx, 273, 425, 2, '#ffd94d');
    disc(ctx, 280, 425, 2, '#ffd94d');
    ctx.strokeStyle = '#2e2a33';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(244, 438, 12, Math.PI * 0.4, Math.PI * 1.5);
    ctx.stroke();
    // rope coils + anchor sign
    ring(ctx, 452, 472, 18, '#c9a86a', 6);
    ring(ctx, 452, 472, 9, '#b08d4f', 5);
    roundBox(ctx, 486, 448, 58, 40, 6, '#f4f1ea');
    ctx.fillStyle = '#24344d';
    ctx.font = 'bold 24px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('⚓', 515, 478);
  },
};

function skyGradientSea(ctx) {
  const g = ctx.createLinearGradient(0, 306, 0, 512);
  g.addColorStop(0, '#f0a868');
  g.addColorStop(0.25, '#3e7ca6');
  g.addColorStop(1, '#1d4e6e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 306, 608, 206);
}

function barrel(ctx, cx, baseY, color) {
  roundBox(ctx, cx - 19, baseY - 46, 38, 46, 9, color);
  box(ctx, cx - 19, baseY - 36, 38, 5, 'rgba(0,0,0,0.28)');
  box(ctx, cx - 19, baseY - 16, 38, 5, 'rgba(0,0,0,0.28)');
  ellipse(ctx, cx, baseY - 46, 19, 6, 'rgba(255,255,255,0.35)');
}
