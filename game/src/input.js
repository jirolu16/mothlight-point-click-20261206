// MOTHLIGHT — the mouse. One click does one thing, at once: Wren walks
// toward what you clicked, and the hotspot answers immediately. Hovering a
// hotspot shows its examine line; hovering an item shows its name.
import { hotspotAt, hotspotsFor } from './scenes.js';
import { useHotspot, useItemOn } from './puzzles.js';
import { afterBramTalk } from './dialogue.js';
import { ITEMS, say } from './state.js';
import { slotAt } from './inventory.js';
import { ensureAudio, playClick, playPickup, playStep, playSuccess, playTalk, playBell, playLampLit, setMuted } from './audio.js';
import { W } from './art.js';

function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (W / rect.width),
    y: (event.clientY - rect.top) * (720 / rect.height),
  };
}

export function attachInput(canvas, state) {
  // Keep the hotspot list for this scene on the state, so the renderer
  // can draw the markers without importing the scene data itself.
  const refreshHotspots = () => { state._hotspots = hotspotsFor(state.scene); };
  refreshHotspots();

  canvas.addEventListener('mousemove', (event) => {
    const { x, y } = canvasPoint(canvas, event);
    state.hover = y < 556 ? hotspotAt(state.scene, x, y) : null;
    const slot = slotAt(x, y);
    state.hoverItem = slot >= 0 ? state.inventory[slot] ?? null : null;
    if (state.hover) {
      canvas.style.cursor = state.hover.kind === 'look' ? 'help' : state.hover.kind === 'walk' ? 'crosshair' : 'pointer';
      // Hovering shows the examine line at once, no waiting.
      if (!state.dialogue && state.narration !== state.hover.look) say(state, state.hover.look);
    } else if (state.hoverItem) {
      canvas.style.cursor = 'pointer';
    } else {
      canvas.style.cursor = 'default';
    }
  });

  canvas.addEventListener('click', (event) => {
    ensureAudio(state);
    const { x, y } = canvasPoint(canvas, event);
    handleClick(state, x, y, refreshHotspots);
  });

  return refreshHotspots;
}

export function handleClick(state, x, y, refreshHotspots) {
  // The ending screen: any click starts a fresh night.
  if (state.endingShown) {
    location.reload();
    return;
  }
  // The title screen: any click begins the game.
  if (!state.started) {
    state.started = true;
    ensureAudio(state);
    playSuccess();
    say(state, 'Emberwick harbour, dusk. The great lamp is dark, and the night ferry is coming. Talk to the old sailor on the jetty.');
    return;
  }
  // Sound toggle, top right.
  if (y >= 14 && y <= 50 && x >= W - 120 && x <= W - 24) {
    setMuted(state, !state.muted);
    playClick();
    return;
  }
  // A conversation is open: advance it, and apply its ending effects.
  if (state.dialogue) {
    const d = state.dialogue;
    playTalk();
    if (d.index < d.lines.length - 1) {
      d.index += 1;
    } else {
      const wasBram = d.speaker === 'Bram';
      state.dialogue = null;
      if (wasBram) afterBramTalk(state);
    }
    return;
  }
  // Inventory strip: select or deselect an item.
  const slot = slotAt(x, y);
  if (slot >= 0) {
    const id = state.inventory[slot];
    if (id) {
      state.selected = state.selected === id ? null : id;
      playClick();
      say(state, state.selected ? `Holding the ${nameOf(state, id)}. Click something in the scene to use it on that.` : 'Put it away.');
    }
    return;
  }
  // The scene itself: a hotspot, or empty ground to walk to.
  const hotspot = hotspotAt(state.scene, x, y);
  if (hotspot) {
    walkToward(state, hotspot.x + hotspot.w / 2);
    if (state.selected) {
      const item = state.selected;
      state.selected = null;
      const before = state.solved;
      const ok = useItemOn(state, item, hotspot);
      if (ok) {
        if (state.solved > before) playSuccess();
        else playPickup();
        if (state.flags.lampLit && !state._litPlayed) { state._litPlayed = true; playLampLit(); }
        if (state.endingShown) playBell();
      }
    } else {
      const before = state.solved;
      const hadLamp = state.flags.lampLit;
      useHotspot(state, hotspot);
      if (state.solved > before) playSuccess();
      else if (hotspot.act === 'talk') playTalk();
      else playPickup();
      if (state.flags.lampLit && !hadLamp) playLampLit();
      if (state.endingShown) playBell();
      if (refreshHotspots && (hotspot.act === 'cottageDoor' || hotspot.act === 'towerDoor' || hotspot.act === 'jettyDoor' || hotspot.act === 'stairsDown')) refreshHotspots();
    }
    return;
  }
  // Empty ground: walk there.
  if (y >= 64 && y < 556) {
    walkToward(state, x);
    playStep();
  }
}

function walkToward(state, x) {
  state.player.tx = Math.max(40, Math.min(W - 40, x));
  state.player.facing = state.player.tx >= state.player.x ? 1 : -1;
  state.player.walking = true;
}

function nameOf(state, id) {
  return ITEMS[id] ? ITEMS[id].name : id;
}

// The debug handle the smoke test and the screenshot script use: real
// clicks through the same handlers a player uses, plus the live state.
export function exposeDebug(state, refreshHotspots) {
  window.__mothlight = {
    state,
    clickHotspot(id) {
      const h = state._hotspots.find((hh) => hh.id === id);
      if (!h) throw new Error('no hotspot ' + id);
      handleClick(state, h.x + h.w / 2, h.y + h.h / 2, refreshHotspots);
    },
    useItem(itemId, hotspotId) {
      const h = state._hotspots.find((hh) => hh.id === hotspotId);
      if (!h) throw new Error('no hotspot ' + hotspotId);
      state.selected = itemId;
      handleClick(state, h.x + h.w / 2, h.y + h.h / 2, refreshHotspots);
    },
    clickAt(x, y) { handleClick(state, x, y, refreshHotspots); },
    advanceDialogue() { handleClick(state, 640, 480, refreshHotspots); },
    start() { if (!state.started) handleClick(state, 640, 360, refreshHotspots); },
  };
}
