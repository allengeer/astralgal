// Custom actions and custom items: Claude writes a recipe, this file decides if the world allows it.
//
//   Custom.checkAction(recipe)            // [] or a list of sentences on what is wrong
//   Custom.checkItem(recipe, parts)       // parts: [{name, level}] she carries, by the names in made_from
//   Custom.actionCost(recipe)             // energy she pays
//   Custom.tell(effect)                   // the effect as a sentence; the card never uses the model's own claim
//
// Every effect is one the simulator already has, inside the limits below. Nothing here kills, copies,
// lasts for good, or makes or changes a world, and a recipe with an unknown word is refused whole.
(function (root) {
  "use strict";
  const n = (min, max, whole) => ({ min, max, whole }), one = (...of) => ({ of });
  const S = (v) => (v === 1 ? "" : "s");
  const FACTORS = { vision: "how far she sees in full detail", projection: "how far she projects", speed: "her speed", follow_chance: "her chance of being followed" };
  const EFFECTS = {
    energy: { a: { amount: n(5, 50, 1), radius: n(0, 8, 1) }, cost: (e) => 1.2 * e.amount + 2 * e.radius, say: (e) => `Gives ${e.amount} energy to her${e.radius ? ` and every creature within ${e.radius} cell${S(e.radius)}` : ""}.` },
    boost: { a: { what: one(...Object.keys(FACTORS)), factor: n(1.25, 2), seconds: n(10, 120, 1) }, cost: (e) => (e.factor - 1) * e.seconds * 0.3, say: (e) => `Multiplies ${FACTORS[e.what]} by ${e.factor} for ${e.seconds} seconds.` },
    light: { a: { radius: n(4, 16, 1), seconds: n(10, 120, 1) }, cost: (e) => e.radius * e.seconds / 60, say: (e) => `Lights every cell within ${e.radius} of her for ${e.seconds} seconds.` },
    calm: { a: { radius: n(2, 16, 1), seconds: n(10, 60, 1) }, cost: (e) => e.radius * e.seconds / 40, say: (e) => `No creature within ${e.radius} cells strikes for ${e.seconds} seconds.` },
    scare: { a: { radius: n(2, 12, 1), seconds: n(5, 20, 1) }, cost: (e) => e.radius * e.seconds / 12, say: (e) => `Every creature within ${e.radius} cells flees from her for ${e.seconds} seconds.` },
    gather: { a: { radius: n(4, 24, 1), seconds: n(5, 20, 1) }, cost: (e) => e.radius * e.seconds / 24, say: (e) => `Every creature within ${e.radius} cells comes toward her for ${e.seconds} seconds.` },
    hide: { a: { seconds: n(10, 60, 1) }, cost: (e) => e.seconds / 3, say: (e) => `No creature can sense her for ${e.seconds} seconds.` },
    hold_fast: { a: { seconds: n(5, 40, 1) }, cost: (e) => e.seconds / 3, say: (e) => `She holds fast for ${e.seconds} seconds. Blows and traps cannot hurt her.` },
    block: { a: { blows: n(1, 5, 1) }, cost: (e) => 4 * e.blows, say: (e) => `The next ${e.blows === 1 ? "blow" : e.blows + " blows"} against her do${e.blows === 1 ? "es" : ""} nothing.` },
    bind: { a: { radius: n(1, 8, 1), seconds: n(5, 20, 1) }, cost: (e) => e.seconds + e.radius / 2, say: (e) => `One creature within ${e.radius} cell${S(e.radius)} cannot move for ${e.seconds} seconds. It loses no iron.` },
    push: { a: { radius: n(2, 8, 1), cells: n(1, 6, 1) }, cost: (e) => e.radius * e.cells / 3, say: (e) => `Carries everything within ${e.radius} cells up to ${e.cells} cell${S(e.cells)} in the direction she picks.` },
    barrier: { a: { radius: n(2, 6, 1), seconds: n(10, 60, 1) }, cost: (e) => e.radius * e.seconds / 12, say: (e) => `Makes a circle of ${e.radius} cells that no creature can enter for ${e.seconds} seconds.` },
    sure_followers: { a: { radius: n(1, 16, 1), commands: n(1, 3, 1) }, cost: (e) => 6 * e.commands + e.radius / 2, say: (e) => `One creature within ${e.radius} cell${S(e.radius)} follows her next ${e.commands === 1 ? "command" : e.commands + " commands"} for certain.` },
    reveal: { a: { what: one("portals", "creatures", "entities", "food"), seconds: n(10, 60, 1) }, cost: (e) => 5 + e.seconds / 6, say: (e) => `Shows her the ${e.what} on this map for ${e.seconds} seconds.` },
    grow_food: { a: { food: one("Grass and leaves", "Nectar", "Plankton"), cells: n(1, 4, 1) }, cost: (e) => 12 * e.cells, say: (e) => `Grows 1 portion of ${e.food.toLowerCase()} in ${e.cells === 1 ? "her cell" : `each of ${e.cells} cells beside her`}.` },
    clear_effects: { a: { radius: n(0, 8, 1) }, cost: (e) => 8 + e.radius, say: (e) => `Ends every bad effect on her${e.radius ? ` and on every creature within ${e.radius} cell${S(e.radius)}` : ""}.` },
    move_to: { a: { speed_factor: n(1.25, 2) }, cost: () => 10, say: (e) => `She moves ${e.speed_factor} times as fast toward one place she names, until she gets there.` },
    next_chance: { a: { rolls: n(2, 3, 1) }, cost: (e) => 8 * (e.rolls - 1), say: (e) => `Her next chance is rolled ${e.rolls} times, and the best roll counts.` },
  };
  const MOST = { effects: 3, action: 60, outcomes: 3 };
  // A custom item is one level above its highest part, up to 4. Its action has a budget for each use.
  const LEVEL = { 2: { budget: 20, uses: 4 }, 3: { budget: 30, uses: 6 }, 4: { budget: 40, uses: 8 } };
  const HAND = ["vision", "projection", "speed", "follow_chance", "walk_cost", "rest_cost", "gather_seconds", "sense_reach", "strike_chance", "noticed_from", "blows_spared", "dark_vision"];
  const SHAPES = { circle: ["cx", "cy", "r"], line: ["x1", "y1", "x2", "y2"], rect: ["x", "y", "width", "height"], ellipse: ["cx", "cy", "rx", "ry"] };

  const text = (v, most) => typeof v === "string" && v.trim().length > 0 && v.length <= most;
  const has = Object.hasOwn;
  const extra = (o, keys) => Object.keys(o).filter((k) => !keys.includes(k));
  const plain = (o) => o && typeof o === "object" && !Array.isArray(o);

  function checkEffects(list, bad, at = "") {
    if (!Array.isArray(list) || !list.length || list.length > MOST.effects) { bad.push(`${at}it needs 1 to ${MOST.effects} effects`); return; }
    const seen = new Set();
    for (const e of list) {
      if (!plain(e) || typeof e.do !== "string" || !has(EFFECTS, e.do)) { bad.push(`${at}"${e && e.do}" is not something the world can do. It can do: ${Object.keys(EFFECTS).join(", ")}`); continue; }
      const { a } = EFFECTS[e.do];
      if (seen.has(e.do)) bad.push(`${at}${e.do} is there twice`);
      seen.add(e.do);
      for (const k of extra(e, ["do", ...Object.keys(a)])) bad.push(`${at}${e.do} has no "${k}"`);
      for (const k in a) {
        const v = e[k], r = a[k];
        if (r.of) { if (!r.of.includes(v)) bad.push(`${at}${e.do}: ${k} must be one of ${r.of.join(", ")}`); }
        else if (typeof v !== "number" || !(v >= r.min && v <= r.max) || (r.whole && !Number.isInteger(v))) bad.push(`${at}${e.do}: ${k} must be ${r.whole ? "a whole number " : ""}from ${r.min} to ${r.max}`);
      }
    }
  }
  const cost = (effects) => Math.ceil(effects.reduce((s, e) => s + EFFECTS[e.do].cost(e), 0));

  /** {name, tried, outcomes: [{chance, says, effects}]}: 1 to 3 outcomes, chances adding up to 100. */
  function checkAction(r) {
    const bad = [];
    if (!plain(r)) return ["there is no recipe"];
    for (const k of extra(r, ["name", "tried", "outcomes"])) bad.push(`a recipe has no "${k}"`);
    if (!text(r.name, 40)) bad.push("the name must have 1 to 40 characters");
    if (!text(r.tried, 200)) bad.push("'tried' must say in 1 to 200 characters what she does");
    const o = r.outcomes;
    if (!Array.isArray(o) || !o.length || o.length > MOST.outcomes) return [...bad, `it needs 1 to ${MOST.outcomes} outcomes`];
    let sum = 0;
    o.forEach((x, i) => {
      const at = `outcome ${i + 1}: `;
      if (!plain(x)) { bad.push(at + "it is empty"); return; }
      for (const k of extra(x, ["chance", "says", "effects"])) bad.push(`${at}an outcome has no "${k}"`);
      if (!Number.isInteger(x.chance) || x.chance < 5 || x.chance > 100) bad.push(at + "the chance must be a whole number from 5 to 100"); else sum += x.chance;
      if (!text(x.says, 200)) bad.push(at + "'says' must have 1 to 200 characters");
      checkEffects(x.effects, bad, at);
    });
    if (!bad.length && sum !== 100) bad.push(`the chances add up to ${sum}, not 100`);
    if (!bad.length && actionCost(r) > MOST.action) bad.push(`it would cost ${actionCost(r)} energy, and the most is ${MOST.action}`);
    return bad;
  }
  /** She pays for the dearest outcome, whichever one comes. */
  const actionCost = (r) => Math.max(5, ...r.outcomes.map((o) => cost(o.effects)));
  /** Which outcome comes. roll is a number from 0 up to 1, drawn by the simulator. */
  function outcome(r, roll) { let t = roll * 100; for (const o of r.outcomes) if ((t -= o.chance) < 0) return o; return r.outcomes[r.outcomes.length - 1]; }

  const itemLevel = (parts) => Math.min(4, 1 + Math.max(...parts.map((p) => p.level || 1)));
  /** {name, what, made_from: [names], drawing: [shapes], color, action: {name, effects}, in_hand, attributes} */
  function checkItem(r, parts, taken = []) {
    const bad = [];
    if (!plain(r)) return ["there is no recipe"];
    for (const k of extra(r, ["name", "what", "made_from", "drawing", "color", "action", "in_hand", "attributes"])) bad.push(`an item has no "${k}"`);
    if (!text(r.name, 40)) bad.push("the name must have 1 to 40 characters");
    else if (taken.some((t) => t.toLowerCase() === r.name.trim().toLowerCase())) bad.push(`there is already something called ${r.name}`);
    if (!text(r.what, 120)) bad.push("'what' must have 1 to 120 characters");
    const m = r.made_from;
    if (!Array.isArray(m) || m.length < 2 || m.length > 4) bad.push("it must be made from 2 to 4 things she carries");
    else {
      const left = parts.map((p) => p.name);
      for (const x of m) { const i = left.indexOf(x); if (i < 0) bad.push(`she does not carry ${m.filter((y) => y === x).length > 1 ? "that many of " : ""}${x}`); else left.splice(i, 1); }
    }
    if (!/^#[0-9a-f]{6}$/i.test(r.color)) bad.push("the color must be like #8fd694");
    if (!Array.isArray(r.drawing) || !r.drawing.length || r.drawing.length > 12) bad.push("the drawing needs 1 to 12 shapes");
    else r.drawing.forEach((s, i) => {
      if (!plain(s) || typeof s.shape !== "string" || !has(SHAPES, s.shape)) return bad.push(`shape ${i + 1} must be one of ${Object.keys(SHAPES).join(", ")}`);
      for (const k of SHAPES[s.shape]) if (typeof s[k] !== "number" || !(s[k] >= 0 && s[k] <= 64)) bad.push(`shape ${i + 1}: ${k} must be from 0 to 64`);
      for (const k of extra(s, ["shape", "filled", ...SHAPES[s.shape]])) bad.push(`shape ${i + 1} has no "${k}"`);
      if (s.filled !== undefined && typeof s.filled !== "boolean") bad.push(`shape ${i + 1}: filled must be true or false`);
    });
    if (!plain(r.action) || !text(r.action.name, 30)) bad.push("the action needs a name of 1 to 30 characters");
    else { for (const k of extra(r.action, ["name", "effects"])) bad.push(`the action has no "${k}"`); checkEffects(r.action.effects, bad); }
    if (!HAND.includes(r.in_hand)) bad.push("in_hand must be one of " + HAND.join(", "));
    if (!plain(r.attributes) || !Object.keys(r.attributes).length || Object.keys(r.attributes).length > 4) bad.push("it needs 1 to 4 attributes");
    else for (const k in r.attributes) if (k.length > 30 || !["string", "number", "boolean"].includes(typeof r.attributes[k]) || String(r.attributes[k]).length > 60) bad.push("an attribute is too long, or is not a word, a number or yes or no");
    if (!bad.length) {
      const used = m.map((x) => parts.find((p) => p.name === x)), l = LEVEL[itemLevel(used)], c = cost(r.action.effects);
      if (c > l.budget) bad.push(`its action is worth ${c}, and things made from these parts can hold ${l.budget}`);
    }
    return bad;
  }
  /** The finished item, in the shape entities.json uses. Call it only when checkItem gives []. */
  function makeItem(r, parts, number) {
    const used = r.made_from.map((x) => parts.find((p) => p.name === x)), level = itemLevel(used), l = LEVEL[level];
    const draw = r.drawing.map((s) => `<${s.shape} ${SHAPES[s.shape].map((k) => `${k}="${Math.round(s[k] * 10) / 10}"`).join(" ")}${s.filled ? ' fill="currentColor" fill-opacity=".25"' : ""}/>`).join("");
    return { code: "C-" + String(number).padStart(3, "0"), name: r.name.trim(), kind: "custom", level, what: r.what.trim(), made_of: [...r.made_from],
      image: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" color="${r.color}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${draw}</svg>`,
      actions: [{ name: r.action.name.trim(), does: r.action.effects.map(tell).join(" "), effects: r.action.effects }], durability: l.uses, in_hand: { stat: r.in_hand, percent: 5 * level }, attributes: { ...r.attributes } };
  }
  const tell = (e) => EFFECTS[e.do].say(e);
  const words = () => Object.fromEntries(Object.entries(EFFECTS).map(([k, { a }]) => [k, Object.fromEntries(Object.entries(a).map(([p, r]) => [p, r.of ? r.of.join(" | ") : `${r.min} to ${r.max}${r.whole ? ", whole" : ""}`]))])); // for the model's prompt

  const api = { checkAction, actionCost, outcome, checkItem, makeItem, tell, cost, words, EFFECTS, HAND, LEVEL, MOST };
  if (typeof module !== "undefined") module.exports = api; else root.Custom = api;
})(typeof window === "undefined" ? globalThis : window);
