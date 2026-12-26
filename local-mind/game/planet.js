// Planets: where a cell is on the globe, the sun, the weather, the fog of the unknown, and new sections.
//
//   Planet.place({ col, row }, x, y)          // { azimuth, altitude } in degrees, for the page and the model, never spoken
//   Planet.cross({ col, row }, x, y)          // the section and cell she stands in after stepping over an edge
//   Planet.spin(seed, star, body)             // how that planet turns
//   Planet.sun(spin, time, place)             // { up, hour, part }: height of the sun in degrees, the local hour, the part of the day
//   Planet.daylight(spin, time, place)        // 0.05 (night) to 1, for eyes
//   Planet.growth(spin, time, place)          // what light-eaters get, averaging 1 over a day
//   Planet.weather(section, n, warmth)        // the nth spell of weather of a section: { kind, seconds }
//   Planet.check(recipe, here)                // [] or a list of sentences on what is wrong with a section Claude wrote
//   Planet.byRule(seed, id, here)             // a section without Claude
//   Planet.land(recipe, seed, edges)          // 64 x 64 true = sea; joins the coasts of the sections already known
//   Planet.uncover(fog, sheet, x, y, reach)   // lifts the fog; true if anything was new
(function (root) {
  "use strict";
  const N = 64, WIDE = 60, COLS = 6, ROWS = 3, RAD = Math.PI / 180;
  const mod = (a, b) => ((a % b) + b) % b, clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const random = (seed) => { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const mix = (...n) => n.reduce((h, v) => Math.imul(h ^ (v | 0), 0x9e3779b1) ^ (h >>> 13), 0x51ed270b) >>> 0;

  // ---- The globe: 6 columns around, 3 rows from pole to pole. Row 0 is the north. Home is column 0, row 1.
  const HOME = { col: 0, row: 1 };
  const place = (s, x, y) => ({ azimuth: s.col * WIDE + x * WIDE / N, altitude: 90 - s.row * WIDE - y * WIDE / N });
  function cross(s, x, y) {
    let { col, row } = s, turned = false;
    if (x < 0) { col--; x += N; } else if (x >= N) { col++; x -= N; }
    if (y < 0) { if (row === 0) { col += 3; y = -y; turned = true; } else { row--; y += N; } }
    else if (y >= N) { if (row === ROWS - 1) { col += 3; y = 2 * N - y; turned = true; } else { row++; y -= N; } }
    return { section: { col: mod(col, COLS), row }, x: clamp(x, 0, N - 1e-6), y: clamp(y, 0, N - 1e-6), turned }; // turned: over a pole, so the way she faces turns by 180 degrees
  }
  const id = (s) => s.row * COLS + s.col;
  // The neighbour over each edge, and the edge of it that touches ours.
  const beside = (s) => ({ west: [{ col: mod(s.col - 1, COLS), row: s.row }, "east"], east: [{ col: (s.col + 1) % COLS, row: s.row }, "west"],
    north: s.row ? [{ col: s.col, row: s.row - 1 }, "south"] : [{ col: (s.col + 3) % COLS, row: 0 }, "north"], south: s.row < ROWS - 1 ? [{ col: s.col, row: s.row + 1 }, "north"] : [{ col: (s.col + 3) % COLS, row: ROWS - 1 }, "south"] });

  // ---- How a planet turns
  function spin(seed, star, body) {
    if (star === 0 && body === 0) return { day_seconds: 1200, tilt_degrees: 23, direction: 1, year_days: 24, start_hour: 9 };
    const r = random(mix(seed, star, body, 7));
    return { day_seconds: 600 + 60 * Math.floor(r() * 51), tilt_degrees: Math.floor(r() * 46), direction: r() < 0.125 ? -1 : 1, year_days: 12 + Math.floor(r() * 37), start_hour: Math.floor(r() * 24) };
  }
  function sun(p, time, at) {
    const days = time / p.day_seconds, lean = p.tilt_degrees * Math.sin(2 * Math.PI * days / p.year_days);
    // A planet that turns the other way has its sunrise in the west; its clock still runs from morning to evening.
    const hour = mod(p.start_hour + days * 24 + p.direction * at.azimuth / 15, 24), a = (hour - 12) * 15 * RAD, f = at.altitude * RAD, d = lean * RAD;
    const up = Math.asin(clamp(Math.sin(f) * Math.sin(d) + Math.cos(f) * Math.cos(d) * Math.cos(a), -1, 1)) / RAD;
    return { up, hour, part: up >= 10 ? "day" : up <= -6 ? "night" : hour < 12 ? "dawn" : "dusk" };
  }
  const bright = (up) => clamp((Math.sin(up * RAD) + 0.1) / 0.6, 0, 1);
  const daylight = (p, time, at) => 0.05 + 0.95 * bright(sun(p, time, at).up);
  // A day brings a light-eater the same energy everywhere, so the tested balance holds; only the hour changes.
  function growth(p, time, at) {
    const start = Math.floor(time / p.day_seconds) * p.day_seconds; let sum = 0;
    for (let i = 0; i < 48; i++) sum += bright(sun(p, start + (i + 0.5) * p.day_seconds / 48, at).up);
    return sum / 48 < 0.02 ? 1 : bright(sun(p, time, at).up) / (sum / 48);
  }

  // ---- Weather. 'often' is by warmth: cold, mild, warm.
  const WEATHER = {
    clear: { often: [5, 6, 7], seconds: [180, 600], does: {} },
    cloudy: { often: [5, 5, 3], seconds: [180, 480], does: { light: 0.7 } },
    wind: { often: [3, 3, 2], seconds: [120, 360], does: { fliers_speed: 0.8, carries_drifters: 2, scent_reach: 0.7 } },
    rain: { often: [1, 4, 4], seconds: [120, 420], does: { light: 0.6, vision: 0.8, sound_db: -5, plants_regrow: 2 } },
    storm: { often: [0, 1, 2], seconds: [60, 180], does: { light: 0.4, vision: 0.6, sound_db: -10, fliers_speed: 0.6, plants_regrow: 2, message_reach: 0.7, lightning_every_seconds: 20 } },
    fog: { often: [2, 2, 1], seconds: [120, 360], does: { light: 0.8, vision: 0.5, message_reach: 0.9 } },
    snow: { often: [5, 1, 0], seconds: [180, 480], does: { light: 0.8, vision: 0.7, sound_db: -8, walkers_speed: 0.8, plants_regrow: 0.5 } },
    hail: { often: [1, 1, 0], seconds: [30, 90], does: { vision: 0.7, fliers_speed: 0.7, rest_cost: 1.25 } },
    "heat wave": { often: [0, 1, 3], seconds: [180, 420], does: { rest_cost: 1.25, walkers_speed: 0.9 } },
    aurora: { often: [3, 0, 0], seconds: [120, 300], only: "night", does: { light_at_least: 0.35, channels: 1 } },
  };
  // warmth 0 to 1; below 1/3 is cold, above 2/3 is warm
  const warmth = (row, recipe) => clamp((row === 1 ? 0.7 : 0.3) + (recipe ? recipe.warmth : 0) * 0.25, 0, 1);
  function weather(section_seed, n, warm, part = "day") {
    const r = random(mix(section_seed, n, 31)), k = Math.min(2, Math.floor(warm * 3)); r();
    const last = n > 0 ? pick(section_seed, n - 1, k) : null;
    let kind = pick(section_seed, n, k); if (kind === last && kind !== "clear") kind = "clear";
    if (WEATHER[kind].only && WEATHER[kind].only !== part) kind = "clear";
    const [a, b] = WEATHER[kind].seconds;
    return { kind, seconds: Math.round(a + (b - a) * r()) };
  }
  function pick(seed, n, k) {
    const r = random(mix(seed, n, 57)); r(); const all = Object.entries(WEATHER); let t = r() * all.reduce((s, [, w]) => s + w.often[k], 0);
    for (const [name, w] of all) if ((t -= w.often[k]) < 0) return name; return "clear";
  }

  // ---- A section: Claude picks from these, and nothing else.
  const SHAPES = { continent: [3, 0.2], coast: [2, 0.35], islands: [9, 0.35], lakes: [7, 0.3], ring: [5, 0.25], channels: [6, 0.6] };
  const LANDMARKS = {
    "stone circle": "sounds made inside it come back twice as loud", "giant tree": "light-eaters within 6 cells grow twice as fast", "hot spring": "rest costs nothing within 3 cells", "old wreck": "one item of level 2 lies in it", "great arch": "messages sent through it go twice as far",
    crater: "one Fallen star lies in it", "whale bones": "Bone can be collected here", "sleeping giant": "one of the hills breathes; it does nothing else", "broken tower": "one book lies in it", "field of flowers": "Nectar grows on the ground here", "black pool": "it shows the sky of another body", none: "" };
  const FOODS = ["Plankton", "Grass and leaves", "Nectar", "Litter"], HOME_LIFE = ["Wolf", "Bat", "Crow", "Humpback whale", "Caribou", "Honeybee", "Oak", "Giant kelp", "Coral", "Dandelion seed", "Fungal network"];
  const NUMBERS = { sea: [0.2, 0.8], hills: [1, 3], warmth: [-1, 1], wetness: [-1, 1] };
  const KEYS = ["sea", "shape", "hills", "warmth", "wetness", "food", "many", "few", "landmark", "looks", "she_says"];
  const ok = (v, [lo, hi]) => typeof v === "number" && Number.isFinite(v) && v >= lo && v <= hi;
  const text = (v, most) => typeof v === "string" && v.trim().length > 0 && v.length <= most;
  // here: the species of this planet that a section may have more or fewer of; see cast.js. Without it, those of home.
  function check(s, here = HOME_LIFE) {
    if (!s || typeof s !== "object" || Array.isArray(s)) return ["it must be one object"];
    const bad = [];
    for (const k of Object.keys(s)) if (!KEYS.includes(k)) bad.push(`"${k}" is not part of a section`);
    for (const [k, r] of Object.entries(NUMBERS)) if (!ok(s[k], r)) bad.push(`${k} must be from ${r[0]} to ${r[1]}`);
    if (!Number.isInteger(s.hills)) bad.push("hills must be a whole number");
    if (!Object.hasOwn(SHAPES, String(s.shape))) bad.push(`shape must be one of: ${Object.keys(SHAPES).join(", ")}`);
    if (!Object.hasOwn(LANDMARKS, String(s.landmark))) bad.push(`landmark must be one of: ${Object.keys(LANDMARKS).join(", ")}`);
    if (!s.food || typeof s.food !== "object" || Object.keys(s.food).length !== 4 || !FOODS.every((f) => ok(s.food[f], [0.75, 1.5]))) bad.push(`food must give ${FOODS.join(", ")}, each from 0.75 to 1.5`);
    const list = (k) => { const v = s[k]; if (!Array.isArray(v) || v.length > 3 || new Set(v).size !== v.length || !v.every((n) => here.includes(n))) { bad.push(`${k} must be up to 3 different species that live on this planet`); return []; } return v; };
    const many = list("many"), few = list("few"); if (many.some((n) => few.includes(n))) bad.push("a species cannot be in both many and few");
    if (!text(s.looks, 160)) bad.push("looks must be one line of up to 160 characters");
    if (!text(s.she_says, 120)) bad.push("she_says must be one line of up to 120 characters"); else if (/\d/.test(s.she_says)) bad.push("she_says must not have numbers in it");
    return bad;
  }
  function byRule(seed, n, here = HOME_LIFE) {
    const r = random(mix(seed, n, 97)), from = (a) => a[Math.floor(r() * a.length)], num = (a, b) => Math.round((a + (b - a) * r()) * 100) / 100, shape = from(Object.keys(SHAPES)), many = from(here); let few = from(here); if (few === many) few = null;
    return { sea: num(0.3, 0.7), shape, hills: 1 + Math.floor(r() * 3), warmth: num(-1, 1), wetness: num(-1, 1), food: Object.fromEntries(FOODS.map((f) => [f, num(0.75, 1.5)])), many: [many], few: few ? [few] : [], landmark: from(Object.keys(LANDMARKS)), looks: `A land of ${shape} nobody has seen before.`, she_says: "Look. It goes on." };
  }
  // edges: { west: [64 booleans, true = sea, north to south or west to east], ... } of the neighbours already known
  function land(recipe, seed, edges = {}) {
    const r = random(mix(seed, 11)), [size, rough] = SHAPES[recipe.shape], h = new Float64Array(N * N), ease = (t) => t * t * (3 - 2 * t);
    for (const [k, amp] of [[size, 1], [size * 2 + 1, rough]]) {
      const g = Array.from({ length: (k + 1) ** 2 }, r);
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const fx = x / N * k, fy = y / N * k, i = fx | 0, j = fy | 0, u = ease(fx - i), v = ease(fy - j), at = (a, b) => g[b * (k + 1) + a];
        h[y * N + x] += amp * ((at(i, j) * (1 - u) + at(i + 1, j) * u) * (1 - v) + (at(i, j + 1) * (1 - u) + at(i + 1, j + 1) * u) * v);
      }
    }
    const far = (x, y) => Math.hypot(x - 31.5, y - 31.5) / 32;
    if (recipe.shape === "ring") for (let i = 0; i < h.length; i++) h[i] += 1.2 * (1 - 3 * Math.abs(far(i % N, i / N | 0) - 0.6));
    const cut = [...h].sort((a, b) => a - b)[Math.floor(N * N * recipe.sea)];
    for (let i = 0; i < h.length; i++) h[i] -= cut;
    // Near a known edge the height leans to that edge's coast, and on the edge it is that coast.
    const JOIN = 10, out = new Array(N * N);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      let v = h[y * N + x], pull = 0, sum = 0;
      for (const [d, side, i] of [[x, "west", y], [N - 1 - x, "east", y], [y, "north", x], [N - 1 - y, "south", x]]) if (edges[side] && d < JOIN) { const w = d === 0 ? 1e6 : (1 - d / JOIN) / d; sum += w * (edges[side][i] ? -0.5 : 0.5); pull += w; }
      if (pull) { const share = Math.min(1, pull); v = v * (1 - share) + (sum / pull) * share; }
      out[y * N + x] = v < 0;
    }
    return out;
  }
  const edge = (sea, side) => Array.from({ length: N }, (_, i) => sea[side === "west" ? i * N : side === "east" ? i * N + N - 1 : side === "north" ? i : (N - 1) * N + i]);

  // ---- The fog of the unknown: three sheets for each section, one bit for each cell across. 1,536 bytes in all.
  const SHEETS = ["Air", "Land", "Sea"];
  const newFog = () => new Uint8Array(SHEETS.length * N * N / 8);
  const seen = (fog, sheet, x, y) => { const c = SHEETS.indexOf(sheet) * N * N + (y | 0) * N + (x | 0); return !!(fog[c >> 3] & (1 << (c & 7))); };
  function uncover(fog, sheet, x, y, reach) {
    let any = false; const s = SHEETS.indexOf(sheet) * N * N;
    for (let j = Math.max(0, Math.ceil(y - reach - 0.5)); j < N && j + 0.5 <= y + reach; j++) for (let i = Math.max(0, Math.ceil(x - reach - 0.5)); i < N && i + 0.5 <= x + reach; i++) {
      if (Math.hypot(i + 0.5 - x, j + 0.5 - y) > reach) continue; const c = s + j * N + i, b = 1 << (c & 7); if (!(fog[c >> 3] & b)) { fog[c >> 3] |= b; any = true; }
    }
    return any;
  }
  const known = (fog) => { let n = 0; for (let b of fog) for (; b; b &= b - 1) n++; return n / (SHEETS.length * N * N); };

  const words = (here = HOME_LIFE) => `Write one new section of this planet as JSON with exactly these keys.
sea: how much of it is water, 0.2 to 0.8. shape: one of ${Object.keys(SHAPES).join(", ")}. hills: 1, 2 or 3 mountains.
warmth and wetness: -1 to 1, against what is usual at this height of the globe. food: ${FOODS.map((f) => `"${f}"`).join(", ")}, each 0.75 to 1.5 times the usual.
many: up to 3 species twice as common here. few: up to 3 half as common. Choose from ${here.join(", ")}.
landmark: one of ${Object.keys(LANDMARKS).join(", ")}. looks: one line on how it looks, up to 160 characters.
she_says: what Daughter says when she first sees it, up to 120 characters, no numbers. Do not name the place: she or her companion does that.
Make it differ from the sections beside it, and still fit next to them.`;
  const api = { N, HOME, place, cross, id, beside, spin, sun, daylight, growth, WEATHER, warmth, weather, SHAPES, LANDMARKS, FOODS, SPECIES: HOME_LIFE, check, byRule, land, edge, SHEETS, newFog, seen, uncover, known, words, mix };
  if (typeof module !== "undefined") module.exports = api; else root.Planet = api;
})(typeof self !== "undefined" ? self : this);
