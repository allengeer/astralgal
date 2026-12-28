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
const shorter = v => typeof v === 'string' ? v.length > 500 ? v.slice(0, 500) + '…' : v : Array.isArray(v) ? [...v.slice(0, 24).map(shorter), ...(v.length > 24 ? [`and ${v.length - 24} more; look one up by its name`] : [])] : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shorter(x)])) : v;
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

/** What was last said, for choosing topics: the newest lines of the conversation, and what follows it. Results are not read, since a recipe or an answer names everything. */
function speech(middle) {
  const [before, rest] = middle.split(/(?:^|\n)THE CONVERSATION (?:BEFORE THIS|SO FAR)\n/); if (rest === undefined) return middle;
  const n = rest.indexOf('\n'), line = n < 0 ? rest : rest.slice(0, n); let talk = line; try { talk = JSON.stringify(JSON.parse(line).slice(-3)) } catch { }
  return `${talk}${n < 0 ? '' : rest.slice(n)}`;
}
// The rounds of one request begin alike, because what was chosen for its first round stays where it was. What a later round adds comes after.
let first = {};

/** Returns { messages, text, topics: what may still be asked for }, or null if this is not one of Daughter's plans. lives: species by planet.
 *  messages: what every request has, then what this request has, then what is new in this round. A model keeps what it has read
 *  only up to where the next question differs, and many can go back only to where a message began. */
