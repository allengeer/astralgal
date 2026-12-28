//! How each kind of animal gets about: crows fly straight as a flock and land together, bees circle flowers as a
//! swarm, bats fly in groups by night. Where an animal has to be (food, prey, a partner, an order) is decided in
//! `World::think`; this is the manner of getting there, and what it does when it has nowhere to be.
//! The numbers for each species are in data/guesses.json, under "movement".
use crate::genetics::Species;
use crate::world::*;
use serde_json::Value;
use std::f32::consts::{PI, TAU};

const JOIN: f32 = 14.0; // how near a group must be for one of its kind to join it
const LOST: f32 = 30.0; // so far from the leader it looks for another group
const SEEN: f32 = 40.0; // so far one that is alone looks for its kind
const SEA: u8 = 6;

/// The order the members of a group keep.
#[derive(Clone, Copy, PartialEq, Debug)]
pub enum Shape { Cloud, File, Vee }

/// How one species gets about.
#[derive(Clone, Debug)]
pub struct Way {
    pub group: u32,        // the most that keep together, 1 for one that lives alone
    pub apart: f32,        // cells between neighbors
    pub shape: Shape,
    pub go: [f32; 2],      // seconds of one leg, least and most
    pub rest: [f32; 2],    // seconds between two legs
    pub pace: f32,         // on a leg, as a part of its full speed
    pub idle: f32,         // between legs: grazing, or going round
    pub curve: f32,        // how far a leg bends, radians a second
    pub wobble: f32,       // how far it weaves from side to side, radians
    pub burst: [f32; 2],   // moves for so many seconds, then stops for so many: hops and darts
    pub round: f32,        // between legs it goes round a point at this distance
    pub level: [f32; 2],   // between which heights of its zone it goes: 0 the top, 1 the bottom
    pub waves: f32,        // seconds to go down and up again
    pub lands: bool,       // comes down between legs, over land if it can
    pub flowers: Option<u8>, // the food it goes from one patch of to the next
}
/// What it is doing now.
#[derive(Clone, Copy, PartialEq, Default, Debug, serde::Serialize, serde::Deserialize)]
pub struct Leg {
    pub dir: f32,   // the way it is heading
    pub until: f64,
    pub rest: bool,
    pub lead: u32,  // the one it follows, 0 if none
    pub hub: P,     // what it goes round, or the flower it is off to
}

impl Way {
    pub fn load(all: &Value, species: &[Species], food: impl Fn(&str) -> Option<u8>) -> Result<Vec<Way>, String> {
        let usual = &all["usual"];
        species.iter().map(|s| {
            let own = &all["species"][&s.name];
            let get = |k: &str| if own[k].is_null() { &usual[k] } else { &own[k] };
            let n = |k: &str| get(k).as_f64().map(|x| x as f32).ok_or(format!("movement of {}: no {k}", s.name));
            let two = |k: &str| match (get(k)[0].as_f64(), get(k)[1].as_f64()) { (Some(a), Some(b)) => Ok([a as f32, b as f32]), _ => Err(format!("movement of {}: no {k}", s.name)) };
            Ok(Way {
                group: n("group")?.max(1.0) as u32, apart: n("apart")?, go: two("go")?, rest: two("rest")?, pace: n("pace")?, idle: n("idle")?, curve: n("curve")?, wobble: n("wobble")?,
                burst: two("burst")?, round: n("round")?, level: two("level")?, waves: n("waves")?.max(1.0), lands: get("lands") == true,
                shape: match get("shape").as_str() { Some("file") => Shape::File, Some("vee") => Shape::Vee, _ => Shape::Cloud },
                flowers: get("flowers").as_str().and_then(&food),
            })
        }).collect()
    }
}

/// Something about one animal that stays the same, from 0 to 1.
fn own(id: u32, k: u32) -> f32 { (id.wrapping_mul(2654435761).wrapping_add(k.wrapping_mul(40503)) >> 12) as f32 / (1 << 20) as f32 }

