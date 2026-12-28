//! Astral Gal: worlds of DNA life, compiled. `Sim` is the whole interface;
//! the functions at the bottom expose it to a browser as WebAssembly.
#![recursion_limit = "256"]
pub mod daughter;
pub mod hall;
pub mod books;
pub mod waves;
pub mod weight;
pub mod breath;
pub mod custom;
pub mod coil;
pub mod gait;
pub mod genes;
pub mod genetics;
pub mod goal;
pub mod high;
pub mod log;
pub mod life;
pub mod living;
pub mod ecology;
pub mod world;
pub mod energy;
pub mod eyes;
pub mod smooth;
pub mod matter;
pub mod origin;
pub mod jam;
pub mod mind;
pub mod psyche;
pub mod jobs;
pub mod keep;
pub mod notice;
pub mod planet;
pub mod save;
pub mod sound;
pub mod orbits;
pub mod route;
pub mod system;
pub mod craft;
pub mod speech;
pub mod things;
use genetics::*;
use std::collections::BTreeMap;
use serde_json::{json, Value};
use daughter::Realm;
use world::*;

pub struct Sim {
    pub rules: Rules,
    pub worlds: Vec<World>,
    pub lands: BTreeMap<(u32, u8, u8, u8), planet::Land>, // the sections she has found, besides each planet's first
    pub last: BTreeMap<(u32, u8, u8), u8>, // the section of each planet she was in last
    pub shelf: BTreeMap<(u32, u8, u8, u8), String>, // maps kept from an earlier visit that nobody has opened yet
    counted: BTreeMap<(u32, u8, u8, u8), f64>, // up to when the lines of those have been counted
    view: Vec<f32>,
    field: Vec<f32>,
    pub eyes: eyes::Eyes,
}

/// Numbers per creature in `view`.
pub const STRIDE: usize = 14;

