/* A live link between the place the companion is in and a spot or an item in Daughter's world.
   The sound of the microphone stays in this page: it is measured and may be played on the same speakers,
   but it is never recorded, saved or sent. Labels stay in the page's memory only. */
function Link({ $, el, button, ears, call, her, talking, spotName, keepFirst, picture }) {
  const links = []; let live = null, stream = null, gate = null, probe = null, taps = [], last = 0, told = 0, level = 0, asking = false, shown = '';
  const say = t => { $('linksay').textContent = t };
  // The point the link hangs on now, or why there is none.
  function point(l) {
    const h = her();
    if (l.item) {
      if (h.bag.some(t => t.id === l.item)) return { p: h.p, carried: true };
      const q = h.things.find(t => t[0] === l.item); if (q && !q[3]) return { p: q[4] };
      if (h.world !== l.world) return { wait: true };
      return { gone: true };
    }
    if (h.world !== l.world) return { wait: true }; return { p: l.p };
  }
  async function open(l) {
    if (asking) return; if (!navigator.mediaDevices?.getUserMedia) return say('This window cannot use a live microphone. Open the page in Chrome, or in the main window of the Claude desktop app.');
    asking = true; say('Asking for the microphone. The first time, the page reloads after you choose Allow. Daughter is saved first, so press the button again afterwards.'); draw();
    try {
      await keepFirst(); ears.wake();
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: false, autoGainControl: false } });
      const ctx = ears.ctx; if (!ctx) throw new Error('no sound');
      const from = ctx.createMediaStreamSource(stream), low = ctx.createBiquadFilter(); low.type = 'highpass'; low.frequency.value = 90; gate = ctx.createGain(); gate.gain.value = 0; probe = ctx.createAnalyser(); probe.fftSize = 1024;
      from.connect(low); low.connect(probe); low.connect(gate); taps = [];
      stream.getAudioTracks()[0].onended = () => close('The microphone stopped, so the link has ended.');
      live = l; say('');
    } catch (e) {
      stream?.getTracks().forEach(t => t.stop()); stream = null;
      say(e?.name === 'NotAllowedError' ? 'The microphone was not allowed. If you have just allowed it and the page did not reload, press the button again. If it stays blocked, look in this page’s Permissions menu and in your computer’s privacy settings.' : e?.name === 'NotFoundError' ? 'No microphone was found. Connect one, then press the button again.' : 'The microphone could not be started. Close other programs that use it, then press the button again.');
    }
    asking = false; draw();
  }
  function close(why) {
    stream?.getTracks().forEach(t => t.stop()); stream = null; live = null; ears.at = null; taps.forEach(t => t.pan.disconnect()); taps = []; gate?.disconnect(); probe = null; level = 0; say(why || ''); draw();
  }
  // Up to three copies of the live sound: the straight one and its two loudest echoes.
  function mix(copies) {
    const ctx = ears.ctx, on = $('through').checked && !talking();
    gate.gain.setTargetAtTime(on ? 2 : 0, ctx.currentTime, .05);
    while (taps.length < 3) { const d = ctx.createDelay(3), g = ctx.createGain(), f = ctx.createBiquadFilter(), pan = ctx.createStereoPanner(); g.gain.value = 0; f.type = 'lowpass'; gate.connect(d); d.connect(g).connect(f).connect(pan).connect(ears.out); taps.push({ d, g, f, pan }) }
    taps.forEach((t, i) => { const c = on && copies[i], now = ctx.currentTime; t.g.gain.setTargetAtTime(c ? ears.gainOf(c[0]) * 1.2 : 0, now, .08); if (c) { t.d.delayTime.setTargetAtTime(Math.min(2.9, c[1]), now, .2); t.f.frequency.setTargetAtTime(c[2], now, .1); t.pan.pan.setTargetAtTime(ears.side(c[3]), now, .1) } });
  }
  function tick(now) {
    if (now - last < 200) return; last = now; draw(); if (!live) return;
    const at = point(live), h = her(); if (at.gone) return close(`${live.what} is gone, so the link has ended.`);
    if (at.wait) { ears.at = null; mix([]); level = 0; return say('Daughter is on another map, so the link waits until she is back.') }
    if ($('linksay').textContent.startsWith('Daughter is on another')) say('');
    const space = h.space || h.liminal; ears.at = $('through').checked || space || at.carried ? null : at.p;
    const d = new Float32Array(probe.fftSize); probe.getFloatTimeDomainData(d); let sum = 0; for (const x of d) sum += x * x; const rms = Math.sqrt(sum / d.length);
    // Normal speech counts as 40, and nothing as more than 75.
    level = talking() ? 0 : Math.max(0, Math.min(75, 40 + 20 * Math.log10(rms / .03 + 1e-6)));
    if (!at.p || (space && !at.carried)) return mix([]);
    const copies = at.carried ? [[level, 0, 12000, at.p, false]] : call({ op: 'hear', world: h.world, sounds: [[Math.max(level, 40), ...at.p]] })[0]; mix(copies);
    if (level > 24 && now - told > 4000) { const c = copies[0]; if (c && c[0] - Math.max(0, 40 - level) > 0) { told = now; ears.tellHer('a sound from the linked place', [c[0] - Math.max(0, 40 - level), 0, 0, at.p]) } }
  }
  function add() {
    const label = $('linklabel').value.trim() || 'My place', v = $('linkend').value, h = her(); if (links.length >= 8) return say('Eight places are kept already. Remove one first.');
    let l; if (v === 'spot') { if (h.space || h.liminal) return say('In Space and in Liminal spaces a link can hang only on something she carries.'); l = { label, what: spotName(), world: h.world, p: [...h.p] } }
    else { const id = +v, t = h.bag.find(t => t.id === id) || h.reach.find(t => t.id === id); if (!t) return say('That thing is out of reach now.'); l = { label, what: `the ${t.name.toLowerCase()}`, world: h.world, item: id } }
    links.push(l); if (live) close(); open(l);
  }
  function draw() {
    const h = her(), ends = [['Where she stands', 'spot'], ...h.bag.map(t => [`Her ${t.name.toLowerCase()}`, t.id]), ...h.reach.map(t => [`The ${t.name.toLowerCase()} lying here`, t.id])];
    $('linklight').hidden = !live; if (live) $('linklight').textContent = `● Microphone on. ${live.label} is linked with ${live.what}. ${level > 24 ? 'Hearing you.' : 'Quiet.'}`;
    const key = JSON.stringify([ends, links.map(l => l.label), links.indexOf(live), asking]); if (key === shown) return; shown = key;
    if (document.activeElement !== $('linkend')) { const was = $('linkend').value; $('linkend').replaceChildren(...ends.map(([t, v]) => new Option(t, v))); if (ends.some(e => String(e[1]) === was)) $('linkend').value = was }
    $('linkgo').textContent = live ? 'End the link' : 'Link this place'; $('linkgo').setAttribute('aria-pressed', !!live); $('linkgo').disabled = asking;
    $('links').replaceChildren(...links.map(l => { const r = el('div', null, 'row'), b = button(l === live ? `${l.label}, on now` : `Link ${l.label} with ${l.what} again`, () => { if (l === live) return close(); if (live) close(); open(l) }, asking); r.append(b, button('Remove', () => { if (l === live) close(); links.splice(links.indexOf(l), 1); draw() })); return r }));
  }
  $('linkgo').onclick = () => { if (live) close('The link has ended. The microphone is off.'); else add() };
  addEventListener('pagehide', () => { if (live) close() });
  return { tick, close, get live() { return !!live } };
}
