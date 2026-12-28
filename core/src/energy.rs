//! Energy: what each body stores, spends and eats, and what food does to it.
use crate::genetics::Species;
use crate::world::*;
use serde_json::Value;
use std::collections::VecDeque;

/// What a species, or Daughter as herself, can hold and eat.
pub struct Diet {
    pub store: f32,
    pub rest: f32,   // energy a second
    pub light: f32,  // energy a second in full light
    pub sunlit: bool, // always in full light, whatever its depth
    pub foods: Vec<u8>, // places in `Energy::foods`
    pub bite: f32,   // energy its eater gets from one bite of it
    pub dormant: bool, // loses no iron when empty
}
/// Food that is not a creature.
pub struct Food {
    pub name: String,
    pub portion: f32,
    pub regrow: f32,
    pub kind: Kind,
    pub zones: [bool; ZONES.len()],
    pub levels: Vec<(u8, usize)>, // single levels of a zone
    pub layers: [bool; 3], // on a moon: the surface, the caves under it, the deep
}
#[derive(Clone, Copy, PartialEq)]
pub enum Kind {
    Grows,   // one portion in each cell
    Dust,    // one portion for each creature
    Remains, // where something died
}
/// What a food does to its eater. Factors are 1 where nothing changes.
pub struct Effect {
    pub from: String,
    pub seconds: f64,
    pub speed: f32,
    pub glow: f32,
    pub rest: f32,
    pub rate: f32,
    pub sense: Option<u8>, // the one sense it slows; every sense if none
    pub chance: f32,
    pub strikes: bool, // the eater loses one iron from each end
    pub slow: bool,    // its energy arrives over `seconds`
    pub only: Vec<String>,
    pub immune: Vec<String>,
}
impl Effect {
    pub fn harmful(&self) -> bool {
        self.speed < 1.0 || self.rest > 1.0 || self.rate < 1.0 || self.strikes
    }
}
pub struct Energy {
    pub diets: Vec<Diet>, // by species
    pub her: Diet,
    pub foods: Vec<Food>,
    pub effects: Vec<Effect>,
    pub hungry: f32,
    pub start: f32,
    pub weak: f32,
    pub weak_speed: f32,
    pub starve: f64,
    pub breed_needs: f32,
    pub breed_pays: f32,
    pub young: f32,
    pub move_cost: f32, // seconds of rest for each cell
    pub send_cost: f32, // for each letter and each unit of ln(amplitude)
    pub write_cost: f32, // part of a full store
    pub remains_last: f64,
    pub notice: f32,  // how far a hungry creature notices prey, in cells
    pub chase: f32,   // how much faster it moves toward prey
    pub hides: usize, // a species with this many or fewer in a world cannot be hunted
    pub leaves: bool, // a hungry creature may leave its home zone for food that lives elsewhere
}

/// The number that a short formula such as "0.5 * rest_per_second" begins with.
fn lead(v: &Value) -> Option<f64> {
    v.as_f64().or_else(|| v.as_str()?.split_whitespace().next()?.parse().ok())
}
fn texts(v: &Value) -> Vec<String> {
    v.as_array().map(|a| a.iter().filter_map(|x| x.as_str().map(String::from)).collect()).unwrap_or_default()
}

