// Runs earthymartian with a model on this computer in place of Claude.   node server.mjs   then open http://localhost:4664
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { models, chat, parse, PLACES } from './llm.mjs';
import * as L from './lands.mjs';
import { makeAgent, library } from './agent.mjs';
import { brief, needs } from './brief.mjs';

const here = path.dirname(fileURLToPath(import.meta.url)), PORT = +process.env.PORT || 4664, DATA = process.env.LOCAL_MIND_DATA || path.join(here, 'data');
const places = process.env.MODEL_URL ? [{ kind: process.env.MODEL_KIND || 'openai', name: 'Your address', url: process.env.MODEL_URL.replace(/\/$/, '') }] : PLACES;
mkdirSync(DATA, { recursive: true });
const load = (n, d) => { const f = path.join(DATA, n); return existsSync(f) ? JSON.parse(readFileSync(f)) : d }, keep = (n, v) => writeFileSync(path.join(DATA, n), JSON.stringify(v));
let settings = { model: null, most: 65536, ...load('settings.json', {}) }, planets = load('lands.json', {}), known = [], knownAt = 0;
const home = JSON.parse(readFileSync(path.join(here, 'game/home.json'))), lives = JSON.parse(readFileSync(path.join(here, 'game/lives.json'))), landscapes = JSON.parse(readFileSync(path.join(here, 'game/landscapes.json'))), agent = makeAgent({ file: path.join(DATA, 'agent.json'), look: library(new URL('./game/', import.meta.url)) });

async function all(fresh) { if (fresh || !known.length || Date.now() - knownAt > (known.some(m => m.known === false) ? 3000 : 60000)) { known = await models(places); knownAt = Date.now() } return known }
const chosen = async () => { const a = await all(); return a.find(m => m.id === settings.model) || a[0] || null };
// A model answers one question at a time. The rest wait their turn, so nothing is loaded twice.
let line = Promise.resolve(), waiting = 0;
function turn(signal, f) { waiting++; const p = line.then(() => { if (signal.aborted) throw Object.assign(new Error('Stopped.'), { code: 'cancelled' }); return f() }).finally(() => waiting--); line = p.catch(() => {}); return p }

const KEY = /^([0-7])-\1-[0-3]$/, isLand = k => Number.isInteger(k) && k >= 0 && k < 18 && k !== L.HOME;
const oops = (code, message) => Object.assign(new Error(message), { code });
const planet = key => { if (!KEY.test(key)) throw oops('invalid_request', 'There is no such planet.'); return planets[key] || {} };
const shown = key => ({ planet: key, style: landscapes[key], home: home[key] || null, lands: planet(key) });
async function make(key, k, wish, signal) {
  if (!isLand(k)) throw oops('invalid_request', 'There is no such land.');
  const m = await chosen(), lands = planet(key), species = lives[key], style = landscapes[key], seed = Math.floor(Math.random() * 2 ** 31), t = Date.now();
  const r = await L.write(m, L.prompt(k, lands, wish, species, style), { species, signal, most: settings.most }), recipe = L.fit(r.recipe || L.P.byRule(seed, k, species), style);
  const land = { recipe, seed, by: r.recipe ? m.name : 'rule', tries: r.tries, seconds: Math.round((Date.now() - t) / 100) / 10, ...(wish ? { wish } : {}), ...(r.why && !r.recipe ? { why: r.why } : {}) };
  // The planet may have changed while the model was writing.
  const now = planets[key] ||= {}; land.sea = L.coast(k, recipe, seed, now, home[key]); now[k] = land; keep('lands.json', planets); return land;
}

