//! The star of a world, its planets and their moons, and what their ground is like. The numbers come from the design's
//! system.js and styles.js: four rocky planets with air inside, four gas giants outside, and twelve moons without air.
use crate::daughter::*;
use crate::genetics::Rng;
use crate::things::Thing;
use crate::world::*;
use serde_json::{json, Value};

pub const PLANETS: u8 = 8;

#[derive(Clone, Copy, PartialEq, Debug)]
pub enum Sort { Rocky, Gas, Moon }
pub struct Body {
    pub sort: Sort,
    pub orbits: Option<u8>, // the planet that a moon goes round
    pub distance: f64,      // from its star, or from its planet
    period: f64,            // seconds for one turn
    angle: f64,             // degrees at time 0
    pub style: Option<u8>,
    show: Value,            // its size, colors and rings, for the page
}
/// One of the landscapes. The first four have air to breathe and a sea.
pub struct Style {
    pub name: String,
    pub air: bool,
    pub sound: bool,
    pub cast: Vec<u8>,
    pub warmth: f32,
    sea: f32,
    hills: usize,
    pub food: Vec<(String, f32)>,
    surface: [i32; 2], // levels of the layers, without air
    under: [i32; 2],
    deep: [i32; 2],
    relief: i32,
    craters: usize,
    spires: usize,
    canyons: usize,
    pub vents: usize,
    caves: f32,
    pool: f32, // the share of the surface under a frozen pool
    ocean: bool, // dark water under the ice
    v: Value,
}
#[derive(Default)]
pub struct Systems {
    stars: Vec<(Value, Vec<Body>)>,
    pub styles: Vec<Style>,
    pub unit: f64,  // seconds for one unit of distance round a planet, for the first ship
    pub least: f64, // seconds that any journey takes
}

impl Style {
    pub fn ocean(&self) -> bool { self.ocean }
}
impl Systems {
    pub fn load(space: &Value, species: impl Fn(&str) -> Option<u8>) -> Result<Systems, String> {
        let (all, looks) = (&space["systems"], &space["landscapes"]);
        let n = |v: &Value, d: f64| v.as_f64().unwrap_or(d);
        let two = |v: &Value, d: [i32; 2]| [0, 1].map(|k| v[k].as_i64().map_or(d[k], |x| x as i32));
        let mut styles = vec![];
        for s in looks["styles"].as_array().ok_or("no landscapes")? {
            let (land, g, layers) = (&s["land"], &s["ground"], &s["layers"]);
            let mean = |k: &str, d: f64| (n(&land[k][0], d) + n(&land[k][1], d)) as f32 / 2.0;
            let c = &looks["groups"][s["group"].as_str().unwrap_or("")];
            let names = [&c["alpha"], &c["beta"], &c["scavenger"], &c["herbivore"][0], &c["herbivore"][1], &c["herbivore"][2]];
            styles.push(Style {
                name: s["name"].as_str().unwrap_or("").into(), air: s["air"] == true, sound: s["sound"] == true,
                cast: if c.is_null() { vec![] } else { names.iter().map(|x| x.as_str().and_then(&species).ok_or(format!("no species is called {x}"))).collect::<Result<_, _>>()? },
                warmth: mean("warmth", 0.0), sea: mean("sea", 0.5), hills: mean("hills", 2.0).round() as usize,
                food: land["food"].as_object().into_iter().flatten().filter_map(|(k, v)| Some((k.clone(), v.as_f64()? as f32))).collect(),
                surface: two(&layers["Surface"], [14, 18]), under: two(&layers["Subsurface"], [19, 25]), deep: two(&layers["Deep"], [26, 31]),
                relief: n(&g["relief"], 3.0) as i32, craters: n(&g["craters"], 0.0) as usize, spires: n(&g["spires"], 0.0) as usize, canyons: n(&g["canyons"], 0.0) as usize, vents: n(&g["vents"], 0.0) as usize, caves: n(&g["caves"], 0.3) as f32,
                pool: n(&s["pool"]["share"], 0.0) as f32, ocean: !s["frozen_ocean"].is_null(), v: s.clone(),
            });
        }
        let mut stars = vec![];
        for s in all["systems"].as_array().ok_or("no star systems")? {
            let bodies = s["bodies"].as_array().ok_or("a star has no planets")?.iter().map(|b| Ok(Body {
                sort: match b["kind"].as_str() { Some("rocky") => Sort::Rocky, Some("gas") => Sort::Gas, Some("moon") => Sort::Moon, _ => return Err("a body of no known kind".to_string()) },
                orbits: b["orbits"].as_u64().map(|x| x as u8), distance: n(&b["distance"], 1.0), period: n(&b["period"], 1.0), angle: n(&b["angle"], 0.0),
                style: match b["style"].as_str() { None => None, Some(x) => Some(styles.iter().position(|s| s.name == x).ok_or(format!("no landscape is called {x}"))? as u8) },
                show: json!({"kind": b["kind"], "style": b["style"], "air": b["air"], "size": b["size"], "color": b["color"], "colors": b["colors"], "rings": b["rings"]}),
            })).collect::<Result<Vec<_>, _>>()?;
            stars.push((s["star"].clone(), bodies));
        }
        Ok(Systems { stars, styles, unit: n(&all["seconds_per_unit"], 20.0), least: n(&all["shortest_seconds"], 5.0) })
    }
    pub fn size(&self, star: u8, body: u8) -> f32 { self.body(star, body).show["size"].as_f64().unwrap_or(1.0) as f32 }
    pub fn bodies(&self) -> u8 { self.stars[0].1.len() as u8 }
    pub fn body(&self, star: u8, body: u8) -> &Body { &self.stars[star as usize].1[body as usize] }
    pub fn style(&self, star: u8, body: u8) -> Option<&Style> { self.body(star, body).style.map(|k| &self.styles[k as usize]) }
    /// Whether there is ground to stand on.
    pub fn ground(&self, star: u8, body: u8) -> bool { self.body(star, body).sort != Sort::Gas }
    /// Ground without air, where she needs her suit.
    pub fn airless(&self, star: u8, body: u8) -> bool { self.body(star, body).sort == Sort::Moon }
    pub fn turned(&self, b: &Body, time: f64) -> f64 { (b.angle / 360.0 + time / b.period).rem_euclid(1.0) }
    pub fn place(&self, star: u8, body: u8, time: f64) -> [f64; 2] {
        let b = self.body(star, body);
        let a = self.turned(b, time) * std::f64::consts::TAU;
        let [x, y] = b.orbits.map_or([0.0; 2], |p| self.place(star, p, time));
        [x + b.distance * a.cos(), y + b.distance * a.sin()]
    }
    /// How far apart two bodies are.
    pub fn apart(&self, star: u8, a: u8, b: u8, time: f64) -> f64 {
        let ([x, y], [i, j]) = (self.place(star, a, time), self.place(star, b, time));
        (x - i).hypot(y - j)
    }
    /// The length of a planet's year. A moon has that of its planet.
    pub fn year(&self, star: u8, body: u8) -> f64 { let b = self.body(star, body); b.orbits.map_or(b.period, |p| self.body(star, p).period) }
}

