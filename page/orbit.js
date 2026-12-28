// What Daughter sees and says in orbit, beside the creatures and things: the stars, the sun and the moons in her view, and words of her own for up there.
//   Orbit.sky({ W, half, yaw, pitch, far, light, light3, bands, turned, bodies })     draws behind all that is nearer; bodies: her.orbit.sky, from the simulator
//   Orbit.see(facts, notices, now)     once a second: what passes her     Orbit.lines, Orbit.notices     added to the design's own     Orbit.ask     added to the question for her thoughts
window.Orbit = (() => {
  const lines = [
    'Everyone up here is falling. We are just very good at missing.', 'We go round and round, and it never feels like the same place.', 'The planet is turning under me like someone rolling over in their sleep.', 'Whoever flies lower overtakes me. I try not to take it personally.',
    'No up, no down. My feet have stopped having opinions.', 'If I hold still, I am still going very fast. I like that about being here.', 'The stars do not twinkle up here. They just look back.', 'Something always comes round again. That is what an orbit is for.',
    'My ship hums one note. I have started to hum the other one.', 'The sun goes behind the planet and comes back as if nothing happened.', 'I waved at someone going the other way. It is only polite.', 'You can cover a whole planet with your thumb. I would not, but you can.',
    'Out here, the road is a circle and nobody is lost.', 'It takes a long time to be alone up here. Someone always drifts by.',
  ].map(text => ({ when: 'Space', text }));
  const say = (id, seconds, ...says) => ({ id, urgent: false, again_after_seconds: seconds, says });
  const notices = [
    say('flies_past', 60, 'There goes {name}, {where}.', 'Look, {name}, {where}. And gone again.', '{name}, {where}. We nearly met.'), say('flies_beside', 240, '{name} is flying along with us.', 'We have company. {name}, {where}.', '{name} has the same orbit as me. Hello, neighbor.'),
    say('sun_up', 150, 'Here comes the sun, round the edge of the planet.', 'The sun is back. It did not take long.', 'Sunrise. That was a short night.'), say('sun_down', 150, 'The sun is going behind the planet.', 'There goes the sun. It will be round again soon.', 'Night, for a little while.'),
    say('moon_up', 200, '{name} is rising over the edge.', 'I can see {name} from here.', 'Look, {name}. It is coming up.'),
  ];
  const ask = '\nYou are in orbit now, so at least three of the four are about that: what flies past you or beside you, the sun, the moons and the stars, how it feels to go round, or the planet as it looks from above. "in_orbit" says what is really there; name nothing else. Say nothing about walking, weather or places on the ground.';

  let was = null;
  const a = n => `${/^[aeiou]/i.test(n) ? 'an' : 'a'} ${n.toLowerCase()}`;
  function see(f, notices, now) {
    const o = f.in_orbit; if (!o) { was = null; return } const w = was; was = o; if (!w) return; const near = o.passing_her.find(x => x.in_seconds <= 3); // time enough to say it
    if (near) notices.add('flies_past', { name: a(near.name), where: near.where, key: near.name }, now, () => !!was?.passing_her.some(x => x.id === near.id));
    const side = o.flying_beside_her.find(x => !w.flying_beside_her.some(y => y.id === x.id)); if (side) notices.add('flies_beside', { name: a(side.name), where: side.where }, now, () => !!was?.flying_beside_her.some(x => x.id === side.id));
    const up = o.in_the_sky.filter(n => w.behind_the_planet_now.includes(n)), gone = w.in_the_sky.filter(n => o.behind_the_planet_now.includes(n));
    if (up.includes('the sun')) notices.add('sun_up', {}, now, () => !!was?.in_the_sky.includes('the sun')); else if (gone.includes('the sun')) notices.add('sun_down', {}, now, () => !!was?.behind_the_planet_now.includes('the sun'));
    const moon = up.find(n => n !== 'the sun'); if (moon) notices.add('moon_up', { name: moon, key: moon }, now, () => !!was?.in_the_sky.includes(moon));
  }

  const rnd = i => { const v = Math.sin(i * 91.7 + 3.1) * 43758.5453; return v - Math.floor(v) };
  const stars = Array.from({ length: 700 }, (_, i) => { const z = rnd(i) * 2 - 1, a = rnd(i + 1000) * 2 * Math.PI, r = Math.sqrt(1 - z * z); return [r * Math.cos(a), r * Math.sin(a), z, .15 + .85 * rnd(i + 2000) ** 4] });
  function sky({ W, half, yaw, pitch, far, light, light3, bands, turned, bodies }) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), s = Math.sin(turned + Math.PI / 2), c = Math.cos(turned + Math.PI / 2), k = W / 2 / half;
    const dot = (i, v) => { if (far[i] < 1e8) return; if (bands) for (let j = 0; j < bands; j++) light3[i * 3 + j] = Math.max(light3[i * 3 + j], v); else light[i] = Math.max(light[i], v) };
    const at = ([x, y, z]) => { const f = (x * cy + y * sy) * cp + z * sp; return f < .08 ? null : [W / 2 + (-x * sy + y * cy) / f * k, W / 2 - (-(x * cy + y * sy) * sp + z * cp) / f * k, f] };
    for (const [x, y, z, v] of stars) { // they stand still, and she turns under them
      const p = at([y * c - x * s, z, x * c + y * s]); if (!p) continue; const X = p[0] - .5, Y = p[1] - .5, u = Math.floor(X), w = Math.floor(Y);
      for (let q = 0; q < 4; q++) { const a = u + (q & 1), b = w + (q >> 1); if (a < 0 || b < 0 || a >= W || b >= W) continue; dot(b * W + a, v * (q & 1 ? X - u : 1 - X + u) * (q >> 1 ? Y - w : 1 - Y + w) * 1.2) }
    }
    const sun = bodies.find(b => b.n === null);
    for (const b of [...bodies].sort((p, q) => (q.n === null) - (p.n === null))) {
      const p = at(b.to); if (!p) continue; const own = b.n === null; if (!own && b.wide < .03 && sun && b.to[0] * sun.to[0] + b.to[1] * sun.to[1] + b.to[2] * sun.to[2] > .985) continue; // lost in the glare
      const r = Math.max(.9, Math.tan(b.wide) * k / p[2]), out = own ? r * 3.2 : r + 1; if (p[0] < -out || p[1] < -out || p[0] > W + out || p[1] > W + out) continue;
      // The side of a moon that is turned to the sun is bright.
      const q = sun && [sun.to[0] - b.to[0], sun.to[1] - b.to[1], sun.to[2] - b.to[2]], lx = q ? -q[0] * sy + q[1] * cy : 0, ly = q ? (q[0] * cy + q[1] * sy) * sp - q[2] * cp : -1, l = Math.hypot(lx, ly) || 1;
      for (let y = Math.max(0, Math.floor(p[1] - out)); y <= Math.min(W - 1, p[1] + out); y++) for (let x = Math.max(0, Math.floor(p[0] - out)); x <= Math.min(W - 1, p[0] + out); x++) {
        const i = y * W + x, dx = (x + .5 - p[0]) / r, dy = (y + .5 - p[1]) / r, d = Math.hypot(dx, dy), edge = Math.max(0, Math.min(1, (1 - d) * r + .5));
        if (own) { dot(i, d < 1 ? 1 : .75 * Math.exp(-(d - 1) * 1.9)); continue }
        if (!edge || far[i] < 1e8) continue; const v = r < 2.5 ? .85 : .1 + .75 * Math.max(0, .35 + .75 * (dx * lx + dy * ly) / l) * (.82 + .18 * Math.sin(dx * 5 + b.n) * Math.sin(dy * 6 + dx * 3)); // a star behind it is covered
        if (bands) for (let j = 0; j < bands; j++) light3[i * 3 + j] = light3[i * 3 + j] * (1 - edge) + v * edge; else light[i] = light[i] * (1 - edge) + v * edge; if (edge > .5) far[i] = 9e7;
      }
    }
  }
  return { sky, see, lines, notices, ask };
})();
