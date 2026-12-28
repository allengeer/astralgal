/* The 100 books: where each lies, which page she has reached, the notes she keeps, and a reader. No dependencies.

   const b = BOOKS.make(books, entities.book_type, saved)     books is books.json
   b.lies(seed)            where all 100 lie in the world with that seed, always the same for one seed:
                           { 'B-001': { star, body, where: 'Shore' } } on a map, or { star, space: 'Sleep' } in a Liminal space
                           Books lie on planets 0 to 3 and moons 8 to 19, which have ground. A world begun before 2026-12-28 has them on bodies 0 to 7:
                           give lies, on and within { old: true } as their last value for such a world, and all stays where it was.
   b.on(seed, star, body)  the books of one map: [{ code, where }]        b.within(seed, star, space) the same for a Liminal space
   b.cell(seed, code, cells)   one of the cells you list for its 'where', always the same one for one seed. cells must be in a fixed order.
   b.taken(code, world, false)    she took the first copy in that world, so do not lay it there again. b.isTaken(code, world)
   b.read(code)            opens her next page: { title, text, page, of, last, notes, finished }. Call it after her 20 seconds. finished is true once, for
                           PROGRESS.fire({ event: 'finishes_book', book: code }). null after the last page; b.again(code) starts over.
   b.write(text)           adds a page to B-100, before its last page: { ok, why }
   b.pages(code)           all pages, with hers     b.reached(code)  how many she has read     b.notes()  [{ book, note }] for her model
   b.slots(codes)          how many entries these books make in her inventory: a series is shown as one
   b.save()                a plain object

   const r = READER(element, b, { code, page: 0, turn: () => {}, speak: text => {}, seconds: 20, close: () => {} })
   shows the pages she has read. turn asks the game for her next page; call r.update() once it is read. r.remove() */
const BOOKS = (() => {
  // A small fixed random source, so that a world always has its books in the same places.
  const random = (...seed) => { let h = 1779033703; for (const c of seed.join('/')) { h = Math.imul(h ^ c.charCodeAt(0), 3432918353); h = h << 13 | h >>> 19 } return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); h = (h ^ h >>> 16) + 0x6D2B79F5 | 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t ^= t + Math.imul(t ^ t >>> 7, 61 | t); return ((t ^ t >>> 14) >>> 0) / 4294967296 } };
  const LIMINAL = new Set(['Sleep', 'Dreams']), HOME = 8, STARS = 8, BODIES = 8, PLANETS = [0, 1, 2, 3], MOONS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19], ON_MOONS = new Set(['Land', 'Mountain', 'Portal', 'Space']); // a moon has no sea, trees or air

  function make(data, rules, saved) {
    const list = data.books || data, by = new Map(list.map(b => [b.code, b])), s = saved ? JSON.parse(JSON.stringify(saved)) : { read: {}, done: [], wrote: [], took: {} }, cache = new Map();
    const own = rules.only_one_book_has, HERS = own.book, most = own.pages_at_most, words = own.action.effects[0].words_at_most;
    function lies(seed, { old = false } = {}) {
      const key = (old ? 'old ' : 'new ') + seed; if (cache.has(key)) return cache.get(key);
      const r = random('books', seed), pick = l => l[Math.floor(r() * l.length)], out = {}, maps = b => b.origin.places.filter(p => !LIMINAL.has(p)), series = {};
      const order = list.map(b => [r(), b]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
      const free = (b, k) => !b.series || !(series[b.series.name] ||= []).includes(k), put = (b, v, k) => { out[b.code] = v; if (b.series) (series[b.series.name] ||= []).push(k) };
      for (const b of order) if (Object.keys(out).length < HOME && maps(b).length && free(b, '0-0')) put(b, { star: 0, body: 0, where: pick(maps(b)) }, '0-0');
      for (const b of order) while (!out[b.code]) {
        const star = Math.floor(r() * STARS), where = pick(b.origin.places);
        if (LIMINAL.has(where)) { if (free(b, star + where)) put(b, { star, space: where }, star + where); continue }
        const body = old ? Math.floor(r() * BODIES) : pick(ON_MOONS.has(where) ? [...PLANETS, ...MOONS] : PLANETS), k = star + '-' + body; if (k !== '0-0' && free(b, k)) put(b, { star, body, where }, k);
      }
      cache.set(key, out); return out;
    }
    const pages = code => { const p = by.get(code).pages; return code === HERS ? [...p.slice(0, -1), ...s.wrote.map((text, i) => ({ title: `Her page ${i + 1}`, text, hers: true })), p.at(-1)] : p };
    const reached = code => Math.min(s.read[code] || 0, pages(code).length);
    return {
      lies, on: (seed, star, body, options) => Object.entries(lies(seed, options)).filter(([, p]) => p.star === star && p.body === body).map(([code, p]) => ({ code, where: p.where })),
      within: (seed, star, space, options) => Object.entries(lies(seed, options)).filter(([, p]) => p.star === star && p.space === space).map(([code]) => ({ code })),
      cell: (seed, code, cells) => cells.length ? cells[Math.floor(random('cell', seed, code)() * cells.length)] : null,
      taken(code, world, put) { const l = s.took[world] ||= []; if (put) s.took[world] = l.filter(c => c !== code); else if (!l.includes(code)) l.push(code) }, isTaken: (code, world) => !!s.took[world]?.includes(code),
      get: code => by.get(code), pages, reached, again: code => { s.read[code] = 0 },
      read(code) {
        const p = pages(code), i = reached(code); if (i >= p.length) return null;
        s.read[code] = i + 1; const last = i === p.length - 1, finished = last && !s.done.includes(code); if (finished) s.done.push(code);
        return { ...p[i], page: i + 1, of: p.length, last, finished, notes: last ? by.get(code).teaches : [] };
      },
      write(text) {
        text = String(text || '').trim(); const n = text.split(/\s+/).filter(Boolean).length;
        if (!n) return { ok: false, why: 'There is nothing to write.' };
        if (n > words) return { ok: false, why: `A page holds ${words} words at most. This has ${n}.` };
        if (pages(HERS).length >= most) return { ok: false, why: 'The book is full.' };
        const at = by.get(HERS).pages.length - 1 + s.wrote.length; s.wrote.push(text); if (reached(HERS) > at) s.read[HERS]++;
        return { ok: true, page: at + 1 };
      },
      notes: () => s.done.flatMap(c => by.get(c).teaches.map(note => ({ book: by.get(c).name, standing: by.get(c).standing, note }))), finished: () => [...s.done],
      slots: codes => new Set(codes.map(c => by.get(c)?.series?.name || c)).size,
      save: () => JSON.parse(JSON.stringify(s)),
    };
  }
  return { make };
})();

