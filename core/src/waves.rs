//! Her sight in ten wavelength bands. Unlike the purple view, it needs light: from a star, from the warmth of
//! the thing itself, or sent out by her eyes, as each band has it. Up to three bands show at once.
use crate::daughter::*;
use crate::eyes::{grain, orbit_ray, paint, passing, Eyes};
use crate::smooth::{Ground, Met};
use crate::world::*;
use serde_json::{json, Value};

const STUFF: [&str; 16] = ["leaf", "wood", "flesh_warm", "flesh_cold", "bone_shell", "microbe_fungus", "water", "ice", "haze", "rock_earth", "metal", "glass_crystal", "cloth_paper", "fire_light", "star_stuff", "spirit"];
const LEAF: usize = 0;
const WOOD: usize = 1;
const WATER: usize = 6;
const FROZEN: usize = 7;
const HAZE: usize = 8;
const ROCKS: usize = 9;
const METAL: usize = 10;
const GLASS: usize = 11;
const CLOTH: usize = 12;
const SPIRIT: usize = 15;
pub const MOST: usize = 3;
const BACK: f32 = -1.0; // for a band in which a creature is hidden by something

/// What lights a band.
#[derive(Clone, Copy, PartialEq)]
enum Lamp { Star, Warmth, Eyes, Glow, Hum, Heart }
#[derive(Clone)]
pub struct Band {
    pub id: String,
    pub name: String,
    pub gene: String,
    pub shows: String,
    shade: [f32; 16], // 0 to 1, for each kind of stuff
    through: [bool; 16],
    lamp: Lamp,
    deep: f32,  // levels of water after which its starlight is halved
    clear: f32, // cells of water after which it fades to a third
    sky: f32,   // how bright the open sky is by day
}

/// Water and sky are not in the design, so these are the simulator's own guesses.
fn guesses(id: &str) -> (Lamp, f32, f32, f32) {
    match id {
        "red" => (Lamp::Star, 1.5, 4.0, 0.35), "green" => (Lamp::Star, 5.0, 14.0, 0.55), "blue" => (Lamp::Star, 9.0, 26.0, 0.9),
        "near_infrared" => (Lamp::Star, 0.5, 1.5, 0.1), "ultraviolet" => (Lamp::Star, 3.0, 8.0, 0.5), "far_infrared" => (Lamp::Warmth, 1.0, 1.0, 0.12),
        "x_ray" => (Lamp::Eyes, 1.0, 10.0, 0.02), "microwave" => (Lamp::Glow, 1.0, 1.0, 0.3), "radio" => (Lamp::Hum, 1.0, 3.0, 0.08), _ => (Lamp::Heart, 1.0, 80.0, 0.04),
    }
}
pub fn load(v: &Value) -> Vec<Band> {
    let order: Vec<&str> = v["brightness"]["order_of_bands"].as_array().into_iter().flatten().filter_map(|x| x.as_str()).collect();
    v["bands"].as_array().into_iter().flatten().map(|b| {
        let id = b["id"].as_str().unwrap_or("");
        let k = order.iter().position(|x| *x == id).unwrap_or(0);
        let text = |k: &str| b[k].as_str().unwrap_or("").to_string();
        let (lamp, deep, clear, sky) = guesses(id);
        // "flesh" stands for warm and cold flesh.
        let through = STUFF.map(|s| b["passes_through"].as_array().into_iter().flatten().any(|x| x.as_str().is_some_and(|x| s == x || (x == "flesh" && s.starts_with("flesh")))));
        Band { id: id.into(), name: text("name"), gene: text("gene"), shows: text("shows"), shade: STUFF.map(|s| v["brightness"]["substances"][s][k].as_f64().unwrap_or(0.0) as f32 / 9.0), through, lamp, deep, clear, sky }
    }).collect()
}

