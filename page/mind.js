// What she keeps in her head and in her strand: genes and achievements (progress.js), her two memories and her own thoughts (memory.js).
// The core tells what has happened; here it is counted. Nothing here draws the page: `show` gets what is new.
//   const mind = Mind({ call, world, state, sample, plan, may, show, think, where, landmark, music })     see app.js
//   mind.tick(quiet, paused)  once a second     mind.genes  the names she has     mind.told()  what goes to her model
window.Mind = ({ call, world, state, sample, plan, may, show, think, where, landmark, music, stories }) => {
  const data = { progress: PROGRESS_DATA, entities: ENTITIES, species: SPECIES, books: BOOKS_DATA, jam: JAM_DATA };
  const LINES = [...THOUGHT_LINES.lines, ...Orbit.lines]; let p = PROGRESS.make(data), m = MEMORY.make(WORLD.daughter.memory), t = THOUGHTS.make(WORLD.daughter.thoughts, LINES), setting = 'Now and then', given = '', settled = false, logWas = '', asking = false, close = {};
  const crystal = Object.fromEntries(SPECIES.species.map(s => [s.name, s.time_crystal.pattern]));
  const effects = () => PROGRESS_DATA.genes.filter(g => p.genes.includes(g.name)).map(g => g.effect);
  function give() { const w = world(), key = w.index + p.genes.join() + JSON.stringify(p.copies); if (key === given) return; given = key; call({ op: 'genes', world: w.index, effects: effects(), levels: Object.fromEntries(effects().filter(e => e.rule === 'plays').map(e => [e.instrument, p.level(e.instrument)])), names: p.genes, all: PROGRESS_DATA.genes.map(g => g.name), books: BOOKS_DATA.books.map(b => b.name) }) }
  const now = (e = {}) => { const s = state(), w = world(); return { time: s.time, place: where(), body: e.body || 'herself', map: `${w.number}-${w.star}-${w.body}`, zone: e.zone || s.her.zone || 'Liminal' } };
  const mapOf = () => { const w = world(), s = state(); return s.her.liminal ? `${w.number}-${w.star}-${s.her.liminal.name}` : `${w.number}-${w.star}-${w.body}-${w.section}` };
  const uses = name => { const s = SPECIES.species.find(s => s.name === name); return s ? `writes ${s.time_crystal.pattern}` : ENTITIES.materials.find(x => x.name === name)?.what || [...ENTITIES.fundamentals, ...ENTITIES.objects].find(x => x.name === name)?.actions?.[0]?.does };
  function keep(x) { const s = state(), h = s.her; for (const e of m.notice({ map: mapOf(), where: where(), cell: h.liminal ? null : h.p.map(Math.floor), uses: uses(x.name), ...x }, s.time, p.genes)) fire(e) }
  let fresh = [];
  const got = l => { fresh.push(...l) }, fire = e => got(p.fire({ ...now(e), ...e, body: e.body || 'herself' }, now(e)));

  // What a finished step leaves in her memory.
  function remembered(st, r, e) {
    const d = r.data || {}, name = d.name || e.step.thing_is || st.item || st.material;
    if (st.do === 'gather') keep({ what: 'source', name: typeof name === 'string' ? name : 'something', importance: 3, note: 'I gathered it here.', ready: state().time + 600 });
    else if (st.do === 'take') keep({ what: 'item', name, importance: 2, note: 'I found it here.' });
    else if (st.do === 'put') keep({ what: 'item', name, importance: 4, note: 'I left it here.' });
    else if (st.do === 'build' || st.do === 'refine') keep({ what: 'event', name: `Making ${/^[aeiou]/i.test(name) ? 'an' : 'a'} ${String(name).toLowerCase()}`, importance: 3 });
    else if (st.do === 'name') keep({ what: 'place', name: st.name, importance: 4, note: st.by === 'companion' ? 'My companion named it.' : 'I named it.' });
    else if (st.do === 'enter' && st.place === 'Portal') keep({ what: 'place', name: 'Portal', importance: 3, note: 'It leads into a Liminal space.' });
    else if (st.do === 'become') keep({ what: 'event', name: `Being a ${String(e.step.creature_is || 'creature').toLowerCase()}`, importance: 3 });
  }
  function happened(e) {
    if (e.event === 'step') {
      const st = e.step, n = now(e);
      got(p.step(st, e.result, { ...n, name_of: () => st.thing_is || null, food: e.result.data?.ate, native_pattern: crystal[e.body], parts_from: e.parts_from, zone_before: e.zone_before, space: !!state().her.orbit }));
      return remembered(st, e.result, e);
    }
    if (e.event === 'jam_says') return music(e.text);
    if (e.event === 'jam_bar') return got(p.bar(e, now(e)));
    if (e.event === 'full_band') return got(p.discover('Full band', now()));
    if (e.event === 'meets_same_creature') { keep({ what: 'creature', name: e.species, where: e.where, cell: e.cell, number: e.number, id: e.id, importance: SPECIES.species.find(s => s.name === e.species)?.invented ? 3 : 2 }) }
    if (e.event === 'followed_by') keep({ what: 'creature', name: e.species, did: 'followed', importance: 3, note: 'One came when I called.' });
    if (e.event === 'energy_empty') keep({ what: 'event', name: 'Running out of energy', importance: 4 });
    if (e.event === 'enters_liminal') { keep({ what: 'place', name: e.space, importance: 3 }); if (e.space === 'Sleep') for (const x of m.tick(state().time, p.genes, { asleep: true })) fire(x) }
    fire(e);
  }

  function tick(quiet, paused) {
    const s = state(), h = s.her, w = world(); give();
    for (const e of call({ op: 'happened', world: w.index })) happened(e);
    const log = JSON.stringify(h.log); if (log !== logWas) { logWas = log; got(p.log(Object.fromEntries(Object.entries(h.log).map(([k, v]) => [k.replace(/^book:/, 'item:'), v])), now())) }
    if (h.mother && !p.genes.includes('Astral Spirit Mother')) got(p.give('Astral Spirit Mother', { ...now(), time: h.mother.time, place: h.mother.place }));
    const mark = landmark(); if (mark && Math.hypot(...mark.p.map((v, i) => v - h.p[i])) < 12) { const id = mapOf() + mark.name; if (!marks.has(id)) { marks.add(id); keep({ what: 'place', name: mark.name[0].toUpperCase() + mark.name.slice(1), where: mark.where, cell: mark.p.map(Math.floor), importance: 4 }) } }
    for (const e of m.tick(s.time, p.genes)) fire(e);
    if (fresh.length) { const list = fresh; fresh = []; give(); if (settled) show(list); else show([], list.length) }
    settled = true;
    for (const g of PROGRESS_DATA.genes) if (g.test.count > 2 && g.test.count <= 20 && !p.genes.includes(g.name) && p.counts[g.name] === g.test.count - 1 && !close[g.name]) { close[g.name] = true; show([], 0, g.name) }
    if (!paused) aloud(quiet, now()), choose();
  }
  const marks = new Set();

  const about = n => ({ map: n.map, body: n.body === 'herself' ? null : n.body, zone: n.zone, memories: n.zone === 'Space' ? [] : m.show(n.time).long.concat(m.show(n.time).short), carries: state().her.bag.map(b => b.name) });
  async function aloud(quiet, n) {
    n.body = state().body_name || n.body; if (!t.due({ quiet, setting }) || asking) return; const up = n.zone === 'Space', words = may() && t.ask(about(n)), own = words && stories().her_stories.held.length ? words.replace('\nReply with', ' One of the four grows out of what you hold in her_stories, without naming the book.\nReply with') : words, q = own && up ? own + Orbit.ask : own;
    if (q) { asking = true; try { const s = await sample(); if (s) { plan(); t.keep(await s.json(`${q}\n\nWHAT YOU KNOW NOW\n${JSON.stringify({ ...(up ? { ...stories(), her_genes: p.genes, in_orbit: call({ op: 'look', world: world().index }).in_orbit } : told()), about: about(n) })}`, { cache: false }), about(n)) } } catch { } asking = false }
    const text = t.next(about(n)); if (text) think(text);
  }
  // When her long-term memory is full she chooses what to give up. Without an answer in 20 seconds a rule does.
  async function choose() {
    const q = m.question(state().time); if (!q || !may()) return; const s = await sample().catch(() => null); if (!s) return;
    try { plan(); for (const e of m.answer(await s.json(q.text, { cache: false }), state().time)) fire(e) } catch { }
  }
  const told = () => ({ her_memory: m.prompt(state().time), her_genes: p.genes, ...stories() });
  // What her model or her companion asks her to remember or to forget.
  function asked(a) {
    for (const x of [].concat(a?.remember || []).slice(0, 4)) { const name = String(x?.name || x || '').slice(0, 60); if (name) keep({ what: ['creature', 'source', 'item', 'place', 'event'].includes(x.what) ? x.what : 'companion', name, note: x.note, asked: true }) }
    for (const n of [].concat(a?.forget || []).slice(0, 4)) for (const x of m.find(n)) m.forget(x.id);
  }
  function read(genes, mind) {
    const g = genes && JSON.parse(genes), k = mind && JSON.parse(mind); if (g) { p = PROGRESS.make(data, g); settled = true; if (g.genes?.includes('Tide Eye') || g.counts?.['Tide Eye']?.n >= 60) p.give('Learn to Swim', { time: state()?.time ?? null }) } if (k) { m = MEMORY.make(WORLD.daughter.memory, k.m); t = THOUGHTS.make(WORLD.daughter.thoughts, LINES, k.t); setting = k.setting || setting; for (const x of k.marks || []) marks.add(x) }
    given = ''; logWas = ''; give();
  }
  return {
    tick, told, asked, read, give, happened, get genes() { return p.genes }, get counts() { return p.counts }, get copies() { return p.copies }, firsts: () => p.firsts(), list: k => p.list(k), memory: () => m.show(state().time), forget: id => m.forget(id), pin: (id, on) => m.pin(id, on, p.genes), find: n => m.find(n),
    act: n => got(p.act(n, now())), discover: n => got(p.discover(n, now())), fire, keep, add: a => { const g = effects().filter(e => e.attribute === a); return g.reduce((n, e) => n + e.add, 0) },
    genesText: () => JSON.stringify(p.save()), text: () => JSON.stringify({ m: m.save(), t: t.save(), setting, marks: [...marks].slice(-200) }), get setting() { return setting }, set setting(v) { setting = v },
  };
};
