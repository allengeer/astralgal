// What the ground of each planet and moon looks like and what its layers are called, from the star systems in WORLD.space.
//   Ground.of(star, body)            the body as the design has it: kind (rocky, gas, moon), style, colors, orbits ...
//   Ground.gas / Ground.dry          no ground at all / ground without air
//   Ground.colors(star, body)        twelve colors for the map, one for each kind of cell
//   Ground.hues(star, body)          the letters of the core's op 'face' as colors, for the globe
//   Ground.name(star, body, z, d)    a kind of cell in words
window.Ground = (() => {
  const systems = WORLD.space.systems.systems, styles = Object.fromEntries(WORLD.space.landscapes.styles.map(s => [s.name, s])), known = new Map();
  const of = (star, body) => systems[star]?.bodies[body] || systems[0].bodies[0], styleOf = (s, b) => styles[of(s, b).style], gas = (s, b) => of(s, b).kind === 'gas', dry = (s, b) => of(s, b).kind === 'moon';
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t)), WHITE = [255, 253, 250], DARK = [58, 48, 84];
  // Space, thin air, air, treetops, land, shore, sea, deep dark, rock, portal, placed block, ice
  const USUAL = [[226, 222, 238], [235, 241, 245], [216, 231, 238], [178, 203, 166], [229, 201, 168], [246, 234, 209], [156, 199, 208], [116, 164, 184], [196, 181, 173], [196, 160, 240], [214, 205, 190], [226, 240, 248]];
  const OWN = {
    'Amber dunes': { 2: [240, 234, 218], 3: [206, 198, 142], 4: [240, 214, 160], 5: [251, 238, 204], 6: [150, 206, 203], 7: [102, 164, 168], 8: [214, 170, 128] },
    'Drowned forest': { 2: [212, 226, 218], 3: [132, 172, 132], 4: [182, 192, 150], 5: [208, 208, 170], 6: [140, 180, 178], 7: [96, 137, 141], 8: [164, 148, 124] },
    'White taiga': { 2: [224, 234, 242], 3: [142, 174, 156], 4: [243, 246, 248], 5: [227, 232, 232], 6: [158, 190, 212], 7: [110, 148, 180], 8: [184, 195, 205] },
  };
  function colors(star, body) {
    const key = star + ':' + body; if (known.has(key)) return known.get(key); const s = styleOf(star, body), out = USUAL.map((c, i) => OWN[s?.name]?.[i] || c);
    if (s && !s.air) {
      const [a, b, c] = s.colors.map(rgb); out[1] = mix(mix(a, DARK, .72), WHITE, .12); out[4] = mix(a, WHITE, .5); out[8] = mix(b, WHITE, .22); out[2] = out[3] = out[5] = out[6] = mix(c || a, WHITE, .5);
      out[7] = s.frozen_ocean ? [96, 140, 178] : mix(b, DARK, .62); out[11] = mix(rgb(s.pool?.color || '#dcecf5'), WHITE, .25);
    }
    known.set(key, out); return out;
  }
  // From high above: w water, s shore, l land, p portal, b built, i ice, o a hole; 1 to 9 is the height of bare rock.
  const HUES = { w: [38, 116, 150], s: [243, 205, 136], l: [104, 154, 90], p: [201, 162, 255], b: [255, 159, 67], i: [220, 236, 245], o: [40, 32, 58] }, OVER = {
    'Amber dunes': { w: [74, 160, 160], s: [243, 226, 179], l: [224, 181, 101], low: [158, 104, 56], high: [240, 200, 140] }, 'Drowned forest': { w: [66, 112, 112], s: [150, 146, 104], l: [70, 116, 78], low: [84, 74, 56], high: [150, 170, 120] }, 'White taiga': { w: [96, 142, 180], s: [205, 212, 214], l: [226, 234, 240], low: [120, 134, 146], high: [250, 252, 255] } };
  const tops = new Map();
  function hues(star, body) {
    const key = star + ':' + body; if (tops.has(key)) return tops.get(key); const s = styleOf(star, body), o = OVER[s?.name], c = s && !s.air ? s.colors.map(rgb) : null, all = { ...HUES, ...o };
    if (c) { all.l = c[0]; all.i = rgb(s.pool?.color || '#dcecf5'); all.o = mix(c[1], [10, 6, 20], .6) }
    const low = c ? mix(c[1], c[0], .25) : o?.low || [117, 107, 125], high = c ? c[2] || c[0] : o?.high || [221, 211, 229]; for (let i = 1; i < 10; i++) all[i] = mix(low, high, (i - 1) / 8);
    tops.set(key, all); return all;
  }
  const NAMES = ['Space', 'thin air', 'air', 'treetops', 'land', 'shore', 'sea', 'deep dark', 'rock', 'a portal in the rock', 'a placed block', 'ice'];
  const layer = (star, body, d) => { const l = styleOf(star, body)?.layers; return !l ? null : d <= l.Surface[1] ? 'surface' : d < l.Deep[0] ? 'subsurface' : 'deep' };
  const name = (star, body, z, d) => z === 4 && d > 18 && !dry(star, body) ? 'cave' : z === 11 ? styleOf(star, body)?.pool?.of || 'ice' : !dry(star, body) || z > 7 ? NAMES[z] : z === 1 ? 'open sky' : z === 7 && styleOf(star, body).frozen_ocean ? 'dark water under the ice' : layer(star, body, d);
  return { of, styleOf, gas, dry, colors, hues, layer, name };
})();