/// Choose what she sees: no bands is her own purple view.
pub fn set(w: &mut World, r: &Rules, s: &Value) -> Result<(), String> {
    let list = match &s["bands"] { Value::Array(l) => l.clone(), Value::Null => vec![], x => vec![x.clone()] };
    if list.len() > MOST { return Err(format!("she can tune to {MOST} bands at once at most")) }
    let mut to = vec![];
    for x in &list {
        let n = x.as_str().unwrap_or("").to_lowercase();
        let k = r.waves.iter().position(|b| b.id.replace('_', " ") == n.replace(['_', '-'], " ") || b.name.to_lowercase() == n).ok_or(format!("there is no band called {x}"))?;
        let b = &r.waves[k];
        if !w.her.genes.contains(&b.gene) { return Err(format!("she cannot see {} yet: it takes the {} gene", b.name.to_lowercase(), b.gene)) }
        if !to.contains(&(k as u8)) { to.push(k as u8) }
    }
    w.her.bands = to;
    Ok(())
}
/// The same as a step of a plan.
pub fn tune(w: &mut World, r: &Rules, s: &Value) -> Result<(), String> {
    set(w, r, s)?;
    let names: Vec<String> = w.her.bands.iter().map(|k| r.waves[*k as usize].name.to_lowercase()).collect();
    let data = show(&w.her, r)["tuned_to"].clone();
    w.her.done(if names.is_empty() { "She sees in her own purple again.".into() } else { format!("Her eyes are tuned to {}.", names.join(", ")) }, json!({"tuned": data}));
    Ok(())
}
/// Energy a second: the three visible bands cost nothing.
pub fn cost(h: &Daughter) -> f32 { h.bands.iter().filter(|b| **b > 2).count() as f32 * 0.05 }
pub fn show(h: &Daughter, r: &Rules) -> Value {
    json!({"tuned_to": h.bands.iter().map(|b| &r.waves[*b as usize].id).collect::<Vec<_>>(), "can_tune_to": r.waves.iter().filter(|b| h.genes.contains(&b.gene)).map(|b| json!({"band": b.id, "shows": b.shows})).collect::<Vec<_>>()})
}

/// How much light of this band there is at a spot, `t` away from her.
/// `wet` says whether it is in water.
fn lit(w: &World, r: &Rules, b: &Band, p: P, t: f32, lamp: f32, wet: bool) -> f32 {
    let from_lamp = if t <= lamp && !matches!(b.lamp, Lamp::Eyes | Lamp::Glow | Lamp::Hum | Lamp::Heart) { 0.85 } else { 0.0 };
    let own = match b.lamp {
        Lamp::Star => {
            let c = [p[0].clamp(0.0, 63.9), p[1].clamp(0.0, 63.9), p[2].clamp(TOP as f32, D as f32 - 0.1)];
            let roof = if wet { 0.5f32.powf((c[2] - 17.0).max(0.0) / b.deep) } else if c[2] >= 20.0 && w.grid[cell(c)] < ROCK { 0.12 } else { 1.0 };
            w.daylight(c) * roof
        }
        Lamp::Warmth => 1.0,
        Lamp::Eyes => 1.0 / (1.0 + (t / 14.0).powi(2)),
        Lamp::Glow => 0.7,
        Lamp::Hum => 0.3 + 2.5 * passing(w, r, At { space: false, p }, 1.0),
        Lamp::Heart => 0.35,
    };
    own.max(from_lamp)
}
fn block(w: &World, r: &Rules, c: usize) -> usize {
    match w.blocks.get(&c).map(|b| r.matter.all[b.m as usize].name.as_str()).unwrap_or("") {
        "Wood" | "Timber" | "Charcoal" => WOOD, "Glass" => GLASS, "Canvas" | "Fiber" => CLOTH,
        n if ["iron", "opper", "teel", "lloy", "ronze"].iter().any(|x| n.contains(x)) => METAL,
        _ => ROCKS,
    }
}

