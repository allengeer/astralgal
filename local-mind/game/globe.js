// The planet she is on: its sections, the fog of the unknown, the sun and the weather over the map, and the small globe.
//   const globe = Globe({ call, sample, plan, wrote, notice, may })     see app.js
//   globe.tick(h, world, state)   a few times a second: lifts the fog, and asks for a new section when she comes near an edge
//   globe.over(g, d, box, w, h)   draws night, mist and weather over the map; globe.isKnown(x, y, d, zone, shown) says if a cell is free of mist
//   globe.docs(key) / globe.read(text)     what is kept of each planet, as text
window.Globe = ({ skin, life, call, sample, plan, wrote, notice, may }) => {
  const N = 64, P = window.Planet, SIDES = ['west', 'east', 'north', 'south'], HOME = 6, NEAR = 12, MIST = [228, 222, 234], WAIT = 180000, HOURLY = 20;
  const at = k => ({ col: k % 6, row: Math.floor(k / 6) }), planets = new Map(), dirty = new Set(), asked = new Map(); let calls = [], epoch = 0;
  const bytes = b => btoa(String.fromCharCode(...b)), unbytes = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
  const wet = sea => Array.from({ length: N * N }, (_, i) => !!(parseInt(sea[i >> 2], 16) >> (3 - i % 4) & 1));
  const hex = land => { let t = ''; for (let i = 0; i < N * N; i += 4) t += (land[i] * 8 + land[i + 1] * 4 + land[i + 2] * 2 + land[i + 3] * 1).toString(16); return t };
  const keyOf = s => `${s.number}-${s.star}-${s.body}`;
  const planet = key => { if (!planets.has(key)) planets.set(key, { sections: {}, fog: {}, met: [HOME], poles: false }); return planets.get(key) };
  const fogOf = (key, k) => planet(key).fog[k] ||= P.newFog();
  let sky = null, skyAt = 0, key = '', section = HOME, last = null, mist = null, mistKey = '', maskAll = 0;

  // On a moon the three sheets of fog lie over its surface, its subsurface and its deep.
  const LAYERS = { surface: 'Air', subsurface: 'Land', deep: 'Sea' }, bodyAt = p => p.split('-').slice(1).map(Number), dry = p => Ground.dry(...bodyAt(p)), gas = p => Ground.gas(...bodyAt(p));
  const sheetOf = (z, d, p = key) => dry(p) ? LAYERS[Ground.layer(...bodyAt(p), d)] : d <= 16 ? 'Air' : z === 6 || z === 7 ? 'Sea' : 'Land';
  function lift(p, s, x, y, reach) { if (P.uncover(fogOf(p, s.k), s.sheet, x, y, reach)) { dirty.add(p); mistKey = ''; const l = planet(p).lifts ||= {}; l[s.k] = (l[s.k] || 0) + 1 } }
  function uncover(h, vision) {
    const [x, y, d] = h.p, reach = vision / 2, k = section, z = h.zone;
    if (dry(key)) return lift(key, { k, sheet: sheetOf(4, Math.floor(d)) }, x, y, reach);
    if (d < 17) { lift(key, { k, sheet: 'Air' }, x, y, reach); for (const sheet of ['Land', 'Sea']) lift(key, { k, sheet }, x, y, reach / 2) }
    else if (z === 'Sea' || z === 'Deep dark') lift(key, { k, sheet: 'Sea' }, x, y, reach);
    else { lift(key, { k, sheet: 'Land' }, x, y, reach); if (z === 'Shore') lift(key, { k, sheet: 'Sea' }, x, y, reach) }
  }
  // The first time on a map: the ground round her, and round every place that has a name.
  function begin(h) {
    if (planet(key).fog[section]) return; fogOf(key, section); dirty.add(key); const all = [h.p];
    for (const n of h.names) if (n.what === 'spot' && n.place.slice(0, 3).join('-') === key && (n.place[7] ?? HOME) === section) all.push(n.place.slice(3, 6));
    for (const [x, y] of all) for (const sheet of P.SHEETS) lift(key, { k: section, sheet }, x + .5, y + .5, 8);
  }
  const whole = (p = key, k = section) => { fogOf(p, k).fill(255); const l = planet(p).lifts ||= {}; l[k] = (l[k] || 0) + 1; dirty.add(p); mistKey = '' };

  // ---- a new section ----
  const like = r => r ? `${r.shape}, ${Math.round(r.sea * 100)} in 100 water, ${r.landmark === 'none' ? 'no landmark' : r.landmark}. ${r.looks}` : 'the land where she began: half sea, half land, two mountains';
  async function write(p, k, world) {
    const seed = P.mix(world.number, world.star, world.body, k, Math.floor(Math.random() * 2 ** 31)), here = planet(p), sides = P.beside(at(k)), near = {}, live = life(); let recipe = null, why = '';
    for (const s of SIDES) { const n = P.id(sides[s][0]); if (n === HOME || here.sections[n]) near[s] = like(here.sections[n]?.recipe) }
    const made = await window.LOCAL?.land(p, k); if (made?.recipe) for (const l of ['many', 'few']) made.recipe[l] = made.recipe[l].filter(n => live.includes(n));
    if (made?.recipe && !P.check(made.recipe, live).length) return { recipe: made.recipe, seed: made.seed, by: 'you' };
    calls = calls.filter(t => Date.now() - t < 36e5);
    const ask = calls.length < HOURLY && may() ? await sample().catch(() => null) : null, until = Date.now() + WAIT;
    for (let i = 0; ask && i < 2 && !recipe && Date.now() < until; i++) {
      calls.push(Date.now()); if (!i) plan();
      const stop = new AbortController(), timer = setTimeout(() => stop.abort(), until - Date.now());
      try {
        const r = await ask.json(`${P.words(live)}\n\nBESIDE IT\n${Object.entries(near).map(([s, t]) => `${s}: ${t}`).join('\n') || 'nothing known yet'}\n\nIt lies ${['near the north pole', 'round the equator', 'near the south pole'][at(k).row]}, so it is usually ${at(k).row === 1 ? 'warm' : 'cold'}. The whole planet is ${Ground.styleOf(world.star, world.body)?.name || 'mixed'}: ${Ground.styleOf(world.star, world.body)?.looks || ''} Keep to that.${why ? `\n\nYour last one was refused: ${why}` : ''}\n\nReply with the JSON object only.`, { signal: stop.signal, cache: false });
        const bad = P.check(r, live); if (bad.length) why = bad.join('; '); else recipe = r;
      } catch { break } finally { clearTimeout(timer) }
    }
    // The planet has one landscape, and new land keeps to it.
    const own = Ground.of(world.star, world.body).style, land = recipe || P.byRule(seed, k, live); return { recipe: Styles.fit(land, own) || land, seed, by: recipe ? 'local model' : 'rule' };
  }
  async function find(k, world) {
    const p = key, id = p + ':' + k; if (asked.has(id)) return; asked.set(id, true); const now = epoch;
    const s = await write(p, k, world); if (now !== epoch) return; const here = planet(p), edges = {}, sides = P.beside(at(k));
    for (const side of SIDES) { const [n, touch] = sides[side], sea = P.id(n) === HOME ? here.home : here.sections[P.id(n)]?.sea; if (sea) edges[side] = P.edge(wet(sea), touch) }
    s.sea = hex(P.land(s.recipe, s.seed, edges));
    try { call({ op: 'section', ...world, section: k, recipe: s.recipe, seed: s.seed, sea: s.sea }); here.sections[k] = s; dirty.add(p); wrote(p) } catch (e) { asked.delete(id); console.warn(e) }
    if (Object.keys(here.sections).length === 17) notice('globe_whole', { key: p });
  }

  function tick(h, world, s) {
    const now = performance.now(); if (now - skyAt < 250) return; skyAt = now;
    sky = call({ op: 'sky', world: s.index }); const turned = key !== keyOf(world) || section !== s.section; const was = key === keyOf(world) ? section : null; key = keyOf(world); section = s.section;
    const here = planet(key); if (!sky.on_the_map) return;
    if (section === HOME && !here.home && !dry(key)) { here.home = call({ op: 'coast', world: s.index }); dirty.add(key) }
    begin(h); uncover(h, h.attributes.vision * (sky.outside ? sky.vision : 1));
    if (!here.met.includes(section)) { here.met.push(section); dirty.add(key); notice('new_section', { she_says: here.sections[section]?.recipe.she_says, key: key + section }) }
    if (turned && was !== null && at(was).row === at(section).row && at(was).row !== 1 && Math.abs(at(was).col - at(section).col) === 3 && !here.poles) { here.poles = true; dirty.add(key); notice('over_a_pole', { key }) }
    // The land behind an edge is asked for before she gets there.
    const [x, y] = h.p; [x, N - x, y, N - y].forEach((far, i) => {
      const k = sky.beside[i]; if (sky.ways[i] || far > NEAR || !here.home || dry(key)) return;
      if (far <= 8) notice('edge_near', { key: key + k }); find(k, world);
    });
    if (last && last.key === key && last.part !== sky.part && (sky.part === 'dusk' || sky.part === 'dawn')) notice(sky.part, {});
    const bad = ['storm', 'hail', 'snow', 'fog', 'heat wave'];
    if (last && last.key === key && last.weather !== sky.weather) { if (sky.weather === 'aurora') notice('aurora', {}); if (bad.includes(sky.weather)) notice('weather_coming', { weather: { storm: 'a storm', 'heat wave': 'a heat wave' }[sky.weather] || sky.weather }); else if (bad.includes(last.weather)) notice('weather_gone', {}) }
    last = { key, part: sky.part, weather: sky.weather };
  }

  // ---- what is drawn over the map ----
  const small = (n, m = n) => { const c = document.createElement('canvas'); c.width = n; c.height = m; return c }, night = small(8), veil = small(N), faint = small(N);
  const isKnown = (x, y, d, z, p = key, k = section) => { const f = planet(p).fog[k]; return !!f && P.seen(f, sheetOf(z, d, p), x, y) };
  function over(g, d, [left, top, k], w, h, Z, shown, still, bent = 0) {
    const p = keyOf(shown), n = shown.section, on = p === key && n === section;
    // Night is a light blue over the land (curve.js has the same), so that everything on it can still be seen. It comes softly from place to place: the sun stands differently at each side of a section.
    if (!bent && on && sky && d <= 18) {
      const t = night.getContext('2d'), im = t.createImageData(8, 8), spin = P.spin(shown.number, shown.star, shown.body);
      for (let i = 0; i < 64; i++) { const l = P.daylight(spin, sky.planet_time, P.place(at(n), i % 8 * 8 + 4, Math.floor(i / 8) * 8 + 4)); im.data.set([62, 56, 150, (1 - l) * 88], i * 4) }
      t.putImageData(im, 0, 0); g.imageSmoothingEnabled = true; g.drawImage(night, left, top, N * k, N * k);
    }
    const id = [p, n, d, shown.index].join(); if (id !== mistKey) {
      const t = veil.getContext('2d'), im = t.createImageData(N, N); mistKey = id; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) im.data.set([...MIST, isKnown(x, y, d, Z[(d * N + y) * N + x], p, n) ? 0 : 255], (y * N + x) * 4); t.putImageData(im, 0, 0);
    }
    g.imageSmoothingEnabled = true; g.drawImage(veil, left, top, N * k, N * k);
    // Bent into the sphere, the mist thins to the faint land the globe shows; what lies there stays hidden.
    if (bent) { const f = faint.getContext('2d'); f.globalCompositeOperation = 'copy'; f.drawImage(above(shown), 0, 0); f.globalCompositeOperation = 'destination-in'; f.drawImage(veil, 0, 0); g.globalAlpha = bent; g.drawImage(faint, left, top, N * k, N * k); g.globalAlpha = 1 }
    if (on && sky?.on_the_map && d <= 18) {
      if (bent < 1) sheet(g, w, h, still, (1 - bent) * .5); // at half strength, so that the uncovered land stays bright
      if (bent < .5) for (const [age, q] of sky.bolts) WEATHER.lightning(g, left + q[0] * k, top + q[1] * k, age + (performance.now() - skyAt) / 1000, { height: 260 });
    }
  }
  function sheet(g, width, height, still, all = 1) {
    const time = performance.now() / 1000, c = sky.changed; if (c < 1 && sky.was !== sky.weather) WEATHER.draw(g, sky.was, { width, height, time, amount: (1 - c) * all, still }); WEATHER.draw(g, sky.weather, { width, height, time, amount: (sky.was === sky.weather ? 1 : c) * all, still });
  }
  // The same weather in her own view, in the one color she sees.
  const seen = small(160);
  function inEyes(g, x, y, size, color, still) {
    if (!sky?.on_the_map || !sky.outside || (sky.weather === 'clear' && sky.changed >= 1)) return; const t = seen.getContext('2d');
    t.globalCompositeOperation = 'source-over'; t.fillStyle = '#000'; t.fillRect(0, 0, 160, 160); sheet(t, 160, 160, still); t.globalAlpha = 1; t.globalCompositeOperation = 'multiply'; t.fillStyle = `rgb(${color})`; t.fillRect(0, 0, 160, 160);
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .5 * Math.max(.3, sky.light); g.imageSmoothingEnabled = true; g.drawImage(seen, x, y, size, size); g.restore();
  }
  // ---- the planet from Space: every known section is wrapped onto the sphere ----
  // The texture is 384 by 192, a dot for each cell: 60 degrees of the sphere for a section, as in Planet.place.
  const TW = 384, TH = 192, RAD = Math.PI / 180;
  const ball = { p: '', lon: 0, lat: 0, follow: true, args: null, on: null }, FACE_AGE = 8000;
  function faceOf(p, k, fresh) {
    const here = planet(p), faces = here.faces ||= {}; if (faces[k] && !(fresh && performance.now() - faces[k].at > FACE_AGE)) return faces[k];
    const [number, star, body] = p.split('-').map(Number); let map = null;
    try { map = call({ op: 'face', number, star, body, section: k }) } catch { return faces[k] || null }
    if (faces[k]?.map === map) { faces[k].at = performance.now(); return faces[k] }
    return faces[k] = { map, at: performance.now(), painted: '' };
  }
  function paint(p) {
    if (gas(p)) return planet(p).tex ||= skin(...bodyAt(p));
    const here = planet(p), HUES = Ground.hues(...bodyAt(p)), bare = dry(p), tex = here.tex ||= (() => { const t = new Uint8Array(TW * TH * 3); for (let i = 0; i < TW * TH; i++) { const v = (i % 8 === 0 || Math.floor(i / TW) % 8 === 0) ? 14 : 0; t.set(MIST.map(c => c - v), i * 3) } return t })();
    for (let k = 0; k < 18; k++) {
      if (k !== HOME && !here.sections[k] && !(bare && here.fog[k])) continue; const f = faceOf(p, k, p === key && k === section); if (!f) continue;
      const fog = here.fog[k], now = (here.lifts?.[k] || 0) + ':' + !!fog; if (f.painted === now) continue; f.painted = now;
      const { col, row } = at(k), high = i => { const c = f.map.charCodeAt(i); return c > 48 && c < 58 ? c - 48 : 0 };
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const i = y * N + x, up = high(i), c = HUES[up || f.map[i]];
        let shade = 1 + ((x * 7 + y * 13 + (x * y) % 11) % 5 - 2) * .018; if (x && y) { if (bare) shade *= 1 + Math.max(-.3, Math.min(.3, (up - high(i - N - 1)) * .13)); else if (!up && high(i - N - 1)) shade *= .7 }
        const seen = fog && P.SHEETS.some(s => P.seen(fog, s, x, y)), a = seen ? 1 : .34, o = ((row * N + y) * TW + col * N + x) * 3;
        for (let j = 0; j < 3; j++) tex[o + j] = Math.min(255, c[j] * shade * a + MIST[j] * (1 - a));
      }
    }
    return tex;
  }
  // One land as it looks from above, for the map when it bends into the sphere.
  const top = small(N);
  function above(shown) {
    const tex = paint(keyOf(shown)), { col, row } = at(shown.section), t = top.getContext('2d'), im = t.createImageData(N, N);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const o = ((row * N + y) * TW + col * N + x) * 3; im.data.set([tex[o], tex[o + 1], tex[o + 2], 255], (y * N + x) * 4) }
    t.putImageData(im, 0, 0); return top;
  }
  // Which way each dot of the disc faces.
  const discs = new Map();
  function disc(size) {
    if (discs.has(size)) return discs.get(size); const r = size / 2, all = []; if (discs.size > 3) discs.clear();
    for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) { const x = (i + .5 - r) / r, y = (r - j - .5) / r, q = x * x + y * y; if (q <= 1) all.push(j * size + i, x, y, Math.sqrt(1 - q)) }
    const dots = Float32Array.from(all); discs.set(size, dots); return dots;
  }
  const face3 = (lon, lat) => { const l = (lon - ball.lon) * RAD, f = lat * RAD, f0 = ball.lat * RAD; return [Math.cos(f) * Math.sin(l), Math.cos(f0) * Math.sin(f) - Math.sin(f0) * Math.cos(f) * Math.cos(l), Math.sin(f0) * Math.sin(f) + Math.cos(f0) * Math.cos(f) * Math.cos(l)] };
  const middle = (w, h) => [w / 2, h / 2, Math.min(w, h) / 2 - 8];
  function hold(c) {
    if (ball.on === c) return; ball.on = c; c.style.touchAction = 'none'; c.style.cursor = 'grab'; c.tabIndex = 0; let from = null;
    const turn = (dx, dy) => { ball.follow = false; ball.lon = ((ball.lon + dx) % 360 + 360) % 360; ball.lat = Math.max(-85, Math.min(85, ball.lat + dy)); if (ball.args) small_globe(...ball.args) };
    c.addEventListener('pointerdown', e => { from = [e.clientX, e.clientY]; ball.moved = 0; c.setPointerCapture(e.pointerId) });
    c.addEventListener('pointermove', e => {
      if (!from) return; const dx = e.clientX - from[0], dy = e.clientY - from[1]; ball.moved += Math.abs(dx) + Math.abs(dy); from = [e.clientX, e.clientY]; c.style.cursor = 'grabbing';
      const r = middle(c.clientWidth, c.clientHeight)[2]; if (ball.moved > 4) turn(-dx / r / RAD, dy / r / RAD);
    });
    for (const n of ['pointerup', 'pointercancel']) c.addEventListener(n, () => { from = null; c.style.cursor = 'grab' });
    c.addEventListener('keydown', e => { const d = { ArrowLeft: [-15, 0], ArrowRight: [15, 0], ArrowUp: [0, 15], ArrowDown: [0, -15] }[e.key]; if (d) { e.preventDefault(); e.stopPropagation(); turn(...d) } });
  }
  // The section under a point of the canvas, or null: also null at the end of a drag.
  function pick(px, py, w, h) {
    if (ball.moved > 4) return null; const [cx, cy, r] = middle(w, h), x = (px - cx) / r, y = (cy - py) / r, q = x * x + y * y; if (q > 1) return null;
    const z = Math.sqrt(1 - q), f0 = ball.lat * RAD, lat = Math.asin(z * Math.sin(f0) + y * Math.cos(f0)) / RAD, lon = ball.lon + Math.atan2(x, z * Math.cos(f0) - y * Math.sin(f0)) / RAD;
    const k = Math.min(2, Math.floor((90 - lat) / 60)) * 6 + Math.floor(((lon % 360) + 360) % 360 / 60) % 6;
    if (k === section) ball.follow = true; return k; // a press on the land she is in brings the globe back to her
  }
  const orb = small(1), orb2 = small(1);
  // The sun as a direction, so that each dot needs one product: the same sun as Planet.sun.
  function sunAt(shown) {
    const spin = P.spin(shown.number, shown.star, shown.body), days = (sky?.planet_time ?? 0) / spin.day_seconds, lean = spin.tilt_degrees * Math.sin(2 * Math.PI * days / spin.year_days) * RAD, c = ((spin.start_hour - 12) * 15 + days * 360) * RAD;
    return [Math.cos(lean) * Math.cos(c), -spin.direction * Math.cos(lean) * Math.sin(c), Math.sin(lean)];
  }
  // The sphere itself, seen from over (lon0, lat0). `dark` is what is left of the light at night.
  function sphere(on, size, lon0, lat0, tex, sun, dark) {
    const dots = disc(size), f0 = lat0 * RAD, sf = Math.sin(f0), cf = Math.cos(f0), sl = Math.sin(lon0 * RAD), cl = Math.cos(lon0 * RAD);
    if (on.width !== size) on.width = on.height = size; const t = on.getContext('2d'), im = t.createImageData(size, size), out = im.data;
    for (let i = 0; i < dots.length; i += 4) {
      const x = dots[i + 1], y = dots[i + 2], z = dots[i + 3], up = z * sf + y * cf, out0 = z * cf - y * sf, a = out0 * cl - x * sl, b = out0 * sl + x * cl; // a: towards azimuth 0, b: towards 90
      let lon = Math.atan2(b, a) / RAD; if (lon < 0) lon += 360; const lat = Math.asin(up > 1 ? 1 : up < -1 ? -1 : up) / RAD;
      const o = (Math.min(TH - 1, (90 - lat) / 180 * TH | 0) * TW + Math.min(TW - 1, lon / 360 * TW | 0)) * 3;
      const day = sun ? Math.max(0, Math.min(1, (a * sun[0] + b * sun[1] + up * sun[2] + .1) / .6)) : 1, s = (dark + (1 - dark) * day) * (.76 + .24 * z), q = dots[i] * 4, edge = Math.max(0, 1 - z * 3.2) * .5;
      out[q] = tex[o] * s + 120 * edge; out[q + 1] = tex[o + 1] * s + 100 * edge; out[q + 2] = tex[o + 2] * s * (1 + .25 * (1 - day)) + 220 * edge; out[q + 3] = z < .06 ? z / .06 * 255 : 255;
    }
    t.putImageData(im, 0, 0);
  }
  function small_globe(g, w, h, shown, her) {
    if (w < 40 || h < 40) return; const p = keyOf(shown), n = shown.section, here = p === key && her ? P.place(at(section), her[0], her[1]) : null; ball.args = [g, w, h, shown, her]; hold(g.canvas);
    if (ball.p !== p + n) { ball.p = p + n; ball.follow = true }
    if (ball.follow) { const to = here && n === section ? here : P.place(at(n), 32, 32); ball.lon = to.azimuth; ball.lat = Math.max(-60, Math.min(60, to.altitude)) }
    const tex = paint(p), [cx, cy, r] = middle(w, h), size = Math.min(560, Math.round(r * 2 * Math.min(2, devicePixelRatio || 1)));
    sphere(orb, size, ball.lon, ball.lat, tex, p === key ? sunAt(shown) : null, .34); g.clearRect(0, 0, w, h);
    const glow = g.createRadialGradient(cx, cy, r * .96, cx, cy, r + 8); glow.addColorStop(0, 'rgba(160,130,255,.55)'); glow.addColorStop(1, 'rgba(160,130,255,0)'); g.fillStyle = glow; g.beginPath(); g.arc(cx, cy, r + 8, 0, 7); g.fill();
    g.imageSmoothingEnabled = true; g.drawImage(orb, cx - r, cy - r, r * 2, r * 2);
    // Lines between the sections, and the one that is shown.
    const line = (pts, color, wide) => { g.strokeStyle = color; g.lineWidth = wide; g.beginPath(); let pen = false; for (const [lon, lat] of pts) { const [x, y, z] = face3(lon, lat); if (z < 0) { pen = false; continue } pen ? g.lineTo(cx + x * r, cy - y * r) : g.moveTo(cx + x * r, cy - y * r); pen = true } g.stroke() };
    const run = (from, to, f) => Array.from({ length: 13 }, (_, i) => f(from + (to - from) * i / 12)), box = k => { const { col, row } = at(k), l = col * 60, u = 90 - row * 60; return [...run(l, l + 60, v => [v, u]), ...run(u, u - 60, v => [l + 60, v]), ...run(l + 60, l, v => [v, u - 60]), ...run(u - 60, u, v => [l, v])] };
    for (let k = 0; k < 18; k++) line(box(k), 'rgba(60,40,90,.28)', 1); line(box(n), '#ffd23f', 2);
    if (here) { const [x, y, z] = face3(here.azimuth, here.altitude); if (z > 0) { g.fillStyle = '#ffd23f'; g.strokeStyle = '#1c0b30'; g.lineWidth = 2; g.beginPath(); g.arc(cx + x * r, cy - y * r, 5, 0, 7); g.fill(); g.stroke() } }
    const [nx, ny, nz] = face3(0, 90); if (nz > 0) { g.fillStyle = '#efe6ff'; g.strokeStyle = '#12061f'; g.lineWidth = 3; g.font = '600 12px system-ui, sans-serif'; g.textAlign = 'center'; g.strokeText('N', cx + nx * r, cy - ny * r + 4); g.fillText('N', cx + nx * r, cy - ny * r + 4) }
  }

  // The one that is always on the screen: the planet she is on, turned to her, with the sun on its rim.
  // `her` is her place on the map, or null in Space, where the globe is turned to the land below her.
  function mini(g, w, h, place, her) {
    const p = keyOf(place), r = Math.min(w, h) / 2 - 7, cx = w / 2, cy = h / 2, to = P.place(at(place.section), her ? her[0] : 32, her ? her[1] : 32), lon = to.azimuth, lat = Math.max(-60, Math.min(60, to.altitude));
    const sun = sunAt(place), f0 = lat * RAD, l = lon * RAD, turned = ([a, b, up]) => { const flat = a * Math.cos(l) + b * Math.sin(l); return [b * Math.cos(l) - a * Math.sin(l), up * Math.cos(f0) - flat * Math.sin(f0), flat * Math.cos(f0) + up * Math.sin(f0)] };
    sphere(orb2, Math.round(r * 4), lon, lat, paint(p), sun, .16);
    g.clearRect(0, 0, w, h); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(orb2, cx - r, cy - r, r * 2, r * 2);
    // The sun goes round the rim: whole where it stands over the side that is seen, hollow behind the planet.
    const [sx, sy, sz] = turned(sun), far = Math.hypot(sx, sy) || 1, x = cx + sx / far * (r + 1), y = cy - sy / far * (r + 1);
    g.lineWidth = 2; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fillStyle = sz > -.1 ? '#ffb81f' : '#fffdf8'; g.strokeStyle = sz > -.1 ? '#fffdf8' : '#d19a00'; g.fill(); g.stroke();
    const a = ((to.azimuth - lon) * RAD), f = to.altitude * RAD, q = her ? [Math.cos(f) * Math.sin(a), Math.cos(f0) * Math.sin(f) - Math.sin(f0) * Math.cos(f) * Math.cos(a)] : null;
    if (q) { g.beginPath(); g.arc(cx + q[0] * r, cy - q[1] * r, 4.5, 0, 7); g.fillStyle = '#d8212f'; g.strokeStyle = '#fffdf8'; g.fill(); g.stroke() }
  }

  // ---- what is kept ----
  function text(p) { const x = planet(p); return JSON.stringify({ v: 1, home: x.home, sections: x.sections, met: x.met, poles: x.poles, fog: Object.fromEntries(Object.entries(x.fog).map(([k, f]) => [k, bytes(f)])) }) }
  function read(p, t) {
    const x = JSON.parse(t), [number, star, body] = p.split('-').map(Number); if (x.v !== 1) return;
    planets.set(p, { home: x.home, sections: x.sections, met: x.met || [HOME], poles: x.poles, fog: Object.fromEntries(Object.entries(x.fog).map(([k, f]) => [k, unbytes(f)])) });
    for (const [k, s] of Object.entries(x.sections)) { asked.set(p + ':' + k, true); call({ op: 'section', number, star, body, section: +k, recipe: s.recipe, seed: s.seed, sea: s.sea }) }
    mistKey = '';
  }
  // Before a kept visit comes back, what this new start has found is put away.
  // An animal sent to scout lifts the fog round itself, as far as it notices things.
  let scoutAt = 0;
  const scouts = list => { const now = performance.now(); if (now - scoutAt < 250 || !sky?.on_the_map) return; scoutAt = now; for (const j of list || []) if (j.scouting) uncover({ p: j.p, zone: j.zone }, j.sees * 2) };
  const clear = () => { epoch++; planets.clear(); dirty.clear(); asked.clear(); mistKey = ''; last = null; key = '' };
  const changed = () => { const all = [...dirty]; dirty.clear(); return all };
  const words = k => { const { col, row } = at(k), e = (col + 3) % 6 - 3, s = row - 1, n = v => ['', 'one', 'two', 'three'][Math.abs(v)]; return [e && `${n(e)} ${e > 0 ? 'east' : 'west'}`, s && `one ${s > 0 ? 'south' : 'north'}`].filter(Boolean).join(', ') || 'the first land' };
  return { tick, scouts, over, isKnown: (x, y, d, z, shown) => isKnown(Math.floor(x), Math.floor(y), d, z, keyOf(shown), shown.section), inEyes, small: small_globe, mini, above, texture: s => paint(keyOf(s)), sun: s => keyOf(s) === key && sky ? sunAt(s) : null, pick, turned: () => [ball.lon, ball.lat], text, read, clear, changed, again: p => dirty.add(p), whole, words, get sky() { return sky }, recipe: s => planet(keyOf(s)).sections[s.section]?.recipe, count: s => dry(keyOf(s)) ? Object.keys(planet(keyOf(s)).fog).length : 1 + Object.keys(planet(keyOf(s)).sections).length, has: (s, k) => k === HOME || dry(keyOf(s)) || !!planet(keyOf(s)).sections[k] };
};
