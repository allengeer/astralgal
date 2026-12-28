//! How plants and animals live and die: what feeds them, when they lose iron, how they breed, and what lies in the
//! dark for those that never see the sun. Every day here is a day of the planet they are on.

use crate::genetics::{offspring_with, Genome, Mark, Repro, Rng};
use crate::world::*;
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};

pub const OLD: usize = 6; // ways to lose iron, after those in world.rs
pub const BURNT: usize = 7;
const UP: usize = N * N;
const REACH: f32 = 8.0; // how far a source feeds a plant, in cells
const BESIDE: f32 = 1.5; // two that breed are this near each other
const FLOOR: usize = 18; // the lowest level of open land; what is under it is a cave
const LIT: f32 = 0.25; // from this much daylight on a plant is fed
const DIM: usize = 24; // no sun for plants below this level of the sea

#[derive(Clone, Copy, PartialEq, Debug)]
pub enum From { Food, Light, Heat, Chemical }
/// Where a seed comes up. The numbers are those of the genome block.
#[derive(Clone, Copy, PartialEq, Debug)]
pub enum Biome { Sea, Dark, Shore, Land, Trees, Air, Thin, Space, Surface, Under, Deep, Cave }
const BIOMES: [Biome; 12] = [Biome::Sea, Biome::Dark, Biome::Shore, Biome::Land, Biome::Trees, Biome::Air, Biome::Thin, Biome::Space, Biome::Surface, Biome::Under, Biome::Deep, Biome::Cave];
impl Biome {
    pub fn is_dark(self) -> bool { matches!(self, Biome::Dark | Biome::Cave | Biome::Under | Biome::Deep) }
}

/// How one species lives. Times are in days of its planet.
pub struct Life {
    pub plant: bool,
    pub from: From,
    pub uses: f32,  // energy a day
    pub sun: f32,   // energy a day from light, for an animal
    pub makes: f32, // energy a minute where a plant is fed
    pub dark: f32,  // energy a minute lost where it is not
    pub empty: f32,
    pub room: usize,
    pub live: usize, // young of one birth that live, or seeds of one time
    pub full: u8,    // days in a row begun with a full store before it breeds
    pub carry: f32,
    pub grown: f32,
    pub seeds: f32,  // a plant seeds each time this has passed
    pub ages: f32,   // and loses iron each time this has passed
    pub spread: f32,
    pub sprouts: f32,
    pub biome: Biome,
    pub warmth: Option<(f32, f32)>,
    pub air: [u8; 3],
    pub moons: Option<bool>, // lives only on moons, or only on planets with air
    pub tough: bool, // wood and fungus give less
}
impl Life {
    /// Energy it uses and makes in a minute, on a planet with days this long.
    pub fn minute(&self, day: f64) -> [f32; 2] {
        let day = day as f32 / 60.0;
        if self.plant { [self.dark, if self.from == From::Light { self.makes } else { 0.0 }] } else { [self.uses / day, self.sun / day] }
    }
    pub fn told(&self) -> Value {
        if self.plant {
            return json!({"plant": true, "lives_on": match self.from { From::Light => "light", From::Heat => "heat, near lava", _ => "chemicals, near a spring" }, "seeds_every_days": self.seeds, "seeds": self.live, "seeds_fly_cells": self.spread,
                "seeds_come_up_after_days": self.sprouts, "loses_iron_every_days": self.ages, "most_on_a_map": self.room});
        }
        json!({"plant": false, "breeds_after_full_days": self.full, "carries_days": self.carry, "young_that_live_at_most": self.live, "young_are_adult_after_days": self.grown, "most_on_a_map": self.room})
    }
}
pub struct Climate { pub warmth: f32, pub air: [u8; 3] }
pub struct Living {
    pub lives: Vec<Life>,
    pub climates: std::collections::BTreeMap<String, Climate>,
    pub start: [usize; 5], // by role
    pub bite: f32,
    pub gives: [f32; 2],
    pub full: f32,
    pub looks: f32,
    pub asleep: f32,
    pub sprout: f32,
    pub wander: f32,
    pub regrow: Vec<(f32, bool)>, // by food: minutes for a portion, and whether only the light counts
    pub hot: [f32; 2], // warmth beside lava and beside a spring
    pub macros: crate::ecology::Macros,
    wyrm: Option<u8>,
}
impl Living {
    pub fn load(species: &Value, world: &Value, guesses: &Value, sp: &[crate::genetics::Species], foods: &[crate::energy::Food]) -> Result<Living, String> {
        let f = |v: &Value, d: f64| v.as_f64().unwrap_or(d) as f32;
        let lives = sp.iter().map(|s| {
            let v = species["species"].as_array().and_then(|a| a.iter().find(|v| v["name"] == s.name.as_str())).ok_or("a species is missing")?;
            let l = &v["life"];
            let plant = l["kind"] == "plant";
            let g = |k: usize| s.life.get(k).copied().unwrap_or(0);
            let need = if plant { 7 } else { 3 };
            if s.life.len() != need { return Err(format!("{}: {} life blocks, and it needs {need}", s.name, s.life.len())) }
            let days = |k: usize| g(k) as f32 + 1.0;
            let b = |k: usize| if plant { days(k) } else { 1.0 };
            let t = if plant { g(5) } else { 3 };
            let middle = 8.0 * ((t >> 2) as f32 - 7.0);
                    Ok(Life {
                plant,
                from: match l["energy_source"].as_str() { Some("light") => From::Light, Some("heat") => From::Heat, Some("chemical") => From::Chemical, _ => From::Food },
                uses: f(&l["use_per_day"], 0.0), sun: f(&l["light_per_day"], 0.0), makes: f(&l["energy_per_minute"], 1.0), dark: f(&l["dark_per_minute"], 0.5), empty: f(&l["empty_days"], 5.0),
                room: l["room_on_a_map"].as_u64().unwrap_or(16) as usize, live: l["young_that_live"].as_u64().or(l["seeds"].as_u64()).unwrap_or(1) as usize,
                full: if plant { 0 } else { g(0) + 1 }, carry: if plant { 0.0 } else { days(1) }, grown: if plant { 0.0 } else { days(2) },
                seeds: b(0), ages: b(1), spread: b(2), sprouts: b(3), biome: if plant { *BIOMES.get(g(4) as usize).ok_or(format!("{}: no such biome", s.name))? } else { Biome::Land },
                warmth: [8.0, 16.0, 32.0].get(t as usize & 3).filter(|_| plant).map(|d| (middle - d, middle + d)),
                air: if plant { [g(6) >> 4, g(6) >> 2 & 3, g(6) & 3] } else { [0; 3] },
                moons: v["lives_on"].as_str().map(|x| x == "moons"), tough: ["Oak", "Fungal network"].contains(&s.name.as_str()),
            })
        }).collect::<Result<Vec<_>, String>>()?;
        let e = &world["ecology"];
        let climates = e["climate"].as_object().ok_or("no climates")?.iter().map(|(k, v)| (k.clone(), Climate { warmth: f(&v["temperature_c"], 15.0), air: [0, 1, 2].map(|i| v["air"][i].as_u64().unwrap_or(0) as u8) })).collect();
        let hot = ["Lava", "Chemical spring"].map(|n| f(&world["sources"][n]["warmth_c"], 30.0));
        Ok(Living {
            regrow: foods.iter().map(|x| { let v = &guesses["living"]["regrow_minutes"][&x.name]; (v[0].as_f64().unwrap_or(1.0) as f32, v[1] == "of light") }).collect(),
            lives, climates, hot, start: crate::life::ROLES.map(|k| e["start"][k].as_u64().unwrap_or(16) as usize),
            bite: 10.0, gives: [8.0, 4.0], full: 0.8, looks: 0.9, asleep: 0.25, sprout: f(&e["rules"]["germinates"], 0.4), wander: f(&e["rules"]["leaves"], 0.03),
            macros: crate::ecology::Macros::load(&e["rules"]), wyrm: sp.iter().position(|s| s.name == "Cinder wyrm").map(|i| i as u8),
        })
    }
}

