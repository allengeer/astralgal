//! What Daughter sees from where she is. She sees by her own signal: a thing is
//! lit if her signal on the chosen channel reaches it, and is brighter the
//! stronger the signal is there. Creatures also shine with their own biofields.
use crate::genetics::Rng;
use crate::orbits::{beside, gap, of_creature, of_thing};
use crate::smooth::{Ground, Met};
use crate::world::*;

pub const SEEN: usize = 6; // numbers for each creature in `seen`: id, species, x, y, z from her eyes (z up), light

#[derive(Default)]
pub struct Eyes {
    pub ground: Ground,
    pub light: Vec<f32>, // 0 is black, 1 the brightest
    pub far: Vec<f32>,   // distance to the first solid thing on each ray
    pub seen: Vec<f32>,
    pub light3: Vec<f32>, // the same light in each of the bands she is tuned to
    pub lit3: Vec<f32>,   // and on each creature; below 0 where it is hidden in that band
}

/// Brightness from an amplitude's logarithm. Zero at the edge of hearing.
fn bright(ln: f32) -> f32 {
    if ln > 0.0 { ln / (ln + 1.2) } else { 0.0 }
}
/// A steady random number from 0 to 1 for a spot.
pub(crate) fn grain(a: i32, b: i32, c: i32) -> f32 {
    Rng::new((a as u64) << 40 ^ (b as u64 & 0xfffff) << 20 ^ (c as u64 & 0xfffff)).f()
}

impl Eyes {
    /// `yaw` turns from +x to +y, `pitch` looks up, `half` is the tangent of half the angle of view.
    pub fn look(&mut self, w: &World, r: &Rules, yaw: f32, pitch: f32, half: f32, hz: u8) {
        let wide = w.her.dots() as usize * 8; // one ray for each dot of her retina
        self.light.clear();
        self.light.resize(wide * wide, 0.0);
        self.far.clear();
        self.far.resize(wide * wide, 1e9);
        self.seen.clear();
        let Some(at) = w.her.at() else { return }; // a Liminal space has no light to follow
        let t = w.time();
        let loud = w.her.amplitude(t).ln();
        let lamp = if w.her.has("light", t) { w.her.boosts.iter().filter(|b| b.what == "light").map(|b| b.add).fold(0.0, f32::max) } else { 0.0 };
        // Night is dark but never black: her own signal still lights a little.
        let day = if at.space { 1.0 } else if crate::living::cave(w.airless, &w.grid, cell(at.p)) { 0.4 } else { w.daylight(at.p).powf(0.45) };
        let (sy, cy, sp, cp) = (yaw.sin(), yaw.cos(), pitch.sin(), pitch.cos());
        let (front, right, up) = ([cy * cp, sy * cp, sp], [-sy, cy, 0.0], [-cy * sp, -sy * sp, cp]);
        self.ground.fit(&w.grid);
        let g = &self.ground;
        paint(wide, &mut self.far, |x, y| {
            let (u, v) = (x / wide as f32 * 2.0 - 1.0, 1.0 - y / wide as f32 * 2.0);
            let d = [0, 1, 2].map(|k| front[k] + (right[k] * u + up[k] * v) * half);
            let n = (d[0] * d[0] + d[1] * d[1] + d[2] * d[2]).sqrt();
            let d = d.map(|x| x / n);
            let (light, far) = if at.space { orbit_ray(w, r, g, d, loud, hz) } else { map_ray(w, r, g, at.p, d, loud, hz, lamp) };
            ([light * if far > lamp { day } else { 1.0 }], far)
        }, |i, [light]| self.light[i] = light);
        // In Space `dist` knows only heights. What is truly far away there is darker by the way between.
        let (size, round) = (r.guess("body_radius_seen"), (w.her.turned, at.p[2]));
        let dark = |to: P, d: f32| if at.space { (gap(to) - d).max(0.0) / r.fade(0, hz) } else { 0.0 };
        for c in w.all.iter().filter(|c| c.iron > 0 && !c.hers && dist(c.at(), at) < 64.0) {
            let to = if at.space { beside(size, round, of_creature(c.id), c.p[2], t) } else { [c.p[0] - at.p[0], c.p[1] - at.p[1], at.p[2] - c.p[2]] };
            let less = dark(to, dist(c.at(), at));
            let way = w.way(r, at, c.at(), hz);
            let glow = r.species[c.sp as usize].channels.iter().map(|&h| w.bio(r, c, at, h)).fold(0.0, f32::max);
            let light = bright(loud + way.gain.ln() - way.loss - less).max(bright(glow.max(1e-9).ln() - less));
            if light <= 0.0 {
                continue;
            }
            self.seen.extend([c.id as f32, c.sp as f32, to[0], to[1], to[2], light]);
        }
        // Things hum, so they shine a little too. Their kind is a number from 1000 on, by their first fundamental.
        for (x, p) in w.things.iter().filter(|x| x.1.space == at.space && dist(x.1, at) < 64.0) {
            let f = x.first().unwrap_or(0);
            let to = if at.space { beside(size, round, of_thing(x.id), p.p[2], t) } else { [p.p[0] - at.p[0], p.p[1] - at.p[1], at.p[2] - p.p[2]] };
            let less = dark(to, dist(*p, at));
            let hum = if x.book > 0 || x.custom.is_some() { 0.0 } else { w.sent(r, *p, at, r.kinds.amp, r.kinds.base[f as usize].hz) };
            let way = w.way(r, at, *p, hz);
            let light = bright(loud + way.gain.ln() - way.loss - less).max(bright(hum.max(1e-9).ln() - less)).max(if dist(*p, at) + if at.space { gap(to) } else { 0.0 } <= lamp { 0.85 } else { 0.0 });
            if light > 0.0 {
                self.seen.extend([x.id as f32, if x.custom.is_some() { 4000.0 } else if x.book > 0 { 1999.0 + x.book as f32 } else { 1000.0 + x.made.map_or(f as f32, |m| 100.0 + m as f32) }, to[0], to[1], to[2], light]);
            }
        }
    }
}

