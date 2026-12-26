/* The weather, heard and seen. Needs ../sounds/play.js (SOUNDS) for the sound; the look needs nothing.

   const s = WEATHER.sound(ctx, data.sounds, destination)     data is weather.json
   s.set(kind, { part: 'day'|'night', gain: 1, seconds: 20 })   changes to that weather over so many seconds. null for silence: Space, deep water, Liminal
   s.thunder(cells, delay)     when lightning strikes that many cells away. delay in seconds is yours to choose, by the speed of sound
   s.stop()                    a bed loops without a seam, and small sounds come at random while it lasts. Call set again only when something changes.

   WEATHER.draw(g, kind, { width, height, time, amount: 1, wind: 1, still: false })
     draws it over a map or a view on a canvas. time in real seconds; amount 0 to 1 for the 20 seconds of change; wind -1 to 1 is where it blows to;
     still for people who asked for less motion. Nothing is kept between two calls, so any size and any speed works.
   WEATHER.lightning(g, x, y, age, { height })    a bolt from the top to x, y; age in seconds since it struck, gone after 0.5. One flash, never a flicker.
   WEATHER.icon(kind)          an SVG, 64 x 64, in currentColor */
const WEATHER = (() => {
  const FOLD = 1;
  function loop(ctx, s) { // the last second laid over the first, so that the end meets the start
    const x = SOUNDS.render(s, ctx.sampleRate, 3), f = Math.floor(FOLD * ctx.sampleRate), tail = Math.floor(.05 * ctx.sampleRate), n = x.length - f - tail, b = ctx.createBuffer(1, n, ctx.sampleRate), y = x.slice(0, n);
    for (let i = 0; i < f; i++) { const u = i / f; y[i] = x[i] * Math.sin(u * Math.PI / 2) + x[n + i] * Math.cos(u * Math.PI / 2) }
    b.copyToChannel(y, 0); return b;
  }
  function sound(ctx, all, out = ctx.destination) {
    const beds = new Map(), shots = new Map(); let now = null, level = null, timers = [], key = '';
    const buffer = s => { const m = s.loop ? beds : shots; if (!m.has(s.id)) { if (s.loop) m.set(s.id, loop(ctx, s)); else { const x = SOUNDS.render(s, ctx.sampleRate, 1), b = ctx.createBuffer(1, x.length, ctx.sampleRate); b.copyToChannel(x, 0); m.set(s.id, b) } } return m.get(s.id) };
    const once = (s, to, delay = 0, more = 1) => { const n = ctx.createBufferSource(), g = ctx.createGain(); n.buffer = buffer(s); n.playbackRate.value = .92 + Math.random() * .16; g.gain.value = SOUNDS.loudness(s.db) * more; n.connect(g).connect(to); n.start(ctx.currentTime + delay) };
    function set(kind, { part = 'day', gain = 1, seconds = 20 } = {}) {
      const k = kind + '|' + part + '|' + gain; if (k === key) return; key = k; timers.forEach(clearTimeout); timers = []; const t = ctx.currentTime, old = level;
      if (old) { old.g.gain.cancelScheduledValues(t); old.g.gain.setValueAtTime(old.g.gain.value, t); old.g.gain.linearRampToValueAtTime(0, t + seconds); old.nodes.forEach(n => n.stop(t + seconds + .1)); setTimeout(() => old.g.disconnect(), (seconds + 1) * 1000) }
      now = kind; level = null; const list = all[kind]; if (!list) return;
      const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + Math.max(.05, seconds)); g.connect(out); level = { g, nodes: [] };
      const here = list.filter(s => !s.part || s.part === part || (part !== 'night' && s.part === 'day'));
      for (const s of here) if (s.loop) { const n = ctx.createBufferSource(), v = ctx.createGain(); n.buffer = buffer(s); n.loop = true; v.gain.value = SOUNDS.loudness(s.db); n.connect(v).connect(g); n.start(t, Math.random() * n.buffer.duration); level.nodes.push(n) }
        else if (s.every) { const again = first => { const w = s.every[0] + Math.random() * (s.every[1] - s.every[0]), i = timers.length; timers.push(setTimeout(() => { if (level?.g !== g) return; if (ctx.state === 'running') once(s, g); again() }, w * (first ? 600 : 1000))) }; again(true) }
    }
    return {
      set, get kind() { return now }, stop() { set(null, { seconds: .3 }) },
      thunder(cells = 0, delay = 0) { const s = all.storm.find(x => x.on === 'lightning' && cells >= x.far[0] && cells < x.far[1]); if (s) once(s, level?.g || out, delay, 1 / (1 + (cells - s.far[0]) / 24)) },
    };
  }

  const hash = (i, k) => { let t = Math.imul(i + 1, 0x9e3779b1) ^ Math.imul(k + 7, 0x85ebca6b); t = Math.imul(t ^ t >>> 15, 0x2c1b3c6d); return ((t ^ t >>> 13) >>> 0) / 4294967296 }, mod = (a, b) => (a % b + b) % b;
  function draw(g, kind, { width: w, height: h, time: t = 0, amount = 1, wind = 1, still = false } = {}) {
    if (!kind || kind === 'clear' || amount <= 0) return; if (still) t = 0; const k = Math.min(1.6, Math.max(.35, w * h / 480000)), u = Math.max(.7, Math.min(w, h) / 600), tint = (c, a) => { g.globalAlpha = a * amount; g.fillStyle = c; g.fillRect(0, 0, w, h) };
    g.save(); g.lineCap = 'round';
    const rain = (n, fall, len, a, c, slant) => { g.globalAlpha = a * amount; g.strokeStyle = c; g.lineWidth = 1.3 * u; g.beginPath(); for (let i = 0; i < n * k; i++) { const s = .75 + hash(i, 1) * .5, y = mod(hash(i, 2) * (h + 80) + t * fall * s * u, h + 80) - 40, x = mod(hash(i, 3) * (w + 80) + y * slant * wind, w + 80) - 40; g.moveTo(x, y); g.lineTo(x - len * u * slant * wind, y - len * u * s) } g.stroke() };
    const banks = (n, c, a, size, drift) => { for (let i = 0; i < n; i++) { const r = size * (.7 + hash(i, 4) * .7) * Math.max(w, h), x = mod(hash(i, 5) * (w + 2 * r) + t * drift * (.6 + hash(i, 6)) * wind * u, w + 2 * r) - r, y = hash(i, 7) * h, f = g.createRadialGradient(x, y, 0, x, y, r); f.addColorStop(0, c); f.addColorStop(1, c.replace(/[\d.]+\)$/, '0)')); g.globalAlpha = a * amount; g.fillStyle = f; g.fillRect(x - r, y - r, 2 * r, 2 * r) } };
    if (kind === 'cloudy') { tint('#3b4350', .14); banks(6, 'rgba(24,28,38,.8)', .4, .32, 14) }
    if (kind === 'wind') { g.strokeStyle = '#fff'; for (let i = 0; i < 26 * k; i++) { const life = mod(t * (.35 + hash(i, 1) * .3) + hash(i, 2), 1), n = still ? i : i + 97 * Math.floor(t * (.35 + hash(i, 1) * .3) + hash(i, 2)), y = hash(n, 3) * h, x = hash(n, 4) * w + (life - .5) * 260 * u * wind, l = (70 + hash(n, 5) * 130) * u; g.globalAlpha = .55 * Math.sin((still ? .5 : life) * Math.PI) * amount; g.lineWidth = 1.6 * u; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + l * .35 * wind, y - 9 * u, x + l * .65 * wind, y + 9 * u, x + l * wind, y); if (i % 4 === 0) g.arc(x + l * wind, y - 8 * u, 8 * u, Math.PI / 2, wind > 0 ? -Math.PI : Math.PI * 2, wind > 0); g.stroke() } }
    if (kind === 'rain') { tint('#1c2c44', .2); rain(420, 620, 17, .62, '#bfdcff', .22) }
    if (kind === 'storm') { tint('#0b1020', .42); banks(4, 'rgba(5,7,15,.9)', .5, .35, 40); rain(560, 900, 26, .6, '#c6d8f2', .5) }
    if (kind === 'fog') { tint('#c9d2d6', .3); banks(9, 'rgba(226,232,234,.9)', .42, .3, 9) }
    if (kind === 'snow') { tint('#dfe9f5', .12); g.fillStyle = '#fff'; g.globalAlpha = .9 * amount; g.beginPath(); for (let i = 0; i < 340 * k; i++) { const s = .5 + hash(i, 1), y = mod(hash(i, 2) * (h + 20) + t * 48 * s * u, h + 20) - 10, x = mod(hash(i, 3) * (w + 20) + Math.sin(t * .8 + i) * 12 * u + t * 16 * wind * s * u, w + 20) - 10, r = (1 + 1.7 * hash(i, 4)) * u; g.moveTo(x + r, y); g.arc(x, y, r, 0, 7) } g.fill() }
    if (kind === 'hail') { tint('#39465a', .22); g.fillStyle = '#f2f8ff'; g.strokeStyle = '#ffffff'; g.lineWidth = 1 * u; for (let i = 0; i < 200 * k; i++) { const s = .8 + hash(i, 1) * .4, y = mod(hash(i, 2) * (h + 60) + t * 1000 * s * u, h + 60) - 30, x = mod(hash(i, 3) * w + y * .12 * wind, w), r = (1.6 + 1.8 * hash(i, 4)) * u; g.globalAlpha = .95 * amount; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.globalAlpha = .3 * amount; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 2 * wind * u, y - 16 * u); g.stroke() } }
    if (kind === 'heat wave') { tint('#ff9a3c', .15); g.strokeStyle = '#fff1d0'; g.lineWidth = 2 * u; for (let i = 0; i < 26 * k; i++) { const y0 = mod(hash(i, 2) * h - t * 14 * u, h), x = hash(i, 3) * w, l = (60 + 70 * hash(i, 4)) * u; g.globalAlpha = .3 * amount; g.beginPath(); for (let j = 0; j <= 14; j++) { const X = x + Math.sin(j * .9 + t * 2 + i) * 5 * u, Y = y0 - j / 14 * l; j ? g.lineTo(X, Y) : g.moveTo(X, Y) } g.stroke() } }
    if (kind === 'aurora') { g.globalCompositeOperation = 'lighter'; const C = ['80,255,170', '90,190,255', '200,110,255'], step = Math.max(5, w / 110); for (let b = 0; b < 3; b++) for (let x = -step; x < w + step; x += step) { const top = h * (.08 + .17 * b) + Math.sin(x / w * 5 + t * .22 + b * 2) * h * .07 + Math.sin(x / w * 13 - t * .35) * h * .025, len = h * (.26 + .1 * Math.sin(x / w * 21 + t * .5 + b)), f = g.createLinearGradient(0, top - len * .25, 0, top + len); f.addColorStop(0, `rgba(${C[b]},0)`); f.addColorStop(.25, `rgba(${C[b]},.5)`); f.addColorStop(1, `rgba(${C[b]},0)`); g.globalAlpha = amount * (.55 + .3 * Math.sin(x / w * 34 + t * .8 + b * 3)); g.fillStyle = f; g.fillRect(x, top - len * .25, step + .5, len * 1.25) } }
    g.restore();
  }
  function lightning(g, x, y, age, { height = y, reach = 1 } = {}) {
    if (age < 0 || age > .5) return; const a = 1 - age / .5, n = 9, seed = Math.floor(x * 7 + y * 13), top = Math.max(0, y - height); g.save(); g.globalAlpha = a; g.lineJoin = 'round';
    const pts = Array.from({ length: n + 1 }, (_, i) => [x + (i === n ? 0 : (hash(i, seed) - .5) * (y - top) * .22), top + (y - top) * i / n]);
    for (const [c, w] of [['rgba(150,180,255,.45)', 10], ['#fff', 2.6]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.moveTo(...pts[4]); g.lineTo(pts[4][0] + (y - top) * .16, pts[5][1] + 8); g.lineTo(pts[4][0] + (y - top) * .2, pts[6][1] + 12); g.stroke() }
    const f = g.createRadialGradient(x, y, 0, x, y, 46 * reach); f.addColorStop(0, 'rgba(230,238,255,.9)'); f.addColorStop(1, 'rgba(150,180,255,0)'); g.fillStyle = f; g.fillRect(x - 46 * reach, y - 46 * reach, 92 * reach, 92 * reach); g.restore();
  }

  const cloud = (y = 0) => `<path d="M18 ${40 + y}C8 ${40 + y} 8 ${26 + y} 19 ${26 + y}C20 ${13 + y} 40 ${11 + y} 43 ${23 + y}C56 ${21 + y} 58 ${40 + y} 46 ${40 + y}Z" fill="currentColor" fill-opacity=".25"/>`, sunny = '<circle cx="32" cy="32" r="11" fill="currentColor" fill-opacity=".25"/><path d="M32 6V13M32 51V58M6 32H13M51 32H58M13.600 13.600L18.500 18.500M45.500 45.500L50.400 50.400M50.400 13.600L45.500 18.500M18.500 45.500L13.600 50.400"/>';
  const ICON = {
    clear: sunny, cloudy: cloud(6), wind: '<path d="M6 24H40C50 24 50 11 41 11C36 11 34 15 35 18M6 34H52C61 34 60 47 51 47M6 44H32C40 44 39 55 32 55C28 55 27 52 28 50"/>', rain: cloud(-3) + '<path d="M20 45L17 54M32 45L29 58M44 45L41 54"/>', storm: cloud(-4) + '<path d="M35 34L25 47H34L28 60" stroke-width="3.500"/>',
    fog: cloud(-7) + '<path d="M10 42H54M16 50H48M10 58H54"/>', snow: '<path d="M32 7V57M10.300 19.500L53.700 44.500M53.700 19.500L10.300 44.500M26 11L32 17L38 11M26 53L32 47L38 53M10.500 28L18.700 25.800L16.500 17.600M47.500 46.400L45.300 38.200L53.500 36M53.500 28L45.300 25.800L47.500 17.600M16.500 46.400L18.700 38.200L10.500 36"/>', hail: cloud(-4) + '<g fill="currentColor" stroke="none"><circle cx="19" cy="47" r="3.500"/><circle cx="32" cy="51" r="4.500"/><circle cx="45" cy="47" r="3.500"/><circle cx="25" cy="58" r="2.500"/><circle cx="40" cy="59" r="2.500"/></g>',
    'heat wave': '<circle cx="32" cy="22" r="9" fill="currentColor" fill-opacity=".25"/><path d="M32 4V7M14 22H17M47 22H50M19.300 9.300L21.400 11.400M44.700 9.300L42.600 11.400M14 58C10 52 18 48 14 40M32 58C28 52 36 48 32 40M50 58C46 52 54 48 50 40"/>', aurora: '<path d="M7 40C14 22 22 40 31 25C40 11 48 28 57 13V31C48 45 40 30 31 43C22 58 14 40 7 57Z" fill="currentColor" fill-opacity=".25"/><path d="M19 32V48M31 25V43M44 20V37"/>',
  };
  const icon = kind => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${ICON[kind] || ICON.clear}</svg>`;
  return { sound, draw, lightning, icon, kinds: Object.keys(ICON) };
})();
