// MOTHLIGHT — the puzzle chain. Every beat has a story reason: nothing is
// combined at random, each step unlocks the next. Nine story beats, each
// counted in state.solved so the ending screen can say what Wren did.
// Beat order: logbook -> key -> oil can -> fill -> lantern lit -> reservoir
// -> gears -> moths -> crank+lens -> wick -> lamp -> bell -> ending.
import { addItem, hasItem, removeItem, say, setFlag, setObjective } from './state.js';
import { afterBramTalk, talkToBram } from './dialogue.js';

// Use an inventory item on a hotspot. Returns true when something happened.
export function useItemOn(state, itemId, hotspot) {
  const f = state.flags;
  const id = hotspot.id;

  // --- Beat: the cottage key opens the cottage door. ---
  if (itemId === 'key' && id === 'cottageDoor') {
    if (f.cottageOpen) { say(state, 'The cottage door stands open.'); return true; }
    setFlag(state, 'cottageOpen');
    say(state, 'The brass key turns with a soft click. The cottage door swings open, warm light spilling out.');
    setObjective(state, 'Inside: take the oil can from the shelf, matches from the mantel, the hand lantern by the door.');
    state.solved += 1;
    return true;
  }
  // --- Beat: fill the oil can at the barrel. ---
  if (itemId === 'oilcan' && id === 'barrel') {
    setFlag(state, 'oilCanFilled');
    removeItem(state, 'oilcan');
    addItem(state, 'oilcanFull');
    say(state, 'You hold the can under the tap. Lamp oil glugs in, dark and gold. The can is full.');
    setObjective(state, 'Take the matches and the hand lantern, then climb to the lamp room.');
    state.solved += 1;
    return true;
  }
  // --- Beat: light the hand lantern with matches. ---
  if (itemId === 'matches' && id === 'wallLantern') {
    if (hasItem(state, 'lanternLit')) { say(state, 'The lantern is already lit.'); return true; }
    if (!hasItem(state, 'lantern')) { say(state, 'There is no lantern in your hands to light.'); return true; }
    setFlag(state, 'lanternLit');
    removeItem(state, 'lantern');
    addItem(state, 'lanternLit');
    say(state, 'The match flares. The hand lantern catches, warm and steady. Moths will follow this light anywhere.');
    state.solved += 1;
    return true;
  }
  if (itemId === 'lantern' && id === 'stove') {
    setFlag(state, 'lanternLit');
    removeItem(state, 'lantern');
    addItem(state, 'lanternLit');
    say(state, 'You hold the lantern to the stove. The wick catches, and the little lamp burns bright.');
    state.solved += 1;
    return true;
  }
  // --- Beat: pour oil into the lamp-room reservoir. ---
  if (itemId === 'oilcanFull' && id === 'reservoir') {
    if (f.reservoirFilled) { say(state, 'The reservoir is already full.'); return true; }
    setFlag(state, 'reservoirFilled');
    removeItem(state, 'oilcanFull');
    addItem(state, 'oilcan');
    say(state, 'You pour the oil into the reservoir. It gurgles down to the wick, dark as treacle.');
    setObjective(state, 'Oil the gears, then lure the moths off the lens with your lit lantern.');
    state.solved += 1;
    return true;
  }
  // --- Beat: oil the gears with the rag, or with the full can. ---
  if ((itemId === 'rag' || itemId === 'oilcanFull') && id === 'gears') {
    if (f.gearsOiled) { say(state, 'The gears are already oiled and shining.'); return true; }
    setFlag(state, 'gearsOiled');
    say(state, itemId === 'rag'
      ? 'You work the oily rag into the gears. They loosen with a sigh, and turn freely for the first time in weeks.'
      : 'You dribble oil over the gears. They loosen with a sigh, and turn freely for the first time in weeks.');
    setObjective(state, 'Lure the moths off the lens with the lit lantern, then fit the crank handle.');
    state.solved += 1;
    return true;
  }
  // --- Beat: the lit lantern lures the moths off the lens. ---
  if (itemId === 'lanternLit' && (id === 'moths' || id === 'lens')) {
    if (f.mothsLured) { say(state, 'The moths have already left the lens, fluttering around your lantern.'); return true; }
    setFlag(state, 'mothsLured');
    say(state, 'You hold the lantern high. One by one the moths lift off the glass and spiral toward your light, like dust to a flame.');
    setObjective(state, 'The lens is clear. Fit the crank handle and turn the lens, then light the wick.');
    state.solved += 1;
    return true;
  }
  // --- Beat: fit the crank handle, then turn the lens. ---
  if (itemId === 'crank' && id === 'crankSocket') {
    if (f.crankFitted) { say(state, 'The crank handle is already fitted.'); return true; }
    setFlag(state, 'crankFitted');
    removeItem(state, 'crank');
    say(state, 'The crank handle slides into the socket with a satisfying clunk. The lens housing is ready to turn.');
    state.solved += 1;
    return true;
  }
  // --- Beat: trim the wick before lighting it. ---
  if (itemId === 'trimmer' && id === 'wick') {
    if (f.wickLit) { say(state, 'The wick is already lit.'); return true; }
    setFlag(state, 'wickTrimmed', true);
    say(state, 'Snip, snip. The wick is trimmed to a clean edge. Now it will burn bright and true.');
    return true;
  }
  // --- Beat: light the wick with matches. ---
  if (itemId === 'matches' && id === 'wick') {
    if (f.wickLit) { say(state, 'The wick is already burning.'); return true; }
    if (!f.reservoirFilled) { say(state, 'The wick is dry. The reservoir needs oil first, or the flame will die at once.'); return true; }
    if (!f.mothsLured) { say(state, 'The moths still cover the lens. Light would be wasted behind that dusty glass.'); return true; }
    setFlag(state, 'wickLit');
    setFlag(state, 'lampLit');
    say(state, 'The match touches the wick. Flame leaps up the glass, the lens catches it, and the great lamp of Emberwick blazes back to life!');
    setObjective(state, 'The lamp is lit! Ring the ferry bell on the jetty so the ferry can come home.');
    state.solved += 1;
    return true;
  }
  // --- Beat: polish the lens with the cloth (optional, clears the smear). ---
  if (itemId === 'cloth' && id === 'lens') {
    setFlag(state, 'lensPolished', true);
    say(state, 'You polish the lens in slow circles. The moth dust comes away, and the glass shines like still water.');
    return true;
  }
  // --- Beat: put the logbook where it belongs. ---
  if (itemId === 'logbook' && id === 'stand') {
    if (!f.logbookReturned) { say(state, 'This stand is for the keeper\u2019s logbook, but Bram is waiting for it first.'); return true; }
    setFlag(state, 'logbookPlaced');
    removeItem(state, 'logbook');
    say(state, 'You set the logbook on its brass stand, open to the page about the gears. The lamp room feels complete again.');
    return true;
  }
  // --- Beat: free the moth in the jar. ---
  if (itemId === 'mothjar' && id === 'lampWindow') {
    if (f.mothsFreed) { say(state, 'The jar is empty now. The moth is out there, somewhere over the sea.'); return true; }
    setFlag(state, 'mothsFreed');
    setFlag(state, 'charmTaken');
    removeItem(state, 'mothjar');
    addItem(state, 'charm');
    say(state, 'You open the jar at the window. The moth spirals out into the night, and something small and bright drops into your hand: a mothwing charm.');
    return true;
  }
  // --- Small kindness: give Bram his pipe back. ---
  if (itemId === 'pipe' && id === 'bram') {
    removeItem(state, 'pipe');
    say(state, 'You hand Bram his pipe. He lights it, puffs once, and grins. "You\u2019re a good sort, Wren. The keeper chose well."');
    return true;
  }

  say(state, `That doesn\u2019t work here.`);
  return false;
}