/// Work out every dot of a picture. `ray` takes a spot in dots, and gives the light there and how far it came.
/// Every fourth dot has a ray of its own. A dot between them is mixed from its neighbours where they agree, and has
/// its own ray where they do not. Dots on an outline get two more, so that outlines do not run in steps.
pub(crate) fn paint<const K: usize>(wide: usize, far: &mut Vec<f32>, ray: impl Fn(f32, f32) -> ([f32; K], f32), mut put: impl FnMut(usize, [f32; K])) {
    let mut light = vec![[0.0f32; K]; wide * wide];
    far.clear();
    far.resize(wide * wide, 1e9);
    const FIRST: usize = 4;
    for y in (0..wide).step_by(FIRST) {
        for x in (0..wide).step_by(FIRST) { (light[y * wide + x], far[y * wide + x]) = ray(x as f32 + 0.5, y as f32 + 0.5) }
    }
    let mut gap = FIRST;
    while gap > 1 {
        let h = gap / 2;
        for y in (0..wide).step_by(h) {
            let odd = y % gap != 0;
            for x in (if odd { 0 } else { h }..wide).step_by(if odd { h } else { gap }) {
                let i = y * wide + x;
                let (dx, dy) = (if x % gap != 0 { h } else { 0 }, if odd { h * wide } else { 0 });
                let mixed = (dx == 0 || x + h < wide) && (dy == 0 || y + h < wide) && {
                    let by = [i - dy - dx, i - dy + dx, i + dy - dx, i + dy + dx];
                    let (lo, hi) = by.iter().fold((f32::MAX, 0.0f32), |a, j| (a.0.min(far[*j]), a.1.max(far[*j])));
                    hi <= lo * 1.35 && (0..K).all(|k| {
                        let (lo, hi) = by.iter().fold((f32::MAX, f32::MIN), |a, j| (a.0.min(light[*j][k]), a.1.max(light[*j][k])));
                        hi - lo < 0.06
                    }) && {
                        light[i] = std::array::from_fn(|k| by.iter().map(|j| light[*j][k]).sum::<f32>() / 4.0);
                        far[i] = 4.0 / by.iter().map(|j| 1.0 / far[*j].max(1e-3)).sum::<f32>();
                        true
                    }
                };
                if !mixed { (light[i], far[i]) = ray(x as f32 + 0.5, y as f32 + 0.5) }
            }
        }
        gap = h;
    }
    let edge = |i: usize, j: usize| { let (a, b) = (far[i].min(far[j]), far[i].max(far[j])); (b - a > 0.6 && b > a * 1.5) || (0..K).any(|k| (light[i][k] - light[j][k]).abs() > 0.2) };
    for y in 0..wide {
        for x in 0..wide {
            let i = y * wide + x;
            let mut l = light[i];
            if (x > 0 && edge(i, i - 1)) || (x + 1 < wide && edge(i, i + 1)) || (y > 0 && edge(i, i - wide)) || (y + 1 < wide && edge(i, i + wide)) {
                for (a, b) in [(0.2, 0.25), (0.8, 0.75)] { let more = ray(x as f32 + a, y as f32 + b).0; for k in 0..K { l[k] += more[k] } }
                l = l.map(|v| v / 3.0);
            }
            put(i, l);
        }
    }
}

