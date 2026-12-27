//! What a Liminal space looks like from inside. Each number of her address picks
//! one word, eight numbers make a room, and the rooms are joined into one
//! building she can walk about in. Steering changes the words, so the building
//! changes round her. A gate pulls her numbers toward its own address.
use crate::daughter::{Doing, Realm};
use crate::genetics::Rng;
use crate::world::*;
use serde_json::{json, Value};
use std::sync::OnceLock;

/// Cells from one room to the next, walls included.
pub const ROOM: usize = 20;
const LISTS: usize = 8;
pub const OPEN: u8 = 0;
pub const WALL: u8 = 1;
pub const BLOCK: u8 = 2; // waist high: a counter, a row of machines
pub const PIT: u8 = 3; // a step lower
pub const WATER: u8 = 4;
pub const GATE: u8 = 5;
pub const GLASS: u8 = 6; // a wall that shows a shop, or the sky
const BODY: f32 = 0.24;
/// Her p[2] while she stands in a hall. On a map or in Space it is never below 0.
const INSIDE: f32 = -1.0;
const PULLS: f32 = 1.6;

struct Words {
    names: Vec<String>,
    says: Vec<String>,
    themes: Vec<String>,
    lists: Vec<Vec<Value>>,
}
fn words() -> &'static Words {
    static W: OnceLock<Words> = OnceLock::new();
    W.get_or_init(|| {
        let v: Value = serde_json::from_str(include_str!("../../data/liminal.json")).expect("the words of the Liminal spaces");
        let text = |v: &Value| v.as_str().unwrap_or("").to_string();
        let lists = v["lists"].as_array().expect("lists");
        Words {
            names: lists.iter().map(|l| text(&l["name"])).collect(),
            says: lists.iter().map(|l| text(&l["says"])).collect(),
            themes: v["themes"].as_array().expect("themes").iter().map(text).collect(),
            lists: lists.iter().map(|l| l["words"].as_array().expect("words").clone()).collect(),
        }
    })
}
fn word(list: usize, k: u8) -> &'static str {
    words().lists[list][k as usize][0].as_str().unwrap_or("")
}

pub struct Gate {
    pub cell: usize,
    pub front: usize,
    pub room: u8,
}
pub struct Hall {
    space: u8,
    pub picks: Vec<[u8; LISTS]>, // the word each list gives to each room
    pub size: (usize, usize),
    pub grid: Vec<u8>,
    pub gates: Vec<Gate>,
    pub spots: Vec<(f32, f32, u8, u8)>, // x, y, room, and 0 for its thing, 1 for a trace, 2 for a sign
    pub turn: u32, // goes up with every change, so that a picture knows when it is old
}

fn mix(all: &[usize]) -> u64 {
    all.iter().fold(0x5EA, |h, &x| Rng::new(h ^ (x as u64).wrapping_mul(0x9E37_79B9)).next())
}
/// Which words an address picks. A short address leaves some to the space itself, always the same ones.
pub fn picks(space: u8, v: &[f32]) -> Vec<[u8; LISTS]> {
    (0..v.len().div_ceil(LISTS).max(1)).map(|room| std::array::from_fn(|l| match v.get(room * LISTS + l) {
        Some(x) => x.round().clamp(0.0, 63.0) as u8,
        None => (mix(&[space as usize, room, l]) % 64) as u8,
    })).collect()
}
/// How the rooms stand: how many across and down, and the place of each. Rooms with neighbouring numbers touch.
fn plan(rooms: usize) -> (usize, usize) {
    let wide = (1..).find(|w| w * w >= rooms).unwrap();
    (wide, rooms.div_ceil(wide))
}
fn corner(room: usize, wide: usize) -> (usize, usize) {
    let (row, k) = (room / wide, room % wide);
    ((if row % 2 == 0 { k } else { wide - 1 - k }) * ROOM, row * ROOM)
}

