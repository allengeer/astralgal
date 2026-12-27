// The local world maker: a model writes the recipe of a land, planet.js (the game's own rules) checks it and draws it.
import { createRequire } from 'node:module';
import { chat, parse } from './llm.mjs';
const P = createRequire(import.meta.url)('./game/planet.js'), Styles = createRequire(import.meta.url)('./game/styles.js');
export { P };
export const HOME = 6, SIDES = ['west', 'east', 'north', 'south'], at = k => ({ col: k % 6, row: Math.floor(k / 6) });
const FOODS = ['Plankton', 'Grass and leaves', 'Nectar', 'Litter'], LIMITS = { sea: [0.2, 0.8], hills: [1, 3], warmth: [-1, 1], wetness: [-1, 1] };
/** The species a land may have more or fewer of: exactly those the game's own instructions name. SPECIES are those of the first planet. */
export const speciesIn = words => (words.match(/Choose from ([^\n]+?)\.\s*\n/)?.[1] || '').split(', ').filter(Boolean);
export const SPECIES = speciesIn(P.words());

export const schema = (species = SPECIES) => ({ type: 'object', additionalProperties: false,
  required: ['looks', 'shape', 'sea', 'hills', 'warmth', 'wetness', 'landmark', 'many', 'few', 'food', 'she_says'],
  properties: {
    looks: { type: 'string' }, shape: { type: 'string', enum: Object.keys(P.SHAPES) }, sea: { type: 'number' }, hills: { type: 'integer', enum: [1, 2, 3] }, warmth: { type: 'number' }, wetness: { type: 'number' },
    landmark: { type: 'string', enum: Object.keys(P.LANDMARKS) }, many: { type: 'array', maxItems: 3, items: { type: 'string', enum: species } }, few: { type: 'array', maxItems: 3, items: { type: 'string', enum: species } },
    food: { type: 'object', additionalProperties: false, required: FOODS, properties: Object.fromEntries(FOODS.map(f => [f, { type: 'number' }])) }, she_says: { type: 'string' } } });

const short = (s, most) => { s = String(s ?? '').replace(/\s+/g, ' ').trim(); if (s.length <= most) return s; const cut = s.slice(0, most), end = cut.lastIndexOf('. '); return end > most / 3 ? cut.slice(0, end + 1) : cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:]$/, '') };
/** Puts right what a small model often gets slightly wrong. What it means is never changed; anything else is left for check() to refuse. */
export function tidy(r) {
  if (!r || typeof r !== 'object' || Array.isArray(r)) return r; const o = { ...r }, num = (v, [a, b]) => typeof v === 'number' && Number.isFinite(v) ? Math.round(Math.min(b, Math.max(a, v)) * 100) / 100 : v;
  for (const [k, l] of Object.entries(LIMITS)) o[k] = num(o[k], l);
  if (o.food && typeof o.food === 'object') o.food = Object.fromEntries(Object.entries(o.food).map(([k, v]) => [k, num(v, [0.75, 1.5])]));
  if (Array.isArray(o.many)) o.many = [...new Set(o.many)].slice(0, 3); if (Array.isArray(o.few)) o.few = [...new Set(o.few)].filter(n => !(o.many || []).includes(n)).slice(0, 3);
  o.looks = short(o.looks, 160); o.she_says = short(o.she_says, 120).replace(/^["“]|["”]$/g, ''); return o;
}

/** Asks the model up to three times; each refusal tells it why. Returns { recipe, by, tries, why }. Never throws for a bad recipe. */
export async function write(model, prompt, { species = SPECIES, signal, most } = {}) {
  let why = '', tries = 0;
  while (tries < 3) {
    tries++; let r;
    try { r = tidy(parse((await chat(model, [{ role: 'user', content: prompt + (why ? `\n\nYour last one was refused: ${why}` : '') }], { schema: schema(species), signal, temperature: 0.9, reply: 900, most })).text)) } catch (e) { if (!['invalid_json', 'empty_completion'].includes(e.code)) throw e; why = 'it was not one whole JSON object'; continue }
    const bad = P.check(r, species); if (!bad.length) return { recipe: r, by: 'model', tries }; why = bad.join('; ');
  }
  return { recipe: null, by: 'rule', tries, why };
}

/** A planet has one landscape, and every land keeps to it, as in the game. */
export const fit = (recipe, style) => Styles.fit(recipe, style?.name) || recipe;

const like = r => `${r.shape}, ${Math.round(r.sea * 100)} in 100 water, ${r.landmark === 'none' ? 'no landmark' : r.landmark}. ${r.looks}`;
/** The instructions for land k of a planet, given the lands made so far and a wish. */
export function prompt(k, lands, wish, species = SPECIES, style) {
  const sides = P.beside(at(k)), near = SIDES.flatMap(s => { const n = P.id(sides[s][0]); return n === HOME ? [`${s}: the land where she began: half sea, half land, two mountains`] : lands[n] ? [`${s}: ${like(lands[n].recipe)}`] : [] });
  const used = [...new Set(Object.entries(lands).filter(([n]) => +n !== k).map(([, l]) => l.recipe.landmark))].filter(l => l !== 'none');
  return `${P.words(species)}\n\nBESIDE IT\n${near.join('\n') || 'nothing known yet'}\n\nIt lies ${['near the north pole', 'round the equator', 'near the south pole'][at(k).row]}, so it is usually ${at(k).row === 1 ? 'warm' : 'cold'}.${style ? ` The whole planet is ${style.name}: ${style.looks} Keep to that.` : ''}${used.length ? `\nThis planet already has: ${used.join(', ')}. Choose another landmark if you can.` : ''}${wish ? `\n\nTHE WISH FOR THIS LAND\n${wish}\nFollow the wish as far as the keys above allow.` : ''}\n\nReply with the JSON object only.`;
}
export const pack = sea => { let t = ''; for (let i = 0; i < sea.length; i += 4) t += (sea[i] * 8 + sea[i + 1] * 4 + sea[i + 2] * 2 + sea[i + 3] * 1).toString(16); return t };
export const unpack = t => Array.from({ length: 4096 }, (_, i) => !!(parseInt(t[i >> 2], 16) >> (3 - i % 4) & 1));
/** The coast of land k, joined to the lands beside it, as the game will draw it. */
export function coast(k, recipe, seed, lands, home) {
  const sides = P.beside(at(k)), edges = {};
  for (const s of SIDES) { const [n, touch] = sides[s], id = P.id(n), sea = id === HOME ? home : id !== k && lands[id]?.sea; if (sea) edges[s] = P.edge(unpack(sea), touch) }
  return pack(P.land(recipe, seed, edges));
}
// From home outward, so that each new land has a neighbour to fit to.
export const ORDER = [7, 11, 8, 10, 9, 0, 1, 5, 2, 4, 3, 12, 13, 17, 14, 16, 15];