/// Follow one ray over the smooth land until it meets something solid or her signal has faded.
fn map_ray(w: &World, r: &Rules, g: &Ground, eye: P, look: [f32; 3], loud: f32, hz: u8, lamp: f32) -> (f32, f32) {
    let d = [look[0], look[1], -look[2]]; // depth grows downward
    let dark = w.her.stat("dark_vision").0; // farther where the water takes the light
    let (mut left, mut light, mut through, mut far) = (loud, 0.0f32, 1.0f32, 1e9f32);
    let mut z = w.grid[cell(eye)];
    let on = |t: f32| [0, 1, 2].map(|j| eye[j] + d[j] * t);
    let mut lost = [0.0f32; 8]; // what one cell of each zone takes from her signal, once it is asked for
    let shine = |left: f32, t: f32| if t <= lamp { bright(left).max(0.85) } else { bright(left) };
    g.follow(eye, d, 1e9, |met| {
        match met {
            Met::Clear { t0, t1, zone } => {
                // What the edge between two kinds of air takes would draw a straight wall in the open, so only water counts.
                if zone != z { if zone >= 6 || z >= 6 { left += r.passes(z, zone).ln() } z = zone }
                let one = &mut lost[zone as usize];
                if *one == 0.0 { *one = 1.0 / r.fade(zone, hz) / if matches!(zone, 6 | 7) { dark } else { w.sky.air.vision } }
                left -= (t1 - t0) * *one;
                return left > 0.0 || t1 <= lamp;
            }
            Met::Leaves { t, thick, shade } => {
                let lit = shine(left, t);
                light += through * thick * lit * 0.6 * shade;
                through *= 1.0 - thick;
                if through < 0.1 { far = t; return false }
            }
            Met::Water { t, up, .. } => {
                // Long low waves on the face of the water.
                let p = on(t);
                let s = w.time() as f32 * 0.35;
                let wave = g.soft([p[0] * 0.7 + s, p[1] * 1.1, s * 0.6]) * 0.6 + g.soft([p[0] * 2.3 - s, p[1] * 3.1, s]) * 0.4 / (1.0 + t * 0.05);
                let crest = ((wave - 0.42) * 3.0).clamp(0.0, 1.0);
                let skin = (0.1 + 0.3 * crest * crest) * (0.4 + 0.6 * up);
                let lit = shine(left, t);
                light += through * (lit * skin + 0.5 * passing(w, r, At { space: false, p }, lit));
                through *= 1.0 - skin;
            }
            Met::Solid { t, n, zone, cell: c, .. } => {
                let p = on(t);
                let lit = shine(left, t);
                let wave = passing(w, r, At { space: false, p }, lit);
                // Her light comes from where she is, so what faces her is brightest, and a little falls from above.
                let (m, high) = if zone == ROCK { g.relief(p, n, t) } else { (n, 0.5) };
                let facing = |n: P| -(n[0] * d[0] + n[1] * d[1] + n[2] * d[2]).min(0.0);
                let above = (0.45 * m[0] + 0.3 * m[1] - 0.84 * m[2]).max(0.0);
                // Where the land turns away from her its edge glows, so hills stand out from what is behind them.
                let rim = (1.0 - facing(n)).powi(4) * (1.0 - n[2].abs()).max(0.15);
                let shape = 0.12 + 0.3 * facing(m) + 0.62 * above * above + 0.35 * rim;
                let v = if zone == PORTAL {
                    let own = bright(r.hum.1.ln() - (loud - left) / (hz as f32 / r.hum.0 as f32).sqrt());
                    // It hums, so it shines by itself, in rings that spread from the middle of the whole gate.
                    let gate = w.portals.iter().find(|q| q.cells.contains(&c));
                    let mid = gate.map_or(p, |q| [0, 1, 2].map(|j| q.cells.iter().map(|c| center(*c)[j]).sum::<f32>() / q.cells.len() as f32));
                    let ring = 0.5 + 0.5 * (line(p, mid) * 5.0 - w.time() as f32 * std::f32::consts::TAU * r.hum.0 as f32).sin();
                    lit.max(own) * (0.6 + 0.6 * ring)
                } else if zone == ICE {
                    lit * shape * 1.3 + wave
                } else if zone == BUILT {
                    // What she built is brighter than bare rock, and plain.
                    lit * shape * 1.05 + wave
                } else {
                    lit * shape * (0.55 + 0.75 * high) + wave
                };
                // Lava glows by itself.
                let v = if c >= N * N && w.hot(c - N * N) { v.max(0.72 + 0.2 * (g.soft([p[0] * 1.5, p[1] * 1.5, w.time() as f32 * 0.3]) - 0.5)) } else { v };
                light += through * v;
                far = t;
                return false;
            }
        }
        true
    });
    (light.min(1.0), far)
}

