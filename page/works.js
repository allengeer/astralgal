// Great works: something she brings about with lines and then keeps going for many real days. Each one opens room for one more story.
//   const works = Works({ list, steps, state, spots, map, hearts, tell, note, order })
//   works.site()      what the simulator needs to know about the place of the work (core/src/lines.rs, Site)
//   works.heard(days, today)   the days that have been counted on each map; every whole day is judged once
//   works.wants(step) works.run(step)   {"do":"take on a great work"} and {"do":"give up the great work"}
//   works.told()   for her model     works.draw()   the page     works.save() works.read(x)
window.Works = ({ list, steps, state, spots, map, hearts, grew, tell, note, order, el, button, busy }) => {
  const DAY = 864e5, FALL = 7, ready = list.filter(w => ['The full store', 'From hand to hand', 'The crew that is never hungry', 'The first village', 'Second ground', 'The university'].includes(w.name)), of = n => ready.find(w => w.name.toLowerCase() === String(n || '').toLowerCase().trim());
  let now = null, done = [], waiting = 0, ledger = {}, box = null, shown = '', visits = [];
  const today = () => Math.floor(Date.now() / DAY), key = p => p.join('-'), part = (t, k) => Object.assign({}, ...(t || []).map(x => x[k] || {})), least = w => part(w.test.every_day, 'store_at_least'), first = w => ({ ...part(w.test.begin, 'store'), ...part(w.test.begin, 'store_beside') });
  const stands = w => (w.test.begin.find(x => x.placed) || {}).placed || null, books = w => (w.test.begin.find(x => x.books_within_8_cells) || {}).books_within_8_cells || 0, uses = w => w.test.uses_a_day || {};
  const hold = () => (steps.find(s => s.rooms === hearts.room + waiting + 1) || steps.at(-1)).hold_days, home = p => p[1] === 0 && p[2] === 0, same = (a, b) => a[0] === b[0] && a[1] === b[1] && a[2] === b[2];
  const spot = w => !!(Object.keys(first(w)).length || stands(w)), at = (d, m = now.place) => ledger[key(m)]?.[d], every = d => Object.values(ledger).map(x => x[d]).filter(Boolean);
  const sum = (d, k) => { let n = 0; for (let i = d - 6; i <= d; i++) for (const x of every(i)) n += x.made?.[k] || 0; return n };
  // One Wrought iron takes three Iron ore and one Charcoal, which takes three Wood. Some may have been on its way for longer than the week.
  const chain = d => sum(d, 'Wrought iron') >= 60 && Object.entries({ Wood: 120, Charcoal: 40, 'Iron ore': 120 }).every(([k, n]) => sum(d, k) >= n);
  // Whether one day was good, and if not, why.
  function judge(w, d) {
    const x = at(d);
    if (w.name === 'From hand to hand') return chain(d) ? '' : sum(d, 'Wrought iron') >= 60 ? 'not all the Wood, Charcoal and Iron ore for it came from lines' : `only ${sum(d, 'Wrought iron')} Wrought iron came from the lines in 7 days`;
    if (!x) return 'nothing worked there';
    if (w.name === 'The crew that is never hungry') return x.lines < 6 ? `${x.lines} of 6 lines were at work` : x.kinds < 3 ? 'the crew is of fewer than three kinds' : x.hunger ? 'one of the crew went hungry' : x.least < 9 ? `one line did only ${x.least} rounds` : x.plants !== null && x.plants !== undefined && x.plants < 50 ? 'the plants they eat grew scarce' : '';
    const low = Object.entries(least(w)).find(([k, n]) => (x.store?.[k]?.[0] || 0) < n);
    if (low) return `there were only ${x.store?.[low[0]]?.[0] || 0} ${low[0]}`; if (x.short) return 'the store did not hold what one day uses up'; if (!x.stands) return `no ${stands(w)} stands there that lines made the parts of`; if (x.books < books(w)) return `only ${x.books} different books lie there`;
    if (w.name === 'The university') { const maps = Object.values(ledger); let n = 0; for (const m of maps) n += m[d]?.lines || 0; if (n < 6) return `${n} of 6 lines were at work`; for (const m of maps) { let r = 0, k = 0; for (let i = d - 6; i <= d; i++) if (m[i]?.lines) { r += m[i].least; k++ } if (k && r / k < 9) return 'a line did fewer than 9 rounds a day' } }
    if (w.name === 'Second ground') { let n = 0; for (const [k, m] of Object.entries(ledger)) if (same(k.split('-').map(Number), now.place)) n += m[d]?.lines || 0; if (n < 3) return `${n} of 3 lines were at work on that planet` }
    return '';
  }
  // Two runs of ten days in which nobody set foot there.
  function alone() { const v = [...now.visits, now.last + 1], from = [now.since - 1, ...v]; let n = 0; for (let i = 1; i < from.length; i++) n += Math.floor((from[i] - from[i - 1] - 1) / 10); return n }
  const enough = w => now.count >= hold() && (w.name !== 'Second ground' || alone() >= 2);
  function heard(maps, t = today()) {
    for (const m of maps) Object.assign(ledger[key([m.number, m.star, m.body, m.section])] ||= {}, m.days);
    if (now) {
      const w = of(now.name), here = map(); if (now.begun && w.name === 'Second ground' && here && same(here, now.place) && now.visits.at(-1) !== t) now.visits.push(t);
      for (let d = Math.max(now.last + 1, t - 200); d < t && now; d++) {
        const why = judge(w, d), begun = now.begun; now.last = d;
        if (!begun) { if (spot(w) ? at(d)?.begun && !why : !why) { Object.assign(now, { begun: true, since: d, count: 1, why: '' }); tell(`${w.name} stands. Now it has to go on for ${hold()} days.`) } else now.why = why; continue }
        if (why) { const n = now.count; now.count = Math.max(0, n - FALL); now.why = why; now.broke = d; if (n) note(`“${w.name}” had a bad day, because ${why}. That costs ${n - now.count} days.`) } else { now.count++; now.why = '' }
        if (enough(w)) { done.push(w.name); waiting++; now = null; tell(`${w.name} is done. I kept it going long enough.`) }
      }
    }
    if (waiting && hearts.held >= hearts.room && hearts.room < 24) { waiting--; hearts.grow(); tell(`There is room in me for one more story now, ${hearts.room} in all.`); grew() }
  }
  const site = () => { if (!now) return null; const w = of(now.name); return { place: now.place, p: now.p || [0, 0, 0], begun: now.begun, begin: first(w), uses: uses(w), stands: stands(w), books: books(w) } };
  function take(name, where) {
    const w = of(name); if (!w) return { ok: false, text: `There is no great work called ${name} that can be done yet. There are ${ready.filter(w => !done.includes(w.name)).map(w => w.name).join(', ')}.` };
    if (done.includes(w.name)) return { ok: false, text: `${w.name} is done already.` }; if (now) return { ok: false, text: `She is at work on ${now.name}. Only one great work can go on at a time.` };
    let place = map(), p = null; if (!place) return { ok: false, text: 'She has to be on a map, not in Space or a Liminal space.' };
    if (spot(w)) { const s = spots().find(s => s.name.toLowerCase() === String(where || '').toLowerCase().trim()); if (!s) return { ok: false, text: `${w.name} needs a place on this map that has a name, for its store. Name the spot first, then give it as "at".` }; p = s.p }
    if (w.name === 'Second ground' && home(place)) return { ok: false, text: 'Second ground has to be on another planet than her first.' };
    now = { name: w.name, place, p, at: where || '', begun: false, count: 0, last: today() - 1, since: 0, visits: [], why: '' }; return { ok: true, text: `She takes on “${w.name}”${p ? ` at ${where}` : ''}. ${w.bring_about}. Then: ${w.goes_on}, for ${hold()} real days.` };
  }
  const drop = () => { if (!now) return { ok: false, text: 'She has no great work in hand.' }; const n = now.name; now = null; return { ok: true, text: `She has given up “${n}”. What stands there stays.` } };
  const is = (s, ...n) => n.includes(String(s?.do || '').toLowerCase().replace(/_/g, ' ')), wants = s => is(s, 'take on a great work', 'take on great work', 'give up the great work', 'give up great work');
  const run = s => { const r = is(s, 'give up the great work', 'give up great work') ? drop() : take(s.work || s.name, s.at); shown = ''; note(r.text); return r };
  function has() { // what lies in the store now, as far as it is known
    if (!now?.p) return []; const w = of(now.name), x = at(now.last), here = map(), near = here && key(here) === key(now.place), goal = now.begun ? least(w) : first(w);
    return Object.entries(goal).map(([k, n]) => { const seen = near && (state().piles || []).filter(q => q.name === k && !q.space && Math.hypot(...q.p.map((v, i) => v - now.p[i])) <= 3), a = seen?.length ? seen.reduce((a, q) => [a[0] + q.portions, a[1] + (q.by_lines || 0)], [0, 0]) : x?.store?.[k] || [0, 0]; return { good: k, there: a[0], by_lines: a[1], needed: n } });
  }
  const told = () => ({ great_work: now ? { name: now.name, at: now.at || undefined, state: now.begun ? `it stands, and has gone on for ${now.count} of ${hold()} real days` : 'she is still bringing it about', bring_about: of(now.name).bring_about, goes_on: of(now.name).goes_on, uses_up_each_day: uses(of(now.name)), store: has(), ...(now.why ? { last_day_was_bad_because: now.why } : {}) } : { none_in_hand: true, to_choose_from: ready.filter(w => !done.includes(w.name)).map(w => ({ name: w.name, bring_about: w.bring_about })) } });
  function draw(fresh) {
    if (!box || box.closest('[hidden]') || !state()) return; const k = JSON.stringify([now, done, waiting, hearts.room, hearts.held, spots().map(s => s.name), busy(), has(), map()]); if (!fresh && (k === shown || box.contains(document.activeElement) && document.activeElement.tagName === 'SELECT')) return; shown = k;
    const out = [el('p', `She has room for ${hearts.room} stories and holds ${hearts.held}. Each great work opens room for one more. Only what lines bring counts, and one work goes on at a time.`)], small = t => el('p', t, 'small');
    if (waiting) out.push(small(`${waiting === 1 ? 'One finished work waits' : `${waiting} finished works wait`} to open more room, until all the room she has is taken by stories.`));
    if (now) {
      const w = of(now.name), d = el('div', null, 'trick'), bar = el('progress'); bar.max = hold(); bar.value = now.count; bar.setAttribute('aria-label', 'Days it has gone on'); bar.style.width = '100%';
      d.append(el('h3', w.name), el('p', now.begun ? `It has gone on for ${now.count} of ${hold()} days.` : `Still to bring about: ${w.bring_about}.`), bar, el('p', `Must go on: ${w.goes_on}.`));
      for (const x of has()) d.append(small(`${x.good}: ${x.there} there, ${x.by_lines} brought by lines, ${now.begun ? 'never fewer than' : 'at least'} ${x.needed}${now.begun ? '' : ' by lines'}.`));
      if (Object.keys(uses(w)).length) d.append(small(`Uses up each day once it stands: ${Object.entries(uses(w)).map(([k, n]) => `${n} ${k}`).join(', ')}.`)); if (now.why) d.append(small(`The last day did not count, because ${now.why}. ${now.begun ? 'A bad day costs 7 days.' : ''}`));
      d.append(button('Give it up', () => { run({ do: 'give up the great work' }); draw(true) })); out.push(d);
    }
    for (const w of ready.filter(w => w.name !== now?.name)) {
      const d = el('div', null, 'trick'), row = el('div', null, 'row'), got = done.includes(w.name); d.append(el('h3', w.name + (got ? ', done' : ''))); if (got) { out.push(d); continue }
      d.append(el('p', `${w.bring_about}. Then: ${w.goes_on}.`), small(`Hard, because ${w.hard_because[0].toLowerCase() + w.hard_because.slice(1)}.`));
      if (!now) { let s = null; if (spot(w)) { s = el('select'); s.setAttribute('aria-label', 'Where its store is'); for (const x of spots()) s.append(new Option(x.name, x.name)); if (s.options.length) row.append(s); else d.append(small('Name a spot on this map first. Its store will be there.')) } if (!s || s.options.length) row.append(button('Take it on', () => { run({ do: 'take on a great work', work: w.name, at: s?.value }); draw(true) }, busy()), button('Suggest it to her', () => order(`You could take on the great work “${w.name}”${s ? ` at ${s.value}` : ''}. Plan it well: which lines it needs, and in what order.`), busy())); d.append(row) }
      out.push(d);
    }
    out.push(small(`${list.length - ready.length} more great works follow later, when their rules are in the game.`)); box.replaceChildren(...out);
  }
  return { site, heard, wants, run, told, draw, get since() { return (now ? now.last : today()) - 8 }, get now() { return now }, get done() { return done }, get waiting() { return waiting }, set box(b) { box = b; shown = '' }, save: () => JSON.stringify({ now, done, waiting }), read(t) { try { const s = JSON.parse(t); (now = s.now && of(s.now.name) ? s.now : null, done = s.done || [], waiting = s.waiting || 0) } catch { } shown = '' } };
};
Works.RULES = `Great works: a great work is something you bring about with lines and then keep going for many real days; each one opens room for one more story in you. LOOK gives "great_work": the one in hand with what its store holds, or those to choose from. {"do":"take on a great work","work":"The full store","at":"name of a spot on this map"} takes one on ("at" only if it has a store: what lies within 3 cells of that spot is the store), and {"do":"give up the great work"} ends it. Only what lines bring counts at the start, not what you or your companion carry. A bad day costs 7 days. A work needs a plan for weeks: which lines, from where, in what order, and what happens when one fails. Let your own goals and intents serve the next part of it.`;
