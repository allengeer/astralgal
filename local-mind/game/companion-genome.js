// A companion genome made from a picture: the reading (what the picture shows) becomes game letters.
//
//   const g = CompanionGenome.make(reading)     // throws with every problem listed
//   g.strand                                     // "UU CCGCAC GCGAAC ..."
//   CompanionGenome.read(g.strand)               // back to what it can do
//
// The letters are the game's own. They are never the entity's real DNA, which no picture can show.
// The model only fills in the reading. This file writes the letters, so the same reading gives the same strand.
(function (root) {
  "use strict";
  const TYPES = { person: "AA", animal: "CC", plant: "GG", microbe: "UU", device: "AC" };
  // The four letters of the individual, in this order, from what can be seen.
  const LOOKS = {
    color: { dark: "A", warm: "C", green_or_blue: "G", light: "U" },
    size: { hand: "A", knee: "C", person: "G", larger: "U" },
    shape: { round: "A", long: "C", branching: "G", boxy: "U" },
    covering: { smooth: "A", soft: "C", rough: "G", hard: "U" },
  };
  const DOES = { switch: "AAA", move: "AAC", press: "AAG", fetch: "AAU" };
  const LEARNS = { look: "AAA", listen: "AAC", measure: "AAG", look_up: "AAU" };
  const SHOWS = { picture: "AAA", words: "AAC", voice: "AAG", light: "AAU" };
  const MOVES = { still: 1, legs: 2, wheels: 3, wings_or_fins: 4 }; // speed
  const REACH = { hand: 6, knee: 9, person: 12, larger: 18 }, CARRIER = { hand: 32, knee: 16, person: 8, larger: 4 };
  const RATE = { hand: 32, knee: 16, person: 8, larger: 4 }; // small things look around faster
  const PARTS = ["projection", "speed", "channels", "skill"], MOST = { projection: 64, speed: 8, channels: 64, skill: 10 };

  const letters = (v) => [16, 4, 1].map((n) => "ACGU"[Math.floor((v - 1) / n) % 4]).join("");
  const number = (s) => [...s].reduce((v, c) => v * 4 + "ACGU".indexOf(c), 0) + 1;
  const name = (table, code) => Object.keys(table).find((k) => table[k] === code);

  function check(r) {
    const bad = [], need = (ok, say) => { if (!ok) bad.push(say); };
    if (!r || typeof r !== "object") return ["there is no reading"];
    need(typeof r.name === "string" && r.name.trim() && r.name.length <= 40, "a name of 1 to 40 characters is needed");
    need(Object.hasOwn(TYPES, r.type), "type must be one of " + Object.keys(TYPES).join(", "));
    for (const k in LOOKS) need(Object.hasOwn(LOOKS[k], r[k]), `${k} must be one of ${Object.keys(LOOKS[k]).join(", ")}`);
    need(Object.hasOwn(MOVES, r.moves), "moves must be one of " + Object.keys(MOVES).join(", "));
    for (const [k, t] of [["does", DOES], ["learns", LEARNS], ["shows", SHOWS]]) {
      const l = r[k];
      if (!Array.isArray(l)) { bad.push(`${k} must be a list`); continue; }
      for (const x of l) need(Object.hasOwn(t, x), `${k}: "${x}" is not one of ${Object.keys(t).join(", ")}`);
      need(new Set(l).size === l.length, `${k} lists something twice`);
    }
    if (bad.length) return bad;
    need(r.does.length + r.learns.length + r.shows.length > 0, "it needs at least one thing it can do, learn or show");
    need(r.does.includes("move") === (r.moves !== "still"), "it can move only if it has legs, wheels, wings or fins, and then it must be able to");
    return bad;
  }

  function make(r) {
    const bad = check(r);
    if (bad.length) throw new Error("This picture cannot be made into a genome: " + bad.join("; "));
    const pick = (t, l) => Object.keys(t).filter((k) => l.includes(k)).map((k) => t[k]); // always in the same order
    const slow = r.type === "plant" || r.type === "microbe", rate = slow ? 1 : RATE[r.size];
    const learns = pick(LEARNS, r.learns);
    const values = [REACH[r.size], MOVES[r.moves], r.does.length + r.learns.length + r.shows.length, 1];
    const blocks = ["UU", TYPES[r.type] + Object.keys(LOOKS).map((k) => LOOKS[k][r[k]]).join(""),
      ...pick(DOES, r.does).map((c) => "GCG" + c), ...learns.map((c) => "AGA" + c), ...learns.map(() => "AAA" + letters(rate)),
      "CAC" + letters(CARRIER[r.size]), ...values.map((v) => "GAC" + letters(v)), ...pick(SHOWS, r.shows).map((c) => "GUG" + c)];
    return { name: r.name.trim(), strand: blocks.join(" "), made_from: "a picture", real_dna: false };
  }

  /** A strand, typed or made, back to what it means. Throws at the first block that is wrong. */
  function read(text) {
    const s = String(text).toUpperCase().replace(/\s+/g, "");
    const no = (say) => { throw new Error("Not a companion genome: " + say); };
    if (!/^[ACGU]*$/.test(s)) no(s.includes("T") ? "it has a T. A companion's strand is written with U" : "only the letters A, C, G and U can be used");
    if (!s.startsWith("UU")) no("it must begin with UU, the real world");
    if (s.length < 14 || (s.length - 2) % 6) no("after UU it must be whole blocks of 6 letters, and at least two of them");
    if (s.length > 302) no("it can have at most 50 blocks");
    const [id, ...rest] = s.slice(2).match(/.{6}/g), type = name(TYPES, id.slice(0, 2));
    if (!type) no(`${id.slice(0, 2)} is not a type`);
    const out = { type, individual: id.slice(2), does: [], learns: [], shows: [], carrier: null, attributes: {} }, rates = [];
    const order = ["GCG", "AGA", "AAA", "CAC", "GAC", "GUG"]; let at = 0, nth = 0;
    for (const b of rest) {
      const m = b.slice(0, 3), d = b.slice(3), k = order.indexOf(m);
      if (k < 0) no(`${m} is not a marker`);
      if (k < at) no(`the block ${b} is out of order`);
      at = k;
      const [list, table] = m === "GCG" ? [out.does, DOES] : m === "AGA" ? [out.learns, LEARNS] : m === "GUG" ? [out.shows, SHOWS] : [];
      if (list) { const w = name(table, d); if (!w) no(`${b} has no meaning yet`); if (list.some((x) => (x.what || x) === w)) no(`${b} is there twice`); list.push(m === "AGA" ? { what: w, hz: null } : w); }
      else if (m === "AAA") rates.push(number(d));
      else if (m === "CAC") { if (out.carrier) no("it has two carriers"); out.carrier = number(d); }
      else { const p = PARTS[nth++]; if (!p) no("it has more than four attributes"); const v = number(d); if (v > MOST[p]) no(`${p} can be at most ${MOST[p]}`); out.attributes[p] = v; }
    }
    if (rates.length !== out.learns.length) no("each way to get information needs one rate");
    out.learns.forEach((l, i) => { l.hz = rates[i]; });
    if (!out.does.length && !out.learns.length && !out.shows.length) no("it can do nothing");
    if (nth && nth < 4) no("it needs all four attributes, or none");
    if (!nth) out.attributes = { projection: 12, speed: 2, channels: 4, skill: 1 };
    if (!out.carrier) out.carrier = 8;
    return out;
  }

  const api = { make, read, check, TYPES, LOOKS, DOES, LEARNS, SHOWS, MOVES };
  if (typeof module !== "undefined") module.exports = api; else root.CompanionGenome = api;
})(typeof window === "undefined" ? globalThis : window);