impl Sim {
    pub fn new(species: &Value, world: &Value, guesses: &Value, entities: &Value) -> Result<Sim, String> {
        Ok(Sim { rules: Rules::load(species, world, guesses, entities)?, worlds: vec![], lands: BTreeMap::new(), last: BTreeMap::new(), shelf: BTreeMap::new(), counted: BTreeMap::new(), view: vec![], field: vec![0.0; N * N], eyes: Default::default() })
    }
    /// Move one place's clock on. Each place keeps its own time.
    pub fn step(&mut self, w: usize, ticks: u32) {
        for _ in 0..ticks {
            self.worlds[w].step(&self.rules);
            if self.worlds[w].her.here && self.worlds[w].ticks % 16 == 0 { log::notice(&mut self.worlds[w], &self.rules) }
            if std::mem::take(&mut self.worlds[w].her.sky) { self.sky(w) }
            if let Some(go) = self.worlds[w].her.travel.take() {
                self.travel(w, go);
                return;
            }
        }
    }
    /// What is in orbit around every body of this star. A body she has never been to is made for the look, and forgotten.
    fn sky(&mut self, w: usize) {
        let (n, star) = (self.worlds[w].number, self.worlds[w].star);
        let (mut all, mut count) = (vec![], [0, 0]);
        for body in 0..self.rules.bodies {
            let made;
            let x = match self.worlds.iter().find(|x| (x.number, x.star, x.body) == (n, star, body)) { Some(x) => x, None => { made = World::new((n, star, body), self.seed((n, star, body)), &self.rules); &made } };
            let mut list: Vec<Value> = x.all.iter().filter(|c| c.space && c.p[2] > 0.0 && c.iron > 0).map(|c| json!({"species": self.rules.species[c.sp as usize].name, "height": c.p[2].round()})).collect();
            count[0] += list.len();
            list.extend(x.things.iter().filter(|t| t.1.space).map(|t| json!({"thing": t.0.title(&self.rules.kinds), "height": t.1.p[2].round()})));
            all.push(json!({"body": body, "in_orbit": list}));
            count[1] += x.things.iter().filter(|t| t.1.space).count();
        }
        let h = &mut self.worlds[w].her;
        h.results.push(json!({"ok": true, "text": format!("{} creatures and {} things are in orbit around the {} bodies of this star.", count[0], count[1], self.rules.bodies), "data": all}));
    }
    /// She has crossed to another body, or through a door. The clock there starts, or goes on, from now.
    fn travel(&mut self, w: usize, go: daughter::Travel) {
        let to = match go.section { Some(s) => self.open_at((go.to.0, go.to.1, go.to.2, s)), None => self.open(go.to) };
        // What went on there while she was elsewhere.
        let lived = self.worlds[w].her.lived;
        if to != w {
            let (seen, same) = (self.worlds[to].seen, { let (a, b) = (self.worlds[to].at_place(), self.worlds[w].at_place()); (a.0, a.1, a.2) == (b.0, b.1, b.2) });
            if same { let b = self.worlds[w].book.take(); if b.is_some() { self.worlds[to].book = b } }
            if seen > 0.0 { self.worlds[to].catch_up(&self.rules, lived - seen) } else if same { self.worlds[to].move_in(&self.rules) }
            self.worlds[w].seen = lived;
        }
        // One planet has one clock for its sun, though its other sections stand still.
        let (same, sun) = (self.worlds[to].at_place().0 == self.worlds[w].number && self.worlds[to].star == self.worlds[w].star && self.worlds[to].body == self.worlds[w].body, self.worlds[w].planet_time());
        let mut her = std::mem::replace(&mut self.worlds[w].her, daughter::Daughter::new(&self.rules));
        let rider = her.body.and_then(|b| { jobs::leaves(&mut self.worlds[w], &self.rules, b); self.worlds[w].leave(b) });
        her.p = go.p.unwrap_or(self.worlds[to].shore);
        if same && to != w {
            let x = &mut self.worlds[to];
            x.ahead = sun - x.time();
            x.sky.up.clear(); // the sun is worked out anew
            // Over the edge there may be a rock, or not the zone her body lives in.
            if matches!(her.realm, Realm::Map) && go.p.is_some() {
                let r = &self.rules;
                let ok = |c: usize| rider.as_ref().map_or(x.grid[c] < ROCK, |b| x.may_be_in(r, b, x.grid[c]));
                if !ok(cell(her.p)) {
                    if let Some(c) = (TOP * N * N..x.grid.len()).filter(|&c| ok(c)).min_by(|a, b| line(center(*a), her.p).total_cmp(&line(center(*b), her.p))) { her.p = center(c) }
                }
            }
        }
        her.over = [0.0; 3];
        her.pals.clear();
        her.known.clear(); // creatures are numbered anew in each place
        her.obs = Default::default();
        let ahead = self.worlds[to].time() - self.worlds[w].time();
        for b in &mut her.boosts {
            b.until += ahead;
        }
        her.found.clear();
        her.sure.clear();
        her.follower = None;
        let old = &self.worlds[w];
        her.visited.retain(|v| *v != (old.number, old.star, old.body));
        her.visited.push((old.number, old.star, old.body));
        her.fuel.carry(ahead, her.p);
        her.body = rider.map(|c| self.worlds[to].arrive(c, her.p, ahead));
        for x in [&mut her.healed, &mut her.chose, &mut her.went] { *x += ahead }
        her.fell = None;
        let (crew, dawn) = (std::mem::take(&mut her.crew), std::mem::take(&mut her.dawn));
        let p = her.p;
        let above = matches!(her.realm, Realm::Space);
        self.worlds[to].her = her;
        system::settle(&mut self.worlds[to], &self.rules);
        self.settle(to);
        // Those that come along, each to the nearest place it can live in.
        for id in crew {
            let r = &self.rules;
            let Some(sp) = self.worlds[w].at(id).map(|i| self.worlds[w].all[i].sp as usize) else { continue };
            let x = &self.worlds[to];
            // Nobody without a suit goes to a moon, and those of a moon stay there.
            if to == w || x.count[sp] >= r.living.lives[sp].room || (r.home[sp] != 0 && (x.airless != self.worlds[w].airless || !x.firm)) { continue }
            let at = if r.home[sp] == 0 { [x.star as f32, x.body as f32, if above { p[2] } else { 8.0 }] } else {
                let near = if above { x.shore } else { p };
                center((0..x.grid.len()).filter(|&c| x.grid[c] == r.home[sp]).min_by(|a, b| line(center(*a), near).total_cmp(&line(center(*b), near))).unwrap())
            };
            jobs::leaves(&mut self.worlds[w], r, id);
            if let Some(c) = self.worlds[w].leave(id) { let id = self.worlds[to].arrive(c, at, ahead); let here = self.worlds[to].time(); self.worlds[to].her.known.insert(id, (At { space: r.home[sp] == 0, p: at }, here)); }
        }
        if dawn > 0.0 {
            let x = &mut self.worlds[to];
            let at = x.her.at();
            for c in x.all.iter_mut().filter(|c| at.is_some_and(|a| dist(c.at(), a) <= dawn)) { c.fuel.energy = self.rules.energy.diets[c.sp as usize].store }
        }
    }
    /// She is there now: that section is the one she comes back to, and it knows its neighbours.
    pub fn settle(&mut self, w: usize) {
        let (n, s, b, k) = self.worlds[w].at_place();
        self.last.insert((n, s, b), k);
        let all = if self.rules.systems.airless(s, b) { (1 << 18) - 1 } else { 0 };
        self.worlds[w].ways = all | 1 << planet::HOME | self.lands.keys().filter(|x| (x.0, x.1, x.2) == (n, s, b)).fold(0, |a, x| a | 1 << x.3);
        planet::turn(&mut self.worlds[w], &self.rules);
    }
    /// The index of a planet's section where she was last, or its first, made if it does not exist yet.
    pub fn open(&mut self, at: (u32, u8, u8)) -> usize {
        self.open_at((at.0, at.1, at.2, self.last.get(&at).copied().unwrap_or(planet::HOME)))
    }
    pub fn open_at(&mut self, at: (u32, u8, u8, u8)) -> usize {
        self.open_as(at, self.seed((at.0, at.1, at.2)))
    }
    fn seed(&self, (number, star, body): (u32, u8, u8)) -> u64 {
        let nth = star as u64 * self.rules.bodies as u64 + body as u64;
        if nth == 0 { number as u64 } else { (nth << 32) + number as u64 }
    }
    fn open_as(&mut self, at: (u32, u8, u8, u8), seed: u64) -> usize {
        self.worlds.iter().position(|w| w.at_place() == at).unwrap_or_else(|| {
            let mut w = self.shelf.remove(&at).and_then(|t| keep::open(&t, &self.rules)).filter(|w| w.at_place() == at).unwrap_or_else(|| {
                let land = self.lands.get(&at).cloned();
                // Every section of a moon is made by rule, without a recipe.
                let seed = if land.is_none() && at.3 != planet::HOME { seed << 8 | at.3 as u64 } else { seed };
                World::of((at.0, at.1, at.2), at.3, land.as_ref().map_or(seed, |l| (l.seed as u64) << 8 | at.3 as u64), land, true, &self.rules)
            });
            w.her.here = self.worlds.is_empty(); // she begins in the first one
            self.worlds.push(w);
            self.worlds.len() - 1
        })
    }
    /// Counts what the lines have done up to this real time, where nobody was looking. Of the maps that are only kept as text
    /// it does one in each call, and gives it back as text to keep; "more" says that others wait.
    fn lines(&mut self, now: f64, live: bool, mut site: Option<jobs::lines::Site>, since: i64) -> Value {
        use jobs::lines::*;
        let here = self.worlds.iter().position(|w| w.her.here).unwrap_or(0);
        let names = self.worlds[here].her.names.clone();
        let (mut report, mut kept, mut days) = (vec![], Value::Null, vec![]);
        let ledger = |w: &World| json!({"number": w.number, "star": w.star, "body": w.body, "section": w.section, "days": w.days.range(since..).filter(|x| x.1.over).collect::<BTreeMap<_, _>>()});
        let works = |w: &World, s: &Option<Site>| count(w) > 0 || s.as_ref().is_some_and(|s| s.place == w.at_place());
        let told = |w: &World, n: (i64, i64), lines: Vec<Value>| json!({"number": w.number, "star": w.star, "body": w.body, "section": w.section, "days": (n.1 - n.0) as f64 / 12.0, "lines": lines});
        for (i, w) in self.worlds.iter_mut().enumerate() {
            let n = due(w, &self.rules, now, live && i == here, &mut site);
            if n.0 == n.1 || !works(w, &site) { if w.days.range(since..).any(|x| x.1.over) { days.push(ledger(w)) } continue }
            if i != here { w.her.names = names.clone() }
            let x = count_up(w, &self.rules, n, &mut site);
            if i != here { w.her.names.clear() }
            report.push(told(w, n, x));
            days.push(ledger(w));
        }
        let mut wait: Vec<_> = self.shelf.iter().filter(|x| (count_in(x.1) > 0 || site.as_ref().is_some_and(|s| s.place == *x.0)) && self.counted.get(x.0).is_none_or(|t| (now / ROUND).floor() > (t / ROUND).floor())).map(|x| *x.0).collect();
        if let Some(at) = wait.pop() {
            self.counted.insert(at, now);
            if let Some(mut w) = keep::open(&self.shelf[&at], &self.rules) {
                let had = w.real;
                let n = due(&mut w, &self.rules, now, false, &mut site);
                self.counted.insert(at, w.real);
                w.her.names = names.clone();
                if n.0 < n.1 { let x = count_up(&mut w, &self.rules, n, &mut site); report.push(told(&w, n, x)) }
                days.push(ledger(&w));
                if n.0 < n.1 || had != w.real {
                    let text = keep::map(&w);
                    kept = json!({"number": w.number, "star": w.star, "body": w.body, "section": w.section, "text": text});
                    self.shelf.insert(at, text);
                }
            }
        }
        let total = self.worlds.iter().map(count).sum::<usize>() + self.shelf.values().map(|t| count_in(t)).sum::<usize>();
        let own = count(&self.worlds[here]);
        self.worlds[here].her.lines = total - own;
        json!({"days": days, "begun": site.is_some_and(|s| s.begun), "report": report, "kept": kept, "more": !wait.is_empty(), "lines": total, "most": FIRST + self.worlds[here].her.room as usize})
    }
    fn view(&mut self, w: usize) -> usize {
        let (r, w) = (&self.rules, &self.worlds[w]);
        self.view.clear();
        let (t, meal) = (w.time(), r.guess("mouthful_every_seconds") as f64);
        for c in &w.all {
            let s = &r.species[c.sp as usize];
            let z = w.zone(c.at());
            let ring = s.channels.iter().map(|&h| r.bio_reach(c.iron, z, h)).fold(0.0, f32::max);
            self.view.extend([
                c.id as f32, c.sp as f32, c.p[0], c.p[1], c.p[2], c.iron as f32, s.iron as f32, ring,
                if s.repro != Repro::Sexual { 0.0 } else if c.male { 1.0 } else { 2.0 },
                c.marks.len() as f32, c.g.integrated() as f32,
                c.space as u8 as f32,
                c.hers as u8 as f32 + if w.her.known.contains_key(&c.id) { 2.0 } else { 0.0 },
                // What it is busy with, for its picture: asleep 1, eating 2, hunting 4, calling 8, come down to rest 16.
                (!c.hers && c.v == [0.0; 3] && w.asleep(r, c.sp, c.at())) as u8 as f32
                    + (c.fuel.mouth - t > meal - 1.5) as u8 as f32 * 2.0
                    + c.hunting as u8 as f32 * 4.0
                    + w.signals.iter().any(|s| s.by == c.id && t - s.t < 1.4) as u8 as f32 * 8.0
                    + (!c.hers && c.landed(r)) as u8 as f32 * 16.0
                    // Young 32, carrying young 64.
                    + !w.grown(c) as u8 as f32 * 32.0 + c.carry.is_some() as u8 as f32 * 64.0,
            ]);
        }
        w.all.len()
    }
    pub fn call(&mut self, q: &Value) -> Result<Value, String> {
        let op = q["op"].as_str().unwrap_or("");
        let r = &self.rules;
        if op == "new_world" {
            let n = q["number"].as_u64().unwrap_or(self.worlds.len() as u64) as u32;
            let part = |k: &str, most: u8| q[k].as_u64().unwrap_or(0).min(most as u64 - 1) as u8;
            let star = if q["star"].is_u64() { part("star", r.stars) } else { (n % r.stars as u32) as u8 };
            let at = (n, star, part("body", r.bodies));
            return Ok(json!(match q["seed"].as_u64() { Some(s) => self.open_as((at.0, at.1, at.2, planet::HOME), s), None => self.open(at) }));
        }
        if op == "shelve" {
            return Ok(json!(q["maps"].as_array().into_iter().flatten().filter(|t| t.as_str().is_some_and(|t| self.shelve(t))).count()));
        }
        if op == "section" {
            // A new section of a planet: how it was written, and where its sea is.
            let k = |n: &str, most: u64| q[n].as_u64().filter(|x| *x < most).ok_or(format!("no {n}"));
            let at = (k("number", 1 << 32)? as u32, k("star", r.stars as u64)? as u8, k("body", r.bodies as u64)? as u8, k("section", 18)? as u8);
            let land = planet::Land { recipe: q["recipe"].clone(), seed: k("seed", 1 << 32)? as u32, sea: q["sea"].as_str().unwrap_or("").into() };
            if at.3 == planet::HOME || !land.fits() { return Err("that is not a new section".into()) }
            self.lands.entry(at).or_insert(land);
            if let Some(i) = self.worlds.iter().position(|w| w.her.here && (w.number, w.star, w.body) == (at.0, at.1, at.2)) { self.settle(i) }
            return Ok(Value::Null);
        }
        if op == "face" {
            // How a section looks from high above: as it is now if it is open, or as it would be.
            let k = |n: &str| q[n].as_u64().unwrap_or(0);
            let at = (k("number") as u32, k("star") as u8, k("body") as u8, k("section") as u8);
            if let Some(w) = self.worlds.iter().find(|w| w.at_place() == at) { return Ok(json!(planet::face(&w.grid, w.airless))) }
            let land = self.lands.get(&at);
            let moon = r.systems.airless(at.1, at.2);
            if !r.systems.ground(at.1, at.2) { return Err("a gas giant has no ground".into()) }
            if land.is_none() && at.3 != planet::HOME && !moon { return Err("nobody has been there".into()) }
            let seed = land.map_or_else(|| { let s = self.seed((at.0, at.1, at.2)); if at.3 != planet::HOME { s << 8 | at.3 as u64 } else { s } }, |l| (l.seed as u64) << 8 | at.3 as u64);
            return Ok(json!(planet::face(&world::ground(at.1, at.2, seed, land, true, r).1, moon)));
        }
        if op == "psyches" { return Ok(json!(r.minds.all)) }
        // One that somebody made. Send these before the maps that were kept, so that animals with it still have it.
        if op == "psyche_make" {
            self.rules.minds.make(&q["psyche"])?;
            // One that was changed may have fewer segments than before: an animal it no longer fits starts with it afresh.
            let m = q["psyche"]["id"].as_str().and_then(|id| self.rules.minds.get(id)).ok_or("it needs an id")?;
            for w in &mut self.worlds {
                let t = w.time();
                for s in w.all.iter_mut().filter_map(|c| c.psyche.as_mut()).filter(|s| s.mind == m.id && !s.fits(m)) { **s = psyche::State::new(m, t) }
            }
            return Ok(Value::Null);
        }
        if op == "wake" {
            return self.wake(q["her"].as_str().unwrap_or(""));
        }
        if op == "load" {
            return self.load(&q["her"]);
        }
        if op == "lines" { return Ok(self.lines(q["now"].as_f64().unwrap_or(0.0), q["live"] == true, serde_json::from_value(q["site"].clone()).ok(), q["since"].as_i64().unwrap_or(i64::MAX))) }
        if op == "worlds" {
            return Ok(self.worlds.iter().map(|w| json!({"number": w.number, "star": w.star, "body": w.body, "section": w.section, "time": w.time(), "she_is_here": w.her.here})).collect());
        }
        if op == "guide" {
            return Ok(guide(r));
        }
        if op == "read" {
            return read_strand(r, q["strand"].as_str().unwrap_or(""));
        }
        let w = self.worlds.get_mut(q["world"].as_u64().unwrap_or(0) as usize).ok_or("no such world")?;
        match op {
            "state" => Ok(state(w, r, q["events_after"].as_u64().unwrap_or(0))),
            "look" => Ok(look(w, r)),
            "set" => {
                w.her.set(q);
                Ok(Value::Null)
            }
            "plan" => {
                w.her.stop("She was given a new plan.");
                w.her.results.clear();
                w.her.plan = q["steps"].as_array().ok_or("no steps")?.iter().cloned().collect();
                Ok(Value::Null)
            }
            "psyche" => mind::ask(w, r, q),
            "source" => origin::nearest(w, r, &q["name"]),
            "save" => Ok(save::save(w)),
            "notice" => Ok(notice::facts(w, r)),
            "sky" => Ok(planet::show(w, r)),
            "system" => Ok(system::show(w, r)),
            "route" => Ok(q["to"].as_u64().map_or(Value::Null, |b| system::way(w, r, b.min(255) as u8))),
            "coast" => Ok(json!(planet::coast(w))),
            "cast" => Ok(json!(w.cast.iter().map(|&s| json!({"species": r.species[s as usize].name, "role": life::ROLES[r.species[s as usize].role as usize], "realm": life::REALMS[r.species[s as usize].realm as usize], "alive": w.count[s as usize]})).collect::<Vec<_>>())),
            "keep_map" => Ok(json!(keep::map(w))),
            "keep_her" => Ok(json!(keep::her(w))),
            "coil" => coil::add(w, q),
            "coil_away" => {
                coil::take_away(w, q["id"].as_u64().unwrap_or(0) as u32);
                Ok(Value::Null)
            }
            "goal" => goal::set(w, r, q),
            "goal_now" => Ok(goal::show(w, r)),
            "goal_impossible" => Ok(goal::impossible(w, r, q)),
            "goal_over" => {
                w.her.goal = None;
                Ok(Value::Null)
            }
            "rebuild" => {
                save::rebuild(w, r, &q["blocks"]);
                Ok(Value::Null)
            }
            "hall" => Ok(hall::draw(w)),
            "around" => Ok(sound::around(w, r, q)),
            "hear" => Ok(sound::hear(w, r, q)),
            "whereabouts" => {
                let k = |n: &str| q[n].as_f64().unwrap_or(0.0) as f32 + 0.5;
                let p = [k("x").clamp(0.0, 63.0), k("y").clamp(0.0, 63.0), if q["depth"].is_number() { k("depth").clamp(8.0, 31.5) } else { w.her.p[2].clamp(8.0, 31.5) }];
                Ok(json!(speech::from_start(w, At { space: false, p })))
            }
            "learn" => custom::learn(w, q),
            "forget" => custom::forget(w, q),
            "design" => custom::design(w, q),
            "jam_page" => jam::page(w, q),
            "jam_stop" => Ok(jam::cease(w, r)),
            "tune" => waves::set(w, r, q).map(|_| Value::Null),
            "food" => Ok(waves::food(w, r)),
            // The effects of the genes she has, as in progress.json.
            "lay" => books::lay(w, r, q),
            "tower" => Ok(json!(w.mark.is_some_and(|m| r.planets.marks[m.0 as usize] == "broken tower"))),
            "shelf" => { w.her.shelf = serde_json::from_value(q["shelf"].clone()).map_err(|e| e.to_string())?; w.her.room = q["room"].as_u64().unwrap_or(2) as u8; Ok(Value::Null) }
            "genes" => {
                let list = |k: &str| q[k].as_array().into_iter().flatten().filter_map(|x| x.as_str().map(String::from)).collect::<Vec<_>>();
                (w.her.genes, w.her.every_gene, w.her.every_book) = (list("names"), list("all"), list("books"));
                w.her.levels = serde_json::from_value(q["levels"].clone()).unwrap_or_default();
                w.her.bred = genes::Bred::read(&q["effects"]); Ok(Value::Null)
            }
            // What has happened to her since this was last asked.
            "happened" => Ok(json!(std::mem::take(&mut w.her.happened))),
            "voice" => Ok(json!(matter::hear_voice(w, r))),
            "link" => {
                // Whether her companion is joined to her, and whether the voice link is on.
                w.her.bonded = q["bonded"].as_bool().unwrap_or(w.her.bonded);
                w.her.linked = q["voice"].as_bool().unwrap_or(w.her.linked);
                Ok(Value::Null)
            }
            "restore" => {
                // What was kept from an earlier visit. A name given since then does not push out an older one.
                let mut old: Vec<matter::Name> = q["names"].as_array().into_iter().flatten().filter_map(matter::Name::read).collect();
                old.extend(w.her.names.drain(..));
                for n in old {
                    if !w.her.names.iter().any(|x| x.place[0] == n.place[0] && (x.name.to_lowercase() == n.name.to_lowercase() || (x.what == n.what && x.place == n.place))) {
                        w.her.names.push(n);
                    }
                }
                if let (None, Some(at)) = (&w.her.mother, q["mother"]["place"].as_str()) {
                    w.her.mother = Some((q["mother"]["time"].as_f64().unwrap_or(0.0), at.into()));
                }
                Ok(Value::Null)
            }
            "hold" => {
                // She finishes the step she is on. The steps she had left come back.
                Ok(w.her.plan.drain(..).collect())
            }
            "thing" => {
                // The card of anything lying on this map.
                let id = q["id"].as_u64().unwrap_or(0) as u32;
                w.things.iter().find(|x| x.0.id == id).map(|x| { let mut c = x.0.card(r); c["at"] = json!(daughter::place(x.1)); c["p"] = json!(x.1.p); c }).ok_or("it is no longer there".into())
            }
            "portals" => Ok(w.portals.iter().map(|p| json!({"zone": ZONES[p.zone as usize], "size": p.size, "cells": p.cells, "at": p.middle(), "to": r.liminal[p.to as usize].name})).collect()),
            "stop" => {
                w.her.stop("She was told to stop.");
                Ok(Value::Null)
            }
            "inspect" => {
                let i = w.at(q["id"].as_u64().unwrap_or(0) as u32).ok_or("it is no longer alive")?;
                Ok(inspect(w, r, i))
            }
            _ => Err(format!("unknown op {op}")),
        }
    }
}

