//! Animals as automata: which species can be programmed, the jobs, and how a creature carries them out.
//! A program is a list of jobs in order. Staying alive, eating when low, a spoken command and a jam come first.
//! Which animal can do which job is data: world.json, "automata".
use crate::daughter::{place, Realm};
use crate::matter::{gift_key, left, place_key};
use crate::genetics::Species;
use crate::origin::Gift;
use crate::things::{Thing, REACH};
use crate::world::*;
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use std::collections::VecDeque;

#[path = "lines.rs"]
pub mod lines;

const AT_ONCE: usize = 6; // programs on one map
const MOST_STEPS: usize = 6;
const LOW: f32 = 0.35; // of its store: it stops work to eat
const FED: f32 = 0.7; // and goes back to work
const WAITS: f64 = 600.0; // seconds it waits for missing parts
const SPREAD: f32 = REACH + 1.0; // what others brought may lie in a few heaps round the place of work
const BLOCK: (f64, f32) = (4.0, 1.0); // seconds and energy to place one block
const JOIN: (f64, f32) = (10.0, 3.0); // the same to join an object
const SITE: f32 = 12.0; // it fetches parts from this near
const PATCH: usize = 8; // cells across one part of the map, when it searches

/// What a species can be told to do.
#[derive(Default, Clone)]
pub struct Can {
    pub jobs: Vec<String>,
    pub refines: Vec<u8>,
    pub load: u16,
}
pub fn load(world: &Value, species: &[Species], matter: &crate::matter::Matter) -> Result<Vec<Can>, String> {
    let mut out = vec![Can::default(); species.len()];
    for a in world["automata"]["animals"].as_array().into_iter().flatten() {
        // A copy of the data that is ahead of, or behind, the species is no reason to stop.
        let Some(k) = species.iter().position(|s| a["name"] == s.name) else { continue };
        let refines = a["refines"].as_array().into_iter().flatten().map(|m| matter.find(&m["material"]).ok_or(format!("{}: no material {}", a["name"], m["material"]))).collect::<Result<_, _>>()?;
        out[k] = Can { jobs: a["jobs"].as_array().into_iter().flatten().filter_map(|j| j.as_str().map(String::from)).collect(), refines, load: a["load"].as_u64().unwrap_or(0) as u16 };
    }
    Ok(out)
}

/// A place a job is about. It is looked up each time, because some of them move.
#[derive(Clone, PartialEq, Serialize, Deserialize)]
pub enum Aim { Start, Daughter, Creature(u32), Species(u8), Spot(String), Found }
#[derive(Clone, Copy, PartialEq, Serialize, Deserialize)]
pub enum Item { Base(u8), Stuff(u8) }
#[derive(Clone, PartialEq, Serialize, Deserialize)]
pub enum What { Item(Item), Species(u8), Zone(u8) }
#[derive(Clone, Copy, PartialEq, Serialize, Deserialize)]
pub enum Shape { Wall, Ring, Floor, Tower }
#[derive(Clone, PartialEq, Serialize, Deserialize)]
pub enum Step {
    Collect { item: Item, n: u16 },
    Scout { toward: Option<[f32; 2]>, seconds: f64 },
    Refine { m: u8, n: u16 },
    Build { shape: Shape, size: u8, m: u8 },
    Join { made: u8 },
    Follow { who: Aim, seconds: f64 },
    Look { what: What },
    Return { to: Aim },
    /// Hand on what it carries, or first fetch it: n is 0 for all there is.
    Transfer { item: Option<Item>, n: u16, from: Option<Aim>, to: Aim },
}
/// How far it is with the job it is on.
#[derive(Clone, Default, Serialize, Deserialize)]
struct Now {
    since: f64,
    got: u16,
    busy: Option<f64>, // working on one piece until then
    paid: u16,
    lack: Option<f64>, // parts have been missing since
    #[serde(default)]
    short: bool, // it could not get all the way there
    haul: bool, // its load is full, so it is taking it home
    next: f64, // when it looks round again
    been: u64, // parts of the map it has searched
    aim: Option<P>,
    seen: Vec<(u32, u8, P)>,
    site: Option<P>,
    skip: Vec<u32>, // cells of a building that cannot be filled
    path: Vec<u32>, // last cell first
    to: P,
    stuck: (P, f64),
}
#[derive(Clone, Serialize, Deserialize)]
pub struct Job {
    steps: Vec<Step>,
    at: usize,
    round: u16,
    rounds: u16, // 0: until it is stopped
    start: P,
    found: Option<P>,
    pub(crate) tired: bool,
    #[serde(default)]
    worked: bool, // some job of this round came to something
    #[serde(default)]
    failed: bool, // and some did not
    #[serde(default)]
    pub proved: bool, // it has done a whole round, so all it needs can be reached
    #[serde(default)]
    rest: f64, // it waits until then before the next round
    #[serde(default, skip_serializing_if = "Option::is_none")]
    laid: Option<P>, // on an errand: where it last put something down
    pub load: Vec<Thing>,
    pub stuff: Vec<(u8, u16)>,
    now: Now,
}
impl Job {
    pub fn carries(&self) -> u16 { self.weight() }
    pub fn shift(&mut self, d: f64) {
        self.rest += d;
        self.now.since += d;
        self.now.next += d;
        self.now.stuck.1 += d;
        for x in [&mut self.now.busy, &mut self.now.lack].into_iter().flatten() { *x += d }
    }
    fn weight(&self) -> u16 { self.load.len() as u16 + self.stuff.iter().map(|x| x.1).sum::<u16>() }
    fn add(&mut self, m: u8, n: u16) {
        match self.stuff.iter_mut().find(|x| x.0 == m) { Some(x) => x.1 += n, None => self.stuff.push((m, n)) }
    }
    fn has(&self, m: u8) -> u16 { self.stuff.iter().find(|x| x.0 == m).map_or(0, |x| x.1) }
    /// Where its loads go: the place it returns to next.
    fn home(&self) -> Aim {
        self.steps[self.at..].iter().find_map(|s| match s { Step::Return { to } | Step::Transfer { to, from: None, .. } => Some(to.clone()), _ => None }).unwrap_or(Aim::Start)
    }
    pub fn fits(&self, r: &Rules) -> bool {
        let (sp, m) = (|s: u8| (s as usize) < r.species.len(), |m: u8| (m as usize) < r.matter.all.len());
        let item = |i: &Item| match *i { Item::Base(f) => (f as usize) < r.kinds.base.len(), Item::Stuff(x) => m(x) };
        let aim = |a: &Aim| if let Aim::Species(s) = a { sp(*s) } else { true };
        self.at < self.steps.len() && inside(self.start) && self.stuff.iter().all(|x| m(x.0)) && self.now.path.iter().all(|c| (*c as usize) < N * N * D) && self.steps.iter().all(|s| match s {
            Step::Collect { item: i, .. } => item(i),
            Step::Refine { m: x, .. } | Step::Build { m: x, .. } => m(*x),
            Step::Join { made } => (*made as usize) < r.kinds.made.len(),
            Step::Follow { who, .. } => aim(who),
            Step::Return { to } => aim(to),
            Step::Transfer { item: x, from, to, .. } => x.as_ref().is_none_or(item) && from.as_ref().is_none_or(aim) && aim(to),
            Step::Look { what } => match what { What::Item(i) => item(i), What::Species(s) => sp(*s), What::Zone(z) => *z < ROCK },
            Step::Scout { .. } => true,
        })
    }
}

