// Her stories, worked out as stories.json says. No dependencies; the game may use this file or do the same sums.
//   temperament(S, held)   held: book codes in the order she took them. Gives { words, drawn_to, pull, scores }
//   next(S, { rooms, held, done, hold })   done: works completed, hold: days the present work has held. Gives { ready, rooms, open: works she may choose, needs }
//   block(code)   the letters of one story in her genome
const STORIES = (() => {
  const twice = i => i < 2 ? 2 : 1;
  function temperament(S, held) {
    const L = held.map(c => S.lenses[c]), weight = 3 + L.reduce((t, _, i) => t + twice(i), 0), scores = {}, words = [], drawn = {};
    for (const a of S.axes) {
      const v = scores[a.id] = L.reduce((t, l, i) => t + twice(i) * l.colors[a.id], 0) / weight;
      if (Math.abs(v) >= .35) words.push((Math.abs(v) >= .9 ? 'very ' : '') + (v > 0 ? a.plus : a.minus));
    }
    L.forEach((l, i) => l.drawn_to.forEach(d => drawn[d] = (drawn[d] || 0) + twice(i)));
    let pull = null;
    for (const a of S.axes) for (let i = 0; i < L.length && !pull; i++) for (let j = 0; j < i; j++) if (Math.abs(L[i].colors[a.id] - L[j].colors[a.id]) >= 3) { pull = { between: [held[j], held[i]], on: a.id }; break }
    return { words, drawn_to: Object.entries(drawn).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]), pull, scores };
  }
  function next(S, { rooms, held, done, hold }) {
    const s = S.rooms.steps.find(x => x.rooms === rooms + 1); if (!s) return { ready: false, rooms: null, open: [], needs: {} };
    const open = S.works.filter(w => w.year === s.year && !done.includes(w.name)).map(w => w.name), needs = { stories: Math.max(0, rooms - held.length), days: Math.max(0, s.hold_days - hold) };
    return { ready: !needs.stories && !needs.days, rooms: s.rooms, open, needs };
  }
  const block = code => { const n = +code.slice(2) - 1, m = n % 64; return (n < 64 ? 'CAA' : 'CAC') + 'ACGT'[m >> 4] + 'ACGT'[m >> 2 & 3] + 'ACGT'[m & 3] };
  return { temperament, next, block };
})();
if (typeof module !== 'undefined') module.exports = STORIES;
