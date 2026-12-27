//! Who lives on each planet: one alpha predator, one beta predator, one scavenger and three herbivores,
//! with the few kinds that all the others live on. The same choice as game/planet/cast.js, for the same world.
use crate::genetics::Species;
use crate::system::{Sort, PLANETS};
use crate::world::*;

pub const ROLES: [&str; 5] = ["foundation", "alpha", "beta", "scavenger", "herbivore"];
pub const REALMS: [&str; 7] = ["space", "sea", "land", "air", "surface", "under", "deep"]; // the last three on moons
const HOME: [&str; 6] = ["Wolf", "Bat", "Crow", "Humpback whale", "Caribou", "Honeybee"]; // the same in every world
const EVERY: u64 = 600; // seconds between newcomers
const COME: usize = 4;

struct Dice(u32);
impl Dice {
    fn f(&mut self) -> f64 {
        self.0 = self.0.wrapping_add(0x6d2b79f5);
        let s = self.0;
        let mut t = (s ^ s >> 15).wrapping_mul(1 | s);
        t = t.wrapping_add((t ^ t >> 7).wrapping_mul(61 | t)) ^ t;
        (t ^ t >> 14) as f64 / 4294967296.0
    }
}

/// The six of the planet and the six of its orbit, for every planet of every star, and then the orbits of the moons.
fn all(sp: &[Species], eats: &[Vec<u8>], stars: u8, bodies: u8, world: u32) -> Vec<[[u8; 6]; 2]> {
    let moons = bodies as usize - PLANETS as usize;
    let mut dice = Dice(world ^ 0x51ec1e5);
    let mut used = vec![0u32; sp.len()];
    let home = HOME.map(|n| sp.iter().position(|s| s.name == n).unwrap_or(0) as u8);
    let mut out = vec![];
    for k in 0..stars as usize * PLANETS as usize {
        let both = [false, true].map(|space| {
            let six = if k == 0 && !space { home } else { pick(sp, eats, &used, &mut dice, space) };
            for s in six { used[s as usize] += 1 }
            six
        });
        out.push(both);
    }
    for star in 0..stars as usize {
        used.fill(0);
        for body in 0..PLANETS as usize { for s in out[star * PLANETS as usize + body][1] { used[s as usize] += 1 } }
        for _ in 0..moons {
            let six = pick(sp, eats, &used, &mut dice, true);
            for s in six { used[s as usize] += 1 }
            out.push([[0; 6], six]);
        }
    }
    out
}
fn pick(sp: &[Species], eats: &[Vec<u8>], used: &[u32], dice: &mut Dice, space: bool) -> [u8; 6] {
    // The least used first, and by chance between equals.
    let mut by = |role: u8| {
        let mut l: Vec<(f64, u8)> = (0..sp.len()).filter(|&i| sp[i].role == role && sp[i].realm < 4 && (sp[i].realm == 0) == space).map(|i| (used[i] as f64 + dice.f() * 0.9, i as u8)).collect();
        l.sort_by(|a, b| a.0.total_cmp(&b.0));
        l.into_iter().map(|x| x.1).collect::<Vec<u8>>()
    };
    let (alphas, betas, herbs, scavengers) = (by(1), by(2), by(4), by(3));
    let mut three: Vec<(usize, [u8; 3])> = vec![];
    if space {
        for i in 0..herbs.len() { for j in i + 1..herbs.len() { for k in j + 1..herbs.len() { three.push((i + j + k, [herbs[i], herbs[j], herbs[k]])) } } }
    } else {
        let [s, l, a] = [1u8, 2, 3].map(|x| herbs.iter().copied().filter(|h| sp[*h as usize].realm == x).collect::<Vec<u8>>());
        for (i, x) in s.iter().enumerate() { for (j, y) in l.iter().enumerate() { for (k, z) in a.iter().enumerate() { three.push((i + j + k, [*x, *y, *z])) } } }
    }
    three.sort_by_key(|x| x.0);
    // Both hunters need a herbivore of their own, so that neither starves on the other's.
    let feeds = |a: u8, b: u8, h: &[u8; 3]| {
        let of = |x: u8| h.map(|p| eats[x as usize].contains(&p));
        let (p, q) = (of(a), of(b));
        p.contains(&true) && q.contains(&true) && (0..3).filter(|&i| p[i] || q[i]).count() > 1
    };
    let mut best: Option<(usize, [u8; 6])> = None;
    for (i, &a) in alphas.iter().enumerate() {
        for (j, &b) in betas.iter().enumerate() {
            if !space && sp[a as usize].realm == sp[b as usize].realm { continue }
            for (n, h) in &three {
                let cost = 2 * (i + j) + n;
                if best.is_some_and(|x| cost >= x.0) { break }
                if feeds(a, b, h) { best = Some((cost, [a, b, scavengers[0], h[0], h[1], h[2]])); break }
            }
        }
    }
    best.expect("a cast for every planet").1
}
/// The species that live on a planet and in its orbit: its cast first, the planet's six before the orbit's, then the foundation.
pub fn cast(r: &Rules, (number, star, body): (u32, u8, u8)) -> Vec<u8> {
    let mut known = r.casts.lock().unwrap();
    if !known.contains_key(&number) {
        if known.len() > 16 { known.clear() }
        known.insert(number, all(&r.species, &r.eats, r.stars, r.bodies, number));
    }
    let (planets, moons) = (PLANETS as usize, (r.bodies - PLANETS) as usize);
    let b = r.systems.body(star, body);
    let two = known[&number][if b.sort == Sort::Moon { r.stars as usize * planets + star as usize * moons + body as usize - planets } else { star as usize * planets + body as usize }];
    // On a moon live the six of its landscape; round a gas giant there is only the life in its orbits.
    let six: &[u8] = match b.sort { Sort::Rocky => &two[0], Sort::Gas => &[], Sort::Moon => &r.systems.style(star, body).unwrap().cast };
    six.iter().copied().chain(two[1]).chain((0..r.species.len() as u8).filter(|&s| r.species[s as usize].role == 0 && (b.sort == Sort::Rocky || r.home[s as usize] == 0))).collect()
}
/// How many of a species a new map starts with.
pub fn many(r: &Rules, cast: &[u8], s: u8) -> usize {
    match r.species[s as usize].role {
        0 if cast.iter().any(|&e| r.eats[e as usize].contains(&s)) => r.start_eaten,
        0 => r.start_per,
        k => r.start_role[k as usize],
    }
}
impl World {
    pub fn lives(&self, s: u8) -> bool { self.cast.contains(&s) }
    /// Now and then a few arrive, so that a planet never stays without one of its kinds.
    pub fn newcomers(&mut self, r: &Rules) {
        if self.ticks == 0 || self.ticks % (EVERY * TICKS) != 0 { return }
        for s in self.cast.clone() {
            if self.count[s as usize] >= 2 { continue }
            self.bring(r, s, COME);
        }
    }
    /// A group of one species, somewhere in its own zone.
    pub fn bring(&mut self, r: &Rules, s: u8, many: usize) {
        let home = r.home[s as usize];
        let at = if home == 0 { [self.star as f32, self.body as f32, if r.species[s as usize].base.moves() { 8.0 } else { 0.0 }] } else {
            let cells: Vec<usize> = (0..self.grid.len()).filter(|&c| self.is_home(r, s, c)).collect();
            if cells.is_empty() { return }
            center(cells[self.rng.below(cells.len())])
        };
        self.arrive_some(r, s, at, many);
    }
    /// A small group of one species near a point, half of them male if it needs both.
    pub fn arrive_some(&mut self, r: &Rules, s: u8, at: P, many: usize) {
        for i in 0..many {
            let p = self.near(at, r.home[s as usize], 3.0);
            let male = r.species[s as usize].repro == crate::genetics::Repro::Sexual && i % 2 == 1;
            let id = self.add(r, s, p, r.species[s as usize].base, male, 0, vec![]);
            let wait = r.guess("reproduce_every_seconds") as f64 * self.rng.f() as f64;
            let t = self.time();
            self.get(id).unwrap().ready = t + wait;
        }
    }
}
