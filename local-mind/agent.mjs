// The local agent. It has a character, a few tools that stay on this computer, and it answers whoever reaches it
// through a DNA antenna. It cannot reach the internet, open files, run commands or send anything.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { chat } from './llm.mjs';
export const DEFAULT = { name: 'Hearth', what: 'A quiet agent who lives in your own computer.', manner: 'warm, plain and curious', interests: ['her worlds', 'the animals', 'what happened before'] };
const clean = (s, most) => String(s ?? '').replace(/[\u0000-\u0008\u000b-\u001f]/g, ' ').trim().slice(0, most), ROUNDS = 5, MOST_NOTES = 200;
const DULL = new Set('the and for you your what who whom whose when where which why how does did was were are has have had can could would will not this that these those with from into about them they their its tell say said ask asked please know there here some any all one get got'.split(' '));
const single = w => w.replace(/ves$/, 'f').replace(/ies$/, 'y').replace(/(ch|sh|x|ss)es$/, '$1').replace(/([^s])s$/, '$1');
const words = s => (String(s).toLowerCase().match(/[\p{L}\d]{3,}/gu) || []).filter(w => !DULL.has(w)).map(single);

/** The game's animals, things and books as short entries that can be searched. */
export function library(dir) {
  const read = n => JSON.parse(readFileSync(new URL(n, dir))), out = [], put = (name, kind, text) => out.push({ name, kind, text: text.slice(0, 900), find: new Set(words(`${name} ${kind} ${text}`)), title: new Set(words(name)) });
  for (const s of read('species.json').species) put(s.name, 'animal or plant', `${s.name} lives in ${s.zone}${s.role ? `, ${s.role}` : ''}. Skill: ${s.skill}. Can: ${s.verbs.join(', ')}. Senses: ${s.senses.map(x => x.sense).join(', ')}. Blind spot: ${s.blind_spot}. Eats: ${[...s.energy.eats_food, ...s.energy.eats_creatures].join(', ') || (s.energy.makes_from_light ? 'light' : 'nothing')}. Reproduction: ${s.reproduction}.`);
  const e = read('entities.json'); for (const k of ['fundamentals', 'objects', 'materials', 'instruments']) for (const o of e[k] || []) put(o.name, k === 'materials' ? 'material' : k === 'instruments' ? 'instrument' : 'thing', `${o.what}${o.level ? ` Level ${o.level}.` : ''}${o.needs ? ` Needs: ${Object.entries(o.needs).map(([n, c]) => `${c} ${n}`).join(', ')}.` : ''}`);
  for (const b of read('books.json').books) put(b.name, 'book', `${b.what} By ${b.author}. ${(b.teaches || []).join(' ')}`);
  return q => { const w = [...new Set(words(q))]; return out.map(x => ({ x, n: w.reduce((n, t) => n + (x.title.has(t) ? 4 / x.title.size + 2 : x.find.has(t) ? 1 : 0), 0) })).filter(r => r.n).sort((a, b) => b.n - a.n).slice(0, 4).map(({ x }) => ({ name: x.name, kind: x.kind, about: x.text })) };
}