// ---- giving a program ----
fn item_of(r: &Rules, v: &Value) -> Result<Item, String> {
    let n = v.as_str().ok_or("it needs the name of an item")?;
    r.kinds.base.iter().position(|k| k.name.eq_ignore_ascii_case(n)).map(|f| Item::Base(f as u8)).or(r.matter.find(v).map(Item::Stuff)).ok_or(format!("no level 1 item or material is called {n}"))
}
fn species_of(r: &Rules, n: &str) -> Option<u8> { r.species.iter().position(|s| s.name.eq_ignore_ascii_case(n)).map(|s| s as u8) }
fn aim_of(w: &World, r: &Rules, v: &Value) -> Result<Aim, String> {
    if let Some(id) = v.as_u64() { return w.at(id as u32).map(|_| Aim::Creature(id as u32)).ok_or(format!("creature {id} is not here")) }
    let n = v.as_str().unwrap_or("start");
    Ok(match n.to_lowercase().as_str() {
        "start" => Aim::Start,
        "daughter" | "me" | "you" => Aim::Daughter,
        "found" | "what it found" => Aim::Found,
        _ => match species_of(r, n) {
            Some(s) => Aim::Species(s),
            None => w.her.names.iter().find(|x| x.what == "spot" && here(w, &x.place) && x.name.eq_ignore_ascii_case(n)).map(|x| Aim::Spot(x.name.clone())).ok_or(format!("there is no place on this map called {n}. It can be start, daughter, found, a creature or a named spot"))?,
        },
    })
}
/// Whether a named spot is on this section of this planet.
fn here(w: &World, p: &[i64]) -> bool {
    p[..3] == [w.number as i64, w.star as i64, w.body as i64] && p.get(7).copied().unwrap_or(crate::planet::HOME as i64) == w.section as i64
}
fn step_of(w: &World, r: &Rules, can: &Can, s: &Value) -> Result<Step, String> {
    let job = s["job"].as_str().unwrap_or("").replace(' ', "_");
    let n = |k: &str, usual: u64, most: u64| s[k].as_u64().unwrap_or(usual).clamp(1, most) as u16;
    let secs = |usual: f64| s["seconds"].as_f64().unwrap_or(usual).clamp(10.0, 600.0);
    if !can.jobs.contains(&job) { return Err(format!("it cannot {}. It can {}", if job.is_empty() { "do a job without a name".into() } else { job.replace('_', " ") }, can.jobs.join(", ").replace('_', " "))) }
    Ok(match job.as_str() {
        "collect" => {
            let item = item_of(r, &s["item"])?;
            if let Item::Stuff(m) = item { if !r.matter.all[m as usize].needs.is_empty() { return Err(format!("{} is refined, not collected", r.matter.all[m as usize].name)) } }
            Step::Collect { item, n: n("count", 1, 64) }
        }
        "scout" => Step::Scout { seconds: secs(180.0), toward: match s["toward"].as_str().map(str::to_lowercase).as_deref() { None | Some("all") => None, Some("east") => Some([1.0, 0.0]), Some("west") => Some([-1.0, 0.0]), Some("south") => Some([0.0, 1.0]), Some("north") => Some([0.0, -1.0]), Some(x) => return Err(format!("toward is west, east, north, south or all, not {x}")) } },
        "refine" => {
            let m = r.matter.find(&s["material"]).filter(|m| can.refines.contains(m)).ok_or(format!("it can refine only {}", can.refines.iter().map(|m| r.matter.all[*m as usize].name.as_str()).collect::<Vec<_>>().join(" and ")))?;
            if w.her.mother.is_none() { return Err("refining needs Daughter to have the Astral Spirit Mother gene, which wakes when she first hears her father's voice".into()) }
            if !w.her.bonded || !w.her.linked { return Err("refining needs Daughter and her companion to be linked".into()) }
            Step::Refine { m, n: n("count", 1, 16) }
        }
        "build" => if let Some(name) = s["object"].as_str() {
            let made = r.kinds.made.iter().position(|k| k.level == 2 && k.name.eq_ignore_ascii_case(name)).ok_or(format!("no level 2 object is called {name}"))?;
            Step::Join { made: made as u8 }
        } else {
            let shape = match s["shape"].as_str().unwrap_or("").to_lowercase().as_str() { "wall" => Shape::Wall, "ring" => Shape::Ring, "floor" => Shape::Floor, "tower" => Shape::Tower, _ => return Err("it needs an object of level 2, or a shape: wall, ring, floor or tower".into()) };
            Step::Build { shape, size: n("size", 3, 9).max(if shape == Shape::Ring { 3 } else { 1 }) as u8, m: r.matter.find(&s["material"]).ok_or("it needs the name of a material")? }
        },
        "follow" => Step::Follow { who: match aim_of(w, r, &s["who"])? { a @ (Aim::Daughter | Aim::Creature(_) | Aim::Species(_)) => a, _ => return Err("it can follow a creature, a species or daughter".into()) }, seconds: secs(300.0) },
        "look_for" => {
            let v = &s["what"];
            let name = v.as_str().ok_or("it needs to know what to look for")?;
            let zone = crate::system::zone_named(name).filter(|z| (1..ROCK as usize).contains(z));
            Step::Look { what: match (zone, species_of(r, name)) { (Some(z), _) => What::Zone(z as u8), (_, Some(k)) => What::Species(k), _ => What::Item(item_of(r, v)?) } }
        }
        "return" => Step::Return { to: aim_of(w, r, &s["to"])? },
        "transfer" => {
            let from = if s["from"].is_null() { None } else { Some(aim_of(w, r, &s["from"])?) };
            let to = if s["to"].is_null() { return Err("it needs to know whom or where to take it to".into()) } else { aim_of(w, r, &s["to"])? };
            if from.as_ref() == Some(&to) { return Err("it would take things to where they are".into()) }
            Step::Transfer { item: if s["item"].is_null() { None } else { Some(item_of(r, &s["item"])?) }, n: s["count"].as_u64().unwrap_or(0).min(64) as u16, from, to }
        }
        _ => return Err(format!("there is no job called {job}")),
    })
}
fn title(w: &World, r: &Rules, i: usize) -> String { format!("{} {}", r.species[w.all[i].sp as usize].name, w.all[i].id) }

/// She gives a creature a program. Nothing is started unless every job in it makes sense.
pub fn give(w: &mut World, r: &Rules, s: &Value, t: f64) -> Result<(), String> {
    let id = s["id"].as_u64().ok_or("it needs the id of a creature")? as u32;
    let i = w.at(id).ok_or("that creature is not here")?;
    let c = &w.all[i];
    let can = &r.jobs[c.sp as usize];
    if c.hers { return Err("she is in that body herself".into()) }
    if can.jobs.is_empty() { return Err(format!("a {} cannot be programmed", r.species[c.sp as usize].name.to_lowercase())) }
    if c.space { return Err("animals in orbit cannot be programmed yet".into()) }
    let list = s["steps"].as_array().filter(|l| (1..=MOST_STEPS).contains(&l.len())).ok_or("a program has 1 to 6 jobs in \"steps\"")?;
    let mut steps = list.iter().enumerate().map(|(k, x)| step_of(w, r, can, x).map_err(|e| format!("job {}: {e}", k + 1))).collect::<Result<Vec<_>, _>>()?;
    let walks = can.jobs.iter().any(|j| j == "return");
    if walks && !matches!(steps.last(), Some(Step::Return { .. })) { steps.push(Step::Return { to: Aim::Start }) }
    if w.all.iter().filter(|c| c.job.is_some() && c.id != id).count() >= AT_ONCE { return Err(format!("{AT_ONCE} animals are at work already")) }
    let her = w.her.at().ok_or("nothing in this Liminal space can hear her")?;
    let at = c.at();
    if dist(her, at) > REACH {
        // Too far to touch, so she calls: on the channel that carries best to it.
        let amp = w.her.amplitude(t);
        if !(1..=w.hears(r, c)).any(|hz| w.sent(r, her, at, amp, hz) >= 1.0) { return Err("it is too far away to hear her".into()) }
        crate::daughter::spend(w, r, r.energy.send(r.command_letters, amp), "that call")?;
    }
    if let Some(wait) = w.refused.get(&id).filter(|x| t < **x) { return Err(format!("it said no, and can be asked again in {:.0} seconds", (wait - t).ceil())) }
    let name = title(w, r, i);
    if !crate::things::follows(w, r, id, t) {
        w.refused.insert(id, t + 60.0);
        w.her.plan.clear();
        w.her.results.push(json!({"ok": false, "text": format!("{name} said no. It can be asked again in a minute.")}));
        return Ok(());
    }
    set_down(w, r, i);
    let rounds = if s["repeat"] == "until stopped" { 0 } else { s["repeat"].as_u64().unwrap_or(1).clamp(1, 99) as u16 };
    if rounds == 0 {
        let most = lines::FIRST + w.her.room as usize;
        if w.her.lines + w.all.iter().filter(|c| c.id != id && c.job.as_ref().is_some_and(|j| j.line())).count() >= most { return Err(format!("{most} lines are going already, on all maps together. She can have 4, and one more for each room she has for a story")) }
    }
    let mut job = Job { steps, at: 0, round: 1, rounds, start: at.p, found: None, tired: false, worked: false, failed: false, proved: false, rest: 0.0, laid: None, load: vec![], stuff: vec![], now: Now::default() };
    begin(&mut job, t);
    let text = format!("{name} said yes and starts: {}.", job.steps.iter().map(|s| words(w, r, s)).collect::<Vec<_>>().join(", then "));
    w.all[i].job = Some(Box::new(job));
    w.say("jobs", text.clone(), id);
    w.her.done(text, Value::Null);
    Ok(())
}
pub fn stop(w: &mut World, r: &Rules, s: &Value) -> Result<(), String> {
    let id = s["id"].as_u64().ok_or("it needs the id of a creature")? as u32;
    let i = w.at(id).filter(|&i| w.all[i].job.is_some()).ok_or("that creature has no program")?;
    set_down(w, r, i);
    w.all[i].job = None;
    let text = format!("{} stopped its program and put down what it carried.", title(w, r, i));
    w.say("jobs", text.clone(), id);
    w.her.done(text, Value::Null);
    Ok(())
}

