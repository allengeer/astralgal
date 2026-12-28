//! Weight. What does not fly, swim or hold on falls to the ground. Every planet and moon pulls with a strength of its
//! own, and the weaker it pulls the higher a jump goes. The numbers are in data/guesses.json, under "gravity".
use crate::genetics::Species;
use crate::world::*;
use serde_json::Value;

const UP: usize = N * N; // from a cell to the one below it
const SIDES: [(i32, i32); 4] = [(1, 0), (-1, 0), (0, 1), (0, -1)];

/// How hard a body pulls, for everything on it.
#[derive(Clone, Copy, Default)]
pub struct Pull {
    pub g: f32,     // 1 on the planet she knows
    pub leap: f32,  // how high a jump goes, in cells
    pub far: f32,   // and how far, with a run
    pub by: f32,    // cells a second, every second
    pub most: f32,  // no fall is faster
    pub ocean: bool, // the deep of this moon is water
}
impl Pull {
    pub fn new(r: &Rules, star: u8, body: u8) -> Pull {
        let v = &r.g["gravity"];
        let n = |k: &str, d: f64| v[k].as_f64().unwrap_or(d) as f32;
        let g = r.systems.size(star, body) * if r.systems.airless(star, body) { n("moon_factor", 0.75) } else { 1.0 };
        let most = n("jump_most_cells", 8.0);
        Pull { g, leap: (n("jump_cells", 2.0) / g).min(most), far: (n("jump_across_cells", 2.5) / g).min(most), by: n("fall_cells_per_second_squared", 16.0) * g, most: n("fall_fastest", 8.0), ocean: r.systems.style(star, body).is_some_and(|s| s.ocean()) }
    }
    /// The speed upward that takes one this many cells up.
    pub fn push(&self, cells: f32) -> f32 { (2.0 * self.by * cells).sqrt() }
}
/// Which species stay up by themselves on the map.
pub fn fliers(all: &Value, species: &[Species], verbs: &[String]) -> Vec<bool> {
    let named = |k: &str, n: &str| all[k].as_array().is_some_and(|a| a.iter().any(|x| x == n));
    species.iter().map(|s| {
        let can = |n: &str| verbs.iter().position(|v| v == n).is_some_and(|v| s.base.has_verb(v as u8));
        named("floats", &s.name) || (!named("walks", &s.name) && (crate::life::REALMS[s.realm as usize] == "air" || can("Fly") || can("Hover") || can("Rise")))
    }).collect()
}

/// How one gets about under its own weight.
#[derive(Clone, Copy)]
pub struct Legs {
    pub flies: bool,
    pub trees: bool,
    pub climbs: bool,
    pub sinks: bool, // walks on the floor of the water, for want of swimming
}

