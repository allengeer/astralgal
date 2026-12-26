// The Minds page: the mind of one animal, and the minds that the player makes. The simulator (core/src/psyche.rs, mind.rs) decides everything.
const Psyches = ({ call, state, world, animals, data, letters, picked, items, materials, zones, spots, el, button, save, show }) => {
  const LIB = Object.fromEntries(data.actions.map(m => [m.name, m])), SVG = 'http://www.w3.org/2000/svg', cap = s => s && s[0].toUpperCase() + s.slice(1);
  let box = null, live = null, tools = null, mine = null, maker = null, many = null, shownMany = '', M = { mind: '', n: {} }, who = null, at = -1, part = null, now = null, shownLive = '', shownTools = '', note = '', made = [], F = null;
  const all = () => [...data.psyches, ...made.filter(m => !m.bad).map(m => m.psyche)], find = id => all().find(m => m.id === id);
  const ask = q => call({ op: 'psyche', world: world(), id: who, ...q });
  const tint = (k, n) => n === 2 ? ['#8fd6a8', '#f0637a'][k] : `hsl(${(k * 360 / Math.max(n, 5) + 265) % 360} 72% 74%)`;
  const row = (...x) => { const d = el('div', null, 'row'); d.append(...x); return d }, field = (label, x) => { const l = el('label', null, 'ask'); l.append(el('span', label), x); return l };
  const pick = (label, list, value, set) => { const s = el('select'); s.setAttribute('aria-label', label); for (const [t, v] of list) s.append(new Option(t, v)); s.value = value ?? ''; if (s.selectedIndex < 0) s.selectedIndex = 0; s.onchange = () => set?.(s.value); return s };
  const fold = (title, ...x) => { const d = el('details'); d.append(el('summary', title), ...x); return d };
  const input = (label, value, most, set) => { const i = el('input'); i.value = value; i.maxLength = most; i.setAttribute('aria-label', label); i.onkeydown = e => { e.stopPropagation(); if (e.key === 'Escape') i.blur() }; if (set) i.oninput = () => set(i.value); return i };

  // ---- genes and words ----
  const GENE = b => ({ GCG: () => { const v = letters.verbs[b.slice(3)], c = CODE[b]; return c && c !== v ? `${v} (${c})` : v }, AGA: () => `${letters.senses[b.slice(3, 5)]}, ${letters.focus[b[5]]}` })[b.slice(0, 3)]?.() || b;
  const fits = (pattern, b) => b.length === 6 && b.startsWith(pattern.slice(0, 3)) && [...pattern].every((c, i) => c === 'N' && i > 2 || c === b[i]);
  // The strand starts with the zone and the species, and ends with the offspring number and, but for a male, one block more.
  function genesOf(id) {
    const c = call({ op: 'inspect', world: world(), id }), s = c.strand.map(b => b.replace(/[()]/g, '')).filter(b => !b.includes('Fe'));
    return [...new Set(s.slice(2, c.sex === 'male' ? -1 : -2).filter(b => /^(GCG|AGA)/.test(b)))];
  }
  const COMMANDS = data.commands || [], CODE = Object.fromEntries(COMMANDS.map(n => [LIB[n].gene, n]));
  const reads = (s, have) => s.genome ? have.filter(b => s.genome.split(' ').some(p => fits(p, b))) : have;
  const goesFar = m => m.steps.some(s => ['go', 'away', 'circle', 'between', 'roam', 'strike', 'ram', 'follow', 'search', 'collect', 'take', 'put'].some(k => k in s));
  const usable = (m, have) => m.gene.split(' ').some(p => have.some(b => fits(p, b))) && (!goesFar(m) || have.some(b => fits('GCGTNN', b)));
  const allowed = have => { const can = Object.values(LIB).filter(m => usable(m, have)).map(m => m.name).sort(); return [...COMMANDS.filter(n => can.includes(n)), ...can.filter(n => !COMMANDS.includes(n))] };
  // A command can be about somebody or something. It is written as "Collect: Wood", and an action with no aim is only its name.
  const base = a => a.split(': ')[0], aimOf = a => a.split(': ').slice(1).join(': ');
  const kinds = () => letters.species.map(s => s.name).sort();
  const AIMS = { Collect: () => [['whatever is nearest', ''], ...items()], Take: () => [['whatever lies there', ''], ...new Set([...items(), ...materials()])], Put: () => [['where its work began', ''], ['Daughter', 'daughter'], ...spots(), ...kinds()], Search: () => [...new Set([...items(), ...zones, ...kinds()])], Follow: () => [['one of its kind', ''], ['Daughter', 'daughter'], ...kinds()] };
  const aims = n => !COMMANDS.includes(n) ? null : (AIMS[n] || (() => [['its usual prey', ''], ...kinds()]))().map(o => Array.isArray(o) ? o : [o, o]);
  const label = (n, aim) => aim ? `${n}: ${aim}` : n, usual = n => { const l = aims(n); return label(n, l ? l[0][1] : '') };
  // The move as it goes into a mind. One that is told whom to go for does not wait until it is hungry.
  function moveOf(a, names) {
    const m = suited(LIB[base(a)], names), aim = aimOf(a); if (!aim) return m;
    return { ...m, name: a, aim, ...(['Stalk', 'Trap', 'Charge', 'Attack'].includes(base(a)) ? { when: { prey_within: m.when.prey_within || 12 } } : {}) };
  }
  // A move that calls a segment this mind does not have calls all of them.
  const suited = (m, names) => JSON.parse(JSON.stringify(m), (k, v) => (k === 'call' || k === 'called') && !names.includes(v) ? 'all' : v);
  const long = s => s >= 120 ? +(s / 60).toFixed(1) + ' minutes' : s === 1 ? '1 second' : s + ' seconds', pct = x => Math.round(x * 100) + '%';
  const SAY = { age: s => `it is ${long(s)} old`, stage_for: s => `this has lasted ${long(s)}`, lead_for: s => `the same one has led for ${long(s)}`, deaths: n => n === 1 ? 'it has been killed once and got up' : `it has been killed ${n} times and got up`, died_within: s => `it was killed in the last ${long(s)}`, hurt_within: s => `it lost iron in the last ${long(s)}`, safe_for: s => `it has lost no iron for ${long(s)}`,
    fed_within: s => `it ate in the last ${long(s)}`, energy_below: x => `its energy is under ${pct(x)}`, energy_above: x => `its energy is ${pct(x)} or more`, trapped: x => x ? 'it is trapped' : 'it is free', carries: x => x ? 'it carries something' : 'it carries nothing', full: x => x ? 'it can carry no more' : 'it can carry more', night: x => x ? 'it is night' : 'it is day', prey_within: d => `prey is within ${d} cells`, her_within: d => `Daughter is within ${d} cells`, kin: k => `${k.count === 1 ? 'another' : k.count + ' others'} of its kind within ${k.within} cells`,
    hurt_kin_within: d => `one of its kind was hurt within ${d} cells`, trapped_kin_within: d => `one of its kind is trapped within ${d} cells`, hungry_kin_within: d => `one of its kind is hungry within ${d} cells`, group: n => n ? `${n} others of this mind are with it` : '', lead_shared: () => 'another in its group is led by the same segment', nobody_leads: s => `nobody in its group is led by ${s}`, called: s => s === 'all' ? 'all are called' : `${s} is called`,
    knows: k => `it remembers ${{ fed_place: 'where it ate', told_place: 'a place it was told of', hurt_place: 'where it was hurt' }[k] || k}`, chance_per_minute: p => `by chance, about ${p} times a minute` };
  const words = w => Object.entries(w).map(([k, v]) => k === 'any' ? (v.length > 1 ? 'either ' : '') + v.map(words).join(', or ') : SAY[k] ? SAY[k](v) : k.replace(/_/g, ' ')).filter(Boolean).join(', and ');
  const goes = g => g.stage ? `it goes to the stage ${g.stage}` : g.lead ? `${g.lead} leads` : g.along ? `the lead moves along “${g.along}”` : 'it takes a segment that nobody in its group has';

  // ---- the mind of one animal ----
  function choose() { // the one that is picked, or the nearest whose mind can split
    if (at !== world()) { at = world(); who = null }
    const list = animals().sort((a, b) => a.far - b.far); if (who !== null && list.some(a => a.id === who)) return list;
    who = list.find(a => a.id === picked())?.id ?? list.find(a => Object.values(data.of_species).some(l => l.includes(a.species)))?.id ?? list[0]?.id ?? null; part = null; return list;
  }
  function picture(m, s) {
    const n = m.segments.length, g = document.createElementNS(SVG, 'svg'), cx = 210, cy = n < 3 ? 95 : 165, R = n === 1 ? 0 : n === 2 ? 95 : 112, r = n > 12 ? 15 : n > 6 ? 22 : 34, whole = s.whole || !s.lead;
    const put = (tag, o, text) => { const x = document.createElementNS(SVG, tag); for (const k in o) x.setAttribute(k, o[k]); if (text) x.textContent = text; g.append(x); return x };
    const spot = k => { const a = -Math.PI / 2 + (n === 2 ? -Math.PI / 2 : 0) + k * 2 * Math.PI / n; return [cx + R * Math.cos(a), cy + R * Math.sin(a)] }, seg = x => m.segments.findIndex(q => q.name === x);
    g.setAttribute('viewBox', `0 0 420 ${n < 3 ? 190 : 340}`); g.setAttribute('role', 'img'); g.setAttribute('aria-label', whole ? `${m.name}, still whole` : `${m.name}. ${s.lead} leads`);
    for (const l of m.links || []) { const a = seg(l.from), b = seg(l.to), hot = !whole && l.from === s.lead; put('line', { x1: spot(a)[0], y1: spot(a)[1], x2: spot(b)[0], y2: spot(b)[1], stroke: hot ? 'var(--ink)' : '#b9adc5', 'stroke-width': hot ? 3 : 1.5, opacity: whole ? .4 : 1, ...(l.kind === 'star' ? { 'stroke-dasharray': '6 5' } : {}) }) }
    m.segments.forEach((q, k) => {
      const [x, y] = spot(k), lead = !whole && q.name === s.lead, up = !whole && s.awake.includes(q.name), rr = lead ? r * 1.2 : r;
      if (lead) put('circle', { cx: x, cy: y, r: rr + 6, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3 });
      put('circle', { cx: x, cy: y, r: rr, fill: 'var(--paper)' }); const c = put('circle', { cx: x, cy: y, r: rr, fill: tint(k, n), opacity: lead ? 1 : up ? .75 : .35, class: 'seg' }); c.onclick = () => open(q.name);
      put('text', { x, y: y + 5, 'font-size': n > 12 ? 12 : 13 }, n > 12 ? k + 1 : `${q.hz} Hz`); if (n < 7) put('text', { x, y: y + rr + 22, 'font-size': 14, 'font-weight': lead ? 650 : 400, class: 'halo' }, q.name.length > 15 ? q.name.slice(0, 14) + '…' : q.name);
    });
    if (whole && n > 1) { put('circle', { cx, cy, r: 40, fill: 'var(--ink)' }); put('text', { x: cx, y: cy + 5, 'font-size': 15, 'font-weight': 650, style: 'fill:var(--paper)' }, 'Whole') }
    return g;
  }
  function drawLive(fresh) {
    const s = now, m = find(s.id), key = JSON.stringify([who, s.id, s.stage, s.lead, s.times_killed, s.doing, s.awake, s.carries, s.said?.map(x => [x.text, x.from, x.to]), Math.floor((s.said?.at(-1)?.seconds_ago ?? 0) / 10)]);
    if (!fresh && key === shownLive) return; shownLive = key; const out = [el('h3', s.mind)];
    if (m) out.push(picture(m, s));
    const killed = s.times_killed ? ` It has been killed ${s.times_killed === 1 ? 'once' : s.times_killed + ' times'} and got up again.` : '';
    out.push(el('p', (s.segments < 2 ? 'One awareness that never splits.' : s.whole ? `Still whole. It can split into ${s.segments}.` : `${s.lead} leads now.`) + (s.doing ? ` It is doing this: ${s.doing.move.toLowerCase()}${s.doing.joined ? ', with others of its mind' : ''}.` : '') + (s.carries?.length ? ` It carries ${s.carries.join(', ')}.` : '') + killed));
    const said = (s.said || []).slice(-3); if (said.length) { const ul = el('ul', null, 'voices'); for (const x of said) { const li = el('li', `“${x.text}”`); li.append(el('span', `${x.from || (x.by ? 'Another animal' : 'You')} to ${x.to === 'all' ? 'all' : x.to}, ${x.hz} Hz. ${x.heard_by.length ? `Heard by ${x.heard_by.length > 4 ? x.heard_by.length + ' segments' : x.heard_by.join(', ')}.` : s.whole ? 'The whole animal hears it.' : 'Nobody inside heard it.'}`, 'small')); ul.append(li) } out.push(ul) }
    live.replaceChildren(...out);
  }
  const act = (q, done) => { try { now = ask(q); note = done || ''; save() } catch (e) { note = cap(String(e.message || e)) + '.' } draw(true) };
  function open(name) { part = part === name ? null : name; draw(true) }
  function drawTools(fresh, list) {
    const s = now, m = find(s.id), name = `${list.find(a => a.id === who).species} ${who}`, have = genesOf(who), key = JSON.stringify([who, s.id, s.stage, s.lead, part, s.moves, s.saved_moves, note, have, made.length]);
    if (!fresh && (key === shownTools || tools.contains(document.activeElement) && document.activeElement.matches('input,select'))) return; shownTools = key;
    const was = [...tools.querySelectorAll('details')].map(d => d.open), typed = tools.querySelector('input')?.value, whom = tools.querySelector('select[aria-label="To whom"]')?.value, out = [], names = m ? m.segments.map(x => x.name) : [], split = m && !s.whole && names.length > 1;
    if (m && names.length > 1) {
      const chips = row(...m.segments.map((x, k) => { const b = button(x.name, () => open(x.name)); b.prepend(Object.assign(el('i'), { style: `background:${tint(k, names.length)}` })); b.setAttribute('aria-pressed', part === x.name); return b })); chips.classList.add('parts'); out.push(chips);
      const x = m.segments.find(q => q.name === part);
      if (x) {
        const a = x.attributes || {}, read = reads(x, have), rest = have.filter(b => !read.includes(b)), can = (x.actions || []).filter(n => { const v = m.moves.find(q => q.name === n); return v && usable(v, read) }), d = el('div', null, 'partcard'), dl = el('dl');
        const at = [a.retain_memories === false ? 'does not take over memories' : 'retains memories', rest.length ? 'reads part of the genome' : 'reads the whole genome', a.pack && 'pack behavior', a.obeys === false && 'does not obey Daughter', a.hidden_from?.length && 'hidden from ' + (a.hidden_from.length > 3 ? 'the others' : a.hidden_from.join(', ')), a.eats_below && `eats under ${pct(a.eats_below)} energy`].filter(Boolean).join('; ');
        for (const [t, v] of [['Reads', read.map(GENE).join('; ') || 'nothing'], rest.length && ['Leaves out', rest.map(GENE).join('; ')], ['Actions', can.join(', ') || 'none with these genes'], ['Nature', at]].filter(Boolean)) dl.append(el('dt', t), el('dd', v));
        const go = button(s.lead === x.name ? 'It leads now' : 'Call it forward', () => act({ call: x.name }, `${x.name} was called.`), !s.awake?.includes(x.name) || s.lead === x.name); go.className = 'go';
        d.append(el('b', x.name), ...(x.what ? [el('p', x.what)] : []), dl, go, ...(s.awake?.includes(x.name) ? [] : [el('p', s.whole ? 'It cannot be called while the mind is whole.' : 'It is not awake now.', 'small')])); out.push(d);
      }
    }
    const to = pick('To whom', [[`All, ${m?.broadcast_hz ?? 8} Hz`, ''], ...(split ? m.segments.filter(x => s.awake.includes(x.name)).map(x => [`${x.name}, ${x.hz} Hz`, x.name]) : [])], whom), text = input('What you say', typed ?? '', 80), say = () => { const t = text.value.trim(); if (!t) return; const n = to.value; text.value = ''; text.blur(); act(n ? { call: n, say: t } : { say: t }) };
    text.placeholder = 'Who is there?'; text.addEventListener('keydown', e => { if (e.key === 'Enter') say() }); const talk = row(to, text, button('Say', say)); talk.classList.add('say');
    out.push(el('h3', 'Speak to it'), talk); if (split) out.push(el('p', 'All of them hear the shared channel. One you speak to on its own channel comes forward and leads.', 'small'));
    const free = allowed(have).filter(n => aims(n) || !(s.saved_moves || []).includes(n)), mv = pick('A move to save', free.map(n => [n, n])), whose = el('span'), aim = () => { const l = aims(mv.value); whose.replaceChildren(...(l ? [pick('What it is about', l)] : [])) }, chosen = () => label(mv.value, whose.firstChild?.value);
    out.push(el('h3', 'Its moves'), el('p', s.moves?.length ? `It can do now: ${[...new Set(s.moves)].join(', ')}.` : 'It has no moves of its own now.'));
    for (const n of s.saved_moves || []) { const b = button('Forget', () => act({ forget: n }, `${n} was forgotten.`)); b.setAttribute('aria-label', `Forget ${n}`); const r = row(el('span', `${n}, saved`), b); r.classList.add('saved'); out.push(r) }
    if (free.length) { const about = el('p', LIB[mv.value].what, 'small'); aim(); mv.onchange = () => { about.textContent = LIB[mv.value].what; aim() }; out.push(row(mv, whose, button('Save this move', () => act({ save: moveOf(chosen(), names) }, `${chosen()} was saved. Any segment that reads its gene can use it.`), (s.saved_moves || []).length >= 8)), about) } else out.push(el('p', 'Its genes allow no more moves.', 'small'));
    const other = pick('Another mind', all().filter(x => x.id !== s.id).map(x => [x.name, x.id])); out.push(fold('Give it another mind', el('p', `${name} starts afresh with it. What its segments remember and the moves you saved are lost.`, 'small'), row(other, button('Give it this mind', () => { part = null; act({ mind: other.value }, `${name} has another mind now.`) }))));
    if (m?.triggers?.length) { const ol = el('ol', null, 'whens'); for (const t of m.triggers) { const li = el('li'), if_ = words(t.when); li.append(el('b', t.name + '. '), `${t.from ? `While ${t.from.join(' or ')} ${t.from.length > 1 ? 'lead' : 'leads'}, when` : 'When'} ${if_ || 'nothing else does'}, ${goes(t.go)}.`); ol.append(li) } out.push(fold('When it changes', ol)) }
    tools.replaceChildren(...out); [...tools.querySelectorAll('details')].forEach((d, i) => { d.open = !!was[i] });
    const p = el('p', note); p.setAttribute('role', 'status'); if (note) tools.prepend(p);
  }

  // ---- making one ----
  const fresh = k => ({ name: 'Part ' + (k + 1), off: [], acts: [], mem: true, pack: false, hid: false, obeys: true });
  const blank = () => ({ id: null, name: 'My mind', n: 3, min: 20, die: 1, turn: 60, hurt: '', pair: 1, segs: [], species: '', genes: [] });
  const left = s => F.genes.filter(b => !s.off.includes(b));
  function build() {
    const l = F.segs.slice(0, F.n), n = l.length, called = l.map(s => s.name.trim()), any = [F.min && { age: F.min * 60 }, F.die && { deaths: F.die }].filter(Boolean), split = n > 1 && any.length, tr = [];
    if (split) tr.push({ name: 'The split', in: ['Whole'], when: { any }, go: { stage: 'Split' } });
    if (n > 1 && F.hurt !== '' && l[F.hurt]) tr.push({ name: 'Hurt', when: { hurt_within: 3 }, go: { lead: called[F.hurt] } });
    if (n > 1 && F.turn) tr.push({ name: 'Next', when: { lead_for: F.turn }, go: { along: 'next' } });
    const used = s => { const can = allowed(left(s)); return s.acts.filter(a => can.includes(base(a))) }, part = s => s.off.some(b => F.genes.includes(b));
    return { id: F.id || 'made-' + Date.now().toString(36), name: F.name.trim(), what: 'You made it.', broadcast_hz: 8, segments: l.map((s, k) => ({ name: called[k], hz: k < 7 ? k + 1 : k + 2, genome: part(s) ? left(s).join(' ') : '', actions: used(s), attributes: { retain_memories: s.mem, retain_genome: !part(s), pack: s.pack, obeys: s.obeys, hidden_from: s.hid ? called.filter((_, j) => j !== k) : [] } })),
      stages: split ? [{ name: 'Whole' }, { name: 'Split', awake: called }] : [{ name: 'Split', awake: called }], links: n > 1 ? called.map((a, k) => ({ from: a, to: called[(k + 1) % n], kind: 'next' })) : [], triggers: tr, moves: [...new Set(l.flatMap(used))].map(a => moveOf(a, called)), ...(F.pair ? { pair: { within: 16, most: F.pair } } : {}) };
  }
  function keepIt(give, say) {
    const p = build(); if (!p.name) return say('It needs a name.'); if (all().some(m => m.name.toLowerCase() === p.name.toLowerCase() && m.id !== p.id)) return say(`There is a mind called ${p.name} already.`);
    if (p.segments.some(s => !s.name)) return say('Each segment needs a name.'); const twin = p.segments.find((s, k) => p.segments.findIndex(x => x.name === s.name) < k); if (twin) return say(`Two segments are called ${twin.name}. Give each a name of its own.`);
    try { call({ op: 'psyche_make', psyche: p }) } catch (e) { return say(cap(String(e.message || e)) + '.') }
    const x = { psyche: p, form: { ...JSON.parse(JSON.stringify(F)), id: p.id } }, k = made.findIndex(m => m.psyche.id === p.id); if (k < 0) made.push(x); else made[k] = x;
    F.id = p.id; note = ''; save(); drawMine(); if (give && who !== null) { part = null; act({ mind: p.id }, `It has the mind ${p.name} now.`); box.scrollIntoView({ block: 'start' }) } else draw(true); M.mind = p.id; M.said = ''; drawMany(true); drawMaker(true); const told = maker.querySelector('[role=status]'); if (told) told.textContent = `${p.name} is saved.${give ? '' : ' You can give it to any number of animals above.'}`;
  }
  function segment(k) {
    const s = F.segs[k], d = el('details', null, 'making'), sum = el('summary'), body = el('div'), tick = (label, on, set) => { const l = el('label', null, 'tick'), i = el('input'); i.type = 'checkbox'; i.checked = on; i.onchange = () => set(i.checked); l.append(i, label); return l };
    const title = () => { const can = allowed(left(s)), a = s.acts.filter(x => can.includes(base(x))); sum.replaceChildren(Object.assign(el('i'), { style: `background:${tint(k, F.n)}` }), el('span', s.name || `Segment ${k + 1}`), el('small', a.length ? a.join(', ').replaceAll(': daughter', ': Daughter') : 'no actions yet')) };
    const moves = el('div'), fill = () => { const can = allowed(left(s)); moves.replaceChildren(el('b', 'Actions'), ...(can.length ? can.map(a => {
        const has = s.acts.find(x => base(x) === a), list = aims(a), t = tick(a, !!has, on => { s.acts = s.acts.filter(x => base(x) !== a).concat(on ? [usual(a)] : []); if (list) { fill(); moves.querySelector(`[data-act="${a}"]`)?.focus() } else title() });
        t.querySelector('input').dataset.act = a; t.title = LIB[a].what; if (!has || !list) return t;
        const r = row(t, pick(`${a}: what it is about`, list, aimOf(has), v => { s.acts = s.acts.map(x => base(x) === a ? label(a, v) : x); title() })); r.classList.add('aim'); return r;
      }) : [el('p', 'These genes allow no actions.', 'small')])); title() };
    const genes = el('div'); genes.append(el('b', 'Genes it reads'), ...F.genes.map(b => tick(GENE(b), !s.off.includes(b), on => { s.off = s.off.filter(x => x !== b).concat(on ? [] : [b]); fill() })));
    const nature = el('div'); nature.append(el('b', 'Attributes'), ...[['mem', 'Retains memories'], ['pack', 'Pack behavior'], ['hid', 'Hidden from the others'], ['obeys', 'Obeys Daughter']].map(([f, l]) => tick(l, s[f], on => { s[f] = on })));
    body.append(field('Name', input(`Name of segment ${k + 1}`, s.name, 24, v => { s.name = v; title(); hurts() })), genes, moves, nature); fill(); d.append(sum, body); return d;
  }
  let hurts = () => { };
  function drawMaker(keepOpen) {
    if (!F) { F = blank() } if (!F.genes.length && who !== null) { F.genes = genesOf(who); F.species = animals().find(a => a.id === who)?.species || '' }
    while (F.segs.length < F.n) F.segs.push(fresh(F.segs.length));
    const open = [...maker.querySelectorAll('.making')].map(d => d.open), segs = el('div'), hurt = el('span'), say = el('p'), num = (label, k, most) => { const i = el('input'); i.type = 'number'; i.min = 0; i.max = most; i.value = F[k]; i.onkeydown = e => e.stopPropagation(); i.onchange = () => { i.value = F[k] = Math.max(0, Math.min(most, Math.round(+i.value) || 0)) }; return field(label, i) };
    say.setAttribute('role', 'status');
    hurts = () => hurt.replaceChildren(pick('Who takes over when it is hurt', [['Nobody', ''], ...F.segs.slice(0, F.n).map((s, k) => [s.name || `Segment ${k + 1}`, k])], F.hurt, v => { F.hurt = v === '' ? '' : +v })); hurts();
    const list = () => segs.replaceChildren(...F.segs.slice(0, F.n).map((_, k) => segment(k))), many = el('input'), count = el('output', F.n); many.type = 'range'; many.min = 1; many.max = 21; many.value = F.n; many.oninput = () => { F.n = +many.value; count.textContent = F.n; while (F.segs.length < F.n) F.segs.push(fresh(F.segs.length)); if (F.hurt >= F.n) F.hurt = ''; list(); hurts() }; list();
    if (keepOpen) [...segs.children].forEach((d, i) => { d.open = !!open[i] });
    const other = who !== null && animals().find(a => a.id === who), kin = button(`Use the genes of ${other ? other.species + ' ' + who : 'this animal'}`, () => { F.genes = genesOf(who); F.species = other.species; for (const s of F.segs) s.off = []; drawMaker(true) }), slide = el('label', null, 'ask'), r = row(many, count); r.style.flexWrap = 'nowrap'; slide.append(el('span', 'Segments'), r);
    const give = button('Save it and give it to the animal above', () => keepIt(true, t => { say.textContent = t }), who === null); give.className = 'go';
    maker.replaceChildren(el('h3', F.id ? `Change ${F.name}` : 'Make a mind'), el('p', `Its segments read some or all of the genes of the ${F.species.toLowerCase() || 'animal'}, and their actions come from those genes. Another kind of animal uses only what it has too.`), ...(other && other.species !== F.species ? [row(kin)] : []), field('Name', input('Name of the mind', F.name, 40, v => { F.name = v })), slide, segs,
      el('h3', 'When it changes'), num('Splits after this many minutes', 'min', 600), num('Or after it was killed this many times', 'die', 20), num('Lead moves on after this many seconds', 'turn', 3600), field('Takes over when it is hurt', hurt), num('Others of this mind it works with', 'pair', 20), el('p', '0 switches one off. With both of the first two at 0, it is split from the start.', 'small'),
      row(give, button('Only save it', () => keepIt(false, t => { say.textContent = t })), ...(F.id ? [button('Make another', () => { F = blank(); drawMaker() })] : [])), say);
  }
  // Until something is chosen in it, a new mind is made for the animal above.
  const follow = () => { if (!F || !maker || F.id) return; if (!F.segs.some(s => s.off.length || s.acts.length)) F.genes = []; drawMaker(true) };
  // ---- one mind for many animals ----
  // How many of each species on this map get it. The nearest to Daughter come first.
  // Animals are born and die while the list is open, so only the numbers change then, and nothing moves under the finger.
  let herdNow = {}, recount = () => { };
  function drawMany(fresh) {
    if (!many) return; const list = animals().sort((a, b) => a.far - b.far), by = {}, high = {}; for (const a of list) { (by[a.species] ||= []).push(a.id); high[a.species] = a.high && high[a.species] !== false }
    if (!find(M.mind)) M.mind = (made.find(m => !m.bad)?.psyche || data.psyches[0]).id;
    const key = JSON.stringify([M.mind, Object.keys(by).sort(), all().map(m => m.id + m.name)]); herdNow = by; if (!fresh && key === shownMany) return recount(); if (!fresh && ( many.contains(document.activeElement) && document.activeElement.matches('input,select'))) return; shownMany = key;
    const m = find(M.mind), total = () => Object.entries(M.n).reduce((n, [k, x]) => n + Math.min(x, herdNow[k]?.length || 0), 0), say = el('p', M.said || ''), go = button('', give), rows = el('div', null, 'herd'), rest = el('details', null, 'herd'); go.className = 'go'; say.setAttribute('role', 'status');
    const count = () => { const n = total(); go.textContent = n === 1 ? 'Give it to 1 animal' : `Give it to ${n} animals`; go.disabled = !n };
    const can = k => { const have = genesOf(by[k][0]); return [...new Set(m.segments.flatMap(s => { const g = reads(s, have); return (s.actions || []).filter(a => { const v = m.moves.find(q => q.name === a); return v && usable(v, g) && !(high[k] && v.steps.some(x => ['search', 'collect', 'take', 'put'].some(q => q in x))) }) }))] };
    const does = Object.fromEntries(Object.keys(by).map(k => [k, can(k)])), order = Object.keys(by).sort((a, b) => !!does[b].length - !!does[a].length || a.localeCompare(b));
    const set = f => { M.n = Object.fromEntries(order.map(k => [k, f(k)]).filter(x => x[1])); M.said = ''; drawMany(true) };
    const sizes = []; recount = () => { sizes.forEach(f => f()); count() };
    const none = order.filter(k => !does[k].length); rest.open = !!many.querySelector('details.herd')?.open || none.some(k => M.n[k]); rest.append(el('summary', `${none.length} more kinds can do none of its actions`));
    for (const k of order) {
      const i = el('input'); i.type = 'number'; i.min = 0; i.value = Math.min(M.n[k] || 0, by[k].length); i.setAttribute('aria-label', `How many: ${k}`); i.onkeydown = e => e.stopPropagation();
      i.oninput = () => { M.n[k] = Math.max(0, Math.min(herdNow[k]?.length || 0, Math.round(+i.value) || 0)); count() }; i.onchange = () => { i.value = M.n[k] || 0 };
      const words = el('span'); words.append(el('b', k), el('small', does[k].length ? does[k].join(', ').replaceAll(': daughter', ': Daughter') : high[k] ? 'in orbit it can do none of these' : 'it would only turn, not act')); const every = button('', () => { i.value = M.n[k] = herdNow[k]?.length || 0; count() }), size = () => { const n = herdNow[k]?.length || 0; i.max = n; if (every.textContent !== `All ${n}`) { every.textContent = `All ${n}`; every.setAttribute('aria-label', `All ${n}: ${k}`) } }; size(); sizes.push(size);
      const d = el('div'); d.append(words, i, every); (does[k].length ? rows : rest).append(d);
    }
    function give() {
      let done = 0; for (const k of order) for (const id of (herdNow[k] || []).slice(0, M.n[k] || 0)) try { call({ op: 'psyche', world: world(), id, mind: m.id }); done++ } catch { } // one may have died since
      M.n = {}; M.said = `${done} ${done === 1 ? 'animal has' : 'animals have'} the mind ${m.name} now.`; save(); drawMany(true); draw(true);
    }
    count(); many.replaceChildren(el('h3', 'Give one mind to many animals'), field('Mind', pick('Mind for many', all().map(x => [x.name, x.id]), M.mind, v => { M.mind = v; M.said = ''; drawMany(true) })),
      row(button('All that can use it', () => set(k => does[k].length ? herdNow[k]?.length || 0 : 0)), button('All on this map', () => set(k => herdNow[k]?.length || 0)), button('None', () => set(() => 0))), rows, ...(none.length ? [rest] : []), row(go), say, el('p', 'Each starts afresh with it. Those nearest to Daughter come first. Young that are born later have the mind of their kind.', 'small'));
  }
  function drawMine() {
    if (!mine) return; mine.replaceChildren(...(made.length ? [el('h3', 'Minds you have made')] : []), ...made.map(m => {
      const p = m.psyche, d = el('div', null, 'trick'), off = button('Remove', () => { if (off.dataset.sure) { made = made.filter(x => x !== m); if (F?.id === p.id) { F = blank(); drawMaker() } save(); drawMine(); draw(true); return } off.dataset.sure = 1; off.textContent = 'Press again to remove it'; setTimeout(() => { off.dataset.sure = ''; off.textContent = 'Remove' }, 4000) });
      const change = button('Change it', () => { F = JSON.parse(JSON.stringify(m.form)); drawMaker(); maker.scrollIntoView({ block: 'start' }) }); d.append(el('b', p.name), el('p', m.bad ? `The game cannot use it now: ${m.bad}.` : `${p.segments.length === 1 ? 'One segment' : p.segments.length + ' segments'}: ${p.segments.slice(0, 6).map(s => s.name).join(', ')}${p.segments.length > 6 ? ' and more' : ''}.`, 'small'), row(change, off)); return d;
    }), ...(made.length ? [el('p', 'An animal keeps a mind you remove until you close the game. After that it has the mind of its kind again.', 'small')] : []));
  }

  let head = null, shownHead = '';
  function draw(force) {
    if (!box || !state() || box.closest('[hidden]')) return;
    if (!live) { head = el('div'); live = el('div'); tools = el('div'); mine = el('div'); maker = el('div'); many = el('div'); shownMany = ''; box.replaceChildren(head, live, tools, many, mine, maker); drawMine(); shownHead = '' }
    const list = choose(), key = [who, list.map(a => a.id).sort().join()].join('|');
    if (force || key !== shownHead && !head.contains(document.activeElement)) {
      shownHead = key; const some = list.filter(a => a.id === who || list.filter(b => b.species === a.species).indexOf(a) < 3).sort((a, b) => a.species.localeCompare(b.species) || a.id - b.id);
      head.replaceChildren(...(some.length ? [row(pick('Which animal', some.map(a => [`${a.species} ${a.id}`, a.id]), who, v => { who = +v; part = null; note = ''; draw(true); follow() }), button('Show it', () => show(who)))] : [el('p', 'There is no animal here now.')]));
    }
    if (!maker.childNodes.length && (who !== null || F)) drawMaker();
    if (who === null) { live.replaceChildren(); tools.replaceChildren(); shownLive = shownTools = ''; return }
    try { now = ask({}) } catch { who = null; return }
    drawLive(force); drawTools(force, list); drawMany();
  }
  return {
    set box(b) { box = b; live = null; shownLive = shownTools = shownHead = '' }, draw, find,
    begin(id) { at = world(); who = id; part = null; note = ''; draw(true); follow() },
    // What is kept, and what was. They go into the simulator before the maps do, so that the animals keep their minds.
    text: () => JSON.stringify(made.map(({ psyche, form }) => ({ psyche, form }))),
    read(text) { made = JSON.parse(text).map(m => { try { call({ op: 'psyche_make', psyche: m.psyche }); return { psyche: m.psyche, form: m.form } } catch (e) { return { psyche: m.psyche, form: m.form, bad: String(e.message || e) } } }); drawMine(); draw(true) },
  };
};