fn her_place(w: &World, r: &Rules) -> String {
    match (w.her.realm, w.her.at()) {
        (Realm::Liminal(s), _) => format!("inside {}, a Liminal space", r.liminal[s as usize].name),
        (_, None) => w.her.trip.map_or(String::new(), |x| format!("on her way from body {} to body {}", x.from, x.to)),
        (_, Some(a)) => daughter::place(a),
    }
}
fn orbit(w: &World, r: &Rules) -> Value {
    if w.her.realm != Realm::Space {
        return Value::Null;
    }
    let [_, body, h] = w.her.p;
    if let Some(x) = w.her.trip { return json!({"on_her_way": true, "from": x.from, "to": x.to, "part": x.part(w.time()), "seconds_left": (x.there - w.time()).max(0.0).ceil(), "ship": system::ship(w, r).map(|s| s.1), "bodies": r.bodies}) }
    json!({"body": body, "height": h, "speed": w.her.orbit, "steady_speed": if h > 0.0 { steady(h) } else { 0.0 }, "bodies": r.bodies, "giant": !w.firm, "turned": w.her.turned, "sky": orbits::shown(w, r)})
}
fn liminal(w: &World, r: &Rules) -> Value {
    let Realm::Liminal(s) = w.her.realm else { return Value::Null };
    let l = &r.liminal[s as usize];
    let far = |k: usize| apart(&w.her.v, &l.doors[k].address);
    json!({"name": l.name, "star": l.star, "numbers": l.dims, "address": w.her.v, "steering": w.her.steering(), "door_distances": (0..l.doors.len()).map(far).collect::<Vec<_>>(), "opens_within": r.door.2, "inside": hall::show(w, r),
        "haze": w.her.haze.iter().map(|h| json!({"address": h.0, "distance": apart(&w.her.v, &h.0)})).collect::<Vec<_>>(), "doors_found": w.her.doors.iter().filter(|d| d.0 == s).map(|d| json!({"door": d.1, "address": l.doors[d.1 as usize].address, "distance": far(d.1 as usize)})).collect::<Vec<_>>()})
}

