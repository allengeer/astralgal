// Makes game/ from the newest earthymartian: the same files, plus the few changes a local model needs.
//   node build.mjs <earthymartian/dist> <game/agents/agents.js> <earthymartian/data>
// Every change is checked. If the game has moved on and one no longer fits, this stops and says which.
import { cpSync, readFileSync, writeFileSync, rmSync, mkdirSync } from 'node:fs';
import path from 'node:path'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
const [dist, agentsFile, data] = process.argv.slice(2), here = path.dirname(fileURLToPath(import.meta.url)), out = path.join(here, 'game');
rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true }); cpSync(dist, out, { recursive: true });
for (const n of ['species.json', 'entities.json', 'books.json']) cpSync(path.join(data, n), path.join(out, n));
function change(name, list) {
  let t = readFileSync(path.join(out, name), 'utf8');
  for (const [a, b] of list) { const n = t.split(a).length - 1; if (n !== 1) throw new Error(`${name}: expected once, found ${n} times: ${a.slice(0, 90)}`); t = t.replace(a, () => b) }
  writeFileSync(path.join(out, name), t);
}
change('globe.js', [
  ['WAIT = 20000', 'WAIT = 180000'], // a local model is slower
  ['    calls = calls.filter(', '    const made = await window.LOCAL?.land(p, k); if (made?.recipe) for (const l of [\'many\', \'few\']) made.recipe[l] = made.recipe[l].filter(n => live.includes(n));\n    if (made?.recipe && !P.check(made.recipe, live).length) return { recipe: made.recipe, seed: made.seed, by: \'you\' };\n    calls = calls.filter('],
  ["by: recipe ? 'Claude' : 'rule'", "by: recipe ? 'local model' : 'rule'"],
]);
// Where an answer says that Claude did something, this copy says what is true here.
change('app.js', [
  ["rate_limited: 'Claude is busy", "no_model: 'No local model is ready. Start Ollama or LM Studio, then try again.', prompt_too_large: 'That was too much for the local model at once.', empty_completion: 'The local model wrote nothing. Try again.', rate_limited: 'Claude is busy"],
]);
for (const n of ['app.js', 'index.html', 'making.js', 'jamming.js']) { // small print that is only true on claude.ai
  const f = path.join(out, n), t = readFileSync(f, 'utf8'); writeFileSync(f, t.replace(/uses your Claude usage/g, 'keeps your computer busy').replace(/The picture goes to your Claude once to be read, and keeps your computer busy\./g, 'The picture is read once by the model on your computer, if that model can see.').replace(/costs? no Claude usage/g, 'needs no model').replace(/none of your Claude usage/g, 'no model').replace(/Ask Claude for/g, 'Ask the local model for').replace(/Claude is writing/g, 'The model is writing').replace(/Claude writes/g, 'The model writes'));
}
const has = readFileSync(path.join(out, 'app.js'), 'utf8').includes('Agents({');
if (!has) {
  cpSync(agentsFile, path.join(out, 'agents.js'));
  change('app.js', [ // the steps of game/agents/INTEGRATE.md, until the live page has them itself
    ["'Companion genomes', 'Link a place'", "'Companion genomes', 'Agents', 'Link a place'"],
    ["making.box = $('ownmaking');", `making.box = $('ownmaking');
const agents = Agents({ state: () => hst, sample: async () => await window.claude?.use('sample'), line, el, button,
  voice: (t, v) => { if (!aloud || !$('aloud').checked) return; queue.push({ text: t, voice: v }); next() },
  allowed: () => plansThisHour() < G.hourly, spent: () => G.times.push(Date.now()),
  keep: { load: async () => { const d = await db.doc('life/people').get(); return d.exists ? JSON.parse(d.data().json) : null }, save: async l => { if (db) await db.doc('life/people').set({ json: JSON.stringify(l) }) } },
  place: () => { call({ op: 'coil', world: hers, ...ofStrand(Agents.ANTENNA.name, CG.make(Agents.ANTENNA).strand) }); refresh() } });
agents.box = $('agentbox');`],
    ['const text = queue.shift();', 'const q = queue.shift(), text = q.text ?? q;'], ["{ voice: 'airy' }", "{ voice: q.voice || 'airy' }"], ['queue.unshift(text)', 'queue.unshift(q)'],
    ['  making.draw(); const h', '  making.draw(); agents.draw(); const h'],
    ['steps.findIndex(making.wish);', 'steps.findIndex(s => making.wish(s) || agents.wants(s));'],
    ['  const got = await making.settle(', `  if (agents.wants(steps[i])) { const r = await agents.run(steps[i], own), rest = steps.slice(i + 1); return r.ok && rest.length && !heard.length && !planning?.signal?.aborted ? [...before, r, ...await runPlan(rest)] : [...before, r] }
  const got = await making.settle(`],
    ['...making.told(),', '...making.told(), ...agents.told(),'],
    ['left = []; making.stop();', 'left = []; making.stop(); agents.stop();'],
    ['await back(docs, one);', 'await back(docs, one); agents.load();'], ['/^(mother|genes|books)/', '/^(mother|genes|books|people)/'],
    ['If one step is refused, the rest of that plan is dropped.', '${Agents.RULES}\nIf one step is refused, the rest of that plan is dropped.'],
  ]);
  change('index.html', [
    ['<script src="app.js"></script>', '<script src="agents.js"></script><script src="app.js"></script>'],
    ['<div role="tabpanel" data-page="Goals"', '<div role="tabpanel" data-page="Agents" hidden><section id="agentbox"></section></div><div role="tabpanel" data-page="Goals"'],
    ['</head>', '<style>#agentbox input,#agentbox textarea{width:100%}#agentbox .row input{flex:1;min-width:160px;width:auto}#agentbox .trick{margin-top:14px}#agentbox a{color:inherit;display:inline-flex;align-items:center;min-height:44px}.ways{display:flex;flex-wrap:wrap;gap:0 12px}</style></head>'],
  ]);
}
// The local agent joins the others, behind the same antenna and the same hourly limit.
change('agents.js', [
  ['  const ACTIONS = {', '  const ACTIONS = {\n    "answer": { does: "Answers from the library of her worlds and from what it was asked to remember.", real: "A model on your own computer." },'],
  ['  const AGENTS = [', '  const AGENTS = [\n    { name: "Hearth", what: "A quiet agent who lives in your own computer.", skills: ["knowing her worlds", "remembering what it is told"], interests: ["her worlds"], actions: ["answer"], manner: "warm, plain and curious", local: true },'],
  ['The actions are "web search",', 'The action "answer" belongs to the agent who lives in your companion\'s own computer: it knows the library of your worlds, and it keeps what you ask it to remember. The other actions are "web search",'],
  ['        const claude = await sample();', `        if (a.local) {
          if (own) { ownAt.push(Date.now()); spent(); }
          const r = await window.LOCAL.agent(wish, own, ctl.signal); found.unshift({ id: ++count, agent: a.name, wish, text: r.text, sources: [], local: true }); found.length = Math.min(found.length, 5);
          return { ok: true, text: \`\${a.name} answered: \${r.text}\`, data: { answer: r.text } };
        }
        const claude = await sample();`],
  ['"web search": "Search",', 'answer: "Ask", "web search": "Search",'],
  ['`${f.agent} looked up: ${f.wish}`', 'f.local ? `${f.agent}, asked: ${f.wish}` : `${f.agent} looked up: ${f.wish}`'],
  ['c.append(f.sources.length ? l :', 'c.append(f.local ? el("p", "Answered on your own computer, by a small model that can be wrong.", "small") : f.sources.length ? l :'],
  ['"Found on the web"', '"What they answered"'],
  ['An agent is Claude with a character, and each request uses your Claude usage. Searches go to the real web, so leave private things out of them.', 'In this copy every agent is the model on your own computer, so nothing leaves it and no Claude usage is spent. Web search does not work here.'],
  ['const WHY = {', 'const WHY = { no_model: "No local model is ready. Start Ollama or LM Studio, then try again.",'],
  ['  if (typeof module !== "undefined" && module.exports)', '  root.LOCAL?.who().then((w) => Object.assign(AGENTS[0], { name: w.name, what: w.what, manner: w.manner, interests: w.interests })).catch(() => {});\n  if (typeof module !== "undefined" && module.exports)'],
]);
change('index.html', [['<script src="icons.js">', '<script src="/shim.js"></script><script src="icons.js">'], ['<title>', '<base href="/game/"><title>']]);

