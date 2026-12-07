// MOTHLIGHT — Old Sailor Bram talks, and he remembers. Every line is gated
// on the flags in state.js, so his words change as the night goes on.
// 16 distinct lines across the states below.
import { addItem, hasItem, say, setFlag, setObjective } from './state.js';

function linesFor(state) {
  const f = state.flags;
  if (!f.metBram) {
    return [
      { who: 'Bram', text: 'Evening, Wren. You\u2019re late. The lamp\u2019s been dark an hour and the ferry\u2019s out there, blind as a bat.' },
      { who: 'Wren', text: 'The keeper left the lamp to me, Bram. I don\u2019t even know where to start.' },
      { who: 'Bram', text: 'Start with my logbook. I lost it somewhere on this jetty, in the nets maybe. It tells you everything the keeper taught me.' },
      { who: 'Bram', text: 'Find it, bring it back, and I\u2019ll give you the cottage key. The oil\u2019s in there. And mind the moths on the lens, they only follow light.' },
    ];
  }
  if (!f.logbookReturned) {
    if (f.logbookFound) {
      return [
        { who: 'Bram', text: 'That\u2019s my logbook! You found it in the nets, didn\u2019t you? You\u2019re a good sort, Wren.' },
        { who: 'Bram', text: 'Here, the cottage key. Oil can\u2019s on the shelf, barrel\u2019s by the stove. Fill the can, take the matches, and take the hand lantern too.' },
        { who: 'Bram', text: 'One more thing: the lens gears seize without oil, and the moths won\u2019t leave the glass unless you give them a better light to follow.' },
      ];
    }
    return [
      { who: 'Bram', text: 'No logbook yet? Check the nets, Wren. I was mending them when it slipped out of my coat.' },
      { who: 'Bram', text: 'The ferry won\u2019t wait for us. Well, it will, actually, that\u2019s the problem. It\u2019ll wait out there in the dark.' },
    ];
  }
  if (f.lampLit) {
    return [
      { who: 'Bram', text: 'Look at her burn, Wren! The whole harbour\u2019s lit up like a birthday cake. The keeper would be proud of you.' },
      { who: 'Bram', text: 'Ring the bell when you\u2019re ready. The ferry will see the lamp and come home safe.' },
    ];
  }
  if (f.mothsLured) {
    return [
      { who: 'Bram', text: 'The moths followed your lantern, just like I said. You\u2019ve got the keeper\u2019s touch, Wren.' },
      { who: 'Bram', text: 'Now oil those gears, turn the lens, and light the wick. In that order, mind.' },
    ];
  }
  return [
    { who: 'Bram', text: 'Oil can, matches, hand lantern. That\u2019s your kit, Wren. The cottage has all three.' },
    { who: 'Bram', text: 'And if the moths are on the lens, don\u2019t shoo them. Give them a light to follow instead.' },
    { who: 'Bram', text: 'The keeper taught me one thing, Wren: a lamp is just a promise you keep every night.' },
  ];
}

// Open a conversation with Bram. Returns the dialogue object the renderer
// shows, and applies the one-time effects when the talk ends.
export function talkToBram(state) {
  const f = state.flags;
  const lines = linesFor(state);
  const firstTime = !f.metBram;
  state.dialogue = { speaker: 'Bram', lines, index: 0 };
  if (firstTime) setFlag(state, 'metBram');
  return state.dialogue;
}

// Called when the last line of a Bram conversation is dismissed.
export function afterBramTalk(state) {
  const f = state.flags;
  if (f.logbookFound && !f.logbookReturned) {
    setFlag(state, 'logbookReturned');
    setFlag(state, 'hasKey');
    addItem(state, 'key');
    say(state, 'Bram presses the cottage key into your hand. "Oil can\u2019s on the shelf. Go on, then."');
    setObjective(state, 'Unlock the cottage. Take the oil can, the matches and the hand lantern.');
    state.solved += 1;
    return;
  }
  if (f.metBram && !f.logbookReturned && !f.logbookFound) {
    setObjective(state, 'Search the fishing nets for Bram\u2019s logbook.');
  }
}

// Bram's idle line when Wren just walks past him after the lamp is lit.
export function bramIdleLine(state) {
  const f = state.flags;
  if (f.lampLit) return 'Bram tips his cap at you, grinning through his beard.';
  if (f.logbookReturned) return 'Bram nods toward the cottage. "Oil, matches, lantern. Off you go."';
  if (f.metBram) return 'Bram is watching the nets, and the dark lighthouse beyond them.';
  return 'An old sailor sits by the crates, mending nets.';
}

export const BRAM_LINE_COUNT = 16;
