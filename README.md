# MOTHLIGHT — the last lamp of Emberwick

[![MOTHLIGHT](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/jirolu16/mothlight-point-click-20261206/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/jirolu16/mothlight-point-click-20261206/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A complete, original point-and-click adventure for make.fun's **best point and click game** bounty: **MOTHLIGHT — light the last lamp before the ferry comes — 3 scenes, 28 hotspots, 11 story puzzles, 16 items, 2 endings, an NPC who remembers**.

Wren, a moth-keeper's apprentice, must light the harbour's great lamp before the night ferry arrives. Walk the jetty at dusk, talk to Old Sailor Bram (who remembers everything you do), search the nets for his lost logbook, and climb the tower to oil the gears, lure the moths off the lens with a lit lantern, and light the wick. Ring the ferry bell too soon and the ferry turns back into the dark.

## How to play

Open `game/index.html` in desktop Chrome, or serve it with `node serve.ts` and open http://localhost:8080. Click to walk, examine and use. Click an item in your satchel, then click the scene, to use it on something. Hovering shows what things are. All art is painted in code and all sound is synthesised with WebAudio; the game makes no network requests.

## What is inside

- **3 painted scenes**: the harbour jetty at dusk, the lamp-keeper's cottage, the lighthouse lamp room
- **28 hotspots** (9–10 per scene), each with an examine line and a use response, and a cursor that changes per hotspot
- **11 chained story puzzles** with story reasons, not random combining: the logbook, the cottage key, the oil can, the lit lantern, the moths, the gears, the crank, the wick, the lamp, the bell
- **16 inventory items**, carried between scenes in a satchel strip that is always visible
- **Old Sailor Bram**, an NPC with memory: 16 dialogue lines that change with what you have done
- **2 endings**: the ferry guided home, or the lamp left dark
- **WebAudio sound**: harbour ambience, gull cries, footsteps, chimes, the bell, and a warm chord when the lamp is lit (mute toggle, top right)

## Source layout

| File | Job |
|---|---|
| `game/index.html` + `game/style.css` | Page shell and styling |
| `game/src/main.js` | Bootstrap, game clock, screenshot staging (`?shot=`) |
| `game/src/state.js` | Central state, flags, inventory, the 16 items |
| `game/src/art.js` | Every painted backdrop, the moths, Wren and Bram |
| `game/src/scenes.js` | The 3 scenes and all 28 hotspots |
| `game/src/dialogue.js` | Bram's memory: 16 lines across 6 states |
| `game/src/puzzles.js` | The 11-beat puzzle chain and item combinations |
| `game/src/inventory.js` | The satchel strip and the 16 painted item icons |
| `game/src/render.js` | Title bar, hotspot markers, dialogue box, ending screen |
| `game/src/input.js` | Mouse input, walking, item selection, debug handle |
| `game/src/audio.js` | WebAudio synthesis: ambience, effects, bell, lamp chord |

Screenshots in `screenshots/` are real renders of the game in a browser, staged with `?shot=cover|dialogue|puzzle|ending` and captured by `tools/shoot.mjs`. `main.ts` copies `game/` and `screenshots/` to `/output` and writes `dossier.json` with the vendored make.fun library.
