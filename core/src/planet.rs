//! Each planet as a globe: how it turns, what weather it has, and the 18 sections its surface is made of.
//! The same rules are written in planet.js; both give the same sun and the same weather.

use crate::genetics::Rng;
use crate::genetics::Species;
use crate::world::*;
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};

pub const HOME: u8 = 6; // the first section of every planet: column 0, row 1
const COLS: i32 = 6;
const ROWS: i32 = 3;
const PATCH: usize = 8; // the sun is worked out for patches this wide
const CHANGE: f64 = 20.0; // seconds from one weather to the next
const DAY: u8 = 1;
const NIGHT: u8 = 2;
const EDGES: u8 = 4; // dawn and dusk
pub const SIDES: [&str; 4] = ["west", "east", "north", "south"];

pub fn home() -> u8 { HOME }
pub fn is_home(s: &u8) -> bool { *s == HOME }

/// The planet's own dice, the same as in planet.js.
struct Dice(u32);
impl Dice {
    fn f(&mut self) -> f64 {
        self.0 = self.0.wrapping_add(0x6d2b79f5);
        let s = self.0;
        let mut t = (s ^ (s >> 15)).wrapping_mul(1 | s);
        t = t.wrapping_add((t ^ (t >> 7)).wrapping_mul(61 | t)) ^ t;
        (t ^ (t >> 14)) as f64 / 4294967296.0
    }
}
fn mix(n: &[u32]) -> u32 {
    n.iter().fold(0x51ed270b, |h: u32, v| (h ^ v).wrapping_mul(0x9e3779b1) ^ (h >> 13))
}

/// One kind of weather, and what it does.
#[derive(Default)]
pub struct Kind {
    pub name: String,
    often: [f64; 3], // in cold, mild and warm places
    seconds: [f64; 2],
    only: Option<String>,
    does: Air,
}
#[derive(Clone, Copy)]
pub struct Air {
    pub light: f32,
    pub vision: f32,
    pub db: f32,
    pub scent: f32,
    pub message: f32,
    pub fliers: f32,
    pub walkers: f32,
    pub drift: f32,
    pub regrow: f32,
    pub rest: f32,
    pub least: f32, // it is never darker than this
    pub channels: f32,
}
impl Default for Air {
    fn default() -> Air { Air { light: 1.0, vision: 1.0, db: 0.0, scent: 1.0, message: 1.0, fliers: 1.0, walkers: 1.0, drift: 1.0, regrow: 1.0, rest: 1.0, least: 0.0, channels: 0.0 } }
}
impl Air {
    fn read(v: &Value) -> Air {
        let f = |k: &str, d: f32| v[k].as_f64().map_or(d, |x| x as f32);
        Air { light: f("light", 1.0), vision: f("vision", 1.0), db: f("sound_db", 0.0), scent: f("scent_reach", 1.0), message: f("message_reach", 1.0), fliers: f("fliers_speed", 1.0), walkers: f("walkers_speed", 1.0),
            drift: f("carries_drifters", 1.0), regrow: f("plants_regrow", 1.0), rest: f("rest_cost", 1.0), least: f("light_at_least", 0.0), channels: f("channels", 0.0) }
    }
    fn toward(a: &Air, b: &Air, k: f32) -> Air {
        let m = |x: f32, y: f32| x + (y - x) * k;
        Air { light: m(a.light, b.light), vision: m(a.vision, b.vision), db: m(a.db, b.db), scent: m(a.scent, b.scent), message: m(a.message, b.message), fliers: m(a.fliers, b.fliers), walkers: m(a.walkers, b.walkers),
            drift: m(a.drift, b.drift), regrow: m(a.regrow, b.regrow), rest: m(a.rest, b.rest), least: m(a.least, b.least), channels: m(a.channels, b.channels) }
    }
}

