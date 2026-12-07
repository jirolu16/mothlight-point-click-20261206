// MOTHLIGHT — the three scenes and every hotspot in them. Each hotspot has
// a place on the canvas, a cursor kind, an examine line and what happens
// when Wren uses it with empty hands. Item combinations live in puzzles.js.
export const SCENE_NAMES = {
  jetty: 'The Harbour Jetty',
  cottage: 'The Lamp-Keeper\u2019s Cottage',
  lampRoom: 'The Lamp Room',
};

export const SCENE_BLURBS = {
  jetty: 'Dusk on the jetty. The lighthouse stands dark against the sky.',
  cottage: 'Warm lamplight, oil and old paper. Everything the keeper owned.',
  lampRoom: 'Brass, glass and the smell of cold oil. The great lens waits.',
};

// Hotspot shape: { id, scene, x, y, w, h, kind, label, look, act }
// kind drives the cursor: talk | take | use | look | walk.
export const HOTSPOTS = [
  // ---- Scene 1: the harbour jetty ----
  { id: 'bram', scene: 'jetty', x: 530, y: 370, w: 70, h: 110, kind: 'talk', label: 'Old Sailor Bram',
    look: 'Bram, mending nets by the crates. His beard is white as gull feathers, and he keeps glancing at the dark lighthouse.',
    act: 'talk' },
  { id: 'net', scene: 'jetty', x: 240, y: 420, w: 130, h: 60, kind: 'use', label: 'Fishing net',
    look: 'A tangled fishing net, stiff with salt. Something rectangular is caught in it.',
    act: 'net' },
  { id: 'rowboat', scene: 'jetty', x: 970, y: 430, w: 180, h: 55, kind: 'use', label: 'Rowboat',
    look: 'Bram\u2019s rowboat, bobbing against the jetty. A crank handle lies in the bottom, under a coil of rope.',
    act: 'rowboat' },
  { id: 'lamppost', scene: 'jetty', x: 690, y: 320, w: 70, h: 160, kind: 'look', label: 'Jetty lamp post',
    look: 'The jetty lamp, unlit. Its glass is clean; the keeper always kept this one polished. The great lamp above is another story.',
    act: 'lamppost' },
  { id: 'bell', scene: 'jetty', x: 1120, y: 360, w: 60, h: 80, kind: 'use', label: 'Ferry bell',
    look: 'The brass ferry bell. Ring it when the lamp is lit and the ferry will know the channel is safe.',
    act: 'bell' },
  { id: 'crates', scene: 'jetty', x: 90, y: 410, w: 130, h: 75, kind: 'take', label: 'Crates',
    look: 'Crates of fishing gear. A glass moth jar sits on top, with air holes punched in the lid.',
    act: 'crates' },
  { id: 'sea', scene: 'jetty', x: 60, y: 330, w: 440, h: 80, kind: 'look', label: 'The sea',
    look: 'The sea is turning the colour of bruised plums. Somewhere out there the night ferry is coming, and it cannot see the harbour.',
    act: 'sea' },
  { id: 'cottageDoor', scene: 'jetty', x: 1196, y: 300, w: 84, h: 180, kind: 'walk', label: 'Cottage door',
    look: 'The lamp-keeper\u2019s cottage, squat and warm against the cold. The door is locked.',
    act: 'cottageDoor' },
  { id: 'gulls', scene: 'jetty', x: 280, y: 100, w: 400, h: 70, kind: 'look', label: 'Gulls',
    look: 'Gulls circling home for the night. Even they know the lamp should be lit by now.',
    act: 'gulls' },
  // ---- Scene 2: the cottage ----
  { id: 'barrel', scene: 'cottage', x: 360, y: 370, w: 120, h: 110, kind: 'use', label: 'Oil barrel',
    look: 'A barrel of lamp oil, half full, with a brass tap. The keeper marked the level every week in chalk.',
    act: 'barrel' },
  { id: 'shelf', scene: 'cottage', x: 480, y: 150, w: 220, h: 80, kind: 'take', label: 'Shelf',
    look: 'A shelf of tins and jars. The brass oil can sits at the front, polished by years of hands.',
    act: 'shelf' },
  { id: 'mantel', scene: 'cottage', x: 620, y: 160, w: 80, h: 60, kind: 'take', label: 'Mantel',
    look: 'A box of long matches on the mantel, kept dry above the stove. One careful flame is all a lamp needs.',
    act: 'mantel' },
  { id: 'stove', scene: 'cottage', x: 880, y: 330, w: 150, h: 140, kind: 'use', label: 'Stove',
    look: 'The little stove, glowing orange. It is always lit; the keeper said a cold cottage makes cold oil.',
    act: 'stove' },
  { id: 'journal', scene: 'cottage', x: 1080, y: 380, w: 130, h: 60, kind: 'use', label: 'Keeper\u2019s journal',
    look: 'The keeper\u2019s journal, open on the table. The ink is faded but the hand is steady.',
    act: 'journal' },
  { id: 'coat', scene: 'cottage', x: 30, y: 200, w: 70, h: 230, kind: 'use', label: 'Bram\u2019s coat',
    look: 'Bram\u2019s old coat on the hook. The pockets sag with the weight of a life at sea.',
    act: 'coat' },
  { id: 'wallLantern', scene: 'cottage', x: 985, y: 225, w: 50, h: 60, kind: 'take', label: 'Hand lantern',
    look: 'A small hand lantern hanging by the door. The keeper carried it up the tower every night.',
    act: 'wallLantern' },
  { id: 'towerDoor', scene: 'cottage', x: 1150, y: 180, w: 90, h: 290, kind: 'walk', label: 'Tower stairs',
    look: 'The stairs up to the lamp room, steep and narrow. The lamp is up there, waiting.',
    act: 'towerDoor' },
  { id: 'jettyDoor', scene: 'cottage', x: 0, y: 200, w: 30, h: 280, kind: 'walk', label: 'Back to the jetty',
    look: 'The cottage door, back out to the cold jetty and the dark lighthouse.',
    act: 'jettyDoor' },
  // ---- Scene 3: the lamp room ----
  { id: 'lens', scene: 'lampRoom', x: 548, y: 180, w: 184, h: 220, kind: 'use', label: 'The great lens',
    look: 'The great lens, smeared with moth dust. A cloud of moths clings to the glass, and no light can get through.',
    act: 'lens' },
  { id: 'gears', scene: 'lampRoom', x: 560, y: 460, w: 140, h: 80, kind: 'use', label: 'Lens gears',
    look: 'The gears that turn the lens. They are bone dry and stiff; the keeper\u2019s logbook says they seize without oil.',
    act: 'gears' },
  { id: 'crankSocket', scene: 'lampRoom', x: 730, y: 300, w: 50, h: 50, kind: 'use', label: 'Crank socket',
    look: 'A square socket on the lens housing. Something with a handle belongs here.',
    act: 'crankSocket' },
  { id: 'wick', scene: 'lampRoom', x: 620, y: 140, w: 40, h: 40, kind: 'use', label: 'Lamp wick',
    look: 'The wick, ragged and long. It needs trimming before it will burn clean, and oil before it will burn at all.',
    act: 'wick' },
  { id: 'reservoir', scene: 'lampRoom', x: 330, y: 400, w: 90, h: 70, kind: 'use', label: 'Oil reservoir',
    look: 'The reservoir under the lens. It is empty; the lamp drank the last of its oil weeks ago.',
    act: 'reservoir' },
  { id: 'moths', scene: 'lampRoom', x: 560, y: 200, w: 170, h: 160, kind: 'use', label: 'Moth swarm',
    look: 'Dozens of moths, drawn to the lamp for weeks and now stuck to the cold glass. They only follow light.',
    act: 'moths' },
  { id: 'lampWindow', scene: 'lampRoom', x: 90, y: 130, w: 180, h: 180, kind: 'look', label: 'Lamp-room window',
    look: 'Through the round window: the harbour, the jetty, and far out, the ferry\u2019s lights. It is closer than you think.',
    act: 'lampWindow' },
  { id: 'stand', scene: 'lampRoom', x: 900, y: 410, w: 120, h: 60, kind: 'use', label: 'Logbook stand',
    look: 'A brass stand by the lamp, where the keeper\u2019s logbook belongs. It stands empty.',
    act: 'stand' },
  { id: 'cabinet', scene: 'lampRoom', x: 60, y: 380, w: 110, h: 90, kind: 'take', label: 'Cabinet',
    look: 'A small cabinet of lamp-keeping tools. A soft lens cloth lies folded on top.',
    act: 'cabinet' },
  { id: 'stairsDown', scene: 'lampRoom', x: 0, y: 380, w: 50, h: 180, kind: 'walk', label: 'Stairs down',
    look: 'The stairs back down to the cottage, and the jetty below.',
    act: 'stairsDown' },
];

export function hotspotsFor(scene) {
  return HOTSPOTS.filter((h) => h.scene === scene);
}

export function hotspotAt(scene, x, y) {
  const list = hotspotsFor(scene);
  for (let i = list.length - 1; i >= 0; i--) {
    const h = list[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

export const CURSORS = {
  talk: 'pointer',
  take: 'copy',
  use: 'pointer',
  look: 'help',
  walk: 'crosshair',
};
