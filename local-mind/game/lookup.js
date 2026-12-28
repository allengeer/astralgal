// The game's own documentation, for Daughter to look things up in while she plans: how to get or make a thing, down to what has to be
// gathered; what each gene does, how to get it and how far she is; species, foods, places, patterns and books.
// It tells what is true of the world in general. It never tells where something lies on this map, and never gives back what she forgot.
//   lookup.wants(step)   is it {"do":"look up","about":"..."}?      lookup.run(step)   a result like that of any other step
//   lookup.laid(text)    what the documentation has on the things and genes named in a request, or '' if nothing
window.Lookup = ({ catalog, data, state, mind, guide, line }) => {
  const same = (a, b) => String(a).toLowerCase().trim() === b, MOST = 5;
  const DULL = new Set('the and for you your what who which when where why how does did can could get gets make makes made making build built need needs find with from into about them that this have has want wants gene genes recipe recipes thing things item items material materials all any more are was were will would should there their its use used best way'.split(' '));
  const one = w => w.replace(/ves$/, 'f').replace(/ies$/, 'y').replace(/(ch|sh|x|ss)es$/, '$1').replace(/([^s])s$/, '$1');
  const words = s => (String(s).toLowerCase().match(/[\p{L}\d]{3,}/gu) || []).map(one), telling = s => words(s).filter(w => !DULL.has(w));
  // Every word of a name in a row, the short ones too.
  const full = s => (String(s).toLowerCase().match(/[\p{L}\d]+/gu) || []).map(one);
  const names = (text, n) => { const y = full(n); return y.length > 0 && y.some(x => x.length > 2) && text.some((_, k) => y.every((x, j) => text[k + j] === x)) };
  const find = n => catalog().find(c => c.e && c.name === n);
  const needs = e => { const m = {}; for (const n of e.made_of || []) m[n] = (m[n] || 0) + 1; for (const [n, k] of Object.entries(e.needs || {})) m[n] = (m[n] || 0) + k; return m };
  const from = e => !e.origin ? '' : e.origin.way === 'collected' ? `gather it from ${e.origin.source}` : `it lies about ${e.origin.where}; take it`;
  const has = () => { const h = state().her, m = Object.fromEntries(h.materials.carried); for (const t of h.bag) if (t.listed) m[t.name] = (m[t.name] || 0) + 1; return m };
  // What is still to be gathered for one of these, and what is to be made on the way, in order. What she carries is used once.
  function plan(name, count = 1, left = has(), out = { gather: {}, make: [] }, top = true, deep = 0) {
    if (!top) { const k = Math.min(count, left[name] || 0); left[name] = (left[name] || 0) - k; count -= k } if (count <= 0) return out;
    const e = find(name)?.e, n = e ? needs(e) : {};
    if (!Object.keys(n).length || deep > 8) { out.gather[name] = (out.gather[name] || 0) + count; return out }
    for (const [p, k] of Object.entries(n)) plan(p, k * count, left, out, false, deep + 1);
    const was = out.make.find(m => m[0] === name); if (was) was[1] += count; else out.make.push([name, count]); return out;
  }
  const list = m => Object.entries(m).map(([n, k]) => `${k} ${n}`).join(', ');
  function gene(g) {
    const have = mind().genes.includes(g.name), n = mind().counts[g.name] || 0, copies = g.effect.copies ? { copies_she_has: mind().copies?.[g.name] || (have ? 1 : 0) } : {};
    return { gene: g.name, does: g.does, how_to_get_it: g.how, she_has_it: have, ...copies, ...(!have && g.test.count > 1 ? { so_far: `${n} of ${g.test.count}` } : {}) };
  }
  function thing(c) {
    const e = c.e, n = needs(e), v = { name: c.name, kind: c.group, what: c.what };
    if (from(e)) v.how_to_get_it = from(e);
    if (Object.keys(n).length) {
      const p = plan(c.name), way = ['instrument', 'ship', 'suit', 'scuba'].includes(e.kind) ? 'build, with its name' : c.kind === 'material' ? 'refine' : 'build';
      Object.assign(v, { made_from: list(n), made_with_the_step: way, she_still_has_to_get: Object.entries(p.gather).map(([g, k]) => `${k} ${g}: ${from(find(g)?.e || {})}`) });
      const mid = p.make.filter(m => m[0] !== c.name); if (mid.length) v.make_first_in_this_order = mid.map(([m, k]) => `${k} ${m} = ${list(needs(find(m).e))}`);
      if (!Object.keys(p.gather).length) v.she_still_has_to_get = 'nothing, she carries all of it';
      if (way === 'refine') v.costs_energy = e.energy;
    }
    if (e.actions?.length) v.actions = e.actions.map(a => `${a.name}: ${a.does}`);
    const hand = (e.on_her?.in_hand || []).map(x => x.does); if (hand.length) v.in_her_hand = hand.join(' '); if (e.while_carried?.does) v.while_carried = e.while_carried.does;
    if (e.level > 2) v.uses = e.status === 'legendary' ? 'never wears out; one in a world' : e.durability;
    const into = catalog().filter(x => x.e && needs(x.e)[c.name]).map(x => x.name); if (into.length) v.goes_into = into.slice(0, 16).join(', ');
    return v;
  }
  function entry(c) {
    if (c.kind === 'gene') return gene(data.genes.find(g => g.name === c.name)); if (c.e && c.kind !== 'book') return thing(c);
    const v = { name: c.name, kind: c.group, what: c.what, more: (c.more || []).join(' ') };
    if (c.kind === 'species') { const s = guide().find(s => s.name === c.name); if (s) Object.assign(v, { eats: s.eats, hears_up_to_hz: s.hears_up_to_hz }); const give = catalog().filter(x => x.e?.origin?.source && new RegExp(`\\b${c.name}\\b`, 'i').test(x.e.origin.source)).map(x => x.name); if (give.length) v.can_be_gathered_from_it = give.join(', ') }
    return v;
  }
  const allGenes = () => data.genes.map(g => { const v = gene(g); return `${v.gene}${v.she_has_it ? ' (she has it)' : v.so_far ? ` (${v.so_far})` : ''}: ${v.does} ${v.she_has_it ? '' : v.how_to_get_it}`.trim() });
  // What she could make now, and what lacks one part.
  function possible() {
    const left = has(), ready = [], nearly = [];
    for (const c of catalog()) { if (!c.e || !c.build) continue; const n = Object.entries(needs(c.e)), short = n.map(([p, k]) => [p, k - (left[p] || 0)]).filter(x => x[1] > 0), lacks = short.reduce((a, x) => a + x[1], 0); if (!n.length) continue; if (!lacks) ready.push(`${c.name} = ${list(needs(c.e))}`); else if (lacks === 1 && n.length > short.length) nearly.push(`${c.name}: lacks ${short[0][0]}`) }
    return { she_can_make_now: ready.slice(0, 30), lacks_one_part: nearly.slice(0, 30) };
  }
  function search(about) {
    const q = String(about).toLowerCase().trim().replace(/^(the|a|an)\s+/, '').replace(/[?.!]+$/, ''), all = catalog();
    const raw = String(about).toLowerCase().trim(), exact = all.filter(c => same(c.name, raw) || same(c.name, q) || same(c.name, one(q))); if (exact.length) return exact;
    const w = [...new Set(telling(q))]; if (!w.length) return [];
    const onlyGenes = /\bgenes?\b/.test(q), said = full(q), named = all.filter(c => names(said, c.name) && (!onlyGenes || c.kind === 'gene')); if (named.length) return named;
    return all.filter(c => !onlyGenes || c.kind === 'gene').map(c => { const t = words(c.name), x = c.find ||= new Set(words(c.words)); return { c, hit: w.filter(k => x.has(k)).length, n: w.reduce((n, k) => n + (t.includes(k) ? 3 : x.has(k) ? 1 : 0), 0) } })
      .filter(r => r.hit >= Math.min(w.length, 2)).sort((a, b) => b.hit - a.hit || b.n - a.n).map(r => r.c);
  }
  function answer(about) {
    const q = String(about || '').trim();
    if (/^(all |the |my |your |her )*genes?( (she|you|i) .*| list)?[?.]*$/i.test(q)) return { found: ['Genes'], data: { genes: allGenes() } };
    if (!q || /^(all |the |my |her )*recipes?[?.]*$/i.test(q) || /what .*\b(make|build)\b.*\b(now|carr)/i.test(q)) return { found: ['What she can make'], data: possible() };
    const r = search(q); if (!r.length) return null;
    return { found: r.slice(0, MOST).map(c => c.name), data: { entries: r.slice(0, MOST).map(entry), ...(r.length > MOST ? { also: r.slice(MOST, MOST + 20).map(c => `${c.name} (${c.group})`) } : {}) } };
  }
  const wants = s => !!s && same(s.do, 'look up');
  function run(s) {
    const a = answer(s.about ?? s.item ?? s.name), what = String(s.about ?? '').slice(0, 60); if (!a) { const text = `The documentation has nothing on “${what}”. Try one name, such as a thing, a material or a gene.`; line(text, 'step no'); return { ok: false, text } }
    const text = `She looked up ${a.found.join(', ')}.`; line(text, 'step'); return { ok: true, text, data: a.data };
  }
  function laid(text) {
    const t = String(text || ''), w = full(t), named = catalog().filter(c => ['gene', 'item', 'material'].includes(c.kind) && names(w, c.name)).slice(0, 3);
    const v = named.map(entry), genes = /\bgenes?\b/i.test(t) && !named.some(c => c.kind === 'gene') ? { genes: allGenes() } : null;
    return v.length || genes ? `\n\nFROM THE DOCUMENTATION, ON WHAT WAS SAID\n${JSON.stringify({ ...(v.length ? { entries: v } : {}), ...genes })}` : '';
  }
  return { wants, run, laid, answer };
};
