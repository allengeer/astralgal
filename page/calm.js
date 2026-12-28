// The calm shell. The simulator's own page code (app.js) fills the named parts; this file only decides what is on screen.
const CALM = (() => {
  const $ = id => document.getElementById(id), app = $('app'), body = document.body, root = document.documentElement;
  const PLAY = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.500v15l12-7.500z"/></svg>', PAUSE = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z"/></svg>';
  const open = () => app.classList.contains('open'); let page = '';
  let setSpeed = () => { }, speed = 1, lastSpeed = 1, quiet = 0, idle = 0;

  // one thing open at a time
  const pops = [['mapgo', 'mapopts'], ['menugo', 'menubox']];
  function pop(id) { if (id && innerWidth <= 760) sheet(false); for (const [b, p] of pops) { const on = p === id && $(p).hidden; $(p).hidden = !on; $(b).setAttribute('aria-expanded', on) } }
  for (const [b, p] of pops) $(b).onclick = () => pop(p);
  function sheet(on) { app.classList.toggle('open', on); $('hergo').setAttribute('aria-expanded', on); if (on) pop(null) }
  $('hergo').onclick = () => { const on = !app.classList.contains('open'); if (on) $('tabs').firstElementChild?.click(); sheet(on) };
  $('shut').onclick = () => { sheet(false); $('hergo').focus({ preventScroll: true }) };

  for (const [id, n] of [['mapgo', 'Map'], ['hergo', 'Daughter'], ['menugo', 'Menu']]) $(id).append(GLYPH.named(n));

  // the map and her view change places
  function swap() { const on = body.classList.toggle('eyes'); $('swap').setAttribute('aria-pressed', on); pop(null) }
  $('swap').onclick = swap;
  $('main').addEventListener('pointerdown', e => { if (body.classList.contains('eyes')) { e.stopImmediatePropagation(); swap() } }, true);

  // the tool bar: one tile for each thing she can do; what does not fit waits behind More
  const kids = id => [...$(id).children], names = b => b.dataset.name ||= (b.querySelector(':scope>span:not(.pic)') || b.firstChild).textContent;
  function tiles() {
    for (const b of [...kids('gather'), ...kids('deeds')]) if (!b.dataset.name) {
      const n = names(b), [k, short] = GLYPH.deed(n), say = b.querySelector('small'), s = document.createElement('span'); s.textContent = short;
      b.title = `${n}, ${say.textContent}`; b.setAttribute('aria-label', b.title); (b.querySelector(':scope>span:not(.pic)') || b.firstChild).remove(); b.prepend(b.querySelector('.pic') || GLYPH.svg(k), s);
    }
    fit();
  }
  function fit() {
    const g = kids('gather'), d = kids('deeds'), room = Math.floor(($('deedbox').clientWidth - 8) / 46), line = [...g.slice(0, 1), ...d], all = g.length + d.length, n = all > room ? room - 1 : room;
    for (const b of [...g, ...d]) b.classList.toggle('out', line.indexOf(b) < 0 || line.indexOf(b) >= n); $('moredeeds').hidden = all <= room;
  }
  const tray = on => { $('deedbox').classList.toggle('all', on); $('moredeeds').replaceChildren(GLYPH.named(on ? 'Less' : 'More'), Object.assign(document.createElement('span'), { textContent: on ? 'Less' : 'More' })); $('moredeeds').setAttribute('aria-expanded', on); if (!on) fit() };
  $('moredeeds').onclick = () => tray(!$('deedbox').classList.contains('all'));
  $('deedbox').addEventListener('click', e => { const b = e.target.closest('button'); if (b && b !== $('moredeeds') && $('deedbox').classList.contains('all')) tray(false) });
  for (const id of ['gather', 'deeds']) new MutationObserver(tiles).observe($(id), { childList: true });
  new ResizeObserver(fit).observe($('dock')); tray(false);
  // what can be done with the creature, cell or thing that was clicked
  function acts(n) {
    for (const b of kids('acts')) if (b.matches('button')) b.prepend(GLYPH.svg(GLYPH.deed(b.textContent)[0]));
    $('acts').classList.remove('all'); if (n < 5) { if (n === 4) $('acts').classList.add('all'); return }
    const b = document.createElement('button'); b.className = 'moreacts'; const set = on => { $('acts').classList.toggle('all', on); b.replaceChildren(GLYPH.named(on ? 'Less' : 'More'), on ? 'Less' : 'More'); b.setAttribute('aria-expanded', on) }; b.onclick = () => set(!$('acts').classList.contains('all')); set(false); $('acts').append(b);
  }

  // the last thing said stays for a while; the rest is one press away
  $('more').onclick = () => { const on = $('dock').classList.toggle('open'); $('more').setAttribute('aria-expanded', on); $('log').scrollTop = 1e6; if (!on) say() };
  function say() {
    const said = [...$('log').children].filter(d => !/^(Plan|Steps): /.test(d.textContent)), d = said.at(-1); for (const x of $('log').querySelectorAll('.now')) x.classList.remove('now');
    if (!d) return $('log').classList.add('quiet'); d.classList.add('now'); $('log').classList.remove('quiet'); clearTimeout(quiet); quiet = setTimeout(() => $('log').classList.add('quiet'), 14000);
  }
  new MutationObserver(say).observe($('log'), { childList: true });

  // with nobody at the controls, only the world is left
  function wake() { body.classList.remove('idle'); clearTimeout(idle); idle = setTimeout(rest, 20000) }
  function rest() { if (app.classList.contains('open') || pops.some(p => !$(p[1]).hidden) || $('deedbox').classList.contains('all') || (document.activeElement?.matches(':focus-visible') && $('stage').contains(document.activeElement) && document.activeElement !== $('main'))) return wake(); body.classList.add('idle') }
  for (const n of ['pointermove', 'pointerdown', 'wheel', 'focusin']) addEventListener(n, wake, { passive: true });
  addEventListener('keydown', e => {
    const typing = /TEXTAREA|SELECT|INPUT/.test(e.target.tagName);
    if (e.key === 'Escape') { if (pops.some(p => !$(p[1]).hidden)) pop(null); else if ($('dock').classList.contains('open')) $('more').click(); else if (app.classList.contains('open')) sheet(false); return }
    if (e.key === 'Tab') wake(); if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.code === 'KeyV' && !e.repeat) swap();
  });
  addEventListener('pointerdown', e => { if (!e.target.closest('.pop,#top')) pop(null) });
  wake(); quiet = setTimeout(() => $('log').classList.add('quiet'), 20000);

  $('play').onclick = () => setSpeed(speed ? 0 : lastSpeed);
  const put = (id, t) => { if ($(id).textContent !== t) $(id).textContent = t };
  const PLACE = { Shore: 'On the shore', Treetops: 'In the treetops', Land: 'On land', 'Deep dark': 'In the deep dark', Sea: 'In the sea', Surface: 'On the surface', Subsurface: 'Under the surface', Deep: 'In the deep', Sky: 'Above the ground' };
  // called by the simulator ten times a second
  function tick(s) {
    setSpeed = s.setSpeed; if (s.speed) lastSpeed = s.speed; if ($('play').dataset.on !== String(!!s.speed)) { $('play').dataset.on = !!s.speed; $('play').innerHTML = s.speed ? PAUSE : PLAY; $('play').dataset.tip = $('play').ariaLabel = s.speed ? 'Pause' : 'Go on' } speed = s.speed;
    page = s.page; if (open()) DETAIL.tick(s);
    const h = s.her, as = s.where.match(/^In the body of (\D+) \d+/), p = h.liminal ? `Inside ${h.liminal.name}` : h.orbit ? h.orbit.on_her_way ? `On her way, ${Math.ceil(h.orbit.seconds_left)} s left` : `In Space, above ${h.orbit.body < 8 ? 'planet' : 'moon'} ${h.orbit.body}` : PLACE[h.zone] || 'In ' + String(h.zone).toLowerCase();
    const n = Math.round(h.energy.now), full = h.energy.full, low = h.energy.level === 'weak' || h.energy.level === 'empty';
    const look = s.view === 'Liminal' && !h.liminal ? 'Liminal spaces' : s.view === 'Map' && ((h.orbit && !s.far) || h.liminal) ? 'Sea, land and air' : '';
    put('title', look ? look : s.away ? 'Another place' : h.worn ? `As ${h.worn.name}` : as ? `${as[1]}, ${p[0].toLowerCase() + p.slice(1)}` : p);
    put('sub', look ? `Daughter is ${p[0].toLowerCase() + p.slice(1)}` : s.away ? 'Daughter is not on this map' : !s.speed ? 'Paused' : h.breath?.counting_down ? `Holding ${h.worn || as ? 'its' : 'her'} breath, ${h.breath.breaths} of ${h.breath.of} left` : h.breath?.under_water && h.breath.scuba && !h.doing ? 'Breathing through SCUBA' : h.jam ? 'The band is playing' : h.doing ? `She is ${h.doing}` : `${$('clock').textContent}, energy ${n}`);
    $('fpv').style.setProperty('--e', Math.max(0, Math.min(1, n / full))); $('fpv').classList.toggle('low', low); $('fpv').title = `Energy ${n} of ${full}`;
    $('stage').classList.toggle('dark', s.view !== 'Map' || s.round || body.classList.contains('eyes'));
  }
  return { sheet, acts, signals: () => open() && page === 'Signals', deeds: tiles, tick };
})();