/// A world has one star, the one of its number. One where she has already been round another star keeps that one.
pub fn star_of(w: &World, r: &Rules, number: u32) -> u8 {
    if number == w.number { return w.star }
    w.her.visited.iter().rev().find(|v| v.0 == number).map_or((number % r.stars as u32) as u8, |v| v.1)
}
/// The nearest world that has this star. Another star is always another world.
pub fn world_of(w: &World, r: &Rules, star: u8) -> u32 {
    let n = w.number - w.number % r.stars as u32 + star as u32;
    if n == w.number { n + r.stars as u32 } else { n }
}

/// How fast the fastest ship she carries is, and its name.
pub fn ship<'a>(w: &'a World, r: &'a Rules) -> Option<(f32, &'a str)> {
    w.her.bag.iter().filter(|x| x.ship(r) > 0.0).max_by(|a, b| a.ship(r).total_cmp(&b.ship(r))).map(|x| (x.ship(r), x.title(&r.kinds)))
}
pub fn suited(w: &World, r: &Rules) -> bool { w.her.bag.iter().any(|x| r.crafts.suit(x)) }
/// No way from the ground into Space works without a ship.
pub fn can_fly(w: &World, r: &Rules) -> Result<(), String> {
    if ship(w, r).is_some() { return Ok(()) }
    Err("she cannot go into Space without a ship. A Star ship is joined from a Fallen star, which lies on Land, and a Goal, which floats in Thin air".into())
}
/// Whether she can come down on the ground of a body.
pub fn can_land(w: &World, r: &Rules, star: u8, body: u8) -> Result<(), String> {
    if !r.systems.ground(star, body) { return Err(format!("body {body} is a gas giant, and there is nothing to stand on. Its moons have ground")) }
    if r.systems.airless(star, body) && !suited(w, r) { return Err(format!("body {body} has no air. She needs a Space suit to land there, made of {}", r.crafts.recipe(r, "Space suit"))) }
    Ok(())
}
/// Whether she can be where she once was.
pub fn may_be(w: &World, r: &Rules, s: &crate::things::Stand) -> Result<(), String> {
    match s.realm { Realm::Space => can_fly(w, r), Realm::Map => can_land(w, r, s.place.1, s.place.2), _ => Ok(()) }
}
/// A kind of place by its name, also by the names that the layers of a moon have.
pub fn zone_named(n: &str) -> Option<usize> {
    match n.to_lowercase().as_str() { "sky" => Some(1), "surface" | "subsurface" => Some(4), "deep" => Some(7), n => ZONES.iter().position(|z| z.eq_ignore_ascii_case(n)) }
}
/// Something she cannot be without where she is now: her only ship in Space, her suit where there is no air.
pub fn keeps(w: &World, r: &Rules, k: usize) -> Result<(), String> {
    let x = &w.her.bag[k];
    let others = |f: &dyn Fn(&Thing) -> bool| w.her.bag.iter().enumerate().any(|(i, y)| i != k && f(y));
    let up = w.her.realm == Realm::Space || matches!(w.her.back, Some((Realm::Space, ..)));
    if up && x.ship(r) > 0.0 && !others(&|y| y.ship(r) > 0.0) { return Err("that is her only ship, and she is in Space".into()) }
    if w.airless && !up && r.crafts.suit(x) && !others(&|y| r.crafts.suit(y)) { return Err("that is her Space suit, and there is no air here".into()) }
    Ok(())
}