/// What the design says about every planet.
pub struct Planets {
    pub kinds: Vec<Kind>,
    pub awake: Vec<u8>, // by species: the parts of the day it is awake in
    drifters: Vec<u8>,
    pub marks: Vec<String>,
}
impl Planets {
    pub fn load(world: &Value, species: &[Species]) -> Result<Planets, String> {
        let p = &world["planet"];
        let kinds = p["weather"]["table"].as_array().ok_or("no weather")?.iter().map(|k| Kind {
            name: k["name"].as_str().unwrap_or("").into(), often: [0, 1, 2].map(|i| k["often"][i].as_f64().unwrap_or(0.0)), seconds: [0, 1].map(|i| k["seconds"][i].as_f64().unwrap_or(60.0)),
            only: k["only"].as_str().map(String::from), does: Air::read(&k["does"]),
        }).collect();
        let list = |k: &str, n: &str| p["night"]["awake"][k].as_array().is_some_and(|a| a.iter().any(|x| x == n));
        let awake = species.iter().map(|s| {
            let v = [("day", DAY), ("night", NIGHT), ("dawn_and_dusk", EDGES)].iter().filter(|x| list(x.0, &s.name)).fold(0, |a, x| a | x.1);
            if v == 0 { DAY | NIGHT | EDGES } else { v }
        }).collect();
        Ok(Planets { kinds, awake, drifters: species.iter().enumerate().filter(|x| x.1.name == "Dandelion seed").map(|x| x.0 as u8).collect(),
            marks: p["landmark_kinds"].as_array().into_iter().flatten().filter_map(|x| x.as_str().map(String::from)).collect() })
    }
    pub fn never_sleeps(&self, sp: u8) -> bool { self.awake[sp as usize] == DAY | NIGHT | EDGES }
    pub fn kind(&self, name: &str) -> Option<u8> { self.kinds.iter().position(|k| k.name.eq_ignore_ascii_case(name)).map(|i| i as u8) }
}

/// How a planet turns.
#[derive(Clone, Copy, Default)]
pub struct Spin { pub day: f64, pub tilt: f64, pub way: f64, pub year: f64, pub start: f64 }
pub fn spin(number: u32, star: u8, body: u8) -> Spin {
    if star == 0 && body == 0 { return Spin { day: 1200.0, tilt: 23.0, way: 1.0, year: 24.0, start: 9.0 } }
    let mut r = Dice(mix(&[number, star as u32, body as u32, 7]));
    Spin { day: 600.0 + 60.0 * (r.f() * 51.0).floor(), tilt: (r.f() * 46.0).floor(), way: if r.f() < 0.125 { -1.0 } else { 1.0 }, year: 12.0 + (r.f() * 37.0).floor(), start: (r.f() * 24.0).floor() }
}
pub fn place(section: u8, x: f32, y: f32) -> [f64; 2] {
    let (col, row) = (section as i32 % COLS, section as i32 / COLS);
    [col as f64 * 60.0 + x as f64 * 60.0 / N as f64, 90.0 - row as f64 * 60.0 - y as f64 * 60.0 / N as f64]
}
/// How high the sun is, in degrees, and the hour of the day there.
pub fn sun(p: &Spin, time: f64, [azimuth, altitude]: [f64; 2]) -> (f64, f64) {
    let days = time / p.day;
    let lean = (p.tilt * (std::f64::consts::TAU * days / p.year).sin()).to_radians();
    let hour = (p.start + days * 24.0 + p.way * azimuth / 15.0).rem_euclid(24.0);
    let (a, f) = (((hour - 12.0) * 15.0).to_radians(), altitude.to_radians());
    ((f.sin() * lean.sin() + f.cos() * lean.cos() * a.cos()).clamp(-1.0, 1.0).asin().to_degrees(), hour)
}
pub fn bright(up: f64) -> f64 { ((up.to_radians().sin() + 0.1) / 0.6).clamp(0.0, 1.0) }
fn part(up: f64, hour: f64) -> &'static str { if up >= 10.0 { "day" } else if up <= -6.0 { "night" } else if hour < 12.0 { "dawn" } else { "dusk" } }

