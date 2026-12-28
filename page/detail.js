// Her attributes, her genome and the signals around her, in detail. Drawn from the running simulator, only while its page is open.
// DETAIL.tick(T) is called ten times a second. T: { page, mind, her, st, hers, onMap, call, core, creatures, klass, choose, tune, own }
const DETAIL = (() => {
  const $ = id => document.getElementById(id), N = 64, { ICON, ATTR, turn } = DAUGHTER;
  const esc = v => String(v).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), cap = s => s[0].toUpperCase() + s.slice(1), n1 = v => +v.toFixed(1), cells = v => `${n1(v)} cell${n1(v) === 1 ? '' : 's'}`;
  const GENES = PROGRESS_DATA.genes, SPAN = ['gamma', 'x_ray', 'ultraviolet', 'blue', 'green', 'red', 'near_infrared', 'far_infrared', 'microwave', 'radio'], BANDS = [...WORLD.wavelengths.bands].sort((a, b) => SPAN.indexOf(a.id) - SPAN.indexOf(b.id));
  const FOOT = GUESSES.her_cells_per_speed; // cells a second on foot for each point of speed
  const was = {}, changed = (k, v) => { const j = JSON.stringify(v); if (was[k] === j) return false; was[k] = j; return true };
  const bar = (name, part, say, note = '') => `<div class="bar"><span>${esc(name)}</span><i><b style="width:${Math.max(1, Math.min(100, part * 100)).toFixed(1)}%"></b></i><em>${esc(say)}</em>${note ? `<small>${esc(note)}</small>` : ''}</div>`;
  const beads = s => [...s].map(l => `<b class="bead ${l}">${l}</b>`).join('');
  const sum = s => { const v = [...s].map(l => 'ACGT'.indexOf(l)); return `${v[0]} × 16 + ${v[1]} × 4 + ${v[2]} + 1 = ${v[0] * 16 + v[1] * 4 + v[2] + 1}` };
  const reach = (T, zone, hz) => Math.max(0, Math.log(T.her.amplitude) * WORLD.attenuation.base_cells[zone] * Math.sqrt(8 / hz));
  const ZONES = ['Space', 'Thin air', 'Air', 'Treetops', 'Land', 'Shore', 'Sea', 'Deep dark', 'Rock'];

  // ---- attributes: six lines, each opens ----
  const ORDER = ['projection', 'speed', 'channels', 'skill', 'retina', 'vision'];
  const MORE = {
    projection: (v, T, hz) => `<h4>How far ${hz} Hz carries</h4>${ZONES.map(z => bar(z, reach(T, z, hz) / 40, cells(reach(T, z, hz)))).join('')}<p>Lower channels carry farther. Choose another channel under Signals.</p>`,
speed: v => `<h4>To cross the map on foot, 64 cells</h4>${[...new Set([1, 2, 4, 8, n1(v)])].sort((a, b) => a - b).map(s => bar(`Speed ${s}`, 1 / s, `${Math.round(64 / s / FOOT)} s`, s === n1(v) ? 'She is here' : '')).join('')}<p>On foot she covers ${n1(v * FOOT)} cells a second. With less than a quarter of her energy she goes at half speed.</p>`,
    channels: v => `<h4>To listen on all 64 channels</h4>${[...new Set([1, 4, 8, 16, 64, v])].sort((a, b) => a - b).map(c => bar(`${c} at once`, Math.ceil(64 / c) / 64, `${Math.ceil(64 / c)} s`, c === v ? 'She is here' : '')).join('')}<p>She listens for one second to each group of channels.</p>`,
    skill: v => { const by = {}; for (const s of SPECIES.species) (by[s.iron_per_end] ||= []).push(s.name); return `<h4>Chance that a creature follows her</h4>${Object.keys(by).map(Number).sort((a, b) => a - b).map(i => bar(`${i} iron`, v / (v + i), `${Math.round(v / (v + i) * 100)}%`, by[i].slice(0, 3).join(', '))).join('')}<p>Her skill, divided by her skill and the creature’s iron together. A creature that has lost iron follows more easily.</p>` },
    retina: v => `<h4>Dots across her view</h4>${[...new Set([8, 28, 36, 64, v])].sort((a, b) => a - b).map(r => bar(`Retina ${r}`, r / 64, `${r * 8}`, r === v ? 'She is here' : '')).join('')}<p>Her view is 80 degrees wide, so one dot is ${(80 / (v * 8)).toFixed(2)} degrees. Her retina stays the same in every body.</p>`,
    vision: v => `<h4>How distance blurs</h4>${[['Single dots', 2 * v], ['Blocks of 2', 4 * v], ['Blocks of 4', 8 * v]].map(([t, to], i) => bar(t, to / (8 * v), `${i ? to / 2 : 0} to ${to} cells`)).join('')}<p>She sees in full detail for ${cells(v)}. From twice that far, dots begin to merge.</p>`,
  };
  function attributes(T) {
    const box = $('attrlist'), a = T.her.attributes, hz = +$('chan').value;
    if (!box.firstChild) box.innerHTML = ORDER.map(k => `<details class="att" data-k="${k}"><summary><svg viewBox="0 0 92 72" aria-hidden="true"></svg><span><strong>${ATTR[k][0]}</strong><small></small></span><b class="val"></b></summary><div class="deep"></div></details>`).join('');
    for (const d of box.children) {
      const k = d.dataset.k, v = k === 'speed' ? n1(a[k]) : Math.max(1, Math.round(a[k])), own = T.own(k), help = T.her.boosts.filter(b => b.what === k || (k === 'projection' && b.what === 'amplitude'));
      if (changed('at' + k, v)) { d.querySelector('svg').innerHTML = ICON[k](v); d.querySelector('.val').textContent = v; d.querySelector('summary small').textContent = ATTR[k][2](v) }
      if (!d.open || !changed('deep' + k, [v, own, hz, help, Math.round(T.her.amplitude), !!T.her.worn])) continue;
      const code = DAUGHTER.letters(own), up = GENES.filter(g => g.effect?.attribute === k), max = WORLD.daughter[k].max, min = WORLD.daughter[k].min;
      d.querySelector('.deep').innerHTML = `<p>${esc(ATTR[k][3])}</p>${MORE[k](v, T, hz)}<h4>In her genome</h4><div class="letters">${beads('GAC')}<u></u>${beads(code)}</div><p>GAC means an attribute. ${code} is its value: ${sum(code)}, on a scale from ${min} to ${max}.</p>${T.her.worn ? '<p>She is wearing a companion genome now, so the number above is that one’s.</p>' : ''}${help.length ? `<p>Helped now: ${help.map(b => `${b.factor !== 1 && b.factor != null ? `times ${n1(b.factor)}` : `plus ${n1(b.add)}`} for ${b.seconds_left} s`).join(', ')}.</p>` : ''}${up.length ? `<h4>What raises it</h4>${up.map(g => `<p><strong>${esc(g.name)}</strong>, plus ${g.effect.add}. ${esc(g.how)}</p>`).join('')}` : ''}`;
    }
  }

  // ---- the genome: what she has as turns of the helix, what she can find in groups ----
  const KIND = { GCG: 'an action', AGA: 'a sense', AAA: 'a sampling rate', CTC: 'a pattern, joined for good', TGT: 'accepts a companion' };
  const LIFE = { 3: ['days in a row begun well fed before it breeds', 'days the young are carried', 'days until the young are grown'], 7: ['days between its seeds', 'days until it loses iron from age', 'how many cells its seeds spread', 'days until a seed comes up', 'the land its seeds need', 'the warmth its seeds need', 'the air its seeds need'] };
  let chosen = '';
  const level = g => g.most > 1 && g.have ? `<p><strong>Level ${g.copies} of ${g.most}</strong>, one for each copy in her genome.</p>` : '';
  function genome(T) {
    const have = T.mind.genes, copies = T.mind.copies, own = { ...Object.fromEntries(ORDER.map(k => [k, T.own(k)])), stories: T.hearts.room }, all = DAUGHTER.genes(WORLD.daughter, own, { list: GENES, have, counts: T.mind.counts, copies, stories: T.hearts.genes }), mine = all.filter(g => g.have);
    if (changed('mine', [mine, chosen, T.bonded])) {
      const g = mine.find(x => x.id === chosen) || mine[0], at = $('helix').contains(document.activeElement);
      $('helix').innerHTML = mine.map(x => `<button data-g="${esc(x.id)}" aria-pressed="${x === g}">${turn(x, T.bonded)}<span>${esc(x.name)}</span></button>`).join('');
      const l = g.letters, rest = l.slice(3), what = g.attr ? `GAC means an attribute. ${rest} is its value: ${sum(rest)}.` : l.startsWith('ATG') ? `ATG means a gene she has gained. ${rest} is its name.` : g.story ? `${l.slice(0, 3)} means a book she took to heart, her story number ${g.story}. ${rest} is the book.` : `TGT means she accepts a companion. ${rest} is what the companion may do.`;
      $('genecard').innerHTML = `<h3>${esc(g.name)}${g.value != null ? ` ${g.value}` : ''}</h3><div class="letters">${beads(l.slice(0, 3))}<u></u>${beads(rest)}</div><p>${esc(g.does)}</p><p>${esc(what)}</p>${level(g)}${g.attr ? '' : `<p>${esc(g.how)}</p>`}`;
      if (at) $('helix').querySelector('[aria-pressed=true]')?.focus({ preventScroll: true });
      $('genesum').textContent = `${mine.length} blocks: ${mine.filter(x => x.attr).length} attributes, ${have.length} gained gene${have.length === 1 ? '' : 's'}${T.hearts.genes.length ? `, ${T.hearts.genes.length} stor${T.hearts.genes.length === 1 ? 'y' : 'ies'}` : ''} and the place where her companion joins.${T.bonded ? ' The orange strand is her companion’s.' : ''}`;
    }
    const far = all.filter(g => g.of).map(g => [g.count, g.copies]), box = $('findlist'), wereOpen = changed('find', [have, far]) && [...box.querySelectorAll('details[open]')].map(d => d.dataset.n);
    if (wereOpen) {
      const held = box.contains(document.activeElement) && document.activeElement.parentNode.dataset.n, of = Object.fromEntries(all.map(g => [g.name, g]));
      const by = new Map(); for (const g of GENES) (by.get(g.group) || by.set(g.group, []).get(g.group)).push(g);
      $('findsum').textContent = `She has ${have.length} of ${GENES.length}. Open a group to see what each gene does and how she can get it.`;
      $('findlist').innerHTML = [...by].map(([name, gs]) => `<details data-n="${esc(name)}"><summary><span>${esc(name)}</span><em>${gs.filter(g => have.includes(g.name)).length} of ${gs.length}</em></summary>${name === 'Sight' ? `<div class="bands" role="img" aria-label="The ten bands of light, from gamma to radio">${BANDS.map(b => `<i class="${have.includes(b.gene) ? 'on' : ''}" style="--c:${b.tint}"></i>`).join('')}</div><div class="ends"><span>Gamma rays</span><span>Visible</span><span>Radio</span></div>` : ''}${gs.map(g => { const b = BANDS.find(b => b.gene === g.name); return `<details class="gene" data-n="${esc(g.name)}"><summary><span>${esc(g.name)}${of[g.name].have ? ' <b class="got">has it</b>' : ''}<small>${esc(g.does)}</small></span></summary><div class="deep"><div class="letters">${beads(g.code.slice(0, 3))}<u></u>${beads(g.code.slice(3))}</div><p>${esc(g.what)}</p>${b ? `<p>${esc(b.name)}: ${esc(b.wavelength)}. ${esc(cap(b.shows))}.</p>` : ''}<p><strong>${have.includes(g.name) ? 'She has it.' : 'To get it:'}</strong> ${esc(g.how)}</p>${level(of[g.name])}${of[g.name].have || of[g.name].of < 2 ? '' : bar('So far', of[g.name].count / of[g.name].of, `${n1(of[g.name].count)} of ${of[g.name].of}`)}</div></details>` }).join('')}</details>`).join('');
      for (const d of box.querySelectorAll('details')) { d.open = wereOpen.includes(d.dataset.n); if (d.dataset.n === held) d.firstChild.focus({ preventScroll: true }) }
    }
    let c = null; if (T.her.body) try { c = T.call({ op: 'inspect', world: T.hers, id: T.her.body }) } catch { }
    $('bodybox').hidden = !c; if (c && changed('body', [c.id, c.strand, c.iron])) {
      let v = 0, s = 0, r = 0, l = 0; const dna = c.strand.filter(b => !b.includes('Fe')), end = c.sex === 'male' ? 1 : 2, senses = c.senses;
      const say = (b, i) => { const p = b.replace(/[()]/g, ''), k = p.slice(0, 3); return i === 0 ? 'its zone' : i === 1 ? `its species, ${c.species.toLowerCase()}` : i >= dna.length - end ? (i === dna.length - 1 ? 'how it reproduces' : 'how many offspring') : k === 'GCG' ? `an action, ${c.verbs[v++]}` : k === 'AGA' ? `a sense, ${senses[s++]?.sense.toLowerCase()}` : k === 'AAA' ? `how fast that sense samples, ${senses[r++]?.hz} Hz` : k === 'GTA' ? LIFE[c.strand.filter(x => x.startsWith('GTA')).length]?.[l++] || 'how it lives' : KIND[k] || 'part of its strand' };
      $('bodyname').textContent = `The ${c.species.toLowerCase()} she is in`; $('bodysay').textContent = `${c.iron} of ${c.iron_full} iron left on each end. Its genome is its own; hers goes with her.`;
      $('bodyrows').innerHTML = dna.map((b, i) => `<div><code>${esc(b)}</code><span>${esc(cap(say(b, i)))}${b.includes('(') ? '. The pair in brackets carries a pattern' : ''}</span></div>`).join('');
    }
  }
  $('helix').onclick = e => { const b = e.target.closest('button'); if (b) { chosen = b.dataset.g; was.mine = '' } };

  // ---- signals: what reaches the spot where she stands, on each of the 64 channels ----
  const heard = new Float32Array(64), bars = new Float32Array(64); let scan = 0, near = [], drawn = 0;
  const WAY = ['east', 'southeast', 'south', 'southwest', 'west', 'northwest', 'north', 'northeast'];
  const kindOf = c => SPECIES.species[c.sp], owner = hz => near.find(c => c.d <= Math.min(WORLD.biofield.max_cells, c.ring * 1.1) && kindOf(c).biofield_channels_hz.includes(hz));
  const volume = a => a >= 6 ? 'loud' : a >= 1 ? 'clear' : a > .05 ? 'faint' : 'quiet';
  function listen(T) {
    if (!T.onMap) { heard.fill(0); near = []; return }
    const p = T.her.p, at = Math.floor(p[1]) * N + Math.floor(p[0]), d = Math.max(0, Math.min(31, Math.floor(p[2])));
    for (let i = 0; i < 8; i++) { scan = (scan + 1) % 64; heard[scan] = new Float32Array(T.core.memory.buffer, T.core.field(T.hers, scan + 1, d), N * N)[at] }
    near = T.creatures().map(c => { const x = c.x - p[0], y = c.y - p[1], z = c.z - p[2]; return { ...c, dz: z, d: Math.hypot(x, y, z), way: Math.hypot(x, y) < 1 ? 'right here' : WAY[(Math.round(Math.atan2(y, x) / Math.PI * 4) + 8) % 8] } }).filter(c => c.d < 26 && c.id !== T.her.body).sort((a, b) => a.d - b.d);
  }
  function spectrum(T) {
    const c = $('spec'), w = c.clientWidth, h = c.clientHeight, r = devicePixelRatio || 1; if (!w) return; if (c.width !== Math.round(w * r) || c.height !== Math.round(h * r)) { c.width = Math.round(w * r); c.height = Math.round(h * r) }
    const g = c.getContext('2d'), base = h - 20, k = w / 64, hz = +$('chan').value, y = a => Math.min(1, Math.log1p(a) / 3.6) * (base - 6); g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h);
    g.fillStyle = '#e3dbe9'; g.fillRect((hz - 1) * k - 1.5, 0, k + 3, base); g.strokeStyle = '#b5a5c4'; g.setLineDash([3, 4]); g.beginPath(); g.moveTo(0, base - y(1)); g.lineTo(w, base - y(1)); g.stroke(); g.setLineDash([]);
    for (let i = 0; i < 64; i++) { bars[i] += (heard[i] - bars[i]) * .35; const who = heard[i] > .05 && owner(i + 1), q = Math.max(2, y(bars[i])); g.fillStyle = q <= 2 ? '#cfc3da' : who ? ({ Wanderer: '#8b7f9b' })[T.klass(who.sp)[0]] || T.klass(who.sp)[1] : '#8a4fd0'; g.beginPath(); g.roundRect(i * k + .8, base - q, Math.max(1, k - 1.6), q, 1.5); g.fill() }
    g.fillStyle = '#66597a'; g.font = '13px "Hanken Grotesk",sans-serif'; for (const f of [1, 16, 32, 48, 64]) { const t = f === 64 ? '64 Hz' : String(f), m = g.measureText(t).width; g.fillText(t, Math.max(0, Math.min(w - m, (f - .5) * k - m / 2)), h - 3) }
  }
  function signals(T) {
    listen(T); spectrum(T); if (performance.now() - drawn < 300) return; drawn = performance.now();
    const hz = +$('chan').value, a = heard[hz - 1], who = [...new Set(near.filter(c => c.d <= Math.min(WORLD.biofield.max_cells, c.ring * 1.1) && kindOf(c).biofield_channels_hz.includes(hz)).map(c => kindOf(c).name))], h = T.her, zone = h.orbit ? 'Space' : h.zone;
    if (document.activeElement !== $('sigchan')) $('sigchan').value = hz; $('sighz').textContent = `${hz} Hz`;
    $('sigsay').textContent = !T.onMap ? 'She is off the map, so no biofields reach her.' : `${cap(volume(a))} where she stands${who.length && a > .05 ? `: ${who.slice(0, 3).join(', ').toLowerCase()}` : ''}${!who.length && hz === WORLD.biofield.nonliving.channel_hz && a > .05 ? '. Portals hum on this channel' : ''}.`;
    const base = WORLD.attenuation.base_cells[zone]; let send = '';
    if (base) { const r = reach(T, zone, hz), sp = WORLD.signals.speed_cells_per_second[zone], m = WORLD.signals.message; send = bar('Command', m.command_letters / hz / 9, `${n1(m.command_letters / hz)} s`, `${m.command_letters} letters`) + bar('Travel', r / sp / 9, `${n1(r / sp)} s`, `${cells(r)} to the edge of her reach`) + bar('Answer', m.reply_letters / hz / 9, `${n1(m.reply_letters / hz)} s`, `${m.reply_letters} letters`) }
    if (changed('send', [send, zone])) { $('sendrows').innerHTML = send || '<p>Nothing here can answer a command.</p>'; $('sendsay').textContent = base ? `From ${zone.toLowerCase()} she is heard ${cells(reach(T, zone, hz))} away on this channel. A signal goes ${WORLD.signals.speed_cells_per_second[zone]} cells a second here.` : '' }
    const kinds = new Map(); for (const c of near) { const k = kinds.get(c.sp); if (k) k.n++; else kinds.set(c.sp, { ...c, n: 1 }) }
    const rows = [...kinds.values()].slice(0, 12).map(c => { const ch = kindOf(c).biofield_channels_hz, best = Math.max(...ch.map(f => heard[f - 1])); return { id: c.id, sp: c.sp, name: kindOf(c).name, n: c.n, where: c.way === 'right here' ? (Math.abs(c.dz) < 1 ? 'right here' : `${Math.round(Math.abs(c.dz))} ${c.dz > 0 ? 'below' : 'above'} her`) : `${Math.round(c.d)} ${Math.round(c.d) === 1 ? 'cell' : 'cells'} ${c.way}`, ch, on: c.d <= Math.min(WORLD.biofield.max_cells, c.ring * 1.1) && best >= 1 } });
    // Rows stay where they are while their numbers change, and the list is made again only when the pointer is elsewhere: a click must not miss.
    const box = $('nearlist'), line = q => `${cap(q.where)}. ${q.on ? 'Reaches her' : 'Out of reach'}`, title = q => q.name + (q.n > 1 ? `, ${q.n}` : '');
    for (const q of rows) { const r = box.querySelector(`[data-sp="${q.sp}"]`); if (r) { const b = r.firstChild; b.dataset.id = q.id; if (b.querySelector('small').textContent !== line(q)) b.querySelector('small').textContent = line(q); if (b.querySelector('strong').textContent !== title(q)) b.querySelector('strong').textContent = title(q) } }
    if (!box.matches(':hover') && !box.contains(document.activeElement) && changed('near', rows.map(q => q.sp).sort())) box.innerHTML = rows.length ? rows.map(q => `<div class="near" data-sp="${q.sp}"><button data-id="${q.id}"><i style="background:${T.klass(q.sp)[1]}"></i><span><strong>${esc(title(q))}</strong><small>${esc(line(q))}</small></span></button>${q.ch.map(f => `<button class="hz" data-hz="${f}" aria-label="Tune to ${f} hertz">${f} Hz</button>`).join('')}</div>`).join('') : '<p class="small">Nothing alive within 26 cells.</p>';
    const go = T.st.signals.filter(s => !s[1]), asks = go.filter(s => !s[4]).length, ans = go.length - asks;
    $('onway').textContent = go.length ? `${asks} command${asks === 1 ? '' : 's'} and ${ans} answer${ans === 1 ? '' : 's'} on the way.` : 'No messages on the way.';
  }
  let tune = () => { }, choose = () => { };
  $('sigchan').oninput = e => tune(+e.target.value);
  const at = e => { const r = $('spec').getBoundingClientRect(); tune(Math.max(1, Math.min(64, 1 + Math.floor((e.clientX - r.left) / r.width * 64)))) };
  $('spec').onpointerdown = e => { $('spec').setPointerCapture(e.pointerId); at(e) }; $('spec').onpointermove = e => { if (e.buttons) at(e) };
  $('nearlist').onclick = e => { const b = e.target.closest('button'); if (b) b.dataset.hz ? tune(+b.dataset.hz) : choose(+b.dataset.id) };

  function tick(T) { tune = T.tune; choose = T.choose; if (T.page === 'Daughter') attributes(T); if (T.page === 'Genome') genome(T); if (T.page === 'Signals') signals(T) }
  return { tick };
})();