/// Nobody is left where she cannot stand. If a game was kept on ground that is no ground any more, or has no air, she is
/// in orbit there, with a ship lent to her.
pub fn settle(w: &mut World, r: &Rules) {
    let map = |x: Realm| matches!(x, Realm::Map);
    let back = w.her.back.is_some_and(|b| map(b.0));
    if !(map(w.her.realm) || back) || can_land(w, r, w.star, w.body).is_ok() { return }
    let (h, p) = (steady(16.0), [w.star as f32, w.body as f32, 16.0]);
    if back { w.her.back = Some((Realm::Space, p, h)) }
    if map(w.her.realm) { (w.her.realm, w.her.p, w.her.orbit) = (Realm::Space, p, h) }
    if ship(w, r).is_none() { if let Some(x) = r.kinds.new_thing("Star ship") { w.her.bag.push(x) } }
}

/// A journey between two bodies, on the way that `route` works out. She is in the orbit of neither.
#[derive(Clone, Copy, serde::Serialize, serde::Deserialize)]
pub struct Trip {
    pub from: u8, pub to: u8, pub left: f64, pub there: f64,
    /// The planets' time when she left, and the speed of her ship: her way follows from them.
    #[serde(default)]
    pub sky: Option<(f64, f32)>,
}
impl Trip {
    pub fn part(&self, t: f64) -> f64 { ((t - self.left) / (self.there - self.left)).clamp(0.0, 1.0) }
}
/// She leaves her orbit for another body.
pub fn set_out(w: &mut World, r: &Rules, to: u8, t: f64) -> f64 {
    let speed = ship(w, r).map_or(1.0, |s| s.0);
    let sky = w.planet_time();
    let secs = r.systems.seconds(w.star, w.body, to, sky, speed);
    w.her.trip = Some(Trip { from: w.body, to, left: t, there: t + secs, sky: Some((sky, speed)) });
    w.say("daughter", format!("She set out for body {to}{}. It takes {secs:.0} seconds.", past(w, r, to)), 0);
    secs
}
/// The planets that a journey from here swings past, in words.
fn past(w: &World, r: &Rules, to: u8) -> String {
    let all: Vec<String> = r.systems.past(w.star, w.body, to, w.planet_time()).iter().map(|b| format!("body {b}")).collect();
    if all.is_empty() { String::new() } else { format!(", swinging past {} for speed", all.join(" and ")) }
}
/// The way to a body with the ship she carries, for a journey not begun yet.
pub fn way(w: &World, r: &Rules, to: u8) -> Value {
    if to == w.body || to >= r.bodies { return Value::Null }
    ship(w, r).map_or(Value::Null, |s| r.systems.route(w.star, w.body, to, w.planet_time(), s.0).show())
}
/// The way she is on. A game kept while she flew the old, straight way did not note the planets' time and the ship.
fn under_way(w: &World, r: &Rules, x: &Trip) -> Value {
    let (sky, speed) = x.sky.unwrap_or((w.planet_time() - w.time() + x.left, ship(w, r).map_or(1.0, |s| s.0)));
    r.systems.route(w.star, x.from, x.to, sky, speed).show()
}
/// Whether she is there; if so, what to say.
pub fn arrive(w: &mut World, r: &Rules, t: f64) {
    let Some(x) = w.her.trip.filter(|x| t >= x.there && w.her.realm == Realm::Space) else { return };
    w.her.trip = None;
    let up = r.guess("arrive_height");
    w.her.travel = Some(Travel { to: (w.number, w.star, x.to), section: None, p: Some([w.star as f32, x.to as f32, up]) });
    w.her.orbit = steady(up);
    let text = format!("Arrived at body {}, height {up:.0}, at its steady speed of {:.0}.", x.to, steady(up));
    w.say("daughter", text.clone(), 0);
    if matches!(w.her.now, Some(Doing::Orbit { .. })) { w.her.done(text, Value::Null) } else { w.her.results.push(json!({"ok": true, "text": text})) }
}