/// The weather of a section, which goes on where it was after a pause.
#[derive(Clone, Serialize, Deserialize, Default)]
pub struct Spell {
    n: u32,
    pub kind: u8,
    was: u8,
    since: f64,
    until: f64,
    #[serde(default)]
    picked: bool, // she chose it
}
/// The sky over one section, as it is this second.
#[derive(Clone, Default)]
pub struct Sky {
    pub spin: Spin,
    pub spell: Spell,
    pub air: Air,
    pub up: Vec<f32>,
    grow: Vec<f32>,
    mean: Vec<f32>,
    parts: Vec<u8>, // the part of the day at each patch
    day: i64,
    pub bolts: Vec<(f64, P)>, // lightning of the last few seconds
    next: f64,
}
fn patch(p: P) -> usize { (p[1] as usize).min(N - 1) / PATCH * (N / PATCH) + (p[0] as usize).min(N - 1) / PATCH }

/// A section that was not there from the start.
#[derive(Clone, Serialize, Deserialize)]
pub struct Land {
    pub recipe: Value,
    pub seed: u32,
    pub sea: String, // one bit for each cell across, as hexadecimal
}
impl Land {
    pub fn wet(&self, x: usize, y: usize) -> bool {
        let c = y * N + x;
        self.sea.as_bytes().get(c / 4).and_then(|b| (*b as char).to_digit(16)).is_some_and(|d| d >> (3 - c % 4) & 1 == 1)
    }
    pub fn fits(&self) -> bool { self.sea.len() == N * N / 4 && self.sea.bytes().all(|b| b.is_ascii_hexdigit()) && self.sea.bytes().any(|b| b != b'f') && self.sea.bytes().any(|b| b != b'0') }
    pub fn num(&self, k: &str, d: f32) -> f32 { self.recipe[k].as_f64().map_or(d, |x| x as f32) }
    pub fn food(&self, name: &str) -> f32 { self.recipe["food"][name].as_f64().map_or(1.0, |x| x.clamp(0.75, 1.5) as f32) }
    /// How many of a species there are here at the start, against the usual number.
    pub fn many(&self, name: &str, usual: usize) -> usize {
        let has = |k: &str| self.recipe[k].as_array().is_some_and(|a| a.iter().any(|x| x == name));
        if has("many") { usual * 2 } else if has("few") { (usual / 2).max(2) } else { usual }
    }
}
/// Which cells of a map are over water, in the same form.
pub fn coast(w: &World) -> String {
    let wet = |c: usize| matches!(w.grid[17 * N * N + c], 6 | 7) || (w.grid[17 * N * N + c] == SHORE && matches!(w.grid[(D - 1) * N * N + c], 6 | 7));
    (0..N * N / 4).map(|i| char::from_digit((0..4).fold(0, |a, k| a << 1 | wet(i * 4 + k) as u32), 16).unwrap()).collect()
}
/// A map from high above, a letter for each cell across: sea, shore, land, portal, block, or how high a rock stands (1 to 9).
pub fn face(grid: &[u8], bare: bool) -> String {
    // A moon: the height of its rock, its ice, and the holes that lead down.
    if bare {
        return (0..N * N).map(|c| {
            let d = (TOP..D).find(|d| !matches!(grid[d * N * N + c], 0..=7)).unwrap_or(D - 1);
            match grid[d * N * N + c] { crate::world::ICE => 'i', PORTAL => 'p', BUILT => 'b', _ if d > 20 => 'o', _ => char::from_digit((20 - d).clamp(1, 9) as u32, 10).unwrap() }
        }).collect();
    }
    (0..N * N).map(|c| {
        let d = (TOP..D).find(|d| !matches!(grid[d * N * N + c], 0..=3)).unwrap_or(D - 1);
        match grid[d * N * N + c] { 4 => 'l', SHORE => 's', 6 | 7 => 'w', PORTAL => 'p', BUILT => 'b', _ => char::from_digit((17 - d.min(16)).clamp(1, 9) as u32, 10).unwrap() }
    }).collect()
}
/// The section and the point she stands in after stepping over an edge.
pub fn cross(section: u8, p: P) -> (u8, P) {
    let (mut col, mut row, n) = (section as i32 % COLS, section as i32 / COLS, N as f32);
    let [mut x, mut y, z] = p;
    if x < 0.0 { col -= 1; x += n } else if x >= n { col += 1; x -= n }
    if y < 0.0 { if row == 0 { col += 3; y = -y } else { row -= 1; y += n } } else if y >= n { if row == ROWS - 1 { col += 3; y = 2.0 * n - y } else { row += 1; y -= n } }
    ((row * COLS + col.rem_euclid(COLS)) as u8, [x.clamp(0.0, n - 0.01), y.clamp(0.0, n - 0.01), z])
}
/// The section over each edge: west, east, north, south.
pub fn beside(section: u8) -> [u8; 4] {
    let m = N as f32 / 2.0;
    [[-0.5, m, 0.0], [N as f32 + 0.5, m, 0.0], [m, -0.5, 0.0], [m, N as f32 + 0.5, 0.0]].map(|p| cross(section, p).0)
}
/// How far a section is from the first one, in words she can say.
pub fn lands(section: u8) -> Option<String> {
    let (east, south) = ((section as i32 % COLS + 3) % COLS - 3, section as i32 / COLS - 1);
    let n = |k: i32| if k.abs() == 1 { "one land".to_string() } else { format!("{} lands", ["no", "one", "two", "three"][k.unsigned_abs().min(3) as usize]) };
    let ew = (east != 0).then(|| format!("{} {}", n(east), if east > 0 { "east" } else { "west" }));
    let ns = (south != 0).then(|| if ew.is_some() { format!("one {}", if south > 0 { "south" } else { "north" }) } else { format!("one land {}", if south > 0 { "south" } else { "north" }) });
    match (ew, ns) { (Some(a), Some(b)) => Some(format!("{a} of where we began, and {b}")), (Some(a), None) | (None, Some(a)) => Some(format!("{a} of where we began")), _ => None }
}

