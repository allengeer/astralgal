/* Makes the game's sounds from the recipes in sounds.json. No audio files, no dependencies.
   SOUNDS.render(sound, sampleRate, seed) -> mono Float32Array, peak 1. Needs no AudioContext, so it also runs in a worker.
   SOUNDS.play(ctx, sound, destination, {gain, seed, rate}) -> the started AudioBufferSourceNode. Applies the sound's own loudness.
   SOUNDS.loudness(db) -> gain. db is the loudness 1 cell away: 20 quiet, 40 normal, 60 loud, 75 the loudest, which is gain 1.
   The output is dry. Distance, muffling, panning and echo belong on the node you pass as destination.

   A sound is {id, name, kind, when, db, seconds, layers}. A layer is:
   w    sin, tri, saw, sqr or noise            d    length in seconds       at   start in seconds       g  gain
   f    hertz, or [t, hz, t, hz, ...]          a    loudness [t, 0..1, ...]
   vib  [per second, semitones]                trem [per second, depth 0..1]  fm [ratio, index]
   lp, hp, bp  [hz at start, hz at end, q]     drive  above 0 roughens it
   rep  [times, gap in seconds, pitch step, loudness step, jitter 0..1] */
(function (root) {
  const curve = (c, t, log) => {
    if (typeof c === 'number') return c;
    let i = 0; const n = c.length;
    if (t <= c[0]) return c[1];
    while (i + 2 < n && c[i + 2] < t) i += 2;
    if (i + 2 >= n) return c[n - 1];
    const u = (t - c[i]) / (c[i + 2] - c[i] || 1e-9), a = c[i + 1], b = c[i + 3];
    return log ? a * Math.pow(b / a, u) : a + (b - a) * u;
  };
  const random = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 };
  const blep = (p, dp) => p < dp ? (p /= dp, p + p - p * p - 1) : p > 1 - dp ? (p = (p - 1) / dp, p * p + p + p + 1) : 0;
  const TAU = Math.PI * 2, STEP = 32;
  function filter(kind, [f0, f1 = f0, q = .8], sr, n) {
    let b0, b1, b2, a1, a2, x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    return (x, i) => {
      if (i % STEP === 0) {
        const f = Math.min(f0 * Math.pow(f1 / f0, i / n), sr * .45), w = TAU * f / sr, c = Math.cos(w), al = Math.sin(w) / (2 * q), a0 = 1 + al;
        if (kind === 'lp') { b1 = (1 - c) / a0; b0 = b2 = b1 / 2 } else if (kind === 'hp') { b1 = -(1 + c) / a0; b0 = b2 = -b1 / 2 } else { b0 = al / a0; b1 = 0; b2 = -b0 }
        a1 = -2 * c / a0; a2 = (1 - al) / a0;
      }
      const y = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; return y;
    };
  }
  function voice(out, l, start, pitch, gain, sr, rnd) {
    const n = Math.floor(l.d * sr), o = Math.floor(start * sr), fl = ['lp', 'hp', 'bp'].filter(k => l[k]).map(k => filter(k, l[k], sr, n));
    const fade = Math.min(.004 * sr, n / 4); let ph = 0, mp = 0, f = 0, amp = 0;
    for (let i = 0; i < n && o + i < out.length; i++) {
      const t = i / sr; let x;
      if (i % STEP === 0) {
        amp = curve(l.a || 1, t);
        if (l.trem) amp *= 1 - l.trem[1] * (.5 + .5 * Math.sin(TAU * l.trem[0] * t));
        if (l.w !== 'noise') { f = curve(l.f, t, true) * pitch; if (l.vib) f *= Math.pow(2, l.vib[1] * Math.sin(TAU * l.vib[0] * t) / 12); f = Math.min(f, sr * .45) }
      }
      if (l.w === 'noise') x = rnd() * 2 - 1;
      else {
        let g = f; if (l.fm) { mp += f * l.fm[0] / sr; g = f * (1 + l.fm[1] * Math.sin(TAU * mp)) }
        const dp = Math.min(Math.abs(g) / sr, .45); ph += g / sr; ph -= Math.floor(ph);
        x = l.w === 'saw' ? 2 * ph - 1 - blep(ph, dp) : l.w === 'sqr' ? (ph < .5 ? 1 : -1) + blep(ph, dp) - blep((ph + .5) % 1, dp) : l.w === 'tri' ? 1 - 4 * Math.abs(ph - .5) : Math.sin(TAU * ph);
      }
      for (const h of fl) x = h(x, i);
      if (l.drive) x = Math.tanh(x * (1 + l.drive * 4));
      out[o + i] += x * amp * gain * (l.g ?? 1) * Math.min(1, i / fade, (n - i) / fade);
    }
  }
  function render(sound, sr = 44100, seed = 1) {
    const out = new Float32Array(Math.ceil(sound.seconds * sr)), rnd = random(seed * 7919 + sound.id.length);
    for (const l of sound.layers) {
      const [n, gap, ps, gs, j] = l.rep || [1, 0, 1, 1, 0]; let t = l.at || 0, p = 1, g = 1;
      for (let i = 0; i < n; i++) { voice(out, l, t, p * (1 + j * .3 * (rnd() - .5)), g * (1 - j * .6 * rnd()), sr, rnd); t += gap * (1 + j * 1.4 * (rnd() - .5)); p *= ps; g *= gs }
    }
    const end = Math.min(.03 * sr, out.length / 10); for (let i = 0; i < end; i++) out[out.length - 1 - i] *= i / end;
    let m = 0; for (const x of out) m = Math.max(m, Math.abs(x));
    if (m > 0) for (let i = 0; i < out.length; i++) out[i] /= m;
    return out;
  }
  const loudness = db => Math.pow(10, (db - 75) / 20);
  function play(ctx, sound, destination = ctx.destination, { gain = 1, seed = 1, rate = 1 } = {}) {
    const data = render(sound, ctx.sampleRate, seed), buffer = ctx.createBuffer(1, data.length, ctx.sampleRate); buffer.copyToChannel(data, 0);
    const node = ctx.createBufferSource(), level = ctx.createGain(); node.buffer = buffer; node.playbackRate.value = rate; level.gain.value = gain * loudness(sound.db);
    node.connect(level).connect(destination); node.start(); return node;
  }
  root.SOUNDS = { render, play, loudness };
  if (typeof module !== 'undefined') module.exports = root.SOUNDS;
})(typeof globalThis !== 'undefined' ? globalThis : this);
