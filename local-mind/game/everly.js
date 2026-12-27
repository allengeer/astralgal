// Daughter's own voice: Everly, spoken inside the page by Phonon 31M (Gradium, Apache 2.0).
// Nothing she says leaves the computer. Everyone else keeps the voice the page already had.
//   const tts = await Everly.over(claudeTts)   the same speak/stop as before, plus the voice 'everly'
// Her files lie in voice/ beside the page (voice/get.mjs fetches them). Without them, nothing changes.
(root => {
  const BASE = new URL('voice/', document.currentScript?.src || location.href).href;
  const err = (code, message) => Object.assign(new Error(message), { code });
  let there = null, engine = null, ctx = null, now = null;

  // voice/model/files.json says which files are here. A big file may be cut in parts, each named in order.
  const look = () => there ??= fetch(BASE + 'model/files.json').then(r => r.ok ? r.json() : null).catch(() => null);
  // A public page may only carry text, so there the files are base64 in .txt parts, each decoded by itself.
  const bytes = t => Uint8Array.fromBase64?.(t) ?? Uint8Array.from(atob(t), c => c.charCodeAt(0));
  async function whole(parts) {
    if (parts.length === 1 && !parts[0].endsWith('.txt')) return new URL(parts[0], BASE + 'model/').href;
    const all = await Promise.all(parts.map(async p => { const r = await fetch(BASE + 'model/' + p); if (!r.ok) throw err('upstream_error', p + ': ' + r.status); return p.endsWith('.txt') ? bytes(await r.text()) : r.arrayBuffer() }));
    return URL.createObjectURL(new Blob(all));
  }
  const load = () => engine ??= (async () => {
    const f = await look(); if (!f) throw err('capability_disabled', 'Her voice files are not here.');
    const { PhononTTS } = await import(BASE + 'phonon/index.js'), at = n => whole([].concat(f[n]));
    const [weights, tokenizer, config, everly] = await Promise.all(['weights', 'tokenizer', 'config', 'voice'].map(at));
    const cut = weights.startsWith('blob:');
    // Without cross-origin isolation there is one thread, which is several times faster than speech.
    const e = await PhononTTS.load({ lang: 'en', threads: 1, cache: !cut && !/^(localhost|127\.)/.test(location.hostname), model: { weights: { q8: weights }, tokenizer, config, voices: { Everly: everly }, defaultVoice: 'Everly' } });
    for (const u of [weights, tokenizer, config, everly]) if (u.startsWith('blob:')) URL.revokeObjectURL(u);
    return e;
  })().catch(e => { engine = null; throw e });

  const wait = ms => new Promise(ok => setTimeout(ok, ms));
  async function say(text, job) {
    const e = await load(); if (job.over) return;
    ctx ??= new AudioContext({ sampleRate: e.sampleRate });
    if (ctx.state !== 'running') { await Promise.race([ctx.resume(), wait(500)]); if (ctx.state !== 'running') throw err('no_gesture', 'Sound starts after a click.') }
    let t = 0; const parts = job.parts, stream = job.stream = e.stream(text);
    for await (const pcm of stream) {
      if (job.over) return;
      const b = ctx.createBuffer(1, pcm.length, e.sampleRate), s = ctx.createBufferSource(); b.copyToChannel(pcm, 0); s.buffer = b; s.connect(ctx.destination);
      if (t < ctx.currentTime) t = ctx.currentTime + .06; // the first piece, or a gap when the computer was busy
      s.start(t); t += b.duration; parts.push(s); job.began = true;
    }
    while (!job.over && ctx.currentTime < t) await Promise.race([wait((t - ctx.currentTime) * 1000 + 20), job.stopped]);
  }
  const quit = () => { const j = now; now = null; if (!j) return; j.over = true; j.stream?.cancel(); for (const s of j.parts) try { s.stop() } catch {} j.stop() };

  async function over(old) {
    if (!await look()) return old;
    if (/^(localhost|127\.)/.test(location.hostname)) load().catch(e => console.warn('Everly:', e.message)); // from disk, so at once
    return {
      everly: true, // the page asks for her voice only when it is here: elsewhere an unknown name is read in another one
      stop() { quit(); old?.stop?.() },
      async speak(text, o = {}) {
        if (o.voice !== 'everly') { quit(); if (old) return old.speak(text, o); throw err('capability_disabled', 'That voice is not here.') }
        quit(); let stop; const job = now = { parts: [], stopped: new Promise(ok => stop = ok), stop: () => stop() };
        try {
          // The first time, her files have to arrive. The old voice stands in when that takes long.
          const ready = await Promise.race([load().then(() => true), wait(old ? 10000 : 180000).then(() => false), job.stopped]);
          if (job.over) return;
          if (!ready) throw err('upstream_error', 'Her voice is still loading.');
          await say(text, job);
        } catch (e) {
          if (job.over) return;
          if (job.began || !old || e.code === 'no_gesture') throw e; // never say the same words twice
          console.warn('Everly:', e.message); return await old.speak(text, { ...o, voice: 'airy' });
        } finally { if (now === job) now = null }
      },
    };
  }
  root.Everly = { over, load };
})(window);