impl World {
    /// Sets the speed of creature `i`: to `goal`, or wherever its kind goes when it has none.
    pub fn get_about(&mut self, r: &Rules, i: usize, t: f64, goal: Option<At>, stop: f32, speed: f32, hungry: bool, asleep: bool, hunting: bool) {
        let way = &r.ways[self.all[i].sp as usize];
        let (id, at) = (self.all[i].id, self.all[i].at());
        let v = if let Some(g) = goal {
            let d = dist(g, at).max(0.01);
            if d < stop || d > 100.0 || (at.space && g.p[1] != at.p[1]) { [0.0; 3] } else {
                let v = [0, 1, 2].map(|k| (g.p[k] - at.p[k]) / d * speed);
                // It weaves and hops on the way too, but not at the end of it.
                if d < 2.0 || hunting || at.space { v } else { manner(way, id, t, v) }
            }
        } else if at.space { self.up_and_down(way, i, t, speed) } else { self.wander(r, way, i, t, speed, hungry, asleep) };
        if goal.is_some() { self.all[i].leg.rest = false }
        self.all[i].v = v;
        if at.space || r.flies[self.all[i].sp as usize] || self.watery(cell(at.p)) { return }
        // On legs: along the ground, as fast as it goes, until it is right under or over its goal.
        self.all[i].v[2] = 0.0;
        let Some(g) = goal.filter(|g| !g.space) else { return };
        let (x, y, rise) = (g.p[0] - at.p[0], g.p[1] - at.p[1], at.p[2] - g.p[2]);
        let far = x.hypot(y);
        if v != [0.0; 3] { let go = if far < stop.min(0.8) { 0.0 } else { (speed / far).min(4.0) }; (self.all[i].v[0], self.all[i].v[1]) = (x * go, y * go) }
        if far < 1.2 && rise > 1.2 && self.all[i].fall == 0.0 && rise <= self.pull.leap + 0.5 && self.over(cell(at.p)) as f32 + 0.6 >= rise { self.all[i].fall = -self.pull.push(rise + 0.15) }
    }

    /// The one it follows. An animal without a group joins the nearest that has room.
    fn leader(&mut self, way: &Way, i: usize) -> Option<usize> {
        if way.group < 2 { return None }
        let (id, sp, at, lead) = { let c = &self.all[i]; (c.id, c.sp, c.at(), c.leg.lead) };
        let now = self.time();
        let free = move |c: &Creature| c.iron > 0 && !c.hers && c.order.is_none() && c.job.is_none() && !c.friend && c.trapped <= now;
        if lead != 0 {
            if let Some(j) = self.at(lead).filter(|&j| self.all[j].sp == sp && free(&self.all[j]) && dist(self.all[j].at(), at) < LOST) {
                let next = self.all[j].leg.lead;
                if next == 0 { return Some(j) }
                // Its leader joined another group, and it goes along.
                self.all[i].leg.lead = if next == id { 0 } else { next };
                return None;
            }
            self.all[i].leg.lead = 0;
        }
        // One without a leader looks round every four seconds for a larger group near it, for itself and those with it.
        if (self.ticks / 16 + id as u64) % 16 != 0 { return None }
        let mut mine = 1;
        let mut heads: Vec<(u32, u32, f32)> = vec![]; // leader, how many with it, how far off
        for c in self.all.iter().filter(|c| c.sp == sp && c.iron > 0 && c.id != id) {
            let h = if c.leg.lead == 0 { c.id } else { c.leg.lead };
            if h == id { mine += 1; continue }
            match heads.iter_mut().find(|x| x.0 == h) { Some(x) => x.1 += 1, None => heads.push((h, 1, f32::INFINITY)) }
        }
        for x in &mut heads {
            if let Some(j) = self.at(x.0).filter(|&j| free(&self.all[j]) && self.all[j].leg.lead == 0) { x.2 = dist(self.all[j].at(), at) }
        }
        if mine == 1 {
            // Quite alone, it turns toward the nearest of its kind that has room.
            if let Some(x) = heads.iter().filter(|x| x.1 < way.group && x.2 >= JOIN && x.2 < SEEN).min_by(|a, b| a.2.total_cmp(&b.2)) {
                let to = self.all[self.at(x.0)?].p;
                let leg = &mut self.all[i].leg;
                leg.dir = (to[1] - at.p[1]).atan2(to[0] - at.p[0]);
                if leg.rest && !at.space { leg.until = leg.until.min(now) }
            }
        }
        let near = heads.into_iter().filter(|x| x.1 + mine <= way.group && (x.1 > mine || (x.1 == mine && x.0 < id)) && x.2 < JOIN).min_by(|a, b| a.2.total_cmp(&b.2))?;
        self.all[i].leg.lead = near.0;
        self.at(near.0)
    }