impl Energy {
    pub fn load(species: &Value, world: &Value, sp: &[Species], senses: &[String]) -> Result<Energy, String> {
        let e = &world["energy"];
        let need = |v: &Value, what: &str| lead(v).map(|x| x as f32).ok_or(format!("no {what} in the energy rules"));
        let mut foods = e["foods"].as_object().ok_or("no foods")?.iter().map(|(name, v)| {
            let (mut zones, mut levels) = ([false; ZONES.len()], vec![]);
            for w in texts(&v["where"]) {
                let (zone, level) = match w.split_once(" level ") { Some((z, l)) => (z.to_string(), l.parse().ok()), None => (w, None) };
                if let Some(z) = ZONES.iter().position(|n| *n == zone) {
                    match level { Some(l) => levels.push((z as u8, l)), None => zones[z] = true }
                }
            }
            let kind = if name == "Remains" { Kind::Remains } else if zones[0] { Kind::Dust } else { Kind::Grows };
            Ok(Food { portion: need(&v["portion"], name)?, regrow: lead(&v["regrow_seconds"]).unwrap_or(0.0) as f32, kind, zones, levels, layers: ["Surface", "Subsurface", "Deep"].map(|l| texts(&v["where"]).iter().any(|x| x == l)), name: name.clone() })
        }).collect::<Result<Vec<_>, String>>()?;
        // Kept maps name a food by its number, so those of the moons, which came later, stay behind the others.
        foods.sort_by_key(|f| f.layers.contains(&true));
        let eats = |v: &Value| texts(v).iter().filter_map(|n| foods.iter().position(|f| f.name == *n).map(|i| i as u8)).collect::<Vec<u8>>();
        let diets = sp.iter().map(|s| {
            let v = &species["species"].as_array().unwrap().iter().find(|v| v["name"] == s.name.as_str()).unwrap()["energy"];
            Ok(Diet {
                store: need(&v["store"], &s.name)?, rest: need(&v["rest_per_second"], &s.name)?, light: need(&v["light_per_second"], &s.name)?,
                sunlit: e["light"][&s.name].as_str().is_some_and(|x| x.starts_with("always 1")),
                foods: eats(&v["eats_food"]), bite: need(&v["bite_energy_if_eaten"], &s.name)?, dormant: v["dormant_when_empty"] == true,
            })
        }).collect::<Result<Vec<_>, String>>()?;
        let effects = e["effects"].as_object().ok_or("no effects")?.iter().map(|(name, v)| {
            let f = |k: &str| v[k].as_f64().unwrap_or(1.0) as f32;
            Effect {
                seconds: v["seconds"].as_f64().or(v["energy_released_over_seconds"].as_f64()).unwrap_or(0.0),
                speed: f("speed_factor"), glow: f("biofield_amplitude_factor"), rest: f("rest_cost_factor"), rate: f("sampling_rate_factor"), chance: f("chance"),
                sense: v["sense"].as_str().and_then(|n| senses.iter().position(|s| s == n)).map(|i| i as u8),
                strikes: v["eater_loses_iron_per_end"].is_number(), slow: v["energy_released_over_seconds"].is_number(),
                only: texts(&v["only"]), immune: texts(&v["immune"]), from: name.clone(),
            }
        }).collect();
        let d = &e["daughter"];
        let hunt = &e["hunting"];
        Ok(Energy {
            her: Diet { store: need(&d["store"], "store for Daughter")?, rest: need(&d["rest_per_second"], "rest for Daughter")?, light: 0.0, sunlit: false, foods: eats(&d["eats_food"]), bite: 0.0, dormant: false },
            hungry: need(&e["hungry_below"], "hungry level")?, start: need(&e["start_fraction"], "starting level")?,
            weak: need(&e["weak_below"]["fraction"], "weak level")?, weak_speed: need(&e["weak_below"]["speed_factor"], "weak speed")?,
            starve: 60.0, // written out in the rules' text only: one iron from each end a minute
            breed_needs: need(&e["breeding"]["needs_fraction"], "breeding need")?, breed_pays: need(&e["breeding"]["each_parent_pays_fraction"], "breeding cost")?,
            young: need(&e["breeding"]["young_start_fraction"], "young start")?, move_cost: need(&e["move_cost_per_cell"], "move cost")?,
            send_cost: need(&e["send_cost"], "send cost")?, write_cost: need(&e["write_pattern_cost"], "write cost")?,
            remains_last: need(&e["foods"]["Remains"]["fades_after_seconds"], "time for remains")? as f64,
            notice: need(&hunt["prey_found_within_cells"], "hunting range")?, chase: need(&hunt["chase_speed_factor"], "chase speed")?,
            hides: need(&hunt["prey_hides_at_population"], "number at which prey hides")? as usize,
            leaves: hunt["leaves_home_zone_to_eat"].as_str().is_some_and(|x| x.starts_with("yes")),
            diets, foods, effects,
        })
    }
    pub fn send(&self, letters: f64, amp: f32) -> f32 {
        self.send_cost * letters as f32 * amp.max(1.0).ln()
    }
}

