// MOTHLIGHT — the inventory strip along the bottom of the screen: ten
// slots, the items Wren carries, drawn as small painted icons with names.
import { ITEMS } from './state.js';

export const STRIP = { x: 0, y: 562, w: 1280, h: 78, slot: 64, gap: 10, startX: 24 };

export function slotRect(i) {
  return {
    x: STRIP.startX + i * (STRIP.slot + STRIP.gap),
    y: STRIP.y + 7,
    w: STRIP.slot,
    h: STRIP.slot,
  };
}

export function slotAt(x, y) {
  if (y < STRIP.y || y > STRIP.y + STRIP.h) return -1;
  for (let i = 0; i < 10; i++) {
    const r = slotRect(i);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return i;
  }
  return -1;
}

// One small painted icon per item, drawn in code.
export function drawItemIcon(ctx, id, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  const u = s / 64;
  ctx.scale(u, u);
  ctx.lineWidth = 2;
  switch (id) {
    case 'logbook':
      ctx.fillStyle = '#7a4a2e'; ctx.fillRect(14, 10, 36, 44);
      ctx.fillStyle = '#e8dcc0'; ctx.fillRect(18, 14, 28, 36);
      ctx.strokeStyle = '#5a4a30'; ctx.beginPath();
      for (let i = 0; i < 4; i++) { ctx.moveTo(22, 22 + i * 8); ctx.lineTo(42, 22 + i * 8); }
      ctx.stroke();
      break;
    case 'key':
      ctx.strokeStyle = '#c8a24a'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(22, 24, 10, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(30, 30); ctx.lineTo(48, 48); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(42, 42); ctx.lineTo(48, 36); ctx.moveTo(46, 46); ctx.lineTo(52, 40); ctx.stroke();
      break;
    case 'oilcan': case 'oilcanFull':
      ctx.fillStyle = id === 'oilcanFull' ? '#c8a24a' : '#8a7a4a';
      ctx.fillRect(14, 28, 30, 20);
      ctx.beginPath(); ctx.moveTo(44, 30); ctx.lineTo(54, 22); ctx.lineTo(54, 40); ctx.lineTo(44, 38); ctx.closePath(); ctx.fill();
      ctx.fillRect(20, 20, 10, 8);
      ctx.fillStyle = '#3a2f1a'; ctx.fillRect(24, 12, 4, 8);
      break;
    case 'matches':
      ctx.fillStyle = '#b03a2a'; ctx.fillRect(14, 22, 36, 20);
      ctx.fillStyle = '#f2e2c0'; ctx.fillRect(18, 27, 28, 4);
      ctx.fillStyle = '#f2e2c0'; ctx.fillRect(18, 34, 20, 3);
      break;
    case 'lantern':
      ctx.fillStyle = '#c8a24a'; ctx.fillRect(22, 10, 20, 6);
      ctx.fillStyle = '#6a5a3a'; ctx.fillRect(20, 16, 24, 30);
      ctx.fillStyle = '#2c2c34'; ctx.fillRect(18, 46, 28, 5);
      break;
    case 'lanternLit':
      ctx.fillStyle = '#c8a24a'; ctx.fillRect(22, 10, 20, 6);
      ctx.fillStyle = '#ffe9a8'; ctx.fillRect(20, 16, 24, 30);
      ctx.fillStyle = '#2c2c34'; ctx.fillRect(18, 46, 28, 5);
      break;
    case 'mothjar':
      ctx.strokeStyle = '#cfe8ef'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(32, 36, 16, 18, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#8a7a4a'; ctx.fillRect(20, 14, 24, 6);
      ctx.fillStyle = '#3a2f22'; ctx.fillRect(30, 30, 4, 8);
      break;
    case 'trimmer':
      ctx.strokeStyle = '#c8a24a'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(16, 48); ctx.lineTo(40, 20); ctx.moveTo(48, 48); ctx.lineTo(24, 20); ctx.stroke();
      ctx.beginPath(); ctx.arc(18, 50, 5, 0, Math.PI * 2); ctx.arc(46, 50, 5, 0, Math.PI * 2); ctx.stroke();
      break;
    case 'rag':
      ctx.fillStyle = '#7a6a4a';
      ctx.beginPath(); ctx.moveTo(12, 40); ctx.quadraticCurveTo(24, 16, 40, 28);
      ctx.quadraticCurveTo(52, 38, 48, 50); ctx.quadraticCurveTo(28, 54, 12, 40); ctx.fill();
      ctx.fillStyle = '#4a3a22'; ctx.beginPath(); ctx.arc(32, 36, 6, 0, Math.PI * 2); ctx.fill();
      break;
    case 'crank':
      ctx.strokeStyle = '#c8a24a'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(32, 32, 12, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(32, 20); ctx.lineTo(32, 10); ctx.moveTo(44, 32); ctx.lineTo(54, 32); ctx.stroke();
      ctx.fillStyle = '#c8a24a'; ctx.fillRect(50, 28, 8, 8);
      break;
    case 'chart':
      ctx.fillStyle = '#e8dcc0'; ctx.fillRect(12, 12, 40, 40);
      ctx.strokeStyle = '#5a7a9a'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(12, 40); ctx.quadraticCurveTo(28, 28, 52, 36); ctx.stroke();
      ctx.fillStyle = '#b03a2a'; ctx.beginPath(); ctx.arc(34, 26, 3, 0, Math.PI * 2); ctx.fill();
      break;
    case 'pipe':
      ctx.strokeStyle = '#5a3a1a'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(16, 34); ctx.lineTo(40, 34); ctx.stroke();
      ctx.fillStyle = '#5a3a1a'; ctx.fillRect(40, 26, 12, 12);
      ctx.fillStyle = '#8a6a42'; ctx.fillRect(42, 20, 8, 6);
      break;
    case 'ticket':
      ctx.fillStyle = '#e8dcc0'; ctx.fillRect(12, 20, 40, 24);
      ctx.fillStyle = '#b03a2a'; ctx.fillRect(12, 20, 40, 8);
      ctx.fillStyle = '#3a2f22'; ctx.fillRect(18, 34, 20, 3); ctx.fillRect(18, 40, 14, 3);
      break;
    case 'charm':
      ctx.strokeStyle = '#c8a24a'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(32, 32, 10, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#e8c9a0';
      ctx.beginPath(); ctx.ellipse(27, 32, 4, 8, -0.4, 0, Math.PI * 2); ctx.ellipse(37, 32, 4, 8, 0.4, 0, Math.PI * 2); ctx.fill();
      break;
    case 'cloth':
      ctx.fillStyle = '#cfe8ef';
      ctx.beginPath(); ctx.moveTo(14, 20); ctx.lineTo(50, 20); ctx.lineTo(44, 48); ctx.lineTo(20, 48); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#8ab8c8'; ctx.beginPath(); ctx.moveTo(14, 34); ctx.lineTo(50, 34); ctx.stroke();
      break;
    default:
      ctx.fillStyle = '#888'; ctx.fillRect(16, 16, 32, 32);
  }
  ctx.restore();
}

export function drawInventory(ctx, state) {
  ctx.save();
  ctx.fillStyle = '#241a12';
  ctx.fillRect(STRIP.x, STRIP.y, STRIP.w, STRIP.h);
  ctx.fillStyle = '#3a2a18';
  ctx.fillRect(STRIP.x, STRIP.y, STRIP.w, 3);
  ctx.fillStyle = '#d9b36a';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('Satchel', STRIP.startX, STRIP.y + 72);
  for (let i = 0; i < 10; i++) {
    const r = slotRect(i);
    const id = state.inventory[i];
    ctx.fillStyle = '#171008';
    ctx.fillRect(r.x, r.y, r.w, r.h);
    ctx.strokeStyle = state.selected === id ? '#ffd98a' : '#5a4a30';
    ctx.lineWidth = state.selected === id ? 3 : 1.5;
    ctx.strokeRect(r.x, r.y, r.w, r.h);
    if (id) {
      drawItemIcon(ctx, id, r.x, r.y, r.w);
      if (state.hoverItem === id) {
        ctx.fillStyle = '#ffe9a8';
        ctx.font = '12px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText(ITEMS[id].name, r.x + r.w / 2, r.y - 4);
      }
    }
  }
  // The objective line, right of the satchel.
  ctx.fillStyle = '#c9b48a';
  ctx.font = 'italic 14px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('Task: ' + state.objective, 760, STRIP.y + 40);
  ctx.restore();
}