    fn wander(&mut self, r: &Rules, way: &Way, i: usize, t: f64, speed: f32, hungry: bool, asleep: bool) -> P {
        let (id, sp, p, home) = { let c = &self.all[i]; (c.id, c.sp as usize, c.p, r.home[c.sp as usize]) };
        // One that is really short of food breaks off and searches by itself, even in the hours when it sleeps.
        let alone = hungry && self.all[i].fuel.energy < 0.5 * r.energy.diets[sp].store;
        if alone { self.all[i].leg.lead = 0 }
        let asleep = asleep && !alone;
        let lead = if alone { None } else { self.leader(way, i) };
        // A hungry hunter makes for the nearest prey it could notice by the noise and stir of a herd or a swarm.
        if alone && (self.ticks / 16 + id as u64) % 12 == 0 && !r.eats[sp].is_empty() {
            let seen = self.all.iter().filter(|c| !c.hers && !c.space && r.eats[sp].contains(&c.sp) && self.huntable(r, c)).map(|c| (line(c.p, p), c.p)).filter(|x| x.0 < r.g["movement"]["hunger_sees"].as_f64().unwrap_or(0.0) as f32).min_by(|a, b| a.0.total_cmp(&b.0));
            if let Some((_, q)) = seen {
                let leg = &mut self.all[i].leg;
                (leg.dir, leg.rest) = ((q[1] - p[1]).atan2(q[0] - p[0]), false);
                leg.until = leg.until.max(t + 4.0);
            }
        }
        // Its own next leg, which those that follow it take over.
        if let Some(j) = lead {
            let l = self.all[j].leg;
            let mine = &mut self.all[i].leg;
            (mine.dir, mine.rest, mine.hub, mine.until) = (l.dir, l.rest, l.hub, l.until);
        } else if asleep {
            self.all[i].leg.rest = true;
            self.all[i].leg.until = t;
        } else {
            self.next_leg(r, way, i, t, hungry);
        }
        let leg = self.all[i].leg;
        let (top, bottom) = self.reach_of(home, p);
        // How high it is just now. A group goes up and down together, though never quite level.
        let down = leg.rest && (way.lands || asleep);
        let who = if lead.is_some() { leg.lead } else { id };
        let share = if down { 1.0 } else { let s = 0.5 - 0.5 * ((t / way.waves as f64) as f32 * TAU + own(who, 1) * TAU).cos(); way.level[0] + (way.level[1] - way.level[0]) * s };
        let z = (top + (bottom - top) * share + if down || way.group < 2 { 0.0 } else { (own(id, 2) - 0.5) * way.apart }).clamp(top + 0.05, bottom - 0.05);
        let rise = ((z - p[2]) * 0.5).clamp(-0.6 * speed, 0.6 * speed);

        let circling = leg.rest && way.round > 0.0 && !asleep;
        let mut v = if circling || (way.flowers.is_some() && leg.rest) {
            // Round the flower, or on rising air: each on a ring of its own, half of them the other way about if they swarm.
            let swarm = way.flowers.is_some();
            let ring = way.round * if swarm { 0.4 + 0.9 * own(id, 3) } else { 0.8 + 0.4 * own(id, 3) };
            let turn = if swarm && own(id, 4) < 0.5 { -1.0 } else { 1.0 };
            let a = own(id, 5) * TAU + turn * (t * (speed * way.idle / ring) as f64).rem_euclid(TAU as f64) as f32;
            [leg.hub[0] + ring * a.cos() - p[0], leg.hub[1] + ring * a.sin() - p[1]]
        } else if let Some(j) = lead {
            // Its place beside the leader.
            let rank = self.all.iter().filter(|c| c.sp as usize == sp && c.leg.lead == leg.lead && c.id < id && c.iron > 0).count() as f32 + 1.0;
            let (sin, cos) = leg.dir.sin_cos();
            let [back, side] = match way.shape {
                _ if leg.rest => { let a = rank * 2.4; let d = way.apart * rank.sqrt(); [d * a.cos(), d * a.sin()] }
                Shape::File => [rank * way.apart, (own(id, 6) - 0.5) * 0.6],
                Shape::Vee => { let n = (rank / 2.0).ceil() * way.apart; [n, if rank as u32 % 2 == 0 { n } else { -n }] }
                Shape::Cloud => { let a = rank * 2.4; let d = way.apart * rank.sqrt(); [d * a.cos(), d * a.sin()] }
            };
            let l = &self.all[j];
            let place = [l.p[0] - back * cos - side * sin - p[0], l.p[1] - back * sin + side * cos - p[1]];
            if leg.rest || asleep { if place[0].hypot(place[1]) < 0.5 { [0.0; 2] } else { place } } else { [l.v[0] + place[0] * 0.5, l.v[1] + place[1] * 0.5] }
        } else if leg.rest || asleep { [0.0; 2] } else if way.flowers.is_some() {
            [leg.hub[0] - p[0], leg.hub[1] - p[1]]
        } else { [leg.dir.cos() * speed * way.pace, leg.dir.sin() * speed * way.pace] };

        // No faster than its kind goes now; one that has fallen behind may hurry a little.
        let far = v[0].hypot(v[1]);
        let most = speed * if circling { way.idle * 1.2 } else if lead.is_some() || leg.rest { way.pace * 1.25 } else { way.pace };
        if far > most { v = [v[0] / far * most, v[1] / far * most] }
        if leg.rest && !circling && !asleep && v == [0.0; 2] && way.idle > 0.0 {
            // A few steps now and then: grazing, or looking about.
            let n = (t / 5.0 + own(id, 7) as f64 * 9.0).floor();
            if own(id ^ n as u32, 8) < 0.3 { let a = own(id ^ n as u32, 9) * TAU; v = [a.cos() * speed * way.idle, a.sin() * speed * way.idle] }
        }
        let mut v = [v[0], v[1], rise];
        if !leg.rest && !asleep { v = manner(way, id, t, v) }
        let heavy = !r.flies[sp] && !self.watery(cell(p));
        // It stays in its own zone. Where the ground ahead is one step higher or lower, as at the coast, it climbs or
        // sinks first. It goes over a mountain if it can, and else round it.
        let far = v[0].hypot(v[1]);
        if far > 0.01 {
            let next = |a: f32, dz: f32| { let (sin, cos) = a.sin_cos(); let q = [p[0] + (v[0] * cos - v[1] * sin) / far * 0.7, p[1] + (v[0] * sin + v[1] * cos) / far * 0.7, p[2] + dz]; if heavy { self.treads(home, p, q) } else { inside(q) && self.grid[cell(q)] == home } };
            if !next(0.0, 0.0) {
                let side = if id % 2 == 0 { PI / 4.0 } else { -PI / 4.0 };
                if let Some(dz) = (if heavy { &[][..] } else { &[-1.0, 1.0, -2.0, -3.0, -4.0, -5.0, -6.0][..] }).iter().copied().find(|&dz| next(0.0, dz)) { v[2] = speed * dz.signum() }
                else if let Some(a) = [side, -side, 2.0 * side, -2.0 * side].into_iter().find(|&a| next(a, 0.0)) {
                    let (sin, cos) = a.sin_cos();
                    v = [v[0] * cos - v[1] * sin, v[0] * sin + v[1] * cos, v[2]];
                }
            }
        }
        if heavy { return if far <= 0.01 || self.treads(home, p, [p[0] + v[0] * 0.3, p[1] + v[1] * 0.3, p[2]]) { v } else { [0.0; 3] } }
        for w in [v, [v[0], v[1], 0.0], [0.0, 0.0, v[2]], [v[0], 0.0, v[2]], [0.0, v[1], v[2]]] {
            // Not past a corner either: on the way there it is for a moment only across, or only up.
            let q = [0, 1, 2].map(|k| p[k] + w[k] * 0.3);
            if w == [0.0; 3] || [q, [q[0], q[1], p[2]], [p[0], p[1], q[2]]].iter().all(|&q| inside(q) && self.grid[cell(q)] == home) { return w }
        }
        [0.0; 3]
    }

