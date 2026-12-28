// Shortens what the game sends to Daughter's model. The page writes for a very large model: every rule, every recipe and all the
// animals, about 75,000 characters each time. A model on this computer reads that slowly and needs gigabytes of memory for it.
// Here only what this request and this place call for is kept, and the model may ask for the rest by name.
// What is the same in every question comes first: the model program keeps what it has read, so a common beginning is read once
// and takes memory once. Whatever changes with the request comes after it.
const START = 'You are the mind of Daughter';
const has = v => v != null && v !== false && v !== '' && !(Array.isArray(v) && !v.length) && !(typeof v === 'object' && !Array.isArray(v) && !Object.keys(v).length);
const safe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), names = (text, name) => new RegExp(`\\b${safe(name)}(?:s|es)?\\b`, 'i').test(text);

// Each topic: the rule lines it owns (by how they begin), the words that call for it, and when LOOK alone calls for it.
// A line that no topic owns is always kept, so a new rule of the game is never lost.
const TOPICS = {
  'crossing to other lands': [/^\{"do":"(cross|come down)"/, /\b(cross|edge|lands?|globe|explore|travel|north|south|east|west|orbit|far)\b/i],
  'weather and night': [/^Day, night and weather/, /\b(weather|rain\w*|storm\w*|snow\w*|fog\w*|night|dark\w*|sunny|wind\w*)\b/i],
  'eating and energy': [/^(\{"do":"eat"\}|Energy:)/, /\b(eat\w*|food|hungry|hunger|energy|tired|rest|starv\w*|drink)\b/i, l => (l.her_own_energy?.now ?? 100) < 40 || has(l.body)],
  'commanding creatures': [/^\{"do":"command"/, /\b(call|command\w*|tell|come|bring|fetch|follow\w*|herd|hunt\w*|attack\w*|stalk\w*|trap\w*|charge|seek|friends?|collect|obey\w*)\b/i],
  'being an animal': [/^\{"do":"(become|act|return)"/, /\b(become|becoming|turn into|body|inside|be an?|dive|fly|swim|return)\b/i, l => has(l.body)],
  'writing patterns': [/^\{"do":"write","pattern"/, /\b(patterns?|crystals?|methyl\w*|write)\b/i],
  'space, portals and Liminal spaces': [/^(\{"do":"enter"|Portals:|Space and ships:|In orbit:|Faster ships|Moons have no air)/, /\b(space\w*|ships?|starships?|suit|moons?|launch|rocket|orbit|stars?|planets?|body|portals?|liminal|rooms?|gates?|sleep|dreams?|doors?|worlds?|universe)\b/i, l => has(l.orbit) || has(l.liminal)],
  'using, building and holding things': [/^\{"do":"(use|build|hold)"/, /\b(use|using|build\w*|make|making|craft\w*|join|hold\w*|wear|tools?|create)\b/i, l => has(l.carries) || has(l.in_her_hand)],
  'jumping, climbing and falling': [/^(\{"do":"jump"|Weight:)/, /\b(jump\w*|hop|leap|climb\w*|fall\w*|top|high|height|above|mountains?|goal|gravity|weight)\b/i],
  'swimming and breath': [/^Water:/, /\b(swim\w*|div(e|ing)|under ?water|water|sea|ocean|breath\w*|scuba|drown\w*|shore)\b/i, l => l.zone === 'Sea' || l.zone === 'Deep dark'],
  'life, breeding and death': [/^(Life:|What dies)/, /\b(breed\w*|mat(e|es|ing)|young|bab(y|ies)|born|birth|die[sd]?|dying|dead|death|seeds?|lava|springs?|bones?)\b/i, l => has(l.body)],
  'refining and placing materials': [/^Materials:/, /\b(refin\w*|materials?|place|blocks?|walls?|towers?|house|break|dig|build\w*)\b/i, l => has(l.materials?.can_refine_now)],
  'sounds': [/^LOOK lists the sounds/, /\b(around|near\w*|here|see|hear\w*|sounds?|listen\w*|noise|loud)\b/i],
  'companion genomes': [/^Companion genomes:/, /\b(genomes?|put on|dog|lamp|screen|bell|control|device|real world)\b/i, l => has(l.wearing)],
  'naming places': [/^Names:/, /\b(names?|naming|named)\b/i],
  'remembering': [/^Memory:/, /\b(remember\w*|forg[eo]t\w*|memor\w*|recall)\b/i],
  'books': [/^Books:/, /\b(books?|read\w*|pages?|story|stories|trilogy)\b/i, l => has(l.her_books?.carried)],
  'books taken to heart': [/^Stories:/, /\b(books?|stor(y|ies)|hearts?|belie(f|fs|ve\w*)|opinions?|favou?rites?|feel\w*|who are you)\b/i, l => has(l.her_stories?.held)],
  'tuning her eyes': [/^Eyes:/, /\b(eyes?|colou?rs?|infrared|ultraviolet|wavelengths?|bands?|tune)\b/i],
  'inventing actions and things': [/^New actions and things:/, /\b(invent\w*|new (action|thing|trick)s?|something new|dance|trick)\b/i],
  'music': [/^Music:/, /\b(music\w*|jam\w*|band|instruments?|song|sing|play\w*|bass|drums?|guitar|flute)\b/i, l => has(l.jam)],
  'programs for animals': [/^Animals with a program:/, /\b(programs?|jobs?|work\w*|scout\w*|automat\w*|robots?|until stopped|carry|lines?)\b/i],
  'great works': [/^Great works:/, /\b(great works?|store|goals?|project)\b/i, l => has(l.great_work?.name)],
  'minds that split': [/^Minds:/, /\b(minds?|split\w*|psyche)\b/i],
  'agents': [/^Agents:/, /\b(agents?|antenna\w*|web|internet|search\w*|text|e-?mail\w*|message\w*|real world|news)\b/i],
};
const ALL_GUIDE = 'all animals';
const TALK = /^(You are the mind|Reply with only|"say" is|SPEAKING OF PLACES|If they only want to talk|YOUR COMPANION)/; // enough when she may only speak

/** The rules every question has, the added ones for the topics wanted, and the topics left out. */
function rules(text, wanted, quiet) {
  const kept = [], added = [], left = new Set();
  for (const l of text.split('\n')) {
    if (quiet) { if (TALK.test(l)) kept.push(l); continue }
    const t = Object.keys(TOPICS).find(k => TOPICS[k][0].test(l)); if (!t) kept.push(l); else if (wanted.has(t)) added.push(l); else left.add(t);
  }
  return { text: kept.join('\n').replace(/\n{3,}/g, '\n\n'), added, left: [...left] };
}
/** A long result of an earlier step in fewer words. What was cut can be looked up by its own name. */
const shorter = v => typeof v === 'string' ? v.length > 700 ? v.slice(0, 700) + '…' : v : Array.isArray(v) ? [...v.slice(0, 24).map(shorter), ...(v.length > 24 ? [`and ${v.length - 24} more; look one up by its name`] : [])] : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shorter(x)])) : v;
/** What she carries: whole cards only for what was spoken of and what is newest, and for the rest its name, number and ids. */
function bag(list, near) {
  let cards = 0; const v = [...list].reverse().map(c => { const n = c?.name || c?.item; if (!n || names(near, n) || cards++ < 4) return c; return { name: n, id: c.id, ...(c.count > 1 ? { count: c.count, ids: (c.ids || []).slice(0, 4) } : {}) } }).reverse();
  return v.length > 40 ? [`${v.length - 40} older kinds are not shown`, ...v.filter(c => names(near, c?.name || ' ')).slice(0, 10), ...v.slice(-40)] : v;
}
const species = s => ({ name: s.name, zone: s.zone, verbs: s.verbs, eats: s.eats, moves: s.can_move, hears_up_to_hz: s.hears_up_to_hz, iron: s.iron, ...(s.mind && !/^Unitary/.test(s.mind) ? { mind: s.mind } : {}) });
const extras = (s, w) => ({ ...(w.has('writing patterns') ? { native_pattern: s.native_pattern } : {}), ...(w.has('programs for animals') ? { can_be_programmed: s.can_be_programmed } : {}), ...(w.has('minds that split') ? { senses: s.senses } : {}) });
const AROUND = /\b(around|do you see|can you see|what is here|near you|nearby)\b/i;
/** LOOK without what is empty, and without the lists that no topic here needs. */
function look(l, w) {
  const slim = v => Array.isArray(v) ? v.map(slim) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(([k, x]) => has(x) && k !== 'p').map(([k, x]) => [k, slim(x)])) : typeof v === 'number' ? Math.round(v * 10) / 10 : v;
  const o = slim(l); if (!w.has('space, portals and Liminal spaces')) { delete o.portals_heard; delete o.star_system } if (!w.has('life, breeding and death')) delete o.lava_and_springs_near; if (!w.has('great works')) delete o.great_work; if (!w.has('books taken to heart')) delete o.her_stories; if (!w.has('companion genomes')) delete o.companion_genomes_on_this_map; if (!w.has('tuning her eyes')) delete o.her_eyes;
  if (!w.has('commanding creatures')) delete o.reach_in_cells; if (!w.has('sounds')) delete o.sounds_heard_lately; if (!w.has('crossing to other lands')) delete o.sky?.over_each_edge;
  if (o.agents && !w.has('agents')) o.agents = { can_be_asked: o.agents.can_be_asked?.map(a => a.name) }; return o;
}

/** Returns { text, topics: what may still be asked for }, or null if this is not one of Daughter's plans. lives: species by planet. */
export function brief(prompt, lives = {}, need = []) {
  if (!prompt.startsWith(START)) return null;
  const cut = (t, m, last) => { const i = last ? t.lastIndexOf(m) : t.indexOf(m); return i < 0 ? [t, null] : [t.slice(0, i), t.slice(i + m.length)] };
  try {
    let [front, rest] = cut(prompt, '\n\nLOOK\n', true); if (rest === null) return null;
    let end = rest.indexOf('\n'); if (end < 0) end = rest.length; const seen = JSON.parse(rest.slice(0, end)), after = rest.slice(end);
    let [head, middle] = cut(front, '\n\nGUIDE\n'), guide = null;
    if (middle !== null) { const n = middle.indexOf('\n'); guide = JSON.parse(middle.slice(0, n)); middle = middle.slice(n + 1).replace(/^\n+/, ''); [head] = cut(head, '\n\nWHERE FUNDAMENTALS COME FROM\n') /* the recipes: the page lays out those spoken of, and she can look up the rest */ } else { [head, middle] = cut(head, '\n\nTHE CONVERSATION SO FAR\n'); if (middle === null) return null; middle = 'THE CONVERSATION SO FAR\n' + middle }
    const quiet = !guide, goals = middle.indexOf('\nTHE CONVERSATION'), spoken = goals > 0 ? middle.slice(goals) : middle; // the rules for goals name everything, so they are not read for topics
    const asks = middle.split(/\n\n(?:YOUR COMPANION SAYS|YOUR COMPANION HAS JUST SAID|REQUEST)\n/)[1]?.split('\n\nWHAT HAS HAPPENED')[0] || '', wanted = new Set(need), asked = seen.agents?.can_be_asked || [];
    for (const [k, [, words, state]] of Object.entries(TOPICS)) if (words.test(spoken) || state?.(seen)) wanted.add(k);
    if (asked.some(a => names(spoken, a.name))) wanted.add('agents');
    const r = rules(head, wanted, quiet), out = [r.text];
    if (guide) {
      const all = wanted.has(ALL_GUIDE), cast = lives[`${seen.world}-${seen.star}-${seen.planet}`] || [], near = `${spoken}\n${JSON.stringify(seen.creatures_sensed || [])}\n${JSON.stringify(seen.body || '')}`;
      const local = guide.filter(s => cast.includes(s.name)), some = guide.filter(s => !local.includes(s) && (all || names(near, s.name))), rows = l => l.map(s => JSON.stringify(s)).join('\n');
      if (local.length) out.push(`GUIDE (the animals and plants of this planet)\n${rows(local.map(species))}`);
      // From here on it depends on the request.
      if (r.added.length) out.push(`MORE STEPS AND RULES, FOR THIS REQUEST\n${r.added.join('\n')}`);
      const more1 = [...local, ...some].map(s => ({ name: s.name, ...extras(s, wanted) })).filter(s => Object.keys(s).length > 1);
      if (some.length) out.push(`GUIDE, OTHER SPECIES${cast.length ? ' (they live on other planets)' : ''}\n${rows(some.map(species))}`); if (more1.length) out.push(`GUIDE, MORE ON THEM\n${rows(more1)}`);
      if (AROUND.test(asks)) out.push('They ask what is around you: use {"do":"sense"} first, unless RESULTS already have it. Then name the creatures you found, what you hear and what can be gathered here.');
      const more = [...r.left, ...(all ? [] : [ALL_GUIDE])];
      if (more.length && !need.length) out.push(`RULES NOT SHOWN HERE: ${more.join('; ')}.\nIf you cannot plan this without one of them, reply only {"need":["${more[0]}"]} with up to 3 of these names, and you will be given them. Do not guess such steps.`);
      r.left = need.length ? [] : more;
    }
    // The long results of her earlier steps, such as all genes at once, are cut.
    middle = middle.replace(/(\nWHAT HAS HAPPENED SINCE\n|\nTHE LAST PLANS AND THEIR RESULTS\n|^FROM THE DOCUMENTATION, ON WHAT WAS SAID\n)([[{].*)/g, (all, title, json) => json.length < 5000 ? all : title + JSON.stringify(shorter(JSON.parse(json))));
    if (Array.isArray(seen.carries)) seen.carries = bag(seen.carries, spoken);
    out.push(middle.trim(), `LOOK (what it leaves out is empty, or not needed now)\n${JSON.stringify(look(seen, wanted))}${after}`);
    return { text: out.join('\n\n'), topics: r.left };
  } catch (e) { console.warn('Her question could not be shortened, so it goes as it is:', e.message); return null }
}
/** The topics a reply asks for, if that is what it does. */
export const needs = (value, topics) => Array.isArray(value?.need) && !has(value.steps) ? value.need.filter(n => topics.includes(n)).slice(0, 3) : [];
