// Talks to a model on this computer: Ollama, or any program with an OpenAI-style address (LM Studio, llama-server, mlx_lm.server).
import http from 'node:http';

export const PLACES = [
  { kind: 'ollama', name: 'Ollama', url: 'http://127.0.0.1:11434' },
  { kind: 'openai', name: 'LM Studio', url: 'http://127.0.0.1:1234' },
  { kind: 'openai', name: 'llama.cpp or MLX', url: 'http://127.0.0.1:8080' },
];
const fail = (code, message, text) => Object.assign(new Error(message), { code, text });
const LOCAL = new Set(['127.0.0.1', 'localhost', '[::1]', '::1']);

// node:http and not fetch, because fetch gives up after five minutes without a first word, and a big model may need that long.
function send(url, body, { signal, onLine, wait = 0 } = {}) {
  const u = new URL(url); if (u.protocol !== 'http:' || !LOCAL.has(u.hostname)) throw fail('invalid_request', 'Only a model on this computer can be used.');
  return new Promise((ok, no) => {
    const data = body && JSON.stringify(body);
    const q = http.request(u, { method: data ? 'POST' : 'GET', signal, headers: data ? { 'content-type': 'application/json', 'content-length': Buffer.byteLength(data) } : {} }, s => {
      let all = '', rest = ''; s.setEncoding('utf8'); s.on('error', no);
      s.on('data', d => { if (s.statusCode >= 400 || !onLine) { all += d; return } rest += d; const lines = rest.split('\n'); rest = lines.pop(); try { for (const l of lines) if (l.trim()) onLine(l) } catch (e) { q.destroy(e) } });
      s.on('end', () => { if (s.statusCode >= 400) return no(Object.assign(fail('upstream_error', `The model program answered ${s.statusCode}: ${all.slice(0, 300)}`), { status: s.statusCode, said: all })); try { if (onLine) { if (rest.trim()) onLine(rest); ok() } else ok(JSON.parse(all)) } catch (e) { no(e) } });
    });
    if (wait) q.setTimeout(wait, () => q.destroy(new Error('no answer')));
    q.on('error', e => no(signal?.aborted ? fail('cancelled', 'Stopped.') : e.code === 'ECONNREFUSED' ? fail('no_model', 'No model program is running on this computer.') : e)); q.end(data);
  });
}

// What Ollama says about a model, kept once it has answered. The first answer can take minutes when the model is on a slow disk,
// so an unanswered question goes on in the background, and the model counts as "not known yet", not as one without tools.
const told = new Map();
function about(url, m) {
  const k = `${url}|${m.name}|${m.digest || ''}`;
  if (!told.has(k)) told.set(k, send(url + '/api/show', { model: m.name }, { wait: 600000 }).catch(() => { told.delete(k); return null }));
  let t; return Promise.race([told.get(k), new Promise(ok => { t = setTimeout(ok, 5000, null) })]).finally(() => clearTimeout(t));
}

/** Every model that can be used now: [{ id, name, where, kind, url, gb, sees, tools, known, context }]. */
export async function models(places = PLACES) {
  const found = await Promise.all(places.map(async p => {
    try {
      if (p.kind === 'ollama') {
        const { models: all } = await send(p.url + '/api/tags', null, { wait: 2500 });
        return (await Promise.all(all.map(async m => {
          const d = await about(p.url, m), can = d?.capabilities || [];
          if (can.length && !can.includes('completion')) return null; // embeddings only
          if (m.remote_host || /[:-]cloud$/.test(m.name)) return null; // these run at Ollama, not here
          return { id: `${p.url}|${m.name}`, name: m.name, where: p.name, kind: p.kind, url: p.url, gb: Math.round(m.size / 1e8) / 10, sees: can.includes('vision'), tools: can.includes('tools'), known: !!d, context: Object.entries(d?.model_info || {}).find(([k]) => k.endsWith('.context_length'))?.[1] || null };
        }))).filter(Boolean);
      }
      const { data } = await send(p.url + '/v1/models', null, { wait: 2500 });
      return data.filter(m => !/embed/i.test(m.id)).map(m => ({ id: `${p.url}|${m.id}`, name: m.id, where: p.name, kind: p.kind, url: p.url, gb: null, sees: false, tools: true, context: null }));
    } catch { return [] }
  }));
  return found.flat();
}