    /// Whether one on legs can come to this point: over ground of its own zone, or onto a ledge there that it can hop up.
    fn treads(&self, home: u8, p: P, q: P) -> bool {
        if !inside(q) { return false }
        let to = cell(q);
        let below = |c: usize| crate::living::cave(self.airless, &self.grid, c);
        let deep = below(cell(p)); // one that walks on the surface does not stray down the stairs of a cave
        let on = |c: usize| { let c = self.land(c, home == 3); self.grid[c] == home && (deep || !below(c)) };
        if self.grid[to] < ROCK { on(to) } else { (1..=self.pull.leap as usize).take_while(|k| p[2] as usize >= TOP + k).find(|k| self.grid[to - k * N * N] < ROCK).is_some_and(|k| on(to - k * N * N)) }
    }

    /// Begin the next leg or the next rest, if it is time, and turn away from where its zone ends.
    fn next_leg(&mut self, r: &Rules, way: &Way, i: usize, t: f64, hungry: bool) {
        let (sp, p, mut leg) = { let c = &self.all[i]; (c.sp as usize, c.p, c.leg) };
        let home = r.home[sp];
        let heavy = !r.flies[sp] && !self.watery(cell(p));
        let open = |w: &World, a: f32, far: f32| { if heavy { return w.treads(home, p, [p[0] + a.cos() * far, p[1] + a.sin() * far, p[2]]) } [0.0, -1.0, 1.0].iter().any(|dz| { let q = [p[0] + a.cos() * far, p[1] + a.sin() * far, p[2] + dz]; inside(q) && w.grid[cell(q)] == home }) };
        let there = way.flowers.is_some() && !leg.rest && (leg.hub[0] - p[0]).hypot(leg.hub[1] - p[1]) < 1.0;
        let rests = way.rest[1] > 0.0 && !hungry;
        if t >= leg.until || there || (leg.rest && hungry && way.round == 0.0) {
            let over_water = way.lands && (p[2] as usize..D).map(|z| self.grid[cell([p[0], p[1], z as f32 + 0.5])]).find(|&z| z >= 4).is_some_and(|z| z >= SEA);
            if !leg.rest && rests && over_water && t < leg.until + 60.0 {
                // Nowhere to come down here, so it goes on a little.
            } else if !leg.rest && (rests || there) {
                leg.rest = true;
                if way.flowers.is_none() { leg.hub = p }
                leg.until = t + self.between(way.rest);
            } else {
                leg.rest = false;
                leg.until = t + self.between(way.go);
                // Mostly onward, seldom back the way it came. The clearest of a few looks wins.
                let mut best = (-1.0, leg.dir);
                for _ in 0..6 {
                    let a = leg.dir + (self.rng.f() + self.rng.f() - 1.0) * PI;
                    let free = (1..=8).take_while(|&k| open(self, a, k as f32 * 2.0)).count() as f32;
                    if free > best.0 { best = (free, a) }
                }
                leg.dir = best.1.rem_euclid(TAU);
                if let Some(f) = way.flowers {
                    let q = [(p[0] + leg.dir.cos() * 7.0).clamp(0.5, N as f32 - 0.5), (p[1] + leg.dir.sin() * 7.0).clamp(0.5, N as f32 - 0.5), p[2]];
                    leg.hub = self.larder.nearest(f, q).unwrap_or(q);
                }
            }
        }
        if !leg.rest && way.flowers.is_none() {
            leg.dir += way.curve * 0.25 * (t * 0.13 + self.all[i].id as f64).sin() as f32;
            if !open(self, leg.dir, 1.5) {
                let side = if self.all[i].id % 2 == 0 { 1.0 } else { -1.0 };
                // It turns to where it can go on for a while, or failing that a little.
                let clear = [8.0, 2.5].iter().find_map(|&far| (1..=8).flat_map(|k| [side, -side].map(|s| s * k as f32 * PI / 8.0)).find(|a| (1..=4).all(|k| open(self, leg.dir + a, far * k as f32 / 4.0))));
                if let Some(a) = clear { leg.dir += a }
            }
            leg.dir = leg.dir.rem_euclid(TAU);
        }
        self.all[i].leg = leg;
    }
    fn between(&mut self, [a, b]: [f32; 2]) -> f64 { (a + (b - a) * self.rng.f()) as f64 }
    /// The top and the bottom of its zone, above and below where it is.
    fn reach_of(&self, home: u8, p: P) -> (f32, f32) {
        let is = |z: i32| (0..D as i32).contains(&z) && self.grid[z as usize * N * N + cell(p) % (N * N)] == home;
        let z = p[2] as i32;
        if !is(z) { return (p[2] - 0.5, p[2] + 0.5) }
        let (mut a, mut b) = (z, z);
        while is(a - 1) && a - 1 >= TOP as i32 { a -= 1 }
        while is(b + 1) { b += 1 }
        (a as f32, b as f32 + 1.0)
    }
    /// In orbit there is only up and down.
    fn up_and_down(&mut self, way: &Way, i: usize, t: f64, speed: f32) -> P {
        let lead = self.leader(way, i);
        let (id, h) = (self.all[i].id, self.all[i].p[2]);
        if let Some(j) = lead {
            let l = &self.all[j];
            let off = l.p[2] + (own(id, 2) - 0.5) * 2.0 * way.apart * (way.group as f32).sqrt() - h;
            return manner(way, id, t, [0.0, 0.0, (l.v[2] + off * 0.3).clamp(-way.pace * speed, way.pace * speed)]);
        }
        let mut leg = self.all[i].leg;
        if t >= leg.until {
            leg.rest = !leg.rest && way.rest[1] > 0.0;
            leg.until = t + self.between(if leg.rest { way.rest } else { way.go });
            leg.dir = if self.rng.chance(0.5) { 1.0 } else { -1.0 };
        }
        if h < 3.0 { leg.dir = 1.0 } else if h > 62.0 { leg.dir = -1.0 }
        self.all[i].leg = leg;
        manner(way, id, t, [0.0, 0.0, leg.dir * speed * if leg.rest { way.idle * 0.5 } else { way.pace }])
    }
}
impl Creature {
    /// Whether it has come down to rest.
    pub fn landed(&self, r: &Rules) -> bool { r.ways[self.sp as usize].lands && self.leg.rest && self.v[2].abs() < 0.1 }
}
/// Weaving from side to side, and hops or darts with a stop between. Over a while it gets as far as without.
fn manner(way: &Way, id: u32, t: f64, v: P) -> P {
    let mut v = v;
    let [on, off] = way.burst;
    if off > 0.0 {
        let s = (t + own(id, 10) as f64 * 60.0).rem_euclid((on + off) as f64) as f32;
        if s >= on { return [0.0; 3] }
        v = v.map(|x| x * ((on + off) / on).min(2.5));
    }
    if way.wobble > 0.0 {
        let s = t as f32 % 3600.0 + own(id, 11) * 60.0;
        let a = way.wobble * (0.6 * (s * 2.1).sin() + 0.4 * (s * 3.7).sin());
        let (sin, cos) = a.sin_cos();
        v = [v[0] * cos - v[1] * sin, v[0] * sin + v[1] * cos, v[2]];
    }
    v
}