impl Eyes {
    /// The same as `look`, in the bands her eyes are tuned to. `light3` and `lit3` hold three numbers for each dot and creature.
    pub fn look_waves(&mut self, w: &World, r: &Rules, yaw: f32, pitch: f32, half: f32) {
        let bands: Vec<&Band> = w.her.bands.iter().map(|b| &r.waves[*b as usize]).collect();
        let wide = w.her.dots() as usize * 8;
        self.light.clear();
        self.light.resize(wide * wide, 0.0);
        self.far.clear();
        self.far.resize(wide * wide, 1e9);
        self.seen.clear();
        self.light3.clear();
        self.light3.resize(wide * wide * 3, 0.0);
        self.lit3.clear();
        let Some(at) = w.her.at() else { return };
        self.ground.fit(&w.grid);
        let t = w.time();
        let lamp = if w.her.has("light", t) { w.her.boosts.iter().filter(|b| b.what == "light").map(|b| b.add).fold(0.0, f32::max) } else { 0.0 };
        let day = if at.space { 0.0 } else { w.daylight(at.p) };
        let (sy, cy, sp, cp) = (yaw.sin(), yaw.cos(), pitch.sin(), pitch.cos());
        let (front, right, up) = ([cy * cp, sy * cp, sp], [-sy, cy, 0.0], [-cy * sp, -sy * sp, cp]);
        let g = &self.ground;
        paint(wide, &mut self.far, |x, y| {
            let (u, v) = (x / wide as f32 * 2.0 - 1.0, 1.0 - y / wide as f32 * 2.0);
            let d = [0, 1, 2].map(|k| front[k] + (right[k] * u + up[k] * v) * half);
            let l = (d[0] * d[0] + d[1] * d[1] + d[2] * d[2]).sqrt();
            let d = d.map(|x| x / l);
            let mut out = [0.0f32; 3];
            let far = if at.space {
                let (v, far) = orbit_ray(w, r, g, d, 12.0, 8);
                for (k, b) in bands.iter().enumerate() { out[k] = if far < 1e8 { 1.5 * v * b.shade[ROCKS] * if b.lamp == Lamp::Eyes { 0.1 } else { 1.0 } } else { 0.0 } }
                far
            } else { ray(w, r, g, &bands, at.p, d, lamp, day, &mut out) };
            (out.map(|x| x.min(1.0)), far)
        }, |i, l| self.light3[i * 3..i * 3 + 3].copy_from_slice(&l));
        let side = |id: u32, h: f32, alive: bool| crate::orbits::beside(r.guess("body_radius_seen"), (w.her.turned, at.p[2]), if alive { crate::orbits::of_creature(id) } else { crate::orbits::of_thing(id) }, h, t);
        let list = w.all.iter().filter(|c| c.iron > 0 && !c.hers).map(|c| (c.id, c.sp as f32, c.at(), c.iron as f32 / r.species[c.sp as usize].iron.max(1) as f32))
            .chain(w.things.iter().map(|(x, p)| (x.id, if x.custom.is_some() { 4000.0 } else if x.book > 0 { 1999.0 + x.book as f32 } else { 1000.0 + x.made.map_or(x.first().unwrap_or(0) as f32, |m| 100.0 + m as f32) }, *p, 1.0)));
        for (id, kind, p, iron) in list.filter(|x| x.2.space == at.space && dist(x.2, at) < 64.0) {
            let far = dist(p, at);
            // Iron shows in X-ray, and whoever has just sent a message shines in radio.
            let sent = kind < 1000.0 && w.signals.iter().rev().take(12).any(|s| s.by == id && t - s.t < s.send + 3.0);
            let own = |b: &Band| match b.lamp { Lamp::Eyes => 0.4 + 0.6 * iron.min(1.0), Lamp::Hum if sent => 4.0, _ => 1.0 };
            let one: [f32; 3] = std::array::from_fn(|k| bands.get(k).map_or(BACK, |b| if at.space { 1.0 } else { let s = between(w, r, b, at.p, p.p); if s < 0.03 { BACK } else { s * lit(w, r, b, p.p, far, lamp, matches!(w.grid[cell(p.p)], 6 | 7)) * own(b) } }));
            if one.iter().all(|x| *x < 0.02) { continue }
            let to = if at.space { side(id, p.p[2], kind < 1000.0) } else { [p.p[0] - at.p[0], p.p[1] - at.p[1], at.p[2] - p.p[2]] };
            self.seen.extend([id as f32, kind, to[0], to[1], to[2], one.iter().fold(0.0, |a: f32, b| a.max(*b))]);
            self.lit3.extend(one);
        }
    }
}
/// A steady scatter of stars over the sky.
fn star(d: [f32; 3], dark: f32) -> f32 {
    let k = d.map(|x| (x * 90.0).floor() as i32);
    if grain(k[0], k[1], k[2]) > 0.9965 { dark } else { 0.0 }
}
/// The part of a band's light that comes through from one spot to another.
fn between(w: &World, r: &Rules, b: &Band, a: P, p: P) -> f32 {
    let far = line(a, p);
    let n = (far * 2.0).ceil().max(1.0) as usize;
    let (mut s, mut last) = (1.0f32, cell(a));
    let step = far / n as f32;
    for i in 1..n {
        let q = [0, 1, 2].map(|k| a[k] + (p[k] - a[k]) * i as f32 / n as f32);
        let c = cell(q);
        let z = w.grid[c];
        if matches!(z, 6 | 7) { s *= (-step / b.clear).exp() }
        if c != last && z >= ROCK {
            let stuff = if z == BUILT { block(w, r, c) } else if z == PORTAL { SPIRIT } else { ROCKS };
            if b.through[stuff] { s *= 0.5 } else { return 0.0 }
        }
        last = c;
        if s < 0.03 { return 0.0 }
    }
    s
}
/// One ray over the smooth land, in all her bands. It ends where the last of them is stopped, and gives back how far that is.
fn ray(w: &World, r: &Rules, g: &Ground, bands: &[&Band], eye: P, look: [f32; 3], lamp: f32, day: f32, out: &mut [f32; 3]) -> f32 {
    let d = [look[0], look[1], -look[2]]; // depth grows downward
    let on = |t: f32| [0, 1, 2].map(|j| eye[j] + d[j] * t);
    let mut far = 1e9f32;
    let mut through = [1.0f32; 3];
    let air = w.sky.air.vision.min(1.0) * 90.0;
    let mut wet = matches!(w.grid[cell(eye)], 6 | 7);
    let stopped = g.follow(eye, d, 90.0, |met| {
        match met {
            Met::Clear { t0, t1, zone } => {
                wet = matches!(zone, 6 | 7);
                let mid = on((t0 + t1) / 2.0);
                for (i, b) in bands.iter().enumerate() {
                    if through[i] < 0.02 { continue }
                    let (long, stuff) = if matches!(zone, 6 | 7) { (b.clear, WATER) } else { (if b.through[HAZE] { 200.0 } else { air }, HAZE) };
                    let keep = (-(t1 - t0) / long).exp();
                    out[i] += through[i] * (1.0 - keep) * b.shade[stuff] * lit(w, r, b, mid, t0, lamp, wet) * 0.7;
                    through[i] *= keep;
                }
            }
            Met::Leaves { t, thick, shade } => {
                for (i, b) in bands.iter().enumerate() {
                    if through[i] < 0.02 { continue }
                    let thick = if b.through[LEAF] { thick * 0.25 } else { thick };
                    out[i] += through[i] * thick * b.shade[LEAF] * (0.35 + 0.65 * shade) * lit(w, r, b, on(t), t, lamp, wet);
                    through[i] *= 1.0 - thick;
                }
                if through[..bands.len()].iter().all(|x| *x < 0.02) { far = far.min(t); return false }
            }
            Met::Water { t, up, .. } => {
                let p = on(t);
                let s = w.time() as f32 * 0.35;
                let wave = g.soft([p[0] * 0.7 + s, p[1] * 1.1, s * 0.6]) * 0.6 + g.soft([p[0] * 2.3 - s, p[1] * 3.1, s]) * 0.4 / (1.0 + t * 0.05);
                let crest = ((wave - 0.42) * 3.0).clamp(0.0, 1.0);
                for (i, b) in bands.iter().enumerate() {
                    if through[i] < 0.02 { continue }
                    let skin = (0.14 + 0.2 * crest * crest) * (0.4 + 0.6 * up) * if b.through[WATER] { 0.25 } else { 1.0 };
                    out[i] += through[i] * skin * b.shade[WATER] * (0.75 + 0.6 * crest) * lit(w, r, b, p, t, lamp, true);
                    through[i] *= 1.0 - skin;
                }
            }
            Met::Solid { t, n, zone, cell: c, inside } => {
                if far > 1e8 { far = t }
                let p = on(t);
                // The light on a surface is the light just in front of it.
                let front = on((t - 0.05).max(0.0));
                let rough = g.grain(p, t);
                // Grass grows where dry land is level.
                let grass = if zone == ROCK && !wet && !inside && !w.airless { (((-n[2] - 0.72) * 6.0).min((g.lawn(p) - 0.45) * 7.0) + (rough - 0.4) * 3.0).clamp(0.0, 1.0) } else { 0.0 };
                let stuff = if zone == ICE { FROZEN } else if zone == BUILT { block(w, r, c) } else if zone == PORTAL { SPIRIT } else { ROCKS };
                let facing = -(n[0] * d[0] + n[1] * d[1] + n[2] * d[2]).min(0.0);
                let shape = if inside { 0.7 } else { 0.58 + 0.27 * (0.5 - 0.5 * n[2]) + 0.15 * facing };
                let mut open = false;
                for (i, b) in bands.iter().enumerate() {
                    if through[i] < 0.02 { continue }
                    let glow = if zone == PORTAL && matches!(b.lamp, Lamp::Heart | Lamp::Hum) { 1.0 } else { lit(w, r, b, front, t, lamp, wet) };
                    let shade = b.shade[stuff] + (b.shade[LEAF] - b.shade[stuff]) * grass;
                    let solid = if b.through[stuff] { 0.5 } else { 1.0 };
                    out[i] += through[i] * solid * shade * shape * (0.7 + 0.6 * rough) * glow;
                    through[i] *= 1.0 - solid;
                    if through[i] >= 0.02 { open = true; far = t }
                }
                if !open { far = far.max(t); return false }
            }
        }
        true
    });
    if !stopped {
        let day = if w.airless { 0.0 } else { day }; // without air the sky is black, and the stars stand in it by day
        // Open sky above, and nothing to see past the sides of the map.
        for (i, b) in bands.iter().enumerate() {
            let up = (look[2] * 4.0 + 0.6).clamp(0.0, 1.0);
            out[i] += through[i] * up * (b.sky * if b.lamp == Lamp::Star { day } else { 1.0 } + star(look, if b.lamp == Lamp::Heart { 1.0 } else { (0.6 - day).max(0.0) }));
        }
    }
    far
}