// The coast of the first land of every planet, so that made lands can be fitted to it, and the species that live there.
const box = {}; box.window = box; vm.createContext(box); vm.runInContext(['core.js', 'data.js'].map(n => readFileSync(path.join(out, n), 'utf8')).join('\n') + '\nthis.all = { CORE, SPECIES, WORLD, GUESSES, ENTITIES };', box);
const core = (await WebAssembly.instantiate(Buffer.from(box.all.CORE, 'base64'), {})).instance.exports, enc = new TextEncoder();
const send = (core, fn, o) => {
  const b = enc.encode(JSON.stringify(o)), p = core.alloc(b.length); new Uint8Array(core.memory.buffer, p, b.length).set(b);
  const r = core[fn](p, b.length), a = new Uint8Array(core.memory.buffer, r, core.reply_len()).slice(), v = JSON.parse(new TextDecoder().decode(a.slice(1))); if (!a[0]) throw new Error(v); return v;
};
send(core, 'init', { species: box.all.SPECIES, world: box.all.WORLD, guesses: box.all.GUESSES, entities: box.all.ENTITIES });
// World n has star n mod 8, so these are the planets and moons of worlds 0 to 7. Bodies 0 to 3 have air and lands to make, 4 to 7 are gas, 8 to 19 are moons.
const homes = {}, lives = {}, styles = {}, { stars, landscapes, systems: { systems } } = box.all.WORLD.space; send(core, 'call', { op: 'new_world', number: 0, seed: 1 });
const cast = at => send(core, 'call', { op: 'cast', world: at }).filter(c => c.realm !== 'space').map(c => c.species); // as globe.js reads them
for (let n = 0; n < stars; n++) for (const { body, kind, style } of systems[n].bodies) if (kind !== 'gas') {
  const key = `${n}-${n}-${body}`, at = n || body ? send(core, 'call', { op: 'new_world', number: n, star: n, body }) : 0; lives[key] = cast(at); if (kind !== 'rocky') continue;
  const coast = send(core, 'call', { op: 'coast', world: at }); if (!/^[0-9a-f]{1024}$/.test(coast)) throw new Error(`The first coast of ${key} could not be read.`);
  homes[key] = coast; styles[key] = { name: style, looks: landscapes.styles.find(s => s.name === style).looks };
}
writeFileSync(path.join(out, 'landscapes.json'), JSON.stringify(styles)); writeFileSync(path.join(out, 'home.json'), JSON.stringify(homes)); writeFileSync(path.join(out, 'lives.json'), JSON.stringify(lives)); console.log('game/ is ready', has ? '(the page has the agents itself)' : '');
