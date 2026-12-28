//! A planet's life worked out on counts, one of its days at a time: for the lands of a planet that nobody is in, and
//! for the time she was away. The same sums as game/planet/ecology.js.

use crate::genetics::{Repro, Rng};
use crate::living::{Biome, From};
use crate::planet::{bright, place, spin, sun};
use crate::world::*;
use serde::{Deserialize, Serialize};
use serde_json::Value;

const LANDS: usize = 18;
const MOST: i64 = 200; // days worked out one by one; by then things have settled

pub struct Macros { holds: f32, reach: f32, finds: f32, pub hidden: f32, pub hidden_share: f32, half: f32, germinates: f32, by_a_source: f32, eaten_left: f32, dead_left: f32, digests: f32 }
impl Macros {
    pub fn load(v: &Value) -> Macros {
        let f = |k: &str, d: f64| v[k].as_f64().unwrap_or(d) as f32;
        Macros { holds: f("cell_holds", 10.0), reach: f("reach", 0.5), finds: f("finds", 0.97), hidden: f("hidden", 4.0), hidden_share: f("hidden_share", 0.25), half: f("half", 5.0), germinates: f("germinates", 0.4),
            by_a_source: f("by_a_source", 0.5), eaten_left: f("eaten_left", 0.2), dead_left: f("dead_left", 0.5), digests: f("digests", 0.8) }
    }
}
/// How many of each species there are in one land, grown and young, and the food that grows there.
#[derive(Clone, Default, Serialize, Deserialize)]
pub struct Land { pub n: Vec<[u16; 2]>, food: Vec<f32>, remains: f32 }
/// The counts of a planet. The map she is in, or was in last, has it.
#[derive(Clone, Serialize, Deserialize)]
pub struct Book { day: i64, cast: Vec<u8>, lands: Vec<Land> }

impl Book {
    pub fn fits(&self, r: &Rules) -> bool { self.lands.len() == LANDS && self.cast.iter().all(|&s| (s as usize) < r.species.len()) && self.lands.iter().all(|l| l.n.len() == self.cast.len() && l.food.len() == r.energy.foods.len()) }
}
struct Ground<'a> { day: f32, lit: f32, space: bool, cells: &'a [f32], warmer: f32, star: u8, body: u8 }

fn some(x: f32, r: &mut Rng) -> f32 { x.floor() + (r.f() < x.fract()) as u8 as f32 }
/// By chance, but never far off: about as many as `x` says.
fn chance(x: f32, r: &mut Rng) -> f32 {
    if x <= 0.0 { return 0.0 }
    if x > 30.0 { return some(x, r) }
    let (mut n, mut p, least) = (0.0, r.f(), (-x).exp());
    while p > least { n += 1.0; p *= r.f() }
    n
}

