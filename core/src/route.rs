//! The way of a ship between two bodies. She does not fly straight: the star bends her path, and she may swing past up to
//! two other planets, which turn her and change her speed for nothing. A way is made of legs. Between two planets a leg is
//! the one curve that the star's pull allows for its time (Lambert's problem). Many times are tried for every leg, and the
//! way with the least time and fuel together wins. Around a planet, from or to a moon, she spirals.
//! The sums are the real ones, in units of their own: the star's pull is 1, lengths are those of the systems. Their
//! numbers (the pull of planets, the price of fuel, seconds for one unit of time) are the game's own.
//! Nothing here is random or kept: the same star, bodies, time and speed always give the same way.
use crate::system::Systems;
use serde_json::{json, Value};
use std::cell::RefCell;
use std::f64::consts::{PI, TAU};
use std::rc::Rc;

const TIMES: usize = 14; // lengths of time tried for a leg
const FUEL: f64 = 340.0; // units of time that one unit of speed is worth
const BRAKE: f64 = 0.35; // stopping costs less than starting: the planet she comes to helps
const SECONDS: f64 = 3.4; // for the first ship, of one unit of time
const NEAREST: f64 = 1.8; // no closer to the star than this
const EVERY: f64 = 30.0; // seconds that the planets' places are good for

type V = [f64; 2];
fn long(v: V) -> f64 { v[0].hypot(v[1]) }
fn less(a: V, b: V) -> V { [a[0] - b[0], a[1] - b[1]] }

/// A leg round the star: the speeds at both ends, outward and along.
#[derive(Clone, Copy)]
struct Leg { to: usize, sweep: f64, time: f64, start: V, end: V }

/// The curve from distance `a` to distance `b` that turns by `sweep` (below 0: against the planets) in this time, and
/// comes no nearer to the star than `nearest`.
fn lambert(a: f64, b: f64, sweep: f64, time: f64, nearest: f64) -> Option<(V, V)> {
    let mut q = sweep.abs().clamp(0.03, TAU - 0.03);
    if (q - PI).abs() < 0.02 { q = PI + 0.02f64.copysign(q - PI) } // straight across, any plane would do and the sums divide by 0
    let (sin, cos) = q.sin_cos();
    let k = sin * (a * b / (1.0 - cos)).sqrt();
    let cs = |z: f64| if z > 1e-6 { let s = z.sqrt(); ((1.0 - s.cos()) / z, (s - s.sin()) / (s * z)) } else if z < -1e-6 { let s = (-z).sqrt(); ((s.cosh() - 1.0) / -z, (s.sinh() - s) / (s * -z)) } else { (0.5, 1.0 / 6.0) };
    let y = |z: f64| { let (c, s) = cs(z); a + b + k * (z * s - 1.0) / c.sqrt() };
    let took = |z: f64| { let (c, s) = cs(z); let y = y(z); if y <= 0.0 { return -1.0 } let x = (y / c).sqrt(); x * x * x * s + k * y.sqrt() };
    // The time grows with z.
    let (mut lo, mut hi) = (-60.0, TAU * TAU - 1e-3);
    if took(hi) < time || took(lo) > time { return None }
    for _ in 0..40 { let z = (lo + hi) / 2.0; if took(z) < time { lo = z } else { hi = z } }
    let y = y((lo + hi) / 2.0);
    if y <= 0.0 { return None }
    let p = a * b * (1.0 - cos) / y;
    let h = p.sqrt();
    let g = a * b * sin / h;
    let way = sweep.signum();
    let (f, back) = (1.0 - b / p * (1.0 - cos), 1.0 - a / p * (1.0 - cos));
    let (start, end) = ([(b * cos - f * a) / g, way * h / a], [(back * b - a * cos) / g, way * h / b]);
    // Where on the curve she starts, counted from its point nearest to the star. If she passes that point, it must not be too near.
    let (x, y) = (p / a - 1.0, start[0] * h);
    if y.atan2(x).rem_euclid(TAU) + q > TAU && p / (1.0 + x.hypot(y)) < nearest { return None }
    Some((start, end))
}

