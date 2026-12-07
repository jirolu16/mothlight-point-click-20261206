// MOTHLIGHT — all the painting. Every backdrop is drawn in code: dusk sky,
// harbour water, cottage wood, brass and glass. No image files anywhere.
import { hasItem } from './state.js';

export const W = 1280;
export const H = 720;
export const FLOOR_Y = { jetty: 470, cottage: 480, lampRoom: 500 };
export const SCENE_TOP = 64; // below the title bar
export const SCENE_BOTTOM = 556; // above the inventory strip

function sky(ctx, stops, top, bottom) {
  const g = ctx.createLinearGradient(0, top, 0, bottom);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, top, W, bottom - top);
}

function stars(ctx, t, count, top, bottom, seed) {
  ctx.save();
  for (let i = 0; i < count; i++) {
    const x = ((i * 137.5 + seed) % W);
    const y = top + ((i * 71.3 + seed * 3) % (bottom - top));
    const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.7 + i));
    ctx.globalAlpha = tw * 0.9;
    ctx.fillStyle = '#fff6d8';
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.restore();
}

function moon(ctx, x, y, r) {
  const g = ctx.createRadialGradient(x, y, r * 0.2, x, y, r * 2.2);
  g.addColorStop(0, 'rgba(255, 244, 200, 0.55)');
  g.addColorStop(1, 'rgba(255, 244, 200, 0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r * 2.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffedb8';
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(214, 178, 120, 0.7)';
  ctx.beginPath(); ctx.arc(x - r * 0.3, y - r * 0.2, r * 0.18, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + r * 0.25, y + r * 0.3, r * 0.12, 0, Math.PI * 2); ctx.fill();
}

function sea(ctx, t, top, bottom) {
  const g = ctx.createLinearGradient(0, top, 0, bottom);
  g.addColorStop(0, '#2c3a5e');
  g.addColorStop(0.5, '#1d2a47');
  g.addColorStop(1, '#141d33');
  ctx.fillStyle = g;
  ctx.fillRect(0, top, W, bottom - top);
  ctx.strokeStyle = 'rgba(255, 190, 120, 0.25)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) {
    const y = top + 14 + i * ((bottom - top) / 9);
    ctx.beginPath();
    for (let x = 0; x <= W; x += 32) {
      const yy = y + Math.sin(t * 0.8 + x * 0.02 + i * 1.7) * 3;
      if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  // The ferry, when it comes in, is a dark hull with lit windows.
  return null;
}

function drawFerry(ctx, state) {
  const f = state.ferry;
  if (!f.shown) return;
  const x = f.x, y = 372;
  ctx.save();
  ctx.fillStyle = '#101623';
  ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + 240, y); ctx.lineTo(x + 218, y + 34);
  ctx.lineTo(x + 22, y + 34); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1c2942';
  ctx.fillRect(x + 34, y - 34, 172, 34);
  ctx.fillStyle = '#ffd98a';
  for (let i = 0; i < 5; i++) ctx.fillRect(x + 48 + i * 32, y - 26, 18, 14);
  ctx.fillStyle = '#ffedb8';
  ctx.beginPath(); ctx.arc(x + 120, y - 52, 5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function planks(ctx, y, h) {
  ctx.fillStyle = '#5d4126';
  ctx.fillRect(0, y, W, h);
  ctx.strokeStyle = 'rgba(0,0,0,0.45)';
  ctx.lineWidth = 2;
  for (let x = 0; x < W; x += 86) {
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + h); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(0, y + h * 0.5); ctx.lineTo(W, y + h * 0.5); ctx.stroke();
  ctx.fillStyle = 'rgba(255, 220, 150, 0.10)';
  ctx.fillRect(0, y, W, 5);
}

function lampGlow(ctx, x, y, r, color, alpha) {
  const g = ctx.createRadialGradient(x, y, 4, x, y, r);
  g.addColorStop(0, color.replace('A', String(alpha)));
  g.addColorStop(1, color.replace('A', '0'));
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}

function drawJetty(ctx, state, t) {
  sky(ctx, [[0, '#2b2350'], [0.45, '#7a4a6e'], [0.75, '#d97b4f'], [1, '#f2a65e']], SCENE_TOP, 330);
  stars(ctx, t, 60, SCENE_TOP, 200, 7);
  moon(ctx, 1080, 150, 34);
  // Distant headland and the dark lighthouse silhouette.
  ctx.fillStyle = '#241d3d';
  ctx.beginPath(); ctx.moveTo(0, 330); ctx.lineTo(0, 250); ctx.lineTo(180, 285);
  ctx.lineTo(420, 300); ctx.lineTo(640, 330); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1a1430';
  ctx.fillRect(880, 150, 46, 180);
  ctx.beginPath(); ctx.moveTo(872, 150); ctx.lineTo(934, 150); ctx.lineTo(918, 118); ctx.lineTo(888, 118); ctx.closePath(); ctx.fill();
  ctx.fillStyle = state.flags.lampLit ? '#ffe9a8' : '#3a2f55';
  ctx.fillRect(892, 126, 22, 18);
  sea(ctx, t, 330, 470);
  drawFerry(ctx, state);
  planks(ctx, 470, 86);
  // Jetty posts and rope.
  ctx.fillStyle = '#4a3018';
  for (const x of [60, 1220]) ctx.fillRect(x, 420, 18, 56);
  ctx.strokeStyle = '#8a6a42'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(69, 428); ctx.quadraticCurveTo(640, 470, 1229, 428); ctx.stroke();
  // Crates, fishing net, rowboat, lamp post.
  ctx.fillStyle = '#6e4a22';
  ctx.fillRect(96, 420, 62, 50); ctx.fillRect(158, 436, 48, 34);
  ctx.strokeStyle = '#3d2712'; ctx.lineWidth = 2;
  ctx.strokeRect(96, 420, 62, 50); ctx.strokeRect(158, 436, 48, 34);
  ctx.strokeStyle = '#c9b48a'; ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < 5; i++) { ctx.moveTo(250 + i * 16, 470); ctx.lineTo(258 + i * 16, 428); }
  ctx.stroke();
  ctx.fillStyle = 'rgba(201, 180, 138, 0.5)';
  ctx.beginPath(); ctx.ellipse(300, 452, 62, 18, 0, 0, Math.PI * 2); ctx.fill();
  // Rowboat bobbing at the jetty edge.
  const bob = Math.sin(t * 0.9) * 3;
  ctx.fillStyle = '#7a3b22';
  ctx.beginPath(); ctx.moveTo(980, 452 + bob); ctx.lineTo(1140, 452 + bob);
  ctx.lineTo(1112, 478 + bob); ctx.lineTo(1008, 478 + bob); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#5a2b18';
  ctx.fillRect(1024, 448 + bob, 72, 8);
  // Lamp post with the hanging lantern hook.
  ctx.fillStyle = '#2c2c34';
  ctx.fillRect(700, 330, 10, 140);
  ctx.beginPath(); ctx.moveTo(700, 330); ctx.quadraticCurveTo(730, 318, 748, 336); ctx.stroke();
  ctx.strokeStyle = '#2c2c34'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(700, 330); ctx.quadraticCurveTo(730, 318, 748, 336); ctx.stroke();
  lampGlow(ctx, 748, 352, 70, 'rgba(255, 200, 110, A)', 0.35);
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(740, 340, 16, 22);
  // Ferry bell on its post, and the cottage at the jetty's end.
  ctx.fillStyle = '#4a3018';
  ctx.fillRect(1146, 360, 8, 110);
  ctx.fillStyle = '#c8a24a';
  ctx.beginPath(); ctx.moveTo(1150, 352); ctx.lineTo(1136, 384); ctx.lineTo(1164, 384); ctx.closePath(); ctx.fill();
  ctx.fillRect(1142, 384, 16, 4);
  ctx.fillStyle = '#8a6a48';
  ctx.fillRect(1196, 340, 84, 130);
  ctx.fillStyle = '#5d3a22';
  ctx.beginPath(); ctx.moveTo(1188, 342); ctx.lineTo(1238, 300); ctx.lineTo(1288, 342); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3a2a18';
  ctx.fillRect(1226, 400, 26, 70);
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(1206, 360, 18, 18);
  ctx.fillStyle = '#2b2350';
  ctx.fillRect(1208, 362, 14, 14);
  // Gulls.
  ctx.strokeStyle = 'rgba(20, 16, 36, 0.85)'; ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    const gx = 300 + i * 130 + Math.sin(t * 0.4 + i) * 20;
    const gy = 130 + i * 26 + Math.cos(t * 0.6 + i) * 6;
    const flap = Math.sin(t * 3 + i * 2) * 4;
    ctx.beginPath();
    ctx.moveTo(gx - 10, gy + flap); ctx.quadraticCurveTo(gx, gy - 6, gx, gy);
    ctx.quadraticCurveTo(gx, gy - 6, gx + 10, gy + flap); ctx.stroke();
  }
  drawMoths(ctx, state, t, 748, 352);
}

function drawCottage(ctx, state, t) {
  // Warm interior: plaster walls, wooden beams, a glowing stove.
  ctx.fillStyle = '#8a6a48';
  ctx.fillRect(0, SCENE_TOP, W, SCENE_BOTTOM - SCENE_TOP);
  ctx.fillStyle = '#7a5a3a';
  for (let x = 0; x < W; x += 160) ctx.fillRect(x, SCENE_TOP, 14, SCENE_BOTTOM - SCENE_TOP);
  ctx.fillStyle = '#6b4e30';
  ctx.fillRect(0, SCENE_TOP, W, 18);
  // Window with the dusk outside, clipped to its frame.
  ctx.save();
  ctx.beginPath(); ctx.rect(120, 130, 210, 170); ctx.clip();
  sky(ctx, [[0, '#7a4a6e'], [1, '#f2a65e']], 130, 300);
  moon(ctx, 280, 175, 16);
  ctx.restore();
  ctx.fillStyle = '#2b2350';
  ctx.fillRect(120, 130, 210, 10); ctx.fillRect(120, 290, 210, 10);
  ctx.fillRect(120, 130, 10, 170); ctx.fillRect(320, 130, 10, 170);
  ctx.fillRect(220, 130, 8, 170); ctx.fillRect(120, 210, 210, 8);
  // Stove, glowing.
  ctx.fillStyle = '#33302e';
  ctx.fillRect(880, 330, 150, 140);
  ctx.fillStyle = '#1d1b1a';
  ctx.fillRect(900, 360, 110, 60);
  const flick = 0.7 + 0.3 * Math.sin(t * 7) * Math.sin(t * 3.1);
  lampGlow(ctx, 955, 390, 90 * flick, 'rgba(255, 140, 50, A)', 0.5);
  ctx.fillStyle = '#ff9a3c';
  ctx.beginPath();
  ctx.moveTo(920, 415); ctx.quadraticCurveTo(935, 370, 955, 372);
  ctx.quadraticCurveTo(975, 370, 990, 415); ctx.closePath(); ctx.fill();
  // Shelf with the oil can, mantel with matches, barrel, journal, coat hook.
  ctx.fillStyle = '#5d4126';
  ctx.fillRect(480, 210, 220, 14);
  ctx.fillRect(480, 330, 220, 14);
  if (!state.flags.oilCanTaken) {
    ctx.fillStyle = '#c8a24a';
    ctx.fillRect(540, 168, 34, 42);
    ctx.fillRect(534, 160, 46, 10);
    ctx.fillStyle = '#8a6a20';
    ctx.fillRect(566, 176, 18, 6);
  }
  if (!state.flags.matchesTaken) {
    ctx.fillStyle = '#b03a2a';
    ctx.fillRect(640, 186, 26, 24);
    ctx.fillStyle = '#f2e2c0';
    ctx.fillRect(644, 192, 18, 4);
  }
  // Oil barrel.
  ctx.fillStyle = '#6e4a22';
  ctx.beginPath(); ctx.ellipse(420, 470, 52, 16, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(368, 380, 104, 90);
  ctx.beginPath(); ctx.ellipse(420, 380, 52, 16, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#3d2712'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(420, 380, 52, 16, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(368, 400); ctx.lineTo(368, 470); ctx.moveTo(472, 400); ctx.lineTo(472, 470); ctx.stroke();
  // Table with the journal.
  ctx.fillStyle = '#4a3018';
  ctx.fillRect(1080, 400, 130, 12);
  ctx.fillRect(1096, 412, 10, 58); ctx.fillRect(1184, 412, 10, 58);
  ctx.fillStyle = '#e8dcc0';
  ctx.save(); ctx.translate(1145, 398); ctx.rotate(-0.08);
  ctx.fillRect(-34, -12, 68, 24); ctx.restore();
  ctx.strokeStyle = '#5a4a30'; ctx.lineWidth = 1;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(1118, 392 + i * 6); ctx.lineTo(1170, 390 + i * 6); ctx.stroke(); }
  // Coat hook with Bram's coat.
  ctx.fillStyle = '#2c2c34';
  ctx.fillRect(60, 200, 8, 8);
  ctx.fillStyle = '#33415e';
  ctx.beginPath(); ctx.moveTo(64, 208); ctx.lineTo(40, 260); ctx.lineTo(48, 330);
  ctx.lineTo(64, 420); ctx.lineTo(80, 330); ctx.lineTo(88, 260); ctx.closePath(); ctx.fill();
  // Rug and floorboards.
  ctx.fillStyle = '#5d4126';
  ctx.fillRect(0, 470, W, 86);
  ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 2;
  for (let x = 0; x < W; x += 110) { ctx.beginPath(); ctx.moveTo(x, 470); ctx.lineTo(x, 556); ctx.stroke(); }
  ctx.fillStyle = '#7a2e2e';
  ctx.beginPath(); ctx.ellipse(640, 520, 180, 26, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#d9b36a'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(640, 520, 150, 18, 0, 0, Math.PI * 2); ctx.stroke();
  // The hanging hand lantern on the wall by the door.
  if (!state.flags.lanternTaken) {
    lampGlow(ctx, 1010, 260, 60, 'rgba(255, 200, 110, A)', 0.25);
    ctx.fillStyle = '#2c2c34';
    ctx.fillRect(1006, 228, 8, 14);
    ctx.fillStyle = '#c8a24a';
    ctx.fillRect(998, 242, 24, 30);
    ctx.fillStyle = state.flags.lanternLit ? '#ffe9a8' : '#6a5a3a';
    ctx.fillRect(1002, 248, 16, 18);
  }
  // Door to the lamp room (stairs) and door back to the jetty.
  ctx.fillStyle = '#4a3018';
  ctx.fillRect(1150, 180, 90, 290);
  ctx.fillStyle = '#6e4a22';
  ctx.fillRect(1158, 188, 74, 274);
  ctx.fillStyle = '#c8a24a';
  ctx.beginPath(); ctx.arc(1166, 330, 5, 0, Math.PI * 2); ctx.fill();
  drawMoths(ctx, state, t, 955, 390);
}

function drawLampRoom(ctx, state, t) {
  // Brass, glass and night: the lamp room at the top of the tower.
  ctx.fillStyle = '#241a2e';
  ctx.fillRect(0, SCENE_TOP, W, SCENE_BOTTOM - SCENE_TOP);
  // Wall panels and brass pipes, so the room does not read as empty dark.
  ctx.fillStyle = '#2e2338';
  for (let x = 320; x < W; x += 200) ctx.fillRect(x, SCENE_TOP, 26, SCENE_BOTTOM - SCENE_TOP);
  ctx.fillStyle = '#c8a24a';
  ctx.fillRect(300, SCENE_TOP, 6, SCENE_BOTTOM - SCENE_TOP);
  ctx.fillRect(974, SCENE_TOP, 6, SCENE_BOTTOM - SCENE_TOP);
  ctx.strokeStyle = 'rgba(200, 162, 74, 0.5)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(310, SCENE_TOP); ctx.lineTo(310, 470); ctx.moveTo(980, SCENE_TOP); ctx.lineTo(980, 470); ctx.stroke();
  // Round windows with the night sea beyond, clipped to their circles.
  for (const wx of [180, 1100]) {
    ctx.fillStyle = '#120e1c';
    ctx.beginPath(); ctx.arc(wx, 220, 92, 0, Math.PI * 2); ctx.fill();
    ctx.save();
    ctx.beginPath(); ctx.arc(wx, 220, 92, 0, Math.PI * 2); ctx.clip();
    sky(ctx, [[0, '#2b2350'], [1, '#d97b4f']], 128, 312);
    ctx.fillStyle = '#1d2a47'; ctx.fillRect(wx - 92, 260, 184, 52);
    moon(ctx, wx + 30, 170, 18);
    ctx.restore();
    ctx.strokeStyle = '#c8a24a'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(wx, 220, 92, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(wx - 92, 220); ctx.lineTo(wx + 92, 220);
    ctx.moveTo(wx, 128); ctx.lineTo(wx, 312); ctx.stroke();
  }
  // The great lens in its brass housing, centre stage.
  const lit = state.flags.lampLit;
  ctx.fillStyle = '#3a2f1a';
  ctx.fillRect(560, 420, 160, 50);
  ctx.fillStyle = '#c8a24a';
  ctx.fillRect(548, 400, 184, 22);
  ctx.fillRect(548, 180, 184, 22);
  ctx.fillRect(548, 202, 16, 198);
  ctx.fillRect(716, 202, 16, 198);
  // Lens glass: stacked prisms.
  const lensGlow = lit ? 1 : 0.25;
  for (let i = 0; i < 6; i++) {
    const y = 210 + i * 32;
    ctx.fillStyle = `rgba(255, 233, 168, ${0.25 + lensGlow * 0.35})`;
    ctx.beginPath();
    ctx.moveTo(572, y); ctx.lineTo(708, y); ctx.lineTo(700, y + 24); ctx.lineTo(580, y + 24);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(200, 162, 74, 0.8)'; ctx.lineWidth = 1.5;
    ctx.stroke();
  }
  if (lit) {
    lampGlow(ctx, 640, 300, 260, 'rgba(255, 220, 130, A)', 0.55);
    // Beams out of both windows.
    ctx.fillStyle = 'rgba(255, 230, 150, 0.28)';
    ctx.beginPath(); ctx.moveTo(560, 260); ctx.lineTo(180, 190); ctx.lineTo(180, 250); ctx.lineTo(560, 340); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(720, 260); ctx.lineTo(1100, 190); ctx.lineTo(1100, 250); ctx.lineTo(720, 340); ctx.closePath(); ctx.fill();
  }
  // Gears below the housing.
  ctx.fillStyle = '#8a7a4a';
  for (const [gx, gy, r] of [[600, 500, 26], [676, 508, 18]]) {
    ctx.beginPath(); ctx.arc(gx, gy, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5a4a22';
    ctx.beginPath(); ctx.arc(gx, gy, r * 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#8a7a4a';
    const rot = state.flags.lensTurned ? t * 0.8 : 0;
    for (let k = 0; k < 6; k++) {
      const a = rot + (k * Math.PI) / 3;
      ctx.fillRect(gx + Math.cos(a) * (r - 4) - 4, gy + Math.sin(a) * (r - 4) - 4, 8, 8);
    }
  }
  // Oil reservoir, wick, crank socket, logbook stand, lens cloth cabinet.
  ctx.fillStyle = '#6e4a22';
  ctx.fillRect(330, 420, 90, 50);
  ctx.fillStyle = state.flags.reservoirFilled ? '#2a1e10' : '#3d2712';
  ctx.fillRect(338, 428, 74, 34);
  ctx.fillStyle = '#c8a24a';
  ctx.fillRect(368, 400, 14, 22);
  // Wick on top of the housing.
  ctx.fillStyle = '#e8dcc0';
  ctx.fillRect(634, 168, 12, 16);
  if (state.flags.wickLit) {
    lampGlow(ctx, 640, 160, 46, 'rgba(255, 170, 60, A)', 0.8);
    ctx.fillStyle = '#ff9a3c';
    ctx.beginPath(); ctx.moveTo(640, 138); ctx.quadraticCurveTo(652, 152, 640, 166); ctx.quadraticCurveTo(628, 152, 640, 138); ctx.fill();
  }
  // Crank socket on the housing side.
  ctx.fillStyle = '#8a7a4a';
  ctx.beginPath(); ctx.arc(748, 320, 14, 0, Math.PI * 2); ctx.fill();
  if (state.flags.crankFitted) {
    ctx.strokeStyle = '#c8a24a'; ctx.lineWidth = 6;
    const a = state.flags.lensTurned ? t * 0.8 : 0.6;
    ctx.beginPath(); ctx.moveTo(748, 320);
    ctx.lineTo(748 + Math.cos(a) * 34, 320 + Math.sin(a) * 34); ctx.stroke();
    ctx.fillStyle = '#c8a24a';
    ctx.beginPath(); ctx.arc(748 + Math.cos(a) * 34, 320 + Math.sin(a) * 34, 7, 0, Math.PI * 2); ctx.fill();
  }
  // Logbook stand and cabinet.
  ctx.fillStyle = '#4a3018';
  ctx.fillRect(900, 430, 120, 12);
  ctx.fillRect(952, 442, 10, 40);
  if (state.flags.logbookPlaced) {
    ctx.fillStyle = '#e8dcc0';
    ctx.save(); ctx.translate(960, 424); ctx.rotate(-0.2); ctx.fillRect(-26, -10, 52, 20); ctx.restore();
  }
  ctx.fillStyle = '#5d4126';
  ctx.fillRect(60, 380, 110, 90);
  ctx.strokeStyle = '#3d2712'; ctx.lineWidth = 2;
  ctx.strokeRect(60, 380, 110, 90);
  ctx.fillStyle = '#c8a24a';
  ctx.beginPath(); ctx.arc(115, 425, 5, 0, Math.PI * 2); ctx.fill();
  // Floor, then a round rug under the lens for the player to stand on.
  ctx.fillStyle = '#2e2438';
  ctx.fillRect(0, 500, W, 56);
  ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 2;
  for (let x = 0; x < W; x += 120) { ctx.beginPath(); ctx.moveTo(x, 500); ctx.lineTo(x, 556); ctx.stroke(); }
  ctx.fillStyle = '#5a2e2e';
  ctx.beginPath(); ctx.ellipse(640, 528, 200, 20, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#d9b36a'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(640, 528, 170, 14, 0, 0, Math.PI * 2); ctx.stroke();
  drawMoths(ctx, state, t, 640, 300);
}

// Moths flutter around the brightest light in the room. When the lit
// lantern lures them, they gather on the player instead of the lens.
export function drawMoths(ctx, state, t, lx, ly) {
  const n = state.flags.mothsLured ? 6 : 14;
  const targetX = state.flags.mothsLured ? state.player.x : lx;
  const targetY = state.flags.mothsLured ? state.player.y - 60 : ly;
  ctx.save();
  for (let i = 0; i < n; i++) {
    const wob = Math.sin(t * 2.1 + i * 1.9) * 70 + Math.cos(t * 1.3 + i) * 34;
    const wobY = Math.cos(t * 1.7 + i * 2.3) * 44 + Math.sin(t * 2.7 + i) * 18;
    const x = targetX + wob * (0.5 + (i % 3) * 0.35);
    const y = targetY + wobY * (0.6 + (i % 2) * 0.35);
    const flap = Math.sin(t * 14 + i * 3) * 0.7;
    ctx.fillStyle = 'rgba(232, 220, 192, 0.9)';
    ctx.beginPath();
    ctx.ellipse(x - 4, y + flap * 2, 5, 3, -0.5 - flap * 0.3, 0, Math.PI * 2);
    ctx.ellipse(x + 4, y - flap * 2, 5, 3, 0.5 + flap * 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3a2f22';
    ctx.fillRect(x - 1.5, y - 4, 3, 8);
  }
  ctx.restore();
}

// Wren, the moth-keeper's apprentice: a small hooded figure who reads by
// silhouette, with a satchel, a walking bob and a lantern glow when lit.
export function drawPlayer(ctx, state, t) {
  const p = state.player;
  const bob = p.walking ? Math.abs(Math.sin(t * 9)) * 4 : Math.sin(t * 1.6) * 1.5;
  const x = p.x, y = p.y - bob;
  ctx.save();
  // Lantern glow in hand when the lantern is lit.
  if (hasItem(state, 'lanternLit')) lampGlow(ctx, x + 22 * p.facing, y - 26, 70, 'rgba(255, 200, 110, A)', 0.45);
  // Cloak.
  ctx.fillStyle = '#4a5d3a';
  ctx.beginPath();
  ctx.moveTo(x - 13, y - 52); ctx.quadraticCurveTo(x, y - 66, x + 13, y - 52);
  ctx.lineTo(x + 16, y); ctx.lineTo(x - 16, y); ctx.closePath(); ctx.fill();
  // Hood and face.
  ctx.fillStyle = '#3a4a2e';
  ctx.beginPath(); ctx.arc(x, y - 56, 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8c9a0';
  ctx.beginPath(); ctx.arc(x + 4 * p.facing, y - 55, 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2b2350';
  ctx.fillRect(x + 2 * p.facing, y - 57, 3, 3);
  // Satchel strap and pouch.
  ctx.strokeStyle = '#2c2416'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x - 10, y - 48); ctx.lineTo(x + 10, y - 24); ctx.stroke();
  ctx.fillStyle = '#7a5a3a';
  ctx.fillRect(x + 6, y - 30, 12, 10);
  // Legs, stepping when walking.
  ctx.strokeStyle = '#2e2416'; ctx.lineWidth = 4;
  const step = p.walking ? Math.sin(t * 9) * 7 : 0;
  ctx.beginPath(); ctx.moveTo(x - 4, y - 2); ctx.lineTo(x - 6 + step, y + 8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 4, y - 2); ctx.lineTo(x + 6 - step, y + 8); ctx.stroke();
  // Hand lantern.
  if (hasItem(state, 'lantern') || hasItem(state, 'lanternLit')) {
    ctx.fillStyle = '#c8a24a';
    ctx.fillRect(x + 16 * p.facing - 4, y - 34, 10, 14);
    ctx.fillStyle = hasItem(state, 'lanternLit') ? '#ffe9a8' : '#6a5a3a';
    ctx.fillRect(x + 16 * p.facing - 2, y - 31, 6, 8);
  }
  ctx.restore();
}

// Old Sailor Bram, standing by his crates on the jetty.
export function drawBram(ctx, state, t) {
  const x = 560, y = 470;
  const sway = Math.sin(t * 0.9) * 2;
  ctx.save();
  ctx.fillStyle = '#1d2a47';
  ctx.beginPath();
  ctx.moveTo(x - 20, y - 84); ctx.quadraticCurveTo(x, y - 100, x + 20, y - 84);
  ctx.lineTo(x + 24, y); ctx.lineTo(x - 24, y); ctx.closePath(); ctx.fill();
  // Beard and face.
  ctx.fillStyle = '#e8c9a0';
  ctx.beginPath(); ctx.arc(x, y - 92, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d8d8d8';
  ctx.beginPath(); ctx.moveTo(x - 11, y - 88); ctx.quadraticCurveTo(x, y - 66, x + 11, y - 88);
  ctx.quadraticCurveTo(x, y - 78, x - 11, y - 88); ctx.fill();
  // Cap and pipe.
  ctx.fillStyle = '#33415e';
  ctx.beginPath(); ctx.arc(x, y - 100, 12, Math.PI, 0); ctx.fill();
  ctx.fillRect(x - 14, y - 102, 28, 4);
  ctx.strokeStyle = '#5a3a1a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x + 10, y - 84); ctx.lineTo(x + 22 + sway, y - 88); ctx.stroke();
  // Arm resting on his knee, cane in hand.
  ctx.strokeStyle = '#1d2a47'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(x - 14, y - 70); ctx.lineTo(x - 30, y - 34); ctx.stroke();
  ctx.strokeStyle = '#8a6a42'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x - 30, y - 34); ctx.lineTo(x - 30, y + 4); ctx.stroke();
  ctx.restore();
}

export function drawScene(ctx, state, t) {
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#14101e';
  ctx.fillRect(0, 0, W, H);
  if (state.scene === 'jetty') drawJetty(ctx, state, t);
  else if (state.scene === 'cottage') drawCottage(ctx, state, t);
  else drawLampRoom(ctx, state, t);
  if (state.scene === 'jetty') drawBram(ctx, state, t);
  drawPlayer(ctx, state, t);
}
