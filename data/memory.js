/* Her short- and long-term memory, by daughter.memory in world.json, and when she thinks aloud, by daughter.thoughts.
   No page and no dependencies. All times are world time in seconds, except where it says real.

   const m = MEMORY.make(world.daughter.memory, saved)       saved is m.save() from the last visit, or nothing
   m.notice(thing, time, genes)   she notices something. genes is a list of the gene names she has.
       thing { what: 'creature'|'source'|'item'|'place'|'event'|'companion', name, map: 'id of the map or space', where: 'in words',
               number: 7, note, importance: 1..5, asked: true,      asked: her companion asked her to remember it
               cell: [x, y, depth], id: creature number, did: 'followed'|'fled'|'fought', ready: time a source refills, uses: 'what it gives' }
       cell, the exact number, times, id, did and uses are kept only with the gene that lets her; send them always.
       Seen again it updates what she has. Returns events, as tick does.
   m.tick(time, genes, { asleep, real })   call about once a second. Moves items on. Returns events for PROGRESS.fire:
       [{event:'stm_full'}, {event:'ltm_full'}, {event:'ltm_replaces', gave_up, kept}]
   m.question(real)               null, or { kept: [...], coming: [...], text } to put to her model, at most once in 60 real seconds
   m.answer(list, time)           her model's [{ "new": id, "give_up": id or null }]; null lets the new one go. Returns events.
                                  Without an answer in 20 real seconds tick decides by itself. Late answers do nothing.
   m.forget(id)  m.pin(id, true)  pin needs Oak Rings, 8 at most, and returns false if she cannot
   m.find(text)                   what she remembers with that name, newest first
   m.show(time)                   { short, long, short_places, long_places, stays } for DAUGHTER.view
   m.prompt(time)                 the same in short form for her model
   m.save()                       a plain object

   const t = THOUGHTS.make(world.daughter.thoughts, thoughts.lines, saved)
   t.due({ real, quiet, paused, setting })   true when it is time for one. quiet: seconds since anyone last spoke; setting 'Off', 'Now and then' or 'Often'
   t.keep(lines, now)             four lines from her model, kept while now.map and now.body stay the same
   t.next(now)                    the line to say, or null. now { map, body: 'Wolf' or null, zone: 'Sea', memories: m.show().long, carries: ['Lantern'] }
   t.ask(now)                     the request to her model for four lines, or null if she still has some */
