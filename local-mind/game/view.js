/* Daughter, her attributes and her genes, drawn from live values. No dependencies.
   const v = DAUGHTER.view(element, state, options); v.update(state) redraws only what changed; v.remove().
   state   { attributes: {projection, speed, channels, skill, retina, vision},
             genes: DAUGHTER.genes(world.daughter, attributes, {list, have, counts, copies}),
                                           list is progress.json's genes; have, the names she holds; counts, {name: how far she is}; copies, {name: 1 to 5},
                                           for the genes that can have copies, and that is her level
             firsts: {item: [n, 436], action: [n, 401], gene: [n, 28], discovery: [n, 3]},   optional, her achievements so far
             memory: {short: [item], long: [item], short_places: 8, long_places: 32, stays: 600},   optional
                                           item {name, what, where, how_many, count, note, importance, left}; what is creature, source,
                                           item, place, event or companion; left is the seconds until a short-term item moves on
             energy: {now, full},          optional, draws a bar
             companion: true }             draws the third strand
   A gene  { id, name, letters, have, value, attr, does, how, count, of }   have false draws an empty place; letters may be ''
   options { edit: (attribute, value) => {}   adds a slider to each attribute
             pick: gene => {},                called when a gene is chosen
             give: gene => {} }               adds a button that gives or takes away a gene */