/// A body's energy, for people and for the model.
fn energy(f: &energy::Fuel, d: &energy::Diet, eats: &[u8], r: &Rules, t: f64, [rest, light]: [f32; 2]) -> Value {
    let e = &r.energy;
    let part = f.energy / d.store;
    json!({"now": (f.energy * 10.0).round() / 10.0, "full": d.store, "digesting": f.coming.round(),
        "level": if f.energy <= 0.0 { "empty" } else if part < e.weak { "weak" } else if part < e.hungry { "hungry" } else { "well fed" },
        "rest_per_minute": (rest * 100.0).round() / 100.0, "makes_energy_from_light": light > 0.0,
        "eats": d.foods.iter().map(|&k| &e.foods[k as usize].name).chain(eats.iter().map(|&k| &r.species[k as usize].name)).collect::<Vec<_>>(),
        "effects": f.fx.iter().filter(|x| t < x.1).map(|x| json!({"from": e.effects[x.0 as usize].from, "seconds_left": (x.1 - t).ceil()})).collect::<Vec<_>>()})
}
fn her_energy(w: &World, r: &Rules) -> Value {
    energy(&w.her.fuel, &r.energy.her, &[], r, w.time(), [r.energy.her.rest * 60.0, 0.0])
}

/// The portals she can hear.
fn heard(w: &World, r: &Rules) -> Value {
    daughter::portals(w, r).into_iter().map(|(i, at, far, near)| {
        let p = &w.portals[i];
        json!({"zone": ZONES[p.zone as usize], "size": p.size, "stand_at": daughter::place(at), "at": at.p, "distance": far.round(), "she_can_step_in": near})
    }).collect()
}