impl Hall {
    fn build(space: u8, picks: Vec<[u8; LISTS]>, turn: u32) -> Hall {
        let rooms = picks.len();
        let (wide, tall) = plan(rooms);
        let (w, h) = (wide * ROOM + 1, tall * ROOM + 1);
        let mut a = Hall { space, picks, size: (w, h), grid: vec![WALL; w * h], gates: vec![], spots: vec![], turn };
        for room in 0..rooms {
            let kind = words().lists[0][a.picks[room][0] as usize][1].as_str().unwrap_or("hall").to_string();
            let mut rng = Rng::new(mix(&[space as usize, room, a.picks[room][0] as usize]));
            a.furnish(corner(room, wide), &kind, &mut rng);
        }
        // Ways between rooms that touch: always to the next one, often to others.
        for i in 0..rooms {
            for j in i + 1..rooms {
                let ((ax, ay), (bx, by)) = (corner(i, wide), corner(j, wide));
                if ax.abs_diff(bx) + ay.abs_diff(by) != ROOM { continue }
                let mut rng = Rng::new(mix(&[space as usize, i, j, 7]));
                if j != i + 1 && rng.chance(0.4) { continue }
                let at = 6 + rng.below(8);
                for d in 0..3 {
                    let c = if ay == by { (ay + at + d) * w + ax.max(bx) } else { ay.max(by) * w + ax + at + d };
                    let along = if ay == by { 1 } else { w };
                    for c in [c - along, c, c + along] { a.grid[c] = OPEN }
                }
            }
        }
        // The gates stand in the walls, shared out over the rooms. Their places never depend on the words.
        let doors = 8;
        for k in 0..doors {
            let room = k * rooms / doors;
            let nth = (0..k).filter(|q| q * rooms / doors == room).count();
            let (x, y) = corner(room, wide);
            let mut rng = Rng::new(mix(&[space as usize, 99, k]));
            let at = 3 + rng.below(3) + if nth >= 4 { 9 } else { 0 };
            let from = mix(&[space as usize, 98, room]) as usize;
            // A gate goes into a wall with nothing behind it when this room has one.
            let blind = |s: usize| match s { 0 => y == 0, 1 => x + ROOM + 1 == w, 2 => y + ROOM + 1 == h, _ => x == 0 };
            let mut order: Vec<usize> = (0..4).map(|s| (s + from) % 4).collect();
            if rooms > 1 { order.sort_by_key(|&s| !blind(s)) }
            // A wall between two rooms may have a gate already: then this one stands further along.
            let (cell, into) = (0..).map(|more| {
                let at = 2 + (at - 2 + more * 4) % (ROOM - 3);
                match order[nth % 4] {
                    0 => (y * w + x + at, w as isize),
                    1 => ((y + at) * w + x + ROOM, -1),
                    2 => ((y + ROOM) * w + x + at, -(w as isize)),
                    _ => ((y + at) * w + x, 1),
                }
            }).find(|(c, _)| a.gates.iter().all(|g| (g.cell % w).abs_diff(c % w) + (g.cell / w).abs_diff(c / w) > 3)).unwrap();
            let step = |n: isize| (cell as isize + into * n) as usize;
            for n in 1..=3 {
                let side = if into.abs() == 1 { w as isize } else { 1 };
                for s in [-1, 0, 1] { let c = (step(n) as isize + s * side) as usize; if ![0, ROOM].contains(&(c % w - x)) && ![0, ROOM].contains(&(c / w - y)) { a.grid[c] = OPEN } }
            }
            a.grid[cell] = GATE;
            a.gates.push(Gate { cell, front: step(1), room: room as u8 });
        }
        a.join_up(wide);
        for room in 0..rooms { a.dress(room, corner(room, wide)) }
        a
    }
    /// The inside of one room, by the kind of place its first word names.
    fn furnish(&mut self, (x0, y0): (usize, usize), kind: &str, rng: &mut Rng) {
        let w = self.size.0;
        let last = ROOM - 1; // the inside runs from 1 to here
        let g = &mut self.grid;
        let mut set = |x: usize, y: usize, k: u8| if (1..=last).contains(&x) && (1..=last).contains(&y) { g[(y0 + y) * w + x0 + x] = k };
        let mut all = |k: &dyn Fn(usize, usize) -> u8| for y in 1..=last { for x in 1..=last { set(x, y, k(x, y)) } };
        let within = |v: usize, a: usize, b: usize| v >= a && v <= b;
        match kind {
            "shops" => {
                let gap: Vec<usize> = (0..8).map(|_| rng.below(3)).collect();
                all(&|x, y| {
                    if within(y, 8, 12) { return OPEN }
                    let front = y == 7 || y == 13;
                    let unit = (x - 1) / 5;
                    if (x - 1) % 5 == 4 && x < last { return WALL }
                    if front { return if (x - 1) % 5 == gap[(unit + if y == 7 { 0 } else { 4 }) % 8] + 1 { OPEN } else { GLASS } }
                    if (y == 4 || y == 16) && (x - 1) % 5 != 0 && (x - 1) % 5 != 3 { return BLOCK }
                    OPEN
                });
            }
            "maze" => {
                let mut wall = [[false; ROOM + 1]; ROOM + 1];
                for y in (3..last).step_by(3) { for x in (3..last).step_by(3) {
                    wall[y][x] = true;
                    if rng.chance(0.75) { let (dx, dy) = [(1, 0), (0, 1), (2, 0), (0, 2)][rng.below(4)]; for n in 1..=2 { let (a, b) = (x + if dx > 0 { n } else { 0 }, y + if dy > 0 { n } else { 0 }); if a <= last && b <= last { wall[b][a] = true } } }
                } }
                all(&|x, y| wall[y][x] as u8 * WALL);
            }
            "rooms" => {
                let door: Vec<usize> = (0..18).map(|_| 1 + rng.below(4)).collect();
                all(&|x, y| {
                    let (a, b) = (x % 7, y % 7);
                    if a == 0 && b == 0 { return WALL }
                    if a == 0 { return if [door[x / 7 * 3 + y / 7], door[x / 7 * 3 + y / 7] + 1].contains(&b) { OPEN } else { WALL } }
                    if b == 0 { return if [door[8 + y / 7 * 3 + x / 7], door[8 + y / 7 * 3 + x / 7] + 1].contains(&a) { OPEN } else { WALL } }
                    OPEN
                });
            }
            "rows" => all(&|x, y| if x % 3 == 2 && within(y, 3, 17) && ![9, 10, 11].contains(&y) && x > 2 && x < 18 { BLOCK } else { OPEN }),
            "pool" => all(&|x, y| if within(x, 5, 15) && within(y, 5, 15) { if [7, 13].contains(&x) && [7, 13].contains(&y) { WALL } else { WATER } } else if [3, 17].contains(&x) && y % 4 == 2 { WALL } else { OPEN }),
            "ring" => all(&|x, y| {
                let d = (x as i32 - 10).abs().max((y as i32 - 10).abs());
                if d <= 3 { PIT } else if d == 4 && (x + y) % 4 != 0 { GLASS } else if d == 7 && (x == 10 || y == 10 || (x + y) % 5 > 2) { OPEN } else if d == 7 { BLOCK } else { OPEN }
            }),
            "corridor" => {
                let gap: Vec<usize> = (0..5).map(|k| if k % 2 == 0 { 17 } else { 2 }).collect();
                all(&|x, y| if y % 4 == 0 && y < last { if within(x, gap[y / 4 - 1], gap[y / 4 - 1] + 1) { OPEN } else { WALL } } else { OPEN });
            }
            "atrium" => all(&|x, y| {
                if within(x, 6, 14) && within(y, 6, 14) { return if within(x, 9, 11) && within(y, 6, 12) && x != 10 { BLOCK } else { PIT } }
                if [4, 16].contains(&x) && [4, 16].contains(&y) { WALL } else { OPEN }
            }),
            "columns" => all(&|x, y| if x % 4 == 2 && y % 4 == 2 { WALL } else { OPEN }),
            _ => all(&|x, y| if [5, 15].contains(&x) && y % 5 == 0 { WALL } else { OPEN }),
        }
    }
    pub fn free(&self, c: usize) -> bool {
        matches!(self.grid.get(c), Some(&(OPEN | PIT | WATER)))
    }
    fn beside(&self, c: usize) -> [usize; 4] {
        [c + 1, c.wrapping_sub(1), c + self.size.0, c.wrapping_sub(self.size.0)]
    }
    /// Steps from a cell to every other; `usize::MAX` where she cannot get.
    fn steps(&self, from: usize) -> Vec<usize> {
        let mut far = vec![usize::MAX; self.grid.len()];
        if !self.free(from) { return far }
        far[from] = 0;
        let mut line = std::collections::VecDeque::from([from]);
        while let Some(c) = line.pop_front() {
            for n in self.beside(c) { if self.free(n) && far[n] == usize::MAX { far[n] = far[c] + 1; line.push_back(n) } }
        }
        far
    }
    /// Every open cell can be walked to: small closets are filled in, and large ones get a way out.
    fn join_up(&mut self, wide: usize) {
        let w = self.size.0;
        let home = self.gates[0].front;
        for room in 0..self.picks.len() {
            let (x, y) = corner(room, wide);
            let mut ends: Vec<usize> = self.gates.iter().filter(|g| g.room as usize == room).map(|g| g.front).collect();
            let (mx, my) = (x + ROOM / 2, y + ROOM / 2);
            ends.push(my * w + mx);
            for cy in 1..ROOM { for cx in 1..ROOM { if (cx == 1 || cy == 1 || cx == ROOM - 1 || cy == ROOM - 1) && self.free((y + cy) * w + x + cx) && [(x + cx) % ROOM, (y + cy) % ROOM].contains(&1) { ends.push((y + cy) * w + x + cx) } } }
            if !self.free(my * w + mx) { self.grid[my * w + mx] = OPEN }
            let mut far = self.steps(my * w + mx);
            for c in ends {
                if far[c] < usize::MAX { continue }
                // Straight to the middle of the room, one way and then the other.
                let (mut cx, mut cy) = (c % w, c / w);
                loop {
                    let c = cy * w + cx;
                    if far[c] < usize::MAX { break }
                    self.grid[c] = OPEN;
                    if cx != mx { cx = if cx < mx { cx + 1 } else { cx - 1 } } else if cy != my { cy = if cy < my { cy + 1 } else { cy - 1 } } else { break }
                }
                far = self.steps(my * w + mx);
            }
        }
        let far = self.steps(home);
        for c in 0..self.grid.len() { if self.free(c) && far[c] == usize::MAX { self.grid[c] = WALL } }
    }
    /// Where the thing, the trace and the signs of a room stand.
    fn dress(&mut self, room: usize, (x, y): (usize, usize)) {
        let w = self.size.0;
        let mut rng = Rng::new(mix(&[self.space as usize, room, self.picks[room][0] as usize, 5]));
        let mut put: Vec<(usize, usize)> = vec![];
        for (what, n) in [(0u8, 4), (1, 1), (2, 2)] {
            for _ in 0..n {
                for _ in 0..60 {
                    let (cx, cy) = (x + 1 + rng.below(ROOM - 1), y + 1 + rng.below(ROOM - 1));
                    let c = cy * w + cx;
                    if self.grid[c] != OPEN || put.iter().any(|p| p.0.abs_diff(cx) + p.1.abs_diff(cy) < 4) || self.gates.iter().any(|g| (g.front % w).abs_diff(cx) + (g.front / w).abs_diff(cy) < 4) { continue }
                    // Things stand by a wall, signs hang where one can see them.
                    let walls = self.beside(c).iter().filter(|&&n| !self.free(n)).count();
                    if what == 0 && walls != 1 || what == 2 && walls != 0 { continue }
                    put.push((cx, cy));
                    self.spots.push((cx as f32 + 0.5, cy as f32 + 0.5, room as u8, what));
                    break;
                }
            }
        }
    }
    fn at(&self, p: P) -> usize {
        (p[1].max(0.0) as usize).min(self.size.1 - 1) * self.size.0 + (p[0].max(0.0) as usize).min(self.size.0 - 1)
    }
    fn middle(&self, c: usize) -> P {
        [(c % self.size.0) as f32 + 0.5, (c / self.size.0) as f32 + 0.5, INSIDE]
    }
    fn room(&self, p: P) -> usize {
        let wide = (self.size.0 - 1) / ROOM;
        let (x, y) = ((p[0] as usize / ROOM).min(wide - 1), (p[1] as usize / ROOM).min((self.size.1 - 1) / ROOM - 1));
        (0..self.picks.len()).find(|&k| corner(k, wide) == (x * ROOM, y * ROOM)).unwrap_or(0)
    }
    /// The gate she stands in front of.
    fn gate(&self, p: P) -> Option<usize> {
        let far = |g: &Gate| line2(self.middle(g.cell), p);
        (0..self.gates.len()).filter(|&k| far(&self.gates[k]) <= PULLS).min_by(|&a, &b| far(&self.gates[a]).total_cmp(&far(&self.gates[b])))
    }
    fn nearest(&self, p: P) -> P {
        (0..self.grid.len()).filter(|&c| self.free(c)).map(|c| self.middle(c)).min_by(|a, b| line2(*a, p).total_cmp(&line2(*b, p))).unwrap_or(p)
    }
}
fn line2(a: P, b: P) -> f32 {
    (a[0] - b[0]).hypot(a[1] - b[1])
}

