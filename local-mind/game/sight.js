// Her sight in ten wavelength bands, the glow on what she can eat, and a picture of everything in each band.
// Nothing here has a look of its own beyond the classes bands, band and wavepics, so it can move to another style.
const Sight = ({ call, entities, waves, art, byName, face, state, world, genes, act, line, redraw }) => {
  const w = WAVES.make(waves, entities), BANDS = w.bands, order = BANDS.map(b => b.id), rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), level = {}, faces = {}, energy = {};
  for (const n of SPRITES.names) w.learn(n, SPRITES.stuff(n));
  const main = name => w.art_made_of(name, art[name] ? art[name]() : '')[0] || 'spirit';
  const shade = (stuff, b) => level[stuff + b] ??= rgb(w.color(stuff, [b, b, b]))[0] / 255;
  let glowing = true, food = [], foodAt = 0, foodWorld = null, shown = '';

  // What a thing gives when it is used: its energy, or 50 for one that fills her.
  for (const e of [...entities.fundamentals, ...entities.objects, ...entities.materials]) for (const a of e.actions || []) for (const f of a.effects || [a.effect]) if (f?.do === 'energy' && !f.who) energy[e.name] = Math.max(energy[e.name] || 0, f.to === 'full' ? 50 : f.amount);

  const mine = () => state().her.eyes.tuned_to, has = b => genes().includes(b.gene), all4 = () => !!state().her.boosts?.some(b => b.what === 'food shown'), nose = () => all4() || glowing && genes().includes(waves.food_gene);
  // Liminal spaces and the room of a companion genome have no light, so there she sees in purple.
  const tuned = () => { const h = state().her; return h.liminal || !h.eyes ? [] : mine() };

  // One flat picture for her view, 144 by 144, with its part in each tuned band.
  function look(name, bands, plain, own, icon) {
    const key = name + '|' + bands; if (faces[key]) return faces[key];
    const n = 144 * 144, m = new Float32Array(n * 4), three = [0, 1, 2].map(i => bands[i]);
    let pixels = null;
    if (own) {
      const id = 'i' + key, i = faces[id] ||= Object.assign(new Image(), { src: w.uri(icon(w.entity(own, three.map(b => b || bands[0])))) });
      if (!i.complete || !i.naturalWidth) return { m: spread(plain, () => [.5, .5, .5]), size: plain.size };
      const c = document.createElement('canvas'); c.width = c.height = 144; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0, 144, 144); pixels = g.getImageData(0, 0, 144, 144).data;
      for (let i = 0; i < n; i++) { m[i * 4] = pixels[i * 4 + 3] / 255; for (let k = 0; k < 3; k++) m[i * 4 + 1 + k] = pixels[i * 4 + k] / 255 }
      return faces[key] = { m, size: plain.size };
    }
    const stuff = face[name] || main(name), s = three.map(b => b ? shade(stuff, b) : 0), real = three.map(b => ['red', 'green', 'blue'].indexOf(b));
    return faces[key] = { m: spread(plain, (l, c) => s.map((v, k) => plain.color && real[k] >= 0 ? c(real[k]) : v * (.55 + .6 * l))), size: plain.size };
  }
  function spread(plain, of) {
    const m = new Float32Array(144 * 144 * 4);
    for (let i = 0; i < 144 * 144; i++) if (plain.m[i * 2] > .05) { const c = of(plain.m[i * 2 + 1], k => plain.color[i * 4 + k] / 255); m[i * 4] = plain.m[i * 2]; for (let k = 0; k < 3; k++) m[i * 4 + 1 + k] = c[k] }
    return m;
  }
  // Light in one to three bands as colors: one is its tint on black, more are red, green and blue in the order she chose them.
  function paint(light, bands, D) {
    const one = bands.length === 1 && rgb(BANDS.find(b => b.id === bands[0]).tint);
    for (let i = 0; i < D.length / 4; i++) {
      const v = k => 1 - Math.exp(-2.6 * light[i * 3 + k]), j = i * 4; D[j + 3] = 255;
      if (one) { const x = v(0), white = Math.max(0, x - .8) * 1.6; for (let k = 0; k < 3; k++) D[j + k] = one[k] * x + (255 - one[k] * x) * white }
      else for (let k = 0; k < 3; k++) D[j + k] = 255 * v(k);
    }
  }

  function tune(bands) {
    try { call({ op: 'tune', world: world(), bands }) } catch (e) { line(String(e.message || e), 'no'); return }
    act('Tune her eyes'); redraw();
  }
  function flip(id) { const now = mine(); tune(now.includes(id) ? now.filter(b => b !== id) : [...now, id].slice(-3)) }
  // The buttons that tune her eyes, the same in every box given.
  function chips(boxes) {
    const g = genes(), now = mine(), key = [now, BANDS.filter(has).map(b => b.id), g.includes(waves.food_gene), glowing].join('|'); if (key === shown) return; shown = key;
    const can = BANDS.filter(has);
    for (const box of boxes) {
      const at = [...box.querySelectorAll('button')].indexOf(document.activeElement), out = [];
      const b = (text, on, tint, title, go) => { const x = document.createElement('button'); x.className = 'band'; x.textContent = text; x.title = title; x.setAttribute('aria-pressed', on); x.style.setProperty('--tint', tint); x.onclick = go; out.push(x) };
      if (can.length) { b('Purple', !now.length, '#be52ff', 'Her own night sight', () => tune([])); for (const x of can) b(x.name, now.includes(x.id), x.tint, x.shows, () => flip(x.id)) }
      if (g.includes(waves.food_gene)) b('Food glow', glowing, '#ffd98a', 'An outline on everything she can eat', () => { glowing = !glowing; shown = ''; foodAt = 0; redraw() });
      box.hidden = !out.length; box.replaceChildren(...out); if (at >= 0) out[at]?.focus();
    }
  }
  function words() {
    const can = BANDS.filter(has).length, now = mine().map(id => BANDS.find(b => b.id === id)); if (!can) return 'Ten genes open other wavelengths to her eyes, from red to gamma. She has none of them yet.';
    if (!now.length) return 'She sees in her own purple. Choose up to three wavelengths.';
    const cost = now.filter(b => !['red', 'green', 'blue'].includes(b.id)).length * .05;
    return `${now.length > 1 ? `Shown as ${['red', 'green', 'blue'].slice(0, now.length).map((c, i) => `${c} for ${now[i].name.toLowerCase()}`).join(', ')}. ` : ''}${now.map(b => `${b.name}: ${b.shows}.`).join(' ')} ${cost ? `This costs ${+cost.toFixed(2)} energy a second.` : 'This costs no energy.'}`;
  }

  // ---- what she can eat ----
  function larder() {
    if (!nose() || state().her.worn) return food = [];
    const now = performance.now(); if (now - foodAt < 700 && foodWorld === world()) return food; foodAt = now; foodWorld = world();
    return food = call({ op: 'food', world: world() }).map(([name, p, gives, bad, id]) => ({ name, p, gives: name ? gives : energy[gives] || 0, bad, id })).filter(f => f.gives > 0);
  }
  const strength = e => e >= 50 ? 1 : e >= 25 ? .6 + (e - 25) / 25 * .4 : .28 + Math.max(0, e - 5) / 20 * .32;
  function halo(g, x, y, r, f, part = 1) {
    const a = strength(f.gives) * part, s = g.createRadialGradient(x, y, r * .4, x, y, r * 1.7); s.addColorStop(0, `rgba(255,205,110,${a * .45})`); s.addColorStop(1, 'rgba(255,205,110,0)');
    g.save(); g.fillStyle = s; g.beginPath(); g.arc(x, y, r * 1.7, 0, 7); g.fill(); g.strokeStyle = `rgba(255,224,150,${a})`; g.lineWidth = 1.6; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke();
    if (f.bad) { g.strokeStyle = `rgba(255,120,90,${Math.max(.7, a)})`; g.setLineDash([3, 3]); g.beginPath(); g.arc(x, y, r + 3.5, 0, 7); g.stroke() } g.restore();
  }
  // A whole meadow or a sea of plankton would hide the rest, so food in cells is a small mark, and marks keep apart in her view.
  const inView = (g, spot) => { const put = []; for (const f of larder()) { if (put.length > 40) break; const at = spot(f.p), cell = f.id == null; if (!at || cell && put.some(q => Math.hypot(q[0] - at[0], q[1] - at[1]) < 34)) continue; put.push(at); halo(g, at[0], at[1], Math.max(3, Math.min(cell ? 9 : 60, at[2] * (cell ? .15 : .6))), f) } };
  const onMap = (g, d, X, Y, k, w, h) => { for (const f of larder()) { const off = Math.abs(Math.floor(f.p[2]) - d), x = X(f.p[0]), y = Y(f.p[1]); if (off > 3 || x < -20 || y < -20 || x > w + 20 || y > h + 20) continue; halo(g, x, y, Math.max(5, k * (f.id == null ? .38 : .65)), f, off ? .4 : 1) } };

  // ---- one thing in every band ----
  const figure = (name, src) => { const f = document.createElement('figure'), i = new Image(), c = document.createElement('figcaption'); i.src = src; i.alt = ''; i.loading = 'lazy'; c.textContent = name; f.append(i, c); return f };
  function all(c, icon) {
    const e = c.e, a = !e && c.art && art[c.art]; if (!e?.image && !a) return null;
    const box = document.createElement('div'); box.className = 'wavepics';
    for (const b of BANDS) box.append(figure(b.name, w.uri(e ? icon(w.entity(e, b.id)) : `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">${w.art(c.art, a(), b.id)}</svg>`)));
    return box;
  }
  const edible = name => nose() && energy[name] ? strength(energy[name]) : 0;
  return { tuned, look, paint, tune, chips, words, inView, onMap, all, edible, nose, larder, order };
};