/// The part of a body that runs on energy.
#[derive(Clone)]
#[derive(serde::Serialize, serde::Deserialize)]
pub struct Fuel {
    pub energy: f32,
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub coming: f32, // eaten, but still being digested
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub fx: Vec<(u8, f64)>, // effects of food, and when each ends
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub mouth: f64, // may eat again after this time
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub dust: f64,  // its next portion of dust is here after this time
    #[serde(with = "crate::keep::ever", default = "crate::keep::never", skip_serializing_if = "crate::keep::is_never")]
    pub starve: f64, // loses iron at this time if still empty
    pub last: P,    // where it was when it last paid for moving
}
impl Fuel {
    pub fn new(energy: f32, at: P) -> Fuel {
        Fuel { energy, coming: 0.0, fx: vec![], mouth: 0.0, dust: 0.0, starve: f64::INFINITY, last: at }
    }
    /// Carried to a place whose clock is `d` seconds ahead of the last one.
    pub fn carry(&mut self, d: f64, p: P) {
        for x in &mut self.fx {
            x.1 += d;
        }
        self.mouth += d;
        self.dust += d;
        self.starve += d;
        self.last = p;
    }
    /// All the effects still working, multiplied together.
    pub fn factor(&self, r: &Rules, t: f64, of: impl Fn(&Effect) -> f32) -> f32 {
        self.fx.iter().filter(|x| t < x.1).map(|x| of(&r.energy.effects[x.0 as usize])).product()
    }
    pub fn pace(&self, r: &Rules, d: &Diet, t: f64) -> f32 {
        if self.energy <= 0.0 {
            return 0.0;
        }
        self.factor(r, t, |e| e.speed) * if self.energy < r.energy.weak * d.store { r.energy.weak_speed } else { 1.0 }
    }
    /// Pay for `dt` seconds of living and the way it has come since the last time.
    fn live(&mut self, r: &Rules, d: &Diet, at: P, light: f32, dt: f32, t: f64, [thrift, rest, walk]: [f32; 3]) {
        let gone = ((at[0] - self.last[0]).powi(2) + (at[1] - self.last[1]).powi(2) + (at[2] - self.last[2]).powi(2)).sqrt();
        self.last = at;
        let mut take = d.light * light * dt;
        if self.energy > 0.0 {
            take -= thrift * d.rest * (dt * self.factor(r, t, |e| e.rest) * rest + gone * r.energy.move_cost * walk);
        }
        if self.coming > 0.0 {
            let span = r.energy.effects.iter().filter(|e| e.slow).map(|e| e.seconds).fold(1.0, f64::max) as f32;
            // Even over the whole time: what is left, over the time that is left.
            let ends = self.fx.iter().filter(|x| r.energy.effects[x.0 as usize].slow).map(|x| (x.1 - t) as f32).fold(dt, f32::max).min(span);
            let part = (self.coming * dt / ends).min(self.coming);
            self.coming -= part;
            take += part;
        }
        self.energy = (self.energy + take).clamp(0.0, d.store);
        self.fx.retain(|x| t < x.1);
    }
}
#[derive(Clone)]
#[derive(serde::Serialize, serde::Deserialize)]
pub struct Remains {
    pub at: At,
    pub left: f32,
    pub gone: f64,
}
/// Something within reach that can be eaten.
enum Meal {
    Prey(usize),
    Cell(u8, usize),
    Dust(u8),
    Remains(u8, usize),
}

