// The band. The simulator says who plays and from where; jam.js holds the page of music and band.js makes the sound.
// The model writes the next page only when an option is picked. The plain buttons change the page by rule.
const Jamming = ({ call, state, world, speed, ears, sample, line, el, button, direct, busy, own, spent, act, face, picture, parts, carries }) => {
  const TOOLS = JAM_DATA.instruments, CHAIRS = JAM_DATA.chairs, tool = n => TOOLS.find(t => t.name === n), rule = l => JAM_DATA.levels[l - 1], KEYS = 'C C♯ D E♭ E F F♯ G A♭ A B♭ B'.split(' ');
  const HERS = { louder: 'Louder', softer: 'Softer', busier: 'Busier', calmer: 'Calmer', higher: 'Higher', lower: 'Lower', rest: 'Rest', solo: 'Solo' }, ALL = { faster: 'Faster', slower: 'Slower', key_up: 'Key up', key_down: 'Key down', brighter: 'Brighter', darker: 'Darker', breakdown: 'Breakdown', everybody: 'Everybody back' };
  const MOST = 24, GAP = 8, LATE = 20000, DB = 45;
  let number = null, band = {}, me = null, page = null, pages = 0, since = 0, picked = 0, asking = false, sounding = null, player = null, chairs = {}, heardAt = 0, shown = '', box = null, stopAsk = null;
  const now = () => state()?.her.jam, bandOf = j => Object.fromEntries([[j.chair, { instrument: j.instrument, level: j.level }], ...j.players.map(p => [p.chair, { instrument: p.instrument, level: p.level, who: p.who }])]);
  const controls = () => [...Object.keys(HERS).filter(c => c !== 'solo' || rule(band[me].level).solo), ...Object.keys(ALL)], options = () => [...page.mine, ...page.jam];

  // A page written for one set of players, made to fit another: new players get a part by rule, and nobody has more than they can play.
  function fit(p, was) {
    const s = Jam.starter(p.bpm * 131 + p.key * 7 + pages, band, me), n = Jam.SCALES[p.scale].length, q = { ...p, parts: {}, mine: p.mine.length === s.mine.length ? p.mine : s.mine };
    for (const [c, x] of Object.entries(band)) q.parts[c] = Jam.fit(p.parts[c] && (!was[c] || was[c].instrument === x.instrument) ? p.parts[c] : Jam.SCALES[s.scale].length === n || c === 'Percussion' ? s.parts[c] : s.parts[c].map(m => [m[0], m[1], Math.min(m[2], n - 1), m[3], m[4]]), c, x.level);
    if (![...q.mine, ...q.jam].some(o => o.id === q.she_picks)) q.she_picks = q.jam[0].id; return Jam.check(q, band, me).length ? s : q;
  }
  function put(p) {
    page = p; const mine = p.parts[me]; call({ op: 'jam_page', world: world(), bpm: p.bpm, hers: [0, 1, 2, 3].map(b => mine.some(n => n[0] >> 4 === b)), options: [...controls(), ...options().map(o => o.label)] }); sounding = null; shown = '';
  }
  // Each part is heard from where its player is: how loud, how dull and from which side the simulator says.
  function chair(c) {
    const ctx = ears.ctx; if (!chairs[c]) { const g = ctx.createGain(), f = ctx.createBiquadFilter(), p = ctx.createStereoPanner(), e = ctx.createGain(), d = ctx.createDelay(3); f.type = 'lowpass'; g.gain.value = 0; e.gain.value = 0; g.connect(f).connect(p).connect(ears.out); g.connect(d).connect(e).connect(ears.out); chairs[c] = { g, f, p, e, d } }
    return chairs[c].g;
  }
  function place(j) {
    const list = [{ chair: j.chair, p: j.p || state().her.p }, ...j.players], got = call({ op: 'hear', world: world(), sounds: list.map(x => [DB, ...x.p]) }), t = ears.ctx.currentTime;
    list.forEach((x, i) => { chair(x.chair); const n = chairs[x.chair], [a, b] = got[i], loud = a ? ears.gainOf(a[0]) * 3 : 0; n.g.gain.setTargetAtTime(loud, t, .12); if (!a) return; n.f.frequency.setTargetAtTime(a[2], t, .12); n.p.pan.setTargetAtTime(ears.side(a[3]), t, .12); n.e.gain.setTargetAtTime(b ? ears.gainOf(b[0]) / ears.gainOf(a[0]) : 0, t, .12); if (b) n.d.delayTime.setTargetAtTime(Math.min(2.9, Math.max(0, b[1] - a[1])), t, .12) });
  }
  function play(j) {
    if (!speed()) { if (sounding) { player?.stop(); player = null; sounding = null } return }
    if (!ears.ctx || ears.ctx.state !== 'running') return;
    if (performance.now() - heardAt > 250) { heardAt = performance.now(); place(j) }
    if (sounding === page) return; const p = sounding = page; player ||= BAND.player(ears.ctx, { out: chair });
    player.page(Jam.notes(p, band), 960 / p.bpm, Object.fromEntries(j.players.map(x => [x.chair, x.who])));
  }
  function over() { player?.stop(.4); player = null; stopAsk?.abort(); number = page = sounding = null; band = {}; for (const c of Object.values(chairs)) for (const n of [c.p, c.e]) setTimeout(() => n.disconnect(), 900); chairs = {}; shown = '' }

  // About eight times a second.
  function tick() {
    const j = now(); if (!j) { if (number) over(); return }
    if (j.number !== number) { if (number) over(); number = j.number; band = bandOf(j); me = j.chair; pages = since = picked = 0; put(Jam.starter(Math.floor(Math.random() * 1e6), band, me)) }
    const b = bandOf(j); if (JSON.stringify(b) !== JSON.stringify(band)) { const was = band; band = b; put(fit(page, was)) }
    play(j);
    // Nobody has picked for eight bars: she takes her own favorite, if she may plan by herself.
    if (speed() && !asking && j.bars - Math.max(since, picked) >= GAP && pages < MOST && own()) { picked = j.bars; pick(page.she_picks, true) }
  }
  function change(id) { if (!page || !controls().includes(id)) return; picked = now()?.bars || 0; put(Jam.apply(page, id, band, me)); draw(true) }
  async function pick(id, herself) {
    const o = options().find(o => o.id === id || o.label === id); if (!o || asking || pages >= MOST) return; const mine = number, was = band, from = page, chair0 = me; asking = true; picked = now()?.bars || 0; draw(true); line(`${herself ? 'She picks' : 'Picked'}: ${o.label}. ${o.change}`, 'small');
    let got = null, why = '';
    try {
      const ask = await sample(); if (ask) {
        if (herself) spent(); pages++; since = now()?.bars || 0; const text = Jam.words(from, was, chair0, o.id); let bad = []; stopAsk = new AbortController(); const late = setTimeout(() => stopAsk?.abort(), LATE);
        try { for (let i = 0; i < 2 && !got; i++) { const p = await ask.json(text + (bad.length ? `\n\nYour last page was refused: ${bad.slice(0, 6).join('; ')}. Write it again without that.` : ''), { signal: stopAsk.signal, cache: false }); bad = Jam.check(p, was, chair0); if (!bad.length) got = p } } finally { clearTimeout(late) }
        why = 'Claude\'s page did not fit the rules, so the band varies what it plays.';
      }
    } catch { why = 'Claude did not answer in time, so the band varies what it plays.' }
    asking = false; stopAsk = null; if (number !== mine) return;
    // Buttons pressed and players who came in meanwhile are kept.
    if (got) { put(JSON.stringify(was) === JSON.stringify(band) ? got : fit(got, was)); line(`“${got.line}”`, 'small') } else { put(Jam.apply(page, controls().includes(o.id) ? o.id : 'vary', band, me)); if (why) line(why, 'small') }
    draw(true);
  }
  // Something she did in a plan.
  function done(x) { if (x === 'start') { act('Start a jam'); return true } if (x === 'stop' || !page) return; act('Change the jam'); if (controls().includes(x)) change(x); else pick(x, true) }

  const note = (j, t) => { const p = player?.position(); if (!p || !page) return new Set(); const step = p.seconds / (960 / page.bpm) * 64; return new Set(Object.entries(page.parts).filter(([, l]) => l.some(n => n[0] <= step && step < n[0] + Math.max(2, n[1]))).map(x => x[0])) };
  const small = (list, on, cls) => { const r = el('div', null, 'row ' + (cls || '')); r.append(...list.map(([t, f, off]) => button(t, f, off || !on))); return r };
  function playing(j) {
    const seats = el('div', null, 'chairs'); for (const c of CHAIRS) { const s = el('div', null, 'seat'), x = band[c], who = j.players.find(p => p.chair === c); s.dataset.chair = c; if (!x) s.classList.add('open'); s.append(x ? c === me ? picture(tool(x.instrument)) : face(x.who) : el('span', '', 'pic'), el('b', x ? c === me ? 'Daughter' : who?.who || x.who : 'Open'), el('small', x ? `${x.instrument}, level ${x.level}` : c)); seats.append(s) }
    const wait = pages && since + GAP > j.bars ? since + GAP - j.bars : 0, off = asking || wait > 0 || pages >= MOST, why = asking ? 'The model is writing the next page. The band plays on.' : pages >= MOST ? 'Claude has written all 24 pages for this jam. The buttons still work.' : wait ? `The next pick opens in ${wait} ${wait === 1 ? 'bar' : 'bars'}.` : 'Each pick keeps your computer busy once, or twice if the first page breaks a rule.';
    const cards = list => { const d = el('div', null, 'mats'); d.append(...list.map(o => { const b = el('button', null, 'pickone'); b.append(el('b', o.label), el('span', o.change)); b.disabled = off; b.onclick = () => { act('Change the jam'); pick(o.id) }; return b })); return d }, press = c => () => { act('Change the jam'); change(c) }, may = controls();
    const stop = button('End the music', () => call({ op: 'jam_stop', world: world() }));
    return [el('p', `${page.title}. ${page.bpm} beats a minute in ${KEYS[page.key]} ${page.scale}. Bar ${j.bars}.${j.full ? ' The band is full.' : ''}`, 'jamline'), seats,
      el('h3', `Her ${j.instrument.toLowerCase()}`), small(Object.entries(HERS).filter(([c]) => may.includes(c)).map(([c, t]) => [t, press(c)]), true), el('h3', 'The whole band'), small(Object.entries(ALL).map(([c, t]) => [t, press(c)]), true),
      el('h3', 'Ask the local model for the next page'), el('p', why + (own(true) ? ' If nobody picks for 8 bars, she takes her favorite, which counts toward her own plans.' : ''), 'small'), cards(page.mine), el('p', 'For everybody', 'small'), cards(page.jam), small([['End the music', stop.onclick]], true, 'last')];
  }
  function quiet() {
    const plays = state().her.plays, out = [];
    if (!plays) out.push(el('p', 'She can start a jam once she has the gene First Downbeat. It comes when she has heard the calls of 5 different species.'));
    else if (!plays.length) out.push(el('p', 'She can start a jam as soon as she can play something. Each instrument has a gene of its own, which comes when she makes that instrument. The voices come from speaking to you and from sending commands.'));
    else { out.push(el('p', 'She starts to play, and creatures near her that play come in one by one until all six chairs are taken. A jam lasts ten minutes at most.')); for (const p of plays) { const r = el('div', null, 'row'); r.append(button(`Start on the ${p.instrument.toLowerCase()}`, () => direct([{ do: 'start a jam', instrument: p.instrument }]), busy() || !!p.why_not), el('span', `Level ${p.level}.${p.why_not ? ` Not now: ${p.why_not}.` : ''}`, 'small')); out.push(r) } }
    const has = carries(), list = el('div', null, 'mats'); out.push(el('h3', 'Instruments she can make'), el('p', 'Each takes 10 energy and 10 seconds, and never wears out.', 'small'));
    for (const t of TOOLS.filter(t => t.needs)) { const b = el('button', null, 'slot wide'), short = Object.entries(t.needs).some(([n, k]) => (has[n] || 0) < k); b.append(picture(t), el('span', t.name), el('small', `${t.chair}. ${parts(t.needs)}`)); b.disabled = busy() || short; b.title = t.what; b.onclick = () => direct([{ do: 'build', name: t.name }]); list.append(b) }
    out.push(list); return out;
  }
  function draw(fresh) {
    if (!box || box.closest('[hidden]') || !state()) return; const j = now(), on = j && page;
    const key = on ? JSON.stringify([page.title, page.bpm, page.key, page.scale, j.bars, j.full, band, asking, pages, page.mine, page.jam, own(true)]) : JSON.stringify([state().her.plays, carries(), busy()]);
    if (fresh || key !== shown) { shown = key; const had = box.contains(document.activeElement) ? document.activeElement.textContent : ''; box.replaceChildren(...(on ? playing(j) : quiet())); if (had) [...box.querySelectorAll('button')].find(b => b.textContent === had && !b.disabled)?.focus({ preventScroll: true }) }
    if (on) { const lit = note(j); for (const s of box.querySelectorAll('.seat')) s.classList.toggle('lit', lit.has(s.dataset.chair)) }
  }
  // What her model is told, and may use.
  function told() {
    const j = now(), plays = state().her.plays;
    if (j && page) return { jam: { she_plays: j.instrument, players: j.players.map(p => `${p.who} on the ${p.instrument}`), chairs_open: CHAIRS.filter(c => !band[c]), bars: j.bars, now_playing: page.title, buttons: controls(), options: options().map(o => ({ to: o.label, change: o.change })) } };
    return plays ? { can_play: plays.map(p => ({ instrument: p.instrument, level: p.level, ...(p.why_not ? { not_now: p.why_not } : {}) })) } : {};
  }
  return { tick, draw, told, done, change, pick, set box(b) { box = b }, get page() { return page }, get band() { return band }, get asking() { return asking }, get playing() { return !!player?.position() } };
};