// ---- pieces on the ground ----
/// Portions of a material lying in one place.
#[derive(Clone, Serialize, Deserialize)]
pub struct Pile {
    pub m: u8,
    pub n: u16,
    pub at: At,
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub l: u16, // how many of them a line brought
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub gone: f64, // when it fades, if a body left it
}
pub fn pile(w: &mut World, m: u8, n: u16, at: At) { pile_by(w, m, n, at, false) }
fn pile_by(w: &mut World, m: u8, n: u16, at: At, line: bool) {
    if n == 0 { return }
    let l = if line { n } else { 0 };
    match w.piles.iter_mut().find(|p| p.m == m && p.gone == 0.0 && dist(p.at, at) <= 1.0) { Some(p) => { p.l = p.l.min(p.n).saturating_add(l); p.n = p.n.saturating_add(n) } None => w.piles.push(Pile { m, n, at, l, gone: 0.0 }) }
}
/// The same for what a body leaves.
pub fn fading(w: &mut World, m: u8, n: u16, at: At, gone: f64) {
    match w.piles.iter_mut().find(|p| p.m == m && p.gone > 0.0 && dist(p.at, at) <= 1.0) { Some(p) => { p.n = p.n.saturating_add(n); p.gone = gone } None => w.piles.push(Pile { m, n, at, l: 0, gone }) }
}
/// She puts portions of a material down, for an animal to use.
pub fn put(w: &mut World, r: &Rules, s: &Value) -> Option<Result<(), String>> {
    let m = r.matter.find(&s["item"])?;
    let have = crate::matter::has(w, m);
    let name = &r.matter.all[m as usize].name;
    let Some(at) = w.her.at() else { return Some(Err("materials can be put down only on the map or in Space".into())) };
    if have == 0 { return Some(Err(format!("she carries no {name}"))) }
    let n = (s["portions"].as_u64().unwrap_or(1)).clamp(1, have.min(u16::MAX as u32) as u64) as u16;
    crate::matter::add(w, m, -(n as i32));
    pile(w, m, n, at);
    w.her.done(format!("She put down {}.", many(n, name)), Value::Null);
    Some(Ok(()))
}
/// She takes from a pile within her reach.
pub fn take(w: &mut World, r: &Rules, s: &Value) -> Option<Result<(), String>> {
    let m = r.matter.find(&s["item"])?;
    let at = w.her.at()?;
    let name = &r.matter.all[m as usize].name;
    let Some(k) = w.piles.iter().position(|p| p.m == m && w.hop_to(at, p.at) <= REACH) else { return Some(Err(format!("no {name} lies within 1.5 cells of her. To get it from its source she uses gather"))) };
    let mut n = 0;
    let want = s["portions"].as_u64().unwrap_or(64) as u16;
    while n < want && w.piles[k].n > 0 { w.piles[k].n -= 1; crate::matter::add(w, m, 1); n += 1 }
    w.piles.retain(|p| p.n > 0);
    w.her.done(format!("She took {}.", many(n, name)), Value::Null);
    Some(Ok(()))
}
fn many(n: u16, name: &str) -> String { format!("{n} portion{} of {name}", if n == 1 { "" } else { "s" }) }
/// All it carries goes to the ground where it is.
pub fn set_down(w: &mut World, _r: &Rules, i: usize) {
    let at = w.all[i].at();
    let Some(j) = w.all[i].job.as_mut() else { return };
    let (load, stuff, own) = (std::mem::take(&mut j.load), std::mem::take(&mut j.stuff), j.line());
    for mut x in load { x.by_line |= own; w.things.push((x, at)) }
    for (m, n) in stuff { pile_by(w, m, n, at, own) }
}
/// Before a creature is taken to another map.
pub fn leaves(w: &mut World, r: &Rules, id: u32) { if let Some(i) = w.at(id) { over(w, r, i) } }
/// It has died, or left the map: its load stays behind and its program ends.
pub fn over(w: &mut World, r: &Rules, i: usize) {
    drop_errand(w, i);
    if w.all[i].job.is_none() { return }
    set_down(w, r, i);
    let t = w.time();
    let next = lines::hand_on(w, i, t).and_then(|k| w.at(k));
    w.all[i].job = None;
    let (text, id) = (match next { Some(k) => format!("{}'s line goes on: {} has taken it over.", title(w, r, i), title(w, r, k)), None => format!("{}'s program ended. What it carried lies where it was.", title(w, r, i)) }, w.all[i].id);
    w.say("jobs", text, id);
}

// ---- finding the way ----
/// Where a species may go for its work: its own zone, and for one that flies or climbs what lies below it.
pub fn goes(r: &Rules, sp: u8, zone: u8) -> bool {
    let home = r.home[sp as usize];
    zone == home || r.jobs[sp as usize].jobs.iter().any(|j| j == "return") && match home { 1 => (2..=5).contains(&zone), 2 => (3..=5).contains(&zone), 3 => zone == 4, 4 => zone == 5, 5 => zone == 4, _ => false }
}
/// The way back to its own zone, for one that worked outside it.
pub fn homeward(w: &World, r: &Rules, i: usize) -> Option<P> {
    let home = r.home[w.all[i].sp as usize];
    way(w, r, i, &|c| w.grid[c] == home, None)?.0.last().map(|&c| center(c as usize))
}
/// The nearest cell it may go to, by the way it must go, that is `good`, or failing that the one nearest to `to`. Last cell first.
fn way(w: &World, r: &Rules, i: usize, good: &dyn Fn(usize) -> bool, to: Option<P>) -> Option<(Vec<u32>, bool)> {
    let (from, sp) = (cell(w.all[i].p), w.all[i].sp);
    let ok = |c: usize| goes(r, sp, w.grid[c]);
    let (legs, mut next) = (w.legs(r, Some(i)), vec![]);
    let mut prev = vec![u32::MAX; w.grid.len()];
    let mut q = VecDeque::from([from]);
    prev[from] = from as u32;
    let (mut best, mut hit) = ((f32::MAX, from), None);
    while let Some(c) = q.pop_front() {
        if good(c) { hit = Some(c); break }
        if let Some(p) = to { let d = line(center(c), p); if d < best.0 { best = (d, c) } }
        w.onward(c, legs, &ok, &mut next);
        for &n in &next {
            if prev[n] != u32::MAX { continue }
            prev[n] = c as u32;
            q.push_back(n);
        }
    }
    let end = hit.or(to.map(|_| best.1))?;
    let (mut path, mut c) = (vec![end as u32], end);
    while c != from { c = prev[c] as usize; if c != from { path.push(c as u32) } }
    Some((path, hit.is_some()))
}
/// Along the way it has. None when it has come to the end of it.
fn walk(w: &World, r: &Rules, i: usize, j: &mut Job, t: f64) -> Option<P> {
    let c = &w.all[i];
    if !goes(r, c.sp, w.zone(c.at())) { return Some(c.left) } // back into its own zone first
    if r.flies[c.sp as usize] { while j.now.path.last().is_some_and(|&n| line(center(n as usize), c.p) < 0.35) { j.now.path.pop(); } }
    else if let Some(k) = j.now.path.iter().position(|&n| { let q = center(n as usize); (q[0] - c.p[0]).hypot(q[1] - c.p[1]) < 0.35 && (q[2] - c.p[2]).abs() < 1.05 }) { j.now.path.truncate(k) }
    if line(j.now.stuck.0, c.p) > 0.3 { j.now.stuck = (c.p, t) }
    if t > j.now.stuck.1 + 8.0 { j.now.path.clear(); j.now.stuck.1 = t; return Some(c.p) } // something is in the way: it works out a new one
    j.now.path.last().map(|&n| center(n as usize))
}
/// Go to within `near` of a point, or as near as it can. None when it is there.
fn go(w: &World, r: &Rules, i: usize, j: &mut Job, to: P, near: f32, t: f64) -> Option<P> {
    let p = w.all[i].p;
    let flies = r.flies[w.all[i].sp as usize];
    let off = |p: P| if flies { line(p, to) } else { w.hop_to(At { space: false, p }, At { space: false, p: to }) };
    if off(p) <= near && goes(r, w.all[i].sp, w.zone(w.all[i].at())) { j.now.path.clear(); return None }
    if line(j.now.to, to) > 1.0 || j.now.path.is_empty() {
        j.now.to = to;
        j.now.path = way(w, r, i, &|c| (flies || w.rests(c, false)) && off(center(c)) <= (near - 0.35).max(0.5), Some(to)).map(|x| x.0).unwrap_or_default();
    }
    walk(w, r, i, j, t)
}
fn where_is(w: &World, a: &Aim, j: &Job, i: usize) -> Option<P> {
    match a {
        Aim::Start => Some(j.start),
        Aim::Found => Some(j.found.unwrap_or(j.start)),
        Aim::Daughter => w.her.at().filter(|a| !a.space && w.her.here).map(|a| a.p),
        Aim::Creature(id) => w.at(*id).filter(|&k| !w.all[k].space && w.all[k].iron > 0).map(|k| w.all[k].p),
        Aim::Species(s) => w.all.iter().filter(|c| c.sp == *s && !c.space && c.iron > 0 && c.id != w.all[i].id).min_by(|a, b| line(a.p, w.all[i].p).total_cmp(&line(b.p, w.all[i].p))).map(|c| c.p),
        Aim::Spot(n) => w.her.names.iter().find(|x| x.name == *n && x.what == "spot" && here(w, &x.place)).map(|x| [3, 4, 5].map(|k| x.place[k] as f32 + 0.5)),
    }
}