/// What a planet does: how strongly it pulls, and how near she passes.
#[derive(Clone, Copy)]
struct Planet { far: f64, turn: f64, pull: f64, near: f64 }
impl Planet {
    fn own(&self) -> V { [0.0, 1.0 / self.far.sqrt()] }
    /// The change of speed that is left for her engine if she comes with one speed and must leave with another.
    fn swing(&self, come: V, go: V) -> f64 {
        let (a, b) = (less(come, self.own()), less(go, self.own()));
        let (la, lb) = (long(a), long(b));
        if la < 1e-9 || lb < 1e-9 { return la + lb }
        let turn = ((a[0] * b[0] + a[1] * b[1]) / la / lb).clamp(-1.0, 1.0).acos();
        let free = 2.0 * (1.0 / (1.0 + self.near * la.min(lb).powi(2) / self.pull)).asin();
        (la * la + lb * lb - 2.0 * la * lb * (turn - free).max(0.0).cos()).max(0.0).sqrt()
    }
}

/// The plan from one planet to each of the others: its legs.
type Plans = Rc<Vec<Vec<Leg>>>;
type Kept = Vec<((u8, u8, u64), Plans)>;
thread_local! { static KEPT: RefCell<Kept> = const { RefCell::new(vec![]) }; }

fn plan(all: &[Planet], from: usize) -> Vec<Vec<Leg>> {
    let n = all.len();
    let mut legs: Vec<Vec<Leg>> = vec![vec![]; n];
    for (i, a) in all.iter().enumerate() { for (j, b) in all.iter().enumerate() {
        if i == j { continue }
        let on = (b.turn - a.turn).rem_euclid(TAU);
        let base = ((a.far + b.far) / 2.0).powf(1.5);
        for k in 0..TIMES { for sweep in [on, on - TAU] {
            let time = base * 0.3 * 12f64.powf(k as f64 / (TIMES - 1) as f64);
            if let Some((start, end)) = lambert(a.far, b.far, sweep, time, NEAREST) { legs[i].push(Leg { to: j, sweep, time, start, end }) }
        } }
    } }
    let mut best: Vec<(f64, Vec<Leg>)> = vec![(f64::MAX, vec![]); n];
    // The ways that have come as far as a planet: their price so far, without stopping there.
    let mut come: Vec<Vec<(f64, Vec<Leg>)>> = vec![vec![]; n];
    for l in &legs[from] { come[l.to].push((l.time + FUEL * long(less(l.start, all[from].own())), vec![*l])) }
    for round in 0..3 {
        for (k, ways) in come.iter().enumerate() { for (cost, w) in ways {
            let c = cost + FUEL * BRAKE * long(less(w.last().unwrap().end, all[k].own()));
            if c < best[k].0 { best[k] = (c, w.clone()) }
        } }
        if round == 2 { break }
        let mut next: Vec<Vec<(f64, Vec<Leg>)>> = vec![vec![]; n];
        for (k, ways) in come.iter_mut().enumerate() {
            ways.sort_by(|a, b| a.0.total_cmp(&b.0));
            if k == from { continue }
            for l in &legs[k] {
                if l.to == from { continue }
                let mut top = (f64::MAX, None);
                for (cost, w) in ways.iter() {
                    if cost + l.time >= top.0 { break }
                    if w[0].to == l.to { continue }
                    let c = cost + l.time + FUEL * all[k].swing(w.last().unwrap().end, l.start);
                    if c < top.0 { top = (c, Some(w)) }
                }
                if let Some(w) = top.1 { let mut w = w.clone(); w.push(*l); next[l.to].push((top.0, w)) }
            }
        }
        come = next;
    }
    best.into_iter().map(|b| b.1).collect()
}

/// A stretch of the way: round the star or round a planet, as points of (time, turn, distance). Time counts from 0 to 1
/// over the whole way, and a turn is 1 for all the way round.
pub struct Stretch { pub around: Option<u8>, pub points: Vec<[f64; 3]> }
/// A planet she swings past, when, and how much faster (above 0) or slower that makes her, as a share.
pub struct Swing { pub body: u8, pub part: f64, pub gain: f64 }
pub struct Route { pub seconds: f64, pub swings: Vec<Swing>, pub stretches: Vec<Stretch> }