/// A body in words: a planet with air, a gas giant, or a moon.
pub fn told(r: &Rules, star: u8, body: u8) -> String {
    let b = r.systems.body(star, body);
    let style = b.style.map_or("", |k| &r.systems.styles[k as usize].name);
    match b.sort { Sort::Rocky => format!("a rocky planet with air, {style}"), Sort::Gas => "a gas giant without ground".into(), Sort::Moon => format!("a moon of body {}, {style}, without air", b.orbits.unwrap_or(0)) }
}
/// The whole system as it stands now, for the page and for her own mind.
pub fn show(w: &World, r: &Rules) -> Value {
    let (star, t) = (&r.systems.stars[w.star as usize], w.planet_time());
    let ship = ship(w, r);
    let bodies: Vec<Value> = star.1.iter().enumerate().map(|(k, b)| {
        let k = k as u8;
        let mut v = b.show.clone();
        v["n"] = json!(k);
        v["pull"] = if b.sort == Sort::Gas { Value::Null } else { let p = crate::weight::Pull::new(r, w.star, k); json!({"g": p.g, "jump": p.leap}) };
        v["orbits"] = json!(b.orbits);
        v["distance"] = json!(b.distance);
        v["period"] = json!(b.period);
        v["angle"] = json!(r.systems.turned(b, t));
        v["name"] = json!(w.her.names.iter().find(|n| n.what == "body" && n.place == [w.number as i64, w.star as i64, k as i64]).map(|n| &n.name));
        v["here"] = json!(k == w.body && w.her.trip.is_none());
        v["visited"] = json!(k == w.body || w.her.visited.contains(&(w.number, w.star, k)));
        v["trip"] = if k == w.body { Value::Null } else { ship.map_or(Value::Null, |s| json!(r.systems.seconds(w.star, w.body, k, t, s.0).round())) };
        v
    }).collect();
    json!({"star": star.0["kind"], "color": star.0["color"], "size": star.0["size"], "world": w.number, "carries_ship": ship.map(|s| s.1), "speed": ship.map(|s| s.0), "suit": suited(w, r), "in_space": w.her.realm == Realm::Space,
        "bodies": bodies, "ship": w.her.trip.map(|x| json!({"name": ship.map(|s| s.1), "from": x.from, "to": x.to, "part": x.part(w.time()), "seconds_left": (x.there - w.time()).max(0.0).ceil(), "way": under_way(w, r, &x)}))})
}
/// The same in few words, for LOOK.
pub fn sketch(w: &World, r: &Rules) -> Value {
    let ship = ship(w, r);
    let t = w.planet_time();
    json!({"this_body": told(r, w.star, w.body), "ship": ship.map(|s| s.1), "space_suit": suited(w, r),
        "on_her_way": w.her.trip.map(|x| json!({"to_body": x.to, "seconds_left": (x.there - w.time()).max(0.0).ceil()})),
        "bodies": if w.her.realm == Realm::Space { (0..r.bodies).filter(|b| *b != w.body).map(|b| format!("{b}: {}{}", told(r, w.star, b), ship.map_or(String::new(), |s| format!(", {:.0} s away{}", r.systems.seconds(w.star, w.body, b, t, s.0), past(w, r, b))))).collect::<Vec<_>>() } else { vec![] }})
}