/// The food growing in one world.
pub struct Larder {
    pub extra: Vec<(u8, usize, u8)>, // portions grown by hand: food, cell, how many
    ripe: Vec<Vec<f32>>, // by food and cell: the time its portion is back; empty if it does not grow
    near: Vec<Vec<u32>>, // by food and cell: the closest cell where it grows
    pub remains: Vec<Remains>,
}
impl Larder {
    pub fn new(r: &Rules, grid: &[u8], airless: bool) -> Larder {
        let mut l = Larder { extra: vec![], ripe: vec![], near: vec![], remains: vec![] };
        for f in &r.energy.foods {
            if f.kind != Kind::Grows {
                l.ripe.push(vec![]);
                l.near.push(vec![]);
                continue;
            }
            let here = |c: usize| if airless { match grid[c] { 4 => f.layers[(c / N / N > 18) as usize] && grid.get(c + N * N).is_some_and(|&z| z == ROCK), 7 => f.layers[2], _ => false } } else { f.zones[grid[c] as usize] || f.levels.contains(&(grid[c], c / N / N)) };
            let ripe: Vec<f32> = (0..grid.len()).map(|c| if here(c) { 0.0 } else { f32::INFINITY }).collect();
            let mut near = vec![u32::MAX; grid.len()];
            let mut q: VecDeque<usize> = (0..grid.len()).filter(|&c| ripe[c] == 0.0).collect();
            for &c in &q {
                near[c] = c as u32;
            }
            while let Some(c) = q.pop_front() {
                for n in around(c, 1).filter(|&n| n != c) {
                    if near[n] == u32::MAX && grid[n] < ROCK {
                        near[n] = near[c];
                        q.push_back(n);
                    }
                }
            }
            l.ripe.push(ripe);
            l.near.push(near);
        }
        l
    }
}
/// What the food of a map looked like at one moment: only what was not ripe, was put there by hand, or was left of the dead.
#[derive(serde::Serialize, serde::Deserialize)]
pub struct Stock {
    bare: Vec<(u8, u32, f32)>,
    extra: Vec<(u8, usize, u8)>,
    remains: Vec<Remains>,
}
impl Larder {
    pub fn stock(&self, t: f32) -> Stock {
        let bare = self.ripe.iter().enumerate().flat_map(|(f, v)| v.iter().enumerate().filter(|x| *x.1 > t && x.1.is_finite()).map(move |(c, x)| (f as u8, c as u32, *x))).collect();
        Stock { bare, extra: self.extra.clone(), remains: self.remains.clone() }
    }
    pub fn restore(&mut self, s: Stock, t: f32, later: f32) {
        for x in self.ripe.iter_mut().flatten().filter(|x| x.is_finite()) { *x = x.min(t) }
        for (f, c, x) in s.bare { if let Some(y) = self.ripe.get_mut(f as usize).and_then(|v| v.get_mut(c as usize)) { *y = x + later } }
        (self.extra, self.remains) = (s.extra, s.remains);
        for x in &mut self.remains { x.gone += later as f64 }
    }
    /// What is growing back is that many seconds nearer to it.
    pub fn hurry(&mut self, t: f32, by: f32) {
        for x in self.ripe.iter_mut().flatten().filter(|x| **x > t && x.is_finite()) { *x -= by }
    }
    /// A field of a food round a place where it does not grow by itself.
    pub fn sow(&mut self, r: &Rules, food: &str, grid: &[u8], at: P, within: f32) {
        let Some(f) = r.energy.foods.iter().position(|x| x.name == food && x.kind == Kind::Grows) else { return };
        for c in around(cell(at), within as i32).filter(|&c| grid[c] == 4 && line(center(c), at) <= within) { self.ripe[f][c] = 0.0; self.near[f][c] = c as u32 }
    }
    /// The closest place to a point where this food grows, ripe or not.
    pub fn nearest(&self, f: u8, p: P) -> Option<P> { self.near[f as usize].get(cell(p)).filter(|&&c| c != u32::MAX).map(|&c| center(c as usize)) }
    /// Does this food grow in this cell?
    pub fn grows(&self, f: u8, c: usize) -> bool {
        self.ripe[f as usize].get(c).is_some_and(|x| x.is_finite())
    }
    /// The cells within `far` where this food is ripe, nearest first.
    pub fn ripe_all(&self, f: u8, p: P, far: f32, t: f64) -> Vec<(f32, usize)> {
        let ripe = &self.ripe[f as usize];
        if ripe.is_empty() { return vec![] }
        let mut v: Vec<(f32, usize)> = around(cell(p), far.ceil() as i32).filter(|&c| ripe[c] <= t as f32 || self.extra.iter().any(|x| (x.0, x.1) == (f, c))).map(|c| (line(center(c), p), c)).filter(|x| x.0 <= far).collect();
        v.sort_by(|a, b| a.0.total_cmp(&b.0));
        v
    }
    /// Fire: nothing in this cell can be eaten until then.
    pub fn scorch(&mut self, c: usize, until: f64) {
        self.extra.retain(|x| x.1 != c);
        for f in self.ripe.iter_mut().filter(|f| !f.is_empty()) {
            f[c] = f[c].max(until as f32);
        }
    }
}
/// The cells no more than `k` steps away along each axis.
fn around(c: usize, k: i32) -> impl Iterator<Item = usize> {
    let (x, y, z) = ((c % N) as i32, (c / N % N) as i32, (c / N / N) as i32);
    let span = move |v: i32, lo: i32, n: usize| (v - k).max(lo)..=(v + k).min(n as i32 - 1);
    span(z, TOP as i32, D).flat_map(move |d| span(y, 0, N).flat_map(move |b| span(x, 0, N).map(move |a| (d as usize * N + b as usize) * N + a as usize)))
}