// Ollama cuts a long prompt without a word if the window is too small, so the window is always made big enough here.
// It only grows, since every change makes Ollama load the model again. It starts at the size Daughter's longest plans need, so that
// playing causes no second load; LEAST_WINDOW=8192 saves memory when only lands are made.
const windows = new Map(), SPARE = 2048, STEP = 8192, LEAST = +process.env.LEAST_WINDOW || 16384;
function windowFor(m, messages, most) {
  const need = Math.ceil(messages.reduce((n, x) => n + (x.content || '').length + JSON.stringify(x.tool_calls || '').length, 0) / 3) + SPARE, top = Math.min(most, m.context || Infinity);
  if (need > top) throw fail('prompt_too_large', `This needs a window of about ${need} tokens, and the limit is ${top}.`);
  const n = Math.min(top, Math.max(windows.get(m.id) || LEAST, Math.ceil(need / STEP) * STEP)); windows.set(m.id, n); return n;
}

/** One answer. schema: a JSON schema it must follow; json: any JSON object. Returns { text, calls, message }. */
export async function chat(m, messages, { schema, json, tools, images, signal, onText, temperature = 0.7, most = 65536, reply = 4096 } = {}) {
  if (!m) throw fail('no_model', 'No model is chosen.');
  if (images?.length) { if (!m.sees) throw fail('images_unavailable', 'This model cannot look at pictures.'); messages = messages.map((x, i) => i === messages.length - 1 ? { ...x, images } : x) }
  let text = '', calls = [], done = '';
  const add = t => { if (t) { text += t; onText?.(text, t) } };
  if (m.kind === 'ollama') {
    const body = { model: m.name, messages, stream: true, think: false, keep_alive: '30m', ...(schema || json ? { format: schema || 'json' } : {}), ...(tools ? { tools } : {}), options: { num_ctx: windowFor(m, messages, most), num_predict: reply, temperature } };
    const onLine = l => { const d = JSON.parse(l); if (d.error) throw fail('upstream_error', d.error); add(d.message?.content); if (d.message?.tool_calls) calls.push(...d.message.tool_calls); if (d.done) done = d.done_reason || 'stop' };
    try { await send(m.url + '/api/chat', body, { signal, onLine }) } catch (e) {
      // A model that cannot be told to skip its thinking gets asked without that wish.
      if (e.status !== 400 || !/think/i.test(e.said)) throw e; delete body.think; await send(m.url + '/api/chat', body, { signal, onLine });
    }
  } else {
    const parts = [];
    await send(m.url + '/v1/chat/completions', { model: m.name, messages, stream: true, temperature, max_tokens: reply, ...(schema ? { response_format: { type: 'json_schema', json_schema: { name: 'answer', strict: true, schema } } } : {}), ...(tools ? { tools } : {}) }, { signal, onLine: l => {
      if (!l.startsWith('data:')) return; l = l.slice(5).trim(); if (l === '[DONE]') return; const d = JSON.parse(l); if (d.error) throw fail('upstream_error', d.error.message || String(d.error)); const c = d.choices?.[0]; add(c?.delta?.content); if (c?.finish_reason) done = c.finish_reason;
      for (const t of c?.delta?.tool_calls || []) { const p = parts[t.index ?? 0] ||= { id: t.id, type: 'function', function: { name: '', arguments: '' } }; if (t.id) p.id = t.id; p.function.name += t.function?.name || ''; p.function.arguments += t.function?.arguments || '' }
    } });
    calls = parts.filter(Boolean);
  }
  const plain = text.replace(/^\s*<think>[\s\S]*?<\/think>/, '').trim();
  if (!plain && !calls.length) throw fail('empty_completion', 'The model wrote nothing.');
  return { text: plain, calls, truncated: done === 'length', message: { role: 'assistant', content: text, ...(calls.length ? { tool_calls: calls } : {}) } };
}

/** The JSON value in an answer, read as tolerantly as the page on claude.ai reads it. */
export function parse(text) {
  for (const t of [text, text.match(/```(?:json)?\s*([\s\S]*?)```/)?.[1], text.slice(text.search(/[{[]/), Math.max(text.lastIndexOf('}'), text.lastIndexOf(']')) + 1)]) { try { if (t?.trim()) return JSON.parse(t) } catch {} }
  throw fail('invalid_json', 'The answer was not JSON.', text);
}
