// Twin Harbor — game state, input, HUD and overlays.
// Two near-identical pictures side by side; click (or aim + Enter) every change.
import { harborScene } from './scene-harbor.js';
import { marketScene } from './scene-market.js';
import { gardenScene } from './scene-garden.js';
import { PANEL_W, PANEL_H } from './art.js';
import { playFound, playMiss, playHint, playWin, playClick, setMuted, isMuted } from './audio.js';

const SCENES = [harborScene, marketScene, gardenScene];
const VIEW_W = 1280;
const VIEW_H = 720;
const PANEL_Y = 104;
const PANEL_X = [20, 20 + PANEL_W + 24];

const canvas = document.getElementById('board');
const ctx = canvas.getContext('2d');

const state = {
  screen: 'title', // title | play | win | timeout
  sceneIndex: 0,
  found: new Set(),
  mistakes: 0,
  score: 0,
  streak: 0,
  bestStreak: 0,
  timeLeft: SCENES[0].timeLimit,
  paused: false,
  hintUntil: 0,
  hintReadyAt: 0,
  hintIndex: -1,
  message: 'Find every change between the twins!',
  messageUntil: 0,
  missFlash: null,
  cursor: { panel: 0, x: PANEL_W / 2, y: PANEL_H / 2, visible: false },
  keys: new Set(),
  shotMode: false,
  frozenAt: 0,
  startedAt: 0,
};

function scene() {
  return SCENES[state.sceneIndex];
}

function nowSec() {
  return state.shotMode ? state.frozenAt : performance.now() / 1000;
}

function startScene(index, keepScore) {
  state.sceneIndex = index;
  state.found = new Set();
  state.mistakes = 0;
  state.streak = 0;
  if (!keepScore) state.score = 0;
  state.timeLeft = scene().timeLimit;
  state.paused = false;
  state.hintIndex = -1;
  state.hintUntil = 0;
  state.hintReadyAt = 0;
  state.screen = 'play';
  state.message = scene().subtitle + ' — click a change in either picture.';
  state.messageUntil = nowSec() + 6;
  state.cursor = { panel: 0, x: PANEL_W / 2, y: PANEL_H / 2, visible: false };
}

function applyShotMode() {
  const params = new URLSearchParams(location.search);
  const shot = params.get('shot');
  if (!shot) return;
  state.shotMode = true;
  state.frozenAt = 42;
  const setups = {
    harbor: { scene: 0, found: [0, 2, 3, 5], score: 460, streak: 3, timeLeft: 187, mistakes: 1 },
    market: { scene: 1, found: [0, 2, 4, 6], score: 1180, streak: 4, timeLeft: 141, mistakes: 2 },
    garden: { scene: 2, found: [1, 3, 5], score: 1960, streak: 3, timeLeft: 96, mistakes: 1 },
    win: { scene: 0, found: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], score: 1240, streak: 6, timeLeft: 73, mistakes: 1 },
  };
  const setup = setups[shot] || setups.harbor;
  startScene(setup.scene, true);
  state.found = new Set(setup.found);
  state.score = setup.score;
  state.streak = setup.streak;
  state.bestStreak = setup.streak;
  state.timeLeft = setup.timeLeft;
  state.mistakes = setup.mistakes;
  state.cursor.visible = true;
  state.cursor = { panel: 1, x: 330, y: 300, visible: true };
  if (shot === 'win') {
    state.screen = 'win';
    state.message = 'Every change found — the harbor twins match again!';
  } else {
    state.message = 'Nice eye! Keep hunting — ' + (scene().diffs.length - state.found.size) + ' changes still hide.';
  }
  state.messageUntil = state.frozenAt + 999;
}

function guess(panel, x, y) {
  if (state.screen !== 'play' || state.paused) return;
  const diffs = scene().diffs;
  let hit = -1;
  let best = Infinity;
  diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < best) {
      best = dist;
      hit = i;
    }
  });
  if (hit >= 0) {
    state.found.add(hit);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gained = 100 + (state.streak - 1) * 25;
    state.score += gained;
    state.message = 'Found it: ' + diffs[hit].label + '  (+' + gained + ')';
    state.messageUntil = nowSec() + 4;
    playFound(state.streak);
    if (state.found.size === diffs.length) {
      state.score += Math.round(state.timeLeft) * 2;
      state.screen = 'win';
      playWin();
    }
  } else {
    state.mistakes += 1;
    state.streak = 0;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.missFlash = { panel, x, y, until: nowSec() + 0.7 };
    state.message = 'No change there — minus 5 seconds. Compare again!';
    state.messageUntil = nowSec() + 3;
    playMiss();
  }
}

