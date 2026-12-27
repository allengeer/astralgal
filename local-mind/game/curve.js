// The map as it bends into a sphere. The flat map at zoom 1 and the whole planet are the two ends of one sum: a sheet
// that is bent (from 0, flat, to 1, all the way round) onto a sphere, so nothing jumps on the way out.
//   const c = Curve()                               null if the browser cannot draw it; the map then stays flat
//   c.set({ w, h, z, k, lon, lat })                 where it is looked at from: zoom, pixels for a cell, degrees at the middle
//   c.place(lon, lat) -> [x, y, front] or null      c.under(x, y) -> [lon, lat] or null
//   c.draw(g, { sheet, box, tex, sun })             box: west edge and north edge of the sheet's 60 degrees
//   c.ball(g, { x, y, r, lon, lat, tex, sun })      a planet alone, as a ball; with a sheet too if one is given      c.sky(g, w, h) only the stars
window.Curve = () => {
  const RAD = Math.PI / 180, CELL = .9375, WHOLE = .55; // at this zoom it is bent all the way
  const on = document.createElement('canvas'), gl = on.getContext('webgl2', { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!gl) return null;
  const VS = '#version 300 es\nin vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }', FS = `#version 300 es
precision highp float; out vec4 o; uniform vec2 size; uniform float R, c, lon0, lat0, dpr, sunny, bare, dusk; uniform vec2 box; uniform vec3 sun; uniform sampler2D tex, sheet;
const float RAD = ${RAD}; const vec3 MIST = vec3(.894, .871, .918), SKY = vec3(.075, .05, .125);
float hash(vec2 v) { return fract(sin(dot(v, vec2(127.1, 311.7))) * 43758.5453); }
void main() {
  vec2 at = (gl_FragCoord.xy - size * .5) * c / R; float q = dot(at, at), far = sqrt(q), px = c / R;
  vec2 g = gl_FragCoord.xy / dpr / 26., cell = floor(g); float h = hash(cell); vec2 star = vec2(hash(cell + 3.), hash(cell + 7.)) * .7 + .15;
  vec3 space = SKY + vec3(.9, .87, 1.) * step(.72, h) * smoothstep(.055, .0, length(g - cell - star)) * (.3 + .7 * hash(cell + 11.));
  space += vec3(.52, .4, .95) * .75 * exp(-max(0., far - 1.) * 22.);
  space = mix(MIST, space, smoothstep(.5, .95, c));
  if (q >= 1.) { o = vec4(space, 1.); return; }
  float z = sqrt(1. - q), f = lat0 * RAD * c, la = asin(clamp(z * sin(f) + at.y * cos(f), -1., 1.)) / c, dl = atan(at.x, z * cos(f) - at.y * sin(f)) / c;
  if (abs(la) > 90. * RAD || abs(dl) > 180.01 * RAD) { o = vec4(space, 1.); return; }
  float lon = lon0 + dl / RAD, lat = la / RAD;
  vec2 u = vec2(mod(lon - box.x + 150., 360.) - 150., box.y - lat) / 60.;
  vec3 around = texture(tex, vec2(lon / 360., (90. - lat) / 180.)).rgb;
  // Thin lines between the lands, once there is more than one to see.
  float w = 60. * px / c / RAD * 1.2, cl = max(.05, cos(la)); vec2 e = abs(fract(vec2(lon, lat + 90.) / 60. + .5) - .5) * 60.; e.x *= cl;
  around = mix(around, vec3(.23, .15, .35), .3 * (1. - smoothstep(0., 1., min(e.x, e.y) / (px / c / RAD))) * smoothstep(60., 170., R / dpr));
  vec3 col = mix(MIST, around, smoothstep(0., .7, c));
  vec2 inn = min(u, 1. - u); vec4 s = texture(sheet, u); col = mix(col, s.rgb, step(0., min(inn.x, inn.y)) * (1. - bare));
  float day = 1.; if (sunny > .5) { float L = lon * RAD; day = clamp((cos(la) * cos(L) * sun.x + cos(la) * sin(L) * sun.y + sin(la) * sun.z + .1) / .6, 0., 1.); }
  col = mix(col, mix(vec3(.243, .22, .588), vec3(.05, .035, .13), dusk), (1. - day) * mix(.345, .86, dusk));
  col *= mix(1., .72 + .28 * z, c); col += vec3(.42, .34, .8) * pow(1. - z, 3.) * .55 * c;
  o = vec4(mix(space, col, smoothstep(0., 1., (1. - far) / px / 1.4)), 1.);
}`;
  const make = (kind, text) => { const s = gl.createShader(kind); gl.shaderSource(s, text); gl.compileShader(s); return s }, prog = gl.createProgram();
  gl.attachShader(prog, make(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, make(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(prog)); return null }
  gl.useProgram(prog); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(prog, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(prog, 'p'), 2, gl.FLOAT, false, 0, 0);
  const U = {}; for (const n of ['size', 'R', 'c', 'lon0', 'lat0', 'dpr', 'sunny', 'bare', 'dusk', 'box', 'sun', 'tex', 'sheet']) U[n] = gl.getUniformLocation(prog, n);
  const texture = (unit, wrap, min) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_WRAP_S, wrap], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, min], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t };
  texture(0, gl.REPEAT, gl.LINEAR); texture(1, gl.CLAMP_TO_EDGE, gl.LINEAR_MIPMAP_LINEAR); gl.uniform1i(U.tex, 0); gl.uniform1i(U.sheet, 1); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  let dead = false, drawn = ''; on.addEventListener('webglcontextlost', () => { dead = true });
  let v = { w: 1, h: 1, R: 1, c: 1, lon: 0, lat: 0 };
  const bend = z => { const t = Math.max(0, Math.min(1, Math.log(1 / z) / Math.log(1 / WHOLE))); return Math.max(.004, t * t * (3 - 2 * t)) };
  const set = ({ w, h, z, k, lon, lat }) => { v = { w, h, R: k / (CELL * RAD), c: bend(z), lon, lat } };
  function place(lon, lat) {
    const { w, h, R, c, lon: l0, lat: f1 } = v, dl = (((lon - l0) % 360 + 540) % 360 - 180) * RAD * c, f = lat * RAD * c, f0 = f1 * RAD * c;
    const z = Math.sin(f0) * Math.sin(f) + Math.cos(f0) * Math.cos(f) * Math.cos(dl); if (z < 0) return null;
    return [w / 2 + Math.cos(f) * Math.sin(dl) * R / c, h / 2 - (Math.cos(f0) * Math.sin(f) - Math.sin(f0) * Math.cos(f) * Math.cos(dl)) * R / c, z];
  }
  function under(px, py) {
    const { w, h, R, c, lon, lat } = v, x = (px - w / 2) * c / R, y = (h / 2 - py) * c / R, q = x * x + y * y; if (q >= 1) return null;
    const z = Math.sqrt(1 - q), f0 = lat * RAD * c, la = Math.asin(Math.max(-1, Math.min(1, z * Math.sin(f0) + y * Math.cos(f0)))) / c / RAD, dl = Math.atan2(x, z * Math.cos(f0) - y * Math.sin(f0)) / c / RAD;
    return Math.abs(la) > 90 || Math.abs(dl) > 180 ? null : [((lon + dl) % 360 + 360) % 360, la];
  }
  function draw(g, { sheet, fresh, box, tex, sun }) {
    const d = Math.min(2, devicePixelRatio || 1), W = Math.round(v.w * d), H = Math.round(v.h * d); if (on.width !== W || on.height !== H) { on.width = W; on.height = H }
    // While nothing has changed the last picture is used again.
    const now = [W, H, v.R, v.c, v.lon, v.lat, box, sun].join(); if (!fresh && now === drawn) return g.drawImage(on, 0, 0, v.w, v.h); drawn = now;
    gl.viewport(0, 0, W, H);
    if (fresh) { gl.activeTexture(gl.TEXTURE0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB8, 384, 192, 0, gl.RGB, gl.UNSIGNED_BYTE, tex); gl.activeTexture(gl.TEXTURE1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sheet); gl.generateMipmap(gl.TEXTURE_2D) }
    gl.uniform2f(U.size, W, H); gl.uniform1f(U.R, v.R * d); gl.uniform1f(U.c, v.c); gl.uniform1f(U.lon0, v.lon); gl.uniform1f(U.lat0, v.lat); gl.uniform1f(U.dpr, d); gl.uniform1f(U.bare, 0); gl.uniform1f(U.dusk, 0); gl.uniform2f(U.box, ...box); gl.uniform1f(U.sunny, sun ? 1 : 0); gl.uniform3f(U.sun, ...(sun || [1, 0, 0]));
    gl.drawArrays(gl.TRIANGLES, 0, 3); g.drawImage(on, 0, 0, v.w, v.h);
  }
  function room(W, H) { if (on.width < W || on.height < H) { on.width = Math.max(W, on.width); on.height = Math.max(H, on.height) } drawn = '' }
  function ball(g, { x, y, r, lon, lat, tex, sun, sheet = null, keep = false, box = [0, 0], dusk = 0, sharp = Math.min(2, devicePixelRatio || 1) }) {
    const S = Math.ceil(r * 2 * sharp) + 4; room(S, S); gl.viewport(0, 0, S, S); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, S, S);
    if (tex) { gl.activeTexture(gl.TEXTURE0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB8, 384, 192, 0, gl.RGB, gl.UNSIGNED_BYTE, tex) } if (sheet) { gl.activeTexture(gl.TEXTURE1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sheet); gl.generateMipmap(gl.TEXTURE_2D) }
    gl.uniform2f(U.size, S, S); gl.uniform1f(U.R, r * sharp); gl.uniform1f(U.c, 1); gl.uniform1f(U.lon0, lon); gl.uniform1f(U.lat0, lat); gl.uniform1f(U.dpr, sharp); gl.uniform1f(U.bare, sheet || keep ? 0 : 1); gl.uniform1f(U.dusk, dusk); gl.uniform2f(U.box, ...box); gl.uniform1f(U.sunny, sun ? 1 : 0); gl.uniform3f(U.sun, ...(sun || [1, 0, 0]));
    gl.drawArrays(gl.TRIANGLES, 0, 3); gl.disable(gl.SCISSOR_TEST); const q = S / sharp;
    g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip(); g.drawImage(on, 0, on.height - S, S, S, x - q / 2, y - q / 2, q, q); g.restore();
  }
  function sky(g, w, h) {
    const d = Math.min(2, devicePixelRatio || 1), W = Math.round(w * d), H = Math.round(h * d); room(W, H); gl.viewport(0, 0, W, H); gl.uniform2f(U.size, W * 41, H * 41); gl.uniform1f(U.R, 1); gl.uniform1f(U.c, 1); gl.uniform1f(U.dpr, d); // the ball is far off to one side
    gl.drawArrays(gl.TRIANGLES, 0, 3); g.drawImage(on, 0, on.height - H, W, H, 0, 0, w, h);
  }
  return { set, place, under, draw, ball, sky, bend, get dead() { return dead } };
};
// The same answers without WebGL2: no bending, a plain round picture of the land. Space round a planet can then still be seen.
window.Curve.plain = () => {
  const CELL = .9375, RAD = Math.PI / 180; let v = { w: 1, h: 1, k: 1, lon: 0, lat: 0 };
  const far = (lon, l0) => ((lon - l0) % 360 + 540) % 360 - 180, bend = z => { const t = Math.max(0, Math.min(1, Math.log(1 / z) / Math.log(1 / .55))); return Math.max(.004, t * t * (3 - 2 * t)) };
  const place = (lon, lat) => { const x = far(lon, v.lon) / CELL * v.k, y = (v.lat - lat) / CELL * v.k; return Math.hypot(x, y) > v.k / CELL / RAD ? null : [v.w / 2 + x, v.h / 2 + y, 1] };
  const under = (x, y) => { x -= v.w / 2; y -= v.h / 2; const lat = v.lat - y / v.k * CELL; return Math.hypot(x, y) > v.k / CELL / RAD || Math.abs(lat) > 90 ? null : [((v.lon + x / v.k * CELL) % 360 + 360) % 360, lat] };
  function ball(g, { x, y, r, lon, lat, box }) {
    const k = r * CELL * RAD, s = g.createRadialGradient(x - r * .4, y - r * .4, r * .2, x, y, r); s.addColorStop(0, '#0000'); s.addColorStop(1, '#1b0d3c90');
    g.save(); g.beginPath(); g.arc(x, y, r, 0, 2 * Math.PI); g.clip(); g.fillStyle = '#e4deea'; g.fillRect(x - r, y - r, r * 2, r * 2); if (last) g.drawImage(last, x + far(box[0], lon) / CELL * k, y + (lat - box[1]) / CELL * k, 64 * k, 64 * k); g.fillStyle = s; g.fillRect(x - r, y - r, r * 2, r * 2); g.restore();
  }
  let last = null;
  return { bend, place, under, dead: false, set: q => { v = q }, sky() { }, ball(g, q) { if (q.sheet) last = q.sheet; ball(g, q) }, draw(g, { sheet, box }) { last = sheet; g.fillStyle = '#120a1e'; g.fillRect(0, 0, v.w, v.h); ball(g, { x: v.w / 2, y: v.h / 2, r: v.k / CELL / RAD, lon: v.lon, lat: v.lat, box }) } };
};
