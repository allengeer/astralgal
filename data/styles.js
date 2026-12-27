// The 12 styles of landscape. The first four have air to breathe and a sea; on the other eight she needs a space suit.
//   Styles.list                    // every style, in order
//   Styles.of(name)                // one of them
//   Styles.cast(name)              // for a style without air: { alpha, beta, scavenger, herbivore: [surface, under, deep] }
//   Styles.fit(recipe, name)       // new land for a style with air, kept within what that style allows
// node styles.js writes styles.json.
(function (root) {
  "use strict";
  // Levels are the 24 of every map, 8 at the top and 31 at the bottom.
  const DRY = { Sky: [8, 13], Surface: [14, 18], Subsurface: [19, 25], Deep: [26, 31] };
  const air = (name, looks, colors, land, like) => ({ name, air: true, sea: true, sound: true, colors, looks, land, like });
  const none = (name, looks, colors, group, like, more) => ({ name, air: false, sea: false, sound: false, colors, looks, group, like, layers: DRY, jagged: true, pool: null, frozen_ocean: null, ...more });
  const pool = (of, share, color, note) => ({ of, share, color, frozen: true, levels: [17, 18], note });
  const list = [
    air("Green shores", "Meadows, oak woods and long beaches. The land she knows.", ["#7fae6a", "#4f8fa8", "#d9c88f", "#e9efe6"], { sea: [0.3, 0.7], warmth: [-1, 1], wetness: [-1, 1], hills: [1, 3], shapes: null, food: {} }, "Earth, in a kind mood"),
    air("Amber dunes", "Sand to the edge of the sky, a small bright sea, and green only where water is.", ["#e0b565", "#c98a45", "#5fb0b0", "#f3e2b3"], { sea: [0.2, 0.35], warmth: [0.5, 1], wetness: [-1, -0.5], hills: [1, 3], shapes: ["continent", "lakes", "coast"], food: { "Grass and leaves": 0.75, Litter: 0.75 } }, "the Sahara and the Namib"),
    air("Drowned forest", "Trees standing in brown water, roots like doorways, and rain most of the day.", ["#3f6b4a", "#6b5a3a", "#4d7a78", "#a9c47a"], { sea: [0.5, 0.7], warmth: [0.3, 1], wetness: [0.5, 1], hills: [1, 1], shapes: ["channels", "islands", "lakes"], food: { Nectar: 1.5, Litter: 1.5 } }, "the Amazon in flood"),
    air("White taiga", "Snow, dark firs, and a cold sea that smokes in the morning.", ["#eef3f7", "#54705f", "#7ea3bf", "#b9c4cc"], { sea: [0.3, 0.55], warmth: [-1, -0.5], wetness: [0, 0.7], hills: [2, 3], shapes: ["continent", "coast", "lakes"], food: { Plankton: 1.5, Nectar: 0.75 } }, "Siberia and Svalbard"),
    none("Grey craters", "Rings of broken stone, one inside another, under a black sky.", ["#a6a29c", "#6f6b69", "#d6d2ca"], "Dust", "Earth's Moon", { pool: pool("water ice", 0.05, "#dcecf5", "in the floors of craters that never see the sun") }),
    none("Rust canyons", "Red cliffs, dry riverbeds, and caves where lava once ran.", ["#b5563a", "#7d3626", "#e0a27a"], "Dust", "Mars", { pool: pool("dry ice (frozen carbon dioxide)", 0.08, "#f3f0ee", "in the coldest hollows") }),
    none("Sulfur fires", "Yellow and orange crust, black spires, and lakes of lava that glow at night.", ["#e3c23f", "#c7702a", "#3a2c28", "#f4e7a1"], "Fire", "Jupiter's moon Io", { pool: pool("sulfur dioxide frost", 0.08, "#f7f3dc", "white, and slippery, between the fires"), lava: { share: 0.06, color: "#ff5a1f", does: "costs one iron for each second in it, but not to the Cinder wyrm" } }),
    none("Iron shards", "A world of bare metal, bent and split into blades.", ["#8b8f99", "#5a5148", "#c4a27a"], "Fire", "the metal asteroid Psyche"),
    none("Cracked ice", "A smooth white shell, crossed by rust-red cracks as long as a country.", ["#e6eef2", "#b98a72", "#a9c9db"], "Ice", "Jupiter's moon Europa", { frozen_ocean: { of: "salt water", ice_levels: [17, 21], water_levels: [22, 31], way_down: "through cracks and holes" } }),
    none("Ice geysers", "Blue stripes in white ice, with fountains that throw snow into Space.", ["#f4fafc", "#8fc7de", "#c8dbe6"], "Ice", "Saturn's moon Enceladus", { frozen_ocean: { of: "warm salt water", ice_levels: [17, 21], water_levels: [22, 31], way_down: "through geysers, between two bursts" }, geysers: { per_map: 6, every_seconds: 60, burst_seconds: 8, does: "throws whoever stands on one 8 levels up; she comes down unhurt" } }),
    none("Methane haze", "Orange fog, dark dunes, and shores without a tide.", ["#d08a3a", "#6e4522", "#f0c27a"], "Haze", "Saturn's moon Titan", { sound: true, pool: pool("methane", 0.12, "#5a4a3a", "liquid on the real Titan; here it is a little colder, so it has frozen"), sky: "thick, and not to be breathed" }),
    none("Nitrogen plains", "Pink and white plains, pitted like a melon, with thin black plumes.", ["#e9d6d0", "#c7b1b8", "#8fa0ad"], "Haze", "Neptune's moon Triton", { pool: pool("nitrogen ice", 0.15, "#fbeef0", "it creeps, a hand's width in a year") }),
  ];
  list.forEach((s, i) => { s.style = i; });
  // How each airless ground is shaped. relief: levels between low and high. craters, spires, canyons, vents: how many on a map. caves: share of the subsurface that is open.
  const SHAPE = {
    "Grey craters": { relief: 4, craters: 9, spires: 4, canyons: 0, vents: 3, caves: 0.25 }, "Rust canyons": { relief: 5, craters: 3, spires: 5, canyons: 4, vents: 3, caves: 0.4 },
    "Sulfur fires": { relief: 4, craters: 3, spires: 10, canyons: 1, vents: 9, caves: 0.35 }, "Iron shards": { relief: 5, craters: 4, spires: 16, canyons: 2, vents: 3, caves: 0.3 },
    "Cracked ice": { relief: 2, craters: 1, spires: 8, canyons: 8, vents: 6, caves: 0.3 }, "Ice geysers": { relief: 3, craters: 2, spires: 8, canyons: 5, vents: 8, caves: 0.3 },
    "Methane haze": { relief: 3, craters: 1, spires: 6, canyons: 3, vents: 4, caves: 0.35 }, "Nitrogen plains": { relief: 3, craters: 6, spires: 7, canyons: 2, vents: 5, caves: 0.3 } };
  for (const s of list) if (!s.air) { s.ground = SHAPE[s.name]; if (s.frozen_ocean) s.layers = { Sky: [8, 13], Surface: [14, 16], Subsurface: s.frozen_ocean.ice_levels, Deep: s.frozen_ocean.water_levels }; }
  // Fits a recipe for new land (Planet.check) to a style with air: numbers go to the nearest end, a wrong shape becomes the first one allowed.
  function fit(recipe, name) {
    const s = of(name); if (!s || !s.air) return null;
    const out = { ...recipe, food: { ...recipe.food } }, into = (v, [a, b]) => Math.min(b, Math.max(a, v));
    for (const k of ["sea", "warmth", "wetness", "hills"]) out[k] = into(out[k], s.land[k]);
    if (s.land.shapes && !s.land.shapes.includes(out.shape)) out.shape = s.land.shapes[0];
    return { ...out, food: { ...out.food, ...s.land.food } };
  }
  const GROUPS = {
    Dust: { alpha: "Shard stalker", beta: "Tunnel lash", scavenger: "Scrap rover", herbivore: ["Dust strider", "Lamp borer", "Hollow snail"] },
    Fire: { alpha: "Cinder wyrm", beta: "Arc sentinel", scavenger: "Slag crab", herbivore: ["Brimstone ram", "Rivet mite", "Magnet worm"] },
    Ice: { alpha: "Pale leviathan", beta: "Crack spider", scavenger: "Sounding probe", herbivore: ["Frost hopper", "Ice auger", "Vent lantern"] },
    Haze: { alpha: "Haze ray", beta: "Frost lurker", scavenger: "Tar digger", herbivore: ["Pool skater", "Tholin grub", "Deep keeper"] },
  };
  const of = (name) => list.find((s) => s.name === name), cast = (name) => { const g = GROUPS[(of(name) || {}).group]; return g ? { ...g, herbivore: [...g.herbivore] } : null; };
  const api = { list, of, cast, fit, GROUPS, DRY };
  if (typeof module !== "undefined") {
    module.exports = api;
    if (require.main === module) require("fs").writeFileSync(require("path").join(__dirname, "styles.json"), JSON.stringify({ version: 1, made_by: "node styles.js", styles: list, groups: GROUPS }, null, 1));
  } else root.Styles = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