/// Keep the building as her address says, and her feet on its floor.
pub fn keep(w: &mut World) {
    let Realm::Liminal(k) = w.her.realm else { w.her.hall = None; return };
    let old = w.her.hall.take();
    let picks = picks(k, &w.her.v);
    let hall = match old {
        Some(h) if h.space == k && h.picks == picks => h,
        Some(mut h) if h.space == k => {
            let turn = h.turn + 1;
            if h.picks.iter().zip(&picks).all(|(a, b)| a[0] == b[0]) { h.picks = picks; h.turn = turn; h } else { Hall::build(k, picks, turn) }
        }
        other => {
            if other.is_some() { w.her.p[2] = 0.0 } // she went on into another space
            Hall::build(k, picks, 0)
        }
    };
    if w.her.p[2] != INSIDE {
        let mid = ROOM as f32 / 2.0 + 0.5;
        w.her.p = hall.nearest([mid, mid + 1.0, INSIDE]);
    } else if !hall.free(hall.at(w.her.p)) { w.her.p = hall.nearest(w.her.p) }
    w.her.hall = Some(hall);
}

fn fits(h: &Hall, x: f32, y: f32) -> bool {
    [(-BODY, -BODY), (BODY, -BODY), (-BODY, BODY), (BODY, BODY)].iter().all(|d| h.free(h.at([x + d.0, y + d.1, 0.0])))
}
fn pace(w: &World, r: &Rules, t: f64) -> f32 {
    w.her.going(t) * r.guess("hall_cells_per_speed") * w.her.fuel.pace(r, &r.energy.her, t) / TICKS as f32
}
/// The keys: the first two are where she walks, and the third turns one of her numbers, named by its place plus one.
pub fn walk(w: &mut World, r: &Rules, t: f64) {
    let push = w.her.drive;
    if push[2] != 0.0 {
        let go = push[2].signum() * w.her.going(t) / TICKS as f32;
        if let Some(x) = w.her.v.get_mut(push[2].abs() as usize - 1) { *x = (*x + go).clamp(0.0, 63.0) }
    }
    let long = push[0].hypot(push[1]);
    let go = pace(w, r, t);
    let Some(h) = &w.her.hall else { return };
    if long > 1e-3 {
        let mut p = w.her.p;
        for k in 0..2 {
            let mut q = p;
            q[k] += push[k] / long.max(1.0) * go;
            // From a spot too tight for her she may always walk out.
            if fits(h, q[0], q[1]) || !fits(h, p[0], p[1]) && h.free(h.at(q)) { p = q }
        }
        w.her.p = p;
    }
    if push[2] == 0.0 { pull(w, r, t); }
}
/// The gate in front of her draws her numbers toward its own, as many at once and as fast as she could steer them.
fn pull(w: &mut World, r: &Rules, t: f64) -> bool {
    let Realm::Liminal(k) = w.her.realm else { return false };
    let Some(g) = w.her.hall.as_ref().and_then(|h| h.gate(w.her.p)) else { return false };
    let to = &r.liminal[k as usize].doors[g].address;
    let (go, mut n) = (w.her.going(t) / TICKS as f32, w.her.tuned(t));
    for (x, to) in w.her.v.iter_mut().zip(to) {
        if n == 0 { break }
        if *x != *to { *x += (to - *x).clamp(-go, go); n -= 1 }
    }
    w.her.doors.insert((k, g as u8));
    apart(&w.her.v, to) <= r.door.2
}
fn seconds(w: &World, r: &Rules, space: u8, g: usize) -> f32 {
    let t = w.time();
    let far: Vec<f32> = r.liminal[space as usize].doors[g].address.iter().zip(&w.her.v).map(|(a, b)| (a - b).abs()).collect();
    (far.iter().sum::<f32>() / w.her.tuned(t) as f32).max(far.iter().copied().fold(0.0, f32::max)) / w.her.going(t).max(0.01)
}