impl World {
    /// Prey hides once few of its kind are left in this world.
    pub fn huntable(&self, r: &Rules, c: &Creature) -> bool {
        c.iron > 0 && !(c.hers && (self.her.law.safe || self.her.has("hidden", self.time()))) && self.count[c.sp as usize] > r.energy.hides
    }
    /// Whether a species looks for food in a zone that is not its own.
    pub fn feeds_in(&self, r: &Rules, sp: u8, zone: u8) -> bool {
        let home = r.home[sp as usize];
        r.energy.leaves && zone < ROCK && zone != 0 && home != 0
            && (r.eats[sp as usize].iter().any(|&e| r.home[e as usize] != home)
                || r.energy.diets[sp as usize].foods.iter().any(|&f| r.energy.foods[f as usize].zones[zone as usize]))
    }
    pub fn hungry(&self, r: &Rules, c: &Creature) -> bool {
        c.fuel.energy < c.psyche.as_ref().and_then(|s| s.now.eats).unwrap_or(r.energy.hungry) * r.energy.diets[c.sp as usize].store
    }
    /// A creature lives in one zone. It may be elsewhere only to eat, or on its way back.
    pub fn may_be_in(&self, r: &Rules, c: &Creature, zone: u8) -> bool {
        let home = r.home[c.sp as usize];
        zone == home || (c.hers && zone == ROCK && self.her.law.rock) || (c.hers && zone < ROCK && zone != 0 && self.her.has("any zone", self.time())) || (self.feeds_in(r, c.sp, zone) && (self.zone(c.at()) != home || self.hungry(r, c)))
            || (crate::jobs::goes(r, c.sp, zone) && (c.job.is_some() || c.psyche.as_ref().is_some_and(|s| s.now.errand) || self.zone(c.at()) != home))
    }
    /// How fast sense `s` of a creature samples now. Some food slows it.
    pub fn rate(&self, r: &Rules, c: &Creature, s: usize) -> u8 {
        let part = c.reads();
        if !part.sense[..part.ns as usize].contains(&c.g.sense[s]) { return 0 } // the segment that leads does not read this sense
        let hz = c.g.rate_of(s);
        if self.time() < c.dull && Some(c.g.sense[s] >> 2) == r.sight {
            return 0;
        }
        if c.fuel.fx.is_empty() {
            return hz;
        }
        let k = c.fuel.factor(r, self.time(), |e| if e.sense.map_or(true, |x| x == c.g.sense[s] >> 2) { e.rate } else { 1.0 });
        ((hz as f32 * k) as u8).max(1)
    }
    /// The highest channel a creature can hear now.
    pub fn hears(&self, r: &Rules, c: &Creature) -> u8 {
        (0..c.g.ns as usize).map(|s| self.rate(r, c, s)).max().unwrap_or(0)
    }
    /// 1 in full light. It halves with every 4 levels of water.
    pub fn light(&self, a: At) -> f32 {
        if !a.space && matches!(self.grid[cell(a.p)], 6 | 7) { 0.5f32.powf((a.p[2].floor() - 17.0) / 4.0) } else { 1.0 }
    }
    /// One creature lives for `dt` seconds. False if it has nothing left to act with.
    pub fn burn(&mut self, r: &Rules, i: usize, dt: f32, t: f64) -> bool {
        let d = &r.energy.diets[self.all[i].sp as usize];
        let here = self.all[i].at();
        // The sun feeds a light-eater by day. In the dark it rests at a quarter of the cost.
        let sun = if d.sunlit || d.light == 0.0 || here.space { 1.0 } else { self.growth(r, here.p) };
        let light = if d.sunlit || d.light == 0.0 { 1.0 } else { self.light(here) * sun };
        let rest = self.resting(r, here) * if sun < 0.1 { 0.25 } else { 1.0 } * if crate::jam::plays(self, self.all[i].id) || (self.all[i].hers && self.her.jam.is_some()) { 0.0 } else { 1.0 };
        let c = &mut self.all[i];
        let at = c.p;
        let thrift = if c.hers { self.her.costs(t) } else { [1.0; 3] };
        let thrift = [thrift[0], thrift[1] * rest, thrift[2]];
        c.fuel.live(r, d, at, light, dt, t, thrift);
        if c.fuel.energy > 0.0 {
            c.fuel.starve = f64::INFINITY;
            return true;
        }
        if c.fuel.starve.is_infinite() {
            c.fuel.starve = t + r.energy.starve;
        } else if t >= c.fuel.starve && !d.dormant {
            c.fuel.starve = t + r.energy.starve;
            if !(self.all[i].hers && self.her.law.children > 0) { self.hurt(r, i, 3); }
        }
        false
    }
    /// The same for Daughter as herself, once a tick.
    pub fn burn_her(&mut self, r: &Rules, t: f64) {
        let (at, dt) = (self.her.p, 1.0 / TICKS as f32);
        let near = self.her.at().is_some_and(|a| dist(a, At { space: a.space, p: self.her.fuel.last }) < 2.0);
        if !near {
            self.her.fuel.last = at; // she came through a door or another gate
        }
        let thrift = self.her.costs(t);
        let thrift = [thrift[0], thrift[1] * if self.her.jam.is_some() { 0.0 } else { self.her.at().map_or(1.0, |a| self.resting(r, a)) }, thrift[2]];
        self.her.fuel.live(r, &r.energy.her, at, 0.0, dt, t, thrift);
        self.her.fuel.energy -= (crate::waves::cost(&self.her) * self.her.thrift(t) * dt).min(self.her.fuel.energy);
        if self.her.bred.light > 0.0 {
            if let Some(a) = self.her.at() {
                let sun = if a.space { 1.0 } else { self.daylight(a.p) };
                self.her.fuel.energy = (self.her.fuel.energy + self.her.bred.light * self.light(a) * sun * dt).min(r.energy.her.store);
            }
        }
        if self.her.fuel.energy <= 0.0 {
            crate::daughter::faint(self, r);
        } else if self.her.fuel.energy < r.energy.hungry * r.energy.her.store {
            self.mouthful(r, None, t);
        }
    }