const MEMORY = (() => {
  const many = n => n == null ? 'one' : n < 2 ? 'one' : n < 5 ? 'a few' : n < 10 ? 'several' : 'many';
  const keyOf = (x, faces) => [x.what, x.name, x.what === 'creature' ? (faces && x.id != null ? x.id : '') : x.map ?? ''].join('|').toLowerCase();
  const least = list => [...list].sort((a, b) => a.importance - b.importance || a.last_seen - b.last_seen || a.id - b.id)[0];

  function make(rules, saved) {
    const s = saved ? JSON.parse(JSON.stringify(saved)) : { next: 1, short: [], long: [], full: [false, false] };
    const STAY = rules.short_term.stays_seconds;
    let places = [rules.short_term.items, rules.long_term.items], asked = null, last = -Infinity;
    const sizes = genes => { places = ['stm_items', 'ltm_items'].map((r, k) => [rules.short_term.items, rules.long_term.items][k] + Object.entries(rules.genes).filter(([n, g]) => g.rule === r && genes.includes(n)).reduce((n, [, g]) => n + g.add, 0)) };
    const has = (genes, rule) => Object.entries(rules.genes).some(([n, g]) => g.rule === rule && genes.includes(n));
    const drop = x => { for (const l of [s.short, s.long]) { const i = l.indexOf(x); if (i >= 0) l.splice(i, 1) } };
    const waiting = t => s.short.filter(x => t - x.came >= STAY);
    // An event each time a memory becomes full, not for as long as it stays full.
    const fulls = () => ['stm_full', 'ltm_full'].flatMap((event, k) => { const f = [s.short, s.long][k].length >= places[k], was = s.full[k]; s.full[k] = f; return f && !was ? [{ event }] : [] });
    const across = x => { s.short.splice(s.short.indexOf(x), 1); s.long.push(x) };
    const swap = (fresh, old, out) => { drop(old); across(fresh); out.push({ event: 'ltm_replaces', gave_up: old.name, kept: fresh.name }) };

    function notice(x, time, genes = []) {
      sizes(genes);
      const faces = has(genes, 'memory_individuals'), key = keyOf(x, faces), old = [...s.short, ...s.long].find(m => m.key === key);
      const importance = x.asked ? 5 : Math.max(1, Math.min(5, Math.round(x.importance || 2)));
      const detail = {
        ...(x.cell && has(genes, 'memory_exact_place') ? { exact: x.cell } : {}),
        ...(x.number != null && has(genes, 'memory_exact_count') ? { count: x.number } : {}),
        ...(has(genes, 'memory_time') ? { knows_when: true, ...(x.ready != null ? { ready: x.ready } : {}) } : {}),
        ...(faces && x.id != null ? { creature: x.id, ...(x.did ? { did: x.did } : {}) } : {}),
        ...(x.uses && has(genes, 'memory_uses') ? { uses: x.uses } : {}),
      };
      if (old) {
        // What she could not make out this time is not known to be as it was.
        if (x.cell && !detail.exact) old.exact = null; if (x.number != null && detail.count == null) old.count = null;
        Object.assign(old, { last_seen: time, times_seen: old.times_seen + 1, where: x.where ?? old.where, map: x.map ?? old.map, importance: Math.max(old.importance, importance) }, x.number != null && { how_many: many(x.number) }, x.note && { note: String(x.note).slice(0, 80) }, detail);
        return [];
      }
      s.short.push({ id: s.next++, key, what: x.what, name: x.name, map: x.map ?? null, where: x.where || '', how_many: many(x.number), note: String(x.note || '').slice(0, 80), importance, first_seen: time, last_seen: time, times_seen: 1, came: time, exact: null, count: null, ...detail });
      const out = fulls();
      while (s.short.length > places[0]) s.short.splice(s.short.indexOf([...s.short].sort((a, b) => a.importance - b.importance || a.came - b.came || a.id - b.id)[0]), 1);
      return out;
    }

    // Memories of the same kind in the same place become one.
    function merge() {
      const seen = new Map();
      for (const x of [...s.long]) {
        const k = [x.what, x.name, x.map, x.where].join('|').toLowerCase(), y = seen.get(k); if (!y) { seen.set(k, x); continue }
        const [a, b] = x.pinned && !y.pinned ? [x, y] : [y, x], newer = a.last_seen >= b.last_seen ? a : b;
        Object.assign(a, { first_seen: Math.min(a.first_seen, b.first_seen), last_seen: newer.last_seen, times_seen: a.times_seen + b.times_seen, importance: Math.max(a.importance, b.importance), note: newer.note || a.note || b.note, exact: newer.exact, count: newer.count, how_many: newer.how_many });
        const who = [...new Set([a, b].flatMap(m => m.who || (m.creature != null ? [m.creature] : [])))];
        if (who.length > 1) { a.who = who; a.how_many = many(who.length); delete a.creature; delete a.did }
        seen.set(k, a); drop(b);
      }
    }

    function tick(time, genes = [], { asleep = false, real = Date.now() } = {}) {
      sizes(genes); const out = [];
      if (asleep && has(genes, 'memory_merge_in_sleep')) merge();
      for (const x of waiting(time)) if (s.long.length < places[1]) across(x);
      if (asked && real - asked.real >= 20000) { for (const id of asked.ids) settle(id, null, true, out); asked = null }
      return [...out, ...fulls()];
    }
    // One waiting item: give up the old one named, or let the new one go. byRule: nobody answered.
    function settle(id, giveUp, byRule, out) {
      const fresh = s.short.find(x => x.id === id); if (!fresh) return;
      if (s.long.length < places[1]) return across(fresh);
      const free = s.long.filter(x => !x.pinned), old = byRule ? least([...free, fresh]) : free.find(x => x.id === giveUp);
      if (!old || old === fresh) drop(fresh); else swap(fresh, old, out);
    }
    const line = x => ({ id: x.id, what: x.what, name: x.name, where: x.where, how_many: x.count ?? x.how_many, importance: x.importance, times_seen: x.times_seen, ...(x.note && { note: x.note }) });
    function question(time, real = Date.now()) {
      const w = waiting(time); if (asked || real - last < 60000 || !w.length || s.long.length < places[1]) return null;
      asked = { ids: w.map(x => x.id), real }; last = real;
      const kept = s.long.filter(x => !x.pinned).map(line), coming = w.map(line);
      return { kept, coming, text: `Your long-term memory is full. For each new memory, choose one old memory to give up for it, or let the new one go. Give up each old one only once. Reply with only JSON: [{"new": id, "give_up": id or null}, ...]\n\nNEW\n${JSON.stringify(coming)}\n\nOLD\n${JSON.stringify(kept)}` };
    }
    function answer(list, time) {
      if (!asked) return []; const out = [], ids = asked.ids; asked = null;
      const said = new Map((Array.isArray(list) ? list : []).filter(a => a && ids.includes(a.new)).map(a => [a.new, a.give_up]));
      // An answer that names no memory she has is no answer.
      for (const id of ids) { const g = said.get(id), real = g === null || s.long.some(x => x.id === g && !x.pinned); settle(id, g, !said.has(id) || !real, out) }
      return [...out, ...fulls()];
    }
    const ago = d => d < 90 ? 'just now' : d < 5400 ? `${Math.round(d / 60)} minutes ago` : `${Math.round(d / 3600)} hours ago`;
    const full = (x, t) => ({ ...line(x), how_many: x.how_many, count: x.count, exact: x.exact, note: x.note, pinned: !!x.pinned, left: Math.max(0, Math.round(STAY - (t - x.came))), first_seen: x.first_seen, last_seen: x.last_seen, map: x.map, ...(x.creature != null && { creature: x.creature, did: x.did }), ...(x.uses && { uses: x.uses }), ...(x.knows_when && { seen: ago(t - x.last_seen), ...(x.ready != null && { ready: x.ready <= t }) }) });
    const show = t => ({ short: s.short.map(x => full(x, t)), long: s.long.map(x => { const { left, ...f } = full(x, t); return f }), short_places: places[0], long_places: places[1], stays: STAY });
    const slim = x => Object.fromEntries(Object.entries(x).filter(([k, v]) => v != null && v !== '' && v !== false && !['id', 'first_seen', 'last_seen', 'left', 'map', 'count'].includes(k)).map(([k, v]) => k === 'how_many' && x.count != null ? [k, x.count] : [k, v]));
    return {
      notice, tick, question, answer, show, forget: id => { const x = [...s.short, ...s.long].find(x => x.id === id); if (x) drop(x); fulls(); return !!x },
      pin(id, on, genes = []) { const x = s.long.find(x => x.id === id); if (!x) return false; if (!on) { delete x.pinned; return true } const g = Object.entries(rules.genes).find(([n, g]) => g.rule === 'memory_pins' && genes.includes(n)); if (!g || (!x.pinned && s.long.filter(x => x.pinned).length >= g[1].count)) return false; return x.pinned = true },
      find: name => [...s.short, ...s.long].filter(x => x.name.toLowerCase() === String(name).toLowerCase()).sort((a, b) => b.last_seen - a.last_seen),
      prompt: t => { const v = show(t); return { short_term: v.short.map(slim), long_term: v.long.map(slim) } },
      save: () => JSON.parse(JSON.stringify(s)),
    };
  }
  return { make };
})();