/// {"do":"walk"} to a room by its number or its words, to a gate, or to a point.
pub fn set_out(w: &World, s: &Value) -> Result<Doing, String> {
    let h = w.her.hall.as_ref().ok_or("she can walk about like this only inside a Liminal space")?;
    let (to, gate, what) = if let Some(g) = s["gate"].as_u64() {
        let g = g as usize;
        (h.gates.get(g).ok_or(format!("the gates are 0 to {}", h.gates.len() - 1))?.front, Some(g), format!("gate {g}"))
    } else if s["x"].is_number() && s["y"].is_number() {
        let p = [s["x"].as_f64().unwrap() as f32, s["y"].as_f64().unwrap() as f32, INSIDE];
        (h.at(h.nearest(p)), None, "that spot".to_string())
    } else {
        let name = s["to"].as_str().map(str::to_lowercase);
        let room = match (&name, s["room"].as_u64().or(s["to"].as_u64())) {
            (_, Some(k)) if (k as usize) < h.picks.len() => k as usize,
            (Some(n), _) if !n.is_empty() => (0..h.picks.len()).find(|&k| (0..LISTS).any(|l| word(l, h.picks[k][l]).to_lowercase().contains(n.as_str()))).ok_or(format!("no room here has {n}"))?,
            _ => return Err(format!("it needs a gate, x and y, or a room from 0 to {}", h.picks.len() - 1)),
        };
        let (x, y) = corner(room, (h.size.0 - 1) / ROOM);
        (h.at(h.nearest([(x + ROOM / 2) as f32 + 0.5, (y + ROOM / 2) as f32 + 0.5, INSIDE])), None, format!("the {}", word(0, h.picks[room][0])))
    };
    Ok(Doing::Walk { to, gate, what })
}
/// One tick of that walk. The text is what came of it.
pub fn walking(w: &mut World, r: &Rules, to: usize, gate: Option<usize>, what: &str, t: f64) -> Result<Option<String>, String> {
    let go = pace(w, r, t);
    if go <= 0.0 { return Err("She cannot move now.".into()) }
    let h = w.her.hall.as_ref().ok_or("She left the Liminal space.")?;
    let p = w.her.p;
    let here = h.at(p);
    if here != to {
        // The next step of the shortest way. The building can change under her, so it is worked out again in each cell.
        let next = {
            let far = h.steps(to);
            h.beside(here).into_iter().filter(|&n| h.free(n) && far[n] < usize::MAX).min_by_key(|&n| far[n]).ok_or("There is no way there any more.")?
        };
        let q = h.middle(next);
        // Through the middle of her own cell first when she stands to one side, so that no corner catches her.
        let m = h.middle(here);
        let sideways = q[0] != m[0];
        let off = if sideways { m[1] - p[1] } else { m[0] - p[0] };
        let aim = if off.abs() > 0.2 { if sideways { [p[0], m[1]] } else { [m[0], p[1]] } } else { [q[0], q[1]] };
        let d = [aim[0] - p[0], aim[1] - p[1]];
        let long = d[0].hypot(d[1]).max(1e-6);
        let k = (go / long).min(1.0);
        w.her.p = [p[0] + d[0] * k, p[1] + d[1] * k, INSIDE];
        return Ok(None);
    }
    let Some(g) = gate else { return Ok(Some(format!("She walked to {what}."))) };
    if !pull(w, r, t) { return Ok(None) }
    Ok(Some(format!("She stood at gate {g} until it had drawn her numbers to its own. It is open now.")))
}