impl World {
    /// The way she moves, as herself or in the body she is in.
    pub fn legs(&self, r: &Rules, who: Option<usize>) -> Legs {
        let lifted = self.her.has("any zone", self.time()); // a Wing carries her for a while
        let Some(i) = who else { return Legs { flies: lifted, trees: true, climbs: true, sinks: !lifted && !self.her.bred.swims && self.her.worn.is_none() } };
        let sp = self.all[i].sp as usize;
        let climb = r.verbs.iter().position(|v| v == "Climb").is_some_and(|v| self.all[i].g.has_verb(v as u8));
        Legs { flies: r.flies[sp] || (lifted && self.all[i].hers), trees: r.home[sp] == 3, climbs: climb || r.home[sp] == 3, sinks: false }
    }
    pub fn watery(&self, c: usize) -> bool {
        match self.grid[c] {
            6 => true,
            7 => !self.airless || self.pull.ocean,
            5 => (1..D).map(|k| c + k * UP).take_while(|&b| b < self.grid.len()).find(|&b| self.grid[b] != 5).is_some_and(|b| matches!(self.grid[b], 6 | 7)),
            _ => false,
        }
    }
    fn solid(&self, c: usize) -> bool { c >= self.grid.len() || self.grid[c] >= ROCK }
    /// Whether one can stay in this cell: on the ground, in water or in the branches.
    pub fn rests(&self, c: usize, trees: bool) -> bool { self.solid(c + UP) || self.watery(c) || (trees && self.grid[c] == 3) || self.grid[c] >= ROCK }
    /// Where something let go in this cell comes to rest.
    pub fn land(&self, mut c: usize, trees: bool) -> usize { while !self.rests(c, trees) { c += UP } c }
    /// The same for her: without swimming she goes on down through the water, to its floor.
    pub fn bottom(&self, c: usize, legs: Legs) -> usize {
        let mut c = self.land(c, legs.trees);
        while legs.sinks && self.watery(c) && !self.solid(c + UP) { c += UP }
        c
    }
    /// Water over her head: too deep to stand in.
    pub fn deep(&self, c: usize) -> bool { self.watery(c) && (!self.solid(c + UP) || (c >= UP && self.watery(c - UP))) }
    fn side(&self, c: usize, (a, b): (i32, i32)) -> Option<usize> {
        let (x, y) = ((c % N) as i32 + a, (c / N % N) as i32 + b);
        (x >= 0 && y >= 0 && x < N as i32 && y < N as i32).then(|| c / UP * UP + y as usize * N + x as usize)
    }
    fn face(&self, c: usize) -> bool { c < self.grid.len() && SIDES.iter().any(|&s| self.side(c, s).is_some_and(|n| self.solid(n))) }
    /// Is there a rock face beside this cell, or just below its foot, or a trunk with branches over it?
    pub fn holdable(&self, c: usize) -> bool { self.face(c) || (c + UP < self.grid.len() && self.face(c + UP)) || self.trunk(c) }
    fn trunk(&self, c: usize) -> bool { self.grid[c] != 3 && [1, 2].iter().any(|k| c >= k * UP && self.grid[c - k * UP] == 3) }
    /// How many clear cells there are over this one, up to the height of a jump.
    pub fn over(&self, c: usize) -> usize { (1..=self.pull.leap.round() as usize).take_while(|k| c >= (TOP + k) * UP && !self.solid(c - k * UP)).count() }
    /// Distance for one that hops to reach what is over it.
    pub fn hop_to(&self, from: At, to: At) -> f32 {
        if from.space || to.space || !inside(from.p) { return dist(from, to) }
        let up = (from.p[2] - to.p[2]).max(0.0);
        if up == 0.0 { return dist(from, to) }
        let up = up.min((self.over(cell(from.p)) as f32).min(self.pull.leap));
        dist(At { space: false, p: [from.p[0], from.p[1], from.p[2] - up] }, to)
    }
    /// Whether she can get hold of what floats in this cell, by a jump from where she can stand.
    pub fn jumpable(&self, c: usize) -> bool { !self.solid(c) && { let k = self.land(c, true); (k - c) / UP <= self.pull.leap as usize + 1 } }
    /// A ledge beside: how many cells up one must hop from `from` to get into the column of `to`.
    pub fn ledge(&self, from: usize, to: usize) -> Option<usize> {
        if !self.solid(to) { return None }
        (1..=self.over(from)).find(|k| !self.solid(to - k * UP))
    }
    /// Under its own weight for a moment: the new place, and how fast it falls. It stops at the ground.
    pub fn sink(&self, p: P, fall: f32, dt: f32, legs: Legs, holds: bool) -> (P, f32) {
        let (c, mid) = (cell(p), p[2].floor() + 0.5);
        let rests = self.rests(c, legs.trees);
        if fall == 0.0 && (holds || legs.flies || self.watery(c) || self.grid[c] >= ROCK || (rests && (p[2] - mid).abs() < 0.01) || (legs.trees && self.grid[c] == 3)) { return (p, 0.0) }
        if fall >= 0.0 && (legs.flies || self.watery(c)) { return (p, 0.0) }
        if fall >= 0.0 && rests && p[2] >= mid { return ([p[0], p[1], mid], 0.0) }
        let fall = (fall + self.pull.by * dt).min(self.pull.most);
        let z = p[2] + fall * dt;
        if fall < 0.0 {
            // Its head meets the rock, or the top of the map.
            return if z < TOP as f32 + 0.05 || self.solid(cell([p[0], p[1], z])) { (p, 0.001) } else { ([p[0], p[1], z], fall) };
        }
        if rests && z >= mid { return ([p[0], p[1], mid], 0.0) }
        ([p[0], p[1], z], fall.max(0.001))
    }
    /// The cells one can go on to from here. `ok` says where it may be; for one with weight that is asked of the
    /// place where it would come down.
    pub fn onward(&self, c: usize, legs: Legs, ok: &dyn Fn(usize) -> bool, out: &mut Vec<usize>) {
        out.clear();
        let at = |a: i32, b: i32| self.side(c, (a, b));
        if legs.sinks && self.deep(c) {
            // On the floor of the water she walks, and she climbs its rock faces as she does on land. Else she goes down.
            let (floor, face) = (self.solid(c + UP), self.face(c));
            if floor || face || self.face(c + UP) { out.extend(SIDES.iter().filter_map(|&(a, b)| at(a, b)).filter(|&n| ok(n))) }
            if face && !self.solid(c - UP) { out.push(c - UP) }
            if !floor { out.push(c + UP) }
            return;
        }
        let afloat = legs.flies || self.watery(c) || self.grid[c] >= ROCK;
        let may = |n: usize| if legs.flies || self.grid[n] >= ROCK { ok(n) } else { ok(self.land(n, legs.trees)) };
        // One that cannot climb gets no higher along a rock face than it can jump, and falls into what is deeper.
        let reach = |c: usize| legs.climbs || (self.land(c, legs.trees) - c) / UP <= self.pull.leap.round() as usize;
        let walks = afloat || self.rests(c, legs.trees) || ((self.face(c) || (!self.solid(c + UP) && self.face(c + UP))) && reach(c));
        if walks { out.extend(SIDES.iter().filter_map(|&(a, b)| at(a, b)).filter(|&n| may(n))) }
        // Down is always open; up only for one that flies, swims, or has something to climb.
        if c >= (TOP + 1) * UP {
            let n = c - UP;
            let up = legs.flies || (afloat && (self.watery(n) || self.grid[n] >= ROCK)) || (legs.climbs && (self.face(c) || self.trunk(c)))
                || (SIDES.iter().any(|&s| self.side(c, s).is_some_and(|x| self.ledge(c, x).is_some())) && reach(n));
            if up && (if legs.flies || self.grid[n] >= ROCK { ok(n) } else { true }) { out.push(n) }
        }
        if c + UP < self.grid.len() && (if afloat { may(c + UP) } else { !self.solid(c + UP) || ok(c + UP) }) { out.push(c + UP) }
        if walks { for (a, b) in [(1, 1), (1, -1), (-1, 1), (-1, -1)] { if let Some(n) = at(a, b).filter(|&n| may(n)) { if at(a, 0).is_some_and(|x| may(x)) && at(0, b).is_some_and(|x| may(x)) { out.push(n) } } } }
    }
    /// Things that were let go in the air come down. What turns up by itself in the air floats, but where she can jump to it.
    pub fn settle(&mut self) {
        if !self.firm { return }
        let mut can: [Option<Vec<usize>>; 2] = [None, None];
        for k in 0..self.things.len() {
            let (t, at) = (&self.things[k].0, self.things[k].1);
            if at.space || !inside(at.p) { continue }
            let (c, z) = (cell(at.p), self.zone(at));
            let to = if t.wild && matches!(z, 1 | 2) && !self.airless {
                if self.jumpable(c) { continue }
                let list = can[z as usize - 1].get_or_insert_with(|| (TOP * UP..self.grid.len()).filter(|&n| self.grid[n] == z && self.jumpable(n)).collect());
                list.iter().copied().min_by(|&a, &b| line(center(a), at.p).total_cmp(&line(center(b), at.p))).unwrap_or(self.land(c, true))
            } else { if self.rests(c, true) { continue } self.land(c, true) };
            self.things[k].1.p = center(to);
        }
        for k in 0..self.piles.len() {
            let at = self.piles[k].at;
            if !at.space && inside(at.p) && !self.rests(cell(at.p), true) { self.piles[k].at.p = center(self.land(cell(at.p), true)) }
        }
    }
}