export function brief(prompt, lives = {}, need = []) {
  if (!prompt.startsWith(START)) return null;
  const cut = (t, m, last) => { const i = last ? t.lastIndexOf(m) : t.indexOf(m); return i < 0 ? [t, null] : [t.slice(0, i), t.slice(i + m.length)] };
  try {
    let [front, rest] = cut(prompt, '\n\nLOOK\n', true); if (rest === null) return null;
    let end = rest.indexOf('\n'); if (end < 0) end = rest.length; const seen = JSON.parse(rest.slice(0, end)), after = rest.slice(end);
    let [head, middle] = cut(front, '\n\nGUIDE\n'), guide = null;
    if (middle !== null) { const n = middle.indexOf('\n'); guide = JSON.parse(middle.slice(0, n)); middle = middle.slice(n + 1).replace(/^\n+/, ''); [head] = cut(head, '\n\nWHERE FUNDAMENTALS COME FROM\n') /* the recipes: the page lays out those spoken of, and she can look up the rest */ } else { [head, middle] = cut(head, '\n\nTHE CONVERSATION SO FAR\n'); if (middle === null) return null; middle = 'THE CONVERSATION SO FAR\n' + middle }
    // The long results of her earlier steps, such as all genes at once, are cut.
    middle = middle.trim().replace(/(\nWHAT HAS HAPPENED SINCE\n|\nTHE LAST PLANS AND THEIR RESULTS\n|^FROM THE DOCUMENTATION, ON WHAT WAS SAID\n)([[{].*)/g, (all, title, json) => json.length < 3000 ? all : title + JSON.stringify(shorter(JSON.parse(json))));
    const at = middle.search(/\n\n(?:WHAT HAS HAPPENED SINCE|THE LAST PLANS AND THEIR RESULTS)\n/), fixed = at < 0 ? middle : middle.slice(0, at), since = at < 0 ? '' : middle.slice(at).trim();
    const quiet = !guide, planet = `${seen.world}-${seen.star}-${seen.planet}`, request = fixed.split(/\n\n(?:YOUR COMPANION SAYS|REQUEST)\n/)[1];
    // In later rounds the conversation has the request and her first words in it too. Both stand elsewhere, so it stays as it was in the first round.
    const later = !!request && request === first.request && planet === first.planet && /^WHAT HAS HAPPENED SINCE\n\[/.test(since), lasting = later ? first.lasting : fixed;
    const said = `${speech(lasting)}\n${since.split(/\n\nYOUR COMPANION HAS JUST SAID\n/)[1] || ''}`;
    const asks = request || since.split(/\n\nYOUR COMPANION HAS JUST SAID\n/)[1] || '', wanted = new Set(need), asked = seen.agents?.can_be_asked || [];
    for (const [k, [, words, state]] of Object.entries(TOPICS)) if (words.test(said) || state?.(seen)) wanted.add(k);
    if (asked.some(a => names(said, a.name))) wanted.add('agents');
    const near = `${said}\n${JSON.stringify(seen.creatures_sensed || [])}\n${JSON.stringify(seen.body || '')}`, cast = lives[planet] || [], others = guide?.filter(s => !cast.includes(s.name)) || [];
    const some = others.filter(s => wanted.has(ALL_GUIDE) || names(near, s.name)); if (first.lasting !== lasting || first.planet !== planet) first = { request, planet, lasting, wanted: new Set(wanted), some: some.map(s => s.name) };
    for (const k of first.wanted) wanted.add(k);
    const early = rules(head, first.wanted, quiet), all = rules(head, wanted, quiet), always = [early.text], here = [], now = [], left = [...all.left, ...(guide && !wanted.has(ALL_GUIDE) ? [ALL_GUIDE] : [])];
    if (guide) {
      const local = guide.filter(s => cast.includes(s.name)), rows = l => l.map(s => JSON.stringify(s)).join('\n'), where = cast.length ? ' (they live on other planets)' : '';
      if (local.length) always.push(`GUIDE (the animals and plants of this planet)\n${rows(local.map(species))}`);
      const old = others.filter(s => first.some.includes(s.name)), more = l => l.map(s => ({ name: s.name, ...extras(s, first.wanted) })).filter(s => Object.keys(s).length > 1), more1 = more([...local, ...old]);
      if (early.added.length) here.push(`MORE STEPS AND RULES, FOR THIS REQUEST\n${early.added.join('\n')}`);
      if (old.length) here.push(`GUIDE, OTHER SPECIES${where}\n${rows(old.map(species))}`); if (more1.length) here.push(`GUIDE, MORE ON THEM\n${rows(more1)}`);
      const missing = [...early.left, ...(first.wanted.has(ALL_GUIDE) ? [] : [ALL_GUIDE])];
      if (missing.length) here.push(`RULES NOT SHOWN HERE: ${missing.join('; ')}.\nIf you cannot plan this without one of them, reply only {"need":["${missing[0]}"]} with up to 3 of these names, and you will be given them. Do not guess such steps.`);
      // What only this round needs.
      const added = all.added.filter(l => !early.added.includes(l)), fresh = some.filter(s => !old.includes(s)), extra = [...local, ...old, ...fresh].map(s => { const had = old.includes(s) || local.includes(s) ? extras(s, first.wanted) : {}; return { name: s.name, ...Object.fromEntries(Object.entries(extras(s, wanted)).filter(([k]) => !(k in had))) } }).filter(s => Object.keys(s).length > 1);
      if (added.length) now.push(`${need.length ? 'THE RULES YOU ASKED FOR' : 'MORE RULES, FOR NOW'}\n${added.join('\n')}`); if (fresh.length) now.push(`GUIDE, OTHER SPECIES${where}\n${rows(fresh.map(species))}`); if (extra.length) now.push(`GUIDE, MORE ON THEM\n${rows(extra)}`);
      if (need.length) now.push('You have what you asked for. Plan now, and do not ask for more.');
      if (AROUND.test(asks)) now.push(/"do":"(sense|look)"/.test(since) ? 'They asked what is around you, and you have looked: answer now in "say", with "done" true and no steps. Name the creatures you found, what you hear and what can be gathered here.' : 'They ask what is around you: use {"do":"sense"} first. After that, name the creatures you found, what you hear and what can be gathered here.');
    }
    if (Array.isArray(seen.carries)) seen.carries = bag(seen.carries, said);
    here.push(lasting); if (since) now.unshift(since); now.push(`LOOK (what it leaves out is empty, or not needed now)\n${JSON.stringify(look(seen, wanted))}${after}`);
    const parts = [always, here, now].map(l => l.join('\n\n'));
    return { messages: parts.map((content, i) => ({ role: i ? 'user' : 'system', content })), text: parts.join('\n\n'), topics: need.length ? [] : left };
  } catch (e) { console.warn('Her question could not be shortened, so it goes as it is:', e.message); return null }
}
/** The topics a reply asks for, if that is what it does. */
export const needs = (value, topics) => Array.isArray(value?.need) && !has(value.steps) ? value.need.filter(n => topics.includes(n)).slice(0, 3) : [];
