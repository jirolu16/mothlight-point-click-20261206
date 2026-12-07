// Smoke-play MOTHLIGHT end to end through the same clicks a player makes:
// talk to Bram, find the logbook, return it, unlock the cottage, fill the
// oil can, light the lantern, climb the tower, oil the gears, lure the
// moths, turn the lens, light the wick, ring the bell. Fails loudly if any
// beat does not fire. Usage: node tools/smoke.mjs <baseUrl>
import { chromium } from 'playwright-core';

const base = process.argv[2] ?? 'http://localhost:8080';
const browser = await chromium.launch({
  executablePath: process.env.HOME + '/.cache/ms-playwright/chromium_headless_shell-1148/chrome-linux/headless_shell',
});
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const errors = [];
const requests = [];
page.on('request', (req) => requests.push(req.url()));
page.on('pageerror', (err) => errors.push('PAGE ERROR: ' + err.message));
page.on('console', (msg) => { if (msg.type() === 'error') errors.push('CONSOLE: ' + msg.text()); });

await page.goto(base + '/', { waitUntil: 'load' });
await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
const g = (expr) => page.evaluate(expr);
const click = async (id) => { await page.evaluate((h) => window.__mothlight.clickHotspot(h), id); await page.waitForTimeout(120); };
const use = async (item, hs) => { await page.evaluate(([i, h]) => window.__mothlight.useItem(i, h), [item, hs]); await page.waitForTimeout(120); };
const advance = async (n) => { for (let i = 0; i < n; i++) { await page.evaluate(() => window.__mothlight.advanceDialogue()); await page.waitForTimeout(80); } };
const check = (name, cond) => {
  console.log((cond ? 'PASS' : 'FAIL') + ' ' + name);
  if (!cond) errors.push('check failed: ' + name);
};

await page.evaluate(() => window.__mothlight.start());
check('game started', await g(`window.__mothlight.state.started`));
await click('bram');
check('Bram talks', await g(`!!window.__mothlight.state.dialogue`));
await advance(4);
check('dialogue ends, metBram', await g(`window.__mothlight.state.flags.metBram && !window.__mothlight.state.dialogue`));
await click('net');
check('logbook found', await g(`window.__mothlight.state.inventory.includes('logbook')`));
await click('bram');
await advance(3);
check('logbook returned, key given', await g(`window.__mothlight.state.flags.logbookReturned && window.__mothlight.state.inventory.includes('key')`));
await click('rowboat');
check('crank handle found in rowboat', await g(`window.__mothlight.state.inventory.includes('crank')`));
await use('key', 'cottageDoor');
check('cottage unlocked', await g(`window.__mothlight.state.flags.cottageOpen`));
await click('cottageDoor');
check('in cottage', await g(`window.__mothlight.state.scene === 'cottage'`));
await click('shelf');
await click('shelf');
check('oil can + rag taken', await g(`window.__mothlight.state.inventory.includes('oilcan') && window.__mothlight.state.inventory.includes('rag')`));
await click('mantel');
await click('wallLantern');
check('matches + lantern taken', await g(`window.__mothlight.state.inventory.includes('matches') && window.__mothlight.state.inventory.includes('lantern')`));
await use('oilcan', 'barrel');
check('oil can filled', await g(`window.__mothlight.state.inventory.includes('oilcanFull')`));
await click('stove');
check('lantern lit', await g(`window.__mothlight.state.inventory.includes('lanternLit')`));
await click('journal');
check('journal read, chart taken', await g(`window.__mothlight.state.flags.journalRead && window.__mothlight.state.inventory.includes('chart')`));
await click('coat');
await click('coat');
check('pipe + ticket from coat', await g(`window.__mothlight.state.inventory.includes('pipe') && window.__mothlight.state.inventory.includes('ticket')`));
await click('towerDoor');
check('in lamp room', await g(`window.__mothlight.state.scene === 'lampRoom'`));
await click('cabinet');
await click('cabinet');
check('trimmer + cloth taken', await g(`window.__mothlight.state.inventory.includes('trimmer') && window.__mothlight.state.inventory.includes('cloth')`));
await use('oilcanFull', 'reservoir');
check('reservoir filled', await g(`window.__mothlight.state.flags.reservoirFilled`));
await use('rag', 'gears');
check('gears oiled', await g(`window.__mothlight.state.flags.gearsOiled`));
await use('lanternLit', 'moths');
check('moths lured', await g(`window.__mothlight.state.flags.mothsLured`));
await use('trimmer', 'wick');
await use('crank', 'crankSocket');
check('crank fitted', await g(`window.__mothlight.state.flags.crankFitted`));
await click('crankSocket');
check('lens turned', await g(`window.__mothlight.state.flags.lensTurned`));
await use('matches', 'wick');
check('lamp lit', await g(`window.__mothlight.state.flags.lampLit`));
await click('stairsDown');
await click('jettyDoor');
check('back on jetty', await g(`window.__mothlight.state.scene === 'jetty'`));
await click('bell');
check('good ending', await g(`window.__mothlight.state.ending === 'guided' && window.__mothlight.state.endingShown`));
const solved = await g(`window.__mothlight.state.solved`);
const inv = await g(`window.__mothlight.state.inventory.length`);
console.log('solved beats:', solved, '| items held:', inv);
console.log('network requests:', requests.length, [...new Set(requests)].join(', '));
console.log(errors.length ? 'ERRORS:\n' + errors.join('\n') : 'NO PAGE/CONSOLE ERRORS');
await browser.close();
process.exit(errors.length ? 1 : 0);