impl World {
    /// The planet's own clock, which goes on while another of its sections stands still.
    pub fn planet_time(&self) -> f64 { self.time() + self.ahead }
    pub fn at_place(&self) -> (u32, u8, u8, u8) { (self.number, self.star, self.body, self.section) }
    /// Whether the weather reaches there: the air, the ground, the shore and the top of the sea.
    pub fn outside(&self, p: P) -> bool { let (c, k) = (cell(p), cell(p) / N / N); if self.airless { matches!(self.grid[c], 1 | 4) && k <= self.open } else if crate::living::cave(false, &self.grid, c) { false } else { matches!(self.grid[c], 2..=5) || (self.grid[c] == 6 && k == 17) } }
    pub fn near_mark(&self, r: &Rules, name: &str, p: P, within: f32) -> bool {
        self.mark.is_some_and(|(k, at)| r.planets.marks[k as usize] == name && (at[0] - p[0]).hypot(at[1] - p[1]) <= within && (at[2] - p[2]).abs() <= within.max(3.0))
    }
    /// 0.05 at night to 1, with what the weather takes.
    pub fn daylight(&self, p: P) -> f32 {
        let l = 0.05 + 0.95 * bright(self.sky.up[patch(p)] as f64) as f32;
        (l * self.sky.air.light).max(self.sky.air.least)
    }
    pub fn growth(&self, r: &Rules, p: P) -> f32 { self.sky.grow[patch(p)] * if self.near_mark(r, "giant tree", p, 6.0) { 2.0 } else { 1.0 } }
    /// Outside its hours a creature moves slowly and hunts only when it must.
    pub fn asleep(&self, r: &Rules, sp: u8, a: At) -> bool { !a.space && r.planets.awake[sp as usize] & self.sky.parts[patch(a.p)] == 0 }
    /// What the weather does to the speed of something there.
    pub fn slowed(&self, r: &Rules, a: At, sp: Option<u8>) -> f32 {
        if a.space || !self.outside(a.p) { return 1.0 }
        let air = &self.sky.air;
        match self.grid[cell(a.p)] { 2 | 3 if sp.is_some_and(|s| r.planets.drifters.contains(&s)) => air.drift, 2 | 3 => air.fliers, 4 | 5 => air.walkers, _ => 1.0 }
    }
    /// What the place does to the cost of resting there.
    pub fn resting(&self, r: &Rules, a: At) -> f32 {
        if a.space { 1.0 } else if self.near_mark(r, "hot spring", a.p, 3.0) { 0.0 } else if self.outside(a.p) { self.sky.air.rest } else { 1.0 }
    }
    fn warmth(&self) -> f32 {
        if self.airless { return 0.0 }
        ((if self.section as i32 / COLS == 1 { 0.7 } else { 0.3 }) + self.land.as_ref().map_or(self.mild, |l| l.num("warmth", 0.0)) * 0.25).clamp(0.0, 1.0)
    }
    fn dice(&self) -> u32 { mix(&[self.number, self.star as u32, self.body as u32, self.section as u32]) }
    fn draw(&self, r: &Rules, n: u32) -> u8 {
        let k = ((self.warmth() * 3.0) as usize).min(2);
        let mut d = Dice(mix(&[self.dice(), n, 57]));
        d.f();
        let mut t = d.f() * r.planets.kinds.iter().map(|w| w.often[k]).sum::<f64>();
        for (i, w) in r.planets.kinds.iter().enumerate() { t -= w.often[k]; if t < 0.0 { return i as u8 } }
        0
    }
    fn spell(&self, r: &Rules, n: u32) -> (u8, f64) {
        let mut d = Dice(mix(&[self.dice(), n, 31]));
        d.f();
        if self.airless {
            // There is no weather without air. Methane haze has air enough for fog and wind.
            let name = if r.systems.style(self.star, self.body).is_some_and(|s| s.sound) { ["fog", "wind"][(d.f() < 0.4) as usize] } else { "clear" };
            return (r.planets.kind(name).unwrap_or(0), (120.0 + 180.0 * d.f()).round());
        }
        let mut kind = self.draw(r, n);
        if n > 0 && kind == self.draw(r, n - 1) { kind = 0 }
        let now = r.planets.kinds[kind as usize].only.as_deref();
        if now.is_some_and(|o| o != self.sun_now([N as f32 / 2.0; 3]).2) { kind = 0 }
        let [a, b] = r.planets.kinds[kind as usize].seconds;
        (kind, (a + (b - a) * d.f()).round())
    }
    /// The sun's height, the hour, and the part of the day at a point.
    pub fn sun_now(&self, p: P) -> (f64, f64, &'static str) {
        let (up, hour) = sun(&self.sky.spin, self.planet_time(), place(self.section, p[0], p[1]));
        (up, hour, part(up, hour))
    }
    /// She picks the weather for a while.
    pub fn set_weather(&mut self, kind: u8, seconds: f64) {
        let t = self.time();
        let s = &mut self.sky.spell;
        (s.was, s.kind, s.since, s.until, s.picked) = (s.kind, kind, t, t + seconds, true);
        self.sky.next = t + 10.0;
    }
}