const API = {
  'GET status': async () => { const a = await all(true), c = await chosen(); return { models: a, chosen: c?.id || null, waiting, agent: agent.who, notes: agent.notes } },
  'POST settings': async b => { if (!(await all()).some(m => m.id === b.model)) throw oops('invalid_request', 'That model is not on this computer.'); settings.model = b.model; keep('settings.json', settings); return { ok: true } },
  // What the game asks. A new land gets the strict form; everything else is asked as it stands.
  'POST ask': async (b, signal) => {
    const m = await chosen(), input = b.input, messages = typeof input === 'string' ? [{ role: 'user', content: input }] : input;
    if (!Array.isArray(messages) || !messages.length || !messages.every(x => ['user', 'assistant'].includes(x?.role) && typeof x.content === 'string')) throw oops('invalid_request', 'There was no question.');
    return turn(signal, async () => {
      if (b.json && typeof input === 'string' && input.startsWith(L.P.words().slice(0, 50))) { const r = await L.write(m, input, { species: L.speciesIn(input), signal, most: settings.most }); if (!r.recipe) throw oops('invalid_json', r.why); return { value: r.recipe } }
      // Daughter's plans go out in short form. If she lacks a rule she may ask for it, once.
      const short = b.json && !b.images && typeof input === 'string' ? brief(input, lives) : null;
      if (short) {
        const one = async q => parse((await chat(m, m.kind === 'ollama' ? q.messages : [{ role: 'user', content: q.text }], { json: true, signal, most: settings.most })).text), first = await one(short), need = needs(first, short.topics);
        return { value: need.length ? await one(brief(input, lives, need)) : first };
      }
      const r = await chat(m, messages, { json: b.json, images: b.images, signal, most: settings.most }); return b.json ? { value: parse(r.text) } : { text: r.text, truncated: r.truncated };
    });
  },
  'GET lands': (b, s, q) => shown(q.get('planet') || '0-0-0'),
  'POST lands/make': (b, signal) => turn(signal, () => make(b.planet, b.land, String(b.wish || '').slice(0, 400), signal)),
  'POST lands/remove': b => { const p = planet(b.planet); if (b.land === 'all') delete planets[b.planet]; else delete p[b.land]; keep('lands.json', planets); return shown(b.planet) },
  'GET lands/one': (b, s, q) => { const l = planet(q.get('planet'))[+q.get('land')]; return l ? { recipe: l.recipe, seed: l.seed } : null },
  'GET agent': () => ({ who: agent.who, notes: agent.notes }),
  'POST agent': b => { agent.set(b); return { who: agent.who } },
  'POST agent/forget': b => { if (agent.notes[b.i]?.fact !== b.fact) throw oops('invalid_request', 'That note has changed. Look again.'); agent.forget(b.i); return { notes: agent.notes } },
  'POST agent/ask': async (b, signal) => { const m = await chosen(); return turn(signal, () => agent.ask(m, String(b.wish || ''), { from: b.from === 'Daughter' ? 'Daughter' : 'companion', before: Array.isArray(b.before) ? b.before : [], signal, most: settings.most })) },
};

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.wasm': 'application/wasm' }, HOSTS = new Set([`localhost:${PORT}`, `127.0.0.1:${PORT}`]);
const body = q => new Promise((ok, no) => { let n = 0; const a = []; q.on('data', d => { if ((n += d.length) > 4e7) { no(oops('prompt_too_large', 'That is too much.')); q.destroy() } else a.push(d) }); q.on('end', () => { try { const v = JSON.parse(Buffer.concat(a).toString() || '{}'); v && typeof v === 'object' ? ok(v) : no(oops('invalid_request', 'That was not an object.')) } catch { no(oops('invalid_request', 'That was not JSON.')) } }); q.on('error', no) });
http.createServer(async (q, s) => {
  const answer = (code, v) => { if (s.destroyed) return; s.writeHead(code, { 'content-type': 'application/json', 'cache-control': 'no-store' }); s.end(JSON.stringify(v)) };
  try {
    // Only pages from this very address may use it: other sites open in the same browser are turned away.
    if (!HOSTS.has(q.headers.host) || (q.headers.origin && !HOSTS.has(q.headers.origin.replace(/^http:\/\//, '')))) return answer(403, { error: { code: 'refused', message: 'Not from here.' } });
    const u = new URL(q.url, 'http://localhost');
    if (u.pathname.startsWith('/api/')) {
      const f = API[`${q.method} ${u.pathname.slice(5)}`]; if (!f) return answer(404, { error: { code: 'invalid_request', message: 'There is nothing here.' } });
      if (q.method === 'POST' && !/^application\/json/.test(q.headers['content-type'] || '')) return answer(415, { error: { code: 'invalid_request', message: 'JSON only.' } });
      const ctl = new AbortController(); s.on('close', () => { if (!s.writableEnded) ctl.abort() });
      return answer(200, await f(q.method === 'POST' ? await body(q) : {}, ctl.signal, u.searchParams));
    }
    if (u.pathname === '/game') { s.writeHead(301, { location: '/game/' }); return s.end() }
    const game = u.pathname.startsWith('/game/'), voice = u.pathname.startsWith('/game/voice/'), root = path.join(here, voice ? 'voice' : game ? 'game' : 'site'), name = decodeURIComponent(u.pathname.slice(voice ? 12 : game ? 6 : 1)) || 'index.html', file = path.normalize(path.join(root, name)); // her voice lies outside game/, which build.mjs writes anew
    if (!file.startsWith(root + path.sep)) throw Object.assign(new Error(), { code: 'ENOENT' });
    const data = await readFile(file); s.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream', 'cache-control': 'no-cache' }); s.end(data);
  } catch (e) {
    if (e.code === 'ENOENT' || e.code === 'EISDIR') return answer(404, { error: { code: 'invalid_request', message: 'There is nothing here.' } });
    if (!e.code) console.error(e); answer(500, { error: { code: e.code || 'upstream_error', message: e.message, ...(e.text ? { text: e.text } : {}) } });
  }
}).listen(PORT, '127.0.0.1', () => console.log(`Open http://localhost:${PORT}`));