function useHint() {
  if (state.screen !== 'play' || state.paused) return;
  const t = nowSec();
  if (t < state.hintReadyAt) return;
  const remaining = scene().diffs.map((d, i) => i).filter((i) => !state.found.has(i));
  if (!remaining.length) return;
  state.hintIndex = remaining[Math.floor(Math.random() * remaining.length)];
  state.hintUntil = t + 2.6;
  state.hintReadyAt = t + 20;
  state.score = Math.max(0, state.score - 50);
  state.message = 'Hint: watch the pulsing ring (−50).';
  state.messageUntil = t + 3;
  playHint();
}

const BUTTONS = [
  { id: 'hint', label: '💡 Hint (H)', x: 20, y: 640, w: 168, h: 52 },
  { id: 'pause', label: '⏸ Pause (P)', x: 200, y: 640, w: 168, h: 52 },
  { id: 'mute', label: '🔊 Sound (M)', x: 380, y: 640, w: 168, h: 52 },
  { id: 'scene1', label: '1 Harbor', x: 760, y: 640, w: 150, h: 52 },
  { id: 'scene2', label: '2 Market', x: 922, y: 640, w: 150, h: 52 },
  { id: 'scene3', label: '3 Glasshouse', x: 1084, y: 640, w: 176, h: 52 },
];

function pressButton(id) {
  playClick();
  if (id === 'hint') useHint();
  else if (id === 'pause') state.paused = !state.paused;
  else if (id === 'mute') setMuted(!isMuted());
  else if (id.startsWith('scene')) startScene(Number(id.slice(5)) - 1, true);
}

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW_W,
    y: ((event.clientY - rect.top) / rect.height) * VIEW_H,
  };
}

canvas.addEventListener('pointerdown', (event) => {
  const p = canvasPoint(event);
  for (const b of BUTTONS) {
    if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) {
      pressButton(b.id);
      return;
    }
  }
  if (state.screen === 'title') {
    startScene(0, false);
    return;
  }
  if (state.screen === 'win') {
    startScene((state.sceneIndex + 1) % SCENES.length, true);
    return;
  }
  if (state.screen === 'timeout') {
    startScene(state.sceneIndex, true);
    return;
  }
  for (let panel = 0; panel < 2; panel++) {
    const lx = p.x - PANEL_X[panel];
    const ly = p.y - PANEL_Y;
    if (lx >= 0 && lx <= PANEL_W && ly >= 0 && ly <= PANEL_H) {
      state.cursor = { panel, x: lx, y: ly, visible: true };
      guess(panel, lx, ly);
      return;
    }
  }
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  state.keys.add(key);
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) event.preventDefault();
  if (key === 'h') useHint();
  else if (key === 'p') state.paused = !state.paused;
  else if (key === 'm') setMuted(!isMuted());
  else if (key === '1' || key === '2' || key === '3') startScene(Number(key) - 1, true);
  else if (key === 'enter' || key === ' ') {
    if (state.screen === 'title') startScene(0, false);
    else if (state.screen === 'win') startScene((state.sceneIndex + 1) % SCENES.length, true);
    else if (state.screen === 'timeout') startScene(state.sceneIndex, true);
    else guess(state.cursor.panel, state.cursor.x, state.cursor.y);
  } else if (key === 'tab') {
    event.preventDefault();
    state.cursor.panel = 1 - state.cursor.panel;
    state.cursor.visible = true;
  }
});
window.addEventListener('keyup', (event) => state.keys.delete(event.key.toLowerCase()));

function moveCursor(dt) {
  const speed = 340 * dt;
  let moved = false;
  if (state.keys.has('arrowleft') || state.keys.has('a')) { state.cursor.x -= speed; moved = true; }
  if (state.keys.has('arrowright') || state.keys.has('d')) { state.cursor.x += speed; moved = true; }
  if (state.keys.has('arrowup') || state.keys.has('w')) { state.cursor.y -= speed; moved = true; }
  if (state.keys.has('arrowdown') || state.keys.has('s')) { state.cursor.y += speed; moved = true; }
  if (moved) {
    state.cursor.visible = true;
    state.cursor.x = Math.max(8, Math.min(PANEL_W - 8, state.cursor.x));
    state.cursor.y = Math.max(8, Math.min(PANEL_H - 8, state.cursor.y));
  }
}