/// Once a second: the sun moves on, and the weather with it.
pub fn turn(w: &mut World, r: &Rules) {
    let (t, planet) = (w.time(), w.planet_time());
    let wide = N / PATCH;
    if w.sky.up.is_empty() {
        w.sky.spin = spin(w.number, w.star, w.body);
        // Its year is the time it takes to go once round its star.
        if (w.number, w.body) != (0, 0) { w.sky.spin.year = (r.systems.year(w.star, w.body) / w.sky.spin.day).round().max(1.0) }
        (w.sky.up, w.sky.grow, w.sky.mean, w.sky.parts) = (vec![0.0; wide * wide], vec![0.0; wide * wide], vec![1.0; wide * wide], vec![DAY; wide * wide]);
        w.sky.day = -1;
        if w.sky.spell.until == 0.0 { let (kind, s) = w.spell(r, 0); w.sky.spell = Spell { n: 0, kind, was: kind, since: t - CHANGE, until: t + s, picked: false } }
        w.sky.next = t + 10.0;
    }
    let spin = w.sky.spin;
    let day = (planet / spin.day).floor() as i64;
    let new = day != w.sky.day;
    w.sky.day = day;
    for i in 0..wide * wide {
        let at = place(w.section, (i % wide * PATCH + PATCH / 2) as f32, (i / wide * PATCH + PATCH / 2) as f32);
        if new {
            let sum: f64 = (0..48).map(|k| bright(sun(&spin, day as f64 * spin.day + (k as f64 + 0.5) * spin.day / 48.0, at).0)).sum::<f64>() / 48.0;
            w.sky.mean[i] = sum as f32;
        }
        let (up, hour) = sun(&spin, planet, at);
        w.sky.up[i] = up as f32;
        w.sky.grow[i] = if w.sky.mean[i] < 0.02 { 1.0 } else { bright(up) as f32 / w.sky.mean[i] };
        w.sky.parts[i] = match part(up, hour) { "day" => DAY, "night" => NIGHT, _ => EDGES };
    }
    if t >= w.sky.spell.until {
        let (n, was) = (w.sky.spell.n + 1, w.sky.spell.kind);
        let (kind, s) = w.spell(r, n);
        w.sky.spell = Spell { n, kind, was, since: t, until: t + s, picked: false };
        w.sky.next = t + 10.0;
    }
    let s = &w.sky.spell;
    w.sky.air = Air::toward(&r.planets.kinds[s.was as usize].does, &r.planets.kinds[s.kind as usize].does, ((t - s.since) / CHANGE).clamp(0.0, 1.0) as f32);
    w.her.lent = if w.her.at().is_some_and(|a| !a.space && w.outside(a.p)) { w.sky.air.channels.round() as u8 } else { 0 };
    w.sky.bolts.retain(|b| t - b.0 < 4.0);
    if r.planets.kinds[w.sky.spell.kind as usize].name == "storm" && t >= w.sky.next { strike(w, r, t) }
}
/// Lightning comes down on the highest thing in some cell, but never on her.
fn strike(w: &mut World, r: &Rules, t: f64) {
    let mut d = Rng::new(w.rng.next());
    w.sky.next = t + 12.0 + d.f() as f64 * 16.0;
    let (x, y) = (d.below(N), d.below(N));
    let ground = (TOP..D).find(|z| !matches!(w.grid[z * N * N + y * N + x], 1 | 2)).unwrap_or(D - 1);
    let over = w.all.iter().filter(|c| !c.space && c.p[0] as usize == x && c.p[1] as usize == y && w.grid[cell(c.p)] <= 5).map(|c| c.p[2] as usize).min();
    let p = [x as f32 + 0.5, y as f32 + 0.5, over.unwrap_or(ground).min(ground) as f32 + 0.5];
    if w.her.here && w.her.at().is_some_and(|a| !a.space && line(a.p, p) < 5.0) { return }
    w.sky.bolts.push((t, p));
    let hit: Vec<u32> = w.all.iter().filter(|c| !c.space && !c.hers && c.iron > 0 && line(c.p, p) <= 1.0).map(|c| c.id).collect();
    for id in &hit { if let Some(i) = w.at(*id) { w.hurt(r, i, 0); } }
    let text = match hit.first().and_then(|id| w.at(*id)) { Some(i) => format!("Lightning struck {}.", r.species[w.all[i].sp as usize].name), None => "Lightning struck.".into() };
    w.say("lightning", text, hit.first().copied().unwrap_or(0));
}