// ---- where things come from ----
#[derive(Clone, Copy)]
enum Source { Lying(u32), Cell(usize), Patch(usize), Creature(u32), Place }
/// Every place on the map that gives this now, with a point for each.
fn sources(w: &World, r: &Rules, item: Item, t: f64, me: u32) -> Vec<(P, Source)> { sources_by(w, r, item, t, me, None) }
/// The same, but of what grows only the cells around `by`, if it is given. That is far quicker, and enough for what is in reach.
fn sources_by(w: &World, r: &Rules, item: Item, t: f64, me: u32, by: Option<P>) -> Vec<(P, Source)> {
    let mut out = vec![];
    let gift = match item { Item::Base(f) => Gift::Base(f), Item::Stuff(m) => Gift::Stuff(m) };
    let o = match item { Item::Base(f) => &r.origins.base[f as usize], Item::Stuff(m) => &r.origins.stuff[m as usize] };
    if let Item::Base(f) = item {
        out.extend(w.things.iter().filter(|x| x.0.wild && !x.1.space && x.0.parts.len() == 1 && x.0.parts[0].f == f).map(|x| (x.1.p, Source::Lying(x.0.id))));
        if w.ready.get(&f).is_some_and(|x| t < *x) { return out } // the map gives no more of it for a while
        if let Some(m) = w.mark.filter(|m| r.planets.marks[m.0 as usize] == "whale bones" && r.kinds.base[f as usize].name == "Bone") { out.push((m.1, Source::Place)) }
    }
    let patch = match item { Item::Base(_) => o.patch, Item::Stuff(m) => (!o.collected).then_some(m) };
    if let Some(m) = patch {
        out.extend(w.patches.iter().enumerate().filter(|x| x.1.m == m).map(|(k, x)| (center(x.cell), if matches!(item, Item::Stuff(_)) { Source::Patch(k) } else { Source::Place })));
    } else if o.collected && o.species.is_none() && o.heights.is_none() && o.liminal.is_none() {
        let cells: Vec<usize> = match by { Some(p) => crate::matter::cube(p).filter(|c| *c >= TOP * N * N).collect(), None => (TOP * N * N..w.grid.len()).collect() };
        out.extend(cells.into_iter().filter(|&c| crate::origin::fits(w, o, c)).filter(|&c| if let Item::Stuff(m) = item { left(w, r, place_key(c, m as usize)) } else { true }).map(|c| (center(c), if matches!(item, Item::Stuff(_)) { Source::Cell(c) } else { Source::Place })));
    }
    out.extend(w.all.iter().filter(|c| c.id != me && !c.space && c.iron > 0 && !crate::origin::busy(c) && crate::origin::gives(r, c.sp, gift))
        .filter(|c| if let Item::Stuff(m) = item { left(w, r, gift_key(c.id, m)) } else { true }).map(|c| (c.p, Source::Creature(c.id))));
    out
}
/// Where it can hold on to things from: its own place, and for one on legs also as high as it hops.
fn tall(w: &World, r: &Rules, i: usize) -> Vec<P> {
    let p = w.all[i].p;
    let up = if r.flies[w.all[i].sp as usize] || !inside(p) { 0 } else { w.over(cell(p)) };
    (0..=up).map(|k| [p[0], p[1], p[2] - k as f32]).collect()
}
/// One on legs hops for what is over its head, so the place to go to is the ground below.
fn from_below(w: &World, r: &Rules, i: usize, good: &mut [bool]) {
    if r.flies[w.all[i].sp as usize] { return }
    for c in TOP * N * N..good.len() {
        if !good[c] || w.grid[c] >= ROCK { continue }
        let k = w.land(c, false);
        if k != c { good[c] = false; if (k - c) / (N * N) <= w.over(k) { good[k] = true } }
    }
}
fn in_reach(p: P, list: &[(P, Source)]) -> Option<Source> {
    list.iter().filter(|x| line(x.0, p) <= REACH).min_by(|a, b| line(a.0, p).total_cmp(&line(b.0, p))).map(|x| x.1)
}
/// One piece is taken from its source, with the same limits as for Daughter.
fn draw(w: &mut World, r: &Rules, item: Item, from: Source, t: f64) -> Option<Thing> {
    let mut one = |k: u64| { let g = w.ground.entry(k).or_insert((0, 0.0)); if g.0 >= r.matter.per_cell { g.0 = 0 } *g = (g.0 + 1, t + r.matter.rests) };
    match (item, from) {
        (_, Source::Lying(id)) => {
            let k = w.things.iter().position(|x| x.0.id == id)?;
            let mut x = w.things.remove(k).0;
            crate::origin::taken(w, r, &mut x);
            Some(x)
        }
        (Item::Base(f), _) => { w.ready.insert(f, t + r.origins.again); Some(r.kinds.fresh(f)) }
        (Item::Stuff(m), Source::Cell(c)) => { one(place_key(c, m as usize)); None }
        (Item::Stuff(m), Source::Creature(id)) => { one(gift_key(id, m)); None }
        (Item::Stuff(m), Source::Patch(k)) => { crate::origin::use_patch(w, r, m as usize, k, t); None }
        _ => None,
    }
}
/// How far it notices things: by its best sense.
fn range(c: &Creature) -> f32 {
    (0..c.g.ns as usize).map(|k| match c.g.sense[k] & 3 { 2 => 12.0, 0 => 8.0, _ => 5.0 }).fold(3.0, f32::max)
}

// ---- working ----
fn begin(j: &mut Job, t: f64) { j.now = Now { since: t, stuck: ([-9.0; 3], t), ..Default::default() } }
fn pay(w: &mut World, i: usize, j: &mut Job, cost: f32) -> bool {
    let f = &mut w.all[i].fuel;
    if f.energy <= cost { j.tired = true; return false }
    f.energy -= cost;
    true
}
/// Whether it works now, or first has to live. Asked at each of its decisions.
pub fn ready(w: &mut World, r: &Rules, i: usize, able: bool, t: f64) -> bool {
    let c = &mut w.all[i];
    let part = c.fuel.energy / r.energy.diets[c.sp as usize].store;
    let Some(j) = c.job.as_mut() else { return false };
    if part < LOW { j.tired = true } else if part >= FED { j.tired = false }
    able && !j.tired && !c.hers && t >= c.trapped && c.order.is_none_or(|o| t > o.1)
}
/// Two that have programs leave each other, and Daughter, alone.
pub fn spares(w: &World, me: usize, other: usize) -> bool {
    w.all[me].job.is_some() && (w.all[other].hers || w.all[other].job.is_some())
}
enum Then { Go(P), Stay, Done(String), Fail(String) }

/// A quarter of a second of work. Where it wants to go next, which may be where it is.
pub fn work(w: &mut World, r: &Rules, i: usize, t: f64) -> Option<P> {
    let mut j = w.all[i].job.take()?;
    let (p, id) = (w.all[i].p, w.all[i].id);
    if t < j.rest { w.all[i].job = Some(j); return Some(p) }
    let step = j.steps[j.at].clone();
    let then = one(w, r, i, &mut j, &step, t);
    if matches!(then, Then::Done(_)) && !matches!(step, Step::Return { .. }) { j.worked = true }
    if matches!(then, Then::Fail(_)) { j.failed = true }
    let (text, go) = match then { Then::Go(g) => (None, g), Then::Stay => (None, p), Then::Done(x) => (Some(x), p), Then::Fail(x) => (Some(format!("could not {}: {x}", words(w, r, &step))), p) };
    if let Some(x) = text {
        let name = title(w, r, i);
        w.say("jobs", format!("{name} {x}."), id);
        j.at += 1;
        if j.at == j.steps.len() {
            (j.at, j.round) = (0, j.round.saturating_add(1));
            j.proved |= j.worked && !j.failed;
            if j.line() && j.worked && !j.failed { *w.today().rounds.entry(id).or_default() += 1 }
            j.failed = false;
            if j.rounds > 0 && j.round > j.rounds {
                w.all[i].job = Some(j);
                set_down(w, r, i);
                w.all[i].job = None;
                w.say("jobs", format!("{name} has finished its program."), id);
                return Some(p);
            }
        }
        // A round that came to nothing is not tried again at once.
        if j.at == 0 && !std::mem::take(&mut j.worked) { j.rest = t + 60.0 }
        begin(&mut j, t);
    }
    w.all[i].job = Some(j);
    Some(go)
}
fn one(w: &mut World, r: &Rules, i: usize, j: &mut Job, step: &Step, t: f64) -> Then {
    match step {
        Step::Collect { item, n } => collect(w, r, i, j, *item, *n, t),
        Step::Scout { toward, seconds } => scout(w, r, i, j, *toward, *seconds, t),
        Step::Refine { m, n } => refine(w, r, i, j, *m, *n, t),
        Step::Build { shape, size, m } => build(w, r, i, j, *shape, *size, *m, t),
        Step::Join { made } => join(w, r, i, j, *made, t),
        Step::Follow { who, seconds } => follow(w, r, i, j, who, *seconds, t),
        Step::Look { what } => look(w, r, i, j, what, t),
        Step::Return { to } => back(w, r, i, j, to, t),
        Step::Transfer { item, n, from, to } => transfer(w, r, i, j, *item, *n, from, to, t),
    }
}

