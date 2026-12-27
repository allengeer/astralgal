/* Counts toward the genes she can gain and the achievements, by progress.json, and shows the banner. No dependencies.

   const p = PROGRESS.make({ progress, entities, species, books, jam }, saved)     the data files; books and jam (jam.json) may be left out
   p.fire({ event, ...fields })   something happened. Returns [{ kind: 'gene'|'item'|'action'|'discovery', name, title, line, image, color, letters }] for whatever is new.
   p.step(step, result, now)      the same for one finished step of a plan: it works out the action and the events by itself.
                                  now { time, place: 'in words', body: 'Bat' or 'herself', map: 'world-star-body', zone, name_of(id) → entity name,
                                  food: names eaten in this step, native_pattern, source_species and source_refilled for Gather, parts_from: [maps] for Build,
                                  space: true in Space, zone_before: the zone a portal was entered from }
   p.act(name, now)               an achievement of the kind action by its name in progress.json, such as 'Tune her eyes'
   p.item(name, now)              something entered her inventory, however it got there
   p.log(her.log)                 takes first items from the log the core keeps, {'item:Blade': [seen, had, built]}; cheap enough for every second
   p.give(name, now)              gives a gene without its test, for a gene she already has or a trial
   p.discover(name, now)          'A new land', 'The whole globe' or 'Full band'
   p.bar({ instrument, jam, zone, full }, now)    one bar of a jam in which she played at least one note: jam is any id for this jam, full is true with all six chairs
                                  taken. When she has played enough for it, a new copy of the instrument's gene goes in, and it is returned like any other gene
   p.level(instrument)            0 without its gene, then 1 to 5
   p.copies                       {gene: 1 to 5}, for the genes that can have copies; DAUGHTER.genes takes it as copies
   p.genes  p.counts              the names she has; {gene: how far she is}, as DAUGHTER.genes wants them
   p.firsts()                     { item: [n, all], action: [n, all], gene: [n, all], discovery: [n, all] } for DAUGHTER.view
   p.list(kind)                   every achievement of a kind, { name, title, line, got: null or { time, place, body } }
   p.effect(rule)                 the effects of the genes she has with that rule or attribute, such as p.effect('take_all_within') → [{ rule, radius: 4 }]
   p.save()                       a plain object

   Events with fields a step cannot tell are fired by the game. Put body: 'herself' or the species on every one:
     hears_companion_voice · followed_by {species} · followers_at_once {n} · seconds_in_body {n} · cells_travelled {n} · senses_species {species}
     reaches_zone {zone, map, time}, on every change of zone · reaches_body {body_id, star} · reaches_height {n} · hears_call {species} · speaks, when she says something to her companion · seconds_in_zone {zone, n} · uses_sense {sense, species} · energy_empty · holds_portions {item, n} · leaves_hurt_body_alive
     gathers_again_from_source · meets_same_creature {id} · enters_liminal {space} · finishes_task
     finishes_book {book} · stm_full, ltm_full, ltm_replaces, which come from memory.js

   const b = BANNER(element, { ms: 4000, shown: a => {} })     b.add(list) shows them one after another; b.busy() while one is up; b.remove() */
