// What she points out, and when. const n = NOTICE.make(lines); n.see(facts, now) once a second; n.add(id, words, now); n.next(now, urgentOnly) gives one to say, or null.
// Times are real seconds. It decides nothing about the world, and costs no Claude usage.
window.NOTICE = (() => {
  const GAP = 20, STALE = 30, WAITING = 3;
  function make(lines) {
    const by = Object.fromEntries(lines.map(l => [l.id, l])), said = {}, used = {}, state = {}; let wait = [], lastAt = -1e9;
    const fill = (t, w) => t.replace(/\{(\w+)\}/g, (_, k) => w[k] ?? '').replace(/(^|[.!?] )([a-z])/g, (_, a, b) => a + b.toUpperCase()).replace(/\bA ([aeiou])/gi, (m, v) => (m[0] === 'A' ? 'An ' : 'an ') + v);
    function add(id, w = {}, now, still) {
      const l = by[id], key = w.key || ''; if (!l || wait.some(x => x.id === id) || now - (said[id + key] ?? -1e9) < l.again_after_seconds) return false;
      const fits = l.says.map((t, i) => i).filter(i => [...l.says[i].matchAll(/\{(\w+)\}/g)].every(m => w[m[1]])); if (!fits.length) return false;
      const other = fits.filter(i => i !== used[id]), i = (other.length ? other : fits)[Math.floor(Math.random() * (other.length || fits.length))];
      const x = { id, urgent: l.urgent, text: fill(l.says[i], w), at: now, still, key, i, kind: w.weather || w.species };
      if (l.urgent) wait.unshift(x); else wait.push(x);
      if (wait.length > WAITING) { const k = wait.findLastIndex(x => !x.urgent); wait.splice(k < 0 ? wait.length - 1 : k, 1) }
      return true;
    }
    function next(now, urgentOnly) {
      wait = wait.filter(x => (!urgentOnly || x.urgent) && (now - x.at < STALE || x.still && x.still()));
      if (!wait.length || now - lastAt < GAP) return null;
      const x = wait.shift(); if (x.still && !x.still()) return next(now, urgentOnly);
      said[x.id + x.key] = lastAt = now; used[x.id] = x.i; return x;
    }
    // Compare what is so now with what was so a second ago.
    function see(f, now) {
      const s = state, first = s.now === undefined, was = s.now || f; s.now = f;
      const low = k => () => s.now.energy < k;
      if (f.energy < .25) add('very_low_energy', {}, now, low(.25)); else if (f.energy < .5) add('hungry', {}, now, low(.5));
      const thin = b => !!b && b.counting_down && b.breaths <= b.of / 3;
      if (thin(f.breath)) add('low_breath', {}, now, () => thin(s.now.breath)); if (f.gasped > (was.gasped || 0)) add('out_of_breath', {}, now);
      if (f.food) add('food_near', { food: f.food.name.toLowerCase(), where: f.food.where }, now, () => !!s.now.food);
      if (f.hunter) add('hunted', { species: f.hunter.species.toLowerCase(), where: f.hunter.where }, now, () => !!s.now.hunter);
      if (f.body !== null && f.body === was.body && f.iron < was.iron) { add('iron_lost', {}, now); if (f.iron === 1) add('last_iron', {}, now, () => s.now.iron === 1) }
      // Names: a new one is said once, and one she comes back to after a while.
      const known = new Set(was.names.map(n => n[0])); for (const n of f.names) if (!known.has(n[0])) add('place_named', { name: n[0], key: n[0] }, now);
      const land = n => (n[1] === 'spot' ? n[2][7] : n[1] === 'portal' ? n[2][4] : 6) ?? 6, here = f.names.filter(n => f.p && !f.liminal && n[1] === 'spot' && n[2].slice(0, 3).join() === f.map.join() && land(n) === (f.section ?? 6) && !f.p[0] && Math.hypot(...n[2].slice(3, 6).map((v, i) => v + .5 - f.p[1][i])) < 6 || n[1] === 'body' && n[2].join() === f.map.join());
      s.left ||= {}; for (const n of here) { const away = s.left[n[0]]; if (away !== undefined && now - away >= 300) add('place_known', { name: n[0], key: n[0] }, now); s.left[n[0]] = now }
      // A map with no name at all, once she has been there for a minute.
      const planet = f.map.join(), map = planet + ':' + (f.section ?? 6); if (s.map !== map) { s.map = map; s.since = now }
      if (!f.liminal && !f.in_orbit && now - s.since > 60 && !f.names.some(n => n[2].slice(0, 3).join() === planet && n[2].length > 2 && land(n) === (f.section ?? 6))) add('not_named', { key: map }, now, () => s.map === map);
      s.doors ||= new Set(f.used || []); for (const [k, where] of f.portals) if (!s.doors.has(k)) { if (add('portal_near', { where }, now)) s.doors.add(k) }
      s.met ||= new Set(f.met); for (const n of f.met) if (!s.met.has(n)) { s.met.add(n); add('new_creature', { species: n.toLowerCase(), key: n }, now) }
      for (const [id, name, left] of f.things) { const old = was.things.find(t => t[0] === id); if (left === 1 && old && old[2] > 1) add('nearly_worn_out', { item: name.toLowerCase(), key: id }, now) }
      if (f.unsaved) add('not_saved', {}, now, () => s.now.unsaved);
    }
    return { add, next, see, quiet: () => { wait = [] } };
  }
  return { make };
})();
