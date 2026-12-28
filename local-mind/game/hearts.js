// The books she takes to heart: they color how she sees things, and change no rule and no number of the world.
//   const hearts = Hearts()                  the state; stories.js and STORIES_DATA (stories.json) hold the beliefs and the sums
//   hearts.took(code, belief) hearts.left(code)   after the step in the simulator     hearts.fixed(code)   why she cannot let it go yet
//   hearts.told(finished)                    what goes to her model, with the finished books she could still take
//   hearts.view()                            for her sheet and her genome
window.Hearts = () => {
  const S = STORIES_DATA, DAY = 864e5, STAYS = 30, HERS = 'B-100';
  let held = [], room = S.rooms.start; // held: [{ code, at, belief }], in the order she took them
  const codes = () => held.map(h => h.code), belief = h => h.belief || S.lenses[h.code].belief, days = h => Math.floor((Date.now() - h.at) / DAY);
  return {
    get room() { return room }, has: code => codes().includes(code),
    took(code, words) { if (!codes().includes(code) && held.length < room && S.lenses[code]) held.push({ code, at: Date.now(), belief: code === HERS ? String(words || '').trim().split(/\s+/).slice(0, 20).join(' ') : '' }); return belief(held.at(-1)) },
    left(code) { held = held.filter(h => h.code !== code) },
    fixed(code) { const h = held.find(h => h.code === code); return h && days(h) < STAYS ? `it has been with her for ${days(h)} days, and a story stays for 30 real days at least` : '' },
    told(finished) {
      const t = STORIES.temperament(S, codes()), free = finished.filter(c => !codes().includes(c)).map(c => S.lenses[c].name);
      return { her_stories: { room, held: held.map((h, i) => ({ book: S.lenses[h.code].name, belief: belief(h), ...(i < 2 ? { first: true } : {}) })), temperament: held.length ? t.words : ['curious', 'kind', 'not yet of any opinion'], drawn_to: t.drawn_to.map(d => S.drawn_to[d]), ...(t.pull ? { pull: `${t.pull.between.map(c => S.lenses[c].name).join(' and ')} pull at each other` } : {}), ...(held.length < room && free.length ? { finished_books_she_could_take_to_heart: free } : {}) } };
    },
    grow() { room = Math.min(24, room + 1) }, get held() { return held.length },
    view: () => ({ room, rules: S, held: codes(), taken: Object.fromEntries(held.map(h => [h.code, new Date(h.at).toLocaleDateString()])), genes: held.map(h => ({ code: h.code, name: S.lenses[h.code].name, belief: belief(h), letters: STORIES.block(h.code) })) }),
    save: () => ({ held, room }), read(s) { if (s) { held = (s.held || []).filter(h => S.lenses[h.code]); room = s.room || room } },
  };
};
