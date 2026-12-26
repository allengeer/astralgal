//! The land as Daughter's eyes see it: the same cells as the map, rounded into one smooth surface.
//! Only the picture is smooth. Where things can go and what blocks them is still decided cell by cell.
use crate::eyes::grain;
use crate::world::*;

const S: usize = 32; // the soft noise repeats after this many of its steps
const HOLD: f32 = 0.5; // the surface lies where a field crosses this

#[derive(Default)]
pub struct Ground {
    was: Vec<u8>,    // the grid this was made from
    solid: Vec<f32>, // 0 is clear, 1 is rock, at the middle of each cell
    wet: Vec<f32>,   // the same for water
    leaf: Vec<f32>,  // and for treetops
    lawn: Vec<f32>,  // and for the clear air just over dry land
    noise: Vec<f32>,
    near: Vec<u8>, // what there is close to each cell, as the bits below
    free: Vec<u8>, // how many cells around it have none of that
}
const SOLID: u8 = 1;
const EDGE: u8 = 2; // of water
const LEAF: u8 = 4;

/// What a ray meets next.
pub enum Met {
    /// It went on from `t0` to `t1` through this zone.
    Clear { t0: f32, t1: f32, zone: u8 },
    /// It went through leaves that hold back this part of the light.
    Leaves { t: f32, thick: f32, shade: f32 },
    /// It crossed the face of the water. `up` is how level the face is there.
    Water { t: f32, up: f32, into: bool },
    /// It met something solid, or is still inside it. `n` is the way the surface faces, with depth growing downward.
    Solid { t: f32, n: P, zone: u8, cell: usize, inside: bool },
}

fn blur(v: &mut Vec<f32>, step: usize, len: usize, k: [f32; 3]) {
    let from = v.clone();
    for (i, x) in v.iter_mut().enumerate() {
        let at = (i / step % len) as i32;
        let get = |d: i32| from[(i as i32 + ((at + d).clamp(0, len as i32 - 1) - at) * step as i32) as usize];
        *x = k[0] * get(0) + k[1] * (get(-1) + get(1)) + k[2] * (get(-2) + get(2));
    }
}
fn soften(v: &mut Vec<f32>) {
    let k = [0.36, 0.23, 0.09];
    blur(v, 1, N, k);
    blur(v, N, N, k);
    blur(v, N * N, D, [0.5, 0.23, 0.02]);
}