const READER = (element, b, { code, page = 0, turn, speak, seconds = 20, close } = {}) => {
  const el = (t, text, c) => { const e = document.createElement(t); if (text != null) e.textContent = text; if (c) e.className = c; return e };
  const style = el('style', `.bk{box-sizing:border-box;max-width:620px;margin:0 auto;padding:18px 20px;border-radius:12px;background:#fbf4e4;color:#33261a;font:17px/1.6 Georgia,'Times New Roman',serif;text-align:left}
.bk-top{display:flex;gap:14px;align-items:center;border-bottom:1px solid #d9c8a4;padding-bottom:12px}.bk-top i{flex:none;width:64px;height:64px;color:#7a4b23}.bk-top svg{width:64px;height:64px}.bk-top h3{margin:0;font-size:21px;line-height:1.25}.bk-top p{margin:2px 0 0;font-size:14px;color:#6b563d}
.bk h4{margin:16px 0 4px;font-size:18px}.bk-text{white-space:pre-line;min-height:9em;overflow-wrap:anywhere}.bk-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:14px;font:14px/1.3 system-ui,sans-serif}.bk-row span{flex:1;min-width:90px;text-align:center;color:#6b563d}
.bk button{font:600 14px/1.2 system-ui,sans-serif;min-height:40px;padding:8px 14px;border-radius:8px;border:1px solid #a98a5b;background:#fffaf0;color:#33261a;cursor:pointer}.bk button:disabled{opacity:.45;cursor:default}.bk button:focus-visible{outline:3px solid #7a4b23;outline-offset:2px}.bk ul{margin:6px 0 0;padding-left:20px;font-size:16px}`);
  const box = el('section', null, 'bk'); element.append(style, box); let at = page, waiting = false, timer = null;
  function draw(focus) {
    const book = b.get(code), p = b.pages(code), n = b.reached(code); at = Math.max(0, Math.min(at, n - 1)); box.setAttribute('aria-label', book.name);
    const top = el('div', null, 'bk-top'), pic = el('i'), who = el('div'); pic.innerHTML = book.image; pic.setAttribute('aria-hidden', 'true');
    who.append(el('h3', book.name), el('p', `By ${book.author}${book.series ? `. ${book.series.name}, volume ${book.series.volume} of ${book.series.of}` : ''}`), el('p', { true: 'Everything in it is so.', legend: 'A story.', disputed: 'Not everyone agrees with it.' }[book.standing])); top.append(pic, who);
    const text = el('div', n ? p[at].text : book.what, 'bk-text'), row = el('div', null, 'bk-row'), key = (t, f, off, k) => { const x = el('button', t); x.type = 'button'; x.disabled = !!off; x.onclick = f; x.dataset.k = k; row.append(x) };
    const front = n > 0 && at === n - 1, end = front && n === p.length;
    key('Back', () => { at--; draw('back') }, at <= 0 || !n, 'back'); row.append(el('span', waiting ? 'She is reading…' : n ? `Page ${at + 1} of ${p.length}` : `${p.length} pages, none read yet`));
    if (n && !front) key('Next', () => { at++; draw('next') }, false, 'next');
    else if (turn && !end) key(n ? 'Read on' : 'Read', () => { waiting = true; draw(); clearTimeout(timer); timer = setTimeout(() => { waiting = false; draw() }, seconds * 3000); turn() }, waiting, 'next');
    if (speak && n) key('Read aloud', () => speak(`${p[at].title}. ${p[at].text}`), false, 'speak'); if (close) key('Close', close, false, 'close');
    box.replaceChildren(top, el('h4', n ? p[at].title : 'Closed'), text);
    if (end) { const u = el('ul'); book.teaches.forEach(t => u.append(el('li', t))); box.append(el('h4', 'What she keeps from it'), u) }
    box.append(row); if (focus) (box.querySelector(`[data-k="${focus}"]:not(:disabled)`) || box.querySelector('button:not(:disabled)'))?.focus({ preventScroll: true });
  }
  draw();
  return { update() { const had = box.contains(document.activeElement); waiting = false; clearTimeout(timer); at = b.reached(code) - 1; draw(had && 'next') }, open(c, i = 0) { code = c; at = i; waiting = false; draw() }, remove() { clearTimeout(timer); box.remove(); style.remove() } };
};
