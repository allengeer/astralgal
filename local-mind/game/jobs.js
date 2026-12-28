// Animals with a program: who is at work, and a form to give one its jobs in order. The simulator (core/src/jobs.rs) decides everything.
const Programs = ({ lines, call, state, world, guide, animals, items, materials, objects, zones, el, button, direct, busy, show }) => {
  const NAMES = { collect: 'Collect', scout: 'Scout', refine: 'Refine', build: 'Build', follow: 'Follow', look_for: 'Look for', transfer: 'Transfer', return: 'Return' }, SHAPES = ['Wall', 'Ring', 'Floor', 'Tower'];
  let box = null, work = null, form = null, who = null, steps = [], repeat = '1', shownWork = '', shownForm = '', asked = null;
  const can = name => guide().find(g => g.name === name)?.can_be_programmed, able = () => animals().filter(a => can(a.species)).sort((a, b) => a.far - b.far);
  const spots = () => state().her.names.filter(n => n.what === 'spot').map(n => n.name);
  const pick = (label, value, list, set, plain) => {
    const s = el('select'); s.setAttribute('aria-label', label); for (const o of list) { const [t, v] = Array.isArray(o) ? o : [o, o]; s.append(new Option(t, v)) }
    if (!list.some(o => String(Array.isArray(o) ? o[1] : o) === String(value)) && s.options.length) { value = s.options[0].value; set(value) }
    s.value = value; s.onchange = () => { set(s.value); if (!plain) draw(true) }; return s;
  };
  const number = (label, value, most, set) => { const i = el('input'); i.type = 'number'; i.min = 1; i.max = most; i.value = value; i.setAttribute('aria-label', label); i.onchange = () => { i.value = Math.max(1, Math.min(most, Math.round(+i.value) || 1)); set(+i.value) }; i.onkeydown = e => e.stopPropagation(); return i };

  // Whom or where a job can be about. A creature is named by its number, so that it is always the same one.
  function targets(own, places) {
    const here = animals(), kinds = [...new Set(here.map(a => a.species))].sort(), at = (state().jobs || []).filter(j => j.id !== own);
    return [...(places ? [['where it starts', 'start']] : []), ['Daughter', 'daughter'], ...(places ? [['what it found', 'found'], ...spots().map(n => [n, n])] : []), ...at.map(j => [`${j.species} ${j.id}, at work`, '#' + j.id]), ...kinds.map(k => [`the nearest ${k.toLowerCase()}`, k])];
  }
  const START = { collect: () => ({ item: 'Fiber', count: 3 }), scout: () => ({ toward: 'all', minutes: 3 }), refine: c => ({ material: c.refines[0], count: 1 }), build: () => ({ what: 'Wall', size: 3, material: 'Stone' }), follow: () => ({ who: 'daughter', minutes: 5 }), look_for: () => ({ what: 'Wood' }), transfer: () => ({ item: '', from: '', to: 'daughter', count: 4 }), return: () => ({ to: 'start' }) };
  function fields(s, a, c) {
    const set = k => v => { s[k] = v }, minutes = () => [number('Minutes', s.minutes, 10, set('minutes')), el('span', 'minutes')];
    switch (s.job) {
      case 'collect': return [number('How many', s.count, 64, set('count')), pick('What to collect', s.item, items(), set('item'), true)];
      case 'scout': return [pick('Which way', s.toward, [['all around', 'all'], 'north', 'east', 'south', 'west'], set('toward'), true), el('span', 'for'), ...minutes()];
      case 'refine': return [number('How many', s.count, 16, set('count')), pick('Material', s.material, c.refines, set('material'), true)];
      case 'build': return [pick('What to build', s.what, [...SHAPES, ...objects()], set('what')), ...(SHAPES.includes(s.what) ? [el('span', 'of'), pick('Material', s.material, materials(), set('material'), true), el('span', 'size'), number('Size', s.size, 9, set('size'))] : [])];
      case 'follow': return [pick('Whom to follow', s.who, targets(a.id, false), set('who'), true), el('span', 'for'), ...minutes()];
      case 'look_for': return [pick('What to look for', s.what, [...items(), ...[...new Set(animals().map(x => x.species))].sort(), ...zones], set('what'), true)];
      case 'transfer': return [...(s.from && s.item ? [number('How many', s.count, 64, set('count'))] : []), ...(s.from ? [pick('What to transfer', s.item, [['all there is', ''], ...items(), ...materials().filter(m => !items().includes(m))], set('item'))] : []), pick('From', s.from, [['what it carries', ''], ...targets(a.id, true).map(([t, v]) => ['from ' + t, v])], set('from')), el('span', 'to'), pick('To', s.to, targets(a.id, true), set('to'), true)];
      case 'return': return [el('span', 'to'), pick('Where to', s.to, targets(a.id, true), set('to'), true)];
    }
  }
  const target = v => v[0] === '#' ? +v.slice(1) : v;
  // From the form to the step the simulator reads.
  function plain(s) {
    const job = s.job.replace('_', ' ');
    switch (s.job) {
      case 'collect': return { job, item: s.item, count: s.count };
      case 'scout': return { job, toward: s.toward, seconds: s.minutes * 60 };
      case 'refine': return { job, material: s.material, count: s.count };
      case 'build': return SHAPES.includes(s.what) ? { job, shape: s.what.toLowerCase(), size: s.size, material: s.material } : { job, object: s.what };
      case 'follow': return { job, who: target(s.who), seconds: s.minutes * 60 };
      case 'look_for': return { job, what: s.what };
      case 'transfer': return s.from ? { job, from: target(s.from), to: target(s.to), ...(s.item ? { item: s.item, count: s.count } : {}) } : { job, to: target(s.to) };
      case 'return': return { job, to: target(s.to) };
    }
  }
  const program = () => ({ do: 'program', id: who, steps: steps.map(plain), ...(repeat === '1' ? {} : { repeat: repeat === 'on' ? 'until stopped' : +repeat }) });

  function drawWork(fresh) {
    const list = state().jobs || [], piles = state().piles || [], key = JSON.stringify([list.map(j => [j.id, j.step, j.round, j.state, j.carries, j.got]), piles.map(p => [p.name, p.portions]), busy(), lines()]); if (!fresh && key === shownWork) return; shownWork = key;
    const out = [el('h3', 'At work')];
    if (!list.length) out.push(el('p', 'No animal has a program yet. Up to six can work at once.', 'small'));
    const L = lines(); out.push(el('p', `Lines: ${L.going} of ${L.most} on all maps together. A program that runs until stopped is a line. Once it has done a whole round, it goes on while she is elsewhere and while the page is closed: 12 rounds for each real day.`, 'small'));
    for (const j of list) {
      const d = el('div', null, 'trick'), ol = el('ol'), row = el('div', null, 'row'); d.append(el('b', `${j.species} ${j.id}`), el('p', `${j.state[0].toUpperCase() + j.state.slice(1)}, ${j.say_where}.${j.rounds === 1 ? '' : ` Round ${j.round}${j.rounds ? ` of ${j.rounds}` : ''}.${j.line ? j.proved ? ' A line that goes on while you are away.' : ' A line that still has to finish its first whole round.' : ''}`}${j.carries.length ? ` Carries ${j.carries.join(', ')}.` : ''}`, 'small'));
      j.steps.forEach((s, i) => { const li = el('li', s[0].toUpperCase() + s.slice(1)); if (i === j.step) li.setAttribute('aria-current', 'step'); ol.append(li) });
      row.append(button('Show it', () => show(j.id)), button('New program', () => begin(j.id)), button('Stop its program', () => direct([{ do: 'stop program', id: j.id }]), busy())); d.append(ol, row); out.push(d);
    }
    if (piles.length) out.push(el('p', `Lying on this map: ${piles.map(p => `${p.portions} ${p.name}`).join(', ')}.`, 'small'));
    work.replaceChildren(...out);
  }
  function drawForm(fresh) {
    const h = state().her, list = able(), key = JSON.stringify([list.map(a => a.id).sort(), who, busy(), h.here && !h.liminal && !h.orbit, spots()]);
    if (!fresh && (key === shownForm || form.contains(document.activeElement))) return; shownForm = key;
    const out = [el('h3', 'Give an animal a program')];
    if (!h.here || h.liminal || h.orbit) { form.replaceChildren(out[0], el('p', 'She has to be on the map, with the animal.', 'small')); return }
    if (!list.some(a => a.id === who)) { who = list[0]?.id ?? null; steps = [] }
    const a = list.find(a => a.id === who); if (!a) { form.replaceChildren(out[0], el('p', 'No animal on this map can be programmed now.', 'small')); return }
    const c = can(a.species); steps = steps.filter(s => c.jobs.includes(s.job)); if (!steps.length) steps.push({ job: c.jobs[0], ...START[c.jobs[0]](c) });
    out.push(pick('Which animal', who, list.filter(x => x.id === who || list.filter(y => y.species === x.species).indexOf(x) < 3).map(x => [`${x.species} ${x.id}, ${x.far < 1.5 ? 'beside her' : Math.round(x.far) + ' cells away'}`, x.id]), v => { who = +v }));
    const pay = [c.load ? `It carries ${c.load}.` : '', c.refines.length ? `It refines ${c.refines.join(' and ')}.` : ''].filter(Boolean).join(' '); if (pay) out.push(el('p', pay, 'small'));
    const ol = el('ol', null, 'steps');
    steps.forEach((s, i) => { const li = el('li'), row = el('div', null, 'row'); row.append(pick(`Job ${i + 1}`, s.job, c.jobs.map(j => [NAMES[j], j]), v => { steps[i] = { job: v, ...START[v](c) } }), ...fields(s, a, c)); if (steps.length > 1) { const x = button('Remove', () => { steps.splice(i, 1); draw(true) }); x.setAttribute('aria-label', `Remove job ${i + 1}`); row.append(x) } li.append(row); ol.append(li) });
    out.push(ol); const more = el('div', null, 'row'), go = button(a.far < 1.5 ? 'Give it the program' : 'Go to it and give the program', () => { const n = animals().find(x => x.id === who); if (n) direct([...(n.far < 1.5 ? [] : [{ do: 'move', x: Math.floor(n.p[0]), y: Math.floor(n.p[1]), depth: Math.floor(n.p[2]) }]), program()]) }, busy()); go.className = 'go';
    more.append(button('Add a job', () => { steps.push({ job: c.jobs.at(-1), ...START[c.jobs.at(-1)](c) }); draw(true) }, steps.length >= 6), pick('How often', repeat, [['once', '1'], ['twice', '2'], ['5 times', '5'], ['until stopped, a line', 'on']], v => { repeat = v }, true));
    const end = el('div', null, 'row'); end.append(go); out.push(more, end);
    out.push(el('p', `${c.jobs.includes('return') && steps.at(-1).job !== 'return' ? 'At the end it returns to where it starts. ' : ''}It may say no, and then she can ask again after a minute. It pays with its own energy, and it stops to eat when it is low.`, 'small'));
    form.replaceChildren(...out);
  }
  function draw(fresh) {
    if (!box || !state() || box.closest('[hidden]')) return; if (!work) { work = el('div'); form = el('div'); box.replaceChildren(form, work) }
    drawForm(fresh); drawWork(fresh);
  }
  function begin(id) { who = id; steps = []; shownForm = ''; draw(true) }
  return { set box(b) { box = b; work = null; shownWork = shownForm = '' }, draw, begin, can, items, spots };
};
// What Daughter's model is told.
Programs.RULES = `Animals with a program: GUIDE gives "can_be_programmed" for each species, with its jobs, what it refines and how much it carries. {"do":"program","id":ID,"steps":[JOB,...],"repeat":1} gives a creature 1 to 6 jobs in order, from within 1.5 cells or where it can hear you. "repeat" can be a number or "until stopped". It may say no, and can be asked again a minute later. The jobs: {"job":"collect","item":"Fiber","count":3} {"job":"scout","toward":"east","seconds":180} (west, north, south or all) {"job":"refine","material":"Canvas","count":1} (you need the gene and the link, it pays the energy) {"job":"build","shape":"wall","size":3,"material":"Stone"} (or ring, floor, tower) or {"job":"build","object":"Lantern"} {"job":"follow","who":ID or species or "daughter","seconds":300} {"job":"look for","what":item, species or zone} {"job":"transfer","to":X} hands on what it carries, and {"job":"transfer","item":"Clay","count":8,"from":X,"to":X} fetches it first; leave out "item" and "count" for all there is {"job":"return","to":X}. X is "start", "daughter", "found" (what it looked for), a creature's ID, a species or the name of a spot. It returns to its start at the end unless you say otherwise. Several animals can work for each other: one collects and transfers to a named spot or to one that refines, which waits up to ten minutes for its parts. A flier can come down to the ground, a land animal cannot reach one in the air, so let the flier fetch. LOOK gives "animals_at_work" and "materials_lying_about". {"do":"stop program","id":ID} ends it. A program with "repeat":"until stopped" is a line. After one whole round without a failed job ("proved") it goes on while you are on other maps and while nobody has the page open: 12 rounds for each real day, one full load for each job of a round. What one line lays down at a named spot the next can use. If its animal dies, another grown one of its kind takes over. LOOK gives "lines": how many go on over all maps, how many you may have (4, and one more for each room for a story), and the last report. Walls are built only while you look on. You can also put down materials for them: {"do":"put","item":"Stone","portions":4}, and "take" them up.`;