    /// Eat one mouthful of whatever is within touch, if it is time. `who` is a
    /// creature's place in the list, or none for Daughter as herself.
    pub fn mouthful(&mut self, r: &Rules, who: Option<usize>, t: f64) -> Option<String> {
        let e = &r.energy;
        let (at, d, fuel) = match who {
            Some(i) => (self.all[i].at(), &e.diets[self.all[i].sp as usize], &self.all[i].fuel),
            None => (self.her.at()?, &e.her, &self.her.fuel),
        };
        if t < fuel.mouth {
            return None;
        }
        let (what, gain) = match self.in_reach(r, who, at, d, fuel, t)? {
            Meal::Prey(j) => {
                let sp = self.all[j].sp as usize;
                let back = self.all[j].hers && self.her.law.back && who.is_some();
                if back { self.hurt(r, who.unwrap(), 0); }
                let misses = self.all[j].hers && { let k = self.her.stat("strike_chance").0; k < 1.0 && self.rng.chance(1.0 - k) };
                if back || misses || !self.hurt(r, j, 1) {
                    let wait = r.guess("mouthful_every_seconds") as f64;
                    match who { Some(i) => self.all[i].fuel.mouth = t + wait, None => self.her.fuel.mouth = t + wait }
                    return None; // the bite was blocked
                }
                (r.species[sp].name.clone(), e.diets[sp].bite)
            }
            Meal::Cell(f, c) => {
                let food = &e.foods[f as usize];
                if self.larder.ripe[f as usize][c] <= t as f32 {
                    let sooner = self.land.as_ref().map_or(1.0, |l| l.food(&food.name)) * if self.outside(center(c)) { self.sky.air.regrow } else { 1.0 };
                    self.larder.ripe[f as usize][c] = t as f32 + food.regrow / sooner;
                } else if let Some(k) = self.larder.extra.iter().position(|x| (x.0, x.1) == (f, c)) {
                    self.larder.extra[k].2 -= 1;
                    self.larder.extra.retain(|x| x.2 > 0);
                }
                (food.name.clone(), food.portion)
            }
            Meal::Dust(f) => {
                let food = &e.foods[f as usize];
                self.all[who?].fuel.dust = t + food.regrow as f64;
                (food.name.clone(), food.portion)
            }
            Meal::Remains(f, k) => {
                let food = &e.foods[f as usize];
                let x = &mut self.larder.remains[k];
                let got = food.portion.min(x.left);
                x.left -= got;
                if x.left <= 0.0 {
                    self.larder.remains.swap_remove(k);
                }
                (food.name.clone(), got)
            }
        };
        if who.map_or(true, |i| Some(self.all[i].id) == self.her.body) { crate::log::mark(&mut self.her.log, if e.foods.iter().any(|f| f.name == what) { "food" } else { "species" }, &what, if e.foods.iter().any(|f| f.name == what) { crate::log::HAD } else { crate::log::SEEN }, t) }
        let name = who.map_or("", |i| &r.species[self.all[i].sp as usize].name);
        let fx = e.effects.iter().position(|x| x.from == what && (x.only.is_empty() || x.only.iter().any(|n| n == name)) && !x.immune.iter().any(|n| n == name));
        let fx = fx.filter(|&k| e.effects[k].chance >= 1.0 || self.rng.chance(e.effects[k].chance));
        let wait = r.guess("mouthful_every_seconds") as f64;
        let mine = who.map_or(true, |i| self.all[i].hers);
        let gain = if mine { gain * self.her.stat("food_energy").0 } else { gain };
        let sooner = if mine { self.her.stat("bad_effect_seconds").0 as f64 } else { 1.0 };
        let fuel = match who { Some(i) => &mut self.all[i].fuel, None => &mut self.her.fuel };
        fuel.mouth = t + wait;
        let slow = fx.is_some_and(|k| e.effects[k].slow);
        if slow {
            fuel.coming = (fuel.coming + gain).min(d.store);
        } else {
            fuel.energy = (fuel.energy + gain).min(d.store);
        }
        if let Some(k) = fx {
            // Eating the same food again starts its time again. It does not add up.
            fuel.fx.retain(|x| x.0 != k as u8);
            if e.effects[k].seconds > 0.0 {
                fuel.fx.push((k as u8, t + e.effects[k].seconds * if e.effects[k].harmful() { sooner } else { 1.0 }));
            }
            if let (true, Some(i)) = (e.effects[k].strikes, who) {
                self.hurt(r, i, 4);
            }
        }
        Some(what)
    }