/// What her model and the page are told of the place.
pub fn show(w: &World, r: &Rules) -> Value {
    let (Some(h), Realm::Liminal(k)) = (&w.her.hall, w.her.realm) else { return Value::Null };
    let room = h.room(w.her.p);
    json!({"turn": h.turn, "she_is_in_room": room, "x": w.her.p[0], "y": w.her.p[1], "rooms": (0..h.picks.len()).map(|i| {
        let mut o: serde_json::Map<String, Value> = (0..LISTS).map(|l| (words().names[l].clone(), json!(word(l, h.picks[i][l])))).collect();
        o.insert("room".into(), json!(i));
        Value::Object(o)
    }).collect::<Vec<_>>(),
        "at_gate": h.gate(w.her.p).map(|g| json!({"gate": g, "open": apart(&w.her.v, &r.liminal[k as usize].doors[g].address) <= r.door.2, "seconds_left": seconds(w, r, k, g).ceil()}))})
}
/// Everything needed to draw it.
pub fn draw(w: &World) -> Value {
    let (Some(h), Realm::Liminal(k)) = (&w.her.hall, w.her.realm) else { return Value::Null };
    let n = w.her.v.len();
    json!({"space": k, "turn": h.turn, "wide": h.size.0, "tall": h.size.1, "room": ROOM, "grid": h.grid.iter().map(|c| (b'0' + c) as char).collect::<String>(),
        "picks": h.picks, "corners": (0..h.picks.len()).map(|i| corner(i, (h.size.0 - 1) / ROOM)).collect::<Vec<_>>(), "numbers": n,
        "gates": h.gates.iter().map(|g| { let (c, f) = (h.middle(g.cell), h.middle(g.front)); json!({"x": c[0], "y": c[1], "front": [f[0], f[1]], "room": g.room}) }).collect::<Vec<_>>(),
        "spots": h.spots})
}
