//! What goes round a body in Space. Of a creature or a thing there only its height is kept. Its circle follows from its
//! number and the time: which way it leans, and how fast it goes. So it needs no memory, and her eyes, the map and what
//! she knows all agree. The map has the same sums in `path` (page/app.js).
//! What is at her own height keeps her own speed and stays beside her, so what she can reach also looks near.
use crate::daughter::Realm;
use crate::system::Sort;
use crate::world::*;
use serde_json::{json, Value};
use std::f64::consts::{FRAC_PI_2, TAU};

const NEAR: f32 = 10.0; // what comes closer than this passes her
const SOON: usize = 20; // seconds that she looks ahead

fn part(x: f64) -> f64 { (x.sin().abs() * 43758.5453).fract() }
/// How far round it is, in radians, at a time.
fn angle(id: f64, time: f64) -> f64 { (id * 2.399 + time * (0.05 + 0.1 * part(id * 78.233))) % TAU }
/// Where it is, seen from the middle of the body, one unit out: across, near and up, as the map shows it.
fn point(id: f64, time: f64) -> [f64; 3] {
    let (a, lean, node) = (angle(id, time), (part(id * 12.9898) * 2.0 - 1.0).asin(), id * 2.399);
    let (c, s) = (a.cos(), a.sin());
    let e = s * lean.cos();
    [c * node.cos() - e * node.sin(), c * node.sin() + e * node.cos(), s * lean.sin()]
}
/// Turn a direction in the sky to her own: ahead, right and up. `turned` is how far she has gone round.
fn hers(turned: f64, v: [f64; 3]) -> [f64; 3] { let (s, c) = (turned + FRAC_PI_2).sin_cos(); [v[1] * c - v[0] * s, v[2], v[0] * c + v[1] * s] }

/// Where something of this height is from her, in cells: ahead, right and up.
pub fn beside(size: f32, (turned, mine): (f64, f32), id: f64, h: f32, time: f64) -> P {
    let (far, up) = ((size + h + 1.0) as f64, (size + mine + 1.0) as f64);
    let [x, y, z] = hers(turned, point(id, time));
    // Beside her it only drifts a little.
    let s = (1.0 - ((h - mine).abs() - 1.0) / 3.0).clamp(0.0, 1.0) as f64;
    let past = [x * far, y * far, z * far - up];
    if s == 0.0 { return past.map(|v| v as f32) }
    let (s, a) = (s * s * (3.0 - 2.0 * s), id * 2.399 + time * 0.03);
    let off = 5.0 + part(id * 3.7) * 2.0 + 0.6 * (time * 0.11 + id).sin();
    let with = [a.cos() * off, a.sin() * off, (h - mine) as f64 + 0.5 * (time * 0.17 + id * 1.3).sin()];
    // On its way to her, or from her, it goes round the body and not through it.
    let (l, m) = (with[0].hypot(with[1]).hypot(with[2] + up), far);
    let to = [with[0] / l, with[1] / l, (with[2] + up) / l];
    let turn = (x * to[0] + y * to[1] + z * to[2]).clamp(-0.9999, 0.9999).acos();
    let (p, q) = (((1.0 - s) * turn).sin() / turn.sin(), (s * turn).sin() / turn.sin());
    let r = m + (l - m) * s;
    [(x * p + to[0] * q) * r, (y * p + to[1] * q) * r, (z * p + to[2] * q) * r - up].map(|v| v as f32)
}
pub fn gap(p: P) -> f32 { (p[0] * p[0] + p[1] * p[1] + p[2] * p[2]).sqrt() }
/// The number that a creature's circle follows from, and that of a thing.
pub fn of_creature(id: u32) -> f64 { id as f64 }
pub fn of_thing(id: u32) -> f64 { id as f64 + 0.5 }