fn boosts(w: &World) -> Value {
    w.her.boosts.iter().map(|b| json!({"what": b.what.replace('_', " "), "factor": b.factor, "add": b.add, "seconds_left": (b.until - w.time()).ceil()})).collect()
}
fn reach_list(w: &World, r: &Rules) -> Value {
    let ids = things::in_reach(w);
    w.things.iter().map(|x| &x.0).chain(w.her.stash.iter().map(|x| &x.2)).filter(|x| ids.contains(&x.id)).map(|x| json!({"id": x.id, "name": x.title(&r.kinds)})).collect()
}

fn attributes(w: &World) -> Value {
    // As they are now, with whatever is helping her.
    let (h, t) = (&w.her, w.time());
    if let Some(x) = &h.worn {
        let a = x.coil.attributes;
        return json!({"projection": a[0], "speed": a[1], "channels": a[2], "skill": a[3], "retina": h.dots(), "vision": h.vision});
    }
    json!({"projection": h.amplitude(t).ln() * 8.0, "speed": h.quick(t), "channels": h.tuned(t), "skill": h.skilled(t), "retina": h.dots(), "vision": h.sharp(t)})
}

fn state(w: &World, r: &Rules, after: u64) -> Value {
    let h = &w.her;
    let mut pop = vec![0; r.species.len()];
    let mut with = vec![0; r.species.len()];
    for c in &w.all {
        pop[c.sp as usize] += 1;
        with[c.sp as usize] += (c.g.integrated() > 0) as u32;
    }
    json!({
        "time": w.time(), "number": w.number, "star": w.star, "body": w.body, "section": w.section, "seed": w.seed, "population": pop, "with_joined_pattern": with, "alive": w.all.len(),
        "offspring_made": w.made, "patterns_joined": w.joined, "deaths": w.deaths, "iron_lost": w.lost,
        "jobs": jobs::show(w, r), "piles": jobs::piles(w, r), "coils": coil::show(w, r), "pull": w.pull.g, "jump_cells": w.pull.leap, "her": {"here": h.here, "worn": coil::worn(w), "p": h.p, "above_ground": daughter::above(w, r), "breath": breath::show(w, r), "place": her_place(w, r), "zone": h.at().map(|a| w.called(r, a)), "orbit": orbit(w, r), "liminal": liminal(w, r),
             "attributes": attributes(w), "own_skill": h.skill, "eyes": waves::show(h, r), "custom": custom::show(w, r, w.time()), "jam": jam::show(w, r, w.time()), "plays": jam::ready(w, r), "log": log::show(&h.log), "names": h.names.iter().map(matter::Name::show).collect::<Vec<_>>(), "names_here": matter::names_here(w, r), "mother": h.mother.as_ref().map(|m| json!({"time": m.0, "place": m.1})), "materials": matter::show(w, r), "can_gather_here": origin::show(w, r), "amplitude": h.amplitude(w.time()), "hand": high::show(w, r), "bag": h.bag.iter().map(|x| x.card(r)).collect::<Vec<_>>(), "in_reach": reach_list(w, r), "boosts": boosts(w), "task": h.task.map(|f| &r.kinds.base[f as usize].name),
             "body": h.body, "energy": her_energy(w, r), "portals": heard(w, r),
            "busy": h.busy(), "doing": h.doing(), "results": h.results, "path": h.path(), "left": h.plan.len()},
        "customs": w.things.iter().filter_map(|(x, _)| x.custom.as_ref().map(|c| json!({"id": x.id, "name": x.name, "what": x.what, "image": c.image}))).collect::<Vec<_>>(),
        "things": w.things.iter().map(|(x, p)| json!([x.id, if x.custom.is_some() { 3000 } else if x.book > 0 { 999 + x.book as u32 } else { x.first().unwrap_or(0) as u32 }, x.made, p.space, p.p])).collect::<Vec<_>>(),
        "sources": w.sources.iter().map(|s| json!([s.lava, s.cells])).collect::<Vec<_>>(), "seeds": w.seeds.iter().filter(|s| r.home[s.sp as usize] != 0).map(|s| json!([s.sp, s.p.map(|x| (x * 10.0).round() / 10.0)])).collect::<Vec<_>>(),
        "rooms": r.living.lives.iter().map(|l| l.room).collect::<Vec<_>>(), "day_seconds": w.day(),
        "patches": w.patches.iter().map(|p| json!([p.cell, p.m, p.left])).collect::<Vec<_>>(),
        "blocks": w.blocks.iter().map(|(c, b)| json!([c, b.m, b.blows])).collect::<Vec<_>>(),
        "spots": w.spots.iter().filter(|s| !s.1.space).map(|s| json!([s.0 as u8, s.1.p, s.2])).collect::<Vec<_>>(),
        "signals": w.signals.iter().filter_map(|s| shown(w, r, s)).collect::<Vec<_>>(),
        "events": w.events.iter().filter(|e| e["n"].as_u64().unwrap() > after).collect::<Vec<_>>(),
    })
}