/// A command or answer lights what it is passing over.
pub(crate) fn passing(w: &World, r: &Rules, at: At, lit: f32) -> f32 {
    let t = w.time();
    w.signals.iter().rev().take(12).filter(|s| !s.from.space).map(|s| {
        let away = dist(s.from, at) / r.carry[w.zone(s.from) as usize];
        let age = (t - s.t) as f32 - away;
        if age >= 0.0 && age < s.send as f32 { 0.35 * lit } else { 0.0 }
    }).fold(0.0, f32::max)
}

/// In orbit there is the body below her, turning as fast as she goes round it.
pub(crate) fn orbit_ray(w: &World, r: &Rules, g: &Ground, d: [f32; 3], loud: f32, hz: u8) -> (f32, f32) {
    let size = r.guess("body_radius_seen");
    let up = size + w.her.p[2] + 1.0;
    let b = up * d[2];
    let q = b * b - (up * up - size * size);
    if b >= 0.0 || q <= 0.0 {
        return (0.0, 1e9);
    }
    let t = -b - q.sqrt();
    let lit = bright(loud - t / r.fade(0, hz));
    // Turn the point into latitude and longitude on the body.
    let p = [d[0] * t / size, d[1] * t / size, (up + d[2] * t) / size];
    let turn = w.her.turned as f32;
    let turns = 72.0; // squares around the body
    let one = turns / std::f32::consts::TAU;
    let (lat, lon) = (p[1].asin() * one, (p[0].atan2(p[2]) + turn) * one);
    let round = (-(d[0] * p[0] + d[1] * p[1] + d[2] * p[2])).max(0.0).sqrt();
    // The same point on the body as it turns, for its lands and clouds. Each body has its own.
    let (sa, ca) = turn.sin_cos();
    let own = w.her.p[1] * 9.0 + w.her.p[0] * 5.0;
    let q = [p[0] * ca + p[2] * sa + own, p[1] + own, p[2] * ca - p[0] * sa];
    let soft = |n: f32| g.soft(q.map(|x| x * n + 40.0));
    let land = ((0.6 * soft(3.0) + 0.27 * soft(7.0) + 0.13 * soft(17.0) - 0.47) * 9.0).clamp(0.0, 1.0);
    let rough = 0.6 * soft(12.0) + 0.4 * soft(29.0);
    if let Some(p) = w.portals.iter().find(|p| p.zone == 0) {
        // The portal lies on the line she flies over, once a turn.
        let (x, y) = ((lon - w.seed as f32 % 7.0 * 10.0).rem_euclid(turns), lat + p.size[1] as f32 / 2.0);
        if x < p.size[0] as f32 && (0.0..p.size[1] as f32).contains(&y) {
            let far = (x.fract() - 0.5).hypot(y.fract() - 0.5);
            return (lit * round * (0.7 + 0.5 * (far * 14.0 - w.time() as f32 * std::f32::consts::TAU).sin()) , t);
        }
    }
    (lit * round * (0.28 + land * (0.25 + 0.4 * rough) + 0.1 * rough), t)
}