/// The star and the other bodies in her sky: their number (none for the star), the way to them, and how wide they look, in radians.
pub fn sky(w: &World, r: &Rules) -> Vec<(Option<u8>, [f64; 3], f64)> {
    let (y, t) = (&r.systems, w.planet_time());
    let me = y.place(w.star, w.body, t);
    let to = |p: [f64; 2]| { let (x, z) = (p[0] - me[0], p[1] - me[1]); let l = x.hypot(z).max(1e-9); (hers(w.her.turned, [x / l, z / l, 0.0]), l) };
    let mut out = vec![(None, to([0.0; 2]).0, 0.09)];
    let mine = y.body(w.star, w.body).orbits;
    for b in 0..r.bodies {
        if b == w.body { continue }
        let (way, _) = to(y.place(w.star, b, t));
        let (o, size) = (y.body(w.star, b).orbits, y.size(w.star, b) as f64);
        // Not to scale: what is close is large enough to see, and every other planet is a point.
        let wide = if mine == Some(b) { 0.3 } else if o.is_some() && (o == Some(w.body) || o == mine) { 0.2 * size } else if y.body(w.star, b).sort == Sort::Moon { continue } else { 0.012 + 0.004 * size };
        out.push((Some(b), way, wide));
    }
    out
}
/// Whether the body under her hides that part of the sky.
fn hidden(w: &World, r: &Rules, way: [f64; 3]) -> bool { let size = r.guess("body_radius_seen") as f64; way[2] < 0.0 && way[0].hypot(way[1]) < size / (size + w.her.p[2] as f64 + 1.0) }
/// The same for the page: number, way, width.
pub fn shown(w: &World, r: &Rules) -> Value { sky(w, r).iter().map(|(b, v, wide)| { let n = |x: f64| (x * 1e4).round() / 1e4; json!({"n": b, "to": v.map(n), "wide": n(*wide)}) }).collect() }

/// A side in words, from her.
fn side(p: P) -> &'static str {
    let (a, b, c) = (p[0].abs(), p[1].abs(), p[2].abs());
    if c > a && c > b { if p[2] > 0.0 { "above me" } else { "below me" } } else if a >= b { if p[0] > 0.0 { "ahead of me" } else { "behind me" } } else if p[1] > 0.0 { "on my right" } else { "on my left" }
}
/// What is with her in orbit, what passes her now or soon, and what stands in her sky.
pub fn told(w: &World, r: &Rules) -> Value {
    let h = &w.her;
    if h.realm != Realm::Space || h.trip.is_some() { return Value::Null }
    let (size, t, mine) = (r.guess("body_radius_seen"), w.time(), h.p[2]);
    let here = |p: P| p[0] as u8 == w.star && p[1] as u8 == w.body;
    let all = w.all.iter().filter(|c| c.iron > 0 && !c.hers && c.at().space && here(c.p)).map(|c| (of_creature(c.id), json!(c.id), r.species[c.sp as usize].name.clone(), c.p[2], true))
        .chain(w.things.iter().filter(|x| x.1.space && here(x.1.p)).map(|(x, p)| (of_thing(x.id), json!(x.id), x.title(&r.kinds).to_string(), p.p[2], false)));
    let speed = h.orbit as f64 / 200.0;
    let (mut with, mut pass) = (vec![], vec![]);
    for (n, id, name, height, alive) in all {
        let now = beside(size, (h.turned, mine), n, height, t);
        if (height - mine).abs() < 1.5 { with.push((gap(now), json!({"id": id, "name": name, "alive": alive, "where": side(now)}))); continue }
        let best = (0..=SOON).map(|k| { let p = beside(size, (h.turned + speed * k as f64, mine), n, height, t + k as f64); (gap(p), k, p) }).min_by(|a, b| a.0.total_cmp(&b.0)).unwrap();
        if best.0 < NEAR { pass.push((best.1, json!({"id": id, "name": name, "alive": alive, "in_seconds": best.1, "where": side(best.2)}))) }
    }
    with.sort_by(|a, b| a.0.total_cmp(&b.0));
    pass.sort_by_key(|x| x.0);
    let (mut seen, mut behind) = (vec![], vec![]);
    for (b, way, wide) in sky(w, r) {
        if wide < 0.03 { continue } // a point of light
        let name = b.map_or("the sun".into(), |b| { let it = h.names.iter().find(|n| n.what == "body" && n.place == [w.number as i64, w.star as i64, b as i64]); it.map_or(format!("{} {b}", if r.systems.body(w.star, b).orbits.is_some() { "moon" } else { "planet" }), |n| n.name.clone()) });
        if hidden(w, r, way) { behind.push(name) } else { seen.push(name) }
    }
    let go = |v: Vec<(f32, Value)>| v.into_iter().take(6).map(|x| x.1).collect::<Vec<_>>();
    json!({"flying_beside_her": go(with), "passing_her": pass.into_iter().take(6).map(|x| x.1).collect::<Vec<_>>(), "in_the_sky": seen, "behind_the_planet_now": behind, "seconds_for_one_turn": (TAU / speed.max(1e-3)).round()})
}
