// The whole star system: one star, its planets and their moons, drawn when the map is zoomed out past the planet.
// The planet that was filling the screen shrinks and moves to its own place, so there is no jump on the way out. Not to scale:
// the orbits are spread so that each can be told apart. It takes no more from the simulator than the answer to { op: 'system' }.
//   const s = Orrery({ texture, turns, girl, tag })   texture(n): the picture of a visited body; turns(n, time): how far it has turned, in degrees
//   s.tell(answer, time, body)                       the answer, the world's clock, and the body the map shows
//   s.size(w, h)      s.least(z0)                    the smallest zoom, when at zoom z0 the ball is .3 of the box
//   s.draw(g, { w, h, z, z0, time, still, ball })    ball(g, x, y, r, sun, dusk) draws the body in the middle
//                                                    around(g, { x, y, r, flat, front }) draws what orbits it: first the far side, then the near; close: Daughter is among it
//                                                    plan: the answer to { op: 'route' }, the way to the chosen body, drawn faintly
//   s.hit(x, y)       s.focus(n) -> how much larger that body is than the one before       s.turn(dx, dy)
window.Orrery = ({ texture, turns, girl, tag }) => {
  const RAD = Math.PI / 180, SUNS = ['#ffd27a', '#ff9d5c', '#fff1cf', '#ff7a5c', '#cfe0ff', '#ffe08a', '#ffb3a0', '#a9c8ff'], HUES = ['#6f9f86', '#8aa7c4', '#c9b089', '#7a9e7e', '#b65a4a', '#a08cc0', '#d6c36a', '#7f8a93'], GRAY = ['#b9b3ab', '#a7a3ad', '#c2b59d', '#9d9a94'];
  let data = null, told = 0, focus = null, home = null, moved = null, box = [1, 1], spread = {}, seen = [], az = 0, lean = 0, back = null, backFor = '', small = null, faces = new Map(), chosen = null;
  const mix = (a, b, t) => a + (b - a) * t, clamp = x => Math.max(0, Math.min(1, x)), soft = t => { t = clamp(t); return t * t * (3 - 2 * t) }, rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const body = n => data?.bodies.find(b => b.n === n), isMoon = b => b.orbits !== null && b.orbits !== undefined;
  const isGas = b => b.kind === 'gas';
  const size = b => b.size || (isGas(b) ? 1.9 + (b.n * 5 % 4) * .15 : isMoon(b) ? .34 + (b.n * 7 % 5) * .035 : .82 + (b.n * 5 % 7) * .06);
  const hues = b => b.colors?.length ? b.colors : [b.color || (isMoon(b) ? GRAY[b.n % GRAY.length] : HUES[b.n % HUES.length])], hue = b => hues(b)[0];
  const name = b => b.name || `${isMoon(b) ? 'Moon' : 'Planet'} ${b.n}`;

  function tell(answer, time, shown) {
    const other = !data || data.star !== answer.star; data = answer; told = time; if (other) { faces = new Map(); focus = null; chosen = null }
    if (home !== shown || other) { if (focus === null || focus === home) focus = shown; home = shown }
    if (!body(focus)) focus = body(shown) ? shown : data.bodies[0].n; lay();
  }
  // Where every orbit goes, in pixels when the whole system is on the screen.
  function lay() {
    if (!data) return; const [w, h] = box, planets = data.bodies.filter(b => !isMoon(b)).sort((a, b) => a.distance - b.distance), half = Math.min(w * .49, h * .98), flat = Math.max(.34, Math.min(.8, h * .36 / half));
    const moons = p => data.bodies.filter(b => b.orbits === p.n).sort((a, b) => a.distance - b.distance), round = (p, i) => size(p) * (p.rings ? 2.15 : 1.5) + .35 + i * .8, reach = p => { const n = moons(p).length; return n ? round(p, n - 1) + .4 : size(p) * (p.rings ? 2 : 1) };
    // Room for each ball and its moons beside the next one, counted in ordinary planets; then as large as the screen allows.
    const gaps = planets.slice(1).map((p, i) => Math.max((size(p) + size(planets[i])) / flat, (reach(p) + reach(planets[i])) * .8) + .4), all = gaps.reduce((a, b) => a + b, 0) || 1, lead = (2.3 + 2 * size(planets[0])) / flat, rim = Math.max(0, ...planets.map((p, i) => reach(p) - gaps.slice(i).reduce((a, b) => a + b, 0))), ball = Math.min(5 + .01 * Math.min(w, h), half / (all + lead + rim)), wide = half - rim * ball, sun = ball * 2.3, at = {};
    let far = Math.max(wide * .12, lead * ball); const step = (wide - far) / all; planets.forEach((p, i) => { if (i) far += gaps[i - 1] * step; at[p.n] = far; moons(p).forEach((b, j) => { at[b.n] = ball * round(p, j) }) });
    spread = { at, ball, sun, flat };
  }
  const fit = (w, h) => { if (box[0] !== w || box[1] !== h) { box = [w, h]; lay() } };
  const closest = () => .3 * Math.min(...box) / (spread.ball * size(body(focus))), least = z0 => data ? z0 / closest() : z0;
  const angle = (b, time) => (b.angle + (b.period ? (time - told) / b.period : 0)) * 2 * Math.PI + az;
  const flat = () => Math.max(.2, Math.min(.95, spread.flat + lean));
  function where(b, time) { // from the star: across, down the screen, and towards the eye
    const a = angle(b, time), r = spread.at[b.n], p = isMoon(b) && body(b.orbits) ? where(body(b.orbits), time) : [0, 0, 0]; return [p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r * flat(), p[2] + Math.sin(a) * r];
  }
  // ---- the way of the ship ----
  // The simulator gives it as (part of the time, turn, distance). The turn is kept. The distance is spread as the orbits are, by a smooth
  // curve through all of them. Where the way goes through the middle of a planet that she swings past, it is bent round its ball.
  function spreader() {
    const inner = data.bodies.filter(b => !isMoon(b)).sort((a, b) => a.distance - b.distance), xs = [1.4, ...inner.map(b => b.distance)], ys = [Math.min(spread.sun * 1.35, spread.at[inner[0].n] * .8), ...inner.map(b => spread.at[b.n])], n = xs.length, d = xs.slice(1).map((x, i) => (ys[i + 1] - ys[i]) / (x - xs[i])), m = xs.map((x, i) => i === 0 ? d[0] : i === n - 1 ? d[n - 2] : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]));
    return x => { if (x <= xs[0]) return ys[0]; if (x >= xs[n - 1]) return ys[n - 1] + Math.min(spread.ball * 6, (x - xs[n - 1]) * m[n - 1]); let i = 0; while (x > xs[i + 1]) i++; const h = xs[i + 1] - xs[i], t = (x - xs[i]) / h, u = 1 - t; return ys[i] * (1 + 2 * t) * u * u + m[i] * h * t * u * u + ys[i + 1] * t * t * (3 - 2 * t) - m[i + 1] * h * t * t * u };
  }
  const plane = (b, time) => { const at = where(b, time); return [at[0], at[2]] }; // a place seen from above the star
  let kept = [];
  const wayOf = (way, start) => { // the same until the picture turns or changes its size
    const key = [way.from, way.to, Math.round(start), way.seconds, az, spread.ball, spread.sun].join(); let k = kept.find(k => k.key === key); if (!k) { k = { key, on: bend(way, start) }; kept = [k, ...kept.slice(0, 1)] } return k.on;
  };
  function bend(way, start) { // points [across, away, part] seen from above, in pixels when the whole system is on the screen; start: the time she left
    const far = spreader(), when = part => start + part * way.seconds, clear = b => spread.ball * size(b) * (b.rings ? 2.2 : 1.8), pts = [], turn = a => a * 2 * Math.PI + az;
    for (const { around, points } of way.route) {
      const p = around === null ? null : body(around), moons = p && data.bodies.filter(b => b.orbits === p.n).sort((a, b) => a.distance - b.distance), xs = p && [0, ...moons.map(b => b.distance)], ys = p && [0, ...moons.map(b => spread.at[b.n])];
      const on = points.map(([part, a, d]) => {
        if (!p) { const r = far(d); return [Math.cos(turn(a)) * r, Math.sin(turn(a)) * r, part] }
        let i = 0; while (i < xs.length - 2 && d > xs[i + 1]) i++; const r = xs.length < 2 ? 0 : ys[i] + (ys[i + 1] - ys[i]) * (d - xs[i]) / (xs[i + 1] - xs[i]), c = plane(p, when(part)); return [c[0] + Math.cos(turn(a)) * r, c[1] + Math.sin(turn(a)) * r, part];
      });
      for (let i = 0; i < on.length - 1; i++) { // rounder than the few points that came
        const [a, b, c, d] = [on[i - 1] || on[i].map((v, k) => 2 * v - on[i + 1][k]), on[i], on[i + 1], on[i + 2] || on[i + 1].map((v, k) => 2 * v - on[i][k])]; for (let j = 0; j < 6; j++) { const t = j / 6; pts.push([0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t)).concat(b[2] + (c[2] - b[2]) * t)) }
      }
      if (around === way.route[way.route.length - 1].around) pts.push(on[on.length - 1]);
    }
    const passes = way.swings.map(s => ({ ...s, b: body(s.body) })); for (const x of way.route.slice(0, 1).concat(way.route.length > 1 ? way.route.slice(-1) : [])) if (x.around !== null && way.route.length > 1) passes.push({ b: body(x.around), part: x === way.route[0] ? x.points[x.points.length - 1][0] : x.points[0][0] }); // a moon's planet is passed as well
    for (const s of passes) {
      const c = plane(s.b, when(s.part)), C = clear(s.b), i = pts.reduce((a, p, k) => Math.abs(p[2] - s.part) < Math.abs(pts[a][2] - s.part) ? k : a, 0), dir = (from, by) => { let k = from; while (pts[k + by] && Math.hypot(pts[k][0] - c[0], pts[k][1] - c[1]) < C * 1.6) k += by; const l = Math.hypot(pts[k][0] - c[0], pts[k][1] - c[1]) || 1; return [(pts[k][0] - c[0]) / l * by, (pts[k][1] - c[1]) / l * by] };
      const u = dir(i, -1), v = dir(i, 1); let n = [u[0] - v[0], u[1] - v[1]], l = Math.hypot(...n); if (l < .12) { n = [-u[1], u[0]]; if (n[0] * c[0] + n[1] * c[1] < 0) n = [u[1], -u[0]]; l = 1 } // she bends towards the planet, so she passes on the outer side
      for (const p of pts) { const x = p[0] - c[0], y = p[1] - c[1], d2 = (x * x + y * y) / (C * C), k = Math.exp(-d2 / 5) * C / l; if (d2 > 36 || Math.abs(p[2] - s.part) > .3) continue; let X = x + n[0] * k, Y = y + n[1] * k; const d = Math.hypot(X, Y) || 1, f = Math.max(1, C * .92 / d); p[0] = c[0] + X * f; p[1] = c[1] + Y * f }
      s.out = n; s.at = [c[0] + n[0] / l * C, c[1] + n[1] / l * C];
    }
    // From the edge of one ball to the edge of the other.
    const [a, z] = [way.from, way.to].map((n, i) => ({ c: plane(body(n), when(i)), r: spread.ball * size(body(n)) * 1.15 })), out = (p, q) => Math.hypot(p[0] - q.c[0], p[1] - q.c[1]) > q.r; let i = 0, j = pts.length; while (i < j - 2 && !out(pts[i], a)) i++; while (j > i + 2 && !out(pts[j - 1], z)) j--;
    return { pts: pts.slice(i, j), passes, meet: z };
  }
  function drawWay(g, way, start, part, { at, list, m, time, faint }) {
    const f = flat(), on = wayOf(way, start), pts = on.pts.map(p => [...at([p[0], p[1] * f]), p[2], p[1]]), s0 = at([0, 0]), hidden = p => (p[3] < 0 && Math.hypot(p[0] - s0[0], p[1] - s0[1]) < spread.sun * m) || list.some(q => q.p[2] > p[3] + .5 && Math.hypot(q.s[0] - p[0], q.s[1] - p[1]) < q.r);
    const seen = pts.map(p => !hidden(p)), stroke = (test, color, width, dash) => { g.strokeStyle = color; g.lineWidth = width; g.setLineDash(dash); g.beginPath(); let pen = false; pts.forEach((p, i) => { if (!seen[i] || !test(p)) { pen = false; return } if (pen) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); pen = true }); g.stroke(); g.setLineDash([]) };
    g.lineCap = 'round'; g.lineJoin = 'round'; if (faint) stroke(() => true, '#cfe9ffcc', 1.5, [3, 6]); else { stroke(p => p[2] >= part, '#ffd23fc0', 1.5, [6, 6]); stroke(p => p[2] <= part, '#ffd23f', 2.5, []) }
    // Where she will meet it, if it has not come there yet.
    const to = list.find(q => q.b.n === way.to), c = at([on.meet.c[0], on.meet.c[1] * f]); if (to && Math.hypot(c[0] - to.s[0], c[1] - to.s[1]) > Math.max(3, to.r * .4)) { g.strokeStyle = '#ffffffb0'; g.lineWidth = 1.2; g.setLineDash([2, 4]); g.beginPath(); g.arc(c[0], c[1], to.r + 2, 0, 7); g.stroke(); g.setLineDash([]) }
    for (const s of on.passes) if (s.gain !== undefined) { const [x, y] = at([s.at[0], s.at[1] * f]); g.fillStyle = faint ? '#cfe9ff' : '#ffd23f'; g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); if (box[0] > 600 && Math.abs(s.gain) >= .01 && (faint || part < s.part)) { const dx = s.out[0], dy = s.out[1] * f, l = Math.hypot(dx, dy) || 1; g.save(); g.font = '600 11px "Hanken Grotesk",sans-serif'; g.textAlign = dx / l > .4 ? 'left' : dx / l < -.4 ? 'right' : 'center'; g.shadowColor = '#120a1e'; g.shadowBlur = 4; g.fillText(`${s.gain > 0 ? '+' : '−'}${Math.round(Math.abs(s.gain) * 100)}% speed`, x + dx / l * 9, y + dy / l * 13 + 4); g.restore() } }
    if (faint) return null; let i = pts.findIndex(p => p[2] >= part); if (i < 0) i = pts.length - 1; const p = pts[i], q = pts[Math.max(0, i - 1)], t = p[2] > q[2] ? clamp((part - q[2]) / (p[2] - q[2])) : 0, a = pts[Math.min(pts.length - 1, i + 2)], b = pts[Math.max(0, i - 2)];
    return { x: mix(q[0], p[0], t), y: mix(q[1], p[1], t), heading: Math.atan2(a[1] - b[1], a[0] - b[0]), next: on.passes.filter(s => s.gain !== undefined && s.part > part).sort((a, b) => a.part - b.part)[0] };
  }
  // The star's light as it falls on a body, for a ball turned with (lon, lat) to the eye. A little comes from the eye's side, so nothing is lost in the dark.
  function light(b, time, lon, lat) {
    const p = where(isMoon(b) ? body(b.orbits) || b : b, time), far = Math.hypot(p[0], p[2]) || 1, s = flat(), v = [-p[0] / far, p[2] / far * s, -p[2] / far * Math.sqrt(1 - s * s) + .8], l = Math.hypot(...v), [x, y, z] = v.map(q => q / l), L = lon * RAD, f = lat * RAD;
    return [-x * Math.sin(L) - y * Math.sin(f) * Math.cos(L) + z * Math.cos(f) * Math.cos(L), x * Math.cos(L) - y * Math.sin(f) * Math.sin(L) + z * Math.cos(f) * Math.sin(L), y * Math.cos(f) + z * Math.sin(f)];
  }
  // A body nobody has been to is a hazy ball of its own colour, with no land to read on it.
  function haze(b) {
    const all = hues(b).map(rgb), [r, g, bl] = all[0], t = new Uint8Array(384 * 192 * 3), q = b.n * 1.7;
    if (isGas(b)) { // a giant: bands that run round it, ragged at their edges, and one storm
      const own = all.length > 1 ? all : [all[0], all[0].map(k => k * .72), all[0].map(k => Math.min(255, k * 1.25)), all[0].map(k => k * .86)];
      for (let y = 0; y < 192; y++) for (let x = 0; x < 384; x++) {
        const a = x / 384 * 2 * Math.PI, dx = (x - 140) / 26, dy = (y - 118) / 9, eye = Math.max(0, 1 - dx * dx - dy * dy), u = y / 192 * 13 + q + Math.sin(a * 5 + y * .3 + q) * .13 + Math.sin(a * 11 - y * .21) * .07 + eye * 1.5, i = Math.floor(u), e = soft((u - i - .7) / .3), A = own[(i * 7 + (i >> 1)) % own.length], B = own[((i + 1) * 7 + ((i + 1) >> 1)) % own.length], o = (y * 384 + x) * 3, v = 1 + Math.sin(u * 19) * .035;
        for (let j = 0; j < 3; j++) t[o + j] = Math.min(255, mix(A[j], B[j], e) * v + eye * 30);
      }
      return t;
    }
    if (all.length > 1) { // ground of several colours, blurred by distance
      for (let y = 0; y < 192; y++) for (let x = 0; x < 384; x++) {
        const a = x / 384 * 2 * Math.PI, f = (y / 192 - .5) * Math.PI, X = Math.cos(f) * Math.cos(a), Y = Math.cos(f) * Math.sin(a), Z = Math.sin(f), v = (Math.sin(X * 4 + q + Math.sin(Y * 5 + q)) + Math.sin(Y * 6 - q * 2 + Math.sin(Z * 7)) * .8 + Math.sin(Z * 9 + X * 5 + q) * .5 + Math.sin(X * 17 + Y * 13 + Z * 19) * .3) / 2.6, u = clamp((v + 1) / 2) ** 1.4 * (all.length - 1), i = Math.min(all.length - 2, Math.floor(u)), o = (y * 384 + x) * 3;
        for (let j = 0; j < 3; j++) t[o + j] = mix(all[i][j], all[i + 1][j], soft((u - i - .3) / .4)) * .9 + 18;
      }
      return t;
    }
    for (let y = 0; y < 192; y++) for (let x = 0; x < 384; x++) {
      const a = x / 384 * 2 * Math.PI, c = Math.cos((y / 192 - .5) * Math.PI), v = Math.sin(y * .11 + q + Math.sin(a * 2 + q) * c) * .07 + Math.sin(a * 3 + y * .06 + q * 2) * c * .05 + Math.sin(a * 7 - y * .13 + q) * c * .035, o = (y * 384 + x) * 3;
      [r, g, bl].forEach((k, j) => { t[o + j] = Math.max(0, Math.min(255, k * (1 + v) * .82 + 40)) });
    }
    return t;
  }
  const skin = (star, n) => haze({ n, ...WORLD.space.systems.systems[star].bodies[n] });
  const facing = (n, time) => ((turns(n, time) % 360) + 360) % 360;
  function face(b, r, time) { // its ball, drawn again a few times a second
    small ||= window.Curve?.(); if (!small) return null; const S = Math.min(1024, 2 ** Math.ceil(Math.log2(Math.max(32, r * 2 * Math.min(2, devicePixelRatio || 1))))), now = performance.now(), key = b.n + ':' + b.visited; let f = faces.get(b.n);
    if (f && f.key === key && f.S === S && now - f.at < 200) return f.on;
    if (!f || f.key !== key) faces.set(b.n, f = { key, on: document.createElement('canvas'), tex: null, got: -1e9 }); f.at = now; f.S = S; if (f.on.width !== S) f.on.width = f.on.height = S;
    if (!f.tex || (b.visited && now - f.got > 3000)) { f.got = now; try { f.tex = b.visited && !isGas(b) ? texture(b.n) : haze(b) } catch { f.tex = haze(b) } }
    const lon = facing(b.n, time), g = f.on.getContext('2d'); g.clearRect(0, 0, S, S);
    small.ball(g, { x: S / 2, y: S / 2, r: S / 2 - 1, lon, lat: 8, tex: f.tex, sun: light(b, time, lon, 8), dusk: 1, sharp: 1 }); return f.on;
  }
  function halo(g, x, y, r, [R, G, B], much) {
    const far = r * 1.25, s = g.createRadialGradient(x, y, r * .98, x, y, far); for (let i = 0; i <= 6; i++) { const t = i / 6; s.addColorStop(t, `rgba(${R},${G},${B},${much * Math.exp(-t * .25 * 22) * (1 - t)})`) }
    g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = s; g.beginPath(); g.arc(x, y, far, 0, 2 * Math.PI); g.moveTo(x + r - 1, y); g.arc(x, y, Math.max(0, r - 1), 0, 2 * Math.PI, true); g.fill('evenodd'); g.restore();
  }
  function ring(g, b, x, y, r, front) { // the rings of a giant, the far half before the ball is drawn and the near half after it
    const all = hues(b).map(rgb), from = front ? 0 : Math.PI; g.save(); g.lineCap = 'butt'; g.beginPath(); g.rect(x - r * 2.2, front ? y : y - r * 2.2, r * 4.4, r * 2.2); g.clip(); g.translate(x, y); g.scale(1, flat());
    for (let i = 0; i < 7; i++) { if (i === 4) continue; const [R, G, B] = all[i % all.length].map(k => Math.round(k * .6 + 95)); g.strokeStyle = `rgba(${R},${G},${B},${[.35, .6, .75, .55, 0, .6, .3][i]})`; g.lineWidth = r * .088; g.beginPath(); g.arc(0, 0, r * (1.32 + i * .09), from, from + Math.PI); g.stroke() }
    g.restore();
  }
  let flame; // made the first time the star is in sight
  function star(g, x, y, r, time) {
    const c = data.color || SUNS[data.star % SUNS.length], [R, G, B] = rgb(c), far = r + Math.min(r * 3.2, 190), s = g.createRadialGradient(x, y, r * .8, x, y, far); if (x < -far || y < -far || x > box[0] + far || y > box[1] + far) return;
    s.addColorStop(0, `rgba(${R},${G},${B},.6)`); s.addColorStop(.25, `rgba(${R},${G},${B},.2)`); s.addColorStop(1, `rgba(${R},${G},${B},0)`); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = s; g.beginPath(); g.arc(x, y, far, 0, 7); g.fill(); g.restore();
    if (flame === undefined) flame = window.Flame?.() || null; if (flame?.draw(g, { x, y, r, w: box[0], h: box[1], color: [R, G, B], time })) return;
    const d = g.createRadialGradient(x, y, 0, x, y, r); d.addColorStop(0, '#fffdf2'); d.addColorStop(.6, '#fff6d8'); d.addColorStop(1, c); g.fillStyle = d; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  }
  function night(g, w, h) { // the sky behind, the same stars as round the planet
    const k = [w, h, devicePixelRatio].join(); if (k !== backFor) { small ||= window.Curve?.(); if (!small) { g.fillStyle = '#120a1e'; g.fillRect(0, 0, w, h); return } backFor = k; const d = Math.min(2, devicePixelRatio || 1); back = document.createElement('canvas'); back.width = Math.round(w * d); back.height = Math.round(h * d); const b = back.getContext('2d'); b.scale(d, d); small.sky(b, w, h) }
    if (back) g.drawImage(back, 0, 0, w, h);
  }
  function draw(g, { w, h, z, z0, time, still, ball, mouse, around = () => { }, close = false, plan = null }) {
    fit(w, h); night(g, w, h); const f = body(focus), M = closest(), m = M * z / z0, now = performance.now();
    // The middle of the picture goes from the body, close by, to the star. A new body takes over in half a second.
    let a = where(f, time); if (moved) { const t = still ? 1 : soft((now - moved.at) / 500); if (t >= 1) moved = null; else a = a.map((v, i) => mix(moved.from[i], v, t)) } anchor = a;
    const pull = m >= M ? 1 : 1 - (M - m) / ((M - 1) * m), at = p => [w / 2 + (p[0] - a[0] * pull) * m, h / 2 + (p[1] - a[1] * pull) * m], much = soft((.5 - z) / Math.max(.02, .5 - z0 * 1.1)), away = clamp(Math.log(z0 / z) / Math.log(M)), dusk = soft(away * 3);
    const sun = at([0, 0]), list = data.bodies.map(b => { const p = where(b, time); return { b, p, s: at(p), r: spread.ball * size(b) * m } }); seen = [];
    const orbit = (c, r, line) => { if (r * flat() > Math.max(w, h) * 4) return; g.beginPath(); g.ellipse(c[0], c[1], r, r * flat(), 0, 0, 7); g.strokeStyle = line; g.lineWidth = 1; g.stroke() };
    g.save(); g.globalAlpha = much; for (const { b } of list) if (!isMoon(b)) orbit(sun, spread.at[b.n] * m, b.n === f.n || b.n === f.orbits ? '#cbb8ff66' : '#cbb8ff30'); g.restore();
    // Far things first. A moon that is looked at closely is never behind its own planet.
    const order = [{ star: true, p: [0, 0, 0] }, ...list].sort((p, q) => (isMoon(f) && away < .6 ? (p.b === f) - (q.b === f) : 0) || p.p[2] - q.p[2]);
    for (const o of order) {
      if (o.star) { g.save(); g.globalAlpha = much; star(g, sun[0], sun[1], spread.sun * m, still ? 20 : now / 1000); g.restore(); continue }
      const { b, s: [x, y], r } = o, mine = b === f, big = r * (b.rings ? 2 : 1.3); if (isMoon(b) && r > 1.2 && list.some(q => q.b.n === b.orbits)) { g.save(); g.globalAlpha = much; orbit(list.find(q => q.b.n === b.orbits).s, spread.at[b.n] * m, '#cbb8ff2c'); g.restore() }
      if (x < -big || y < -big || x > w + big || y > h + big) continue; seen.push({ n: b.n, x, y, r }); const rings = front => { if (b.rings) { g.save(); g.globalAlpha = mine ? 1 : much; ring(g, b, x, y, r, front); g.restore() } }; rings(false); if (mine && b.n === home) around(g, { x, y, r, flat: flat(), front: false });
      if (mine && b.n === home) ball(g, x, y, r, (lon, lat) => light(b, time, lon, lat), dusk);
      else { const c = face(b, r, time); g.save(); g.globalAlpha = mine ? 1 : much; if (c) g.drawImage(c, x - r, y - r, r * 2, r * 2); else { g.fillStyle = hue(b); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill() } g.restore() }
      halo(g, x, y, r, mine && b.n === home ? [133, 102, 242] : rgb(hue(b)), .75 * (mine && b.n === home ? 1 : .4 * much));
      rings(true); if (mine && b.n === home) around(g, { x, y, r, flat: flat(), front: true });
      if (b.n === chosen) { g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r + 6, 0, 7); g.stroke() }
    }
    // The star may pass behind the words in the corner: a soft shade keeps them readable.
    const near = soft(1 - (Math.hypot(Math.max(0, sun[0] - 330), Math.max(0, sun[1] - 190)) - spread.sun * m) / 200) * much; if (near > 0) { const s = g.createRadialGradient(0, 0, 0, 0, 0, 430); s.addColorStop(0, `rgba(18,10,30,${.86 * near})`); s.addColorStop(.6, `rgba(18,10,30,${.72 * near})`); s.addColorStop(1, 'rgba(18,10,30,0)'); g.fillStyle = s; g.fillRect(0, 0, 430, 430) }
    // Names, Daughter and her ship.
    if (away > .25) {
      const over = mouse && hit(...mouse), t = soft((away - .25) * 3); g.save(); g.textAlign = 'center'; g.font = '500 12px "Hanken Grotesk",sans-serif'; g.globalAlpha = t;
      for (const { n, x, y, r } of seen) { const b = body(n), plain = !isMoon(b) && (w > 600 || b.here || b.visited); if (n !== over && n !== chosen && !plain) continue; g.fillStyle = n === over || n === chosen || b.here ? '#fff' : '#ffffffb0'; g.shadowColor = '#120a1e'; g.shadowBlur = 4; g.fillText(name(b), x, y + r + 16) } g.restore();
      const here = !data.ship && seen.find(q => body(q.n).here); if (here && !(close && here.r > 90)) { g.save(); g.globalAlpha = t; g.strokeStyle = '#ffd23f'; g.lineWidth = 2; g.beginPath(); g.arc(here.x, here.y, here.r + 4, 0, 7); g.stroke(); girl(g, here.x, here.y - here.r - 15, .8); g.restore() }
    }
    const ship = data.ship, to = ship && body(ship.to), tools = { at, list, m, time };
    if (plan && !ship && much > .1 && body(plan.to)) { g.save(); g.globalAlpha = much; drawWay(g, plan, time, 0, { ...tools, faint: true }); g.restore() }
    if (ship?.way && to && body(ship.from) && much > .1) {
      const all = Math.max(1, ship.way.seconds), t = clamp(ship.part + (time - told) / all); g.save(); g.globalAlpha = much; const p = drawWay(g, { ...ship.way, from: ship.from, to: ship.to }, time - t * all, t, tools); girl(g, p.x, p.y, 1, p.heading); g.restore();
      tag(g, `${ship.name || 'Her ship'}, ${Math.round(t * 100)}% of the way to ${name(to)}${p.next && w > 600 ? `, past ${name(p.next.b)} next` : ''}`, p.x + 16, p.y + 4, w);
    }
  }
  let anchor = [0, 0, 0];
  const hit = (x, y, far = 18) => { let best = null, d0 = 1e9; for (const q of seen) { const d = Math.hypot(q.x - x, q.y - y) - q.r; if (d < far && d < d0) { d0 = d; best = q.n } } return best };
  function look(n) { const was = body(focus), b = body(n); if (!b || !was || n === focus) return 1; moved = { from: anchor, at: performance.now() }; focus = n; return size(b) / size(was) }
  const turn = (dx, dy) => { az -= dx * .006; lean = Math.max(-.6, Math.min(.6, lean + dy * .002)) };
  return { skin, tell, size: fit, least, draw, hit, facing, focus: look, turn, name: n => name(body(n)), body, choose: n => { chosen = n }, get ready() { return !!data && !!window.Curve }, get chosen() { return chosen }, get looking() { return focus }, forget() { data = null }, get data() { return data } };
};