const DAUGHTER = (() => {
  const FIGURE = `<ellipse cx="100" cy="192" rx="48" ry="6" fill="#d9cfe2" transform="rotate(0 100 192)"/><path d="M88 158V186M112 158V186" fill="none" stroke="#f0b48c" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" /><path d="M88 188H80M112 188H120" fill="none" stroke="#1b0d0a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" /><path d="M80 104C64 116 54 126 48 140M120 104C138 98 148 84 154 66" fill="none" stroke="#f0b48c" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" /><path d="M84 94H116L142 164C120 172 80 172 58 164Z" fill="#e3262e" /><path d="M104 94H116L142 164C132 168 122 170 112 170Z" fill="#b8161f" /><path d="M58 60C54 22 78 8 100 8C122 8 146 22 142 60C142 76 146 88 150 98H50C54 88 58 76 58 60Z" fill="#3a1c12" /><path d="M92 82H108V98C104 104 96 104 92 98Z" fill="#dd9b72" /><path d="M68 58C68 38 82 34 100 34C118 34 132 38 132 58C132 80 116 92 100 92C84 92 68 80 68 58Z" fill="#f0b48c" /><path d="M66 60C70 38 86 40 104 26C112 38 128 40 134 60C140 30 122 14 100 14C78 14 60 30 66 60Z" fill="#3a1c12" /><circle cx="86" cy="62" r="5" fill="#1b0d0a"/><circle cx="84.5" cy="60.25" r="1.75" fill="#fff"/><circle cx="114" cy="62" r="5" fill="#1b0d0a"/><circle cx="112.5" cy="60.25" r="1.75" fill="#fff"/><path d="M90 77C96 82 104 82 110 77" fill="none" stroke="#a8432f" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" /><ellipse cx="78" cy="73" rx="5" ry="3" fill="#e98f73" transform="rotate(0 78 73)"/><ellipse cx="122" cy="73" rx="5" ry="3" fill="#e98f73" transform="rotate(0 122 73)"/><path d="M162 49.56A12 12 0 0 1 168 62" fill="none" stroke="#8a4fd0" stroke-width="4" stroke-linecap="round"/><path d="M167 40.86A22 22 0 0 1 178 62" fill="none" stroke="#8a4fd0" stroke-width="4" stroke-linecap="round"/><path d="M172 32.16A32 32 0 0 1 188 62" fill="none" stroke="#8a4fd0" stroke-width="4" stroke-linecap="round"/>`;
  const HUE = { A: '#d19a00', C: '#d0488a', G: '#3f8f35', T: '#2b78b8' }, PAIR = { A: 'T', T: 'A', C: 'G', G: 'C' };
  const ATTR = {
    projection: ['Projection', 64, v => `Heard ${cells(v)} away`, 'How far she can send a signal, in Air at 8 Hz.'],
    vision: ['Vision', 64, v => `Sharp to ${cells(v)}`, 'How far away she still sees everything in full detail.'],
    speed: ['Speed', 8, v => `${cells(+(v * 0.3).toFixed(1))} a second on foot`, 'How fast she moves.'],
    channels: ['Channels', 64, v => `${v} signal${v === 1 ? '' : 's'} at once`, 'How many channels she can use at the same time.'],
    skill: ['Skill', 10, v => `A wolf follows her ${Math.round(v / (v + 4) * 100)}% of the time`, 'How likely a creature is to follow her.'],
    retina: ['Retina', 64, v => `${v * 8} by ${v * 8} dots`, 'How fine her picture of the world is.'],
  };
  const cells = n => `${n} cell${n === 1 ? '' : 's'}`;
  const esc = v => String(v).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const letters = v => [16, 4, 1].map(p => 'ACGT'[Math.floor((v - 1) / p) % 4]).join('');
  const cap = s => s ? s[0].toUpperCase() + s.slice(1) : '';

  function genes(d, attributes, { list = [], have = [], counts = {}, copies = {} } = {}) {
    const out = (d.attributes_order || Object.keys(attributes)).map(k => ({ id: k, attr: k, name: ATTR[k]?.[0] || cap(k), letters: 'GAC' + letters(attributes[k]), value: attributes[k], have: true, does: ATTR[k]?.[3] || '', how: 'She starts with it.' }));
    for (const g of [...list].sort((a, b) => a.number - b.number)) out.push({ id: g.code, name: g.name, letters: g.code, have: have.includes(g.name), what: g.what, does: g.does, how: g.how, count: Math.min(counts[g.name] || 0, g.test?.count || 1), of: g.test?.count || 1, unit: { seconds_in_body: ' seconds', cells_travelled: ' cells' }[g.test?.event] || '', effect: g.effect, most: g.effect?.copies || 1, copies: have.includes(g.name) ? copies[g.name] || 1 : 0 });
    if (d.companion?.accepts) out.push({ id: 'companion', name: 'Companion', letters: d.companion.accepts, have: true, what: '', does: 'Lets her hold a companion, whose strand winds around hers.', how: 'She starts with it.' });
    return out;
  }

  const GLYPH = { // 24 x 24
    creature: '<circle cx="12" cy="15" r="5"/><circle cx="6" cy="8" r="2.4"/><circle cx="12" cy="5.5" r="2.4"/><circle cx="18" cy="8" r="2.4"/>', source: '<path d="M12 22V10M12 14C6 14 4 10 4 5C10 5 12 9 12 14C12 9 14 6 20 6C20 11 17 14 12 14Z" stroke="currentColor" stroke-width="1.5"/>',
    item: '<path d="M12 3L20 8V16L12 21L4 16V8Z"/>', place: '<path d="M12 2C7 2 4 6 4 10C4 15 12 22 12 22C12 22 20 15 20 10C20 6 17 2 12 2ZM12 13A3 3 0 1 1 12 7A3 3 0 0 1 12 13Z" fill-rule="evenodd"/>',
    event: '<path d="M13 2L5 14H11L10 22L19 9H13Z"/>', companion: '<path d="M3 4H21V16H12L7 21V16H3Z"/>' };
  const KIND = { creature: '#d0488a', source: '#3f8f35', item: '#d19a00', place: '#2b78b8', event: '#c4601c', companion: '#8a4fd0' };
  const glyph = (m, x = '') => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="color:${KIND[m.what] || '#231834'}" ${x}>${GLYPH[m.what] || GLYPH.event}</svg>`;
  const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  const CSS = `.dv{--p:#8a4fd0;--v:#d19a00;--s:#0b857a;background:#fffdf8;color:#231834;border-radius:6px;overflow:clip;font-size:16px;line-height:1.4}.dv *{box-sizing:border-box}
.dv-top{display:grid;grid-template-columns:minmax(0,1fr)}.dv-map{position:relative;background:#f3eef6;display:grid;align-content:center}.dv-map>svg{display:block;width:100%;height:auto}.dv-map text{font:700 15px/1 inherit;font-family:inherit;fill:#66597a}
.dv-en{padding:0 18px 18px;font-weight:700}.dv-en i{display:block;height:8px;border-radius:4px;background:#e3dbe9;margin-top:6px;overflow:hidden}.dv-en b{display:block;height:100%;background:#3f8f35}
.dv-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:1px;background:#e3dbe9}.dv-card{background:#fffdf8;padding:16px 18px;display:grid;grid-template-columns:92px minmax(0,1fr);gap:4px 16px;align-items:center;align-content:center;transition:background .2s}.dv-card.on{background:#e7deee}.dv-card svg{width:92px;height:72px;display:block}.dv-card strong{font-size:17px;display:flex;justify-content:space-between;gap:8px;align-items:baseline}.dv-card strong span{font-size:28px;line-height:1;font-variant-numeric:tabular-nums}.dv-card small{font-size:15px;color:#66597a;display:block;margin-top:2px}.dv-card input{grid-column:1/-1;width:100%;min-height:32px;height:32px;padding:0;margin:0;border:0;background:none;accent-color:var(--c)}
.dv-low{padding:24px 18px 22px;border-top:1px solid #e3dbe9}.dv-low h3{margin:0 0 6px;font-size:22px;color:inherit}.dv-hel{display:flex;flex-wrap:wrap;row-gap:14px;margin:10px 0 18px}
.dv .dv-g{all:unset;box-sizing:border-box;cursor:pointer;width:116px;padding:6px 0 10px;border-radius:6px;text-align:center;display:flex;flex-direction:column;justify-content:flex-start}.dv .dv-g:hover{background:#f3eef6}.dv .dv-g.on{background:#e7deee}.dv .dv-g:focus-visible,.dv input:focus-visible{outline:3px solid #fff;outline-offset:-3px}.dv-g svg{display:block;width:116px;height:96px;overflow:visible}.dv-l{display:flex;justify-content:center;gap:2px;margin:2px 0 6px}.dv-l b{width:16px;height:20px;border-radius:3px;color:#fffdf8;font-size:13px;line-height:20px;background:var(--h)}.dv-g.no .dv-l b{background:none;color:#66597a;box-shadow:inset 0 0 0 1px #b5a5c4}.dv-g span{display:block;font-weight:700;font-size:14px;line-height:1.2;padding:0 4px;hyphens:auto}.dv-g em{display:block;font-style:normal;font-size:13px;color:#66597a;margin-top:2px}
.dv-g s{display:flex;justify-content:center;gap:4px;text-decoration:none;margin-top:5px}.dv-g q{quotes:none;width:12px;height:6px;border-radius:3px;background:#e3dbe9}.dv-g q::before,.dv-g q::after{content:none}.dv-g q.on{background:#d19a00}.dv-g i{display:block;height:5px;margin:5px 14px 0;border-radius:3px;background:#e3dbe9;overflow:hidden}.dv-g u{display:block;height:100%;background:#3f8f35}.dv-mem{padding:24px 18px 26px;border-top:1px solid #e3dbe9}.dv-mem:empty{display:none}.dv-mem h3{margin:0 0 6px;font-size:22px;color:inherit}.dv-mem h4{margin:18px 0 8px;font-size:17px}.dv-mem p{margin:0}.dv-st{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:14px 8px}.dv-lt{display:grid;grid-template-columns:repeat(auto-fill,minmax(44px,1fr));gap:6px}
.dv .dv-m{all:unset;box-sizing:border-box;text-align:center;font-size:13px;line-height:1.2;border-radius:6px}.dv button.dv-m{cursor:pointer}.dv button.dv-m:hover,.dv .dv-m.on{background:#e7deee}.dv .dv-m:focus-visible{outline:3px solid #fff}.dv-m .ring{display:block;position:relative;width:72px;height:72px;margin:4px auto}.dv-m .ring>svg{position:absolute;inset:0;width:100%;height:100%}.dv-m .ring>svg+svg{inset:21px;width:30px;height:30px}.dv-m b,.dv-m em{display:block;font-style:normal}.dv-m em{color:#66597a;padding-bottom:4px}.dv-lt .dv-m{display:grid;place-items:center;aspect-ratio:1;background:#f3eef6}.dv-lt .dv-m.free{background:none;box-shadow:inset 0 0 0 1px #cfc3da}.dv-lt svg{width:24px;height:24px}
.dv-first{display:flex;flex-wrap:wrap;gap:8px 28px;margin-top:18px}.dv-first div{flex:1 1 180px;font-weight:700}.dv-first i{display:block;height:8px;border-radius:4px;background:#e3dbe9;margin-top:6px;overflow:hidden}.dv-first b{display:block;height:100%;background:#d19a00}.dv .dv-give{all:unset;box-sizing:border-box;cursor:pointer;margin-top:10px;min-height:44px;line-height:44px;padding:0 16px;border-radius:4px;background:#d19a00;color:#fffdf8;font-weight:700}.dv .dv-give:focus-visible{outline:3px solid #fff;outline-offset:2px}
.dv-say{min-height:96px;background:#f3eef6;border-radius:6px;padding:14px 16px;max-width:760px}.dv-say h4{margin:0 0 6px;font-size:19px}.dv-say p{margin:0 0 4px}.dv-say p b{color:#8a4fd0}.dv-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.dv-wave{transform-box:fill-box;transform-origin:center;animation:dv 3.6s linear infinite}@keyframes dv{from{transform:scale(.05);opacity:.9}to{transform:scale(1);opacity:0}}@media (prefers-reduced-motion:reduce){.dv-wave{animation:none;opacity:0}}
@container (max-width:520px){.dv-map text{font-size:27px}.dv-low{padding:20px 10px}.dv .dv-g{width:33.333%}.dv-g svg{width:100%;height:auto}.dv-l{gap:1px}.dv-l b{width:14px}.dv-g span{font-size:13px}}
.dv-say.up{position:sticky;bottom:8px;box-shadow:0 0 0 1px #b5a5c4,0 8px 24px #0008}
@container (min-width:820px){.dv-cards{grid-template-columns:repeat(3,minmax(0,1fr))}}`;

  // the ground around her, from above, on one scale of cells
  function map(a, wide = 600) { // 600 high and as wide as the space it has
    const far = Math.max(16, a.projection, a.vision) * 1.18, k = 280 / far, step = [2, 4, 8, 16].find(s => far / s <= 5) || 16;
    let s = '';
    for (let c = step; c * k < Math.hypot(wide / 2, 300); c += step) s += `<circle cx="300" cy="300" r="${c * k}" fill="none" stroke="#e3dbe9" stroke-width="1.5"/>`;
    const lv = [[], [], [], []], u = 7; // her sight: single dots, then blocks of 2, 4 and 8
    for (let L = 0; L < 4; L++) { const q = u * 2 ** L, lo = L ? a.vision * k * 2 ** (L - 1) : 26, hi = L === 3 ? 9e9 : a.vision * k * 2 ** L;
      for (let y = Math.floor(-300 / q) * q; y < 0; y += q) for (let x = Math.floor(-280 / q) * q; x < 280; x += q) { const X = x + q / 2, Y = y + q / 2, r = Math.hypot(X, Y); if (r >= lo && r < hi && Y - q / 2 > -300 && Math.abs(X) < -Y * .8) lv[L].push(`M${(300 + x + q * .14).toFixed(1)} ${(300 + y + q * .14).toFixed(1)}h${(q * .72).toFixed(1)}v${(q * .72).toFixed(1)}h${(-q * .72).toFixed(1)}z`) } }
    lv.forEach((p, i) => { if (p.length) s += `<path d="${p.join('')}" fill="#d19a00" opacity="${[.8, .42, .26, .16][i]}"/>` });
    const R = a.projection * k;
    s += `<circle cx="300" cy="300" r="${R}" fill="#8a4fd0" fill-opacity=".09" stroke="#8a4fd0" stroke-width="3"/>` + [0, 1.2, 2.4].map(t => `<circle class="dv-wave" style="animation-delay:-${t}s" cx="300" cy="300" r="${R}" fill="none" stroke="#8a4fd0" stroke-width="2.5"/>`).join('');
    for (let i = 1; i <= a.speed; i++) { const d = i * k, w = Math.min(7, Math.max(2.2, k * .3)), side = i % 2 ? -1 : 1; s += `<ellipse cx="${300 + d}" cy="${318 + side * w * .8}" rx="${w}" ry="${w * .55}" fill="#0b857a"/>` }
    const h = Math.min(120, Math.max(74, k * 5)) / 200; s += `<g transform="translate(${300 - 100 * h} ${312 - 192 * h}) scale(${h})">${FIGURE}</g>`;
    const tag = (x, y, t, c, an = 'middle') => `<text x="${x}" y="${y}" text-anchor="${an}" style="fill:${c};paint-order:stroke;stroke:#f3eef6;stroke-width:5px">${t}</text>`;
    s += tag(300, Math.min(588, 300 + R + 26), `Heard to ${cells(a.projection)}`, '#8a4fd0') + tag(300, Math.max(16, 300 - Math.max(a.vision * k, 200 * h - 14) - 8), `Sharp to ${cells(a.vision)}`, '#d19a00') + tag(300 + Math.max(24, a.speed * k + 14), 324, `${+(a.speed * 0.3).toFixed(1)} a second`, '#0b857a', 'start');
    s += tag(320 - wide / 2, 586, `Rings: ${step} cells`, '#66597a', 'start');
    return `<svg viewBox="${300 - wide / 2} 0 ${wide} 600" role="img" aria-label="Seen from above: she is heard ${cells(a.projection)} away, sees sharply for ${cells(a.vision)} and walks ${cells(+(a.speed * 0.3).toFixed(1))} a second.">${s}</svg>`;
  }

  const ICON = {
    projection: v => [1, 2, 3, 4, 5, 6, 7, 8].map(i => `<path d="M${8 + i * 9} ${36 - i * 4}A${i * 9} ${i * 9} 0 0 1 ${8 + i * 9} ${36 + i * 4}" fill="none" stroke="#8a4fd0" stroke-width="4" stroke-linecap="round" opacity="${v > (i - 1) * 8 ? 1 : .2}"/>`).join('') + '<circle cx="8" cy="36" r="6" fill="#fff"/>',
    vision: v => { let s = ''; const e = 14 + v / 64 * 72; for (let x = 14; x < 88;) { const q = x < e ? 4 : x < e + (e - 14) ? 8 : 16, h = (x - 8) * .4; for (let y = -Math.floor(h / q) * q; y < h; y += q) s += `<rect x="${x}" y="${36 + y - q / 2}" width="${q - 1}" height="${q - 1}" fill="#d19a00" opacity="${q === 4 ? 1 : q === 8 ? .5 : .28}"/>`; x += q } return s + '<circle cx="8" cy="36" r="6" fill="#fff"/>' },
    speed: v => Array.from({ length: 8 }, (_, i) => `<ellipse cx="${8 + i * 11}" cy="${i % 2 ? 46 : 28}" rx="6" ry="9" transform="rotate(${i % 2 ? 100 : 80} ${8 + i * 11} ${i % 2 ? 46 : 28})" fill="#0b857a" opacity="${i < v ? 1 : .2}"/>`).join(''),
    channels: v => Array.from({ length: 64 }, (_, i) => `<rect x="${2 + i % 16 * 5.6}" y="${2 + Math.floor(i / 16) * 18}" width="3.4" height="14" rx="1.5" fill="#3f8f35" opacity="${i < v ? 1 : .2}"/>`).join(''),
    skill: v => Array.from({ length: 10 }, (_, i) => { const x = 11 + i % 5 * 17.5, y = i < 5 ? 20 : 54; return `<g fill="#d0488a" opacity="${i < v ? 1 : .2}"><ellipse cx="${x}" cy="${y + 4}" rx="5.4" ry="4.6"/>${[-5, 0, 5].map(d => `<circle cx="${x + d}" cy="${y - 4 - (d ? 0 : 2)}" r="2.3"/>`).join('')}</g>` }).join(''),
    retina: v => { const p = [[], [], [], []], q = 64 / v; for (let y = 0; y < v; y++) for (let x = 0; x < v; x++) { const X = (x + .5) * q - 32, Y = (y + .5) * q - 32, r = Math.hypot(X, Y); if (r > 33) continue; const i = Math.hypot(X + 9, Y + 10) < 6 ? 3 : r < 13 ? 0 : (Math.sin(Math.atan2(Y, X) * 9) + r / 14) % 2 > 1 ? 2 : 1; p[i].push(`M${(14 + x * q).toFixed(1)} ${(4 + y * q).toFixed(1)}h${(q * .94).toFixed(2)}v${(q * .94).toFixed(2)}h${(-q * .94).toFixed(2)}z`) } return `<path d="M-4 36C16 -10 76 -10 96 36C76 82 16 82 -4 36Z" fill="#231834"/>` + p.map((d, i) => `<path d="${d.join('')}" fill="${['#f3eef6', '#7a3fd0', '#b07bff', '#fff'][i]}"/>`).join('') },
  };
  const TONE = { projection: '#8a4fd0', vision: '#d19a00', speed: '#0b857a', channels: '#3f8f35', skill: '#d0488a', retina: '#b07bff' };

  // one gene is one full turn, so neighbours always join up
  function turn(g, companion) {
    const at = (x, ph, A = 32) => 48 + A * Math.sin(x / 116 * 2 * Math.PI + ph), Z = (x, ph) => Math.cos(x / 116 * 2 * Math.PI + ph) >= 0;
    const strand = (ph, c, w, A) => { const seg = [[], []]; for (let x = 0; x < 116; x += 4) seg[+Z(x + 2, ph)].push(`M${x} ${at(x, ph, A).toFixed(1)}L${x + 4.4} ${at(x + 4.4, ph, A).toFixed(1)}`); return seg.map((d, i) => `<path d="${d.join('')}" stroke="${c}" stroke-width="${w}" fill="none" opacity="${i ? 1 : .5}"/>`) };
    const a = strand(0, '#231834', 5), b = strand(Math.PI, '#9d7fd1', 5), c = companion ? strand(Math.PI / 2, '#c4601c', 3.5, 40) : ['', ''];
    const rungs = Array.from({ length: 6 }, (_, i) => { const x = (i + .5) * 116 / 6, y1 = at(x, 0), y2 = at(x, Math.PI), l = g.letters[i]; return g.have && l ? `<path d="M${x} ${y1}V48" stroke="${HUE[l]}" stroke-width="8"/><path d="M${x} 48V${y2}" stroke="${HUE[PAIR[l]]}" stroke-width="8" opacity=".6"/>` : `<path d="M${x} ${y1}V${y2}" stroke="#8a6fae" stroke-width="2" stroke-dasharray="3 4"/>` }).join('');
    return `<svg viewBox="0 0 116 96" aria-hidden="true">${c[0] + a[0] + b[0]}${rungs}${a[1] + b[1] + c[1]}</svg>`;
  }
  const button = (g, on, companion) => `<button type="button" class="dv-g${g.have ? '' : ' no'}${on ? ' on' : ''}" aria-pressed="${on}" data-gene="${esc(g.id)}">${turn(g, companion)}<div class="dv-l" aria-hidden="true">${Array.from({ length: 6 }, (_, i) => `<b style="--h:${HUE[g.letters[i]] || 'none'}">${esc(g.letters[i] || '·')}</b>`).join('')}</div><span>${esc(g.name)}</span><em>${g.have ? g.value != null ? `Value ${esc(g.value)}` : g.most > 1 ? `Level ${g.copies} of ${g.most}` : 'She has it' : `${g.count} of ${g.of}${g.unit}`}</em>${g.most > 1 ? `<s aria-hidden="true">${Array.from({ length: g.most }, (_, i) => `<q${i < g.copies ? ' class="on"' : ''}></q>`).join('')}</s>` : g.have ? '' : `<i><u style="width:${g.count / g.of * 100}%"></u></i>`}</button>`;

  function view(el, state, options = {}) {
    if (!document.getElementById('dv-css')) { const s = document.createElement('style'); s.id = 'dv-css'; s.textContent = CSS; document.head.append(s) }
    const box = document.createElement('div'); box.style.containerType = 'inline-size'; el.replaceChildren(box);
    box.innerHTML = `<div class="dv"><div class="dv-top"><div class="dv-map"></div><div class="dv-cards">${Object.entries(ATTR).map(([k, [n, max]]) => `<div class="dv-card" data-card="${k}" style="--c:${TONE[k]}"><svg viewBox="0 0 92 72" aria-hidden="true"></svg><div><strong>${n}<span></span></strong><small></small></div>${options.edit ? `<input type="range" min="1" max="${max}" data-dv="${k}" aria-label="${n}">` : ''}</div>`).join('')}</div></div><div class="dv-low"><h3>Her genes</h3><p class="dv-sum" style="margin:0"></p><div class="dv-hel"></div><div class="dv-say" aria-live="polite"></div><div class="dv-first"></div></div><div class="dv-mem"></div></div>`;
    const q = s => box.querySelector(s), was = {}; let now = state, chosen = '', recalled = '', wide = 600;
    const changed = (k, v) => { const j = JSON.stringify(v); if (was[k] === j) return false; was[k] = j; return true };
    function draw() {
      const a = now.attributes, gs = now.genes || [];
      if (changed('map', [a.projection, a.vision, a.speed, wide]) | changed('energy', now.energy)) q('.dv-map').innerHTML = map(a, wide) + (now.energy ? `<div class="dv-en">Energy ${Math.round(now.energy.now)} of ${now.energy.full}<i><b style="width:${Math.max(0, Math.min(100, now.energy.now / now.energy.full * 100))}%"></b></i></div>` : '');
      for (const k in ATTR) if (a[k] != null && changed(k, a[k])) { const c = q(`[data-card=${k}]`); c.querySelector('svg').innerHTML = ICON[k](a[k]); c.querySelector('strong span').textContent = a[k]; c.querySelector('small').textContent = ATTR[k][2](a[k]); const r = c.querySelector('input'); if (r) r.value = a[k] }
      if (changed('genes', [gs, chosen, now.companion])) {
        const g = gs.find(x => x.id === chosen) || gs[0], held = box.contains(document.activeElement) && document.activeElement.dataset.gene;
        q('.dv-hel').innerHTML = gs.map(x => button(x, x === g, now.companion)).join('');
        q('.dv-sum').textContent = `She has found ${gs.filter(x => x.of && x.have).length} of ${gs.filter(x => x.of).length} so far.${gs.some(x => !x.have) ? ' Dashed ones are still to find.' : ''}${now.companion ? ' The orange strand is her companion’s.' : ''} Choose a gene to read about it.`;
        if (g && changed('say', g)) q('.dv-say').innerHTML = `<h4>${esc(g.name)}</h4>${g.what ? `<p>${esc(g.what)}</p>` : ''}<p><b>What it does:</b> ${esc(g.does)}</p><p><b>How she gets it:</b> ${esc(g.how)}</p>${g.most > 1 ? `<p><b>Her level:</b> ${g.have ? `${g.copies} of ${g.most}, one for each copy in her genome` : 'none yet'}. ${g.copies < g.most ? 'More copies come from playing.' : ''}</p>` : ''}${g.of && !g.have ? `<p><b>How far she is:</b> ${g.count} of ${g.of}${g.unit}</p>` : ''}${options.give && g.of ? `<button type="button" class="dv-give">${g.have ? g.copies < g.most && g.most > 1 ? 'Add another copy' : 'Take it away again' : 'See her with this gene'}</button>` : ''}`;
        box.querySelectorAll('.dv-card').forEach(c => c.classList.toggle('on', !!chosen && c.dataset.card === g?.attr));
        if (held) box.querySelector(`[data-gene="${CSS_escape(held)}"]`)?.focus({ preventScroll: true });
      }
      const m = now.memory;
      if (m && changed('memory', [m.short, m.long, m.short_places, m.long_places, recalled])) {
        const s = m.short || [], l = m.long || [], S = Math.max(m.short_places || 8, s.length), T = Math.max(m.long_places || 32, l.length), stays = m.stays || 600, ring = (f, c) => `<svg viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="31" fill="none" stroke="#cfc3da" stroke-width="${f == null ? 2 : 6}"${f == null ? ' stroke-dasharray="5 6"' : ''}/>${f ? `<circle cx="36" cy="36" r="31" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" pathLength="100" stroke-dasharray="${f * 100} 100" transform="rotate(-90 36 36)"/>` : ''}</svg>`;
        const held = box.contains(document.activeElement) && document.activeElement.dataset.mem, seen = recalled && (recalled[0] === 's' ? s : l)[+recalled.slice(1)];
        q('.dv-mem').innerHTML = `<h3>Her memory</h3><p>What she notices stays ${Math.round(stays / 60)} minutes in short-term memory. Then it moves to long-term memory, or she lets it go.</p>
          <h4>Short-term: ${s.length} of ${S}</h4><div class="dv-st">${Array.from({ length: S }, (_, i) => s[i] ? `<button type="button" class="dv-m${recalled === 's' + i ? ' on' : ''}" data-mem="s${i}"><span class="ring">${ring(Math.max(0, Math.min(1, s[i].left / stays)), KIND[s[i].what] || '#231834')}${glyph(s[i])}</span><b>${esc(s[i].name)}</b><em>${clock(s[i].left)} left</em></button>` : `<div class="dv-m"><span class="ring">${ring()}</span><em>Free</em></div>`).join('')}</div>
          <h4>Long-term: ${l.length} of ${T}</h4><div class="dv-lt">${Array.from({ length: T }, (_, i) => l[i] ? `<button type="button" class="dv-m${recalled === 'l' + i ? ' on' : ''}" data-mem="l${i}" aria-label="${esc(l[i].name)}" title="${esc(l[i].name)}">${glyph(l[i])}</button>` : '<div class="dv-m free"></div>').join('')}</div>${seen ? `<div class="dv-say" style="margin-top:16px;min-height:0"><h4 style="margin-top:0">${esc(seen.name)}</h4>${seen.note ? `<p>${esc(seen.note)}</p>` : ''}${seen.where ? `<p><b>Where:</b> ${esc(seen.where)}</p>` : ''}${seen.count ?? seen.how_many ? `<p><b>How many:</b> ${esc(seen.count ?? seen.how_many)}</p>` : ''}${seen.importance ? `<p><b>How much it matters to her:</b> ${esc(seen.importance)} of 5</p>` : ''}</div>` : ''}`;
        if (held) box.querySelector(`[data-mem="${held}"]`)?.focus({ preventScroll: true });
      }
      if (now.firsts && changed('firsts', now.firsts)) q('.dv-first').innerHTML = Object.entries({ item: 'First items', action: 'First actions', gene: 'New genes', discovery: 'Discoveries' }).filter(([k]) => k !== 'discovery' || now.firsts[k]).map(([k, t]) => { const [n, of] = now.firsts[k] || [0, 1]; return `<div>${t}: ${n} of ${of}<i><b style="width:${n / of * 100}%"></b></i></div>` }).join('');
    }
    const chosenGene = () => now.genes.find(g => g.id === chosen);
    const CSS_escape = s => self.CSS?.escape ? self.CSS.escape(s) : s;
    box.addEventListener('click', ev => { if (ev.target.closest('.dv-give')) { options.give(chosenGene()); q('.dv-give')?.focus(); return } const r = ev.target.closest('[data-mem]'); if (r) { recalled = recalled === r.dataset.mem ? '' : r.dataset.mem; draw(); return } const b = ev.target.closest('[data-gene]'); if (!b) return; chosen = b.dataset.gene; q('.dv-say').classList.add('up'); draw(); options.pick?.(chosenGene()) });
    box.addEventListener('input', ev => { const k = ev.target.dataset.dv; if (k) options.edit(k, +ev.target.value) });
    const fit = () => { const w = box.clientWidth, n = w ? Math.round(600 * w / Math.min(w, 560) / 20) * 20 : 600; if (n !== wide) { wide = n; draw() } };
    const watch = self.ResizeObserver && new ResizeObserver(fit); watch?.observe(box);
    draw(); fit();
    return { update(s) { now = { ...now, ...s }; draw() }, remove() { watch?.disconnect(); box.remove() } };
  }
  return { view, genes, letters, ICON, ATTR, turn };
})();
