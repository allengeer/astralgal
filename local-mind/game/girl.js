// Daughter, drawn solid from joints and seen from any side, so that she turns when she turns.
//   const her = Girl({ still })             still() is true where motion is to be kept low
//   her.tick(now, yaw, p, realm)            once a frame: now in ms, the way she faces, where she is, and which map p is on
//   her.draw(ctx, x, y, size, suit, water)  water: 'float' with her head out, 'swim' or 'sink' under water, or nothing. She stands in a field 26 high, with (x, y) 14 below its top. suit: in her space suit
//   Girl.paint(ctx, facing, walk, suit)     one pose at 0, 0. facing is an angle on the map: 0 right, a quarter turn towards the viewer
//                                           walk is { phase, amount, along, across }: the step, 0 to 1, and the way she goes, seen from her
const Girl = (() => {
  const TAU = Math.PI * 2, { sin, cos, hypot, min, max, abs, atan2 } = Math, FEET = 12, TILT = .2; // TILT: how far the viewer looks down on her
  const C = { skin: '#f0b48c', shade: '#dd9b72', dress: '#e3262e', fold: '#b8161f', hair: '#3a1c12', shine: '#5e3222', ink: '#1b0d0a', lips: '#a8432f', cheek: '#e98f73', suit: '#f7f4ff', dim: '#cdc4e2', pack: '#a99fc9', glass: '#bfe3ff' };
  const HEAD = 19.6, R = 6.1; // the middle of her head above her feet, and its radius

  const turnTo = (a, b) => atan2(sin(b - a), cos(b - a)); // the short way round

  function paint(g, facing, { phase = 0, amount = 0, along = 1, across = 0, breath = 0 } = {}, suit = false) {
    const c = cos(facing), s = sin(facing), step = sin(TAU * phase) * amount, bob = abs(cos(TAU * phase)) * .7 * amount + breath * .15;
    // A point ahead of her, to her right and up, as [x, y, how near the viewer].
    const at = (f, r, u) => { const near = f * s + r * c; return [f * c - r * s, FEET - u + near * TILT, near] };
    const parts = []; // each is a path and a color; all are outlined first, so no lines cross her
    const shape = (color, trace, ink = true) => parts.push({ color, trace, ink });
    const limb = (color, w, ...p) => parts.push({ color, w, ink: true, trace: () => { g.moveTo(p[0][0], p[0][1]); if (p.length > 2) g.quadraticCurveTo(p[1][0], p[1][1], p[2][0], p[2][1]); else g.lineTo(p[1][0], p[1][1]) } });
    // A solid of oval rings [up, half its depth, half its width, how far ahead], seen as the outline of all of them.
    const solid = (color, rings) => {
      const L = [], Q = []; for (const [u, a, b, f = 0] of rings) { const [x, y] = at(f, 0, u), w = hypot(a * c, b * s); L.push([x - w, y]); Q.unshift([x + w, y]) }
      const low = rings[0], [x, y] = at(low[3] || 0, 0, low[0]), w = hypot(low[1] * c, low[2] * s), h = hypot(low[1] * s, low[2] * c) * TILT, all = [...L, ...Q];
      shape(color, () => { g.moveTo(...all[0]); for (const p of all.slice(1)) g.lineTo(...p); g.closePath(); g.moveTo(x + w, y); g.ellipse(x, y, w, h, 0, 0, TAU) });
    };
    // A patch on her head, from points [degrees to her right, degrees up], rounded between them. It ends at the rim where it goes round to the far side.
    const patch = (color, points) => {
      const n = points.length, ring = []; for (let i = 0; i < n; i++) { const a = points[i], b = points[(i + 1) % n], z = points[(i + n - 1) % n]; for (let k = 0; k < 6; k++) { const t = k / 6, u = (1 - t) ** 2 / 2, w = t * t / 2, v = 1 - u - w; ring.push([0, 1].map(q => z[q] * u + a[q] * v + b[q] * w)) } }
      const p = ring.map(([lon, lat]) => { const o = lon * TAU / 360, a = lat * TAU / 360, f = cos(a) * cos(o), q = cos(a) * sin(o); return [f * c - q * s, -sin(a), f * s + q * c] }), first = p.findIndex((q, i) => q[2] >= 0 && p[(i + p.length - 1) % p.length][2] < 0);
      if (first < 0 && p[0][2] < 0) return; const seen = []; for (let i = 0; i < p.length; i++) { const q = p[(max(0, first) + i) % p.length]; if (q[2] < 0) break; seen.push(q) }
      const [hx, hy] = at(0, 0, HEAD + bob), rim = q => atan2(q[1], q[0]), a = rim(seen.at(-1)), b = rim(seen[0]);
      shape(color, () => { seen.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](q[0] * R + hx, q[1] * R + hy)); if (first >= 0) g.arc(hx, hy, R, a, b, turnTo(a, b) < 0); g.closePath() }, false);
    };
    const oval = (color, lon, lat, w, h) => { const o = lon * TAU / 360; patch(color, [0, 1, 2, 3, 4, 5, 6, 7].map(i => [lon + cos(i * TAU / 8) * w, lat + sin(i * TAU / 8) * h])) };

    const legs = [-1, 1].map(k => { const t = step * k, lift = max(0, cos(TAU * phase) * k) * 1.7 * amount, f = t * 3.6 * along, r = k * 1.9 + t * 2.6 * across; return { near: at(0, k, 0)[2], hip: at(0, k * 1.7, 6 + bob), knee: at(f * .5 + .5 * amount, k * 1.8 + (r - k * 1.8) * .5, 3.4 + lift * .6), foot: at(f, r, .9 + lift), toe: at(f + 1.5, r, .7 + lift) } }).sort((a, b) => a.near - b.near);
    const arms = [-1, 1].map(k => { const t = -step * k; return { near: at(0, k * 3, 0)[2], a: at(0, k * 2.6, 13.4 + bob), b: at(t * 1.6 * along, k * 4.6, 10.6 + bob), c: at(t * 3.4 * along + .5, k * 5.4 + t * across, 7.8 + bob + abs(t) * .8) } }).sort((a, b) => a.near - b.near);
    const arm = a => suit ? (limb(a.near < 0 ? C.dim : C.suit, 2.9, a.a, a.b, a.c), limb(C.dress, 3, a.c, [a.c[0], a.c[1] + .3])) : limb(a.near < 0 ? C.shade : C.skin, 1.9, a.a, a.b, a.c);
    const sway = -step * .5, hair = () => solid(C.hair, [[9.6 + bob, 1.5, 4.7, -3.1 - .5 * amount * along], [11.5 + bob, 2, 5.6, -2.9], [15 + bob, 2.9, 6, -2.2], [HEAD + bob, 3.6, 6, -1.6]]);

    // The space suit: a pack on her back, thick legs and boots, a belt and a collar. Her hair is tucked in under the glass.
    const pack = () => { solid(C.pack, [[7.4 + bob, 1.3, 3.1, -3.3], [8.4 + bob, 1.6, 3.5, -3.4], [13.4 + bob, 1.6, 3.5, -3.2], [14.6 + bob, 1.2, 3, -3]]); if (s < -.2) limb(C.dress, .9, at(-5, -1.6, 11.6 + bob), at(-5, 1.6, 11.6 + bob)) };
    const suited = () => {
      if (s >= 0) pack();
      for (const l of legs) { limb(l === legs[0] ? C.dim : C.suit, 3.5, l.hip, l.knee, l.foot); limb(l === legs[0] ? C.fold : C.dress, 3, l.foot, l.toe) }
      if (arms[0].near < -.4) arm(arms[0]);
      solid(C.suit, [[5.2 + bob, 2.6, 3.5], [7 + bob, 2.9, 3.9], [11 + bob, 2.7, 3.7], [14.4 + bob, 2, 3]]);
      solid(C.dress, [[6.6 + bob, 2.95, 3.95], [7.8 + bob, 2.95, 3.95]]);
      if (s > .15) { limb(C.dress, 1.2, at(2.9, 1.1, 11.4 + bob), at(2.9, 1.1, 11.3 + bob)); limb('#ffd23f', 1.2, at(2.9, -1.1, 11.4 + bob), at(2.9, -1.1, 11.3 + bob)) }
      if (arms[0].near >= -.4) arm(arms[0]);
      arm(arms[1]); if (s < 0) pack();
    };
    const dressed = () => {
      if (s >= 0) hair();
      for (const l of legs) { limb(l === legs[0] ? C.shade : C.skin, 1.9, l.hip, l.knee, l.foot); limb(C.ink, 2.1, l.foot, l.toe) }
      if (arms[0].near < -.4) arm(arms[0]);
      solid(C.dress, [[4 + bob * .6, 4.9, 6, sway * .3], [6 + bob, 4.4, 5.3], [10 + bob, 2.6, 3.5], [14.2 + bob, 1.8, 2.7]]);
      { const [x, y] = at(0, 0, 4 + bob * .6), w = hypot(4.9 * c, 6 * s), v = hypot(1.8 * c, 2.7 * s), [, top] = at(0, 0, 14 + bob); shape(C.fold, () => { g.moveTo(x + v * .35, top); g.lineTo(x + v, top); g.lineTo(x + w, y); g.quadraticCurveTo(x + w * .8, y + 1, x + w * .42, y + 1); g.closePath() }, false) }
      if (arms[0].near >= -.4) arm(arms[0]);
      arm(arms[1]);
      limb(C.shade, 2.4, at(0, 0, 13.6 + bob), at(0, 0, 15.6 + bob));
      if (s < 0) hair();
    };
    const ball = R + 2.3; // the glass round her head
    if (suit) { suited(); const [x, y] = at(0, 0, HEAD + .4 + bob); shape(C.glass, () => { g.moveTo(x + ball, y); g.arc(x, y, ball, 0, TAU) }) } else dressed();
    if (s > -.3) limb(C.skin, 1.3, at(R - 1, 0, HEAD - 1.5 + bob), at(R - .1, 0, HEAD - 1.7 + bob)); // her nose, beyond the rim only from the side
    { const [x, y] = at(0, 0, HEAD + bob); shape(C.hair, () => { g.moveTo(x + R, y); g.arc(x, y, R, 0, TAU) }) }
    if (s < .75) patch(C.shine, [[150, 48], [180, 56], [210, 48], [212, 40], [180, 47], [148, 40]]); // light on the back of her hair
    patch(C.skin, [[-58, 18], [-40, 30], [-14, 22], [10, 36], [36, 28], [58, 16], [64, -14], [46, -50], [18, -66], [-18, -66], [-46, -50], [-64, -14]]);
    for (const k of [-1, 1]) { oval(C.cheek, k * 44, -27, 12, 8); oval(C.ink, k * 27, -4, 10, 14); oval('#fff', k * 27 + 3, 1, 4, 5) }
    oval(C.lips, 0, -35, 13, 5);
    if (suit) {
      const [x, y] = at(0, 0, HEAD + .4 + bob);
      solid(C.dress, [[12.6 + bob, 3.2, 3.7], [13.6 + bob, 3.2, 3.7]]);
      parts.push({ color: '#fffffff0', w: 1.1, trace: () => g.arc(x, y, ball - 1.6, TAU * .56, TAU * .68) });
    }

    g.save(); g.lineCap = g.lineJoin = 'round';
    for (const q of parts) if (q.ink) { g.beginPath(); q.trace(); g.strokeStyle = C.ink; g.lineWidth = (q.w || 0) + 1.7; g.stroke() }
    for (const q of parts) { g.beginPath(); q.trace(); if (q.w) { g.strokeStyle = q.color; g.lineWidth = q.w; g.stroke() } else { g.fillStyle = q.color; g.fill() } }
    g.restore();
  }

  function make({ still = () => false } = {}) {
    let facing = null, was = null, wasAt = 0, moved = -1e9; const walk = { phase: 0, amount: 0, along: 1, across: 0, breath: 0 };
    return {
      get facing() { return facing }, walk,
      tick(now, yaw, p, realm) {
        const dt = min(.1, max(0, (now - wasAt) / 1000)); wasAt = now;
        facing = facing === null || still() ? yaw : facing + turnTo(facing, yaw) * (1 - Math.exp(-dt * 14));
        const x = was && was.realm === realm ? p[0] - was.p[0] : 0, y = was && was.realm === realm ? p[1] - was.p[1] : 0, far = hypot(x, y);
        if (far > 1e-4 && far < 4) { // she steps the way she goes, which may be sideways or backwards
          moved = now; const k = min(1, dt * 10), a = atan2(y, x) - facing; walk.along += (cos(a) - walk.along) * k; walk.across += (sin(a) - walk.across) * k;
        }
        was = { p: [p[0], p[1]], realm };
        const on = !still() && now - moved < 200; walk.amount += ((on ? 1 : 0) - walk.amount) * min(1, dt * 9); if (!on && walk.amount < .02) walk.amount = 0;
        walk.phase = (walk.phase + dt * 1.5) % 1; walk.breath = still() ? 0 : sin(now / 1000 * 2.4);
      },
      draw(g, x, y, size, suit, water) {
        const f = facing ?? TAU / 4, t = wasAt / 1000, slow = still() ? 0 : 1; g.save(); g.translate(x, y); g.scale(size, size);
        if (water === 'float') {
          const top = 1.5; g.translate(0, sin(t * 1.9) * .6 * slow);
          const half = (a, y0, h) => { g.save(); g.globalAlpha *= a; g.beginPath(); g.rect(-20, y0, 40, h); g.clip(); paint(g, f, { ...walk, amount: max(.35 * slow, walk.amount) }, suit); g.restore() };
          half(.28, top, 20); half(1, -30, 30 + top);
          g.lineWidth = .9; for (const k of [0, 1]) { const u = slow ? (t * .45 + k / 2) % 1 : .3 + k * .4; g.strokeStyle = `rgba(255,255,255,${.95 * (1 - u)})`; g.beginPath(); g.ellipse(0, top, 5.5 + 7 * u, 1.7 + 2 * u, 0, 0, TAU); g.stroke() }
        } else if (water) {
          // Swimming she leans the way she goes; without it she only walks on the floor.
          if (water === 'swim') { g.rotate(cos(f) * 1.05 * walk.amount); g.translate(0, sin(t * 1.9) * .5 * slow) }
          paint(g, f, water === 'swim' ? { ...walk, amount: max(.3 * slow, walk.amount) } : walk, suit);
          g.lineWidth = .7; g.strokeStyle = '#ffffffd0'; for (const k of [0, 1, 2]) { const u = slow ? (t * .5 + k / 3) % 1 : k / 3; g.globalAlpha = 1 - u; g.beginPath(); g.arc(4 + sin(u * 7 + k) * 1.4, -14 - 9 * u, .8 + .5 * k, 0, TAU); g.stroke() }
        } else paint(g, f, walk, suit);
        g.restore();
      },
    };
  }
  return Object.assign(make, { paint });
})();