// ---- errands: what a mind has an animal fetch and carry ----
#[derive(Clone, Copy, PartialEq)]
pub enum Errand { Search(f64), Collect(u16), Take(u16), Put }
/// How an errand stands: where it goes now, or whether it came to something. A search gives the place.
pub enum Got { On(Option<P>), Done(Option<P>), Not }
/// How much one of a species carries on an errand. Everyone can carry one thing.
pub fn holds(r: &Rules, sp: u8) -> u16 { r.jobs[sp as usize].load.max(1) }
/// A quarter of a second of an errand that began at `since`. `aim` is whom or what it is about, or empty.
pub fn errand(w: &mut World, r: &Rules, i: usize, what: Errand, aim: &str, since: f64, t: f64) -> Got {
    let p = w.all[i].p;
    if w.all[i].space { return Got::Not }
    let new = || Box::new(Job { steps: vec![Step::Return { to: Aim::Start }], at: 0, round: 1, rounds: 1, start: p, found: None, tired: false, worked: false, failed: false, proved: false, rest: -1.0, laid: None, load: vec![], stuff: vec![], now: Now::default() });
    let mut j = w.all[i].errand.take().unwrap_or_else(new);
    let mut ok = true;
    if j.rest != since {
        // Its first moment.
        match first(w, r, i, &j, what, aim) { Some(s) => { j.steps = vec![s]; begin(&mut j, t); j.rest = since } None => ok = false }
    }
    let got = if !ok { Got::Not } else {
        let step = j.steps[0].clone();
        let then = match (what, &step) { (Errand::Take(_), Step::Transfer { item, n, .. }) => pick(w, r, i, &mut j, *item, *n, t), _ => one(w, r, i, &mut j, &step, t) };
        match then {
            Then::Go(g) => Got::On(Some(g)),
            Then::Stay => Got::On(None),
            Then::Done(_) => { if what == Errand::Put { j.laid = Some(center(w.land(cell(w.all[i].p), true))) } Got::Done(j.found.filter(|_| matches!(what, Errand::Search(_)))) }
            Then::Fail(_) => Got::Not,
        }
    };
    w.all[i].errand = Some(j);
    got
}
fn first(w: &World, r: &Rules, i: usize, j: &Job, what: Errand, aim: &str) -> Option<Step> {
    let c = &w.all[i];
    let room = holds(r, c.sp).saturating_sub(j.weight());
    let some = |n: u16| if n == 0 { room } else { n.min(room) };
    let v = Value::from(aim);
    Some(match what {
        Errand::Search(_) => Step::Look { what: match (crate::system::zone_named(aim).filter(|z| (1..ROCK as usize).contains(z)), species_of(r, aim)) { (Some(z), _) => What::Zone(z as u8), (_, Some(k)) => What::Species(k), _ => What::Item(item_of(r, &v).ok()?) } },
        Errand::Collect(n) if room > 0 => Step::Collect { item: if aim.is_empty() { nearest(w, r, i)? } else { item_of(r, &v).ok().filter(|x| if let Item::Stuff(m) = x { r.matter.all[*m as usize].needs.is_empty() } else { true })? }, n: some(n) },
        Errand::Take(n) if room > 0 => Step::Transfer { item: if aim.is_empty() { None } else { Some(item_of(r, &v).ok()?) }, n: some(n), from: None, to: Aim::Start },
        Errand::Put if j.weight() > 0 => Step::Transfer { item: None, n: 0, from: None, to: if aim.is_empty() { Aim::Start } else { aim_of(w, r, &v).ok()? } },
        _ => return None,
    })
}
/// What it can collect nearest to it, when it was not told what. It looks outward from where it is, and stops at the first.
fn nearest(w: &World, r: &Rules, i: usize) -> Option<Item> {
    let grown: Vec<(u8, &crate::origin::Origin)> = r.origins.stuff.iter().enumerate().filter(|(m, o)| r.matter.all[*m].needs.is_empty() && o.collected && o.species.is_none() && o.heights.is_none() && o.liminal.is_none()).map(|(m, o)| (m as u8, o)).collect();
    let mut lies: Vec<(usize, Item)> = w.things.iter().filter(|x| x.0.wild && !x.1.space && x.0.parts.len() == 1).map(|x| (cell(x.1.p), Item::Base(x.0.parts[0].f))).collect();
    lies.extend(w.patches.iter().filter(|x| r.matter.all[x.m as usize].needs.is_empty()).map(|x| (x.cell, Item::Stuff(x.m))));
    let here = |c: usize| {
        (0..=if r.flies[w.all[i].sp as usize] { 0 } else { w.over(c) }).map(|k| center(c - k * N * N)).find_map(|p| lies.iter().find(|x| line(center(x.0), p) <= 1.1).map(|x| x.1).or_else(|| crate::matter::cube(p).filter(|&q| q / N / N >= TOP && line(center(q), p) <= 1.1)
            .find_map(|q| grown.iter().find(|(m, o)| crate::origin::fits(w, o, q) && left(w, r, place_key(q, *m as usize))).map(|x| Item::Stuff(x.0)))))
    };
    let (path, _) = way(w, r, i, &|c| here(c).is_some(), None)?;
    here(path[0] as usize)
}
/// It takes up what somebody put down, but not what it laid down itself where it takes things to.
fn pick(w: &mut World, r: &Rules, i: usize, j: &mut Job, item: Option<Item>, n: u16, t: f64) -> Then {
    let own = j.laid;
    let free = move |a: &At| !a.space && own.is_none_or(|o| line(o, a.p) > 2.0 * REACH);
    let base = |x: &Thing| !x.wild && match item { None => true, Some(Item::Base(f)) => x.parts.len() == 1 && x.parts[0].f == f, Some(Item::Stuff(_)) => false };
    let stuff = |m: u8| match item { None => true, Some(Item::Stuff(x)) => x == m, Some(Item::Base(_)) => false };
    let at = w.all[i].at();
    while j.now.got < n {
        if let Some(k) = w.things.iter().position(|x| free(&x.1) && w.hop_to(at, x.1) <= REACH && base(&x.0)) { j.load.push(w.things.remove(k).0) }
        else if let Some(k) = w.piles.iter().position(|x| free(&x.at) && w.hop_to(at, x.at) <= REACH && stuff(x.m)) { j.add(w.piles[k].m, 1); w.piles[k].n -= 1; w.piles.retain(|x| x.n > 0) }
        else { break }
        j.now.got += 1;
        j.now.path.clear();
    }
    if j.now.got >= n { return Then::Done("took it".into()) }
    if t >= j.now.next || j.now.path.is_empty() {
        j.now.next = t + 4.0;
        let spots: Vec<P> = w.things.iter().filter(|x| free(&x.1) && base(&x.0)).map(|x| x.1.p).chain(w.piles.iter().filter(|x| free(&x.at) && stuff(x.m)).map(|x| x.at.p)).collect();
        let mut good = vec![false; w.grid.len()];
        for q in &spots { for c in crate::matter::cube(*q).filter(|&c| line(center(c), *q) <= 1.1) { good[c] = true } }
        from_below(w, r, i, &mut good);
        if !r.flies[w.all[i].sp as usize] {
            // What is over its head it hops for, from the ground below.
            for c in TOP * N * N..good.len() { if good[c] && w.grid[c] < ROCK { let k = w.land(c, false); if k != c { good[c] = false; if (k - c) / (N * N) <= w.over(k) { good[k] = true } } } }
        }
        match if spots.is_empty() { None } else { way(w, r, i, &|c| good[c], None) } {
            Some((path, _)) => j.now.path = path,
            None if j.now.got > 0 => return Then::Done("took what there was".into()),
            None => return Then::Fail("nothing lies there".into()),
        }
    }
    walk(w, r, i, j, t).map_or_else(|| { j.now.next = 0.0; Then::Stay }, Then::Go)
}
/// What it carries for its mind goes to the ground where it is.
pub fn drop_errand(w: &mut World, i: usize) {
    let at = w.all[i].at();
    let Some(mut j) = w.all[i].errand.take() else { return };
    for x in std::mem::take(&mut j.load) { w.things.push((x, at)) }
    for (m, n) in std::mem::take(&mut j.stuff) { pile(w, m, n, at) }
}
/// What it carries for its mind, in words.
pub fn bag(r: &Rules, c: &Creature) -> Vec<String> {
    c.errand.iter().flat_map(|j| j.load.iter().map(|x| x.title(&r.kinds).to_string()).chain(j.stuff.iter().map(|x| many(x.1, &r.matter.all[x.0 as usize].name)))).collect()
}
fn load_of(w: &World, r: &Rules, i: usize) -> u16 { r.jobs[w.all[i].sp as usize].load }
/// Take the load to the place it returns to, and put it down there.
fn deliver(w: &mut World, r: &Rules, i: usize, j: &mut Job, to: &Aim, t: f64) -> Result<(String, bool), Then> {
    let Some(end) = where_is(w, to, j, i) else {
        // Whoever it was going to is not on this map now, so it goes where it began.
        return if *to == Aim::Start { Err(Then::Stay) } else { deliver(w, r, i, j, &Aim::Start, t) };
    };
    if let Some(g) = go(w, r, i, j, end, 1.0, t) { return Err(Then::Go(g)) }
    let what: Vec<String> = j.load.iter().map(|x| x.title(&r.kinds).to_string()).chain(j.stuff.iter().map(|x| many(x.1, &r.matter.all[x.0 as usize].name))).collect();
    let (load, stuff, own) = (std::mem::take(&mut j.load), std::mem::take(&mut j.stuff), j.line());
    let at = w.all[i].at();
    let hand = *to == Aim::Daughter && w.her.at().is_some_and(|a| w.hop_to(at, a) <= REACH);
    // Another animal at work takes what it has room for. The rest is laid down beside it.
    let other = whom(w, to, i).filter(|&k| w.all[k].job.is_some() && w.hop_to(at, w.all[k].at()) <= REACH);
    let room = |w: &World| other.filter(|&k| w.all[k].job.as_ref().is_some_and(|o| o.weight() < load_of(w, r, k)));
    for mut x in load {
        x.by_line |= own;
        if hand { crate::things::task_done(w, &x); w.her.bag.push(x) }
        else if let Some(k) = room(w) { w.all[k].job.as_mut().unwrap().load.push(x) }
        else { w.things.push((x, at)) }
    }
    for (m, n) in stuff { for _ in 0..n {
        if hand { crate::matter::add(w, m, 1) }
        else if let Some(k) = room(w) { w.all[k].job.as_mut().unwrap().add(m, 1) }
        else { pile_by(w, m, 1, at, own) }
    } }
    Ok((what.join(" and "), dist(at, At { space: false, p: end }) <= REACH))
}
/// The creature a job is about, if it is about one.
fn whom(w: &World, a: &Aim, i: usize) -> Option<usize> {
    match a {
        Aim::Creature(id) => w.at(*id).filter(|&k| !w.all[k].space && w.all[k].iron > 0),
        Aim::Species(s) => (0..w.all.len()).filter(|&k| { let c = &w.all[k]; c.sp == *s && !c.space && c.iron > 0 && k != i }).min_by(|&a, &b| line(w.all[a].p, w.all[i].p).total_cmp(&line(w.all[b].p, w.all[i].p))),
        _ => None,
    }
}
/// Bring things from one animal or place to another, as many times as its load needs.
#[allow(clippy::too_many_arguments)]
fn transfer(w: &mut World, r: &Rules, i: usize, j: &mut Job, item: Option<Item>, n: u16, from: &Option<Aim>, to: &Aim, t: f64) -> Then {
    let goods = item.map_or("goods".into(), |x| named(r, &What::Item(x)));
    let Some(from) = from else {
        if j.weight() == 0 { return Then::Fail("it carries nothing".into()) }
        return match deliver(w, r, i, j, to, t) { Err(x) => x, Ok((what, true)) => Then::Done(format!("has handed over {what} to {}", aimed(w, r, to))), Ok((what, false)) => Then::Done(format!("left {what} as near to {} as it can get, {}", aimed(w, r, to), crate::speech::from_start(w, w.all[i].at()))) };
    };
    let most = if n == 0 { u16::MAX } else { n };
    if j.now.haul {
        return match deliver(w, r, i, j, to, t) { Err(x) => x, Ok((_, near)) => { j.now.haul = false; j.now.short |= !near; j.now.path.clear(); Then::Stay } };
    }
    let done = |w: &World, j: &Job| Then::Done(format!("has taken {} {goods} {} {}", j.now.got, if j.now.short { "as near as it can get to" } else { "to" }, aimed(w, r, to)));
    if j.now.got >= most { return done(w, j) }
    // What it had with it already goes along, so that it has room.
    if j.weight() >= load_of(w, r, i) { j.now.haul = true; return Then::Stay }
    let Some(start) = where_is(w, from, j, i) else { return Then::Fail(format!("{} is not on this map", aimed(w, r, from))) };
    // When the two are beside each other, what lies there is there already, unless somebody has room to take it up.
    let beside = where_is(w, to, j, i).is_some_and(|q| line(q, start) <= 2.0 * REACH);
    let takes = |w: &World| *to == Aim::Daughter || { whom(w, to, i).is_some_and(|k| w.all[k].job.as_ref().is_some_and(|o| o.weight() < load_of(w, r, k))) };
    if beside && whom(w, from, i).is_none() && j.now.got == 0 && !takes(w) { return Then::Fail("it would take things to where they are".into()) }
    if let Some(g) = go(w, r, i, j, start, 1.0, t) { return Then::Go(g) }
    let at = w.all[i].at();
    if w.hop_to(at, At { space: false, p: start }) > REACH + 0.5 { return Then::Fail(format!("it cannot get to {}", aimed(w, r, from))) }
    let giver = whom(w, from, i).filter(|&k| w.all[k].job.is_some() && w.hop_to(at, w.all[k].at()) <= REACH);
    let base = |x: &Thing| match item { None => true, Some(Item::Base(f)) => x.parts.len() == 1 && x.parts[0].f == f, Some(Item::Stuff(_)) => false };
    let stuff = |m: u8| match item { None => true, Some(Item::Stuff(x)) => x == m, Some(Item::Base(_)) => false };
    let mut took = 0;
    while j.weight() < load_of(w, r, i) && j.now.got + took < most {
        let own = giver.and_then(|k| w.all[k].job.as_mut());
        if let Some(o) = own {
            if let Some(k) = o.load.iter().position(&base) { j.load.push(o.load.remove(k)); took += 1; continue }
            if let Some(k) = o.stuff.iter().position(|x| stuff(x.0) && x.1 > 0) { let m = o.stuff[k].0; o.stuff[k].1 -= 1; o.stuff.retain(|x| x.1 > 0); j.add(m, 1); took += 1; continue }
        }
        if beside && (took > 0 || !takes(w)) { break } // one at a time
        // Only what somebody put down: what turned up by itself is for collecting.
        if let Some(k) = w.things.iter().position(|x| !x.0.wild && w.hop_to(at, x.1) <= REACH && base(&x.0)) { j.load.push(w.things.remove(k).0); took += 1; continue }
        if let Some(k) = w.piles.iter().position(|x| w.hop_to(at, x.at) <= REACH && stuff(x.m)) { j.add(w.piles[k].m, 1); w.piles[k].n -= 1; w.piles.retain(|x| x.n > 0); took += 1; continue }
        break;
    }
    j.now.got += took;
    if took > 0 { j.now.lack = None; j.now.haul = beside || j.weight() >= load_of(w, r, i) || j.now.got >= most; return Then::Stay }
    if j.weight() > 0 { j.now.haul = true; return Then::Stay } // there is no more, so it takes what it has
    if n == 0 && j.now.got > 0 { return done(w, j) }
    if t > *j.now.lack.get_or_insert(t) + WAITS { return Then::Fail(format!("it waited ten minutes, and {} of {n} {goods} came", j.now.got)) }
    Then::Stay
}
fn collect(w: &mut World, r: &Rules, i: usize, j: &mut Job, item: Item, n: u16, t: f64) -> Then {
    let name = match item { Item::Base(f) => &r.kinds.base[f as usize].name, Item::Stuff(m) => &r.matter.all[m as usize].name };
    if j.now.got >= n { return Then::Done(format!("has collected {n} {name}")) }
    if j.now.haul || j.weight() >= load_of(w, r, i).max(1) {
        j.now.haul = true;
        let home = j.home();
        return match deliver(w, r, i, j, &home, t) { Err(x) => x, Ok(_) => { j.now.haul = false; j.now.path.clear(); Then::Stay } };
    }
    let id = w.all[i].id;
    let (secs, cost) = match item { Item::Base(_) => (r.origins.seconds, r.origins.energy), Item::Stuff(_) => (r.matter.grind_seconds, r.matter.grind_energy) };
    if let Some(until) = j.now.busy {
        let Some(from) = tall(w, r, i).into_iter().find_map(|p| in_reach(p, &sources_by(w, r, item, t, id, Some(p)))) else { j.now.busy = None; return Then::Stay };
        if let Source::Creature(c) = from { if let Some(c) = w.get(c) { c.still = t + 0.4 } }
        if t < until { return Then::Stay }
        j.now.busy = None;
        if !pay(w, i, j, cost) { return Then::Stay }
        let x = draw(w, r, item, from, t);
        match (x, item) { (Some(x), _) => j.load.push(x), (None, Item::Stuff(m)) => j.add(m, 1), _ => {} }
        j.now.got += 1;
        if j.line() { w.today().add(name) }
        return Then::Stay;
    }
    if t >= j.now.next || j.now.path.is_empty() {
        j.now.next = t + 4.0;
        let list = sources(w, r, item, t, id);
        if tall(w, r, i).into_iter().any(|p| in_reach(p, &list).is_some()) && goes(r, w.all[i].sp, w.zone(w.all[i].at())) {
            j.now.path.clear();
            j.now.busy = Some(t + secs);
            return Then::Stay;
        }
        let mut good = vec![false; w.grid.len()];
        for (q, _) in &list { for c in crate::matter::cube(*q).filter(|&c| line(center(c), *q) <= 1.1) { good[c] = true } }
        from_below(w, r, i, &mut good);
        if !r.flies[w.all[i].sp as usize] {
            // What is over its head it hops for, from the ground below.
            for c in TOP * N * N..good.len() { if good[c] && w.grid[c] < ROCK { let k = w.land(c, false); if k != c { good[c] = false; if (k - c) / (N * N) <= w.over(k) { good[k] = true } } } }
        }
        match way(w, r, i, &|c| good[c], None) {
            Some((path, _)) => j.now.path = path,
            None => return Then::Fail(format!("{} of {n} collected, and there is no more {name} it can reach for now", j.now.got)),
        }
    }
    walk(w, r, i, j, t).map_or_else(|| { j.now.next = 0.0; Then::Stay }, Then::Go)
}
/// The next part of the map it has not been to. None when it has been everywhere it can go.
fn roam(w: &World, r: &Rules, i: usize, j: &mut Job, toward: Option<[f32; 2]>, t: f64) -> Option<P> {
    let part = |p: P| p[1] as usize / PATCH * (N / PATCH) + p[0] as usize / PATCH;
    let p = w.all[i].p;
    j.now.been |= 1 << part(p);
    if let Some(a) = j.now.aim { if j.now.been >> part(a) & 1 == 0 { if let Some(g) = go(w, r, i, j, a, 1.0, t) { return Some(g) } } j.now.been |= 1 << part(a); j.now.aim = None }
    j.now.path.clear();
    let (been, s) = (j.now.been, j.start);
    // From the surface nobody goes down into the caves to look round.
    let deep = |p: P| crate::living::cave(w.airless, &w.grid, cell(p));
    let good = |c: usize| { let q = center(c); let d = [q[0] - s[0], q[1] - s[1]]; been >> part(q) & 1 == 0 && (deep(p) || !deep(q))
        && (q[0] % PATCH as f32 - 4.0).abs() < 2.0 && (q[1] % PATCH as f32 - 4.0).abs() < 2.0 // well inside it
        && toward.is_none_or(|v| (d[0] * v[0] + d[1] * v[1]) >= 0.64 * d[0].hypot(d[1])) };
    let (path, _) = way(w, r, i, &good, None)?;
    let end = center(path[0] as usize);
    (j.now.aim, j.now.to, j.now.path) = (Some(end), end, path);
    Some(walk(w, r, i, j, t).unwrap_or(p))
}
fn scout(w: &mut World, r: &Rules, i: usize, j: &mut Job, toward: Option<[f32; 2]>, seconds: f64, t: f64) -> Then {
    let (p, far, me) = (w.all[i].p, range(&w.all[i]), w.all[i].id);
    if t >= j.now.next {
        j.now.next = t + 1.0;
        for c in w.all.iter().filter(|c| !c.space && c.iron > 0 && c.id != me && !c.hers && line(c.p, p) <= far) {
            match j.now.seen.iter_mut().find(|x| x.0 == c.id) { Some(x) => x.2 = c.p, None => if j.now.seen.len() < 60 { j.now.seen.push((c.id, c.sp, c.p)) } }
        }
    }
    let next = if t < j.now.since + seconds { roam(w, r, i, j, toward, t) } else { None };
    if let Some(g) = next { return Then::Go(g) }
    // What it saw, Daughter now knows.
    let mut kinds: Vec<(u8, u32)> = vec![];
    for &(id, sp, q) in &j.now.seen {
        w.her.known.insert(id, (At { space: false, p: q }, t));
        match kinds.iter_mut().find(|k| k.0 == sp) { Some(k) => k.1 += 1, None => kinds.push((sp, 1)) }
    }
    kinds.sort_by_key(|k| std::cmp::Reverse(k.1));
    let mut list: Vec<String> = kinds.iter().take(6).map(|k| format!("{} {}", k.1, r.species[k.0 as usize].name.to_lowercase())).collect();
    if let Some(m) = w.mark.filter(|m| j.now.been >> (m.1[1] as usize / PATCH * (N / PATCH) + m.1[0] as usize / PATCH) & 1 == 1) { list.push(format!("the {} ({})", r.planets.marks[m.0 as usize], crate::speech::from_start(w, At { space: false, p: m.1 }))) }
    Then::Done(format!("has scouted {} part{} of the map. It saw {}", j.now.been.count_ones(), if j.now.been.count_ones() == 1 { "" } else { "s" }, if list.is_empty() { "nobody".into() } else { list.join(", ") }))
}
fn look(w: &mut World, r: &Rules, i: usize, j: &mut Job, what: &What, t: f64) -> Then {
    let (p, far, me) = (w.all[i].p, range(&w.all[i]), w.all[i].id);
    if t >= j.now.next {
        j.now.next = t + 1.0;
        let list: Vec<P> = match what {
            What::Item(x) => sources(w, r, *x, t, me).into_iter().map(|x| x.0).collect(),
            What::Species(s) => w.all.iter().filter(|c| c.sp == *s && c.id != me && !c.space && c.iron > 0).map(|c| c.p).collect(),
            What::Zone(z) => (TOP * N * N..w.grid.len()).filter(|&c| w.grid[c] == *z).map(center).collect(),
        };
        if let Some(q) = list.into_iter().filter(|q| line(*q, p) <= far).min_by(|a, b| line(*a, p).total_cmp(&line(*b, p))) {
            j.found = Some(q);
            let at = At { space: false, p: q };
            if let What::Species(s) = what { if let Some(c) = w.all.iter().find(|c| c.sp == *s && c.p == q) { w.her.known.insert(c.id, (at, t)); } }
            return Then::Done(format!("found {}: {}", named(r, what), crate::speech::from_start(w, at)));
        }
    }
    roam(w, r, i, j, None, t).map_or_else(|| Then::Fail(format!("it has been everywhere it can go and found no {}", named(r, what))), Then::Go)
}
fn follow(w: &mut World, r: &Rules, i: usize, j: &mut Job, who: &Aim, seconds: f64, t: f64) -> Then {
    // A species is one creature of it from the first moment on.
    if let (Aim::Species(s), 0) = (who, j.now.got) {
        let p = w.all[i].p;
        let Some(c) = w.all.iter().filter(|c| c.sp == *s && !c.space && c.iron > 0 && c.id != w.all[i].id).min_by(|a, b| line(a.p, p).total_cmp(&line(b.p, p))) else { return Then::Fail("there is none on this map".into()) };
        j.now.seen = vec![(c.id, c.sp, c.p)];
    }
    j.now.got = 1;
    let aim = j.now.seen.first().map_or(who.clone(), |x| Aim::Creature(x.0));
    let name = match &aim { Aim::Daughter => "Daughter".into(), Aim::Creature(id) => w.at(*id).map_or("it".into(), |k| title(w, r, k)), _ => "it".into() };
    let at = where_is(w, &aim, j, i);
    let last = at.or(j.found).map_or("it never saw where to".into(), |p| crate::speech::from_start(w, At { space: false, p }));
    if t >= j.now.since + seconds { return Then::Done(format!("followed {name} for {seconds:.0} seconds, last {last}")) }
    match at {
        Some(q) if line(q, w.all[i].p) <= 16.0 || j.found.is_none() => { j.found = Some(q); if line(q, w.all[i].p) <= 16.0 { j.now.lack = None } else { j.now.lack.get_or_insert(t); } go(w, r, i, j, q, 3.0, t).map_or(Then::Stay, Then::Go) }
        _ => {
            if t > *j.now.lack.get_or_insert(t) + 60.0 { return Then::Fail(format!("it lost {name}, last {last}")) }
            match j.found { Some(q) => go(w, r, i, j, q, 3.0, t).map_or(Then::Stay, Then::Go), None => Then::Stay }
        }
    }
}
fn back(w: &mut World, r: &Rules, i: usize, j: &mut Job, to: &Aim, t: f64) -> Then {
    let gone = where_is(w, to, j, i).is_none();
    match deliver(w, r, i, j, to, t) {
        Err(x) => x,
        Ok((what, near)) => Then::Done(format!("is back{}{}", if !near { ", as near as it can get" } else if gone { ", where it began, because it could not find whom to go to" } else { "" }, if what.is_empty() { String::new() } else { format!(" and brought {what}") })),
    }
}