/// A message as two rings: how far its first and last letters have spread, if
/// it stays in the zone it was sent in. None once it is past its reach.
fn shown(w: &World, r: &Rules, s: &Signal) -> Option<Value> {
    let z = w.zone(s.from);
    let (reach, speed, age) = (r.reach(s.amp, z, s.hz), r.carry[z as usize] as f64, w.time() - s.t);
    let last = (age - s.send).max(0.0) * speed;
    (last < reach as f64).then(|| json!([s.from.p, s.from.space, (age * speed).min(reach as f64), last, matches!(s.says, Message::Reply { .. })]))
}

/// What the planning model is told: only what she can know from where she is.
fn look(w: &World, r: &Rules) -> Value {
    let h = &w.her;
    let t = w.time();
    let z = h.at().map(|a| w.zone(a));
    let reach: serde_json::Map<String, Value> = z.map(|z| [1u8, 4, 8, 16, 32, 64].iter().map(|&f| (format!("{f} Hz"), json!(r.reach(h.amplitude(t), z, f).round()))).collect()).unwrap_or_default();
    let mut near = serde_json::Map::new();
    if let Some(here) = h.at().filter(|_| h.realm == Realm::Map) {
        let mut best: std::collections::BTreeMap<&str, (f32, At)> = Default::default();
        for c in (0..w.grid.len()).filter(|&c| (1..ROCK).contains(&w.grid[c]) || w.grid[c] == ICE) {
            let p = At { space: false, p: center(c) };
            let d = dist(p, here);
            let e = best.entry(w.called(r, p)).or_insert((f32::MAX, p));
            if d < e.0 { *e = (d, p) }
        }
        for (name, (_, p)) in best { near.insert(name.to_string(), json!({"at": daughter::place(p), "say_where": speech::from_start(w, p)})); }
    }
    let up = h.realm == Realm::Space; // there she speaks of what is up there, not of the ground
    let body = h.body.and_then(|b| w.at(b)).map(|i| {
        let mut v = inspect(w, r, i);
        let g = w.all[i].g;
        v["recent_observations"] = (0..g.ns as usize).map(|s| {
            let o = &h.obs[s];
            json!({"sense": r.sense_name(g.sense[s]), "hz": g.rate_of(s), "kept": o.len(), "seconds_covered": o.len() as f32 / g.rate_of(s) as f32,
                "strongest_now": o.back().filter(|x| x.1 >= 1.0).map(|x| json!({"id": x.2, "amplitude": x.1}))})
        }).collect();
        v
    });
    json!({
        "time": t, "wearing": coil::worn(w), "companion_genomes_on_this_map": coil::show(w, r), "world": w.number, "star": w.star, "planet": w.body, "place": her_place(w, r), "say_where_she_is": speech::here(w), "zone": h.at().map(|a| w.called(r, a)), "weight": {"pull_here": hundredth(w.pull.g), "jump_cells_high": hundredth(w.pull.leap)}, "breath": breath::show(w, r), "orbit": orbit(w, r), "in_orbit": orbits::told(w, r), "liminal": liminal(w, r),
        "animals_at_work": jobs::show(w, r), "materials_lying_about": jobs::piles(w, r),
        "names_of_this_place": matter::names_here(w, r), "materials": matter::show(w, r), "can_gather_here": origin::show(w, r), "astral_spirit_mother_gene": h.mother.is_some(), "linked_with_companion": h.bonded && h.linked,
        "attributes": attributes(w), "working_for_her": boosts(w), "in_her_hand": high::show(w, r), "carries": things::told(w, r), "things_in_reach": reach_list(w, r), "task": h.task.map(|f| &r.kinds.base[f as usize].name),
        "things_known": w.things.iter().filter(|x| h.found.contains(&x.0.id) && (x.1.space || !up)).map(|(x, p)| json!({"id": x.id, "name": x.title(&r.kinds), "at": daughter::place(*p), "say_where": speech::from_start(w, *p)})).collect::<Vec<_>>(),
        "her_own_energy": her_energy(w, r), "her_eyes": waves::show(h, r),
        "reach_in_cells": reach,
        "body": body,
        "patterns_learned": (0..16u8).filter(|p| h.learned & (1 << p) != 0).map(|p| r.pattern_name(p)).collect::<Vec<_>>(),
        "nearest_cell_of_each_zone": near, "portals_heard": heard(w, r),
        "lava_and_springs_near": h.at().filter(|a| !a.space).map(|a| w.sources.iter().filter_map(|s| { let p = s.cells.iter().map(|&c| center(c)).min_by(|x, y| line(*x, a.p).total_cmp(&line(*y, a.p)))?; let at = At { space: false, p }; (line(p, a.p) <= 16.0).then(|| json!({"what": if s.lava { "lava" } else { "chemical spring" }, "at": daughter::place(at), "say_where": speech::from_start(w, at)})) }).collect::<Vec<_>>()),
        "sky": planet::told(w, r), "star_system": system::sketch(w, r),
        "creatures_sensed": h.known.iter().rev().filter(|(id, k)| t - k.1 < 300.0 && w.at(**id).is_some() && (k.0.space || !up)).take(30).map(|(id, (p, k))|
            json!({"id": id, "species": r.species[w.all[w.at(*id).unwrap()].sp as usize].name, "at": daughter::place(*p), "say_where": speech::from_start(w, *p), "seconds_ago": (t - k).round()})).collect::<Vec<_>>(),
    })
}