    fn in_reach(&self, r: &Rules, who: Option<usize>, at: At, d: &Diet, fuel: &Fuel, t: f64) -> Option<Meal> {
        let touch = r.guess("touch_cells");
        let hops = who.is_none_or(|i| !r.flies[self.all[i].sp as usize]) && !at.space;
        let dist = |to: At, from: At| if hops { self.hop_to(from, to) } else { crate::world::dist(to, from) };
        if let Some(i) = who {
            let eats = &r.eats[self.all[i].sp as usize];
            if !eats.is_empty() && t >= self.all[i].calm {
                let prey = self.all.iter().enumerate().filter(|(_, c)| eats.contains(&c.sp) && self.huntable(r, c))
                    .map(|(j, c)| (j, dist(c.at(), at))).filter(|x| x.1 <= touch).min_by(|a, b| a.1.total_cmp(&b.1));
                if let Some((j, _)) = prey {
                    return Some(Meal::Prey(j));
                }
            }
        }
        for &f in &d.foods {
            match r.energy.foods[f as usize].kind {
                Kind::Dust if at.space && t >= fuel.dust => return Some(Meal::Dust(f)),
                Kind::Remains => {
                    if let Some(k) = self.larder.remains.iter().position(|x| dist(x.at, at) <= touch) {
                        return Some(Meal::Remains(f, k));
                    }
                }
                Kind::Grows if !at.space => {
                    let up = if hops { (self.over(cell(at.p)) as f32).min(self.pull.leap) } else { 0.0 };
                    let c = self.ripe_near(f, at, touch, t).or_else(|| (1..=up as usize).find_map(|k| self.ripe_near(f, At { space: false, p: [at.p[0], at.p[1], at.p[2] - k as f32] }, touch, t)));
                    if let Some(c) = c {
                        return Some(Meal::Cell(f, c));
                    }
                }
                _ => {}
            }
        }
        None
    }
    pub fn ripe_near(&self, f: u8, at: At, within: f32, t: f64) -> Option<usize> {
        let ripe = &self.larder.ripe[f as usize];
        around(cell(at.p), within.ceil() as i32).filter(|&c| ripe[c] <= t as f32 || self.larder.extra.iter().any(|x| (x.0, x.1) == (f, c)))
            .map(|c| (c, dist(At { space: false, p: center(c) }, at))).filter(|x| x.1 <= within)
            .min_by(|a, b| a.1.total_cmp(&b.1)).map(|x| x.0)
    }

