// MOTHLIGHT — the frame around the painted scenes: title bar, hotspot
// markers, the dialogue box, the narration line and the ending screen.
import { W, H, drawScene } from './art.js';
import { SCENE_NAMES } from './scenes.js';
import { drawInventory, slotAt } from './inventory.js';
import { ITEMS } from './state.js';

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

export function drawTopBar(ctx, state) {
  ctx.save();
  ctx.fillStyle = '#14101e';
  ctx.fillRect(0, 0, W, 64);
  ctx.fillStyle = '#d9b36a';
  ctx.font = 'bold 24px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('MOTHLIGHT', 24, 30);
  ctx.fillStyle = '#c9b48a';
  ctx.font = 'italic 14px Georgia, serif';
  ctx.fillText('the last lamp of Emberwick', 190, 30);
  ctx.fillStyle = '#8fa8c8';
  ctx.font = '14px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(SCENE_NAMES[state.scene], W / 2, 30);
  // Sound toggle, top right.
  ctx.fillStyle = '#2c2438';
  ctx.fillRect(W - 120, 14, 96, 36);
  ctx.strokeStyle = '#5a4a30'; ctx.lineWidth = 1.5;
  ctx.strokeRect(W - 120, 14, 96, 36);
  ctx.fillStyle = '#ffe9a8';
  ctx.font = '14px Georgia, serif';
  ctx.fillText(state.muted ? 'Sound: off' : 'Sound: on', W - 72, 37);
  // Small clock: the ferry is coming.
  ctx.fillStyle = '#c9b48a';
  ctx.textAlign = 'right';
  ctx.fillText(state.flags.lampLit ? 'The lamp burns!' : 'The ferry is coming\u2026', W - 140, 37);
  ctx.restore();
}

