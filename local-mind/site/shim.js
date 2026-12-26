// Loaded before the game. Where the page on claude.ai asks Claude, this copy asks the model on this computer.
(() => {
  const post = async (where, v, signal) => {
    let r; try { r = await fetch('/api/' + where, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(v), signal }) } catch (e) { throw { code: signal?.aborted ? 'cancelled' : 'upstream_error', message: 'The local program does not answer.' } }
    const d = await r.json().catch(() => null); if (!r.ok) throw d?.error || { code: 'upstream_error', message: 'The local program failed.' }; return d;
  };
  const get = async where => { const r = await fetch('/api/' + where); if (!r.ok) throw { code: 'upstream_error', message: 'The local program failed.' }; return r.json() };
  let status = null; const look = async () => status = await get('status');
  // Pictures are made small first: a local model needs no more, and it answers sooner.
  const small = async b => { const i = await createImageBitmap(b), k = Math.min(1, 1024 / Math.max(i.width, i.height)), c = document.createElement('canvas'); c.width = Math.round(i.width * k); c.height = Math.round(i.height * k); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', .85).split(',')[1] };
  const ask = async (input, o, json) => { if (o.webSearch) throw { code: 'web_search_unavailable', message: 'A local model cannot search the web.' }; const images = o.images ? await Promise.all([o.images instanceof Blob ? [o.images] : [...o.images]].flat().map(small)) : undefined; return post('ask', { input, json, images }, o.signal) };
  const sample = async (input, o = {}) => { const { text, truncated } = await ask(input, o, false); o.onText?.({ text, delta: text }); return { text, truncated, modelTierApplied: 'default' } };
  sample.json = async (input, o = {}) => (await ask(input, o, true)).value;
  sample.limits = async () => { const s = await look(), m = s.models.find(x => x.id === s.chosen); return { maxPromptBytes: 262144, ...(m?.sees ? { images: { maxCount: 4, maxInputBytes: 2e7, mediaTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'] } } : {}) } };
  // Her voice: one of the voices built into this computer. Those that would send her words elsewhere are not used.
  const voice = () => { const v = speechSynthesis.getVoices().filter(x => x.localService && /^en/i.test(x.lang)); return v.find(x => /Ava|Zoe|Samantha|Karen/.test(x.name)) || v[0] };
  const tts = { speak: text => new Promise((ok, no) => { const v = voice(); if (!v) return no({ code: 'capability_disabled', message: 'No voice on this computer.' }); const u = new SpeechSynthesisUtterance(text); u.voice = v; u.onend = ok; u.onerror = e => /interrupted|canceled/.test(e.error) ? ok() : no({ code: 'upstream_error', message: e.error }); speechSynthesis.speak(u) }), stop: () => speechSynthesis.cancel(), cancel: () => speechSynthesis.cancel() };
  const has = { sample, tts: 'speechSynthesis' in window ? tts : null };
  window.claude = { use: async n => has[n] || null };
  window.LOCAL = { land: async (planet, k) => get(`lands/one?planet=${encodeURIComponent(planet)}&land=${k}`).catch(() => null), agent: (wish, own, signal) => post('agent/ask', { wish, from: own ? 'Daughter' : 'companion' }, signal), who: () => get('agent').then(a => a.who) };
})();