// Use a hotspot with empty hands. Returns true when something happened.
export function useHotspot(state, hotspot) {
  const f = state.flags;
  const id = hotspot.id;

  switch (hotspot.act) {
    case 'talk': {
      talkToBram(state);
      return true;
    }
    case 'net': {
      if (!f.metBram) { say(state, 'A tangled fishing net. Something rectangular is caught in it, but it feels like Bram\u2019s business, not yours. Talk to Bram first.'); return true; }
      if (f.logbookFound) { say(state, 'The net is empty now, just salt and old rope.'); return true; }
      setFlag(state, 'logbookFound');
      addItem(state, 'logbook');
      say(state, 'You dig through the net and pull out Bram\u2019s logbook, salt-warped but readable. He\u2019ll be glad to see this.');
      setObjective(state, 'Give the logbook back to Bram.');
      state.solved += 1;
      return true;
    }
    case 'rowboat': {
      if (f.crankTaken) { say(state, 'The rowboat rocks gently. Just rope and water now.'); return true; }
      setFlag(state, 'crankTaken');
      addItem(state, 'crank');
      say(state, 'Under the coil of rope: a crank handle, heavy brass. It must fit the lens housing up in the lamp room.');
      return true;
    }
    case 'crates': {
      if (f.jarTaken) { say(state, 'Crates of fishing gear, smelling of tar and salt.'); return true; }
      setFlag(state, 'jarTaken');
      addItem(state, 'mothjar');
      say(state, 'You take the glass moth jar from the crates. Air holes in the lid, just right for one very determined moth.');
      return true;
    }
    case 'cottageDoor': {
      if (!f.hasKey) { say(state, 'Locked. The lamp-keeper\u2019s cottage, and Bram has the only key.'); return true; }
      if (!f.cottageOpen) { say(state, 'The door is locked. The cottage key Bram gave you should open it.'); return true; }
      goScene(state, 'cottage');
      say(state, 'Inside, warm lamplight. Oil, matches, a lantern by the door, and the stairs up to the lamp room.');
      return true;
    }
    case 'towerDoor': {
      goScene(state, 'lampRoom');
      say(state, 'Up the steep stairs, into the lamp room. Brass, glass, and the smell of cold oil.');
      return true;
    }
    case 'jettyDoor': {
      goScene(state, 'jetty');
      say(state, 'Back out onto the jetty. The lighthouse stands dark against the dusk.');
      return true;
    }
    case 'stairsDown': {
      goScene(state, 'cottage');
      say(state, 'Down the stairs to the cottage. The stove still glows.');
      return true;
    }
    case 'shelf': {
      if (f.oilCanTaken && !f.ragTaken) {
        setFlag(state, 'ragTaken');
        addItem(state, 'rag');
        say(state, 'Behind the tins: an oily rag, soaked in lamp oil. The keeper used it on the lens gears.');
        return true;
      }
      if (f.oilCanTaken) { say(state, 'Tins and jars, and the smell of lamp oil. The can is already in your hands.'); return true; }
      setFlag(state, 'oilCanTaken');
      addItem(state, 'oilcan');
      say(state, 'You take the brass oil can from the shelf. It is empty, and lighter than it looks.');
      setObjective(state, 'Fill the oil can from the barrel, then take the matches and the hand lantern.');
      return true;
    }
    case 'mantel': {
      if (f.matchesTaken) { say(state, 'The mantel is bare now, apart from a little brass clock that stopped years ago.'); return true; }
      setFlag(state, 'matchesTaken');
      addItem(state, 'matches');
      say(state, 'You pocket the box of long matches. Dry as bone, and just enough for one careful flame.');
      return true;
    }
    case 'barrel': {
      if (f.oilCanFilled) { say(state, 'The barrel gurgles, half full of lamp oil. Your can is already full.'); return true; }
      say(state, 'A barrel of lamp oil with a brass tap. You need the empty oil can from the shelf to carry any of it.');
      return true;
    }
    case 'stove': {
      if (hasItem(state, 'lantern')) {
        setFlag(state, 'lanternLit');
        removeItem(state, 'lantern');
        addItem(state, 'lanternLit');
        say(state, 'You hold the lantern to the stove. The wick catches, and the little lamp burns bright.');
        state.solved += 1;
        return true;
      }
      say(state, 'The stove glows orange. It is always lit; the keeper said a cold cottage makes cold oil.');
      return true;
    }
    case 'journal': {
      if (f.journalRead) { say(state, 'The journal lies open: "Moths follow light. Give them a better light, and the lens is yours."'); return true; }
      setFlag(state, 'journalRead');
      if (!f.chartTaken) { setFlag(state, 'chartTaken'); addItem(state, 'chart'); }
      say(state, 'You read the keeper\u2019s journal: "Moths follow light. Oil the gears before you turn them. Trim the wick, then light it." A sea chart is tucked between the pages.');
      return true;
    }
    case 'coat': {
      if (f.pipeTaken && f.ticketTaken) { say(state, 'Bram\u2019s coat, empty now but for a few crumbs of tobacco.'); return true; }
      if (!f.pipeTaken) {
        setFlag(state, 'pipeTaken');
        addItem(state, 'pipe');
        say(state, 'You find Bram\u2019s pipe in the coat pocket. He\u2019ll want this back.');
        return true;
      }
      setFlag(state, 'ticketTaken');
      addItem(state, 'ticket');
      say(state, 'Deeper in the pocket: a stamped ferry ticket, one passenger, tonight. Bram must have meant it for you.');
      return true;
    }
    case 'wallLantern': {
      if (f.lanternTaken) { say(state, 'The hook by the door is empty. The lantern is in your hands now.'); return true; }
      setFlag(state, 'lanternTaken');
      addItem(state, 'lantern');
      say(state, 'You lift the hand lantern from its hook. Unlit, but the glass is clean and the wick is trimmed.');
      return true;
    }
    case 'lens': {
      if (f.mothsLured) { say(state, 'The lens is clear of moths now, and the glass shines. It only needs light.'); return true; }
      say(state, 'The great lens, smeared with moth dust, and a cloud of moths clings to the glass. They only follow light.');
      return true;
    }
    case 'moths': {
      if (f.mothsLured) { say(state, 'The moths flutter around your lantern now, happy as anything.'); return true; }
      if (hasItem(state, 'lanternLit')) {
        setFlag(state, 'mothsLured');
        say(state, 'You hold the lantern high. One by one the moths lift off the glass and spiral toward your light.');
        setObjective(state, 'The lens is clear. Fit the crank handle and turn the lens, then light the wick.');
        state.solved += 1;
        return true;
      }
      say(state, 'Dozens of moths cling to the cold glass. Shoving them won\u2019t work. They only follow light, a lit lantern would do it.');
      return true;
    }
    case 'gears': {
      if (f.gearsOiled) { say(state, 'The gears turn freely now, oiled and shining.'); return true; }
      say(state, 'The gears are bone dry and stiff. The logbook says they seize without oil, an oily rag or a full oil can would do it.');
      return true;
    }
    case 'crankSocket': {
      if (!f.crankFitted) { say(state, 'A square socket on the lens housing. Something with a handle belongs here.'); return true; }
      if (!f.gearsOiled) { say(state, 'You try the crank, but the dry gears grind and refuse. Oil them first.'); return true; }
      if (!f.lensTurned) {
        setFlag(state, 'lensTurned');
        say(state, 'You turn the crank. The gears catch, the housing groans, and the great lens slowly rotates to face the sea.');
        state.solved += 1;
        return true;
      }
      say(state, 'The lens is already turned to face the sea. It is ready.');
      return true;
    }
    case 'wick': {
      if (f.wickLit) { say(state, 'The wick burns bright and clean.'); return true; }
      say(state, 'The wick is ragged and long, and dry as paper. It needs trimming, oil in the reservoir, and a match.');
      return true;
    }
    case 'reservoir': {
      if (f.reservoirFilled) { say(state, 'The reservoir is full of lamp oil, dark as treacle.'); return true; }
      say(state, 'The reservoir is empty. The lamp drank the last of its oil weeks ago. A full oil can would fix it.');
      return true;
    }
    case 'lampWindow': {
      say(state, state.flags.lampLit
        ? 'Through the window, the ferry is turning toward the harbour, guided by your light.'
        : 'Through the round window: the harbour, the jetty, and far out, the ferry\u2019s lights. It is closer than you think.');
      return true;
    }
    case 'stand': {
      say(state, f.logbookPlaced
        ? 'The logbook rests on its brass stand, open to the page about the gears.'
        : 'A brass stand where the keeper\u2019s logbook belongs. It stands empty.');
      return true;
    }
    case 'cabinet': {
      if (!f.trimmerTaken) {
        setFlag(state, 'trimmerTaken');
        addItem(state, 'trimmer');
        say(state, 'In the cabinet: a pair of small brass wick trimmers. The lamp wick up there is ragged and long.');
        return true;
      }
      if (!f.clothTaken) {
        setFlag(state, 'clothTaken');
        addItem(state, 'cloth');
        say(state, 'You take the soft lens cloth from the cabinet. The glass is smeared with moth dust, and this will shine it.');
        return true;
      }
      say(state, 'The cabinet holds lamp tools: spanners, spare wicks, a tin of polish.');
      return true;
    }
    case 'bell': {
      if (!f.lampLit) {
        if (!f.bellWarned) {
          setFlag(state, 'bellWarned');
          say(state, 'You reach for the bell, then stop. Ringing it now would call the ferry into a dark harbour. Light the lamp first. (Ring it again if you truly mean it.)');
          return true;
        }
        ringBell(state);
        return true;
      }
      ringBell(state);
      return true;
    }
    case 'lamppost': {
      say(state, 'The jetty lamp, unlit. Its glass is clean; the keeper always kept this one polished.');
      return true;
    }
    case 'sea': {
      say(state, 'The sea is turning the colour of bruised plums. Somewhere out there the night ferry is coming.');
      return true;
    }
    case 'gulls': {
      say(state, 'Gulls circling home for the night. Even they know the lamp should be lit by now.');
      return true;
    }
    default: {
      say(state, hotspot.look);
      return true;
    }
  }
}

// Ring the ferry bell: the ending is decided by whether the lamp burns.
export function ringBell(state) {
  const f = state.flags;
  setFlag(state, 'ferrySignalled');
  state.ferry.shown = true;
  state.ferry.x = -260;
  if (f.lampLit) {
    state.ending = 'guided';
    say(state, 'You ring the bell. The ferry turns toward the harbour, following the great lamp home. Emberwick is safe tonight.');
  } else {
    state.ending = 'dark';
    say(state, 'You ring the bell. Out on the water, the ferry hesitates in the dark. The lamp never answered.');
  }
  state.endingShown = true;
}

export function goScene(state, scene) {
  state.scene = scene;
  state.selected = null;
  state.hover = null;
  state.player.x = scene === 'jetty' ? 300 : scene === 'cottage' ? 640 : 640;
  state.player.tx = state.player.x;
  state.player.y = { jetty: 470, cottage: 480, lampRoom: 500 }[scene];
}

export { afterBramTalk };