impl Systems {
    fn planets(&self, star: u8, time: f64) -> Vec<Planet> {
        (0..crate::system::PLANETS).map(|k| {
            let (b, size) = (self.body(star, k), self.size(star, k) as f64);
            let gas = !self.ground(star, k);
            Planet { far: b.distance, turn: self.turned(b, time) * TAU, pull: if gas { 0.008 * size } else { 0.003 * size }, near: if gas { 0.12 * size } else { 0.1 * size } }
        }).collect()
    }
    fn plans(&self, star: u8, from: u8, sky: f64) -> Plans {
        let key = (star, from, sky.to_bits());
        KEPT.with(|kept| {
            let mut kept = kept.borrow_mut();
            if let Some(x) = kept.iter().find(|x| x.0 == key) { return x.1.clone() }
            let x = Rc::new(plan(&self.planets(star, sky), from as usize));
            if kept.len() > 7 { kept.remove(0); }
            kept.push((key, x.clone()));
            x
        })
    }
    /// The planets' places that a way is worked out from: they are good for half a minute.
    pub fn sky(time: f64) -> f64 { (time / EVERY).floor() * EVERY }
    fn legs(&self, star: u8, a: u8, b: u8, sky: f64) -> (Plans, usize) { (self.plans(star, self.planet_of(star, a), sky), self.planet_of(star, b) as usize) }
    /// The planet that a moon goes round, or the planet itself.
    fn planet_of(&self, star: u8, b: u8) -> u8 { self.body(star, b).orbits.unwrap_or(b) }
    /// Seconds between the two for the first ship: at the first planet, on each leg, and at the last planet.
    fn parts(&self, star: u8, a: u8, b: u8, sky: f64) -> Vec<f64> {
        let (p, q) = (self.planet_of(star, a), self.planet_of(star, b));
        let up = |k: u8| if self.body(star, k).orbits.is_some() { self.body(star, k).distance * self.unit } else { 0.0 };
        if p == q { return vec![self.apart(star, a, b, sky) * self.unit] }
        let (plans, to) = self.legs(star, a, b, sky);
        std::iter::once(up(a)).chain(plans[to].iter().map(|l| l.time * SECONDS)).chain([up(b)]).collect()
    }
    /// How long a journey that starts now takes with a ship of this speed.
    pub fn seconds(&self, star: u8, a: u8, b: u8, time: f64, speed: f32) -> f64 { (self.parts(star, a, b, Self::sky(time)).iter().sum::<f64>() / speed as f64).max(self.least) }
    /// The planets a journey swings past.
    pub fn past(&self, star: u8, a: u8, b: u8, time: f64) -> Vec<u8> {
        if self.planet_of(star, a) == self.planet_of(star, b) { return vec![] }
        let (plans, to) = self.legs(star, a, b, Self::sky(time));
        let w = &plans[to];
        w[..w.len().saturating_sub(1)].iter().map(|l| l.to as u8).collect()
    }
    /// The whole way, aimed at where each planet will be when she gets there.
    pub fn route(&self, star: u8, a: u8, b: u8, time: f64, speed: f32) -> Route {
        let sky = Self::sky(time);
        let (p, q) = (self.planet_of(star, a), self.planet_of(star, b));
        let (parts, seconds) = (self.parts(star, a, b, sky), self.seconds(star, a, b, time, speed));
        let whole: f64 = parts.iter().sum::<f64>().max(1e-9);
        let (mut stretches, mut swings) = (vec![], vec![]);
        // Round a planet: from one height and place to another, always the way the moons go.
        let spiral = |around: u8, from: (f64, f64), to: (f64, f64), least: f64, t: [f64; 2]| {
            let sweep = (to.0 - from.0 - least).rem_euclid(1.0) + least;
            Stretch { around: Some(around), points: (0..=24).map(|i| { let x = i as f64 / 24.0; let s = x * x * (3.0 - 2.0 * x); [t[0] + (t[1] - t[0]) * x, from.0 + sweep * x, from.1 + (to.1 - from.1) * s] }).collect() }
        };
        let at = |k: u8, part: f64| { let m = self.body(star, k); if m.orbits.is_some() { (self.turned(m, time + part * seconds), m.distance) } else { (f64::NAN, 0.0) } };
        if p == q {
            let (mut x, mut y) = (at(a, 0.0), at(b, 1.0));
            if x.0.is_nan() { x.0 = y.0 - 0.6 }
            if y.0.is_nan() { y.0 = x.0 + 0.6 }
            stretches.push(spiral(p, x, y, 0.3, [0.0, 1.0]));
            return Route { seconds, swings, stretches };
        }
        let (plans, k) = self.legs(star, a, b, sky);
        let (mut t, mut from) = (parts[0] / whole, p);
        if parts[0] > 0.0 { let x = at(a, 0.0); stretches.push(spiral(p, x, (x.0 + 0.6, 0.0), 0.3, [0.0, t])) }
        let mut before: Option<V> = None;
        for (i, l) in plans[k].iter().enumerate() {
            let until = t + parts[i + 1] / whole;
            let place = |b: u8, part: f64| (self.turned(self.body(star, b), time + part * seconds) * TAU, self.body(star, b).distance);
            let ((x, r), (y, s)) = (place(from, t), place(l.to as u8, until));
            // The planets have moved on a little since the plan was made; the turn follows them, and keeps its sense.
            let moved = (y - x - l.sweep + PI).rem_euclid(TAU) - PI;
            let sweep = (l.sweep + moved).clamp(0.03 - TAU, TAU - 0.03);
            let (start, end) = lambert(r, s, sweep, l.time, 0.8 * NEAREST).unwrap_or((l.start, l.end));
            if let Some(v) = before { swings.push(Swing { body: from, part: t, gain: long(start) / long(v).max(1e-9) - 1.0 }) }
            before = Some(end);
            stretches.push(Stretch { around: None, points: fly(r, start, l.time, s, sweep).into_iter().enumerate().map(|(i, p)| [t + (until - t) * i as f64 / STEPS as f64, (x + p[0]) / TAU, p[1]]).collect() });
            (t, from) = (until, l.to as u8);
        }
        if parts[parts.len() - 1] > 0.0 { let y = at(b, 1.0); stretches.push(spiral(q, (y.0 - 0.6, 0.0), y, 0.3, [t, 1.0])) }
        Route { seconds, swings, stretches }
    }
}