// ---------- drawing ----------

function pill(x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
  ctx.fill();
}

function text(str, x, y, size, color, align = 'left', weight = 'bold') {
  ctx.fillStyle = color;
  ctx.font = weight + ' ' + size + 'px "Trebuchet MS", Verdana, sans-serif';
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

function drawHeader() {
  const total = scene().diffs.length;
  const found = state.found.size;
  const remain = total - found;
  text('🔎 TWIN HARBOR', 22, 34, 30, '#ffd94d');
  text('spot the difference', 24, 70, 17, '#bcd6f2', 'left', 'normal');
  text(scene().title, 640, 30, 25, '#ffffff', 'center');
  pill(444, 48, 404, 44, remain === 0 ? '#2e7d5b' : '#d64550');
  text(found + ' of ' + total + ' found  ·  ' + remain + ' remain', 646, 71, 26, '#ffffff', 'center');
  const mins = Math.floor(state.timeLeft / 60);
  const secs = Math.floor(state.timeLeft % 60);
  const clock = mins + ':' + String(secs).padStart(2, '0');
  pill(1032, 14, 228, 40, state.timeLeft < 30 && state.screen === 'play' ? '#d64550' : '#173a5e');
  text('⏱ ' + clock + '   ★ ' + state.score, 1146, 35, 24, '#ffffff', 'center');
  text('streak ×' + state.streak + '   misses ' + state.mistakes, 1146, 74, 18, '#bcd6f2', 'center', 'normal');
  // progress dots
  for (let i = 0; i < total; i++) {
    ctx.fillStyle = state.found.has(i) ? '#37e08b' : 'rgba(255,255,255,0.28)';
    ctx.beginPath();
    ctx.arc(238 + i * 21, 71, 8.5, 0, Math.PI * 2);
    ctx.fill();
    if (state.found.has(i)) text('✓', 238 + i * 21, 72, 12, '#0b2e1f', 'center');
  }
}

function drawPanel(panel) {
  const x0 = PANEL_X[panel];
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x0, PANEL_Y, PANEL_W, PANEL_H, 14);
  ctx.clip();
  ctx.translate(x0, PANEL_Y);
  scene().draw(ctx, panel);
  // found markers on both twins
  scene().diffs.forEach((d, i) => {
    if (!state.found.has(i)) return;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r * 0.82, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#e81e63';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r * 0.82, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#e81e63';
    ctx.beginPath();
    ctx.arc(d.x + d.r * 0.58, d.y - d.r * 0.58, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.stroke();
    text(String(i + 1), d.x + d.r * 0.58, d.y - d.r * 0.58 + 1, 16, '#ffffff', 'center');
  });
  // hint pulse
  const t = nowSec();
  if (state.hintIndex >= 0 && t < state.hintUntil && !state.found.has(state.hintIndex)) {
    const d = scene().diffs[state.hintIndex];
    const pulse = d.r * (1.05 + 0.22 * Math.sin(t * 9));
    ctx.strokeStyle = '#ffd94d';
    ctx.lineWidth = 6;
    ctx.setLineDash([14, 10]);
    ctx.beginPath();
    ctx.arc(d.x, d.y, pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  // miss flash
  if (state.missFlash && state.missFlash.panel === panel && t < state.missFlash.until) {
    const m = state.missFlash;
    ctx.strokeStyle = '#ff2e2e';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(m.x - 18, m.y - 18);
    ctx.lineTo(m.x + 18, m.y + 18);
    ctx.moveTo(m.x + 18, m.y - 18);
    ctx.lineTo(m.x - 18, m.y + 18);
    ctx.stroke();
  }
  // keyboard reticle
  if (state.cursor.visible && state.cursor.panel === panel && state.screen === 'play') {
    const c = state.cursor;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(c.x, c.y, 26, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#173a5e';
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.arc(c.x, c.y, 26, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#e81e63';
    ctx.beginPath();
    ctx.arc(c.x, c.y, 4.5, 0, Math.PI * 2);
    ctx.fill();
    for (const [dx, dy] of [[0, -38], [0, 38], [-38, 0], [38, 0]]) {
      ctx.strokeStyle = '#173a5e';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(c.x + dx * 0.72, c.y + dy * 0.72);
      ctx.lineTo(c.x + dx, c.y + dy);
      ctx.stroke();
    }
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(x0, PANEL_Y, PANEL_W, PANEL_H, 14);
  ctx.stroke();
  pill(x0 + 14, PANEL_Y + 12, 118, 34, 'rgba(11,30,51,0.78)');
  text(panel === 0 ? 'ORIGINAL' : 'THE TWIN', x0 + 73, PANEL_Y + 30, 17, '#ffffff', 'center');
}

function drawFooter() {
  const t = nowSec();
  for (const b of BUTTONS) {
    let label = b.label;
    let fill = '#173a5e';
    if (b.id === 'hint') {
      const wait = Math.ceil(state.hintReadyAt - t);
      if (wait > 0 && state.screen === 'play') { label = '💡 Hint in ' + wait + 's'; fill = '#3a4a63'; }
      else fill = '#8a5a12';
    }
    if (b.id === 'pause' && state.paused) { label = '▶ Resume (P)'; fill = '#2e7d5b'; }
    if (b.id === 'mute' && isMuted()) label = '🔇 Muted (M)';
    if (b.id === 'scene' + (state.sceneIndex + 1)) fill = '#d64550';
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.roundRect(b.x, b.y, b.w, b.h, 12);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 2;
    ctx.stroke();
    text(label, b.x + b.w / 2, b.y + b.h / 2 + 1, 20, '#ffffff', 'center');
  }
  if (t < state.messageUntil || state.shotMode) {
    text(state.message, 640, 628, 19, '#ffe9a8', 'center');
  } else {
    text('Click a change in either picture · Arrows/WASD aim, Enter marks · Tab switches picture', 640, 628, 18, '#bcd6f2', 'center', 'normal');
  }
}

function overlayCard(title, lines, buttonLabel) {
  ctx.fillStyle = 'rgba(8,20,38,0.62)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.fillStyle = '#fdf6e3';
  ctx.beginPath();
  ctx.roundRect(330, 150, 620, 420, 26);
  ctx.fill();
  ctx.strokeStyle = '#d64550';
  ctx.lineWidth = 6;
  ctx.stroke();
  text(title, 640, 216, 46, '#173a5e', 'center');
  lines.forEach((line, i) => text(line, 640, 282 + i * 40, 23, '#3a4a63', 'center', 'normal'));
  pill(490, 470, 300, 64, '#d64550');
  text(buttonLabel, 640, 503, 27, '#ffffff', 'center');
}

function draw() {
  const grad = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  grad.addColorStop(0, '#10294a');
  grad.addColorStop(1, '#0b1e33');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  drawHeader();
  drawPanel(0);
  drawPanel(1);
  drawFooter();
  if (state.paused && state.screen === 'play') {
    overlayCard('⏸ Paused', ['The twins are holding still.', 'Press P or click Resume to keep hunting.'], '▶ Resume');
  } else if (state.screen === 'title') {
    overlayCard('🔎 Twin Harbor', [
      'Two pictures. One of them is lying.',
      'Click every change in either picture —',
      'or aim with Arrows / WASD and press Enter.',
      'H = hint · P = pause · M = mute · 1/2/3 = scene',
      'Three scenes: harbor, night market, glasshouse.',
    ], '▶ Start hunting');
  } else if (state.screen === 'win') {
    const total = scene().diffs.length;
    overlayCard('🏆 Scene cleared!', [
      'All ' + total + ' of ' + total + ' changes found · 0 remain.',
      'Score ' + state.score + ' · best streak ×' + state.bestStreak + ' · misses ' + state.mistakes,
      'Time bonus banked. The next twins are waiting…',
    ], state.sceneIndex < 2 ? '▶ Next scene' : '↻ Play again');
  } else if (state.screen === 'timeout') {
    const remain = scene().diffs.length - state.found.size;
    overlayCard('⏱ Time up!', [
      remain + ' change' + (remain === 1 ? '' : 's') + ' still hide in ' + scene().title + '.',
      'Score so far: ' + state.score,
    ], '↻ Try again');
  }
}

let last = performance.now();
function frame(ts) {
  const dt = Math.min(0.05, (ts - last) / 1000);
  last = ts;
  if (!state.shotMode) {
    moveCursor(dt);
    if (state.screen === 'play' && !state.paused) {
      state.timeLeft -= dt;
      if (state.timeLeft <= 0) {
        state.timeLeft = 0;
        state.screen = 'timeout';
        playMiss();
      }
    }
  }
  draw();
  requestAnimationFrame(frame);
}

applyShotMode();
if (!state.shotMode) state.screen = 'title';
requestAnimationFrame(frame);