const PROGRESS = (() => {
  const HOLD = new Set(['followers_at_once', 'holds_portions', 'reaches_height']), EACH = { meets_same_creature: 'id' };
  const DISTINCT = { body: 'body_id' }; // a planet, not the creature she is in
  const NOT = new Set(['event', 'count', 'distinct', 'from', 'within_seconds', 'parts_from_maps', 'channel_hz_at_most', 'level_at_least', 'items']);
  const OWN = { move: 'Move', speed: 'Change speed', steer: 'Steer', open: 'Open a door', wait: 'Wait', sense: 'Sense', gather: 'Gather', collect: 'Gather', grind: 'Gather', 'look for': 'Look for', look_for: 'Look for', take: 'Take', put: 'Put down', look: 'Look at', build: 'Build', refine: 'Refine', place: 'Place', break: 'Strike a block', name: 'Name a place', command: 'Send a command', become: 'Become', return: 'Return', 'put on': 'Shed and put on', put_on: 'Shed and put on', write: 'Write a pattern', eat: 'Eat', say: 'Speak' };

  function make({ progress, entities, species, books, jam }, saved) {
    const s = saved ? JSON.parse(JSON.stringify(saved)) : { genes: [], counts: {}, got: {} };
    for (const k of ['item', 'action', 'gene', 'discovery']) s.got[k] ||= {}; s.copies ||= {}; s.played ||= {}; // a save from before the band

    const shelf = Array.isArray(books) ? books : books?.books || [], kinds = Object.fromEntries(progress.achievements.kinds.map(k => [k.kind, k])), all = { item: new Map(), action: new Map(), gene: new Map(), discovery: new Map() };
    for (const [k, list] of [['fundamental', entities.fundamentals], ['object', entities.objects], ['material', entities.materials], ['instrument', entities.instruments], ['ship', entities.ships], ['suit', entities.gear], ['book', shelf]]) for (const e of list || []) all.item.set(e.name, { line: e.what, image: e.image, level: e.level, color: e.status_color || e.color || null, sort: k });
    for (const [a, line] of Object.entries(kinds.action.own_actions)) all.action.set(a, { line: `She ${line}.` });
    for (const n of Object.values(species.verbs)) { all.action.set(all.action.has(n) ? n + ' (verb)' : n, { line: `She uses the verb ${n} in a body.`, verb: n }) }
    for (const e of [...entities.fundamentals, ...entities.objects, ...entities.instruments || [], ...entities.ships || [], ...entities.gear || []]) for (const a of e.actions || []) all.action.set(`${e.name}: ${a.name}`, { line: a.does, image: e.image, title: `${a.name} with ${e.name}` });
    for (const g of progress.genes) all.gene.set(g.name, { line: g.does, letters: g.code });
    for (const [n, line] of Object.entries(kinds.discovery?.items || {})) all.discovery.set(n, { line: line[0].toUpperCase() + line.slice(1) + '.' });
    const total = progress.achievements.counts, able = g => g.effect.copies > 1;
    const stamp = now => ({ time: now.time ?? null, place: now.place || '', body: now.body || 'herself' });
    const got = (kind, name, now) => {
      const a = all[kind].get(name); if (!a || s.got[kind][name]) return [];
      s.got[kind][name] = stamp(now); const word = a.title || name;
      return [{ kind, name, title: kind === 'discovery' ? name : kinds[kind].title.replace(/\{.*?\}/, word), line: a.line, image: a.image || null, color: a.color || null, letters: a.letters || null }];
    };
    const gain = (g, now) => { if (s.genes.includes(g.name)) return []; s.genes.push(g.name); s.counts[g.name] = { n: g.test.count }; if (able(g)) s.copies[g.name] ||= 1; return got('gene', g.name, now) };

    function counted(g, ev) { // true when this event finishes the gene's test
      const t = g.test, c = s.counts[g.name] ||= { n: 0 };
      if (t.from) { // from one zone to another, on one map, in time. She leaves the first zone at the moment she reaches the next.
        if (ev.zone === t.from) { c.left = null; c.map = ev.map; c.in = true; return false }
        if (c.in) { c.in = false; c.left = ev.time }
        if (ev.zone !== t.zone) return false;
        if (c.left == null || c.map !== ev.map || ev.time - c.left > t.within_seconds) return false;
        c.n = t.count; return true;
      }
      for (const [k, v] of Object.entries(t)) if (!NOT.has(k) && !(Array.isArray(v) ? v : [v]).includes(ev[k])) return false;
      if (t.parts_from_maps && new Set(ev.parts_from || []).size < t.parts_from_maps) return false;
      if (t.channel_hz_at_most && !(ev.channel <= t.channel_hz_at_most)) return false;
      if (t.level_at_least && !(ev.level >= t.level_at_least)) return false;
      if (t.items) { if (!t.items.includes(ev.item)) return false; c.seen ||= []; if (!c.seen.includes(ev.item)) c.seen.push(ev.item); c.n = c.seen.length }
      else if (t.distinct) { const v = ev[DISTINCT[t.distinct] || t.distinct]; if (v == null) return false; c.seen ||= []; if (!c.seen.includes(v)) c.seen.push(v); c.n = c.seen.length }
      else if (EACH[t.event]) { const id = ev[EACH[t.event]]; if (id == null) return false; c.each ||= {}; c.n = Math.max(c.n, c.each[id] = (c.each[id] || 0) + 1); const ids = Object.keys(c.each); if (ids.length > 300) delete c.each[ids.find(k => c.each[k] === 1) ?? ids[0]] }
      else if (HOLD.has(t.event)) c.n = Math.max(c.n, ev.n || 0);
      else c.n += ev.n ?? 1;
      return c.n >= t.count;
    }
    function fire(ev, now = ev) {
      const out = []; for (const g of progress.genes) if (g.test.event === ev.event && !s.genes.includes(g.name) && counted(g, ev)) out.push(...gain(g, now));
      return out;
    }
    const act = (name, now) => got('action', name, now);
    const item = (name, now = {}) => [...got('item', name, now), ...(all.item.has(name) ? fire({ ...now, event: 'gets_items', item: name }, now) : [])];

    function step(st, r, now) {
      if (!r?.ok || !st) return []; const body = now.body || 'herself', at = { ...now, body }, out = [], ev = (event, f = {}) => out.push(...fire({ ...at, event, ...f }, at));
      const named = v => all.item.has(v) ? v : now.name_of?.(v) || null, d = r.data || {}, what = st.do, thing = d.name || named(st.item);
      const mine = OWN[what] || Object.keys(kinds.action.own_actions).find(a => a.toLowerCase() === what); if (mine) out.push(...act(mine, at));
      if (what === 'move' && now.space && st.speed != null) out.push(...act('Change speed', at));
      if (what === 'enter' && st.place === 'Portal') { out.push(...act('Enter a portal', at)); ev('enters_portal', { zone: now.zone_before || now.zone }) }
      if (what === 'gather' || what === 'collect' || what === 'grind') { const n = thing || named(st.item) || st.item; ev('gathers', { item: n }); if (now.source_species) ev('gathers_from_species', { species: now.source_species }); if (now.source_refilled) ev('gathers_again_from_source') }
      if (what === 'build') ev('builds_new_object', { name: d.name || st.name, parts_from: now.parts_from, level: all.item.get(d.name)?.level || 0 });
      if (what === 'refine') ev('refines', { item: d.name || st.material });
      if (what === 'place') ev('places_block');
      if (what === 'write') ev('writes_pattern', { pattern: st.pattern || now.native_pattern });
      if (what === 'eat') for (const food of [].concat(now.food || [])) ev('eats', { food });
      if (what === 'name') ev('names_place');
      if (what === 'command') ev('sends_command', { channel: st.channel });
      if (what === 'act') { const v = [...all.action].find(([, a]) => a.verb === st.verb); if (v) out.push(...act(v[0], at)); ev('uses_verb', { verb: st.verb }) }
      if (what === 'use') {
        const n = named(st.item), a = st.action || (entities.fundamentals.find(e => e.name === n) || entities.objects.find(e => e.name === n) || [...entities.instruments || [], ...entities.ships || [], ...entities.gear || []].find(e => e.name === n))?.actions?.[0]?.name;
        if (a === 'Read' || a === 'Read aloud' || a === 'Write') out.push(...act(a, at)); else if (n) { out.push(...act(`${n}: ${a}`, at)); ev('uses_entity_action', { name: n }) }
      }
      return out;
    }
    const plays = instrument => progress.genes.find(g => g.effect.rule === 'plays' && g.effect.instrument === instrument), level = i => { const g = plays(i); return g && s.genes.includes(g.name) ? s.copies[g.name] || 1 : 0 };
    function bar({ instrument, jam: id, zone, full }, now = {}) {
      const g = plays(instrument), n = level(instrument); if (!n) return []; const d = s.played[instrument] ||= { bars: 0, bars_full_band: 0, jams: [], zones: [] };
      d.bars++; if (full) d.bars_full_band++; for (const [k, v, most] of [['jams', id, 3], ['zones', zone, 5]]) if (v != null && !d[k].includes(v) && d[k].length < most) d[k].push(v);
      const L = jam?.levels.find(l => l.level === n + 1); if (!L || n >= g.effect.copies || d.bars < L.bars || d.bars_full_band < (L.bars_full_band || 0) || d.jams.length < (L.jams || 0) || d.zones.length < (L.zones || 0)) return [];
      s.copies[g.name] = n + 1; return [{ kind: 'gene', name: g.name, title: `${g.name}, copy ${n + 1}`, line: `She plays the ${instrument} at level ${n + 1} now.`, image: null, color: null, letters: g.code }];
    }
    const log = (l, now = {}) => Object.entries(l || {}).flatMap(([k, [, had, built]]) => { const i = k.indexOf(':'), kind = k.slice(0, i), t = had ?? built; return (kind === 'item' || kind === 'material') && t != null ? item(k.slice(i + 1), { ...now, time: t }) : [] });
    return {
      fire, step, item, act, log, bar, level, discover: (name, now = {}) => got('discovery', name, now), give: (name, now = {}) => { const g = progress.genes.find(g => g.name === name); return g ? gain(g, now) : [] },
      get genes() { return [...s.genes] },
      get copies() { return { ...s.copies } },
      get counts() { return Object.fromEntries(progress.genes.map(g => [g.name, Math.min(Math.floor(s.counts[g.name]?.n || 0), g.test.count)])) },
      firsts: () => Object.fromEntries(Object.keys(all).map(k => [k, [Object.keys(s.got[k]).length, total[k]]])),
      list: kind => [...all[kind]].map(([name, a]) => ({ name, title: kind === 'discovery' ? name : kinds[kind].title.replace(/\{.*?\}/, a.title || name), line: a.line, image: a.image || null, color: a.color || null, got: s.got[kind][name] || null })),
      effect: rule => progress.genes.filter(g => s.genes.includes(g.name) && (g.effect.rule === rule || g.effect.attribute === rule)).map(g => g.effect),
      save: () => JSON.parse(JSON.stringify(s)),
    };
  }
  return { make };
})();