fn inspect(w: &World, r: &Rules, i: usize) -> Value {
    let c = &w.all[i];
    let s = &r.species[c.sp as usize];
    let g = c.reads();
    json!({
        "id": c.id, "species": s.name, "sex": if s.repro != Repro::Sexual { "" } else if c.male { "male" } else { "female" },
        "at": daughter::place(c.at()), "zone": w.called(r, c.at()),
        "energy": energy(&c.fuel, &r.energy.diets[c.sp as usize], &r.eats[c.sp as usize], r, w.time(), r.living.lives[c.sp as usize].minute(w.day())), "life": w.told_life(r, i),
        "iron": c.iron, "iron_full": s.iron, "age": w.time() - c.born, "generation": c.generation, "parents": c.parents,
        "verbs": g.verb[..g.nv as usize].iter().map(|&v| &r.verbs[v as usize]).collect::<Vec<_>>(),
        "senses": (0..g.ns as usize).map(|k| json!({"sense": r.sense_name(g.sense[k]), "hz": g.rate_of(k)})).collect::<Vec<_>>(),
        "can_move": g.moves(), "hears_up_to_hz": w.hears(r, c), "biofield_hz": s.channels,
        "native_pattern": r.pattern_name(s.native_pair), "crystal_beat_seconds": 64.0 / g.rate_of(0) as f32,
        "marks": c.marks.iter().map(|m| r.pattern_name(m.pair)).collect::<Vec<_>>(),
        "joined": (0..16u8).filter(|&p| g.has_pattern(p)).map(|p| r.pattern_name(p)).collect::<Vec<_>>(),
        "strand": write(s, &c.g, &c.marks, c.male, c.iron),
        "accepts_companion": s.companion.is_some(), "she_is_here": c.hers, "psyche": mind::show(w, r, i),
    })
}

/// The field guide: general knowledge about each species, not where any of them are.
fn guide(r: &Rules) -> Value {
    r.species.iter().enumerate().map(|(i, s)| {
        let g = &s.base;
        json!({"name": s.name, "zone": ZONES[r.home[i] as usize], "biofield_hz": s.channels, "hears_up_to_hz": g.max_rate(), "iron": s.iron,
            "verbs": g.verb[..g.nv as usize].iter().map(|&v| &r.verbs[v as usize]).collect::<Vec<_>>(),
            "senses": (0..g.ns as usize).map(|k| r.sense_name(g.sense[k])).collect::<Vec<_>>(),
            "can_be_programmed": jobs::can(r, i), "can_move": g.moves(), "native_pattern": r.pattern_name(s.native_pair), "crystal_beat_seconds": 64.0 / g.rate_of(0) as f32,
            "reproduction": format!("{:?}", s.repro).to_lowercase(), "offspring": s.offspring, "accepts_companion": s.companion.is_some(),
            "mind": r.minds.of[i].as_ref().and_then(|m| r.minds.get(m)).map_or("Unitary mind", |m| &m.name), "energy_store": r.energy.diets[i].store, "makes_energy_from_light": r.living.lives[i].minute(1200.0)[1] > 0.0, "life": r.living.lives[i].told(),
            "eats": r.energy.diets[i].foods.iter().map(|&k| &r.energy.foods[k as usize].name).chain(r.eats[i].iter().map(|&e| &r.species[e as usize].name)).collect::<Vec<_>>()})
    }).collect()
}