/// What she, or the body she is in, can eat within 24 cells and in plain sight: the nearest first, 400 at most.
/// While an effect shows her all food, it is 64 cells and through walls.
pub fn food(w: &World, r: &Rules) -> Value {
    let Some(at) = w.her.at() else { return json!([]) };
    let e = &r.energy;
    let me = w.her.body.and_then(|b| w.at(b));
    let diet = me.map_or(&e.her, |i| &e.diets[w.all[i].sp as usize]);
    let name = me.map_or("", |i| r.species[w.all[i].sp as usize].name.as_str());
    let bad = |from: &str| e.effects.iter().any(|x| x.from == from && x.harmful() && (x.only.is_empty() || x.only.iter().any(|n| n == name)) && !x.immune.iter().any(|n| n == name));
    let everywhere = w.her.has("food shown", w.time());
    let far = if everywhere { 64.0 } else { 24.0 };
    let sees = |p: At| p.space == at.space && dist(p, at) <= far && (at.space || everywhere || clear(w, at.p, p.p));
    let mut out: Vec<(f32, Value)> = vec![];
    if let Some(i) = me {
        for c in w.all.iter().filter(|c| !c.hers && r.eats[w.all[i].sp as usize].contains(&c.sp) && w.huntable(r, c) && sees(c.at())) {
            let n = &r.species[c.sp as usize].name;
            out.push((0.0, json!([n, c.p, e.diets[c.sp as usize].bite, bad(n), c.id])));
        }
    }
    // Things in sight. The page knows which of them give energy.
    for (x, p) in w.things.iter().filter(|x| sees(x.1)) {
        if x.book == 0 { out.push((0.0, json!(["", p.p, x.title(&r.kinds), false, x.id]))) }
    }
    let t = w.time();
    for &f in &diet.foods {
        let food = &e.foods[f as usize];
        if food.name == "Remains" {
            for x in w.larder.remains.iter().filter(|x| sees(x.at)) { out.push((dist(x.at, at), json!([food.name, x.at.p, food.portion, bad(&food.name)]))) }
        } else if !at.space {
            // Whole fields can be ripe, so it looks outward and stops once there is plenty.
            let mut n = 0;
            for (far, c) in w.larder.ripe_all(f, at.p, far, t) {
                if !everywhere && !clear(w, at.p, center(c)) { continue }
                out.push((far, json!([food.name, center(c), food.portion, bad(&food.name)])));
                n += 1;
                if n == 400 { break }
            }
        }
    }
    out.sort_by(|a, b| a.0.total_cmp(&b.0));
    out.truncate(400);
    json!(out.into_iter().map(|x| x.1).collect::<Vec<_>>())
}
fn clear(w: &World, a: P, p: P) -> bool {
    let n = (line(a, p) * 2.0).ceil().max(1.0) as usize;
    (1..n).all(|i| w.grid[cell([0, 1, 2].map(|k| a[k] + (p[k] - a[k]) * i as f32 / n as f32))] < ROCK)
}