const BANNER = (element, { ms = 4000, shown } = {}) => {
  const css = `.pr-b{position:absolute;left:50%;top:14px;transform:translate(-50%,-14px);opacity:0;visibility:hidden;transition:transform .25s,opacity .25s,visibility .25s;z-index:30;display:flex;gap:12px;align-items:center;box-sizing:border-box;width:max-content;max-width:min(440px,calc(100% - 24px));padding:10px 16px 10px 12px;border-radius:12px;background:#1b0b2e;color:#f6efff;border:1px solid #6d4a9c;box-shadow:0 6px 24px #0007;font:14px/1.35 system-ui,sans-serif;pointer-events:none}
.pr-b.on{transform:translate(-50%,0);opacity:1;visibility:visible}.pr-b i{flex:none;width:44px;height:44px;display:grid;place-items:center;font-style:normal;color:#d9b8ff}.pr-b i svg{width:44px;height:44px}.pr-b b{display:block;font-size:15px}.pr-b span{display:block;opacity:.85;overflow-wrap:anywhere}@media(prefers-reduced-motion:reduce){.pr-b{transition:none}}`;
  const style = document.createElement('style'); style.textContent = css; const box = document.createElement('div'); box.className = 'pr-b'; box.setAttribute('role', 'status'); element.append(style, box);
  const HUE = { A: '#ffd23f', C: '#ff8fc4', G: '#7fd65f', T: '#7cc0f5' }, STAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 3l2.7 5.8 6.3.7-4.700 4.300 1.300 6.200L12 16.900 6.400 20l1.300-6.200L3 9.500l6.300-.7z"/></svg>';
  const strand = l => `<svg viewBox="0 0 44 44" fill="none" stroke-width="4" stroke-linecap="round">${[...l].map((c, i) => `<path stroke="${HUE[c]}" d="M${6 + i * 6.4} ${22 - 12 * Math.sin(i * .9 + .6)}V${22 + 12 * Math.sin(i * .9 + .6)}"/>`).join('')}</svg>`;
  const queue = []; let timer = null;
  const next = () => {
    const a = queue.shift(); if (!a) { timer = null; return }
    const pic = document.createElement('i'), text = document.createElement('div'), t = document.createElement('b'), l = document.createElement('span');
    pic.innerHTML = a.letters ? strand(a.letters) : a.image || STAR; pic.setAttribute('aria-hidden', 'true'); if (a.color) pic.style.color = a.color; t.textContent = a.title; l.textContent = a.line; text.append(t, l); box.replaceChildren(pic, text); box.classList.add('on'); shown?.(a);
    timer = setTimeout(() => { box.classList.remove('on'); timer = setTimeout(next, 300) }, ms);
  };
  return { add(list) { queue.push(...[].concat(list)); if (!timer) next() }, busy: () => !!timer, remove() { clearTimeout(timer); box.remove(); style.remove() } };
};