export function makeAgent({ file, look }) {
  let kept = { who: { ...DEFAULT }, notes: [] };
  if (existsSync(file)) { const k = JSON.parse(readFileSync(file)); kept = { who: { ...DEFAULT, ...k.who }, notes: k.notes || [] } }
  const save = () => writeFileSync(file, JSON.stringify(kept, null, 1));
  const tool = (name, description, props) => ({ type: 'function', function: { name, description, parameters: { type: 'object', properties: Object.fromEntries(Object.entries(props).map(([k, d]) => [k, { type: 'string', description: d }])), required: Object.keys(props) } } });
  const TOOLS = [
    tool('look_in_library', 'Searches the animals, things, materials and books of her worlds. Returns up to four entries. Use it before you state a fact about her worlds.', { words: 'one to four words to look for' }),
    tool('remember', 'Keeps one short fact for later visits. Use it when you are asked to remember something.', { fact: 'one sentence' }),
    tool('recall', 'Searches what you were asked to remember before.', { words: 'what to look for, or "all"' }),
    tool('time_now', 'The date and time in your companion’s world.', {}),
  ];
  const run = {
    look_in_library: a => { const r = look(clean(a.words, 100)); return r.length ? r : 'Nothing in the library matches those words.' },
    remember: a => { const fact = clean(a.fact, 300); if (!fact) return 'There was nothing to keep.'; if (!kept.notes.some(n => n.fact === fact)) { kept.notes.push({ at: new Date().toISOString(), fact }); if (kept.notes.length > MOST_NOTES) kept.notes.shift(); save() } return 'Kept.' },
    recall: a => { const w = words(a.words), all = /^\s*(all|everything)?\s*$/i.test(a.words || ''), r = kept.notes.filter(n => all || w.some(t => words(n.fact).includes(t))).slice(-12); return r.length ? r.map(n => `${n.at.slice(0, 10)}: ${n.fact}`) : 'Nothing about that was kept.' },
    time_now: () => new Date().toString(),
  };
  /** One question. from: 'Daughter' or 'companion'. Returns { text, did: [{ tool, input }] }. */
  async function ask(model, wish, { from = 'companion', before = [], signal, onStep, most } = {}) {
    // A small model does not always look things up by itself, so what the library has on the question is laid before it.
    const w = kept.who, did = [], notes = kept.notes.slice(-8).map(n => n.fact), asks = words(clean(wish, 300)), found = look(clean(wish, 300)).filter(f => words(f.name).some(t => asks.includes(t))).slice(0, 3);
    const msgs = [{ role: 'system', content: `You are ${w.name}, an agent in the real world. ${w.what} You are ${w.manner}. You like ${w.interests.join(', ')}. You run on a small model inside your companion's own computer, with no internet. You are an AI, and say so if it matters.\n${from === 'Daughter' ? 'Daughter, a girl in a game world, is asking you through a DNA antenna.' : 'The person who plays the game, Daughter’s companion, is talking to you.'}\nAnswer in at most 100 plain words, without markup. Use your tools for facts about her worlds and for remembering; do not guess those. If you do not know, say so. You cannot send messages, search the web or change her world, so never say that you did.${notes.length ? `\nThings you were asked to remember:\n- ${notes.join('\n- ')}` : ''}${found.length ? `\nWhat the library of her worlds has on this question. Her animals and things differ from those of the real world, so go by this:\n${found.map(f => `${f.name} (${f.kind}): ${f.about}`).join('\n')}` : ''}` }, ...before.slice(-8).map(x => ({ role: x.role === 'assistant' ? 'assistant' : 'user', content: clean(x.content, 1500) })), { role: 'user', content: clean(wish, 1500) }];
    for (let i = 0; i < ROUNDS; i++) {
      const last = i === ROUNDS - 1, r = await chat(model, msgs, { tools: model?.tools && !last ? TOOLS : undefined, signal, temperature: 0.6, reply: 700, most });
      if (!r.calls.length) return { text: clean(r.text, 1400), did };
      msgs.push(r.message);
      for (const c of r.calls) {
        let a = c.function.arguments, out; try { a = typeof a === 'string' ? JSON.parse(a || '{}') : a || {}; out = Object.hasOwn(run, c.function.name) ? run[c.function.name](a) : 'There is no such tool.' } catch (e) { out = 'That did not work: ' + e.message }
        const step = { tool: c.function.name, input: Object.values(a || {}).map(String).join(', ').slice(0, 120) }; did.push(step); onStep?.(step);
        msgs.push({ role: 'tool', content: typeof out === 'string' ? out : JSON.stringify(out), ...(c.id ? { tool_call_id: c.id } : {}), tool_name: c.function.name });
      }
    }
    return { text: 'I could not finish that.', did };
  }
  return { ask, get who() { return kept.who }, get notes() { return kept.notes },
    set(w) { const s = (k, n) => clean(w[k], n) || kept.who[k]; kept.who = { name: s('name', 30), what: s('what', 160), manner: s('manner', 120), interests: (Array.isArray(w.interests) ? w.interests : []).map(x => clean(x, 60)).filter(Boolean).slice(0, 6) }; if (!kept.who.interests.length) kept.who.interests = DEFAULT.interests; save() },
    forget(i) { kept.notes.splice(i, 1); save() } };
}
