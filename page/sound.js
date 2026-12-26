/* What Daughter hears, sent to the speakers. The recipes come from sounds.js, the player from play.js,
   and how each sound fades, bends and echoes from the core. This file only decides when, and mixes. */
function Ears({ call, state, muted, note, calls }) {
  const all = () => window.SOUND_DATA?.sounds, MOST = 14;
  let ctx = null, master = null, wet = null, duck = null, on = true, volume = .7, after = 0, playing = 0, last = 0, wasWorld = -1, listenAt = null;
  const cache = new Map(), queue = [], heardLately = [], quietUntil = new Map();
  let working = false;
  const later = f => (window.requestIdleCallback ? requestIdleCallback(f, { timeout: 200 }) : setTimeout(f, 10));
  // Recipes are turned into sound when the page is idle, one at a time, and kept.
  function make() {
    if (working || !queue.length) return; working = true;
    later(() => {
      const [s, then] = queue.shift(); let b = cache.get(s.id);
      if (!b) {
        const rate = 22050, data = SOUNDS.render(s, rate, 1 + Math.floor(Math.random() * 1000)); b = ctx.createBuffer(1, data.length, rate); b.copyToChannel(data, 0);
        cache.set(s.id, b); if (cache.size > 160) cache.delete(cache.keys().next().value);
      }
      working = false; then(b); make();
    });
  }
  function ready(s, then) { const b = cache.get(s.id); if (b) return then(b); if (queue.length < 12) { queue.push([s, then]); make() } }
  // Loudness runs from 0 (just heard) to 75. Speakers cannot show so wide a range, so it is pressed together.
  const gainOf = loud => Math.pow(10, Math.min(-2, loud * .5 - 32) / 20);
  // Join one copy of a sound to the speakers: its loudness, delay, dullness and side.
  function path(copy, out, { live = false } = {}) {
    const [loud, delay, cut, from] = copy, st = state(), g = ctx.createGain(), f = ctx.createBiquadFilter(), p = ctx.createStereoPanner(), at = listenAt || st.p;
    g.gain.value = gainOf(loud); f.type = 'lowpass'; f.frequency.value = cut;
    if (at) { const dx = from[0] - at[0], dy = from[1] - at[1], d = Math.hypot(dx, dy); p.pan.value = d < .6 ? 0 : Math.max(-.85, Math.min(.85, (-dx * Math.sin(st.yaw) + dy * Math.cos(st.yaw)) / d)) }
    let head = g; if (live && delay > 0) { head = ctx.createDelay(3); head.delayTime.value = Math.min(3, delay); head.connect(g) }
    g.connect(f).connect(p).connect(out); return { head, end: p, delay: live ? 0 : delay };
  }
  function side(from) { const st = state(), at = st.p; if (!at) return 0; const dx = from[0] - at[0], dy = from[1] - at[1], d = Math.hypot(dx, dy); return d < .6 ? 0 : Math.max(-.85, Math.min(.85, (-dx * Math.sin(st.yaw) + dy * Math.cos(st.yaw)) / d)) }
  const WINDS = ['east', 'southeast', 'south', 'southwest', 'west', 'northwest', 'north', 'northeast'];
  function remember(name, s, copy) {
    const at = state().p, d = at ? Math.hypot(copy[3][0] - at[0], copy[3][1] - at[1]) : 0, way = d < 1.5 ? 'right here' : 'to the ' + WINDS[(Math.round(Math.atan2(copy[3][1] - at[1], copy[3][0] - at[0]) / Math.PI * 4) + 8) % 8];
    heardLately.push({ what: s ? `${name}: ${s.name.toLowerCase()}` : name, how_loud: copy[0] < 12 ? 'faint' : copy[0] < 30 ? 'soft' : copy[0] < 50 ? 'clear' : 'loud', way, t: state().time }); if (heardLately.length > 12) heardLately.shift();
    note?.(heardLately[heardLately.length - 1]);
  }
  // Play one of a thing's sounds from a place. `p` null means at Daughter herself.
  function sound(name, when, p, sure) {
    if (!ctx || !on || muted() || ctx.state !== 'running') return false;
    const list = all()?.[name] || (sure === 'book' ? all()?.Book : null); if (!list) return false;
    let fit = list.filter(s => when.includes(s.when)); if (!fit.length) { if (sure !== true) return false; fit = list }
    if (playing >= MOST && sure !== true) return false;
    const s = fit[Math.floor(Math.random() * fit.length)], from = p || state().p || [0, 0, 0];
    const copies = call({ op: 'hear', world: state().world, ...(listenAt ? { ear: listenAt } : {}), sounds: [[s.db, ...from]] })[0]; if (!copies.length) return false;
    ready(s, b => {
      if (!copies[0][4] && !listenAt) remember(name, s, copies[0]); if (s.when === 'call' && !listenAt) calls?.(name);
      const rate = .95 + Math.random() * .1, t = ctx.currentTime + .02;
      for (const c of copies) { const n = ctx.createBufferSource(), w = path(c, duck); n.buffer = b; n.playbackRate.value = rate; n.connect(w.head); playing++; n.onended = () => { playing--; w.end.disconnect() }; n.start(t + w.delay) }
    });
    return true;
  }
  const NAME = i => SPECIES.species[i].name;
  // Four times a second: what has happened near her, then what might call, move or rustle.
  function tick(now) {
    if (!ctx || !on || now - last < 250) return; const dt = Math.min(1, (now - last) / 1000); last = now;
    const st = state(); if (wasWorld !== st.world) { wasWorld = st.world; after = -1 }
    if (!st.speed || muted() || ctx.state !== 'running' || !all()) return;
    const a = call({ op: 'around', world: st.world, after: Math.max(0, after), ...(listenAt ? { ear: listenAt } : {}) }), fresh = after >= 0; after = a.last;
    let n = 0;
    if (fresh) for (const e of a.events) { if (n >= 3) break; const when = e.kind === 'iron' || e.kind === 'death' ? ['hurt'] : null; if (when && sound(NAME(e.sp), when, e.p)) n++ }
    const at = a.at; if (!at) return;
    const far = p => Math.hypot(p[0] - at[0], p[1] - at[1], p[2] - at[2]);
    // Near ones are heard more often. About one or two sounds a second in a busy place.
    const kin = new Map(); for (const c of a.creatures.map(c => [c, far(c[2])]).sort((x, y) => x[1] - y[1])) { const n = kin.get(c[0][1]) || []; if (n.length < 2) n.push(c); kin.set(c[0][1], n) } // no kind drowns out the others
    const near = [...kin.values()].flat().map(([c, d]) => [c, 1 / (3 + d)]), sum = near.reduce((s, x) => s + x[1], 0);
    if (near.length && Math.random() < dt * Math.min(1.5, .4 + sum * .7)) for (let tries = 0; tries < 5; tries++) {
      let k = Math.random() * sum, c = near[0][0]; for (const [x, w] of near) { k -= w; if (k <= 0) { c = x; break } }
      if ((quietUntil.get(c[0]) || 0) > now || (quietUntil.get('k' + c[1]) || 0) > now) continue;
      if (quietUntil.size > 400) quietUntil.clear(); quietUntil.set(c[0], now + 4000 + Math.random() * 9000);
      const q = Math.random(); if (sound(NAME(c[1]), q < .5 ? ['call'] : q < .75 && c[3] ? ['move'] : ['idle', 'ambient', 'call'], c[2])) { quietUntil.set('k' + c[1], now + 3500); break } // too far to hear: another one
    }
    if (a.things.length && Math.random() < dt * .22) { const t = a.things[Math.floor(Math.random() * a.things.length)]; if ((quietUntil.get('t' + t[0]) || 0) < now && sound(t[1], ['ambient'], t[2])) quietUntil.set('t' + t[0], now + 25000) }
  }
  // Browsers let a page make sound only after a click or a key.
  function wake() {
    if (ctx) { if (ctx.state === 'suspended' && on) ctx.resume(); return }
    const C = window.AudioContext || window.webkitAudioContext; if (!C || !window.SOUNDS) return;
    ctx = new C(); master = ctx.createGain(); master.gain.value = volume; duck = ctx.createGain(); const press = ctx.createDynamicsCompressor(); press.threshold.value = -10; press.ratio.value = 6;
    duck.connect(master).connect(press).connect(ctx.destination); press.connect(meter = ctx.createAnalyser()); ctx.resume?.();
  }
  let meter = null;
  for (const e of ['pointerdown', 'keydown']) addEventListener(e, wake, { capture: true });
  return {
    tick, sound, path, wake, gainOf, side, tellHer: (name, copy) => remember(name, null, copy), get ctx() { return ctx }, get out() { return duck },
    set on(v) { on = v; if (duck) duck.gain.setTargetAtTime(v ? 1 : 0, ctx.currentTime, .05) }, get on() { return on },
    set volume(v) { volume = v; if (master) master.gain.setTargetAtTime(v, ctx.currentTime, .05) },
    // Her own voice, and dictation, come before the sounds of the world.
    quieter(k) { if (duck && on) duck.gain.setTargetAtTime(k, ctx.currentTime, .1) },
    set at(p) { listenAt = p }, heard: () => { const t = state().time; return heardLately.filter(h => t - h.t < 60).map(({ t: s, ...h }) => ({ ...h, seconds_ago: Math.round(t - s) })) },
    level() { if (!meter) return 0; const d = new Float32Array(meter.fftSize); meter.getFloatTimeDomainData(d); let m = 0; for (const x of d) m = Math.max(m, Math.abs(x)); return m },
  };
}