/// Young that are carried, until they are born: from whom, and when.
#[derive(Clone, Serialize, Deserialize)]
pub struct Carry { pub due: f64, pub from: Vec<(Genome, Vec<Mark>, u32, u32)> }
/// A seed or spore that lies somewhere and waits.
#[derive(Clone, Serialize, Deserialize)]
pub struct Seed { pub sp: u8, pub p: P, pub g: Genome, pub due: f64, pub generation: u32, pub of: u32 }
/// Lava, or a chemical spring.
#[derive(Clone, Serialize)]
pub struct Source { pub lava: bool, pub cells: Vec<usize> }

/// Cells of open space under a map with air: below the lowest land, out of the sea.
pub fn cave(airless: bool, grid: &[u8], c: usize) -> bool { !airless && c / N / N > FLOOR && grid.get(c) == Some(&4) }
/// Where lava may lie in a cave: on the floor of the halls, away from the foot of the stairs.
fn hall(grid: &[u8], c: usize) -> bool {
    let (x, y) = (c % N, c / N % N);
    c / N / N == 25 && (2..N - 2).contains(&x) && (2..N - 2).contains(&y) && (y - 2..=y + 2).all(|b| (x - 2..=x + 2).all(|a| { let up = (24 * N + b) * N + a; grid[up] != 4 || grid[up + UP] != ROCK }))
}

