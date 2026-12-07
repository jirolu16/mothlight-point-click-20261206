// MOTHLIGHT — every sound is synthesised with WebAudio. No audio files,
// no network: a soft harbour ambience, gull cries, footsteps, chimes for
// pickups, a bell toll and a warm chord when the lamp is lit.
let ctx = null;
let master = null;
let ambientNodes = null;

export function ensureAudio(state) {
  if (ctx) return;
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = state.muted ? 0 : 0.5;
    master.connect(ctx.destination);
    startAmbient();
  } catch {
    ctx = null;
  }
}

export function setMuted(state, muted) {
  state.muted = muted;
  if (master) master.gain.value = muted ? 0 : 0.5;
}

function tone(freq, dur, type, vol, when = 0, slideTo = null) {
  if (!ctx || !master) return;
  const t0 = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(vol, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain); gain.connect(master);
  osc.start(t0); osc.stop(t0 + dur + 0.05);
}

export function playClick() { tone(660, 0.07, 'triangle', 0.12); }
export function playStep() { tone(140, 0.06, 'sine', 0.06); }
export function playPickup() {
  tone(523, 0.12, 'sine', 0.14);
  tone(784, 0.18, 'sine', 0.14, 0.08);
}
export function playSuccess() {
  [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.3, 'sine', 0.13, i * 0.09));
}
export function playTalk() { tone(440, 0.1, 'triangle', 0.08); tone(554, 0.1, 'triangle', 0.07, 0.07); }
export function playBell() {
  tone(392, 1.6, 'sine', 0.22);
  tone(587, 1.4, 'sine', 0.12, 0.02);
  tone(784, 1.1, 'sine', 0.07, 0.02);
}
export function playLampLit() {
  [261, 329, 392, 523, 659].forEach((f, i) => tone(f, 0.7, 'sine', 0.11, i * 0.12));
  tone(1047, 1.2, 'sine', 0.06, 0.6);
}
export function playGull() {
  tone(1400, 0.35, 'sawtooth', 0.025, 0, 900);
  tone(1500, 0.3, 'sawtooth', 0.02, 0.35, 1000);
}
export function playSplash() { tone(300, 0.5, 'sine', 0.05, 0, 90); }

function startAmbient() {
  if (!ctx || ambientNodes) return;
  // A low harbour drone: two detuned sines, very quiet, plus a slow swell.
  const drone = ctx.createGain();
  drone.gain.value = 0.05;
  drone.connect(master);
  const o1 = ctx.createOscillator(); o1.type = 'sine'; o1.frequency.value = 55;
  const o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = 55.7;
  const o3 = ctx.createOscillator(); o3.type = 'triangle'; o3.frequency.value = 110.3;
  const g3 = ctx.createGain(); g3.gain.value = 0.25;
  o1.connect(drone); o2.connect(drone); o3.connect(g3); g3.connect(drone);
  o1.start(); o2.start(); o3.start();
  const lfo = ctx.createOscillator(); lfo.frequency.value = 0.07;
  const lfoGain = ctx.createGain(); lfoGain.gain.value = 0.025;
  lfo.connect(lfoGain); lfoGain.connect(drone.gain); lfo.start();
  ambientNodes = { drone, o1, o2, o3, lfo };
}