const THOUGHTS = (() => {
  const SPACES = { Shore: 'Land', Treetops: 'Land', 'Deep dark': 'Sea', 'Thin air': 'Air' };
  function make(rules, lines, saved) {
    const said = new Set(saved?.said || []), rnd = Math.random; let mine = [], place = '', at = null, how = null;
    const key = now => `${now.map}|${now.body || ''}`, pick = l => l[Math.floor(rnd() * l.length)];
    const range = setting => setting === 'Often' ? [45, 120] : rules.every_seconds;
    const wait = (real, setting) => { const [a, b] = range(setting); how = setting; at = real + (a + rnd() * (b - a)) * 1000 };
    function due({ real = Date.now(), quiet = Infinity, paused = false, setting = 'Now and then' }) {
      if (setting === 'Off') { at = null; return false }
      if (at === null || how !== setting) { wait(real, setting); return false }
      if (paused || quiet < 30 || real < at) return false;
      wait(real, setting); return true;
    }
    const fit = now => {
      const mem = (now.memories || []).filter(m => ['creature', 'item', 'source', 'place'].includes(m.what) && m.where), out = [];
      const say = (l, k, v, more = {}) => out.push([l.text, Object.entries({ [k]: v, ...more }).reduce((t, [k, v]) => t.replaceAll(`{${k}}`, v), l.text)]);
      for (const l of lines) {
        if (l.when === 'in a body') { if (now.body) say(l, 'body', now.body.toLowerCase()) }
        else if (l.when === 'remembering') { if (mem.length) { const m = pick(mem); say(l, 'thing', m.name.toLowerCase(), { where: m.where }) } }
        else if (l.when === 'carrying something') { if (now.carries?.length) say(l, 'item', pick(now.carries)) }
        else if (l.when === 'anywhere' || l.when === now.zone || l.when === SPACES[now.zone]) out.push([l.text, l.text]);
      }
      return out.filter(([k]) => !said.has(k)).map(([k, t]) => [k, t.replace(/\b([Aa]) (?=[aeiou])/gi, '$1n ')]);
    };
    const short = t => typeof t === 'string' && t.trim() && t.trim().split(/\s+/).length <= 25 && !/\d+\s*,\s*\d+/.test(t);
    return {
      due,
      keep(list, now) { place = key(now); mine = (Array.isArray(list) ? list : []).filter(t => short(t) && !said.has(t.trim())).map(t => t.trim()).slice(0, 4) },
      next(now) {
        if (key(now) !== place) mine = [];
        let t = mine.shift(), k = t; if (!t) { const f = pick(fit(now)); if (!f) return null; [k, t] = f }
        said.add(k); return t;
      },
      ask(now) {
        if (key(now) === place && mine.length) return null;
        return `Think aloud as Daughter: four separate thoughts, each one or two sentences and at most 25 words. Each is about one of these: what is near, a memory, the body you are in, something you carry, a book you have read, an idea of what to do next, a question for your companion. Be curious, kind and funny now and then, and wise beyond your years. No lecture, no coordinates and no numbers for places. Do not repeat any of these: ${JSON.stringify([...said].slice(-20))}\nReply with only a JSON list of four strings.`;
      },
      save: () => ({ said: [...said].slice(-200) }),
    };
  }
  return { make };
})();