fn day(r: &Rules, cast: &[u8], s: &mut Land, g: &Ground, rng: &mut Rng) {
    let (m, v, minutes) = (&r.living.macros, &r.living.lives, g.day / 60.0);
    for (f, &cells) in g.cells.iter().enumerate().filter(|x| *x.1 > 0.0) {
        let (each, by_light) = r.living.regrow[f];
        s.food[f] = (s.food[f] + cells * minutes * m.holds / each * if by_light { g.lit } else { 1.0 }).min(cells * m.holds);
    }
    s.remains *= 0.3;
    let all = |s: &Land, i: usize| s.n[i][0] as f32 + s.n[i][1] as f32;
    let (mut fed, mut bitten, mut grazed) = (vec![0.0; cast.len()], vec![0.0f32; cast.len()], vec![0.0f32; cast.len()]);
    for role in [4u8, 1, 2, 3] {
        for i in 0..cast.len() {
            let (k, sp) = (cast[i] as usize, &r.species[cast[i] as usize]);
            if sp.role != role || all(s, i) == 0.0 { continue }
            let mouths = s.n[i][0] as f32 + s.n[i][1] as f32 / 2.0;
            let need = v[k].uses * mouths;
            let mut got = v[k].sun * mouths * if g.space { 1.0 } else { g.lit * 2.0 };
            let prey: Vec<usize> = r.eats[k].iter().filter_map(|e| cast.iter().position(|c| c == e)).collect();
            let seen: Vec<f32> = prey.iter().map(|&p| (all(s, p) - bitten[p] / r.species[cast[p] as usize].iron as f32 - m.hidden.max(r.living.lives[cast[p] as usize].room as f32 * m.hidden_share)).max(0.0)).collect();
            let sum: f32 = seen.iter().sum();
            if sum > 0.0 && got < need {
                let bites = (need - got) * sum / (sum + m.half);
                for (&p, &n) in prey.iter().zip(&seen) {
                    let (part, d) = (bites * n / sum, &r.energy.diets[cast[p] as usize]);
                    if v[cast[p] as usize].plant {
                        let take = (part / m.digests).min(n * d.store / 2.0);
                        grazed[p] += take;
                        got += take * m.digests;
                    } else {
                        let b = (part / d.bite.max(0.1)).min(n * r.species[cast[p] as usize].iron as f32);
                        bitten[p] += b;
                        got += b * d.bite;
                    }
                }
            }
            for &f in &r.energy.diets[k].foods {
                if got >= need { break }
                let kind = r.energy.foods[f as usize].kind;
                let have = match kind { crate::energy::Kind::Remains => s.remains, crate::energy::Kind::Dust => 5.0 * minutes * all(s, i), _ => s.food[f as usize] * m.reach };
                let take = have.min(need - got);
                got += take;
                match kind { crate::energy::Kind::Remains => s.remains -= take, crate::energy::Kind::Dust => {} _ => s.food[f as usize] -= take }
            }
            fed[i] = if need > 0.0 { (got / need).min(1.0) } else { 1.0 } * m.finds;
        }
    }
    for i in 0..cast.len() {
        let (k, total) = (cast[i] as usize, all(s, i));
        if total == 0.0 { continue }
        let (l, sp, store) = (&v[k], &r.species[k], r.energy.diets[k].store);
        let (iron, [grown, young]) = (sp.iron as f32, s.n[i].map(|x| x as f32));
        let free = (1.0 - total / l.room as f32).max(0.0);
        let mut dead = bitten[i] / iron;
        let (born, grow);
        if l.plant {
            let net = if l.from == From::Light && !g.space { l.makes * g.lit - l.dark * (1.0 - g.lit) } else { l.makes };
            dead += (grazed[i] - total * minutes * net.max(0.0)).max(0.0) / store / iron;
            dead += total * if net > 0.0 { 1.0 / l.ages } else { 1.0 / l.ages + 1.0 / l.empty } / iron;
            born = if g.space || r.grows(k as u8, g.star, g.body, g.warmer) { grown / l.seeds * l.live as f32 * m.germinates * if l.biome.is_dark() && l.biome != Biome::Space { m.by_a_source } else { 1.0 } * free } else { 0.0 };
            grow = young / (l.seeds / 2.0);
        } else {
            let (p, x) = (fed[i], l.full as f32);
            let wait = if p <= 0.0 { f32::INFINITY } else if p > 0.999 { x } else { (1.0 - p.powf(x)) / ((1.0 - p) * p.powf(x)) };
            let pairs = if sp.repro != Repro::Sexual { grown } else if grown < 2.0 { 0.0 } else { grown / 2.0 * (1.0 - 0.5f32.powf(grown - 1.0)) };
            let hunger = total * (m.finds - p).max(0.0) * l.uses / store / iron;
            dead += hunger;
            born = pairs / (wait + l.carry) * l.live as f32 * free;
            grow = young / l.grown;
            s.remains += store * (m.eaten_left * bitten[i] / iron + m.dead_left * hunger);
        }
        let d = chance(dead, rng).min(total);
        let b = chance(born, rng).min((l.room as f32 - total).max(0.0));
        let up = chance(grow, rng).min(young);
        let (grown, young) = (grown + up, young - up);
        let dy = (d * young / total).round().min(young);
        s.n[i] = [(grown - (d - dy)).max(0.0) as u16, (young - dy + b) as u16];
    }
}

