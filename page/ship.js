// Her starship, seen from the side and flying the way it points. Each upgrade looks different.
//   Ship.draw(ctx, x, y, size, name, { heading, time, still })    (x, y) is its middle and it is about 30 long at size 1. heading: 0 right, a quarter turn down.
//                                                                 time in seconds makes the fire flicker; still holds it. A ship it has no picture of looks like the first.
const Ship = (() => {
  const TAU = Math.PI * 2, INK = '#1b0d0a', RED = '#e3262e', GOLD = '#ffd23f';
  const star = (x, y, r, n = 5, q = .45, a = 0) => { let d = ''; for (let i = 0; i < n * 2; i++) { const t = a + i * Math.PI / n, k = i % 2 ? r * q : r; d += `${i ? 'L' : 'M'}${(x + Math.cos(t) * k).toFixed(2)} ${(y + Math.sin(t) * k).toFixed(2)}` } return d + 'Z' };
  const HULL = 'M15 0C11 -5.6 3 -7.4 -9 -5.4C-10.4 -2 -10.4 2 -9 5.4C3 7.4 11 5.6 15 0Z', BELLY = 'M15 0C11 5.6 3 7.4 -9 5.4C-9.8 3.6 -10 2.4 -10 1.6C0 3.6 9 3 15 0Z', NOSE = 'M15 0C13.2 -2.6 11 -4.2 8.2 -5.3C9.4 -2 9.4 2 8.2 5.3C11 4.2 13.2 2.6 15 0Z';
  const fire = (y, long, wide) => f => `M-9 ${y - wide}Q${-9 - long * f * .6} ${y - wide * .9} ${-9 - long * f} ${y}Q${-9 - long * f * .6} ${y + wide * .9} -9 ${y + wide}Z`;
  // Back to front: under the hull, the hull, over it. A shape is [path, color], or with a line's width [path, color, width]; fires get their length from the flicker.
  const KINDS = {
    'Star ship': { hull: '#fff3d6', belly: '#e8cf9c', fires: [[fire(0, 6, 2.6), GOLD]], under: [[star(-10, 0, 7.5, 5, .45, Math.PI), GOLD]] },
    'Sun sailer': { hull: '#fff3d6', belly: '#e8cf9c', fires: [[fire(0, 7, 2.6), GOLD]], under: [['M-3 -5V-19', '#8a5a34', 1.6], ['M-2 -19C9 -18 12 -11 9 -6.5C5 -8 1 -8 -2 -7Z', GOLD], ['M-9 4L-14 8', '#8a5a34', 2]], over: [['M0 -17C5 -15.500 7 -12 6.500 -8.500', '#f59f2f', 1.2]] },
    'Iron comet': { hull: '#d5dde6', belly: '#9fadbd', fires: [[fire(-3.2, 8, 1.4), '#ff8a3c'], [fire(0, 11, 1.6), GOLD], [fire(3.2, 8, 1.4), '#ff8a3c']], under: [['M-1 -5C-6 -12 -10 -14 -15 -14C-13 -10 -11 -7 -9 -4Z', '#c8703c'], ['M-1 5C-6 12 -10 14 -15 14C-13 10 -11 7 -9 4Z', '#a4552a']], over: [['M-4.500 -5.600Q-3.300 0 -4.500 5.600', '#7f8ea0', 1]] },
    Moonrunner: { hull: '#efeaf7', belly: '#b9b0cf', fires: [[fire(0, 17, 4.6), '#ff5a2e'], [fire(0, 10, 2.6), GOLD]], under: [['M4 -5L-15 -16L-11 -4Z', '#8d83ab'], ['M4 5L-15 16L-11 4Z', '#6f6590']], over: [['M-6 -2.200m-1.500 0a1.500 1.500 0 1 0 3 0a1.500 1.500 0 1 0 -3 0', '#cfc7e0'], ['M-3.500 3m-1.100 0a1.100 1.100 0 1 0 2.200 0a1.100 1.100 0 1 0 -2.200 0', '#a097bb']] },
    'Dream clipper': { hull: '#f3e6ff', belly: '#c9a2ff', fires: [[fire(0, 13, 2.4), '#9ff0ff']], under: [['M4 -6C1 -18 -9 -20 -17 -17C-13 -13 -11 -9 -9 -4Z', '#b987ff'], ['M4 6C1 18 -9 20 -17 17C-13 13 -11 9 -9 4Z', '#8f5fe0']], over: [['M1 -8C-2 -14 -7 -16 -12 -15.500M1 8C-2 14 -7 16 -12 15.500', '#f3e6ff', 1.1]], trail: true },
  };
  function draw(g, x, y, size, name, { heading = -.9, time = 0, still = false } = {}) {
    const k = KINDS[name] || KINDS['Star ship'], left = Math.cos(heading) < 0, wave = i => still ? 1 : 1 + .16 * Math.sin(time * 23 + i * 2) + .1 * Math.sin(time * 37 + i), solid = [...(k.under || []), [HULL, k.hull], [BELLY, k.belly], [NOSE, RED]];
    g.save(); g.translate(x, y); g.scale(size, size); g.rotate(heading); if (left) g.scale(1, -1); g.lineCap = g.lineJoin = 'round'; // it never flies upside down
    const all = solid.map(([d, color, w]) => [new Path2D(d), color, w]);
    if (k.trail) for (let i = 0; i < 3; i++) { const u = still ? i / 3 + .2 : (time * .7 + i / 3) % 1; g.globalAlpha = 1 - u; g.fillStyle = '#fff'; g.fill(new Path2D(star(-20 - u * 16, Math.sin(i * 2.4) * 5, 2.6 * (1 - u * .5), 4, .3))) } g.globalAlpha = 1;
    k.fires.forEach(([d, color], i) => { g.fillStyle = color; g.fill(new Path2D(d(wave(i)))) });
    for (const [width, color] of [[3.4, '#ffffff66'], [1.9, INK]]) for (const [p, , w] of all) { g.strokeStyle = color; g.lineWidth = (w || 0) + width; g.stroke(p) } // a pale rim keeps it clear of the dark
    for (const [p, color, w] of [...all, ...(k.over || []).map(([d, color, w]) => [new Path2D(d), color, w])]) if (w) { g.strokeStyle = color; g.lineWidth = w; g.stroke(p) } else { g.fillStyle = color; g.fill(p) }
    // Daughter at the window, upright whichever way it points.
    g.translate(3, -.4); if (left) g.scale(1, -1); g.rotate(-heading); const dot = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill() };
    dot(0, 0, 4.6, INK); dot(0, 0, 3.8, '#8fd3ff'); g.save(); g.beginPath(); g.arc(0, 0, 3.8, 0, TAU); g.clip(); dot(0, .5, 3.1, '#3a1c12'); g.fillStyle = '#3a1c12'; g.fillRect(-3.1, .5, 6.2, 4); dot(0, 1, 2.2, '#f0b48c'); g.fillStyle = '#3a1c12'; g.beginPath(); g.ellipse(0, -.8, 2.4, 1.1, 0, 0, TAU); g.fill(); dot(-.85, 1.1, .42, INK); dot(.85, 1.1, .42, INK); g.restore();
    g.strokeStyle = '#ffffffd0'; g.lineWidth = .7; g.beginPath(); g.arc(0, 0, 3, TAU * .56, TAU * .7); g.stroke(); g.restore();
  }
  return { draw, names: Object.keys(KINDS) };
})();
