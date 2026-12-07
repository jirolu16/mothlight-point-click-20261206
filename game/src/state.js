// MOTHLIGHT — central game state. One plain object, one place where the
// truth about the night lives, so every module reads the same flags.
export const SCENES = ['jetty', 'cottage', 'lampRoom'];

export function freshState() {
  return {
    started: false,
    scene: 'jetty',
    time: 0, // seconds since the game began, drives every idle animation
    player: { x: 300, y: 470, tx: 300, facing: 1, walking: false, bob: 0 },
    // Story flags — the chain the player walks, one beat at a time.
    flags: {
      metBram: false,
      logbookFound: false,
      logbookReturned: false,
      hasKey: false,
      cottageOpen: false,
      oilCanTaken: false,
      oilCanFilled: false,
      matchesTaken: false,
      lanternTaken: false,
      lanternLit: false,
      jarTaken: false,
      trimmerTaken: false,
      ragTaken: false,
      crankTaken: false,
      chartTaken: false,
      pipeTaken: false,
      ticketTaken: false,
      charmTaken: false,
      clothTaken: false,
      reservoirFilled: false,
      gearsOiled: false,
      mothsLured: false,
      crankFitted: false,
      lensTurned: false,
      wickLit: false,
      lampLit: false,
      logbookPlaced: false,
      ferrySignalled: false,
      mothsFreed: false,
      journalRead: false,
    },
    inventory: [], // item ids, in pickup order
    selected: null, // id of the inventory item armed for use, or null
    dialogue: null, // { speaker, lines, index } while someone is talking
    narration: 'Emberwick harbour, dusk. The great lamp is dark, and the night ferry is coming.',
    objective: 'Find why the lamp is dark. Talk to the old sailor on the jetty.',
    hover: null, // hotspot id under the cursor, or null
    hoverItem: null, // inventory slot under the cursor, or null
    ending: null, // 'guided' | 'dark' once the ferry is signalled
    endingShown: false,
    moths: [], // fluttering moths, spawned per scene
    ferry: { x: -260, shown: false, speed: 26 },
    muted: false,
    solved: 0, // story beats completed, shown on the ending screen
    log: [], // recent narration lines, newest last
  };
}

// Every item the game can ever hold, with its short name and a one-line
// description the player sees when they pick it up or examine it.
export const ITEMS = {
  logbook: { name: 'Logbook', blurb: 'Bram\u2019s logbook, salt-warped. The last page says: the lens sticks when the gears run dry.' },
  key: { name: 'Cottage key', blurb: 'A brass key, warm from Bram\u2019s pocket. It opens the lamp-keeper\u2019s cottage.' },
  oilcan: { name: 'Oil can', blurb: 'An empty brass oil can. It needs filling from the barrel in the cottage.' },
  oilcanFull: { name: 'Oil can (full)', blurb: 'Brass oil can, full of lamp oil. Heavy, and it smells of the sea.' },
  matches: { name: 'Matches', blurb: 'A box of long matches, dry as bone. Enough for one careful flame.' },
  lantern: { name: 'Lantern', blurb: 'A small hand lantern, unlit. Moths love a light like this.' },
  lanternLit: { name: 'Lit lantern', blurb: 'A lit hand lantern. Its warm glow pulls every moth in the room toward it.' },
  mothjar: { name: 'Moth jar', blurb: 'A glass jar with air holes. Big enough for one very determined moth.' },
  trimmer: { name: 'Wick trimmer', blurb: 'Small brass shears for trimming a lamp wick. The wick is ragged and long.' },
  rag: { name: 'Oily rag', blurb: 'A rag soaked in lamp oil. Good for gears, if you can reach them.' },
  crank: { name: 'Crank handle', blurb: 'A crank handle that fits the lens housing. Somebody left it in the rowboat.' },
  chart: { name: 'Sea chart', blurb: 'A chart of Emberwick harbour, marked with the ferry\u2019s safe channel.' },
  pipe: { name: 'Bram\u2019s pipe', blurb: 'Bram\u2019s old pipe, still smelling of his tobacco. He will want this back.' },
  ticket: { name: 'Ferry ticket', blurb: 'A stamped ferry ticket, found in the coat pocket. One passenger, tonight.' },
  charm: { name: 'Mothwing charm', blurb: 'A tiny charm of pressed mothwing in brass. The keeper wore it for luck.' },
  cloth: { name: 'Lens cloth', blurb: 'A soft cloth for polishing the great lens. The glass is smeared with moth dust.' },
};

export function addItem(state, id) {
  if (!state.inventory.includes(id)) state.inventory.push(id);
  return state.inventory.includes(id);
}

export function removeItem(state, id) {
  const i = state.inventory.indexOf(id);
  if (i >= 0) state.inventory.splice(i, 1);
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function setFlag(state, key, value = true) {
  state.flags[key] = value;
}

export function say(state, text) {
  state.narration = text;
  state.log.push(text);
  if (state.log.length > 40) state.log.shift();
}

export function setObjective(state, text) {
  state.objective = text;
}

// The fourteen-plus items, counted honestly for the title.
export const ITEM_COUNT = Object.keys(ITEMS).length;