// ---- making ----
/// Parts of a material it has with it or within its reach.
fn at_hand(w: &World, j: &Job, m: u8, at: At) -> u16 {
    j.has(m) + w.piles.iter().filter(|p| p.m == m && dist(p.at, at) <= SPREAD).map(|p| p.n).sum::<u16>()
}
fn use_up(w: &mut World, j: &mut Job, m: u8, mut n: u16, at: At) {
    if let Some(x) = j.stuff.iter_mut().find(|x| x.0 == m) { let k = n.min(x.1); x.1 -= k; n -= k }
    j.stuff.retain(|x| x.1 > 0);
    for p in w.piles.iter_mut().filter(|p| p.m == m && dist(p.at, at) <= SPREAD) { let k = n.min(p.n); p.n -= k; n -= k }
    w.piles.retain(|p| p.n > 0);
}
/// It keeps what it made if it can carry it, and puts it down if not.
fn keep(w: &mut World, r: &Rules, i: usize, j: &mut Job, m: u8, at: At) { if j.weight() < load_of(w, r, i) { j.add(m, 1) } else { pile_by(w, m, 1, at, j.line()) } }
/// Where the parts lie: it goes there. While something is missing it waits near the place it brings things to.
fn bench(w: &World, r: &Rules, i: usize, j: &mut Job, spots: Vec<P>, enough: &dyn Fn(&Job, At) -> bool, lack: String, t: f64) -> Then {
    let (at, fixed) = (w.all[i].at(), !w.all[i].g.moves());
    let home = where_is(w, &j.home(), j, i).unwrap_or(j.start);
    if t > *j.now.lack.get_or_insert(t) + WAITS { return Then::Fail(format!("it waited ten minutes and still needs {lack}")) }
    if fixed { return Then::Stay }
    let near = |a: &P| line(*a, at.p).min(line(*a, home));
    let best = spots.into_iter().filter(|p| near(p) <= SITE).max_by(|a, b| { let k = |p: &P| (enough(j, At { space: false, p: *p }), -near(p)); k(a).partial_cmp(&k(b)).unwrap() });
    let to = best.unwrap_or(home);
    go(w, r, i, j, to, 1.0, t).map_or(Then::Stay, Then::Go)
}
fn refine(w: &mut World, r: &Rules, i: usize, j: &mut Job, m: u8, n: u16, t: f64) -> Then {
    let k = &r.matter.all[m as usize];
    if j.now.got >= n { return Then::Done(format!("has refined {}", many(n, &k.name))) }
    let at = w.all[i].at();
    let enough = |w: &World, j: &Job, at: At| k.needs.iter().all(|x| at_hand(w, j, x.0, at) >= x.1);
    if !enough(w, j, at) {
        (j.now.busy, j.now.paid) = (None, 0);
        let lack = k.needs.iter().filter(|x| at_hand(w, j, x.0, at) < x.1).map(|x| many(x.1 - at_hand(w, j, x.0, at), &r.matter.all[x.0 as usize].name)).collect::<Vec<_>>().join(" and ");
        let spots = w.piles.iter().filter(|p| !p.at.space && k.needs.iter().any(|x| x.0 == p.m)).map(|p| p.at.p).collect();
        return bench(w, r, i, j, spots, &|j, at| enough(w, j, at), lack, t);
    }
    j.now.lack = None;
    // A small body pays in parts, and eats in between.
    let parts = (k.energy / (r.energy.diets[w.all[i].sp as usize].store * 0.5)).ceil().max(1.0) as u16;
    match j.now.busy {
        Some(until) if t < until => Then::Stay,
        Some(_) if j.now.paid >= parts => {
            for &(x, c) in &k.needs { use_up(w, j, x, c, at) }
            keep(w, r, i, j, m, at);
            (j.now.busy, j.now.paid) = (None, 0);
            j.now.got += 1;
            if j.line() { w.today().add(&k.name) }
            Then::Stay
        }
        _ => {
            if pay(w, i, j, k.energy / parts as f32) { j.now.paid += 1; j.now.busy = Some(t + k.seconds / parts as f64) }
            Then::Stay
        }
    }
}
/// The cells of a building beside the place it began at, lowest first.
fn plan(shape: Shape, size: u8, at: P) -> Vec<usize> {
    let (n, p) = (size as i32, at.map(|x| x.floor() + 0.5));
    let mut out: Vec<[i32; 3]> = vec![];
    let mid = n / 2;
    match shape {
        Shape::Tower => out.extend((0..n).map(|k| [1, 0, -k])),
        Shape::Wall => for up in 0..2 { out.extend((0..n).map(|k| [k - mid, 1, -up])) },
        Shape::Floor => for a in 0..n { out.extend((0..n).map(|b| [a - mid, b - mid, 1])) },
        // A ring keeps one gap, so that nobody is shut in.
        Shape::Ring => for a in 0..n { out.extend((0..n).filter(|&b| (a == 0 || b == 0 || a == n - 1 || b == n - 1) && (a, b) != (n - 1, mid)).map(|b| [a - mid, b - mid, 0])) },
    }
    out.into_iter().map(|d| [0, 1, 2].map(|k| p[k] + d[k] as f32)).filter(|&q| inside(q) && q[2] >= TOP as f32).map(cell).collect()
}
fn build(w: &mut World, r: &Rules, i: usize, j: &mut Job, shape: Shape, size: u8, m: u8, t: f64) -> Then {
    let name = &r.matter.all[m as usize].name;
    let at = w.all[i].at();
    let site = *j.now.site.get_or_insert(at.p);
    let fixed = !w.all[i].g.moves();
    let todo = plan(shape, size, site).into_iter().find(|&c| w.grid[c] < ROCK && !j.now.skip.contains(&(c as u32)) && (!fixed || line(center(c), at.p) <= REACH));
    let Some(c) = todo else {
        return if j.now.got == 0 { Then::Fail("there is no empty cell to build in here".into()) } else { Then::Done(format!("has built a {} of {} blocks of {name}, {}", shaped(shape), j.now.got, crate::speech::from_start(w, At { space: false, p: site }))) };
    };
    if let Some(until) = j.now.busy {
        if t < until { return Then::Stay }
        j.now.busy = None;
        let taken = w.all.iter().any(|x| !x.space && cell(x.p) == c) || w.things.iter().any(|x| !x.1.space && cell(x.1.p) == c) || (w.her.realm == Realm::Map && cell(w.her.p) == c) || w.portals.iter().any(|p| p.front.contains(&c));
        if taken || line(center(c), at.p) > REACH + 0.25 {
            j.now.paid += 1; // somebody stands there; after a few tries it leaves that cell out
            if j.now.paid > 5 { j.now.skip.push(c as u32); j.now.paid = 0 }
            return Then::Stay;
        }
        if at_hand(w, j, m, at) == 0 || !pay(w, i, j, BLOCK.1) { return Then::Stay }
        use_up(w, j, m, 1, at);
        w.blocks.insert(c, Block { m, blows: r.matter.all[m as usize].blows, was: w.grid[c] });
        w.grid[c] = BUILT;
        (j.now.got, j.now.paid) = (j.now.got + 1, 0);
        j.now.path.clear();
        return Then::Stay;
    }
    if at_hand(w, j, m, at) == 0 {
        // It fetches as much as it can carry from the nearest pile.
        let near = w.piles.iter().filter(|p| p.m == m && !p.at.space && line(p.at.p, site) <= SITE).min_by(|a, b| line(a.at.p, at.p).total_cmp(&line(b.at.p, at.p))).map(|p| p.at.p);
        return bench(w, r, i, j, near.into_iter().collect(), &|_, _| true, format!("more {name}"), t);
    }
    j.now.lack = None;
    if !fixed {
        let room = load_of(w, r, i).saturating_sub(j.weight()).min(at_hand(w, j, m, at) - j.has(m));
        if j.has(m) == 0 && room > 0 { use_up(w, j, m, room, at); j.add(m, room) }
        let q = center(c);
        if line(q, at.p) > REACH || cell(at.p) == c {
            if j.now.path.is_empty() || line(j.now.to, q) > 0.1 {
                j.now.to = q;
                match way(w, r, i, &|x| x != c && line(center(x), q) <= 1.1, None) { Some(x) => j.now.path = x.0, None => { j.now.skip.push(c as u32); return Then::Stay } }
            }
            if let Some(g) = walk(w, r, i, j, t) { return Then::Go(g) }
        }
    }
    j.now.busy = Some(t + BLOCK.0);
    Then::Stay
}
fn join(w: &mut World, r: &Rules, i: usize, j: &mut Job, made: u8, t: f64) -> Then {
    let k = &r.kinds.made[made as usize];
    let at = w.all[i].at();
    // Which carried or lying things would go into it, one for each part.
    let pick = |w: &World, j: &Job, at: At| -> (Vec<u32>, Vec<u8>) {
        let (mut ids, mut lack) = (vec![], vec![]);
        for &f in &k.parts {
            let one = |x: &Thing| x.parts.len() == 1 && x.parts[0].f == f && x.made.is_none() && x.book == 0 && !ids.contains(&x.id);
            match j.load.iter().find(|x| one(x)).or(w.things.iter().filter(|x| w.hop_to(at, x.1) <= REACH).map(|x| &x.0).find(|x| one(x))) { Some(x) => ids.push(x.id), None => lack.push(f) }
        }
        (ids, lack)
    };
    let (ids, lack) = pick(w, j, at);
    if !lack.is_empty() {
        j.now.busy = None;
        let need = lack.iter().map(|&f| r.kinds.base[f as usize].name.as_str()).collect::<Vec<_>>().join(" and ");
        let spots = w.things.iter().filter(|x| !x.1.space && x.0.parts.len() == 1 && lack.contains(&x.0.parts[0].f)).map(|x| x.1.p).collect();
        return bench(w, r, i, j, spots, &|j, at| pick(w, j, at).1.is_empty(), need, t);
    }
    j.now.lack = None;
    let Some(until) = j.now.busy else { j.now.busy = Some(t + JOIN.0); return Then::Stay };
    if t < until { return Then::Stay }
    j.now.busy = None;
    if !pay(w, i, j, JOIN.1) { return Then::Stay }
    let mut parts = vec![];
    for id in ids {
        let x = match j.load.iter().position(|x| x.id == id) { Some(k) => j.load.remove(k), None => { let k = w.things.iter().position(|x| x.0.id == id).unwrap(); let mut x = w.things.remove(k).0; crate::origin::taken(w, r, &mut x); x } };
        parts.extend(x.parts);
    }
    let x = Thing { parts, made: Some(made), by_line: j.line(), ..r.kinds.fresh(0) };
    if j.line() { w.today().add(&k.name) }
    if j.weight() < load_of(w, r, i) { j.load.push(x) } else { w.things.push((x, at)) }
    Then::Done(format!("has built a {}", k.name))
}

