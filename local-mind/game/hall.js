// Inside a Liminal space: a building made of the words her address picks. The core (hall.rs) decides the rooms, the walls and
// where she stands; this file shows them, through her eyes and from above, and asks Claude to imagine each room from its words.
//   const hall = Hall({ call, world, sample, may, spent, el, turn, go, dial })      see app.js
//   hall.ready(L)            true when the place she is in can be shown; L is state.her.liminal
//   hall.eyes(g, left, top, size, { p, yaw, pitch, still })        hall.map(g, w, h, { p, yaw, girl, tag, L })
//   hall.card(L)             the words of the room she is in, and the buttons that turn them
window.Hall = ({ call, world, sample, may, spent, el, turn, go, dial, busy }) => {
  const A = window.HALL_ART, D = window.LIMINAL_WORDS, S = A.SIZE, NAMES = D.lists.map(l => l.name), MOST = 20, HOURLY = 12;
  const EFFECT = ['none', 'stretch', 'tilt', 'fog', 'dim', 'water', 'haze', 'sway', 'breathe', 'glint', 'sky', 'dust'], SHINE = { marble: .3, tile: .2, check: .16, terrazzo: .16, metal: .22, stars: .5, panel: .12, mirror: .5 };
  let at = null, looks = [], R = null, dead = false, blink = 0, eyeZ = .56, feel = [0, 0], plan = null, planAt = 0, cam = null, room = 0, stood = 0;
  const imagined = new Map(), asked = new Set(); let calls = [], kept = '[]';

  // ---- what the words look like ----
  const keyOf = p => p.join('.');
  function look(i) {
    const p = at.picks[i], w = p.map((k, l) => D.lists[l].words[k]), theme = p[0] >> 4, [, wall, wc, floor, fc] = w[2], own = imagined.get(keyOf(p)), k = own?.look;
    return {
      key: keyOf(p) + (k ? '+' : ''), theme, high: w[0][2], wall: k?.wall || wall, wc: k?.wall_color || wc, floor: k?.floor || floor, fc: k?.floor_color || fc, light: A.rgb(k?.light_color || w[1][1]).map(v => v / 255), level: w[1][2], flick: w[1][3],
      effect: EFFECT.indexOf(w[5][1]), amount: w[5][2], thing: w[3], sign: k?.sign || w[4][0], trace: w[7], own: k, art: own?.art, name: k?.name || w[0][0], about: k?.about || '',
    };
  }
  function ready(L) {
    if (!L?.inside) { at = null; return false }
    const id = `${world()} ${L.star} ${L.name}`; if (!at || at.id !== id || at.turn !== L.inside.turn) {
      const was = at, old = looks; at = call({ op: 'hall', world: world() }); if (!at) return false;
      at.id = id; looks = at.picks.map((_, i) => look(i)); if (was?.id !== id) cam = null; else if (looks.some((l, i) => l.key !== old[i]?.key)) blink = performance.now();
      plan = null; stood = performance.now();
    }
    const r = L.inside.she_is_in_room; if (r !== room) { room = r; stood = performance.now() }
    return true;
  }

  // ---- through her eyes ----
  const LIGHT = `
const int MOST = ${MOST}; uniform vec4 uL[MOST], uE[MOST], uF[MOST]; uniform sampler2D map; uniform float time; uniform vec2 dims;
float hash(vec2 v) { return fract(sin(dot(v, vec2(127.1, 311.7))) * 43758.5453); }
ivec4 cellAt(ivec2 c) { return c.x < 0 || c.y < 0 || c.x >= int(dims.x) || c.y >= int(dims.y) ? ivec4(1, 0, 0, 0) : ivec4(texelFetch(map, c, 0) * 255. + .5); }
bool solid(int k) { return k == 1 || k == 5 || k == 6; }
float lampOn(vec2 f, int r) { float h = hash(f + float(r)), on = step(h, uL[r].a * 1.25 + .12), k = uE[r].x;
  if (k > .5 && k < 1.5 && hash(f + 9.) > .55) on *= .35 + .65 * step(.25, fract(sin(floor(time * 11.) + h * 90.) * 437.));
  if (k > 1.5) on *= .72 + .28 * sin(time * 1.3 + h * 20.); return on; }
// The lamps hang in a lattice, one in every three cells. Four of them reach any point.
vec3 lit(vec3 p, int r) { vec2 g = p.xy / 3. - .5, f = floor(g); float a = 0.; for (int i = 0; i < 4; i++) { vec2 q = f + vec2(i & 1, i >> 1), d = p.xy - (q * 3. + 1.5); a += lampOn(q, r) * exp(-dot(d, d) * .34); }
  float l = uL[r].a; if (uE[r].y > 3.5 && uE[r].y < 4.5) l *= 1. - uE[r].z * (.5 + .3 * sin(time * .5)); return uL[r].rgb * l * (.3 + 1.05 * a) + uL[r].rgb * .05 + .012; }
vec3 stars(vec3 d) { vec3 c = vec3(.012, .012, .04) + vec3(.10, .05, .2) * pow(max(0., .5 + .5 * sin(d.x * 3. + d.y * 2.3 + d.z * 4.)), 3.); for (int i = 0; i < 2; i++) { vec2 q = vec2(atan(d.y, d.x) * 28., d.z * 34.) * (1. + float(i)), f = floor(q); float h = hash(f + float(i) * 31.); c += step(.86, h) * smoothstep(.16, .0, length(fract(q) - .5 - (vec2(hash(f + 3.), hash(f + 5.)) - .5) * .6)) * vec3(1., .95, .88) * (.4 + .6 * hash(f + 8.)); } return c; }
vec3 haze(vec3 c, float t, int r) { float k = uE[r].y, m = uE[r].z, d = .035 + (k > 2.5 && k < 3.5 ? m * .3 : 0.) + (k > 5.5 && k < 6.5 ? m * .16 : 0.); vec3 f = uL[r].rgb * uL[r].a * (k > 2.5 && k < 3.5 || k > 5.5 && k < 6.5 ? .5 : .1); return mix(c, f, 1. - exp(-t * d)); }
vec3 tone(vec3 c) { c *= 1.25; return pow(c * (1. + c * .12) / (1. + c * .62), vec3(.92)); }
`;
  const VS = '#version 300 es\nin vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }', FS = `#version 300 es
precision highp float; precision highp int; precision highp sampler2DArray; out vec4 o; uniform vec2 size; uniform vec3 eye, f, r, u; uniform float half_, bounce; uniform sampler2DArray skin; uniform float gate[8];
${LIGHT}
float floorOf(int k) { return k == 2 ? .52 : k == 3 ? -.36 : k == 4 ? -.12 : 0.; }
float highOf(int r) { float h = uE[r].w; if (uE[r].y > .5 && uE[r].y < 1.5) h *= 1. + uE[r].z * .5; if (uE[r].y > 7.5 && uE[r].y < 8.5) h *= 1. + .07 * uE[r].z * sin(time * .9); return h; }
vec3 paint(int r, int what, vec2 uv) { return pow(texture(skin, vec3(uv, float(r * 3 + what))).rgb, vec3(1.7)) * .97 + .03; }
// One ray through the building. It gives the color, how far it went, and where a shining floor sent it on.
vec3 trace(vec3 a, vec3 d, int steps, out float t, out vec4 on) {
  on = vec4(0.); ivec2 c = ivec2(floor(a.xy)), go = ivec2(sign(d.xy)); vec2 inv = 1. / max(abs(d.xy), vec2(1e-6)), next = (vec2(greaterThan(d.xy, vec2(0.))) - fract(a.xy) * sign(d.xy)) * inv; next = max(next, 0.);
  t = 0.; ivec4 m = cellAt(c); int rm = m.g; float fl = floorOf(m.r), hi = highOf(rm);
  for (int i = 0; i < steps; i++) {
    float to = min(next.x, next.y), z = a.z + d.z * to; bool side = next.x < next.y;
    if (d.z < 0. && z < fl) {
      t = (fl - a.z) / d.z; vec3 p = a + d * t; vec2 q = fract(p.xy); vec3 L = lit(p, rm); float ao = 1.;
      if (m.r != 2) for (int k = 0; k < 4; k++) { ivec2 n = k == 0 ? ivec2(1, 0) : k == 1 ? ivec2(-1, 0) : k == 2 ? ivec2(0, 1) : ivec2(0, -1); int nk = cellAt(c + n).r; float e = k == 0 ? 1. - q.x : k == 1 ? q.x : k == 2 ? 1. - q.y : q.y; if (solid(nk) || floorOf(nk) > fl + .1) ao *= mix(.45, 1., smoothstep(0., .45, e)); }
      float shine = uF[rm].x; vec3 col;
      if (m.r == 4) { vec2 w = p.xy * 5.; float v = sin(w.x + time * 1.1 + sin(w.y * 1.3 + time * .7) * 1.6) * sin(w.y * 1.1 - time * .9 + sin(w.x * .9) * 1.4); col = mix(paint(rm, 1, p.xy * .5 + v * .012) * vec3(.3, .62, .7), vec3(.75, .95, 1.), .10 + .22 * smoothstep(.72, 1., v)); shine = .45; }
      else col = paint(rm, m.r == 2 ? 0 : 1, p.xy * .5);
      if (uE[rm].y > 4.5 && uE[rm].y < 5.5 && m.r == 0) { float w = smoothstep(.35, .65, .5 + .5 * sin(p.x * 1.3 + sin(p.y * .9) * 2.) * sin(p.y * 1.1 + 2.) + uE[rm].z * .4 - .2); col *= mix(1., .55, w); shine = mix(shine, .6, w); }
      if (m.r == 2) col *= 1.15;
      on = vec4(p, shine); return col * L * ao;
    }
    if (d.z > 0. && z > hi) {
      t = (hi - a.z) / d.z; vec3 p = a + d * t;
      if (uE[rm].y > 9.5 && uE[rm].y < 10.5) return stars(normalize(d)) * (1. + uE[rm].z);
      vec2 lf = floor(p.xy / 3.), e = abs(p.xy - (lf * 3. + 1.5)); float lamp = (1. - smoothstep(.36, .4, e.x)) * (1. - smoothstep(.36, .4, e.y));
      return paint(rm, 2, p.xy * .5) * lit(p, rm) * .72 + uL[rm].rgb * lamp * lampOn(lf, rm) * (.5 + 1.6 * uL[rm].a);
    }
    if (to > 60.) break;
    ivec2 n = c + (side ? ivec2(go.x, 0) : ivec2(0, go.y)); ivec4 q = cellAt(n); vec3 p = a + d * to; float along = side ? (d.x > 0. ? p.y : -p.y) : (d.y > 0. ? -p.x : p.x), nf = floorOf(q.r), nh = highOf(q.g);
    if (solid(q.r) || z < nf || z > nh) {
      t = to; vec3 L = lit(a + d * (to - .02), rm) * (side ? 1. : .86); float up = z - fl, ao = mix(.5, 1., smoothstep(0., .3, up)) * mix(.7, 1., smoothstep(0., .35, hi - z)); vec2 uv = vec2(along * .5, 1. - z * .5); vec3 wall = paint(rm, 0, uv + vec2(0., .5));
      if (uE[rm].y > 7.5 && uE[rm].y < 8.5) wall *= 1. + .25 * uE[rm].z * sin(time * .9 + p.x * 2. + p.y * 2. + z * 3.);
      if (uE[rm].y > 8.5 && uE[rm].y < 9.5) { vec2 g = floor(vec2(along, z) * 14.); float s = hash(g); wall += step(.975, s) * uE[rm].z * pow(.5 + .5 * sin(time * 2. + s * 900.), 8.) * vec3(2., 1.6, .7); }
      float u1 = fract(along);
      if (q.r == 6 && z < min(1.12, hi)) { // a window: a shop at night, a gaming floor, or what is outside
        int th = int(uF[rm].y + .5); vec3 in_; float g = hash(vec2(n));
        if (th == 3) in_ = stars(normalize(d)) * 1.5; else { vec3 hue = th == 2 ? vec3(1., .62, .22) : th == 1 ? vec3(.62, .66, .5) : .55 + .45 * cos(6.28 * (g + vec3(0., .33, .67))); vec2 b = vec2(u1 - d.x * .0, z) - vec2(.5, .42); in_ = hue * (.10 + .5 * exp(-dot(b, b) * 7.)) * (.45 + uL[rm].a); if (th == 2) in_ += hue * step(.8, hash(floor(vec2(along, z) * 9.) + floor(time * 1.5))) * .5; float shelf = step(.94, fract(z * 3.)); in_ *= 1. - .6 * shelf; in_ *= .55 + .45 * hash(floor(vec2(along * 7., z * 3.)) + 4.); }
        float frame = max(step(.965, u1) + step(u1, .035), step(1.06, z) + step(z, .07)); in_ += L * .10 * smoothstep(.0, .5, fract(along + z * .6)) * step(fract(along + z * .6), .5); return mix(in_, wall * L, clamp(frame, 0., 1.));
      }
      if (q.r == 5) { // a gate: an arch with somewhere else in it, brighter the nearer her numbers are to its own
        vec2 b = vec2(u1 - .5, z); float rim = max(abs(b.x) - .34, b.y - .62); if (b.y > .62) rim = length(b - vec2(0., .62)) - .34; float near = gate[clamp(q.b - 1, 0, 7)];
        if (rim < 0.) { float an = atan(b.y - .5, b.x), l = length(b - vec2(0., .5)); float w = sin(an * 3. + l * 16. - time * (1. + near * 2.)) * .5 + .5; vec3 hue = .5 + .5 * cos(6.28 * (float(q.b) * .125 + vec3(.0, .33, .67)) + w); return mix(vec3(.02, .01, .05) + hue * w * .16, hue * (.6 + w) + vec3(1.2, 1.1, 1.3) * smoothstep(.4, .0, l), near); }
        wall = mix(wall, vec3(.75, .6, .3) * (.5 + near), smoothstep(.09, .06, rim)); L += vec3(.7, .5, 1.) * near * .5 * exp(-rim * 4.);
      }
      if (z < .09 && !(z < nf)) wall *= .45;
      if (solid(q.r)) on = vec4(0.); return wall * L * ao;
    }
    c = n; rm = q.g; m = q; fl = nf; hi = nh; if (side) next.x += inv.x; else next.y += inv.y;
  }
  t = 60.; return vec3(.01, .005, .02);
}
void main() {
  vec2 s = (gl_FragCoord.xy / size * 2. - 1.) * half_; vec3 d = f + r * s.x + u * s.y; float t, t2; vec4 on, no; vec3 c = trace(eye, d, 110, t, on); int here = cellAt(ivec2(floor(eye.xy + d.xy * max(0., t - .02)))).g;
  if (on.w > .02 && bounce > .5) { vec3 m = trace(on.xyz + vec3(0., 0., .004), vec3(d.xy, -d.z), 40, t2, no); float fr = on.w * (.35 + .65 * pow(1. - clamp(-d.z / length(d), 0., 1.), 2.)); c = mix(c, m, fr); }
  c = haze(c, t, here); vec2 v = gl_FragCoord.xy / size - .5; c *= 1. - dot(v, v) * .55; c += (hash(gl_FragCoord.xy + fract(time) * 60.) - .5) * .012; o = vec4(tone(max(c, 0.)), 1.); gl_FragDepth = clamp(t / 61., 0., 1.);
}`;
  // The things: flat pictures that turn to face her, in the same light and behind the same walls.
  const VS2 = `#version 300 es
in vec2 p; uniform vec4 spot; uniform vec3 eye, f, r, u; uniform vec2 facing; uniform float half_, z0; out vec2 uv; out vec3 w; out float far;
void main() { uv = vec2(p.x * .5 + .5, .5 - p.y * .5); w = vec3(spot.xy + facing * p.x * spot.w * .5, z0 + (p.y * .5 + .5) * spot.w); vec3 q = w - eye; far = dot(q, f); gl_Position = vec4(dot(q, r) / half_, dot(q, u) / half_, 0., far); }`, FS2 = `#version 300 es
precision highp float; precision highp int; precision highp sampler2DArray; in vec2 uv; in vec3 w; in float far; out vec4 o; uniform sampler2DArray things; uniform float layer, glow; uniform int rm;
${LIGHT}
void main() { vec4 c = texture(things, vec3(uv, layer)); if (c.a < .04) discard; vec3 k = pow(c.rgb / max(c.a, .01), vec3(1.7)) * (lit(w, rm) * 1.05 + glow); o = vec4(tone(haze(k, far, rm)), c.a); gl_FragDepth = clamp((far - .02) / 61., 0., 1.); }`;
  function renderer() {
    const on = document.createElement('canvas'), gl = on.getContext('webgl2', { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!gl) return null;
    on.addEventListener('webglcontextlost', () => { dead = true });
    const build = (v, s) => { const q = gl.createProgram(); for (const [k, t] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, s]]) { const x = gl.createShader(k); gl.shaderSource(x, t); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(x)); gl.attachShader(q, x) } gl.bindAttribLocation(q, 0, 'p'); gl.linkProgram(q); if (!gl.getProgramParameter(q, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(q)); return null } const U = {}; return { q, u: n => U[n] ??= gl.getUniformLocation(q, n) } };
    const walls = build(VS, FS), props = build(VS2, FS2); if (!walls || !props) return null;
    const tri = gl.createBuffer(), quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, tri); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0);
    const map = gl.createTexture(); let skin = null, things = null, room = 0; const drawn = new Map(), any = gl.getExtension('EXT_texture_filter_anisotropic');
    function stack(unit, n, wrap, old) { if (old) gl.deleteTexture(old); const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D_ARRAY, t); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 9, gl.RGBA8, S, S, n); for (const [k, v] of [[gl.TEXTURE_WRAP_S, wrap], [gl.TEXTURE_WRAP_T, wrap], [gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D_ARRAY, k, v); if (any && unit === 1) gl.texParameterf(gl.TEXTURE_2D_ARRAY, any.TEXTURE_MAX_ANISOTROPY_EXT, 8); return t }
    function fill() {
      const n = looks.length; if (n > room) { room = n; skin = stack(1, n * 3, gl.REPEAT, skin); things = stack(2, n * 4, gl.CLAMP_TO_EDGE, things); drawn.clear() }
      let a = false, b = false; const put = (unit, i, key, make) => { const id = unit + ':' + i; if (drawn.get(id) === key) return; drawn.set(id, key); gl.activeTexture(gl.TEXTURE0 + unit); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, unit === 2); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, S, S, 1, gl.RGBA, gl.UNSIGNED_BYTE, make()); if (unit === 1) a = true; else b = true };
      looks.forEach((l, i) => {
        put(1, i * 3, l.wall + l.wc, () => A.wall(l.wall, l.wc)); put(1, i * 3 + 1, l.floor + l.fc, () => A.floor(l.floor, l.fc)); put(1, i * 3 + 2, 'c' + l.theme, () => A.ceiling(l.theme));
        put(2, i * 4, l.art?.thing ? l.key + 't' : l.thing[1] + l.thing[2], () => l.art?.thing || A.thing(l.thing[1], l.thing[2])); put(2, i * 4 + 1, l.trace[1] + l.trace[2], () => A.thing(l.trace[1], l.trace[2]));
        put(2, i * 4 + 2, l.sign + l.theme, () => A.sign(l.sign, l.theme)); put(2, i * 4 + 3, l.art?.picture ? l.key + 'p' : l.sign + l.theme, () => l.art?.picture || A.sign(l.sign, l.theme));
      });
      for (const [yes, unit] of [[a, 1], [b, 2]]) if (yes) { gl.activeTexture(gl.TEXTURE0 + unit); gl.generateMipmap(gl.TEXTURE_2D_ARRAY) }
      const px = new Uint8Array(at.wide * at.tall * 4); for (let i = 0; i < at.grid.length; i++) { px[i * 4] = +at.grid[i]; px[i * 4 + 1] = roomAt(i % at.wide, Math.floor(i / at.wide)) } at.gates.forEach((g, k) => { px[(Math.floor(g.y) * at.wide + Math.floor(g.x)) * 4 + 2] = k + 1 });
      gl.activeTexture(gl.TEXTURE0); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.bindTexture(gl.TEXTURE_2D, map); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, at.wide, at.tall, 0, gl.RGBA, gl.UNSIGNED_BYTE, px); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    }
    let filled = '';
    function draw(W, v) {
      const now = at.id + at.turn + looks.map(l => l.key).join(); if (now !== filled) { filled = now; fill() }
      if (on.width !== W) on.width = on.height = W; gl.viewport(0, 0, W, W); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.disable(gl.BLEND); gl.clear(gl.DEPTH_BUFFER_BIT);
      const L = new Float32Array(MOST * 4), E = new Float32Array(MOST * 4), F = new Float32Array(MOST * 4); looks.forEach((l, i) => { L.set([...l.light.map(x => .16 + .84 * x ** 1.5), (.3 + .72 * l.level) * v.bright], i * 4); E.set([v.still ? 0 : l.flick, l.effect, l.amount, l.high], i * 4); F.set([SHINE[l.floor] || .03, l.theme, 0, 0], i * 4) });
      for (const P of [walls, props]) {
        gl.useProgram(P.q); gl.uniform4fv(P.u('uL'), L); gl.uniform4fv(P.u('uE'), E); gl.uniform4fv(P.u('uF'), F); gl.uniform1i(P.u('map'), 0); gl.uniform1f(P.u('time'), v.time); gl.uniform2f(P.u('dims'), at.wide, at.tall);
        for (const n of ['eye', 'f', 'r', 'u']) gl.uniform3fv(P.u(n), v[n]); gl.uniform1f(P.u('half_'), v.half);
      }
      gl.useProgram(walls.q); gl.uniform1i(walls.u('skin'), 1); gl.uniform2f(walls.u('size'), W, W); gl.uniform1f(walls.u('bounce'), v.bounce); gl.uniform1fv(walls.u('gate'), v.gates); gl.bindBuffer(gl.ARRAY_BUFFER, tri); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.useProgram(props.q); gl.uniform1i(props.u('things'), 2); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
      let sign = [];
      const all = at.spots.map(([x, y, i, what]) => { const l = looks[i]; let second = 0; if (what === 2) { second = sign.includes(i) ? 1 : 0; sign.push(i) } const wide = what === 2 ? .85 : (what ? l.trace[3] : l.thing[3]) * .8; return { x, y, i, layer: i * 4 + (what === 2 ? 2 + second : what), wide, z: what === 2 ? Math.min(l.high - wide, .62) : l.thing[1] === 'balloon' && !what || what === 1 && l.trace[1] === 'balloon' ? .3 : -.012, glow: what === 2 ? .3 : ['screen', 'machine', 'lamp'].includes((what ? l.trace : l.thing)[1]) ? .3 : 0, d: (x - v.eye[0]) * v.f[0] + (y - v.eye[1]) * v.f[1] } }).filter(s => s.d > .15 && s.d < 40).sort((a, b) => b.d - a.d);
      for (const s of all) { const a = Math.atan2(s.y - v.eye[1], s.x - v.eye[0]); gl.uniform4f(props.u('spot'), s.x, s.y, 0, s.wide); gl.uniform2f(props.u('facing'), -Math.sin(a), Math.cos(a)); gl.uniform1f(props.u('z0'), s.z); gl.uniform1f(props.u('layer'), s.layer); gl.uniform1f(props.u('glow'), s.glow); gl.uniform1i(props.u('rm'), s.i); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4) }
      return on;
    }
    return { draw };
  }
  const roomAt = (x, y) => { const a = Math.min(Math.floor(x / at.room) * at.room, at.wide - 1 - at.room), b = Math.min(Math.floor(y / at.room) * at.room, at.tall - 1 - at.room), i = at.corners.findIndex(c => c[0] === a && c[1] === b); return i < 0 ? 0 : i };
  const kindAt = (x, y) => at.grid[Math.floor(y) * at.wide + Math.floor(x)];
  let cost = 0, sharp = 1, eyesAt = 0, walked = 0, last = null;
  function eyes(g, left, top, size, { p, yaw, pitch, L, still }) {
    if (dead || R === false) return false; if (!R) { R = renderer() || false; if (!R) return false }
    const now = performance.now(), dt = Math.min(.1, (now - eyesAt) / 1000); eyesAt = now; const l = looks[room];
    const want = .56 + ({ 3: -.36, 4: -.2 }[kindAt(p[0], p[1])] || 0); eyeZ += (want - eyeZ) * Math.min(1, dt * 7); if (last) walked += Math.min(.3, Math.hypot(p[0] - last[0], p[1] - last[1])); last = p;
    const to = l.effect === 2 ? [l.amount, 0] : l.effect === 7 ? [Math.sin(now / 1900) * l.amount * .07, 0] : l.effect === 1 ? [0, l.amount] : [0, 0]; feel = feel.map((x, i) => x + ((still ? 0 : to[i]) - x) * Math.min(1, dt * 1.5));
    const c = Math.cos(yaw), s = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), roll = feel[0], a = [c * cp, s * cp, sp], b = [-s, c, 0], u = [-c * sp, -s * sp, cp], cr = Math.cos(roll), sr = Math.sin(roll);
    const px = Math.max(160, Math.min(1100, Math.round(size * Math.min(1.5, devicePixelRatio || 1) * sharp))), since = now - blink;
    const pic = R.draw(px, { eye: [p[0], p[1], eyeZ + (still ? 0 : Math.sin(walked * 7) * .012)], f: a, r: b.map((x, i) => x * cr + u[i] * sr), u: u.map((x, i) => x * cr - b[i] * sr), half: Math.tan(40 * Math.PI / 180) * (1 + feel[1] * .3), time: still ? 1 : now / 1000 % 3600, still, bright: !still && since < 420 ? .25 + .75 * Math.abs(Math.sin(since / 60)) * since / 420 : 1, bounce: sharp > .45 ? 1 : 0, gates: new Float32Array(L.door_distances.map(d => Math.max(0, Math.min(1, (14 - d) / 12)))) });
    g.fillStyle = '#000'; g.fillRect(left, top, size, size); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(pic, left, top, size, size);
    if (l.effect === 11 && !still) { g.save(); g.beginPath(); g.rect(left, top, size, size); g.clip(); g.fillStyle = '#ffffff'; for (let i = 0; i < 46 * l.amount; i++) { const q = i * 97.3, x = ((Math.sin(q) * .5 + .5) * 1.3 + now / 90000 * (1 + i % 3) - yaw * .5) % 1, y = ((Math.cos(q * 1.7) * .5 + .5) + now / 60000 * (1 + i % 4)) % 1; g.globalAlpha = .12 + (i % 5) * .07; g.beginPath(); g.arc(left + ((x + 1) % 1) * size, top + y * size, size * (.0012 + (i % 4) * .0009), 0, 7); g.fill() } g.restore() }
    // Slower computers get a softer picture rather than a slower one.
    cost += (dt * 1000 - cost) * .06; if (cost > 45 && sharp > .4) { sharp *= .85; cost = 25 } else if (cost < 18 && sharp < 1) { sharp = Math.min(1, sharp * 1.05); cost = 22 }
    return true;
  }

  // ---- from above ----
  const CELL = 16;
  function paintPlan() {
    const c = document.createElement('canvas'); c.width = at.wide * CELL; c.height = at.tall * CELL; const g = c.getContext('2d');
    at.corners.forEach(([x, y], i) => {
      const l = looks[i], n = at.room, w = n * CELL, t = A.floor(l.floor, l.fc); for (let b = 0; b < n; b += 4) for (let a = 0; a < n; a += 4) g.drawImage(t, (x + a) * CELL, (y + b) * CELL, 4 * CELL, 4 * CELL);
      g.fillStyle = `rgba(${l.light.map(v => Math.round(v * 90))},${.62 - l.level * .4})`; g.fillRect(x * CELL, y * CELL, w + CELL, w + CELL);
    });
    for (let i = 0; i < at.grid.length; i++) {
      const k = +at.grid[i], x = i % at.wide, y = (i - x) / at.wide, l = looks[roomAt(x, y)], X = x * CELL, Y = y * CELL; if (!k) continue;
      const deep = (dx, dy) => at.grid[(y + dy) * at.wide + x + dx] === '1';
      if (k === 1 || k === 5) { const buried = [[1, 0], [-1, 0], [0, 1], [0, -1]].every(([a, b]) => x + a < 0 || y + b < 0 || x + a >= at.wide || y + b >= at.tall || deep(a, b)); g.fillStyle = buried ? '#1a1124' : l.wc; g.fillRect(X, Y, CELL + .5, CELL + .5); if (!buried) { g.fillStyle = '#ffffff40'; g.fillRect(X, Y, CELL, 2); g.fillStyle = '#120a1c70'; g.fillRect(X, Y + CELL - 3, CELL, 3) } }
      if (k === 6) { g.fillStyle = '#26304a'; g.fillRect(X, Y, CELL + .5, CELL + .5); g.fillStyle = `rgb(${l.light.map(v => Math.round(v * 220))})`; g.fillRect(X + 1, Y + CELL / 2 - 2, CELL - 2, 4) }
      if (k === 2) { g.fillStyle = l.wc; g.fillRect(X, Y, CELL + .5, CELL + .5); g.fillStyle = '#ffffff30'; g.fillRect(X, Y, CELL + .5, CELL + .5); g.fillStyle = '#120a1c50'; g.fillRect(X, Y + CELL - 2, CELL, 2) }
      if (k === 3) { g.fillStyle = '#120a1c66'; g.fillRect(X, Y, CELL + .5, CELL + .5) }
      if (k === 4) { g.fillStyle = '#3fa9c4c8'; g.fillRect(X, Y, CELL + .5, CELL + .5); g.fillStyle = '#ffffff50'; if ((x * 7 + y * 5) % 4 === 0) g.fillRect(X + 3, Y + 6, 9, 1.5) }
    }
    for (const [x, y, i, what] of at.spots) { const l = looks[i]; if (what === 2) continue; const q = what ? l.trace : l.thing, s = Math.max(.6, q[3]) * CELL * 1.35; g.drawImage(!what && l.art?.thing || A.thing(q[1], q[2]), x * CELL - s / 2, y * CELL - s * .62, s, s) }
    return c;
  }
  function map(g, W, H, { p, yaw, girl, tag, L }) {
    const now = performance.now(); if (!plan || plan.turn !== at.turn + looks.map(l => l.own ? 1 : 0).join('')) if (!plan || now - planAt > 350) { plan = paintPlan(); plan.turn = at.turn + looks.map(l => l.own ? 1 : 0).join(''); planAt = now }
    const side = !box.hidden && open && innerWidth > 760 ? box.offsetWidth * W / Math.max(1, document.getElementById('main').offsetWidth) + 20 : 0, mid = (W - side) / 2; // the words keep the right side
    const fit = Math.min((W - side) / (at.wide + 5), (H - 90) / (at.tall + 5)), k = Math.max(fit, 13), hold = (v, half, all) => all * k <= half * 2 - 60 ? all / 2 : Math.max(half / k - 3, Math.min(all - half / k + 3, v)), c = [hold(p[0], mid, at.wide), hold(p[1], H / 2, at.tall)];
    cam = cam ? cam.map((v, i) => v + (c[i] - v) * .12) : c; const X = x => mid + (x - cam[0]) * k, Y = y => H / 2 + (y - cam[1]) * k; at.where = [X(0), Y(0), k];
    g.fillStyle = '#1a1124'; g.fillRect(0, 0, W, H); g.imageSmoothingEnabled = true; g.drawImage(plan, X(0), Y(0), at.wide * k, at.tall * k);
    // Her lamp of attention: what is far from her is a little darker.
    const f = g.createRadialGradient(X(p[0]), Y(p[1]), k * 3, X(p[0]), Y(p[1]), k * 17); f.addColorStop(0, '#1a112400'); f.addColorStop(1, '#1a112480'); g.fillStyle = f; g.fillRect(0, 0, W, H);
    at.gates.forEach((q, i) => { const d = L.door_distances[i], near = Math.max(0, Math.min(1, (14 - d) / 12)), x = X(q.x), y = Y(q.y), s = k * .95, open = d <= L.opens_within; g.save(); g.shadowColor = '#c9a6ff'; g.shadowBlur = 8 + near * 26; g.fillStyle = open ? '#fff7ff' : `hsl(${(i * 45 + 250) % 360} 70% ${46 + near * 34}%)`; g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x - s / 2, y + s * .6); g.lineTo(x - s / 2, y - s * .1); g.arc(x, y - s * .1, s / 2, Math.PI, 0); g.lineTo(x + s / 2, y + s * .6); g.closePath(); g.fill(); g.stroke(); g.restore() });
    g.save(); g.translate(X(p[0]), Y(p[1])); g.rotate(yaw); g.fillStyle = '#fff7c940'; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, k * 3.2, -.62, .62); g.fill(); g.restore(); girl(g, X(p[0]), Y(p[1]), Math.max(1, Math.min(1.7, k / 15)));
    const G = L.inside.at_gate; at.gates.forEach((q, i) => { const d = L.door_distances[i]; if (G?.gate === i || at.gates.length * at.picks.length < 9) tag(g, d <= L.opens_within ? `Gate ${i}, open` : G?.gate === i ? `Gate ${i}, opens in ${wait(G.seconds_left)}` : `Gate ${i}`, X(q.x) + k * .8, Y(q.y) + 5, W) });
  }
  const wait = s => s < 90 ? `${s} s` : `${Math.round(s / 60)} min`;
  // A click on the plan sends her there.
  function click(x, y) {
    if (!at?.where) return; const [a, b, k] = at.where, X = (x - a) / k, Y = (y - b) / k; if (X < 0 || Y < 0 || X >= at.wide || Y >= at.tall) return;
    const near = at.gates.findIndex(g => Math.hypot(g.x - X, g.y - Y) < 1.1); go([near >= 0 ? { do: 'walk', gate: near } : { do: 'walk', x: +X.toFixed(1), y: +Y.toFixed(1) }]);
  }

  // ---- the words of this room ----
  const box = document.getElementById('hallcard'); let shown = '', open = innerWidth > 760 && innerHeight > 640, holding = 0;
  const cap = t => t[0].toUpperCase() + t.slice(1), SAYS = { place: 'Place', light: 'Light', surface: 'Made of', thing: 'Thing', sign: 'Sign', wrong: 'Wrong', sound: 'Sound', trace: 'Left behind' };
  function card(L) {
    const on = !!(at && L?.inside); box.hidden = !on; if (!on) { shown = ''; return } if (holding && performance.now() - holding < 160) return;
    const l = looks[room], key = [at.id, at.turn, room, dial(), l.key, open, L.address.slice(room * 8, room * 8 + 8).map(Math.round), wishing].join(); if (key === shown) return; shown = key; holding = performance.now();
    const had = box.contains(document.activeElement) ? document.activeElement.dataset.k : null, head = el('button', null, 'head'); head.dataset.k = 'head'; head.setAttribute('aria-expanded', open); head.append(el('b', cap(l.name)), el('small', l.own ? 'Imagined by Claude' : wishing === keyOf(at.picks[room]) ? 'Claude is imagining it' : at.picks.length > 1 ? `Room ${room + 1} of ${at.picks.length}` : '')); head.onclick = () => { open = !open; shown = ''; card(L) };
    const out = [head]; if (open) {
      if (l.about) out.push(el('p', l.about)); const list = el('div', null, 'words');
      NAMES.forEach((n, i) => {
        const k = room * 8 + i, own = k < at.numbers, b = el('button', null, own && dial() === k ? 'on' : ''); b.dataset.k = i; b.disabled = !own; b.append(el('i', own ? Math.round(L.address[k]) : '·'), el('span', SAYS[n]), el('b', D.lists[i].words[at.picks[room][i]][0])); b.title = own ? `Number ${k} of the address` : 'This belongs to the space itself and does not change'; b.setAttribute('aria-pressed', own && dial() === k); b.onclick = () => { turn.pick(k); shown = ''; card(L) }; list.append(b);
        if (own && dial() === k) { const row = el('div', null, 'row turn'); for (const [t, d, a] of [['−', -1, 'Turn this number down'], ['+', 1, 'Turn this number up']]) { const q = el('button', t); q.dataset.k = i + t; q.setAttribute('aria-label', a); q.onpointerdown = e => { e.preventDefault(); turn.hold(d); const up = () => { turn.hold(0); removeEventListener('pointerup', up); removeEventListener('pointercancel', up) }; addEventListener('pointerup', up); addEventListener('pointercancel', up) }; q.onclick = e => { if (e.detail === 0) turn.step(d) }; row.append(q) } row.append(el('span', 'Hold, or Q and E')); list.append(row) }
      }); out.push(list);
    }
    box.replaceChildren(...out); if (had) box.querySelector(`[data-k="${had}"]`)?.focus();
  }

  // ---- Claude imagines the room from its words ----
  let wishing = '';
  const COLOR = /^#[0-9a-f]{6}$/i, text = (v, n) => typeof v === 'string' && v.trim().length > 1 && v.length <= n;
  function prompt(i) {
    const p = at.picks[i], own = NAMES.map((n, l) => `${D.lists[l].says}: ${D.lists[l].words[p[l]][0]}`);
    return `You imagine one room of a Liminal space in Astral Gal, a game about a girl called Daughter who walks through dream buildings. The space's address is a vector of numbers. Each number picked one of these words, and together they say what the room is about:

${own.join('\n')}

It is a room of the kind "${D.themes[p[0] >> 4]}", and it may lean toward the others: ${[...new Set(p.map(k => D.themes[k >> 4]))].join(', ')}.

Find the one idea that joins all of the words, and make the room out of it. It should feel like a place seen in a dream: familiar, empty and a little wrong. It may be dark, sad or uncanny. Nobody is hurt in it, there is no blood, and no real person, brand or logo.

Reply with one JSON object only:
"name": what the room is called, at most 5 words
"about": what this place is about, in one or two plain sentences, at most 220 characters
"wall" and "floor": one each of ${A.PATTERNS.join(', ')}
"wall_color", "floor_color", "light_color": each like "#a0b1c2"
"sign": what the sign there says, at most 40 characters
"thing": a drawing of the thing that stands in the room, as SVG text with viewBox="0 0 100 100". Clear background, the thing fills the height and stands on the lower edge. Flat shapes with some shading, at most 2,500 characters
"picture": a picture that hangs in the room, as SVG text with viewBox="0 0 100 100", filling the whole square, at most 2,500 characters. It shows what the room is about, or this very room from somewhere else
In the SVG use only svg, g, defs, linearGradient, radialGradient, stop, path, rect, circle, ellipse, line, polyline, polygon and text, with no links, images, styles or scripts.`;
  }
  const TAGS = new Set(['svg', 'g', 'defs', 'linearGradient', 'radialGradient', 'stop', 'path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon', 'text', 'tspan']);
  // Only plain shapes come through. It is shown as a picture, never put into the page itself.
  function clean(t) {
    if (typeof t !== 'string' || t.length > 9000) return null; const d = new DOMParser().parseFromString(t.trim(), 'image/svg+xml'), root = d.documentElement; if (root.nodeName !== 'svg' || d.querySelector('parsererror')) return null;
    for (const e of [root, ...root.querySelectorAll('*')]) { if (!TAGS.has(e.nodeName)) { if (e === root) return null; e.remove(); continue } for (const a of [...e.attributes]) if (/^on|href|^style$/i.test(a.name) || /url\((?!\s*['"]?#)|javascript:|data:/i.test(a.value)) e.removeAttribute(a.name) }
    root.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); if (!root.getAttribute('viewBox')) root.setAttribute('viewBox', '0 0 100 100'); root.setAttribute('width', 256); root.setAttribute('height', 256); return new XMLSerializer().serializeToString(root);
  }
  function check(r) {
    if (!r || !text(r.name, 60) || !text(r.about, 400)) return null; const o = { name: r.name.trim(), about: r.about.trim() };
    for (const k of ['wall', 'floor']) if (A.PATTERNS.includes(r[k])) o[k] = r[k]; for (const k of ['wall_color', 'floor_color', 'light_color']) if (COLOR.test(r[k])) o[k] = r[k].toLowerCase(); if (text(r.sign, 60)) o.sign = r.sign.trim().toUpperCase();
    for (const k of ['thing', 'picture']) { const s = clean(r[k]); if (s) o[k] = s } return o;
  }
  const picture = (svg, framed) => new Promise(ok => { const i = new Image(); i.onload = () => { try { ok(A.drawing(i, framed)) } catch { ok(null) } }; i.onerror = () => ok(null); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg) });
  async function keep(key, own) { const [thing, pic] = await Promise.all([own.thing && picture(own.thing, false), own.picture && picture(own.picture, true)]); imagined.delete(key); imagined.set(key, { look: own, art: { thing, picture: pic } }); while (imagined.size > 150) imagined.delete(imagined.keys().next().value); if (at) { looks = at.picks.map((_, i) => look(i)); plan = null; shown = '' } }
  // Asked for once she has stood in a room for a moment and its words have come to rest.
  async function imagine() {
    if (!at || wishing || performance.now() - stood < 2500 || busy()) return; const i = room, key = keyOf(at.picks[i]); if (imagined.has(key) || asked.has(key)) return;
    calls = calls.filter(t => Date.now() - t < 36e5); if (calls.length >= HOURLY || !may()) return; asked.add(key); wishing = key; const words = prompt(i);
    try { const ask = await sample(); if (!ask) return; calls.push(Date.now()); spent(); const o = check(await ask.json(words, { cache: false })); if (o) { await keep(key, o); kept = JSON.stringify([...imagined].map(([k, v]) => [k, v.look])); if (at && keyOf(at.picks[room]) === key) blink = performance.now() } } catch (e) { console.warn('A room was not imagined:', e?.code || e?.message || e); if (e?.code === 'rate_limited') setTimeout(() => asked.delete(key), 60000) } finally { wishing = ''; shown = '' }
  }
  return {
    ready, eyes, map, card, click, imagine, prompt: () => at && prompt(room), room: () => room, name: () => at ? cap(looks[room].name) : '',
    told: () => at && looks[room].own ? { how_this_room_looks_to_you: { name: looks[room].name, about: looks[room].about } } : {},
    text: () => kept,
    async read(t) { kept = t; try { for (const [k, l] of JSON.parse(t)) if (/^[\d.]+$/.test(k)) { const o = check(l); if (o) await keep(k, o) } } catch (e) { console.warn(e) } },
  };
};