/// Two caves under the mountains, with stairs down to them. Only rock is taken away, so nothing that was there is lost,
/// and it is drawn from the seed alone, so an old map gets the same ones each time.
pub fn dig(grid: &mut [u8], seed: u64) {
    let mut rng = Rng::new(seed ^ 0xCA5E);
    let n = N as i32;
    let at = |x: i32, y: i32, z: i32| ((z * n + y) * n + x) as usize;
    // Dry columns with dry columns round them.
    let dry: Vec<bool> = (0..N * N).map(|c| grid[19 * N * N + c] == ROCK && grid[FLOOR * N * N + c] != 6 && grid[17 * N * N + c] != 6).collect();
    let safe = |x: i32, y: i32| (-1..=1).all(|a| (-1..=1).all(|b| { let (x, y) = (x + a, y + b); (1..n - 1).contains(&x) && (1..n - 1).contains(&y) && dry[(y * n + x) as usize] }));
    let mut made: Vec<(i32, i32)> = vec![];
    for _ in 0..600 {
        if made.len() == 2 { break }
        let (x, y) = (8 + rng.below(N - 16) as i32, 8 + rng.below(N - 16) as i32);
        if made.iter().any(|m| (m.0 - x).abs().max((m.1 - y).abs()) < 16) { continue }
        // The mouth is on open ground, and the stairs lead from there down to the hall.
        let (dx, dy) = [(1, 0), (-1, 0), (0, 1), (0, -1)][rng.below(4)];
        let step = |k: i32| (x + dx * k, y + dy * k);
        let ground = |x: i32, y: i32| grid[at(x, y, FLOOR as i32)] == 4 && grid[at(x, y, FLOOR as i32 + 1)] == ROCK && grid[at(x, y, FLOOR as i32 - 1)] < ROCK;
        if !(-1..14).all(|k| { let (a, b) = step(k); safe(a, b) && safe(a + dy, b + dx) }) || !(-1..3).all(|k| { let (a, b) = step(k); ground(a, b) }) { continue }
        let mut open = vec![];
        for k in 0..7 { // down to level 25
            let ((a, b), z) = (step(k), FLOOR as i32 + 1 + k);
            for q in (z - 2).max(FLOOR as i32 + 1)..=z { open.push((a, b, q)); open.push((a + dy, b + dx, q)); }
        }
        // A hall of a few round rooms.
        let (hx, hy) = step(10);
        for room in 0..4 {
            let (cx, cy, wide) = if room == 0 { (hx, hy, 4) } else { (hx + rng.below(9) as i32 - 4, hy + rng.below(9) as i32 - 4, 3 + rng.below(2) as i32) };
            for b in -wide..=wide { for a in -wide..=wide {
                if a * a + b * b > wide * wide || !(1..n - 1).contains(&(cx + a)) || !(1..n - 1).contains(&(cy + b)) || !safe(cx + a, cy + b) { continue }
                let high = 25 - (wide * wide - a * a - b * b).min(12) / 4;
                for z in high.max(FLOOR as i32 + 3)..=25 { open.push((cx + a, cy + b, z)) }
            } }
        }
        for (a, b, z) in open { let c = at(a, b, z); if grid[c] == ROCK { grid[c] = 4 } }
        made.push((x, y));
    }
}

/// The lava and the springs of a map, always in the same places.
pub fn sources(w: &World, r: &Rules) -> Vec<Source> {
    let mut out: Vec<Source> = vec![];
    if !w.firm { return out }
    let mut rng = Rng::new(w.seed ^ 0x1A7A);
    let bed = |c: usize| w.grid[c] < ROCK && (c + UP >= w.grid.len() || w.grid[c + UP] >= ROCK) && !w.portals.iter().any(|p| p.front.contains(&c));
    let lists: Vec<Vec<usize>> = (0..4).map(|k| (0..w.grid.len()).filter(|&c| {
        let (z, l) = (w.grid[c], c / N / N);
        bed(c) && match k { 0 => !w.airless && z == 7 && l >= 28, 1 => !w.airless && w.grid[c] == 4 && hall(&w.grid, c), 2 => !w.airless && matches!(z, 6 | 7) && l >= 20, _ => w.airless && matches!(z, 4 | 7) && l > FLOOR }
    }).collect()).collect();
    let vents = r.systems.style(w.star, w.body).map_or(3, |s| s.vents.max(3));
    let plan: &[(usize, bool, usize)] = if w.airless { &[(3, true, vents), (3, false, 4)] } else { &[(0, true, 3), (1, true, 2), (2, false, 4), (1, false, 2)] };
    for &(k, lava, many) in plan {
        // The two layers of a moon, and the two caves, each get their share.
        for i in 0..many {
            let half: Vec<usize> = lists[k].iter().copied().filter(|&c| k != 3 || (w.grid[c] == 7) == (i % 2 == 1)).collect();
            let from = if half.is_empty() { &lists[k] } else { &half };
            if from.is_empty() { continue }
            let far = |c: usize| out.iter().flat_map(|s| &s.cells).map(|&x| line(center(c), center(x))).fold(f32::MAX, f32::min);
            let first = (0..12).map(|_| from[rng.below(from.len())]).max_by(|a, b| far(*a).min(16.0).total_cmp(&far(*b).min(16.0))).unwrap();
            let want = if lava { 4 + rng.below(6) } else { 1 + rng.below(3) };
            let mut cells = vec![first];
            for _ in 0..want * 8 {
                if cells.len() >= want { break }
                let c = cells[rng.below(cells.len())];
                let n = [c.wrapping_sub(1), c + 1, c.wrapping_sub(N), c + N][rng.below(4)];
                if n < w.grid.len() && n / N / N == c / N / N && bed(n) && !cells.contains(&n) && (n % N).abs_diff(c % N) <= 1 { cells.push(n) }
            }
            out.push(Source { lava, cells });
        }
    }
    out
}

