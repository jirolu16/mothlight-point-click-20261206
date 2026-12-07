// MOTHLIGHT — bootstrap: build the state, paint the scenes, run the clock.
// The ?shot= parameter stages a real play state for screenshots: each shot
// is the game itself, driven to a moment, never a mock.
import { freshState, addItem, setFlag } from './state.js';
import { W, H } from './art.js';
import { render } from './render.js';
import { attachInput, exposeDebug } from './input.js';
import { goScene } from './puzzles.js';
import { playGull } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const state = freshState();
const refreshHotspots = attachInput(canvas, state);
exposeDebug(state, refreshHotspots);

let last = performance.now();
let gullTimer = 6;

function tick(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  state.time += dt;
  // Walk the player toward the clicked spot.
  const p = state.player;
  if (p.walking) {
    const dx = p.tx - p.x;
    const step = 200 * dt;
    if (Math.abs(dx) <= step) {
      p.x = p.tx;
      p.walking = false;
    } else {
      p.x += Math.sign(dx) * step;
      p.facing = Math.sign(dx);
    }
  }
  // The ferry sails in once it has been signalled.
  if (state.ferry.shown && state.ferry.x < 700) {
    state.ferry.x += state.ferry.speed * dt;
  }
  // A gull cries now and then over the harbour.
  gullTimer -= dt;
  if (gullTimer <= 0) {
    gullTimer = 9 + Math.random() * 8;
    if (state.scene === 'jetty' && state.started) playGull();
  }
  render(ctx, state, state.time);
  requestAnimationFrame(tick);
}

function applyShot(shot) {
  // Every shot starts the game, then drives it to a real moment.
  state.started = true;
  if (shot === 'cover') {
    // The jetty at dusk: Bram mid-sentence, satchel holding the logbook
    // and the lantern, Wren standing by the crates.
    goScene(state, 'jetty');
    state.player.x = 420; state.player.tx = 420;
    addItem(state, 'logbook');
    addItem(state, 'lantern');
    state.dialogue = {
      speaker: 'Bram',
      lines: [
        { who: 'Bram', text: 'Find my logbook in the nets, and I\u2019ll give you the cottage key. The oil\u2019s in there, and the moths only follow light.' },
      ],
      index: 0,
    };
    state.narration = 'Bram: "Find my logbook in the nets, and I\u2019ll give you the cottage key."';
    state.objective = 'Search the fishing nets for Bram\u2019s logbook.';
    setFlag(state, 'metBram');
  } else if (shot === 'dialogue') {
    // The cottage: Wren reads the keeper's journal by stove-light.
    goScene(state, 'cottage');
    state.player.x = 1000; state.player.tx = 1000;
    addItem(state, 'logbook');
    addItem(state, 'key');
    addItem(state, 'oilcan');
    setFlag(state, 'logbookReturned');
    setFlag(state, 'hasKey');
    setFlag(state, 'cottageOpen');
    setFlag(state, 'oilCanTaken');
    setFlag(state, 'journalRead');
    state.dialogue = {
      speaker: 'Wren',
      lines: [
        { who: 'Wren', text: '"Moths follow light. Oil the gears before you turn them. Trim the wick, then light it." The keeper knew his moths.' },
      ],
      index: 0,
    };
    state.narration = 'The keeper\u2019s journal: "Moths follow light. Give them a better light, and the lens is yours."';
    state.objective = 'Fill the oil can from the barrel, then light the hand lantern.';
  } else if (shot === 'puzzle') {
    // The lamp room: moths on the lens, Wren holding the lit lantern.
    goScene(state, 'lampRoom');
    state.player.x = 480; state.player.tx = 480;
    addItem(state, 'lanternLit');
    addItem(state, 'oilcanFull');
    addItem(state, 'crank');
    addItem(state, 'matches');
    setFlag(state, 'lanternLit');
    setFlag(state, 'oilCanFilled');
    setFlag(state, 'reservoirFilled');
    state.dialogue = {
      speaker: 'Wren',
      lines: [
        { who: 'Wren', text: 'The moths cling to the cold glass. But my lantern burns brighter, hold it high and they will follow.' },
      ],
      index: 0,
    };
    state.narration = 'The moths cling to the lens. Hold the lit lantern high, and they will follow your light instead.';
    state.objective = 'Lure the moths off the lens with the lit lantern.';
  } else if (shot === 'ending') {
    // The lamp burns, the ferry comes home, the lens throws its beam.
    goScene(state, 'lampRoom');
    state.player.x = 640; state.player.tx = 640;
    addItem(state, 'lanternLit');
    addItem(state, 'charm');
    setFlag(state, 'lanternLit');
    setFlag(state, 'lampLit');
    setFlag(state, 'wickLit');
    setFlag(state, 'lensTurned');
    setFlag(state, 'gearsOiled');
    setFlag(state, 'mothsLured');
    setFlag(state, 'reservoirFilled');
    state.ferry.shown = true;
    state.ferry.x = 700;
    state.solved = 11;
    state.dialogue = {
      speaker: 'Wren',
      lines: [
        { who: 'Wren', text: 'The great lamp burns again. Out on the water, the ferry turns toward the harbour, and Emberwick is safe tonight.' },
      ],
      index: 0,
    };
    state.narration = 'The great lamp of Emberwick blazes back to life, and the ferry follows its light home.';
    state.objective = 'The lamp is lit! Ring the ferry bell on the jetty.';
  }
  state._hotspots = undefined; // refreshed below
  refreshHotspots();
}

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) applyShot(shot);

window.__ready = true;
requestAnimationFrame(tick);