const STEPS: usize = 40;
/// The curve itself, at even times: how far she has turned, and her distance from the star. What the small steps miss at
/// the end is spread over the whole.
fn fly(r: f64, v: V, time: f64, end: f64, sweep: f64) -> Vec<V> {
    let (mut s, h) = ([r, v[0], 0.0], r * v[1]);
    let go = |s: [f64; 3]| [s[1], h * h / s[0].powi(3) - 1.0 / s[0].powi(2), h / s[0].powi(2)];
    let mut out = vec![[0.0, r]];
    for _ in 0..STEPS {
        let mut left = time / STEPS as f64;
        while left > 1e-12 {
            let d = left.min(0.04 * s[0].powf(1.5));
            let add = |k: [f64; 3], f: f64| [s[0] + k[0] * f, s[1] + k[1] * f, s[2] + k[2] * f];
            let (a, b) = (go(s), go(add(go(s), d / 2.0)));
            let c = go(add(b, d / 2.0));
            let e = go(add(c, d));
            for i in 0..3 { s[i] += d / 6.0 * (a[i] + 2.0 * b[i] + 2.0 * c[i] + e[i]) }
            left -= d;
        }
        out.push([s[2], s[0]]);
    }
    let miss = [sweep - s[2], end - s[0]];
    out.iter().enumerate().map(|(i, p)| { let t = i as f64 / STEPS as f64; [p[0] + miss[0] * t, p[1] + miss[1] * t] }).collect()
}

impl Route {
    pub fn show(&self) -> Value {
        let n = |x: f64, k: f64| (x * k).round() / k;
        json!({"seconds": self.seconds.round(), "swings": self.swings.iter().map(|s| json!({"body": s.body, "part": n(s.part, 1e4), "gain": n(s.gain, 100.0)})).collect::<Vec<_>>(),
            "route": self.stretches.iter().map(|s| json!({"around": s.around, "points": s.points.iter().map(|p| json!([n(p[0], 1e5), n(p[1], 1e5), n(p[2], 1e3)])).collect::<Vec<_>>()})).collect::<Vec<_>>()})
    }
}
