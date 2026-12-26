// Where what is kept goes. The owner of the page has it with the page, in their Claude account, on every device.
// Everybody else has it in their own browser and nowhere else.
window.KEEP = (() => {
  const wait = ms => new Promise(ok => setTimeout(ok, ms));
  // The same few calls as the page's database, over the browser's own.
  function inBrowser() {
    return new Promise((ok, no) => {
      // The browser store keeps the game's first name, earthymartian: a new name would cut players off from their saves.
      let q; try { q = indexedDB.open('earthymartian', 1) } catch (e) { return no(e) }
      q.onupgradeneeded = () => q.result.createObjectStore('docs'); q.onerror = () => no(q.error); q.onblocked = () => no(new Error('blocked'));
      q.onsuccess = () => {
        const d = q.result, run = (mode, f) => new Promise((ok, no) => { const t = d.transaction('docs', mode), r = f(t.objectStore('docs')); t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => no(t.error) });
        const snap = (id, v) => ({ id, exists: v !== undefined, data: () => v });
        const doc = path => ({ id: path.split('/').pop(), path, get: async () => snap(path, await run('readonly', s => s.get(path))), set: v => run('readwrite', s => s.put(v, path)), delete: () => run('readwrite', s => s.delete(path)) });
        const collection = name => ({ get: async () => { const range = IDBKeyRange.bound(name + '/', name + '/\uffff'), [keys, all] = [await run('readonly', s => s.getAllKeys(range)), await run('readonly', s => s.getAll(range))]; return { docs: keys.map((k, i) => snap(k.slice(name.length + 1), all[i])) } } });
        ok({ doc, collection, where: 'browser' });
      };
    });
  }
  // Only the owner may write in the page's database, so one small write tells who this is.
  // When it cannot be reached at all, nothing is decided yet: null, and the page asks again.
  async function open() {
    const d = await window.claude?.use?.('db').catch(() => null);
    if (d) {
      for (let k = 0; ; k++) {
        try { await d.doc('life/visit').set({ at: Date.now() }); return { doc: p => d.doc(p), collection: p => d.collection(p), where: 'account' } } catch (e) {
          if (['invalid_argument', 'not_granted', 'capability_disabled', 'capability_removed'].includes(e?.code)) break;
          if (k === 2) return null;
          await wait(600 + Math.random() * 900);
        }
      }
    }
    return inBrowser();
  }
  // Text packed small enough for one document of 256 KB, or cut into several.
  const CUT = 230000;
  async function pack(text) {
    const s = new Blob([text]).stream().pipeThrough(new CompressionStream('gzip')), b = new Uint8Array(await new Response(s).arrayBuffer()); let out = '';
    for (let i = 0; i < b.length; i += 24576) out += btoa(String.fromCharCode(...b.subarray(i, i + 24576)));
    return out;
  }
  async function unpack(z) {
    const t = atob(z), b = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) b[i] = t.charCodeAt(i);
    return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
  }
  async function put(store, path, text, more) {
    const z = await pack(text), n = Math.ceil(z.length / CUT), at = Date.now();
    for (let k = n - 1; k >= 0; k--) await store.doc(k ? `${path}~${k}` : path).set({ ...(k ? {} : more), at, of: n, z: z.slice(k * CUT, (k + 1) * CUT) });
  }
  // The text of one of the documents of a collection, or null when a part of it is missing.
  async function text(docs, id) {
    const d = docs.find(x => x.id === id)?.data(); if (!d?.z) return null; let z = d.z;
    for (let k = 1; k < d.of; k++) { const m = docs.find(x => x.id === `${id}~${k}`)?.data(); if (!m || m.at !== d.at) return null; z += m.z }
    try { return await unpack(z) } catch { return null }
  }
  return { open, put, text };
})();
