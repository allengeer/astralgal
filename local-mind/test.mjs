// node test.mjs [picture folder]   Checks the whole program with a stand-in for Ollama. It says nothing about how good a real model is.
import http from 'node:http'; import assert from 'node:assert/strict'; import { spawn } from 'node:child_process'; import { mkdtempSync } from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { createRequire } from 'node:module';
const shots = process.argv[2], asked = []; let landNo = 0;
const body = q => new Promise(ok => { let t = ''; q.on('data', d => t += d).on('end', () => ok(t && JSON.parse(t))) });
const good = () => ({ looks: 'Low green hills round a still lake, with mist on the water every morning.', shape: ['ring', 'islands', 'lakes', 'coast'][landNo++ % 4], sea: 0.93, hills: 2, warmth: 0.4, wetness: -0.7, landmark: 'hot spring', many: ['Wolf', 'Wolf', 'Oak'], few: ['Oak', 'Bat'], food: { Plankton: 1, 'Grass and leaves': 1.2, Nectar: 0.8, Litter: 9 }, she_says: 'It smells of rain here.' });
const ollama = http.createServer(async (q, s) => {
  const b = await body(q), send = o => s.end(JSON.stringify(o));
  if (q.url === '/api/tags') return send({ models: [{ name: 'stand-in:4b', size: 2.6e9 }, { name: 'embedder', size: 1e8 }, { name: 'far:cloud', size: 0 }] });
  if (q.url === '/api/show') return send(b.model === 'embedder' ? { capabilities: ['embedding'] } : { capabilities: ['completion', 'tools'], model_info: { 'x.context_length': 131072 } });
  asked.push(b); const t = b.messages.at(-1), out = (content, more) => { s.write(JSON.stringify({ message: { role: 'assistant', content: content.slice(0, 5) } }) + '\n'); send({ message: { role: 'assistant', content: content.slice(5), ...more }, done: true, done_reason: 'stop' }) };
  if (t.content === "slow") return; // never answers
  if (b.format?.properties?.shape) return out(JSON.stringify(/refused/.test(t.content) || landNo ? good() : { ...good(), she_says: 'I count 7 hills.' }));
  if (t.role === 'tool') return out('I looked, and this is what I know: ' + t.content.slice(0, 80));
  if (b.tools && /wolf/i.test(t.content)) return out('', { tool_calls: [{ function: { name: 'look_in_library', arguments: { words: 'wolf' } } }] });
  if (b.tools && /remember/i.test(t.content)) return out('', { tool_calls: [{ function: { name: 'remember', arguments: { fact: 'The lake is lovely.' } } }] });
  if (b.format === 'json') return out(JSON.stringify(/LOOK/.test(t.content) && /how do wolves eat/i.test(t.content) && !/answered:/.test(t.content) ? { say: 'I will ask.', steps: [{ do: 'ask an agent', agent: 'Hearth', action: 'answer', wish: 'what does a wolf eat' }] } : { say: 'Now I know.', steps: [], done: true }));
  out('Hello from the stand-in.');
}).listen(0, '127.0.0.1');
await new Promise(ok => ollama.once('listening', ok));
const PORT = 4700 + Math.floor(Math.random() * 200), me = `http://localhost:${PORT}`, kid = spawn(process.execPath, ['server.mjs'], { env: { ...process.env, PORT, MODEL_KIND: 'ollama', MODEL_URL: `http://127.0.0.1:${ollama.address().port}`, LOCAL_MIND_DATA: mkdtempSync(path.join(os.tmpdir(), 'lm-')) }, stdio: ['ignore', 'pipe', 'inherit'] });
let browser; const post = (w, v, h = {}, signal) => fetch(`${me}/api/${w}`, { method: 'POST', headers: { 'content-type': 'application/json', ...h }, body: JSON.stringify(v), signal });
try {
  await new Promise(ok => kid.stdout.once('data', ok));
  const st = await (await fetch(me + '/api/status')).json(); assert.deepEqual(st.models.map(m => m.name), ['stand-in:4b']);
  assert.equal((await post('lands/remove', { planet: '0-0-0', land: 'all' }, { origin: 'https://evil.example' })).status, 403);
  assert.equal(await new Promise(ok => http.get({ port: PORT, host: '127.0.0.1', path: '/api/status', headers: { host: 'evil.example' } }, r => ok(r.statusCode))), 403);
  assert.equal((await fetch(me + '/..%2fserver.mjs')).status, 404); assert.equal((await fetch(me + '/api/lands?planet=__proto__')).status, 500);
  const land = await (await post('lands/make', { planet: '0-0-0', land: 7, wish: 'a quiet lake' })).json();
  assert.equal(land.tries, 2, 'the refused one is asked again'); assert.equal(land.recipe.sea, 0.8); assert.deepEqual(land.recipe.many, ['Wolf', 'Oak']); assert.deepEqual(land.recipe.few, ['Bat']); assert.equal(land.recipe.food.Litter, 1.5); assert.equal(land.sea.length, 1024);
  assert(asked.at(-1).messages[0].content.includes('a quiet lake')); assert(asked.every(a => a.options.num_ctx >= 8192));
  // Every planet has species of its own, and a land may name only those.
  await post('lands/make', { planet: '0-3-2', land: 7 }); const there = asked.at(-1); assert(there.messages[0].content.includes('Great white shark')); assert(!there.messages[0].content.includes('Wolf'));
  assert(!there.format.properties.many.items.enum.includes('Wolf')); assert((await (await fetch(me + '/api/lands?planet=0-3-2')).json()).lands[7].recipe.many.every(n => n !== 'Wolf'));
  // The coast meets the first land's coast.
  const L = await import('./lands.mjs'), home = (await (await fetch(me + '/api/lands?planet=0-0-0')).json()).home; assert.deepEqual(L.P.edge(L.unpack(land.sea), 'west'), L.P.edge(L.unpack(home), 'east'));
  const long = await post('ask', { input: 'x '.repeat(150000) }); assert.equal((await long.json()).error.code, 'prompt_too_large');
  await (await post('ask', { input: 'x '.repeat(20000) })).json(); assert(asked.at(-1).options.num_ctx >= 15000);
  // Stopping a slow answer frees the line for the next.
  const c = new AbortController(); setTimeout(() => c.abort(), 300); await assert.rejects(post('ask', { input: 'slow' }, {}, c.signal)); assert.equal((await (await post('ask', { input: 'hi' })).json()).text, 'Hello from the stand-in.');
  const a = await (await post('agent/ask', { wish: 'please remember the lake' })).json(); assert.equal(a.did[0].tool, 'remember'); assert.equal((await (await fetch(me + '/api/agent')).json()).notes.length, 1);
  const wolf = await (await post('agent/ask', { wish: 'tell me of the wolf' })).json(); assert(/Wolf/.test(wolf.text), wolf.text);
  console.log('server ok');
  const g = createRequire(import.meta.url); let pw; try { pw = g('playwright') } catch { try { pw = g(process.env.PLAYWRIGHT || '') } catch { console.log('No Playwright here, so the pages were not checked.') } }
  if (pw) {
    browser = await pw.chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {}); const errs = [], page = async (u, w = 1280, h = 850) => { const p = await browser.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', e => errs.push(u + ' ' + e.message)); await p.route(/fonts\./, r => r.abort()); await p.goto(me + u); return p };
    const p = await page('/'); await p.waitForFunction(() => /1 of 17/.test(document.querySelector('#count').textContent)); await p.click('#every'); await p.waitForFunction(() => /17 of 17/.test(document.querySelector('#count').textContent) && document.querySelector('#stop').hidden, null, { timeout: 60000 });
    await p.fill('#ask', 'What does the wolf eat?'); await p.press('#ask', 'Enter'); await p.waitForFunction(() => /I looked/.test(document.querySelector('#chat').textContent)); if (shots) await p.screenshot({ path: shots + '/workshop.png', fullPage: true });
    await p.setViewportSize({ width: 390, height: 844 }); assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'wider than a phone'); if (shots) await p.screenshot({ path: shots + '/workshop-phone.png', fullPage: true });
    const q = await page('/game/'); await q.waitForFunction(() => document.querySelector('#menu button'), null, { timeout: 60000 }); await q.waitForTimeout(3000);
    await q.evaluate(() => openPage('Agents')); await q.getByRole('button', { name: 'Put an antenna beside her' }).click(); await q.waitForTimeout(1500); assert(/She is near DNA antenna/.test(await q.locator('#agentbox').innerText()));
    await q.fill('#prompt', 'How do wolves eat?'); await q.click('#ask'); await q.waitForFunction(() => /Hearth answered/.test(document.querySelector('#log').textContent), null, { timeout: 30000 }); await q.waitForFunction(() => /Now I know/.test(document.querySelector('#log').textContent), null, { timeout: 30000 });
    const plan = asked.filter(x => x.format === 'json').map(x => x.messages.at(-1).content.length); console.log('characters in her planning questions:', Math.max(...plan), 'window:', Math.max(...asked.map(x => x.options.num_ctx)));
    if (shots) await q.screenshot({ path: shots + '/game.png' });
    // Near an edge the game takes the land made in the workshop, without asking the model. The page's own globe is given a stand-in core.
    const before = asked.length, got = await q.evaluate(async home => {
      const put = []; const g = Globe({ life: () => Planet.SPECIES, call: o => o.op === 'sky' ? { on_the_map: true, outside: false, vision: 1, beside: [11, 7, 0, 12], ways: [false, false, false, false], part: 'day', weather: 'clear', bolts: [] } : o.op === 'coast' ? home : put.push(o), sample: async () => null, plan() {}, wrote() {}, notice() {}, may: () => true });
      g.tick({ p: [60, 30, 17], zone: 'Land', attributes: { vision: 8 }, names: [] }, { number: 0, star: 0, body: 0, index: 0 }, { index: 0, section: 6 }); await new Promise(r => setTimeout(r, 800)); return put;
    }, home); const mine = (await (await fetch(me + '/api/lands?planet=0-0-0')).json()).lands[7];
    assert.equal(got.length, 1); assert.equal(got[0].section, 7); assert.deepEqual(got[0].recipe, mine.recipe); assert.equal(got[0].seed, mine.seed); assert.equal(asked.length, before);
    assert.deepEqual(errs, []); console.log('pages ok');
  }
} finally { await browser?.close(); kid.kill(); ollama.close(); ollama.closeAllConnections() }