impl World {
    /// Seconds in a day of this planet.
    pub fn day(&self) -> f64 { self.sky.spin.day.max(60.0) }
    pub fn hot(&self, c: usize) -> bool { self.lava.contains(&c) }
    /// Whether a creature may go into this cell without burning.
    pub fn bearable(&self, r: &Rules, sp: u8, c: usize) -> bool { !self.hot(c) || r.living.wyrm == Some(sp) }
    /// Open to the sky, or near enough under the top of the sea.
    pub fn sunny(&self, p: P) -> bool {
        let c = cell(p);
        if self.watery(c) && c / N / N > DIM { return false }
        (1..=(c / N / N - TOP)).all(|k| self.grid[c - k * UP] < ROCK)
    }
    /// Whether a plant is fed where it stands.
    fn fed(&self, r: &Rules, sp: u8, at: At) -> bool {
        let l = &r.living.lives[sp as usize];
        if at.space { return true }
        match l.from {
            From::Light => (r.energy.diets[sp as usize].sunlit || self.sunny(at.p)) && self.daylight(at.p) > LIT,
            From::Heat => self.by_source(true, at.p),
            From::Chemical => self.by_source(false, at.p) || (l.biome == Biome::Land && self.by_litter(r, at)),
            From::Food => false,
        }
    }
    pub fn by_source(&self, lava: bool, p: P) -> bool { self.sources.iter().filter(|s| s.lava == lava).flat_map(|s| &s.cells).any(|&c| line(center(c), p) <= REACH) }
    /// Fallen leaves and the dead feed what lives on them.
    fn by_litter(&self, r: &Rules, at: At) -> bool {
        self.larder.remains.iter().any(|x| dist(x.at, at) <= 3.0) || r.living.litter(r).is_some_and(|f| self.larder.nearest(f, at.p).is_some_and(|p| line(p, at.p) <= 3.0))
    }
    pub fn grown(&self, c: &Creature) -> bool { self.time() >= c.grows }

    /// One creature lives for `dt` seconds. False if it has nothing left to act with.
    pub fn burn(&mut self, r: &Rules, i: usize, dt: f32, t: f64) -> bool {
        let (sp, id, here, hers) = { let c = &self.all[i]; (c.sp as usize, c.id, c.at(), c.hers) };
        let (l, d, day) = (&r.living.lives[sp], &r.energy.diets[sp], self.day() as f32);
        let slot = (self.ticks / 16 + id as u64) % 16; // some things are looked at every four seconds only
        if l.plant {
            if self.all[i].aged == 0.0 { self.settle_in(r, i, t) }
            if slot == 0 { self.all[i].lit = self.fed(r, sp as u8, here) }
        }
        let asleep = !hers && self.asleep(r, sp as u8, here);
        let grown = self.grown(&self.all[i]);
        let still = crate::jam::plays(self, id) || (hers && self.her.jam.is_some());
        let (gain, uses) = if l.plant {
            if self.all[i].lit { (l.makes / 60.0 * if self.near_mark(r, "giant tree", here.p, 6.0) { 2.0 } else { 1.0 }, 0.0) } else { (0.0, l.dark / 60.0) }
        } else {
            let sun = if l.sun == 0.0 { 0.0 } else if here.space { 1.0 } else { self.light(here) * self.daylight(here.p) };
            (l.sun / day * sun, if still { 0.0 } else { l.uses / day * self.resting(r, here) * if asleep { r.living.asleep } else { 1.0 } * if grown { 1.0 } else { 0.5 } })
        };
        let thrift = if hers { let k = self.her.costs(t); k[0] * k[1] } else { 1.0 };
        let c = &mut self.all[i];
        let at = c.p;
        c.fuel.live(r, d.store, at, [gain, uses * thrift, 0.0], dt, t);
        if !l.plant { self.wakes(r, i, asleep) }
        let c = &mut self.all[i];
        if c.fuel.energy > 0.0 {
            c.fuel.starve = f64::INFINITY;
            if l.plant && t >= c.aged {
                c.aged = t + (l.ages * day) as f64;
                self.hurt(r, i, OLD);
            }
            return true;
        }
        // Empty. An animal loses iron at once and is full again; a plant can wait some days for the light.
        if l.plant {
            if c.fuel.starve.is_infinite() { c.fuel.starve = t + (l.empty * day) as f64 }
            if t < c.fuel.starve { return false }
        }
        self.refill(r, i, 3);
        self.all[i].iron > 0
    }
    /// One iron from each end, and a full store for it.
    fn refill(&mut self, r: &Rules, i: usize, cause: usize) {
        if !(self.all[i].hers && self.her.law.children > 0) { self.hurt(r, i, cause); }
        let c = &mut self.all[i];
        if c.iron > 0 { (c.fuel.energy, c.fuel.starve) = (r.energy.diets[c.sp as usize].store, f64::INFINITY) }
    }
    /// A bite out of a plant takes energy from it. An empty one loses iron, and fills up from it.
    pub fn graze(&mut self, r: &Rules, j: usize) -> f32 {
        let l = &r.living.lives[self.all[j].sp as usize];
        if self.all[j].fuel.energy <= 0.0 { self.refill(r, j, 1) }
        let c = &mut self.all[j];
        let took = r.living.bite.min(c.fuel.energy.max(0.0));
        c.fuel.energy -= took;
        took / r.living.bite * r.living.gives[l.tough as usize]
    }
    /// The first time a plant is looked at it gets an age, so that not all of them seed and die together.
    fn settle_in(&mut self, r: &Rules, i: usize, t: f64) {
        let (l, day) = (&r.living.lives[self.all[i].sp as usize], self.day());
        let (a, b) = (self.rng.f() as f64, self.rng.f() as f64);
        let young = !self.all[i].parents.is_empty();
        let c = &mut self.all[i];
        c.aged = t + l.ages as f64 * day * if young { 1.0 } else { a };
        c.ready = t + l.seeds as f64 * day * if young { 1.0 } else { b };
    }
    /// At the start of its waking hours it is counted whether an animal is full.
    fn wakes(&mut self, r: &Rules, i: usize, asleep: bool) {
        let now = self.planet_time() / self.day();
        let c = &self.all[i];
        let since = now - c.dawn;
        let (was, sp) = (c.slept, c.sp as usize);
        // Some wake twice a day, and some, near the poles or in Space, never sleep.
        let morning = (was && !asleep && since > 0.6) || since > 1.4 || (!asleep && r.planets.never_sleeps(c.sp) && since >= 1.0);
        let full = c.fuel.energy >= r.living.full * r.energy.diets[sp].store;
        let ready = self.grown(c) && c.carry.is_none();
        let c = &mut self.all[i];
        c.slept = asleep;
        if !morning { return }
        if c.dawn == 0.0 { c.dawn = now; return }
        c.dawn = now;
        c.full = if full && ready { c.full.saturating_add(1).min(60) } else { 0 };
    }
    /// Whether an animal can breed now.
    pub fn fit(&self, r: &Rules, c: &Creature) -> bool {
        let l = &r.living.lives[c.sp as usize];
        !l.plant && c.iron > 0 && c.carry.is_none() && self.grown(c) && c.full >= l.full && self.time() >= c.ready
    }