    /// Where a hungry creature should go for food that is not a creature.
    pub fn forage(&self, r: &Rules, i: usize, t: f64) -> Option<At> {
        let at = self.all[i].at();
        let look = r.guess("food_found_within_cells") * if !at.space && self.outside(at.p) { self.sky.air.scent } else { 1.0 };
        for &f in &r.energy.diets[self.all[i].sp as usize].foods {
            match r.energy.foods[f as usize].kind {
                Kind::Remains => {
                    let near = self.larder.remains.iter().map(|x| (x.at, dist(x.at, at))).filter(|x| x.1 <= r.bio_max && !self.too_deep(r, i, x.0)).min_by(|a, b| a.1.total_cmp(&b.1));
                    if let Some((p, _)) = near {
                        return Some(p);
                    }
                }
                Kind::Grows if !at.space => {
                    if let Some(c) = self.ripe_near(f, at, look, t) {
                        return Some(At { space: false, p: center(c) });
                    }
                    // Too far from where it grows: head for the nearest such place.
                    let c = self.larder.near[f as usize][cell(at.p)] as usize;
                    if c < self.grid.len() && dist(At { space: false, p: center(c) }, at) > look {
                        return Some(At { space: false, p: center(c) });
                    }
                }
                _ => {}
            }
        }
        None
    }
}
