//! Sound: how it fades, how long it takes, and what sends it back.
use crate::things::REACH;
use crate::world::*;
use serde_json::{json, Value};

#[derive(Default)]
pub struct Air {
    speed: [f32; 12],
    fade: [f32; 12],
    water_loss: f32,
    echo_loss: f32,
    echo_far: f32,
    most: usize,
    hard_blows: u16, // a placed block of this durability or more is hard
}
impl Air {
    pub fn load(world: &Value) -> Air {
        let (s, e) = (&world["sound"], &world["sound"]["echo"]);
        let table = |k: &str, d: f32| {
            let mut out = [d; 12];
            for (i, z) in ZONES.iter().enumerate() { if let Some(x) = s[k][z].as_f64() { out[i] = x as f32 } }
            out[PORTAL as usize] = out[ROCK as usize];
            out[BUILT as usize] = out[ROCK as usize];
            out[ICE as usize] = out[ROCK as usize];
            out
        };
        Air { speed: table("speed_cells_per_second", 34.0), fade: table("fade_db_per_cell", 0.5), water_loss: 30.0, echo_loss: e["loss_db"].as_f64().unwrap_or(3.0) as f32, echo_far: 32.0, most: e["at_most"].as_u64().unwrap_or(6) as usize, hard_blows: 4 }
    }
}
/// What a straight line does to a sound: the loss without distance, the time, and whether there is rock on it.
fn cross(w: &World, r: &Rules, a: P, b: P) -> (f32, f32, bool) {
    let (d, s) = (line(a, b), &r.air);
    let n = (d * 2.0).ceil().max(1.0) as usize;
    let part = d / n as f32;
    let wet = |z: u8| z == 6 || z == 7;
    let (mut loss, mut time, mut rock, mut was) = (0.0, 0.0, false, None);
    // Where there is no air a sound goes only through rock, ice and water. In the caves there is a little gas.
    let dumb = w.airless && !r.systems.style(w.star, w.body).is_some_and(|s| s.sound);
    for i in 0..n {
        let k = (i as f32 + 0.5) / n as f32;
        let z = w.grid[cell([0, 1, 2].map(|j| a[j] + (b[j] - a[j]) * k))];
        if dumb && z < 6 && w.outside([0, 1, 2].map(|j| a[j] + (b[j] - a[j]) * k)) { loss += 200.0 * part.max(0.5) }
        loss += s.fade[z as usize] * part;
        time += part / s.speed[z as usize];
        rock |= z >= ROCK;
        if was.is_some_and(|x| wet(x) != wet(z)) { loss += s.water_loss }
        was = Some(z);
    }
    (loss, time, rock)
}
/// One copy of a sound as it reaches the ear: loudness, seconds, low-pass, where it seems to come from.
fn copy(loud: f32, time: f32, d: f32, rock: bool, from: P, echo: bool) -> Value {
    json!([loud, time, if rock { 500.0 } else { 12000.0 / (1.0 + d / 16.0) }, from, echo])
}
/// A sound of `db` at `a`, as heard at `ear`. The first is the direct one, then its echoes.
pub fn heard(w: &World, r: &Rules, db: f32, a: P, ear: P) -> Vec<Value> {
    let db = db + if w.outside(ear) { w.sky.air.db } else { 0.0 };
    let ring = if w.near_mark(r, "stone circle", a, 3.0) { 6.0 } else { 0.0 }; // it comes back twice as loud
    let (d, mut out) = (line(a, ear), vec![]);
    let (loss, first, rock) = cross(w, r, a, ear);
    let loud = db - 20.0 * d.max(1.0).log10() - loss;
    if loud > 0.0 { out.push(copy(loud, first, d, rock, a, false)) }
    let hard = |c: usize| match w.grid[c] { BUILT => w.blocks.get(&c).is_some_and(|b| r.matter.all[b.m as usize].blows >= r.air.hard_blows), z => z >= ROCK };
    let mut back: Vec<(f32, f32, f32, P)> = vec![];
    for k in (0..27).filter(|&k| k != 13) {
        let way = [k % 3 - 1, k / 3 % 3 - 1, k / 9 - 1].map(|x| x as f32);
        let long = (way[0].powi(2) + way[1].powi(2) + way[2].powi(2)).sqrt();
        let mut wall = a;
        for i in 1.. {
            let p = [0, 1, 2].map(|j| a[j] + way[j] * i as f32);
            if i as f32 * long > r.air.echo_far || !inside(p) { break }
            if w.grid[cell(p)] < ROCK { wall = p; continue }
            if hard(cell(p)) && i > 1 {
                let ((l1, t1, r1), (l2, t2, r2)) = (cross(w, r, a, wall), cross(w, r, wall, ear));
                let d = line(a, wall) + line(wall, ear);
                let loud = db - 20.0 * d.max(1.0).log10() - l1 - l2 - r.air.echo_loss + ring;
                if !r1 && !r2 && loud > 0.0 && t1 + t2 > first + 0.05 { back.push((loud, t1 + t2, d, wall)) }
            }
            break;
        }
    }
    // Of echoes that come together, the loudest is heard.
    back.sort_by(|x, y| y.0.total_cmp(&x.0));
    let mut kept: Vec<(f32, f32, f32, P)> = vec![];
    for e in back { if kept.len() < r.air.most && kept.iter().all(|k| (k.1 - e.1).abs() >= 0.02) { kept.push(e) } }
    out.extend(kept.into_iter().map(|e| copy(e.0, e.1, e.2, false, e.3, true)));
    out
}
/// Where the ear is: Daughter, or a point of this map that a link hangs on.
fn ear(w: &World, q: &Value) -> Option<At> {
    if let Some(p) = q["ear"].as_array() { return Some(At { space: false, p: [0, 1, 2].map(|k| p.get(k).and_then(Value::as_f64).unwrap_or(0.0) as f32) }).filter(|a| inside(a.p)) }
    w.her.at()
}
/// What could make a sound near the ear: creatures, things that lie there, and what has happened.
pub fn around(w: &World, r: &Rules, q: &Value) -> Value {
    let after = q["after"].as_u64().unwrap_or(0);
    let last = w.events.back().map_or(0, |e| e["n"].as_u64().unwrap_or(0));
    let Some(at) = ear(w, q) else { return json!({"last": last, "creatures": [], "things": [], "events": []}) };
    let far = if at.space { REACH } else { 45.0 };
    let near = |a: At| a.space == at.space && dist(a, at) <= far;
    let events: Vec<Value> = w.events.iter().rev().take_while(|e| e["n"].as_u64().unwrap_or(0) > after).filter(|e| e["kind"] != "daughter").take(60).filter_map(|e| {
        let id = e["id"].as_u64()? as u32;
        let c = w.at(id).map(|i| &w.all[i]).or(w.dead.iter().rev().map(|x| &x.1).find(|c| c.id == id))?;
        near(c.at()).then(|| json!({"kind": e["kind"], "text": e["text"], "id": id, "sp": c.sp, "p": c.p}))
    }).collect();
    json!({"last": last, "space": at.space, "at": at.p, "events": events,
        "creatures": w.all.iter().filter(|c| c.iron > 0 && near(c.at())).map(|c| json!([c.id, c.sp, c.p, c.v != [0.0; 3], c.hers])).collect::<Vec<_>>(),
        "things": w.things.iter().filter(|x| near(x.1) && dist(x.1, at) <= 12.0).map(|x| json!([x.0.id, x.0.title(&r.kinds), x.1.p])).collect::<Vec<_>>()})
}
/// Each of `sounds` [db, x, y, depth] as it is heard.
pub fn hear(w: &World, r: &Rules, q: &Value) -> Value {
    let at = ear(w, q);
    q["sounds"].as_array().into_iter().flatten().map(|s| {
        let n = |k: usize| s[k].as_f64().unwrap_or(0.0) as f32;
        let (db, p) = (n(0), [n(1), n(2), n(3)]);
        match at {
            Some(a) if !a.space && inside(p) => heard(w, r, db, p, a.p),
            // In Space and in Liminal spaces only what she carries or touches.
            _ => vec![copy(db, 0.0, 0.0, false, p, false)],
        }
    }).collect()
}