impl World {
    fn tally(&self, cast: &[u8], space: bool) -> Vec<[u16; 2]> {
        let mut n = vec![[0; 2]; cast.len()];
        for c in self.all.iter().filter(|c| c.iron > 0 && c.space == space) {
            if let Some(i) = cast.iter().position(|&s| s == c.sp) { n[i][!self.grown(c) as usize] += 1 }
        }
        n
    }
    /// What grows on this map, in cells.
    fn fields(&self, r: &Rules) -> Vec<f32> { (0..r.energy.foods.len()).map(|f| self.larder.cells(f)).collect() }
    /// The part of a day that plants are fed in a land.
    fn lit(&self, land: usize, day: i64) -> f32 {
        let (p, half) = (spin(self.number, self.star, self.body), N as f32 / 2.0);
        let p = crate::planet::Spin { year: self.sky.spin.year, ..p };
        (0..24).filter(|k| 0.05 + 0.95 * bright(sun(&p, (day as f64 + (*k as f64 + 0.5) / 24.0) * p.day, place(land as u8, half, half)).0) > 0.25).count() as f32 / 24.0 * 0.95
    }
    fn new_book(&self, r: &Rules, now: i64) -> Book {
        let cast: Vec<u8> = self.cast.iter().copied().filter(|&s| r.home[s as usize] != 0).collect();
        let food: Vec<f32> = self.fields(r).iter().map(|c| c * r.living.macros.holds).collect();
        let one = Land { n: cast.iter().map(|&s| [if self.suits(r, s) || !r.living.lives[s as usize].plant { crate::life::many(r, s) as u16 } else { 0 }, 0]).collect(), food, remains: 0.0 };
        Book { day: now, lands: vec![one; LANDS], cast }
    }
    /// One day for every land but the one that is played, and those that go over an edge. Returns who comes to the played one, and from which side.
    fn pass(&mut self, r: &Rules, book: &mut Book, fields: &[f32], played: Option<usize>) -> Vec<(u8, usize)> {
        let warm = r.climate(self.star, self.body).map_or(15.0, |c| c.warmth);
        for k in (0..LANDS).filter(|&k| Some(k) != played) {
            let g = Ground { day: self.day() as f32, lit: self.lit(k, book.day), space: false, cells: fields, warmer: if k == self.section as usize { self.degrees(r) } else { warm - if k / 6 == 1 { 0.0 } else { 15.0 } }, star: self.star, body: self.body };
            day(r, &book.cast, &mut book.lands[k], &g, &mut self.rng);
        }
        let mut moves = vec![];
        for k in 0..LANDS {
            for i in 0..book.cast.len() {
                let there = book.lands[k].n[i][0];
                let some = (chance(there as f32 * r.living.wander, &mut self.rng) as u16).min(there);
                if some == 0 { continue }
                let side = self.rng.below(4);
                let to = crate::planet::beside(k as u8)[side] as usize;
                let some = if Some(k) == played { self.set_off(r, book.cast[i], side, some as usize) as u16 } else { some };
                book.lands[k].n[i][0] -= some;
                moves.push((to, i, some, side, k));
            }
        }
        let mut here = vec![];
        for (to, i, some, side, from) in moves {
            if Some(to) == played { for _ in 0..some { here.push((book.cast[i], side)) } } else {
                // No more than there is room for; the rest turn back.
                let (n, room) = (&mut book.lands[to].n[i], r.living.lives[book.cast[i] as usize].room as u16);
                let stay = some.min(room.saturating_sub(n[0] + n[1]));
                n[0] += stay;
                if Some(from) != played { book.lands[from].n[i][0] += some - stay }
            }
        }
        here
    }
    /// When a new day of the planet begins: the other lands live through it, and some animals come and go.
    pub fn new_day(&mut self, r: &Rules) {
        let now = (self.planet_time() / self.day()).floor() as i64;
        let mut book = match self.book.take() { Some(b) if b.cast.iter().all(|s| self.cast.contains(s)) => b, _ => self.new_book(r, now) };
        if now > book.day {
            book.day = now;
            self.strays(r);
            if !self.firm { self.book = Some(book); return }
            let (fields, here) = (self.fields(r), self.section as usize);
            book.lands[here].n = self.tally(&book.cast, false);
            for (sp, side) in self.pass(r, &mut book, &fields, Some(here)) { self.walk_in(r, sp, side) }
        }
        self.book = Some(book);
    }
    /// What lives in orbit drifts between the bodies of a star: some go, and some come from the others.
    fn strays(&mut self, r: &Rules) {
        for sp in self.cast.clone().into_iter().filter(|&s| r.home[s as usize] == 0) {
            let away: Vec<u32> = self.all.iter().filter(|c| c.sp == sp && self.apart(c) && self.grown(c) && c.carry.is_none()).map(|c| c.id).collect();
            for id in away { if self.rng.chance(r.living.wander) { self.leave(id); } }
            for _ in 0..chance(crate::life::many(r, sp) as f32 * r.living.wander, &mut self.rng) as usize {
                if self.count[sp as usize] >= r.living.lives[sp as usize].room { break }
                let male = self.all.iter().filter(|c| c.sp == sp && c.male).count() * 2 < self.count[sp as usize];
                let height = if r.species[sp as usize].base.moves() { 1.0 + self.rng.f() * 40.0 } else { 0.0 };
                self.settle_one(r, sp, [self.star as f32, self.body as f32, height], male, false);
            }
        }
    }
    /// Some grown animals leave over an edge. Never hers, her friends, those with a program, or any that she can see.
    fn set_off(&mut self, r: &Rules, sp: u8, side: usize, many: usize) -> usize {
        if r.living.lives[sp as usize].plant { return 0 } // only their seeds travel
        let edge = [[0.0, 0.5], [1.0, 0.5], [0.5, 0.0], [0.5, 1.0]][side].map(|x| x * N as f32);
        let mut can: Vec<(f32, u32)> = self.all.iter().filter(|c| c.sp == sp && self.apart(c) && self.grown(c) && c.carry.is_none()).map(|c| (match side { 0 | 1 => (c.p[0] - edge[0]).abs(), _ => (c.p[1] - edge[1]).abs() }, c.id)).collect();
        can.sort_by(|a, b| a.0.total_cmp(&b.0));
        let gone: Vec<u32> = can.into_iter().take(many).map(|x| x.1).collect();
        for &id in &gone { self.leave(id); }
        gone.len()
    }
    /// Whether nothing ties this creature to her, and she is not near.
    fn apart(&self, c: &Creature) -> bool {
        c.iron > 0 && !c.hers && !c.friend && c.job.is_none() && c.marks.is_empty() && c.order.is_none() && self.her.at().is_none_or(|h| dist(h, c.at()) > 16.0)
    }
    /// One comes in over the edge that the others left by, so on the opposite side of this land.
    fn walk_in(&mut self, r: &Rules, sp: u8, side: usize) {
        if self.count[sp as usize] >= r.living.lives[sp as usize].room { return }
        let n = N as f32 - 4.0;
        let cells: Vec<usize> = if r.living.lives[sp as usize].plant { self.beds(r, sp) } else { (0..self.grid.len()).filter(|&c| self.is_home(r, sp, c)).collect() };
        let cells: Vec<usize> = cells.into_iter().filter(|&c| { let p = center(c); match side { 0 => p[0] > n, 1 => p[0] < 4.0, 2 => p[1] > n, _ => p[1] < 4.0 } }).collect();
        if cells.is_empty() { return }
        let p = center(cells[self.rng.below(cells.len())]);
        if self.her.at().is_some_and(|h| !h.space && line(h.p, p) < 12.0) { return }
        let fewer = self.all.iter().filter(|c| c.sp == sp && c.male).count() * 2 < self.count[sp as usize];
        self.settle_one(r, sp, p, fewer, false);
    }
    /// She comes back after `away` seconds: what lives here has gone on without her.
    pub fn catch_up(&mut self, r: &Rules, away: f64) {
        if away < 1.0 { return }
        self.ticks += (away * TICKS as f64) as u64;
        // Those that are still here go on from where they were; the counts say how many have come and gone.
        for c in &mut self.all { c.shift(away) }
        for s in &mut self.seeds { s.due += away }
        self.quiet();
        self.past.clear();
        self.dead.clear();
        self.sky.up.clear();
        crate::planet::turn(self, r);
        if !self.firm { return self.drift(r, away) }
        let now = (self.planet_time() / self.day()).floor() as i64;
        let mut book = match self.book.take() { Some(b) if b.cast.iter().all(|s| self.cast.contains(s)) => b, _ => self.new_book(r, now - (away / self.day()).floor() as i64) };
        let (fields, here) = (self.fields(r), self.section as usize);
        let before = self.tally(&book.cast, false);
        book.lands[here].n = before.clone();
        let days = (now - book.day).clamp(0, MOST);
        book.day = now - days;
        for _ in 0..days { book.day += 1; self.pass(r, &mut book, &fields, None); }
        if days > 0 { for i in 0..book.cast.len() { self.adjust(r, book.cast[i], before[i], book.lands[here].n[i]) } }
        self.book = Some(book);
        self.drift(r, away);
    }
    /// The first time she comes to a land of a planet she knows: it is as far on as the others.
    pub fn move_in(&mut self, r: &Rules) {
        if self.ticks > 0 || !self.firm { return }
        let Some(book) = self.book.take().filter(|b| b.cast.iter().all(|s| self.cast.contains(s))) else { return };
        let (before, here) = (self.tally(&book.cast, false), self.section as usize);
        for i in 0..book.cast.len() { self.adjust(r, book.cast[i], before[i], book.lands[here].n[i]) }
        self.book = Some(book);
    }
    /// A map from before plants needed light: they stand in the wrong places, and those of the dark are missing.
    pub fn since_life(&mut self, r: &Rules) {
        for s in self.cast.clone() { if !r.living.lives[s as usize].plant && self.count[s as usize] == 0 { self.bring(r, s, crate::life::many(r, s)) } }
        for s in self.cast.clone().into_iter().filter(|&s| r.living.lives[s as usize].plant && r.home[s as usize] != 0) {
            if self.count[s as usize] >= 4 { continue }
            let beds = self.beds(r, s);
            self.plant(r, s, &beds, crate::life::many(r, s));
        }
    }
    /// The same for what lives in orbit, which is one place by itself.
    fn drift(&mut self, r: &Rules, away: f64) {
        let days = ((away / self.day()).round() as i64).min(MOST);
        if days == 0 { return }
        let cast: Vec<u8> = self.cast.iter().copied().filter(|&s| r.home[s as usize] == 0).collect();
        let before = self.tally(&cast, true);
        let (cells, day_seconds) = (vec![0.0; r.energy.foods.len()], self.day() as f32);
        let mut land = Land { n: before.clone(), food: cells.clone(), remains: 0.0 };
        for _ in 0..days { day(r, &cast, &mut land, &Ground { day: day_seconds, lit: 1.0, space: true, cells: &cells, warmer: 0.0, star: self.star, body: self.body }, &mut self.rng) }
        for i in 0..cast.len() { self.adjust(r, cast[i], before[i], land.n[i]) }
    }
    /// Make the map hold as many of a species as the counts say.
    fn adjust(&mut self, r: &Rules, sp: u8, was: [u16; 2], now: [u16; 2]) {
        let (was, total) = ((was[0] + was[1]) as usize, (now[0] + now[1]) as usize);
        let mut can: Vec<u32> = self.all.iter().filter(|c| c.sp == sp && c.iron > 0 && !c.hers && !c.friend && c.job.is_none() && c.marks.is_empty()).map(|c| c.id).collect();
        for _ in total..was {
            if can.is_empty() { break }
            let id = can.swap_remove(self.rng.below(can.len()));
            self.leave(id);
        }
        if total <= was { return }
        let cells = if r.home[sp as usize] == 0 { vec![] } else if r.living.lives[sp as usize].plant { self.beds(r, sp) } else { vec![] };
        for k in was..total {
            // Animals join their own kind; plants come up where they can live.
            let kin: Vec<P> = self.all.iter().filter(|c| c.sp == sp).map(|c| c.p).collect();
            let at = if !cells.is_empty() { center(cells[self.rng.below(cells.len())]) } else if !kin.is_empty() { kin[self.rng.below(kin.len())] } else {
                let home: Vec<usize> = (0..self.grid.len()).filter(|&c| self.is_home(r, sp, c)).collect();
                if r.home[sp as usize] == 0 { [self.star as f32, self.body as f32, 8.0] } else if home.is_empty() { return } else { center(home[self.rng.below(home.len())]) }
            };
            self.settle_one(r, sp, at, k % 2 == 1, k - was < now[1] as usize);
        }
    }
}