export function drawHotspotMarkers(ctx, state, t, hover) {
  ctx.save();
  for (const h of state._hotspots ?? []) {
    const cx = h.x + h.w / 2;
    const cy = h.y + h.h / 2;
    const isHover = hover && hover.id === h.id;
    const pulse = 0.5 + 0.5 * Math.sin(t * 2.4 + h.x);
    ctx.globalAlpha = isHover ? 1 : 0.35 + pulse * 0.3;
    ctx.fillStyle = isHover ? '#ffd98a' : '#ffe9a8';
    ctx.beginPath(); ctx.arc(cx, cy, isHover ? 7 : 5, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = isHover ? 0.5 : 0.18;
    ctx.beginPath(); ctx.arc(cx, cy, isHover ? 16 : 12, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
    if (isHover) {
      ctx.fillStyle = '#14101e';
      const label = h.label + (h.kind === 'talk' ? ' — talk' : h.kind === 'take' ? ' — take' : h.kind === 'walk' ? ' — go' : h.kind === 'look' ? ' — look' : ' — use');
      ctx.font = 'bold 14px Georgia, serif';
      const tw = ctx.measureText(label).width;
      const lx = Math.max(8, Math.min(W - tw - 16, cx - tw / 2));
      const ly = Math.max(70, cy - h.h / 2 - 30);
      ctx.fillRect(lx - 8, ly - 18, tw + 16, 26);
      ctx.fillStyle = '#ffd98a';
      ctx.textAlign = 'left';
      ctx.fillText(label, lx, ly);
    }
  }
  ctx.restore();
}

export function drawDialogue(ctx, state) {
  const d = state.dialogue;
  if (!d) return;
  const line = d.lines[d.index];
  // Dialogue box sits just under the title bar, so it never covers the
  // character, the hotspots or the floor of the scene.
  const box = { x: 90, y: 72, w: 1100, h: 110 };
  ctx.save();
  ctx.fillStyle = 'rgba(20, 16, 30, 0.95)';
  ctx.fillRect(box.x, box.y, box.w, box.h);
  ctx.strokeStyle = '#d9b36a';
  ctx.lineWidth = 2;
  ctx.strokeRect(box.x, box.y, box.w, box.h);
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(line.who, box.x + 20, box.y + 28);
  ctx.fillStyle = '#f2e8d0';
  ctx.font = '17px Georgia, serif';
  const wrapped = wrapText(ctx, line.text, box.w - 40);
  wrapped.slice(0, 3).forEach((ln, i) => ctx.fillText(ln, box.x + 20, box.y + 56 + i * 24));
  ctx.fillStyle = '#8fa8c8';
  ctx.font = 'italic 13px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('click to continue  (' + (d.index + 1) + '/' + d.lines.length + ')', box.x + box.w - 16, box.y + box.h - 12);
  ctx.restore();
}

export function drawNarration(ctx, state) {
  ctx.save();
  ctx.fillStyle = '#14101e';
  ctx.fillRect(0, 640, W, 80);
  ctx.fillStyle = '#f2e8d0';
  ctx.font = '16px Georgia, serif';
  ctx.textAlign = 'left';
  const wrapped = wrapText(ctx, state.narration, W - 48);
  wrapped.slice(0, 2).forEach((ln, i) => ctx.fillText(ln, 24, 668 + i * 24));
  ctx.restore();
}

function drawTitle(ctx, state, t) {
  ctx.save();
  ctx.fillStyle = 'rgba(10, 8, 18, 0.82)';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 72px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('MOTHLIGHT', W / 2, 260);
  ctx.fillStyle = '#f2e8d0';
  ctx.font = 'italic 24px Georgia, serif';
  ctx.fillText('the last lamp of Emberwick', W / 2, 306);
  ctx.font = '17px Georgia, serif';
  const blurb = [
    'The harbour lamp is dark, and the night ferry is coming.',
    'Three scenes. Twelve hotspots and more. Nine story puzzles.',
    'Sixteen things to carry. One old sailor who remembers everything.',
    'Two endings, and only one of them brings the ferry home.',
  ];
  blurb.forEach((ln, i) => ctx.fillText(ln, W / 2, 360 + i * 28));
  const pulse = 0.6 + 0.4 * Math.sin(t * 3);
  ctx.globalAlpha = pulse;
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('— click anywhere to begin —', W / 2, 540);
  ctx.restore();
}

function drawEnding(ctx, state) {
  const good = state.ending === 'guided';
  ctx.save();
  ctx.fillStyle = good ? 'rgba(20, 30, 16, 0.88)' : 'rgba(24, 12, 20, 0.88)';
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 44px Georgia, serif';
  ctx.fillText(good ? 'The ferry comes home' : 'The lamp stays dark', W / 2, 260);
  ctx.fillStyle = '#f2e8d0';
  ctx.font = '18px Georgia, serif';
  const lines = good
    ? ['The great lamp burns, and the ferry follows its light into the harbour.',
       'Bram rings the bell twice, for luck, and Wren is the keeper now.']
    : ['The ferry turns back into the dark, and Emberwick waits another night.',
       'Somewhere above, the moths still cling to a cold, dark lens.'];
  lines.forEach((ln, i) => ctx.fillText(ln, W / 2, 310 + i * 30));
  ctx.fillStyle = '#c9b48a';
  ctx.font = 'italic 16px Georgia, serif';
  ctx.fillText('Story beats solved: ' + state.solved + ' of 11  ·  Items found: ' + state.inventory.length + ' of 16', W / 2, 400);
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 18px Georgia, serif';
  ctx.fillText('— click anywhere to play again —', W / 2, 470);
  ctx.restore();
}

export function render(ctx, state, t) {
  drawScene(ctx, state, t);
  drawTopBar(ctx, state);
  drawHotspotMarkers(ctx, state, t, state.hover);
  drawInventory(ctx, state);
  drawNarration(ctx, state);
  drawDialogue(ctx, state);
  if (!state.started) drawTitle(ctx, state, t);
  if (state.endingShown) drawEnding(ctx, state);
}