    /// Try to breed, bear young or seed. Returns where to go if a partner must be reached first.
    pub fn reproduce(&mut self, r: &Rules, i: usize, t: f64) -> Option<At> {
        let sp = self.all[i].sp;
        let (l, s, day) = (&r.living.lives[sp as usize], &r.species[sp as usize], self.day());
        if l.plant {
            if t >= self.all[i].ready && self.all[i].aged > 0.0 {
                self.all[i].ready = t + l.seeds as f64 * day;
                if self.all[i].fuel.energy > 0.0 { self.scatter(r, i, t) }
            }
            return None;
        }
        if self.all[i].carry.as_ref().is_some_and(|c| t >= c.due) { self.bear(r, i, t); return None }
        if self.count[sp as usize] >= l.room || !self.fit(r, &self.all[i]) { return None }
        let (at, male) = (self.all[i].at(), self.all[i].male);
        let with: Vec<usize> = match s.repro {
            Repro::Asexual => vec![],
            Repro::Sexual => {
                let m = (0..self.all.len()).filter(|&j| { let c = &self.all[j]; c.sp == sp && c.male != male && self.fit(r, c) })
                    .min_by(|&a, &b| dist(self.all[a].at(), at).total_cmp(&dist(self.all[b].at(), at)))?;
                let other = self.all[m].at();
                if dist(other, at) > BESIDE && !(!at.space && !r.flies[sp as usize] && self.hop_to(at, other) <= BESIDE) { return Some(other) }
                vec![m]
            }
            Repro::Information => self.partners(r, i),
        };
        let mut ids = vec![i];
        ids.extend(&with);
        let from: Vec<_> = ids.iter().map(|&j| { let c = &self.all[j]; (c.g, c.marks.clone(), c.id, c.generation) }).collect();
        // The female carries them, or the one that has no need of another.
        let mother = *ids.iter().find(|&&j| s.repro == Repro::Sexual && !self.all[j].male).unwrap_or(&i);
        self.all[mother].carry = Some(Box::new(Carry { due: t + l.carry as f64 * day, from }));
        for &j in &ids { if s.repro != Repro::Information || j == i { self.all[j].full = 0 } }
        let id = self.all[mother].id;
        self.say("mate", format!("{} {id} carries young.", s.name), id);
        None
    }
    /// Those whose genomes are mixed over the information plane.
    fn partners(&mut self, r: &Rules, i: usize) -> Vec<usize> {
        let sp = self.all[i].sp;
        let mut o: Vec<usize> = (0..self.all.len()).filter(|&j| j != i && self.all[j].sp == sp && self.all[j].iron > 0).collect();
        let k = (1 + self.rng.below(r.guess("information_partners_max") as usize)).min(o.len());
        for a in 0..k { let b = a + self.rng.below(o.len() - a); o.swap(a, b); }
        o.truncate(k);
        o
    }
    /// The young are born. The more of the kind there are, the fewer of them live.
    fn bear(&mut self, r: &Rules, i: usize, t: f64) {
        let Some(carry) = self.all[i].carry.take() else { return };
        let sp = self.all[i].sp;
        let (l, s) = (&r.living.lives[sp as usize], &r.species[sp as usize]);
        let (id, p, hers) = (self.all[i].id, self.all[i].p, self.all[i].hers || carry.from.iter().any(|x| Some(x.2) == self.her.body));
        let parents: Vec<(Genome, &[Mark])> = carry.from.iter().map(|x| (x.0, x.1.as_slice())).collect();
        let had = parents.iter().map(|p| p.0.integrated()).max().unwrap_or(0);
        let mutation = r.mutation * if hers { self.her.boost("mutation_chance", t).0 * self.her.stat("mutation").0 } else { 1.0 };
        let (sure, stronger) = (self.her.law.pass_on, if hers { self.her.law.children } else { 0 });
        let generation = carry.from.iter().map(|x| x.3).max().unwrap_or(0) + 1;
        let ids: Vec<u32> = carry.from.iter().map(|x| x.2).collect();
        let (mut n, mut joined) = (0, 0u64);
        for _ in 0..l.live {
            let g = offspring_with(&parents, mutation, sure, &mut self.rng);
            self.made += 1;
            let new = (g.integrated() > had) as u64;
            joined += new;
            let free = 1.0 - self.count[sp as usize] as f32 / l.room as f32;
            if free <= 0.0 || (!hers && !self.rng.chance(free)) { continue }
            let at = self.near(p, r.home[sp as usize], r.guess("born_within_cells"));
            let male = s.repro == Repro::Sexual && self.rng.next() & 1 == 1;
            let child = self.add(r, sp, at, g, male, generation, ids.clone());
            let grows = t + l.grown as f64 * self.day();
            let now = self.planet_time() / self.day();
            let c = self.get(child).unwrap();
            (c.grows, c.dawn) = (grows, now);
            c.iron += stronger;
            n += 1;
        }
        self.joined += joined;
        let note = if joined > 0 { format!(" A pattern joined the genome of {joined}.") } else { String::new() };
        self.say("birth", format!("{} {id} had {} young, and {n} found room to live.{note}", s.name, l.live), id);
    }
    /// A plant lets its seeds go.
    fn scatter(&mut self, r: &Rules, i: usize, t: f64) {
        let (sp, at) = (self.all[i].sp, self.all[i].at());
        let (l, s, day) = (&r.living.lives[sp as usize], &r.species[sp as usize], self.day());
        let mut ids = vec![i];
        if s.repro == Repro::Information { ids.extend(self.partners(r, i)) }
        let from: Vec<(Genome, Vec<Mark>)> = ids.iter().map(|&j| (self.all[j].g, self.all[j].marks.clone())).collect();
        let parents: Vec<(Genome, &[Mark])> = from.iter().map(|x| (x.0, x.1.as_slice())).collect();
        let had = parents.iter().map(|p| p.0.integrated()).max().unwrap_or(0);
        let (of, generation, sure) = (self.all[i].id, self.all[i].generation + 1, self.her.law.pass_on);
        for _ in 0..l.live {
            let g = offspring_with(&parents, r.mutation, sure, &mut self.rng);
            self.made += 1;
            self.joined += (g.integrated() > had) as u64;
            let p = if at.space { at.p } else {
                // In the dark the warm water and air round a source carry them, so up to three places are tried.
                let mut lies = None;
                for _ in 0..if l.biome.is_dark() { 3 } else { 1 } {
                    let (a, far) = (self.rng.f() * std::f32::consts::TAU, self.rng.f().sqrt() * l.spread);
                    let (x, y) = (at.p[0] + a.cos() * far, at.p[1] + a.sin() * far);
                    if !inside([x, y, at.p[2]]) { continue }
                    let p = self.falls(l.biome, x, y, at.p[2]);
                    lies = Some(p);
                    if self.biome(At { space: false, p }) == Some(l.biome) && self.by_source(l.from == From::Heat, p) { break }
                }
                let Some(p) = lies else { continue }; // over the edge, into the next land
                p
            };
            self.seeds.push(Seed { sp, p, g, due: t + l.sprouts as f64 * day * (0.8 + 0.4 * self.rng.f() as f64), generation, of });
        }
    }
    /// Where a seed comes to lie in this column: it falls, floats or drifts at about the height of its parent.
    fn falls(&mut self, b: Biome, x: f32, y: f32, z: f32) -> P {
        let column = |k: usize| (k * N + y as usize) * N + x as usize;
        let lies = |w: &World, k: usize| { let c = column(k); w.grid[c] < ROCK && (c + UP >= w.grid.len() || w.grid[c + UP] >= ROCK) };
        let level = match b {
            Biome::Air | Biome::Thin | Biome::Trees => (z + (self.rng.f() - 0.5) * 3.0).clamp(TOP as f32, 16.0) as usize,
            // On the bed of the sea, or on what grows there, up to where the light ends.
            Biome::Sea => (z + (self.rng.f() - 0.5) * 6.0).clamp(17.0, DIM as f32) as usize,
            _ => (TOP..D).filter(|&k| lies(self, k)).min_by_key(|&k| (b.is_dark() && self.biome(At { space: false, p: [x, y, k as f32 + 0.5] }) != Some(b), k.abs_diff(z as usize))).unwrap_or(z as usize),
        };
        [x, y, level as f32 + 0.5]
    }
    /// Which biome a place is in.
    pub fn biome(&self, a: At) -> Option<Biome> {
        if a.space { return Some(Biome::Space) }
        let (c, l) = (cell(a.p), a.p[2] as usize);
        if self.airless { return match self.grid[c] { 4 if l <= FLOOR => Some(Biome::Surface), 4 => Some(Biome::Under), 7 => Some(Biome::Deep), _ => None } }
        match self.grid[c] { 6 => Some(Biome::Sea), 7 => Some(Biome::Dark), SHORE => Some(Biome::Shore), 4 if l > FLOOR => Some(Biome::Cave), 4 => Some(Biome::Land), 3 => Some(Biome::Trees), 2 => Some(Biome::Air), 1 => Some(Biome::Thin), _ => None }
    }
    /// Degrees C in the open here: the climate of the landscape, colder toward the poles, and the warmth of this land.
    pub fn degrees(&self, r: &Rules) -> f32 {
        r.climate(self.star, self.body).map_or(15.0, |c| c.warmth) + if self.section as i32 / 6 == 1 { 0.0 } else { -15.0 } + self.land.as_ref().map_or(0.0, |l| (l.num("warmth", 0.0) * 10.0).clamp(-10.0, 10.0))
    }
    /// Once a second: seeds whose time has come sprout or are lost.
    pub fn sprout(&mut self, r: &Rules) {
        let t = self.time();
        if !self.seeds.iter().any(|s| t >= s.due) { return }
        let (ripe, wait): (Vec<Seed>, Vec<Seed>) = std::mem::take(&mut self.seeds).into_iter().partition(|s| t >= s.due);
        self.seeds = wait;
        for s in ripe {
            let l = &r.living.lives[s.sp as usize];
            let at = At { space: r.home[s.sp as usize] == 0, p: s.p };
            self.sown[0] += 1;
            if self.biome(at) != Some(l.biome) { self.sown[1] += 1; continue }
            if !self.suits(r, s.sp) { self.sown[2] += 1; continue }
            if l.biome.is_dark() && !self.by_source(l.from == From::Heat, s.p) { self.sown[3] += 1; continue }
            if self.count[s.sp as usize] >= l.room || (!at.space && self.all.iter().any(|c| c.sp == s.sp && c.iron > 0 && line(c.p, s.p) < 2.0)) { self.sown[4] += 1; continue }
            if !self.rng.chance(r.living.sprout) { continue }
            self.sown[5] += 1;
            let id = self.add(r, s.sp, s.p, s.g, false, s.generation, vec![s.of]);
            self.say("birth", format!("{} {id} came up from a seed.", r.species[s.sp as usize].name), id);
        }
    }
    /// Whether the seeds of a plant can come up on this map.
    pub fn suits(&self, r: &Rules, sp: u8) -> bool {
        r.home[sp as usize] == 0 || r.grows(sp, self.star, self.body, self.degrees(r))
    }
    /// Seconds from now until this place has had that many minutes of sun.
    pub fn lit_for(&self, p: P, minutes: f32) -> f64 {
        let at = crate::planet::place(self.section, p[0], p[1]);
        let (mut left, mut wait, now, step) = (minutes as f64 * 60.0, 0.0, self.planet_time(), self.day() / 48.0);
        while left > 0.0 && wait < 3.0 * self.day() {
            let lit = 0.05 + 0.95 * crate::planet::bright(crate::planet::sun(&self.sky.spin, now + wait, at).0) > LIT as f64;
            let part = if lit { step.min(left) } else { step };
            if lit { left -= part }
            wait += part;
        }
        wait
    }
    /// What this place is like for what lives there.
    pub fn told_life(&self, r: &Rules, i: usize) -> Value {
        let c = &self.all[i];
        let (l, t, day) = (&r.living.lives[c.sp as usize], self.time(), self.day());
        let days = |s: f64| (s.max(0.0) / day * 10.0).round() / 10.0;
        if l.plant {
            let what = match l.from { From::Light => "light", From::Heat => "heat from lava", _ => if l.biome == Biome::Land { "fallen leaves, the dead, or a chemical spring" } else if c.space { "dust" } else { "a chemical spring" } };
            return json!({"plant": true, "lives_on": what, "fed_now": c.lit, "seeds_in_days": days(c.ready - t), "loses_iron_in_days": days(c.aged - t), "empty_for_days": if c.fuel.starve.is_finite() { json!(days(l.empty as f64 * day - (c.fuel.starve - t))) } else { Value::Null }});
        }
        json!({"plant": false, "adult": self.grown(c), "adult_in_days": if self.grown(c) { Value::Null } else { json!(days(c.grows - t)) }, "full_days": c.full, "breeds_after_full_days": l.full,
            "carries_young": c.carry.is_some(), "born_in_days": c.carry.as_ref().map(|x| days(x.due - t))})
    }
}
impl World {
    /// Cells where the seeds of a plant would come up, whoever stands there now.
    pub fn beds(&self, r: &Rules, sp: u8) -> Vec<usize> {
        let l = &r.living.lives[sp as usize];
        let sunlit = r.energy.diets[sp as usize].sunlit;
        (0..self.grid.len()).filter(|&c| {
            let (p, high) = (center(c), matches!(l.biome, Biome::Air | Biome::Thin | Biome::Trees | Biome::Sea));
            self.grid[c] < ROCK && self.biome(At { space: false, p }) == Some(l.biome) && (high || self.grid.get(c + UP).is_none_or(|&z| z >= ROCK)) && !self.hot(c)
                && match l.from { From::Light => sunlit || self.sunny(p), _ if l.biome.is_dark() => self.by_source(l.from == From::Heat, p), _ => true }
        }).collect()
    }
    /// The first plants of a map, not too near each other.
    pub fn plant(&mut self, r: &Rules, sp: u8, beds: &[usize], many: usize) {
        let mut at: Vec<P> = vec![];
        for _ in 0..many * 12 {
            if at.len() >= many || beds.is_empty() { break }
            let p = center(beds[self.rng.below(beds.len())]);
            if at.iter().any(|&q| line(p, q) < 2.0) { continue }
            at.push(p);
            self.add(r, sp, p, r.species[sp as usize].base, false, 0, vec![]);
        }
    }
    /// One creature, grown or young, that came by itself. It is as hungry as most are.
    pub fn settle_one(&mut self, r: &Rules, sp: u8, at: P, male: bool, young: bool) -> u32 {
        let s = sp as usize;
        let p = if r.living.lives[s].plant && r.home[s] != 0 { at } else { self.near(at, r.home[s], 3.0) };
        let id = self.add(r, sp, p, r.species[s].base, male && r.species[s].repro == Repro::Sexual, 0, vec![]);
        let (grows, now) = (self.time() + r.living.lives[s].grown as f64 * self.day() * self.rng.f() as f64, self.planet_time() / self.day());
        let full = if young { 0 } else { self.rng.below(r.living.lives[s].full as usize + 1) as u8 };
        let c = self.get(id).unwrap();
        if young && !r.living.lives[s].plant { c.grows = grows }
        (c.dawn, c.full) = (now, full);
        id
    }
}
impl Living {
    fn litter(&self, r: &Rules) -> Option<u8> { r.energy.foods.iter().position(|f| f.name == "Litter").map(|i| i as u8) }
}
impl Rules {
    pub fn climate(&self, star: u8, body: u8) -> Option<&Climate> { self.living.climates.get(&self.systems.style(star, body)?.name) }
    /// Whether a plant can live in this landscape at this warmth.
    pub fn grows(&self, sp: u8, star: u8, body: u8, warmth: f32) -> bool {
        let (l, airless) = (&self.living.lives[sp as usize], self.systems.airless(star, body));
        let Some(c) = self.climate(star, body) else { return false };
        if l.moons.is_some_and(|m| m != airless) || (l.moons.is_none() && airless) { return false }
        let t = if l.biome.is_dark() { self.living.hot[(l.from == From::Chemical) as usize] } else { warmth };
        l.warmth.is_none_or(|(a, b)| t >= a && t <= b) && (0..3).all(|k| c.air[k] >= l.air[k])
    }
}
/// The heat of lava, once a second: a creature in it loses iron, and she jumps out.
pub fn scald(w: &mut World, r: &Rules) {
    if w.lava.is_empty() { return }
    for i in 0..w.all.len() {
        let c = &w.all[i];
        if !c.space && c.iron > 0 && w.hot(cell(c.p)) && !w.bearable(r, c.sp, cell(c.p)) { w.hurt(r, i, BURNT); }
    }
    if w.her.realm == crate::daughter::Realm::Map && w.her.body.is_none() && w.her.worn.is_none() && inside(w.her.p) && w.hot(cell(w.her.p)) {
        let from = w.her.p;
        let out = (0..w.grid.len()).filter(|&c| w.grid[c] < ROCK && !w.hot(c) && w.rests(c, false)).min_by(|a, b| line(center(*a), from).total_cmp(&line(center(*b), from)));
        if let Some(c) = out { w.her.p = center(c) }
        w.her.fuel.energy = (w.her.fuel.energy - 10.0).max(1.0);
        w.her.stop("That is lava. She jumped back out, and it cost her 10 energy.");
        w.say("daughter", "Lava! She jumped back out.".into(), 0);
    }
}