/// The sky and the edges in words, for her own mind.
pub fn told(w: &World, r: &Rules) -> Value {
    if !w.her.at().is_some_and(|a| !a.space) { return Value::Null }
    let s = &w.sky.spell;
    json!({"part_of_the_day": w.sun_now(w.her.p).2, "a_day_here_lasts_minutes": (w.sky.spin.day / 60.0).round(), "weather": r.planets.kinds[s.kind as usize].name, "this_land": lands(w.section).unwrap_or("the land where we began".into()),
        "over_each_edge": SIDES.iter().zip(beside(w.section)).map(|(n, s)| (n.to_string(), json!(if w.ways >> s & 1 == 1 { "a land she can cross into" } else { "nobody knows yet; go near and it is found" }))).collect::<serde_json::Map<_, _>>()})
}
/// The sky as the page shows it.
pub fn show(w: &World, r: &Rules) -> Value {
    let (t, s) = (w.time(), &w.sky.spell);
    let at = w.her.at().filter(|a| !a.space);
    let p = at.map_or([N as f32 / 2.0; 3], |a| a.p);
    let ([azimuth, altitude], (up, hour, part)) = (place(w.section, p[0], p[1]), w.sun_now(p));
    let day = w.daylight(p);
    json!({"planet_time": w.planet_time(), "on_the_map": at.is_some(), "section": w.section, "column": w.section as i32 % COLS, "row": w.section as i32 / COLS, "azimuth": azimuth, "altitude": altitude,
        "sun": up, "hour": hour, "part": part, "light": day, "outside": at.is_some_and(|a| w.outside(a.p)), "vision": w.sky.air.vision,
        "weather": r.planets.kinds[s.kind as usize].name, "was": r.planets.kinds[s.was as usize].name, "changed": ((t - s.since) / CHANGE).clamp(0.0, 1.0), "seconds_left": (s.until - t).max(0.0), "picked": s.picked,
        "day_seconds": w.sky.spin.day, "tilt": w.sky.spin.tilt, "turns": if w.sky.spin.way > 0.0 { "east" } else { "west" }, "year_days": w.sky.spin.year, "day": (w.planet_time() / w.sky.spin.day).floor(),
        "bolts": w.sky.bolts.iter().map(|b| json!([t - b.0, b.1])).collect::<Vec<_>>(), "warmth": w.warmth(), "ways": beside(w.section).map(|s| w.ways >> s & 1 == 1), "beside": beside(w.section),
        "landmark": w.mark.map(|m| json!({"name": r.planets.marks[m.0 as usize], "p": m.1, "where": crate::speech::from_start(w, At { space: false, p: m.1 })}))})
}
/// Where the landmark of a section stands, and what comes with it.
pub fn landmark(w: &mut World, r: &Rules) {
    let Some(name) = w.land.as_ref().and_then(|l| l.recipe["landmark"].as_str()).filter(|n| *n != "none") else { return };
    let Some(k) = r.planets.marks.iter().position(|m| m == name) else { return };
    let mut d = Rng::new(w.seed ^ 0x3A2D);
    let can: Vec<usize> = (0..w.grid.len()).filter(|&c| w.grid[c] == 4 && c / N / N == 18 && (8..N - 8).contains(&(c % N)) && (8..N - 8).contains(&(c / N % N))).collect();
    if can.is_empty() { return }
    let at = center(can[d.below(can.len())]);
    w.mark = Some((k as u8, at));
    match name {
        "old wreck" => {
            let made: Vec<usize> = r.kinds.made.iter().enumerate().filter(|x| x.1.level == 2).map(|x| x.0).collect();
            let m = made[d.below(made.len())] as u8;
            if let Some(x) = r.kinds.new_thing(&r.kinds.made[m as usize].name) { w.things.push((x, At { space: false, p: at })) }
        }
        "crater" => if let Some(f) = r.kinds.base.iter().position(|k| k.name == "Fallen star") { w.things.push((r.kinds.fresh(f as u8), At { space: false, p: at })) },
        "field of flowers" => w.larder.sow(r, "Nectar", &w.grid, at, 4.0),
        _ => {}
    }
}
