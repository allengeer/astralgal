// Actions and things of her own. The model writes a recipe from what is wished for, custom.js checks it against the rules,
// the simulator keeps it, and nothing happens before she and her companion have seen what it does and what it costs.
const Making = ({ call, state, world, look, sample, line, say, el, button, picture, direct, busy, allowed, spent, words, plate }) => {
  const mine = () => state().her.custom, KINDS = { 'do a new thing': 'action', 'make a new thing': 'item' }, clean = s => String(s || '').trim();
  let waiting = null, working = false, shown = '';
  const kindOf = s => KINDS[clean(s.do).replace(/_/g, ' ')], known = (kind, name) => (kind === 'action' ? mine().actions : mine().designs).find(x => x.name.toLowerCase() === clean(name).toLowerCase());
  const wish = s => { const k = s && kindOf(s); return !!k && !!clean(s.wish) && !known(k, s.name) };
  const outcomes = r => r.outcomes.length === 1 ? r.outcomes[0].effects.map(Custom.tell).join(' ') : r.outcomes.map(o => `${o.chance} in 100: ${o.effects.map(Custom.tell).join(' ')}`).join(' ');

  // One call for a new recipe, and a second only if the first breaks a rule.
  async function invent(kind, text, own) {
    const c = mine(), act = kind === 'action';
    if (!(act ? c.can_act : c.can_make)) return { why: act ? 'She does not have the three genes for this yet.' : 'She does not have the five genes for this yet.' };
    if (act && c.actions.length >= 16) return { why: 'She knows 16 actions of her own already. Forget one first.' };
    if (!act && c.parts.reduce((n, p) => n + (p.portions || 1), 0) < 2) return { why: 'She needs at least 2 things or portions of material to make it from.' };
    if (own && !allowed()) return { why: 'The plans for this hour are used up.' };
    const ask = await sample(); if (!ask) return { why: 'No model is available in this view. Open the page on claude.ai.' };
    if (own) spent();
    const parts = c.parts.flatMap(p => Array(Math.min(4, p.portions || 1)).fill({ name: p.name, level: p.level })), taken = [...words(), ...c.names_taken], l = look();
    const about = JSON.stringify({ zone: l.zone, place: l.say_where_she_is, body: l.body?.species, energy: l.body?.energy || l.her_own_energy, near: l.creatures_sensed?.slice(0, 8).map(x => x.species), carries: c.parts.slice(0, 40).map(p => p.portions ? `${p.name} (${p.portions} portions)` : `${p.name} (level ${p.level})`) });
    const form = act
      ? `Write one new action as JSON: {"name": up to 40 characters, "tried": what she does, one sentence up to 200 characters, "outcomes": [{"chance": whole number, "says": the line she or the world gives when it comes, up to 200 characters, "effects": [effect, ...]}]}. 1 to 3 outcomes, each chance at least 5, adding up to 100. Each outcome has 1 to 3 different effects. The dearest outcome may cost 60 energy at most.`
      : `Write one new thing as JSON: {"name": up to 40 characters and not one of the names taken, "what": one sentence up to 120 characters, "made_from": 2 to 4 names from "carries", spelled exactly, "color": "#rrggbb", "drawing": 1 to 12 shapes in a field of 64 by 64, "action": {"name": a verb, up to 30 characters, "effects": [effect, ...]}, "in_hand": one of ${Custom.HAND.join(', ')}, "attributes": 1 to 4 short words or numbers of your own}. Shapes: {"shape":"circle","cx","cy","r"}, {"shape":"line","x1","y1","x2","y2"}, {"shape":"rect","x","y","width","height"}, {"shape":"ellipse","cx","cy","rx","ry"}, each may have "filled": true. The drawing must look like the thing. 1 to 3 different effects. They are worth at most 20 if every part is level 1, 30 if one is level 2, and 40 above that.`;
    const cost = 'What effects are worth: energy 1.2 for each point and 2 for each cell; boost (factor - 1) x seconds x 0.3; light radius x seconds / 60; calm radius x seconds / 40; scare and barrier radius x seconds / 12; gather radius x seconds / 24; hide and hold_fast seconds / 3; block 4 a blow; bind seconds + radius / 2; push radius x cells / 3; sure_followers 6 a command + radius / 2; reveal 5 + seconds / 6; grow_food 12 a cell; clear_effects 8 + radius; move_to 10; next_chance 8 for each roll after the first.';
    const text0 = `Daughter is a girl in a world of living things, in a game. ${own ? 'She' : 'Her companion'} wishes for a new ${act ? 'action' : 'thing'}. Turn the wish into a recipe the world allows, as near to it as the effects can come. If the wish asks for more than that, make a smaller, honest version.\n\nTHE WISH\n${clean(text).slice(0, 400)}\n\nNOW\n${about}\n\n${form}\n\nEffects are {"do": name, ...} with exactly these fields and limits:\n${JSON.stringify(Custom.words())}\n${cost}\nUse no other field or effect.`;
    let bad = [];
    for (let i = 0; i < 2; i++) {
      let r; try { r = await ask.json(text0 + (bad.length ? `\n\nYour first recipe was refused: ${bad.join('; ')}. Write it again without that.` : ''), { cache: false }) } catch (e) { return { why: e.code === 'cancelled' ? 'That was stopped.' : 'Claude could not be reached. Try again.' } }
      bad = act ? Custom.checkAction(r) : Custom.checkItem(r, parts, taken); if (bad.length) continue;
      try {
        if (act) { const x = { ...r, name: r.name.trim(), cost: Custom.actionCost(r) }; if (known('action', x.name)) x.name = x.name.slice(0, 36) + ' again'; return { kind, x: { ...x, does: outcomes(x) } } }
        return { kind, x: Custom.makeItem(r, parts, c.names_taken.length + 1) };
      } catch (e) { return { why: String(e.message || e) } }
    }
    return { why: `The world does not allow it: ${bad.slice(0, 2).join('; ')}.` };
  }
  const keep = g => { call(g.kind === 'action' ? { op: 'learn', world: world(), recipe: g.x } : { op: 'design', world: world(), item: g.x }); shown = '' };

  // What it is, before anything happens. By itself it goes on after ten seconds, unless somebody says no.
  function card(g, alone) {
    const x = g.x, act = g.kind === 'action', box = el('div', null, 'recipe'), text = el('div'), row = el('div', null, 'row');
    text.append(el('b', x.name), el('p', act ? x.tried : `${x.what} Made from ${x.made_of.join(', ').toLowerCase()}, which are used up.`), el('p', act ? x.does : `${x.actions[0].name}: ${x.actions[0].does} ${x.durability} uses. In her hand: ${x.in_hand.stat.replace(/_/g, ' ')}, ${x.in_hand.percent}% better.`), el('p', `Costs ${act ? x.cost : 30} energy and ${act ? 5 : 10} seconds.`));
    if (!act) box.append(picture(x)); box.append(text); text.append(row);
    line(`${x.name}: ${act ? x.does : x.actions[0].does} It would cost ${act ? x.cost : 30} energy.`, 'step'); plate.replaceChildren(box); plate.hidden = false;
    return new Promise(ok => {
      let left = 10, timer = null; const end = v => { clearInterval(timer); waiting = null; plate.hidden = true; plate.replaceChildren(); if (!v) line('She left it.', 'small'); ok(v) };
      const go = button(act ? 'Do it' : 'Make it', () => end(true)); go.className = 'go'; const no = button('Not this one', () => end(false)), says = el('span', '', 'small'); row.append(go, no, says);
      if (alone) { const tick = () => { says.textContent = `She goes on by herself in ${left} seconds.`; if (left-- <= 0) end(true) }; tick(); timer = setInterval(tick, 1000) }
      waiting = end;
    });
  }
  // From a wish to a recipe that is agreed on and kept. Gives its name, or why not.
  async function settle(s, own) {
    if (working) return { why: 'She is working something out already.' }; working = true; const wait = line(kindOf(s) === 'action' ? 'Working out a new action…' : 'Working out a new thing…', 'small');
    try {
      const g = await invent(kindOf(s), s.wish, own); wait.remove(); if (g.why) return g;
      say(`${g.x.name}. ${g.kind === 'action' ? g.x.tried : g.x.what}`); if (!await card(g, true)) return { why: `They decided against ${g.x.name}.` };
      keep(g); return { name: g.x.name };
    } catch (e) { return { why: String(e.message || e) } } finally { wait.remove(); working = false }
  }
  // The same from the page: her companion has all the time to decide.
  async function wishFor(kind, text) {
    if (working || !clean(text)) return; working = true; draw(true); const wait = line(`Your wish: ${clean(text)}`, 'you');
    try { const g = await invent(kind, text, false); if (g.why) return void line(g.why, 'no'); const yes = await card(g, false); if (yes) { keep(g); direct([{ do: kind === 'action' ? 'do a new thing' : 'make a new thing', name: g.x.name }]) } }
    catch (e) { line(String(e.message || e), 'no') } finally { working = false; draw(true) }
  }

  let box = null;
  function draw(fresh) {
    if (!box || !state()) return; const c = mine(), key = JSON.stringify([c.actions.map(x => x.name), c.designs.map(x => x.name), c.can_act, c.can_make, c.wait > 0, busy(), working]); if (!fresh && key === shown) return;
    if (box.contains(document.activeElement) && document.activeElement.tagName === 'INPUT' && !fresh) return; shown = key;
    const form = (kind, hint, go) => { const row = el('div', null, 'row'), i = el('input'), b = button(go, () => { const t = i.value; i.value = ''; i.blur(); wishFor(kind, t) }, working); i.maxLength = 400; i.placeholder = hint; i.setAttribute('aria-label', hint); i.disabled = working; i.onkeydown = e => { if (e.key === 'Enter') b.click(); e.stopPropagation() }; row.append(i, b); return row };
    const out = [el('h3', 'Actions of her own')];
    if (c.can_act) {
      out.push(el('p', 'Say what she should try. The model writes what may come of it, within the rules of the world, and you see it first. A new one keeps your computer busy once, or twice if the first breaks a rule. Doing it again uses none.', 'small'), form('action', 'Sing the storm quiet', 'Work it out'));
      for (const x of c.actions) { const d = el('div', null, 'trick'), row = el('div', null, 'row'); d.append(el('b', x.name), el('p', x.does), row); row.append(button(`Do it for ${x.cost} energy`, () => direct([{ do: 'do a new thing', name: x.name }]), busy() || c.wait > 0), button('Forget it', () => { call({ op: 'forget', world: world(), name: x.name }); draw(true) }, busy())); out.push(d) }
    } else out.push(el('p', 'With the genes Wish Tongue, Making Hand and Answering World together she can do things nobody has thought of yet.', 'small'));
    out.push(el('h3', 'Things of her own'));
    if (c.can_make) {
      out.push(el('p', 'Say what she should make. It takes 2 to 4 of the things or materials she carries, 30 energy and 10 seconds.', 'small'), form('item', 'A lamp that calms wolves', 'Work it out'));
      for (const x of c.designs) { const d = el('div', null, 'trick'), row = el('div', null, 'row'); d.append(el('b', x.name), el('p', `${x.what} From ${x.made_of.join(', ').toLowerCase()}. ${x.actions[0].does}`), row); row.append(button('Make it for 30 energy', () => direct([{ do: 'make a new thing', name: x.name }]), busy()), button('Forget it', () => { call({ op: 'forget', world: world(), name: x.name }); draw(true) }, busy())); out.push(d) }
    } else out.push(el('p', 'With the genes First Spark, Shaping Hand, Matter Sense, Living Verb and True Name together she can make things that are on no list.', 'small'));
    box.replaceChildren(...out);
  }
  // What her model is told: what she knows, and that she may wish.
  function told() {
    const c = mine(), out = {}; if (c.can_act) out.actions_of_her_own = { can_wish_for_new_ones: c.actions.length < 16, knows: c.actions.map(x => ({ name: x.name, does: x.does, cost: x.cost })), ...(c.wait ? { seconds_until_the_next: c.wait } : {}) };
    if (c.can_make) out.things_of_her_own = { can_wish_for_new_ones: true, planned_but_not_made: c.designs.map(x => ({ name: x.name, made_from: x.made_of })) }; return out;
  }
  return { wish, settle, stop: () => waiting?.(false), draw, told, wishFor, set box(b) { box = b }, act: s => ({ action: 'Do a new thing', item: 'Make a new thing' })[s && kindOf(s)] };
};