impl Ground {
    /// Make it again if the map has changed.
    pub fn fit(&mut self, grid: &[u8]) {
        if self.was == grid { return }
        if self.noise.is_empty() {
            self.noise = (0..S * S * S).map(|i| grain((i % S) as i32, (i / S % S) as i32, 77 + (i / S / S) as i32)).collect();
        }
        self.was = grid.to_vec();
        let of = |f: &dyn Fn(u8) -> bool| grid.iter().map(|z| f(*z) as u8 as f32).collect::<Vec<f32>>();
        let mut solid = of(&|z| z >= ROCK);
        soften(&mut solid);
        for (i, x) in solid.iter_mut().enumerate() {
            if grid[i] >= PORTAL { *x = 1.0; continue } // what is one cell big keeps its place
            let c = center(i);
            // A slight roll, so that level ground is not a table.
            *x += (self.soft([c[0] * 0.31, c[1] * 0.31, c[2] * 0.2]) - 0.5) * 0.3 * (1.0 - (2.0 * *x - 1.0).powi(2)).max(0.0);
        }
        // Rock says nothing about water, so the water's edge is worked out from the clear cells only.
        let mut clear = of(&|z| z < ROCK);
        let mut wet = of(&|z| matches!(z, 6 | 7));
        soften(&mut clear);
        soften(&mut wet);
        // Deep in rock no clear cell is near, and what is farther off decides, so that the edge runs on smoothly there.
        let (mut far_wet, mut far_clear) = (wet.clone(), clear.clone());
        for _ in 0..4 { soften(&mut far_wet); soften(&mut far_clear) }
        for i in 0..wet.len() {
            let far = far_wet[i] / far_clear[i].max(1e-6);
            wet[i] = (wet[i] + 0.06 * far) / (clear[i] + 0.06);
        }
        let mut leaf = of(&|z| z == 3);
        soften(&mut leaf);
        self.lawn = of(&|z| z == 4);
        soften(&mut self.lawn);
        // Most of the map is open air or open water, where a ray need not look at the fields at all.
        let bits: Vec<u8> = (0..grid.len()).map(|i| {
            let edge = (0.02..0.98).contains(&wet[i]);
            (solid[i] > 0.02) as u8 * SOLID | edge as u8 * EDGE | (leaf[i] > 0.02) as u8 * LEAF
        }).collect();
        // Water can begin sharply next to rock, so any change of zone between neighbours counts as an edge too.
        let around = |i: usize| {
            let c = [i % N, i / N % N, i / N / N];
            let r = move |k: usize, n: usize| c[k].saturating_sub(1)..(c[k] + 2).min(n);
            r(2, D).flat_map(move |z| r(1, N).flat_map(move |y| r(0, N).map(move |x| (z * N + y) * N + x)))
        };
        let near: Vec<u8> = (0..grid.len()).map(|i| {
            let wet = |c: usize| matches!(grid[c], 6 | 7);
            around(i).fold(0, |a, c| a | bits[c] | (wet(c) != wet(i)) as u8 * EDGE)
        }).collect();
        let mut free: Vec<u8> = (0..grid.len()).map(|i| if near[i] == 0 && !around(i).any(|c| grid[c] != grid[i]) { 9 } else { 0 }).collect();
        for _ in 0..8 {
            let was = free.clone();
            for i in 0..free.len() { if was[i] > 0 { free[i] = free[i].min(1 + around(i).map(|c| was[c]).min().unwrap()) } }
        }
        (self.solid, self.wet, self.leaf, self.near, self.free) = (solid, wet, leaf, near, free);
    }
    fn at(&self, v: &[f32], p: P) -> f32 {
        let (x, y, z) = ((p[0] - 0.5).clamp(0.0, N as f32 - 1.001), (p[1] - 0.5).clamp(0.0, N as f32 - 1.001), (p[2] - 0.5).clamp(0.0, D as f32 - 1.001));
        let (i, j, k) = (x as usize, y as usize, z as usize);
        let (u, w, q) = (x - i as f32, y - j as f32, z - k as f32);
        let c = (k * N + j) * N + i;
        assert!(v.len() == N * N * D);
        // Safe: i, j and k are held below their ends just above, so c and its seven neighbours are in the grid.
        let get = |c: usize| unsafe { debug_assert!(c < v.len()); *v.get_unchecked(c) };
        let row = |c: usize| { let a = get(c); a + (get(c + 1) - a) * u };
        let face = |c: usize| { let a = row(c); a + (row(c + N) - a) * w };
        let a = face(c);
        a + (face(c + N * N) - a) * q
    }
    /// How much of the air over a spot of ground belongs to dry land, about 0 to 1.
    pub fn lawn(&self, p: P) -> f32 { (self.at(&self.lawn, [p[0], p[1], p[2] - 0.9]) * 1.5).min(1.0) }
    /// Smooth noise from 0 to 1.
    pub fn soft(&self, p: P) -> f32 {
        let i = p.map(|x| x.floor());
        let f = [0, 1, 2].map(|k| { let t = p[k] - i[k]; t * t * (3.0 - 2.0 * t) });
        let i = i.map(|x| x as i32 as usize & (S - 1));
        let table: &[f32; S * S * S] = self.noise.as_slice().try_into().unwrap();
        let n = |a: usize, b: usize, c: usize| table[(((i[2] + c) & (S - 1)) * S + ((i[1] + b) & (S - 1))) * S + ((i[0] + a) & (S - 1))];
        let row = |b: usize, c: usize| n(0, b, c) + (n(1, b, c) - n(0, b, c)) * f[0];
        let face = |c: usize| { let a = row(0, c); a + (row(1, c) - a) * f[1] };
        let a = face(0);
        a + (face(1) - a) * f[2]
    }
    /// The grain of a surface, from 0 to 1. Fine detail goes first with distance.
    pub fn grain(&self, p: P, t: f32) -> f32 {
        let fine = 1.0 / (1.0 + t * 0.12);
        let a = self.soft([p[0] * 0.9, p[1] * 0.9, p[2] * 1.4]) - 0.5;
        let b = self.soft([p[0] * 3.1 + 9.0, p[1] * 3.1, p[2] * 5.0]) - 0.5;
        let c = self.soft([p[0] * 8.3, p[1] * 8.3 + 5.0, p[2] * 11.0]) - 0.5;
        (0.5 + 0.55 * a + (0.4 * b + 0.3 * c * fine) * fine).clamp(0.0, 1.0)
    }
    /// The way a surface faces once its small lumps are counted, and how high the lump is there.
    pub fn relief(&self, p: P, n: P, t: f32) -> (P, f32) {
        let fine = 1.0 / (1.0 + (t / 9.0).powi(2));
        let lumps = |p: P| 0.72 * self.soft([p[0] * 0.9, p[1] * 0.9, p[2] * 1.2]) + 0.28 * fine * self.soft([p[0] * 2.9 + 9.0, p[1] * 2.9, p[2] * 3.6]);
        let (h, e) = (lumps(p), 0.07);
        let mut m = [0, 1, 2].map(|k| { let mut q = p; q[k] += e; (lumps(q) - h) / e });
        let along = m[0] * n[0] + m[1] * n[1] + m[2] * n[2];
        for k in 0..3 { m[k] = n[k] - 0.42 * (m[k] - along * n[k]) }
        let l = (m[0] * m[0] + m[1] * m[1] + m[2] * m[2]).sqrt();
        (m.map(|x| x / l), h)
    }
    fn normal(&self, v: &[f32], p: P) -> P {
        let h = 0.6;
        let g = [0, 1, 2].map(|k| { let (mut a, mut b) = (p, p); a[k] -= h; b[k] += h; self.at(v, a) - self.at(v, b) });
        let l = (g[0] * g[0] + g[1] * g[1] + g[2] * g[2]).sqrt().max(1e-6);
        g.map(|x| x / l)
    }
    /// Follow a ray from her eyes. `d` has depth growing downward. `f` is told what it meets and says whether to go on.
    /// Gives back false if the ray left the map or went `most` far.
    pub fn follow(&self, eye: P, d: P, most: f32, mut f: impl FnMut(Met) -> bool) -> bool {
        let on = |t: f32| [0, 1, 2].map(|k| eye[k] + d[k] * t);
        // In a narrow place the rounded walls can lie over her eyes, so close to her they give way.
        let near = (self.at(&self.solid, eye) - 0.36).max(0.0) * 1.6;
        let solid = |t: f32| self.at(&self.solid, on(t)) - near * (1.0 - t / 1.6).max(0.0);
        let zone_of = |p: P, wet: bool, last: u8| { let z = self.was[cell(p)]; if wet { if z == 7 { 7 } else { 6 } } else if z < 6 { z } else { last } };
        // How far the ray stays over the map.
        let end = (0..3).map(|k| {
            let (lo, hi) = ([0.0, 0.0, TOP as f32][k], [N as f32, N as f32, D as f32][k]);
            if d[k] > 1e-6 { (hi - eye[k]) / d[k] } else if d[k] < -1e-6 { (lo - eye[k]) / d[k] } else { 1e9 }
        }).fold(most, f32::min).max(0.0);
        let mut t = 0.0f32;
        let mut wet = matches!(self.was[cell(eye)], 6 | 7);
        let mut dry = 2;
        let mut zone = zone_of(eye, wet, dry);
        let mut s = solid(0.0);
        let mut held: Option<f32> = None; // the water field here, if the last step has just looked it up
        while t < end {
            // The fields change by less than half in a cell, so this cannot step over anything thick.
            let p = on(t);
            let here = cell(p);
            if self.free[here] > 1 {
                let next = (t + self.free[here] as f32 - 1.0).min(end);
                if !f(Met::Clear { t0: t, t1: next, zone }) { return true }
                t = next;
                s = 0.0;
                held = None;
                continue;
            }
            let near_by = self.near[here];
            let w = if near_by & EDGE > 0 { held.unwrap_or_else(|| self.at(&self.wet, p)) } else { wet as u8 as f32 };
            let leaf = if near_by & LEAF > 0 { self.at(&self.leaf, p) } else { 0.0 };
            let wide = 1.0 + 0.06 * t; // far away a longer step is still less than a dot
            let mut step = ((HOLD - s) * 2.0 * wide).max(0.12 + 0.02 * t);
            // Once her eyes are past the water's edge its field is far from the middle.
            if near_by & EDGE > 0 { step = step.min(((w - HOLD).abs() * 2.0 * wide).max(0.14 + 0.02 * t)) }
            step = step.min(if leaf > 0.02 { 0.55 + 0.05 * t } else { wide });
            let next = (t + step).min(end);
            let s1 = if near_by & SOLID > 0 { solid(next) } else { 0.0 };
            // Where in this step the surface lies.
            let find = |v: &dyn Fn(f32) -> bool| { let (mut a, mut b) = (t, next); for _ in 0..5 { let m = (a + b) / 2.0; if v(m) { b = m } else { a = m } } b };
            let hit = (s1 >= HOLD).then(|| find(&|m| solid(m) >= HOLD));
            let upto = hit.unwrap_or(next);
            let w1 = if near_by & EDGE > 0 { self.at(&self.wet, on(upto)) } else { w };
            if (w1 >= HOLD) != wet {
                let into = !wet;
                let at = find(&|m| m >= upto || (self.at(&self.wet, on(m)) >= HOLD) == into).min(upto);
                if at > t && !f(Met::Clear { t0: t, t1: at, zone }) { return true }
                let n = self.normal(&self.wet, on(at));
                wet = into;
                zone = zone_of(on(at), wet, dry);
                if !f(Met::Water { t: at, up: n[2].abs(), into }) { return true }
                if upto > at && !f(Met::Clear { t0: at, t1: upto, zone }) { return true }
            } else if !f(Met::Clear { t0: t, t1: upto, zone }) { return true }
            if leaf > 0.02 && !wet {
                // Leaves gather in tufts, with gaps between them.
                let q = p.map(|x| x * 0.8);
                let big = 0.65 * self.soft(q);
                let n = if big > 0.17 { big + 0.35 * self.soft(p.map(|x| x * 2.7)) } else { 0.0 };
                let tuft = ((n - 0.52) * 5.0).clamp(0.0, 1.0) * (leaf * 2.0).min(1.0);
                if tuft > 0.0 {
                    let above = 0.65 * self.soft([q[0], q[1], q[2] - 0.5]) + 0.35 * n;
                    if !f(Met::Leaves { t, thick: 1.0 - (-tuft * (upto - t) * 1.6).exp(), shade: (0.65 + (n - above) * 2.2).clamp(0.25, 1.0) }) { return true }
                }
            }
            if let Some(h) = hit {
                let n = self.normal(&self.solid, on(h));
                let mut at = h;
                let mut inside = false;
                loop {
                    let p = on(at);
                    // The cell just under the surface tells what it is made of.
                    let c = cell([0, 1, 2].map(|k| p[k] - n[k] * 0.35 * !inside as u8 as f32));
                    let z = self.was[c].max(ROCK);
                    if !f(Met::Solid { t: at, n, zone: z, cell: c, inside }) { return true }
                    at += 1.0;
                    inside = true;
                    if at >= end { return false }
                    if solid(at) < HOLD { break }
                }
                t = at;
            } else { t = next }
            if t >= end { return false }
            let p = on(t);
            held = if hit.is_some() { Some(self.at(&self.wet, p)) } else if near_by & EDGE > 0 { Some(w1) } else { None };
            if let Some(w) = held { wet = w >= HOLD }
            zone = zone_of(p, wet, dry);
            if zone < 6 { dry = zone }
            s = if hit.is_some() { solid(t) } else { s1 };
        }
        false
    }
}
