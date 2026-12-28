// Lines: programs without an end. The simulator counts what they did by real days, on maps where nobody looks on and while the page was closed.
//   const lines = Lines({ call, time, own, place, keep, say, note })     lines.tick()   now and then, once the maps are back
//   lines.told()   what goes to her model     lines.view   { going, most }     lines.away   the last report, in words
window.Lines = ({ call, time, own, place, keep, say, note, works }) => {
  let was = null, busy = false, first = true, elsewhere = 0, most = 6, away = '';
  const many = (n, x) => `${n} ${x}`, list = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a.at(-1)}` : a[0] || '';
  const span = d => d >= 1.5 ? `${Math.round(d)} days` : d >= .95 ? 'a day' : `${Math.max(2, Math.round(d * 24))} hours`;
  // Two or three plain sentences on all that was counted.
  function words(maps) {
    const all = maps.flatMap(m => m.lines.map(l => ({ ...l, at: place(m) }))), made = {}, ran = all.filter(l => l.rounds); if (!all.length) return '';
    for (const l of all) { for (const [k, n] of Object.entries(l.made)) made[k] = (made[k] || 0) + n; for (const [k, n] of Object.entries(l.used)) made[k] = (made[k] || 0) - n }
    const goods = Object.entries(made).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]), out = [];
    if (ran.length) out.push(`${ran.length === 1 ? 'My line' : `My ${ran.length} lines`} went on for ${span(Math.max(...maps.map(m => m.days)))} ${first ? 'while you were away' : 'elsewhere'}${goods.length ? ` and left ${list(goods.slice(0, 4).map(([k, n]) => many(n, k)))}${goods.length > 4 ? ' and more' : ''}` : ''}.`);
    const dead = all.filter(l => l.stopped), next = all.filter(l => l.took_over_from), idle = all.filter(l => l.waits);
    if (dead.length) out.push(`${dead.length === 1 ? 'One stopped' : `${dead.length} stopped`}: ${dead[0].stopped}.`);
    else if (next.length) out.push(`${next[0].took_over_from} died, and ${next[0].species} ${next[0].id} has taken over.`);
    if (idle.length) out.push(`${idle.length === 1 ? 'One line' : `${idle.length} lines`} did nothing, because ${idle.length === 1 ? 'it has' : 'they have'} not finished a whole round before my eyes yet.`);
    return out.join(' ');
  }
  async function tick() {
    if (busy) return; busy = true;
    try {
      const maps = [], days = [], t = time(), live = was !== null && t !== was; let r; was = t;
      do { r = call({ op: 'lines', now: Date.now() / 1000, live, site: works.site(), since: works.since }); days.push(...r.days); maps.push(...r.report); if (r.kept) await keep(r.kept); if (r.more) await new Promise(f => setTimeout(f, 60)) } while (r.more);
      (elsewhere = Math.max(0, r.lines - own()), most = r.most); const text = words(maps); if (text) { away = text; (first ? say : note)(text) } works.heard(days); first = false;
    } catch (e) { console.warn('lines', e) } busy = false;
  }
  return { tick, told: () => own() + elsewhere || away ? { lines: { going: own() + elsewhere, most, ...(away ? { last_report: away } : {}) } } : {}, get view() { return { going: own() + elsewhere, most } }, get away() { return away } };
};
