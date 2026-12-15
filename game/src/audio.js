// WebAudio synth: no audio files, every sound is a few oscillators.
let ctx = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function ensureCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, length, type, gainPeak) {
  const ac = ensureCtx();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  const t0 = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(gainPeak, t0 + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
  osc.connect(gain).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + length + 0.05);
}

export function playFound(streak) {
  const base = 660 + Math.min(streak, 8) * 55;
  tone(base, 0, 0.16, 'sine', 0.16);
  tone(base * 1.5, 0.07, 0.22, 'sine', 0.14);
}

export function playMiss() {
  tone(196, 0, 0.2, 'triangle', 0.12);
  tone(147, 0.09, 0.26, 'triangle', 0.1);
}

export function playHint() {
  tone(880, 0, 0.14, 'sine', 0.1);
  tone(1175, 0.12, 0.18, 'sine', 0.1);
}

export function playWin() {
  [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.13, 0.34, 'sine', 0.15));
}

export function playClick() {
  tone(440, 0, 0.07, 'sine', 0.07);
}