fn read_strand(r: &Rules, text: &str) -> Result<Value, String> {
    let s = read(text)?;
    let g = &s.genome;
    let known = r.species.iter().find(|x| x.code == s.code && x.zone_code == s.zone_code);
    Ok(json!({
        "species": known.map(|k| &k.name), "iron": s.iron, "male": s.male, "offspring": s.offspring, "reproduction": format!("{:?}", s.repro).to_lowercase(),
        "verbs": g.verb[..g.nv as usize].iter().map(|&v| &r.verbs[v as usize]).collect::<Vec<_>>(),
        "senses": (0..g.ns as usize).map(|k| json!({"sense": r.sense_name(g.sense[k]), "hz": g.rate_of(k)})).collect::<Vec<_>>(),
        "marks": s.marks.iter().map(|m| r.pattern_name(m.pair)).collect::<Vec<_>>(),
        "joined": (0..16u8).filter(|&p| g.has_pattern(p)).map(|p| r.pattern_name(p)).collect::<Vec<_>>(),
    }))
}

// ---- WebAssembly ----
// Text goes in and out as UTF-8 in this module's memory. A reply is one status
// byte (1 = ok) and then the JSON; its length comes from `reply_len`.

static mut SIM: Option<Sim> = None;
static mut REPLY: Vec<u8> = Vec::new();

#[allow(static_mut_refs)]
fn sim() -> &'static mut Sim {
    // One thread, and the page calls `init` before anything else.
    unsafe { SIM.as_mut().expect("init first") }
}
#[allow(static_mut_refs)]
fn reply(v: Result<Value, String>) -> *const u8 {
    let (ok, v) = match v { Ok(v) => (1, v), Err(e) => (0, json!(e)) };
    unsafe {
        REPLY.clear();
        REPLY.push(ok);
        let _ = serde_json::to_writer(&mut REPLY, &v);
        REPLY.as_ptr()
    }
}
#[no_mangle]
#[allow(static_mut_refs)]
pub extern "C" fn reply_len() -> usize {
    unsafe { REPLY.len() }
}
#[no_mangle]
pub extern "C" fn alloc(n: usize) -> *mut u8 {
    Box::into_raw(vec![0u8; n].into_boxed_slice()) as *mut u8
}
/// # Safety
/// `p` and `n` must come from `alloc`, and are used up by this call.
unsafe fn take(p: *mut u8, n: usize) -> Result<Value, String> {
    let b = Box::from_raw(std::ptr::slice_from_raw_parts_mut(p, n));
    serde_json::from_slice(&b).map_err(|e| e.to_string())
}
/// Takes {"species":…, "world":…, "guesses":…, "entities":…}, the four data files.
#[no_mangle]
pub unsafe extern "C" fn init(p: *mut u8, n: usize) -> *const u8 {
    let made = take(p, n).and_then(|v| Sim::new(&v["species"], &v["world"], &v["guesses"], &v["entities"]));
    reply(made.map(|s| {
        SIM = Some(s);
        Value::Null
    }))
}
#[no_mangle]
pub unsafe extern "C" fn call(p: *mut u8, n: usize) -> *const u8 {
    reply(take(p, n).and_then(|q| sim().call(&q)))
}
#[no_mangle]
pub extern "C" fn step(w: usize, ticks: u32) {
    sim().step(w, ticks)
}
#[no_mangle]
pub extern "C" fn view(w: usize) -> usize {
    sim().view(w)
}
#[no_mangle]
pub extern "C" fn view_ptr() -> *const f32 {
    sim().view.as_ptr()
}
#[no_mangle]
pub extern "C" fn grid_ptr(w: usize) -> *const u8 {
    sim().worlds[w].grid.as_ptr()
}
#[no_mangle]
pub extern "C" fn field(w: usize, hz: u32, depth: usize) -> *const f32 {
    let s = sim();
    s.worlds[w].field(&s.rules, hz as u8, depth, &mut s.field);
    s.field.as_ptr()
}
/// The keys: which way she goes, x, y and depth. See `glide`.
#[no_mangle]
pub extern "C" fn drive(w: usize, x: f32, y: f32, z: f32) {
    sim().worlds[w].her.drive = [x, y, z];
}
/// What she sees. Returns how many creatures are in `seen`.
#[no_mangle]
pub extern "C" fn see(w: usize, yaw: f32, pitch: f32, half: f32, hz: u32) -> usize {
    let s = sim();
    s.eyes.look(&s.worlds[w], &s.rules, yaw, pitch, half, hz as u8);
    s.eyes.seen.len() / eyes::SEEN
}
#[no_mangle]
pub extern "C" fn see_waves(w: usize, yaw: f32, pitch: f32, half: f32) -> usize {
    let s = sim();
    s.eyes.look_waves(&s.worlds[w], &s.rules, yaw, pitch, half);
    s.eyes.seen.len() / eyes::SEEN
}
#[no_mangle]
pub extern "C" fn light3_ptr() -> *const f32 {
    sim().eyes.light3.as_ptr()
}
#[no_mangle]
pub extern "C" fn lit3_ptr() -> *const f32 {
    sim().eyes.lit3.as_ptr()
}
#[no_mangle]
pub extern "C" fn light_ptr() -> *const f32 {
    sim().eyes.light.as_ptr()
}
#[no_mangle]
pub extern "C" fn far_ptr() -> *const f32 {
    sim().eyes.far.as_ptr()
}
#[no_mangle]
pub extern "C" fn seen_ptr() -> *const f32 {
    sim().eyes.seen.as_ptr()
}
/// Where she is: three numbers.
#[no_mangle]
pub extern "C" fn her_ptr(w: usize) -> *const f32 {
    sim().worlds[w].her.p.as_ptr()
}
#[no_mangle]
pub extern "C" fn time(w: usize) -> f64 {
    sim().worlds[w].time()
}

fn hundredth(x: f32) -> f64 { (x as f64 * 100.0).round() / 100.0 }
