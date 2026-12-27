// The star as a burning ball: a boiling face, and flames that rise from its edge and break off.
//   const f = Flame()                                null if the browser cannot draw it
//   f.draw(g, { x, y, r, w, h, color, time })        color: [r, g, b] from 0 to 255; time in seconds; only the part inside w by h is drawn
window.Flame = () => {
  const on = document.createElement('canvas'), gl = on.getContext('webgl2', { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!gl) return null;
  const VS = '#version 300 es\nin vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }', FS = `#version 300 es
precision highp float; out vec4 o; uniform vec2 from; uniform float scale, time; uniform vec3 tint;
float hash(vec3 p) { p = fract(p * .3183099 + vec3(.1, .17, .13)); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float fbm(vec3 p) { float a = .5, s = 0.; for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + 7.1; a *= .5; } return s; }
void main() {
  vec2 p = from + gl_FragCoord.xy * scale; float d = length(p), t = time; vec3 hot = mix(vec3(1., .97, .86), tint, .12), cool = tint * tint * vec3(1., .5, .4);
  vec3 col = vec3(0.);
  if (d < 1.) { // the face: bright cells between darker seams, drifting and boiling
    float z = sqrt(1. - d * d), a = t * .035; vec3 n = vec3(p, z); n.xz = mat2(cos(a), -sin(a), sin(a), cos(a)) * n.xz;
    float w = fbm(n * 2.6 + vec3(0., 0., t * .09)), f = fbm(n * 5.2 + w * 2.6 + vec3(t * .06, -t * .11, 0.)), seam = 1. - abs(f * 2. - .95);
    float heat = clamp(.18 + f * .95 + pow(max(0., seam), 5.) * .25 - pow(1. - z, 2.2) * .38, 0., 1.);
    col = heat < .5 ? mix(cool, tint, heat * 2.) : mix(tint, hot, heat * 2. - 1.);
    col *= smoothstep(1., .985, d);
  }
  // The flames: noise that streams outward, thinner the higher it is, longer in some places than in others.
  vec2 dir = p / max(d, 1e-4); float up = max(0., d - .97), long_ = .2 + .62 * pow(noise(vec3(dir * 1.7, t * .1)), 1.6);
  vec2 bent = dir + vec2(-dir.y, dir.x) * (noise(vec3(dir * 2.2, up * 2. - t * .22)) - .5) * up * 1.7;
  float tongue = fbm(vec3(bent * 4.6, up * 2.7 - t * .5)), lick = clamp(tongue * 1.75 - .12 - up / long_, 0., 1.) * smoothstep(.93, 1., d);
  vec3 fire = lick < .4 ? cool * lick * 2.5 : lick < .75 ? mix(cool, tint, (lick - .4) / .35) : mix(tint, hot, (lick - .75) * 2.6);
  col = max(col, fire) + tint * .3 * exp(-up * 3.4) * smoothstep(.96, 1.02, d) * smoothstep(1.95, 1.25, d);
  o = vec4(col, 1.);
}`;
  const make = (kind, text) => { const s = gl.createShader(kind); gl.shaderSource(s, text); gl.compileShader(s); return s }, prog = gl.createProgram();
  gl.attachShader(prog, make(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, make(gl.FRAGMENT_SHADER, FS)); gl.bindAttribLocation(prog, 0, 'p'); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(prog)); return null }
  gl.useProgram(prog); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const U = {}; for (const n of ['from', 'scale', 'time', 'tint']) U[n] = gl.getUniformLocation(prog, n);
  const REACH = 1.95, MOST = 260000; let dead = false, last = null; on.addEventListener('webglcontextlost', () => { dead = true });
  function draw(g, { x, y, r, w, h, color, time }) {
    if (dead) return false; const x0 = Math.max(0, x - r * REACH), y0 = Math.max(0, y - r * REACH), x1 = Math.min(w, x + r * REACH), y1 = Math.min(h, y + r * REACH), W = x1 - x0, H = y1 - y0; if (W < 1 || H < 1) return true;
    const sharp = Math.min(Math.min(2, devicePixelRatio || 1), Math.sqrt(MOST / (W * H))), cw = Math.max(1, Math.round(W * sharp)), ch = Math.max(1, Math.round(H * sharp)), now = [cw, ch, x, y, r, Math.floor(time * 30), color].join(); // thirty pictures a second are enough
    if (now !== last) {
      last = now; if (on.width < cw || on.height < ch) { on.width = Math.max(on.width, cw); on.height = Math.max(on.height, ch) } gl.viewport(0, 0, cw, ch);
      gl.uniform2f(U.from, (x0 - x) / r, (y - y1) / r); gl.uniform1f(U.scale, 1 / sharp / r); gl.uniform1f(U.time, time % 3600); gl.uniform3f(U.tint, ...color.map(c => c / 255)); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, cw, ch); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.disable(gl.SCISSOR_TEST);
    }
    g.save(); g.fillStyle = '#120a1e'; g.beginPath(); g.arc(x, y, r * .985, 0, 2 * Math.PI); g.fill(); g.globalCompositeOperation = 'lighter'; g.drawImage(on, 0, on.height - ch, cw, ch, x0, y0, W, H); g.restore(); return true;
  }
  return { draw };
};