impl Style {
    /// The first land of a planet with air: how much is sea, and how many mountains.
    pub fn lay(&self) -> (f32, usize) { (self.sea, self.hills) }
    /// The ground of a moon: a bare surface with craters, spires and canyons, caves under it, and the deep, which is
    /// dark water where an ocean lies under the ice. It is made by rule from the seed, for every section.
    pub fn moon(&self, rng: &mut Rng) -> Vec<u8> {
        let n = N as i32;
        let mut h = smooth(rng, &[(5, 1.0), (12, 0.45)]);
        let (lo, hi) = h.iter().fold((f32::MAX, f32::MIN), |a, x| (a.0.min(*x), a.1.max(*x)));
        // The level where the rock begins: larger is lower.
        let base = self.surface[1] + 1;
        for x in &mut h { *x = base as f32 - (*x - lo) / (hi - lo) * self.relief as f32 }
        let at = |x: i32, y: i32| (y.clamp(0, n - 1) * n + x.clamp(0, n - 1)) as usize;
        for _ in 0..self.craters {
            let (cx, cy, wide) = (rng.f() * N as f32, rng.f() * N as f32, 4.0 + rng.f() * 5.0);
            for y in 0..n { for x in 0..n {
                let d = (x as f32 + 0.5 - cx).hypot(y as f32 + 0.5 - cy) / wide;
                if d < 0.8 { h[at(x, y)] += 2.0 * (1.0 - d * d) } else if d < 1.15 { h[at(x, y)] -= 1.2 }
            } }
        }
        for _ in 0..self.canyons {
            let (mut x, mut y, mut a) = (rng.f() * N as f32, rng.f() * N as f32, rng.f() * std::f32::consts::TAU);
            for _ in 0..70 {
                for (i, j) in [(0, 0), (1, 0), (0, 1), (1, 1)] { let (p, q) = (x as i32 + i, y as i32 + j); if (0..n).contains(&p) && (0..n).contains(&q) { h[at(p, q)] = h[at(p, q)].max(base as f32 - 0.2) } }
                a += (rng.f() - 0.5) * 0.7;
                (x, y) = (x + a.cos(), y + a.sin());
                if !(0.0..N as f32).contains(&x) || !(0.0..N as f32).contains(&y) { break }
            }
        }
        let mut top: Vec<i32> = h.iter().map(|x| (x.round() as i32).clamp(self.surface[0] + 1, base)).collect();
        // A frozen pool fills the lowest places with a flat sheet.
        let mut frozen = vec![false; N * N];
        if self.pool > 0.0 {
            let mut low: Vec<usize> = (0..N * N).collect();
            low.sort_by(|a, b| h[*b].total_cmp(&h[*a]));
            for &c in low.iter().take((self.pool * (N * N) as f32) as usize) { frozen[c] = true; top[c] = base - 1 }
        }
        for _ in 0..self.spires {
            let (x, y, tall) = (1 + rng.below(N - 2) as i32, 1 + rng.below(N - 2) as i32, 2 + rng.below(2) as i32);
            if frozen[at(x, y)] { continue }
            top[at(x, y)] = (top[at(x, y)] - tall).max(self.surface[0] - 2);
            let c = at(x + 1, y);
            if !frozen[c] { top[c] = (top[c] - tall + 1).max(self.surface[0] - 1) }
        }
        // Next to one another, two columns differ by no more than three levels.
        loop {
            let mut still = true;
            for y in 0..n { for x in 0..n {
                let lowest = [(1, 0), (-1, 0), (0, 1), (0, -1)].iter().map(|(a, b)| top[at(x + a, y + b)]).max().unwrap();
                if top[at(x, y)] < lowest - 3 { top[at(x, y)] = lowest - 3; still = false }
            } }
            if still { break }
        }
        let mut g = vec![ROCK; N * N * D];
        let put = |g: &mut Vec<u8>, x: i32, y: i32, z: i32, k: u8| if (0..n).contains(&x) && (0..n).contains(&y) && (TOP as i32..D as i32).contains(&z) { g[(z * n * n + y * n + x) as usize] = k };
        for y in 0..n { for x in 0..n {
            let t = top[at(x, y)];
            for z in TOP as i32..t { put(&mut g, x, y, z, if z >= t - 2 { 4 } else { 1 }) }
            if frozen[at(x, y)] { put(&mut g, x, y, t, ICE) }
            if self.ocean { for z in self.deep[0]..D as i32 { put(&mut g, x, y, z, 7) } }
        } }
        // Caves wind through the subsurface, and wider halls through the deep.
        let floor = if self.ocean { self.deep[0] - 1 } else { self.under[1] };
        let dig = |g: &mut Vec<u8>, rng: &mut Rng, [low, high]: [i32; 2], k: u8, share: f32, wide: i32, from: (i32, i32)| {
            let want = (share * (N * N) as f32 * (high - low + 1) as f32 * 0.5) as usize;
            let (mut x, mut y, mut z, mut a, mut dug) = (from.0 as f32, from.1 as f32, (low + high) as f32 / 2.0, rng.f() * 6.28, 0);
            for _ in 0..60_000 {
                if dug >= want { break }
                for i in 0..=wide { for j in 0..=wide { for l in 0..=1 {
                    let q = [x as i32 + i, y as i32 + j, (z as i32 + l).min(high)];
                    if (0..n).contains(&q[0]) && (0..n).contains(&q[1]) && g[(q[2] * n * n + q[1] * n + q[0]) as usize] == ROCK { put(g, q[0], q[1], q[2], k); dug += 1 }
                } } }
                a += (rng.f() - 0.5) * 1.3;
                (x, y) = (x + a.cos(), y + a.sin());
                z = (z + (rng.f() - 0.5) * 0.9).clamp(low as f32, high as f32 + 0.9);
                if !(1.0..N as f32 - 2.0).contains(&x) || !(1.0..N as f32 - 2.0).contains(&y) { x = x.clamp(1.0, N as f32 - 2.1); y = y.clamp(1.0, N as f32 - 2.1); a += 2.2 }
            }
        };
        let mid = (N as i32 / 2, N as i32 / 2);
        dig(&mut g, rng, [base + 1, floor], 4, self.caves, 1, mid);
        if !self.ocean { dig(&mut g, rng, [self.deep[0], D as i32 - 1], 7, self.caves + 0.1, 3, mid) }
        // Shafts lead down: from the surface into the caves, and from the caves into the deep.
        let open = |g: &Vec<u8>, x: i32, y: i32, z: i32| g[(z * n * n + y * n + x) as usize];
        for k in 0..self.vents.max(3) {
            for _ in 0..400 {
                let (x, y) = (2 + rng.below(N - 4) as i32, 2 + rng.below(N - 4) as i32);
                if frozen[at(x, y)] { continue }
                let cave = (base + 1..=floor).find(|&z| open(&g, x, y, z) == 4);
                let hall = (self.deep[0]..D as i32).find(|&z| open(&g, x, y, z) == 7);
                let (Some(a), Some(b)) = (cave, hall) else { continue };
                for z in top[at(x, y)]..a { put(&mut g, x, y, z, 4) }
                // Every second shaft goes all the way.
                if k % 2 == 0 { for z in a..b { if open(&g, x, y, z) != 4 { put(&mut g, x, y, z, if z >= self.deep[0] { 7 } else { 4 }) } } }
                break;
            }
        }
        g
    }
    pub fn lowest(&self) -> usize { self.surface[1] as usize }
    /// Each layer by its name.
    pub fn layer(&self, zone: u8, level: usize) -> &'static str {
        match zone { 1 => "Sky", 4 if level as i32 <= self.surface[1] => "Surface", 4 => "Subsurface", 7 => "Deep", ICE => "Ice", _ => ZONES[zone as usize] }
    }
    pub fn pool_of(&self) -> &str { self.v["pool"]["of"].as_str().unwrap_or("") }
    pub fn looks(&self) -> &str { self.v["looks"].as_str().unwrap_or("") }
}
/// Hills of smooth noise, a height for each cell across.
pub fn smooth(rng: &mut Rng, waves: &[(usize, f32)]) -> Vec<f32> {
    let mut h = vec![0f32; N * N];
    for &(size, amp) in waves {
        let k: Vec<f32> = (0..(size + 1) * (size + 1)).map(|_| rng.f()).collect();
        for y in 0..N { for x in 0..N {
            let (fx, fy) = (x as f32 / N as f32 * size as f32, y as f32 / N as f32 * size as f32);
            let (i, j) = (fx as usize, fy as usize);
            let s = |t: f32| t * t * (3.0 - 2.0 * t);
            let (u, v) = (s(fx.fract()), s(fy.fract()));
            let at = |a: usize, b: usize| k[b * (size + 1) + a];
            h[y * N + x] += amp * ((at(i, j) * (1.0 - u) + at(i + 1, j) * u) * (1.0 - v) + (at(i, j + 1) * (1.0 - u) + at(i + 1, j + 1) * u) * v);
        } }
    }
    h
}