// ---- in words ----
fn shaped(s: Shape) -> &'static str { match s { Shape::Wall => "wall", Shape::Ring => "ring", Shape::Floor => "floor", Shape::Tower => "tower" } }
fn named(r: &Rules, x: &What) -> String {
    match x { What::Item(Item::Base(f)) => r.kinds.base[*f as usize].name.clone(), What::Item(Item::Stuff(m)) => r.matter.all[*m as usize].name.clone(), What::Species(s) => r.species[*s as usize].name.to_lowercase(), What::Zone(z) => ZONES[*z as usize].to_lowercase() }
}
fn aimed(w: &World, r: &Rules, a: &Aim) -> String {
    match a { Aim::Start => "where it began".into(), Aim::Daughter => "Daughter".into(), Aim::Found => "what it found".into(), Aim::Spot(n) => n.clone(), Aim::Species(s) => format!("the nearest {}", r.species[*s as usize].name.to_lowercase()), Aim::Creature(id) => w.at(*id).map_or("one that is gone".into(), |i| title(w, r, i)) }
}
fn words(w: &World, r: &Rules, s: &Step) -> String {
    match s {
        Step::Collect { item, n } => format!("collect {n} {}", named(r, &What::Item(*item))),
        Step::Scout { toward, seconds } => format!("scout {} for {seconds:.0} seconds", match toward { None => "all around", Some([x, _]) if *x > 0.5 => "east", Some([x, _]) if *x < -0.5 => "west", Some([_, y]) if *y > 0.0 => "south", _ => "north" }),
        Step::Refine { m, n } => format!("refine {n} {}", r.matter.all[*m as usize].name),
        Step::Build { shape, size, m } => format!("build a {} of {}, size {size}", shaped(*shape), r.matter.all[*m as usize].name),
        Step::Join { made } => format!("build a {}", r.kinds.made[*made as usize].name),
        Step::Follow { who, seconds } => format!("follow {} for {seconds:.0} seconds", aimed(w, r, who)),
        Step::Look { what } => format!("look for {}", named(r, what)),
        Step::Return { to } => format!("return to {}", aimed(w, r, to)),
        Step::Transfer { item, n, from, to } => format!("transfer {}{}{} to {}", if *n > 0 { format!("{n} ") } else { String::new() }, item.map_or("what there is".into(), |x| named(r, &What::Item(x))), from.as_ref().map_or(String::new(), |f| format!(" from {}", aimed(w, r, f))), aimed(w, r, to)),
    }
}
/// The animals at work, for the page and for Daughter.
pub fn show(w: &World, r: &Rules) -> Value {
    let t = w.time();
    w.all.iter().enumerate().filter_map(|(i, c)| c.job.as_ref().map(|j| json!({
        "id": c.id, "species": r.species[c.sp as usize].name, "p": c.p, "zone": ZONES[w.zone(c.at()) as usize], "sees": range(c), "scouting": matches!(j.steps[j.at], Step::Scout { .. }), "at": place(c.at()), "say_where": crate::speech::from_start(w, c.at()),
        "steps": j.steps.iter().map(|s| words(w, r, s)).collect::<Vec<_>>(), "step": j.at, "round": j.round, "rounds": j.rounds, "line": j.line(), "proved": j.proved, "got": j.now.got,
        "state": if c.hers { "Daughter is in this body" } else if j.tired { "eating" } else if t < j.rest { "resting before the next round" } else if j.now.haul { "bringing its load" } else if j.now.lack.is_some() && !matches!(j.steps[j.at], Step::Follow { .. }) { "waiting for parts" } else { "working" },
        "carries": j.load.iter().map(|x| x.title(&r.kinds).to_string()).chain(j.stuff.iter().map(|x| format!("{} {}", x.1, r.matter.all[x.0 as usize].name))).collect::<Vec<_>>(),
    })).map(|v| { let _ = i; v })).collect()
}
pub fn piles(w: &World, r: &Rules) -> Value {
    w.piles.iter().map(|p| json!({"name": r.matter.all[p.m as usize].name, "m": p.m, "portions": p.n, "by_lines": p.l.min(p.n), "space": p.at.space, "p": p.at.p, "in_reach": w.her.at().is_some_and(|a| dist(a, p.at) <= REACH), "say_where": crate::speech::from_start(w, p.at)})).collect()
}
/// What a species can be told, for the field guide.
pub fn can(r: &Rules, sp: usize) -> Value {
    let c = &r.jobs[sp];
    if c.jobs.is_empty() || r.home[sp] == 0 { return Value::Null }
    json!({"jobs": c.jobs, "refines": c.refines.iter().map(|m| &r.matter.all[*m as usize].name).collect::<Vec<_>>(), "load": c.load})
}
