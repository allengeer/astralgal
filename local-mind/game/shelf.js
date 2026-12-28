// The 100 books in the game: where they lie, her reading, and the notes she keeps (books.js holds the rules and draws the reader).
//   const shelf = Shelf({ call, state, world, fire, act, speak, line, direct, busy })     see app.js
//   shelf.tick()   puts the books of a new place where they lie     shelf.turned(result)   a page she has read or written
//   shelf.told()   what goes to her model     shelf.card(book)   the reader for a book she carries
window.Shelf = ({ call, state, world, fire, act, speak, line, direct, busy }) => {
  const all = BOOKS_DATA.books, hearts = Hearts(), codeOf = n => `B-${String(n).padStart(3, '0')}`, HERS = 100;
  let was = null; // the worlds from before the moons had books: theirs stay where they lay
  let b = BOOKS.make(BOOKS_DATA, ENTITIES.book_type), laid = '', last = null, open = null;
  const roll = (seed, code) => { let h = 2166136261; for (const c of `${seed}/${code}`) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h = Math.imul(h ^ h >>> 15, 2246822507); return ((h ^ h >>> 13) >>> 0) / 4294967296 };
  const thing = (code, where, seed) => { const x = b.get(code); return { n: +code.slice(2), name: x.name, what: x.what, where, roll: roll(seed, code), attributes: { author: x.author, subject: x.subject, ...(x.series ? { series: x.series.name, volume: `${x.series.volume} of ${x.series.of}` } : {}) } } };

  const here = l => l.filter(x => !b.get(x.code).held); // a book whose text is not in the game yet lies nowhere
  function tick() {
    const s = state(), w = world(), space = s.her.liminal?.name, key = [w.number, w.star, w.body, w.section, space || ''].join('-'); if (key === laid) return; laid = key; tell();
    const seed = 'world ' + w.number, old = { old: !!was?.includes(w.number) }; let list = null;
    if (space) list = here(b.within(seed, w.star, space, old)).map(x => thing(x.code, space, seed));
    else if (w.section === 6) list = here(b.on(seed, w.star, w.body, old)).map(x => thing(x.code, x.where, seed));
    else if (call({ op: 'tower', world: w.index })) list = [thing(codeOf(4 + Math.floor(roll(key, 'tower') * 96)), 'tower', key)];
    if (list) call({ op: 'lay', world: w.index, books: list, ...(space ? { space } : {}) });
  }
  // The simulator knows how far she is, so that it can refuse a page that is not there and tell when a goal is met.
  function tell() {
    const done = new Set(b.finished()), shelf = {};
    for (const x of all) { const read = b.reached(x.code), of = b.pages(x.code).length; if (read || done.has(x.code) || x.code === codeOf(HERS)) shelf[+x.code.slice(2)] = { name: x.name, read, of, done: done.has(x.code), held: hearts.has(x.code), fixed: hearts.fixed(x.code) } }
    // The one she writes counts when it holds three pages of hers.
    if (shelf[HERS]?.done && shelf[HERS].of < 3) shelf[HERS].fixed ||= 'The Hundredth Book needs three pages of her own first';
    call({ op: 'shelf', world: world().index, shelf, room: hearts.room });
  }
  // Adds the page to the result of the step, for her model.
  function turned(r) {
    const d = r.data || {};
    if (d.wrote) { const w = b.write(d.wrote); act('Write'); line(w.ok ? `She wrote page ${w.page} of The Hundredth Book: “${d.wrote}”` : w.why, w.ok ? 'step' : 'no'); tell(); open?.reader.update(); return }
    if (d.heart) { const b = hearts.took(codeOf(d.heart), d.belief); line(`${b ? `“${b}” ` : ''}From now on this colors how she sees things.`, 'step'); return tell() }
    if (d.let_go) { hearts.left(codeOf(d.let_go)); return tell() }
    if (!d.read) return;
    const code = codeOf(d.read), x = b.get(code); if (d.again) b.again(code);
    const p = b.read(code); if (!p) return;
    last = { book: x.name, standing: x.standing, title: p.title, page: p.page, of: p.of, text: p.text }; d.page = last; if (p.notes.length) d.notes_she_keeps = p.notes;
    act(d.aloud ? 'Read aloud' : 'Read'); line(`${x.name}, page ${p.page} of ${p.of}: ${p.title}.${p.last ? ' That was the last page.' : ''}`, 'step');
    if (d.aloud) speak(`${p.title}. ${p.text}`);
    if (p.finished) fire({ event: 'finishes_book', book: code });
    tell(); if (open?.code === code) open.reader.update();
  }
  function told() {
    const mine = state().her.bag.filter(t => t.book), notes = {};
    for (const n of b.notes()) (notes[n.book] ||= []).push(n.note);
    return { ...hearts.told(b.finished()), her_books: { carried: mine.map(t => { const c = codeOf(t.book), x = b.get(c); return { id: t.id, name: x.name, subject: x.subject, standing: x.standing, pages_read: b.reached(c), pages: b.pages(c).length } }), open_page: last && mine.some(t => t.name === last.book) ? last : null, notes_from_finished_books: notes } };
  }
  // One reader at a time, and it stays in place while the rest of the panel is drawn again.
  function card(t) {
    const code = codeOf(t.book); if (open?.id === t.id) { open.lock(); return open.box }
    open?.reader.remove(); const box = document.createElement('div'), pages = document.createElement('div'); box.append(pages);
    const reader = READER(pages, b, { code, page: Math.max(0, b.reached(code) - 1), turn: () => direct([{ do: 'read', item: t.id }]), speak });
    let lock = () => {};
    if (t.book === HERS) {
      const label = document.createElement('label'), text = document.createElement('textarea'), go = document.createElement('button'), say = document.createElement('p'), count = () => text.value.trim().split(/\s+/).filter(Boolean).length;
      label.textContent = 'A page for her to write, in 150 words at most'; label.style.cssText = 'display:block;margin-top:12px'; text.style.cssText = 'display:block;width:100%;margin-top:6px'; text.rows = 4; text.maxLength = 2000; label.append(text); go.textContent = 'Write it'; go.type = 'button'; say.className = 'small'; lock = () => { const n = count(); go.disabled = busy() || !n || n > 150; say.textContent = n ? `${n} of 150 words.` : 'She can also write a page of her own. Ask her to.' };
      text.oninput = () => lock(); go.onclick = () => { direct([{ do: 'write in book', text: text.value.trim() }]); text.value = ''; lock() }; box.append(label, go, say); lock();
    }
    open = { id: t.id, code, box, reader, lock }; return box;
  }
  const ready = t => b.finished().includes(codeOf(t.book)) && !hearts.has(codeOf(t.book)) && hearts.save().held.length < hearts.room;
  return { told2: tell, ready, tick, turned, told, card, hearts, stories: () => hearts.told(b.finished()), picture: n => all[n - 1], text: () => JSON.stringify({ ...b.save(), was: was || [], hearts: hearts.save() }), get books() { return b },
    // The numbers of the worlds of a visit that comes back; only the first time are they from before.
    since(numbers) { was ||= [...new Set(numbers)]; laid = '' },
    read(text) { if (text) { const s = JSON.parse(text); was = s.was || null; hearts.read(s.hearts); delete s.was; delete s.hearts; b = BOOKS.make(BOOKS_DATA, ENTITIES.book_type, s) } laid = ''; open = null } };
};
