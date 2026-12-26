// Fetches Daughter's voice into <folder>/voice, for page/everly.js:   node voice/get.mjs dist
// Phonon's program comes from npm (MIT or Apache 2.0); the model and Everly from Hugging Face (Apache 2.0).
// Every file is checked against the sum below, so a changed file stops this.
//   --from <folder>   take the model files from a folder instead of Hugging Face
import { createHash } from 'node:crypto'; import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, readFileSync, rmSync, cpSync, mkdtempSync } from 'node:fs';
import path from 'node:path'; import { tmpdir } from 'node:os';
const a = process.argv.slice(2), k = a.indexOf('--from'), from = k < 0 ? null : a.splice(k, 2)[1], out = path.join(a[0] || 'dist', 'voice');
const { npm, files } = JSON.parse(readFileSync(new URL('files.json', import.meta.url)));
const get = async u => { const r = await fetch(u); if (!r.ok) throw new Error(`${u}: ${r.status}`); return Buffer.from(await r.arrayBuffer()) };
const check = (b, sum, name) => { const s = createHash('sha256').update(b).digest('hex'); if (s !== sum) throw new Error(`${name} is not the file expected: ${s}`); return b };
rmSync(out, { recursive: true, force: true }); mkdirSync(path.join(out, 'model'), { recursive: true });
const tmp = mkdtempSync(path.join(tmpdir(), 'phonon-'));
try {
  writeFileSync(path.join(tmp, 'p.tgz'), check(await get(npm.url), npm.sha256, 'phonon-tts')); execFileSync('tar', ['xzf', 'p.tgz'], { cwd: tmp });
  // The build with several threads is left out: it needs headers that neither page has, and one thread is fast enough.
  cpSync(path.join(tmp, 'package'), path.join(out, 'phonon'), { recursive: true, filter: f => !/wasm-threads|\.d\.ts$|README/.test(path.relative(tmp, f)) });
} finally { rmSync(tmp, { recursive: true, force: true }) }
const list = {};
for (const [what, f] of Object.entries(files)) { writeFileSync(path.join(out, 'model', f.name), check(from ? readFileSync(path.join(from, f.name)) : await get(f.url), f.sha256, f.name)); list[what] = f.name }
writeFileSync(path.join(out, 'model', 'files.json'), JSON.stringify(list)); console.log(`Her voice is in ${out}`);
