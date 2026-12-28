//! Daughter: her four attributes, what she knows, and the checked actions a
//! plan may use. A model writes the plan; everything that happens is decided here.
use crate::energy::Fuel;
use crate::genetics::*;
use crate::world::*;
use crate::matter::{self, Name};
use crate::things::{self, Boost, Stand, Thing};
use serde_json::{json, Map, Value};
use std::collections::{BTreeMap, BTreeSet, VecDeque};

#[derive(Clone, Copy, PartialEq, Debug)]
#[derive(serde::Serialize, serde::Deserialize)]
pub enum Realm {
    Map,
    Space,
    Liminal(u8),
}

/// Where she is being taken: world, star and body, and the point there, or its shore.
pub struct Travel {
    pub to: (u32, u8, u8),
    pub section: Option<u8>, // none is the one she was in last
    pub p: Option<P>,
}

#[derive(serde::Serialize, serde::Deserialize)]
pub struct Daughter {
    #[serde(skip)]
    pub here: bool, // she is in this world; every other world keeps an empty place for her
    pub lived: f64, // seconds of her life, wherever she was
    pub realm: Realm,
    pub p: P,       // x, y, depth on the map; star, body, orbit height in Space
    pub orbit: f32, // her speed around the body, in Space
    #[serde(default)]
    pub turned: f64, // how far she has gone round the body, in radians
    pub over: P,    // the last place on the map, for coming back down
    pub v: Vec<f32>, // her address in a Liminal space
    pub back: Option<(Realm, P, f32)>, // where she went in
    #[serde(skip)]
    pub fall: f32, // cells a second downward on the map, below 0 on her way up
    #[serde(default)]
    pub spent: f32, // seconds she has held her breath
    #[serde(default)]
    pub dry: Option<Stand>, // where she could last breathe and stand
    #[serde(skip)]
    pub for_air: bool, // on her way up to breathe
    #[serde(skip)]
    pub gasped: f64, // when her breath last ran out
    #[serde(skip)]
    pub holds: bool, // she hangs on to a rock face or a trunk
    #[serde(skip)]
    pub hall: Option<crate::hall::Hall>, // the Liminal space as a building; p is where she stands in it
    pub doors: BTreeSet<(u8, u8)>, // doors she has found
    #[serde(skip)]
    pub travel: Option<Travel>, // set when she leaves this place for another
    pub projection: f32,
    pub speed: f32,
    pub channels: u8,
    pub skill: f32,
    pub retina: u8, // her picture is 8 times this many dots across, and down
    pub vision: f32, // cells she sees in full detail
    pub body: Option<u32>,
    pub fuel: Fuel, // her own, which waits while she is in a body
    pub known: BTreeMap<u32, (At, f64)>, // creatures she has sensed, where and when
    pub learned: u16,
    pub log: crate::log::Log, // every kind of thing she has met
    #[serde(deserialize_with = "crate::genetics::up_to_max")]
    pub obs: [VecDeque<(f64, f32, u32)>; MAX], // last 64 observations per sense of her body
    #[serde(skip)]
    pub plan: VecDeque<Value>,
    #[serde(skip)]
    pub drive: [f32; 3], // where the keys push her, at most 1 each way; used only when she has no plan
    pub bag: Vec<Thing>,
    pub stash: Vec<(u8, Vec<f32>, Thing)>, // what she put down in Liminal spaces, by space and address
    pub found: BTreeSet<u32>, // things she knows of on this map
    pub boosts: Vec<Boost>,
    pub guard: u32,       // blows that will do nothing
    pub rolls: u8,        // tries at her next chance
    pub sure: Vec<(u32, u32)>, // creatures that will follow, and how many more commands
    pub follower: Option<u32>, // the last that did
    pub wide: bool,       // her next command goes out on every channel
    pub free: bool,       // it costs no energy
    pub free_write: bool,
    pub task: Option<u8>, // a fundamental to find
    pub gate: Option<Stand>, // where she last crossed
    pub mark: Option<Stand>,
    pub visited: Vec<(u32, u8, u8)>,
    pub trip: Option<crate::system::Trip>, // on her way between two bodies
    pub names: Vec<Name>, // in the order they were given
    pub mother: Option<(f64, String)>, // when and where the Astral Spirit Mother gene woke
    pub bonded: bool, // her companion is joined to her
    pub linked: bool, // and the voice link is on
    pub began: bool,
    pub looked: f64, // when she last looked for something
    pub struck: bool, // her body was hit while she gathered
    pub inside: Option<u8>, // the Liminal space she was in at the last tick
    pub haze: Vec<(Vec<f32>, u8)>, // its patches there: address, portions left
    pub stuff: Vec<(u8, u32)>, // building materials: which, and how many portions
    #[serde(skip)]
    pub goal: Option<crate::goal::Goal>,
    pub worn: Option<crate::coil::Worn>, // a companion genome, while hers lies safe where she stands
    pub struck_at: Option<f64>,
    pub hand: Option<crate::high::Hand>, // what she holds
    #[serde(skip)]
    pub held: crate::high::Stats, // and what it does to her
    #[serde(skip)]
    pub law: crate::high::Laws, // rules that what she carries changes
    pub legends: Vec<(u32, u8)>, // legendary objects she made: the world, and which
    #[serde(skip)]
    pub lent: u8, // channels the sky gives her
    #[serde(skip)]
    pub genes: Vec<String>, // the names of those she has, and of all there are
    #[serde(skip)]
    pub every_gene: Vec<String>,
    #[serde(skip)]
    pub every_book: Vec<String>,
    #[serde(default)]
    pub room: u8, // for how many books she can take to heart; the page keeps it
    #[serde(skip)]
    pub lines: usize, // how many go on elsewhere
    pub shelf: BTreeMap<u8, crate::books::Shelf>, // how far she is in each book she has opened
    pub tricks: Vec<Value>,  // the actions of her own she knows, checked by the page
    pub tricked: f64,        // when she last did one
    pub designs: Vec<Value>, // things of her own that she has not made yet
    #[serde(skip)]
    pub jam: Option<crate::jam::Jam>,
    #[serde(skip)]
    pub levels: BTreeMap<String, u8>, // how well she plays each instrument, 1 to 5
    pub pals: BTreeMap<u32, f64>, // who played with her on this map, and until when that counts
    pub customs: Vec<(u32, String)>, // the world and name of each she has made
    pub bands: Vec<u8>, // what her eyes are tuned to, or nothing for her own purple
    pub laid: Vec<u8>, // the Liminal spaces whose books have been put down
    #[serde(skip)]
    pub bred: crate::genes::Bred, // what her genes do
    #[serde(skip)]
    pub happened: Vec<Value>, // for the page, which counts toward the next ones
    pub track: crate::genes::Track,
    #[serde(skip)]
    pub hunter: Option<(u32, f64)>, // what is after her, and when it last was
    pub crew: Vec<u32>, // creatures that will come along
    #[serde(skip)]
    pub jumped: f64, // when her last jump began
    pub healed: f64, // when iron last came back to those near her
    pub chose: f64, // when she last chose how a chance turned out
    pub went: f64, // when she last travelled without a portal
    pub fell: Option<(At, f64)>, // where and when the body she was in last died
    pub dawn: f32, // how far around her everything is full of energy when she arrives
    pub sky: bool, // she asked to see the orbits of every body
    #[serde(skip)]
    pub(crate) deed: Value, // the step she is on, or did last
    #[serde(skip)]
    pub(crate) now: Option<Doing>,
    #[serde(skip)]
    pub results: Vec<Value>,
}
pub enum Doing {
    Grind { m: u8, want: u16, got: u16, from: Option<u32>, at: f64 },
    Refine { m: u8, at: f64 },
    Collect { f: u8, from: Option<u32>, at: f64 },
    Break { c: usize, at: f64 },
    LookFor { what: String, at: f64 },
    PutOn { id: u32, at: f64 },
    TakeOff { at: f64 },
    Control { step: Value, at: f64 },
    Move { path: Vec<usize>, to: Option<u32>, end: P, give_up: f64, dash: f32 },
    Over { side: usize, until: f64 },
    Jump { from: P, to: Option<P>, run: [f32; 2], at: f64 }, // `to` for a stroke in water or air
    Until(f64, String),
    Read { book: u8, aloud: bool, again: bool, at: f64 },
    Heart { book: u8, take: bool, belief: String, at: f64 },
    Pen { text: String, at: f64 },
    Trick { step: Value, at: f64 },
    Forge { name: String, at: f64 },
    Luthier { tool: usize, at: f64 },
    Craft { k: usize, at: f64 },
    Eat { from: f32, ate: Vec<String>, wait: f64 },
    Orbit { height: Option<f32>, speed: Option<f32>, body: Option<u8>, give_up: f64 },
    Steer { left: Vec<(usize, f32)> },
    Walk { to: usize, gate: Option<usize>, what: String },
    Seek { door: usize, next: usize, before: f32, find: Vec<f32> },
    Sense { sets: Vec<Vec<u8>>, next: f64, found: BTreeMap<u32, Map<String, Value>>, channels: Vec<u8> },
    Listen { since: f64, until: f64, gap: f64, most: f64, to: Option<u32>, text: String, answers: Vec<Value>, jammed: usize },
    Write { at: f64, target: u32, pair: u8, slot: Slot },
}

impl Daughter {
    pub fn new(r: &Rules) -> Self {
        Daughter {
            lived: 0.0,
            here: false, lent: 0, realm: Realm::Map, p: [0.0; 3], turned: 0.0, orbit: 0.0, over: [0.0; 3], v: vec![], back: None, hall: None, doors: BTreeSet::new(), travel: None,
            projection: 12.0, speed: 2.0, channels: 4, skill: 1.0, retina: 28, vision: 16.0, body: None, fuel: Fuel::new(r.energy.her.store * r.energy.start, [0.0; 3]), known: BTreeMap::new(), learned: 0, log: BTreeMap::new(),
            obs: Default::default(), plan: VecDeque::new(), drive: [0.0; 3], bag: vec![], stash: vec![], found: BTreeSet::new(), boosts: vec![], guard: 0, rolls: 1, sure: vec![], follower: None,
            fall: 0.0, room: 2, lines: 0, spent: 0.0, dry: None, for_air: false, gasped: 0.0, holds: false, wide: false, free: false, free_write: false, task: None, gate: None, mark: None, visited: vec![], trip: None, names: vec![], mother: None, bonded: true, linked: false, began: false, goal: None, worn: None, struck_at: None, hand: None, held: Default::default(), law: Default::default(), legends: vec![], crew: vec![], healed: 0.0, chose: -1e9, went: -1e9, fell: None, jumped: -1e9, hunter: None, genes: vec![], every_gene: vec![], every_book: vec![], shelf: Default::default(), laid: vec![], bands: vec![], tricks: vec![], tricked: -1e9, designs: vec![], customs: vec![], jam: None, levels: BTreeMap::new(), pals: BTreeMap::new(), bred: Default::default(), happened: vec![], track: Default::default(), dawn: 0.0, sky: false, deed: Value::Null, looked: -1e9, struck: false, inside: None, haze: vec![], stuff: vec![], now: None, results: vec![],
        }
    }
    /// Move every time she keeps along, for a clock that is `d` seconds ahead.
    pub fn shift(&mut self, d: f64) {
        for b in &mut self.boosts { b.until += d }
        let last = self.fuel.last;
        self.fuel.carry(d, last);
        for x in [&mut self.healed, &mut self.chose, &mut self.went, &mut self.looked, &mut self.jumped] { *x += d }
        for x in self.known.values_mut() { x.1 += d }
        for x in self.pals.values_mut() { *x += d }
        for x in self.fell.iter_mut() { x.1 += d }
        for x in self.struck_at.iter_mut() { *x += d }
        for x in self.trip.iter_mut() { x.left += d; x.there += d }
    }
    pub fn set(&mut self, v: &Value) {
        let f = |k: &str, lo: f64, hi: f64| v[k].as_f64().map(|x| x.clamp(lo, hi) as f32);
        if let Some(x) = f("projection", 1.0, 64.0) { self.projection = x }
        if let Some(x) = f("speed", 1.0, 8.0) { self.speed = x }
        if let Some(x) = f("channels", 1.0, 64.0) { self.channels = x as u8 }
        if let Some(x) = f("retina", 1.0, 64.0) { self.retina = x as u8 }
        if let Some(x) = f("vision", 1.0, 64.0) { self.vision = x }
        if let Some(x) = f("skill", 1.0, 10.0) { self.skill = x }
    }
    /// Where creatures could meet her. In a Liminal space, and on the way between two bodies, there is nowhere.
    pub fn at(&self) -> Option<At> {
        match self.realm {
            Realm::Map => Some(At { space: false, p: self.p }),
            Realm::Space if self.trip.is_some() => None, // between two bodies
            Realm::Space => Some(At { space: true, p: self.p }),
            Realm::Liminal(_) => None,
        }
    }
    /// The numbers she is changing now.
    pub fn steering(&self) -> Vec<usize> {
        match &self.now {
            Some(Doing::Steer { left }) => left.iter().take(self.channels as usize).map(|x| x.0).collect(),
            Some(Doing::Seek { next, .. }) => vec![*next],
            None if self.drive[2] != 0.0 && matches!(self.realm, Realm::Liminal(_)) => vec![self.drive[2].abs() as usize - 1],
            _ => vec![],
        }
    }
    /// Off the ground in a jump, where traps and blows from the ground miss her.
    pub fn airborne(&self) -> bool {
        matches!(self.now, Some(Doing::Jump { .. }))
    }
    pub fn busy(&self) -> bool {
        self.now.is_some() || !self.plan.is_empty()
    }
    pub fn doing(&self) -> &str {
        match self.now {
            None => "",
            Some(Doing::Move { .. }) => "moving",
            Some(Doing::Over { .. }) => "waiting at the edge",
            Some(Doing::Jump { .. }) => "jumping",
            Some(Doing::Read { .. }) => "reading",
            Some(Doing::Heart { .. }) => "thinking about a book",
            Some(Doing::Pen { .. }) => "writing in a book",
            Some(Doing::Trick { .. }) => "trying something new",
            Some(Doing::Forge { .. }) => "making something new",
            Some(Doing::Luthier { .. }) => "making an instrument",
            Some(Doing::Craft { .. }) => "building",
            Some(Doing::Orbit { .. }) if self.trip.is_some() => "on her way to another body",
            Some(Doing::Until(_, ref said)) => if said == "Waited." { "waiting" } else { "holding fast" },
            Some(Doing::Eat { .. }) => "eating",
            Some(Doing::Grind { .. }) => "gathering",
            Some(Doing::Refine { .. }) => "refining",
            Some(Doing::Collect { .. }) => "gathering",
            Some(Doing::Break { .. }) => "striking a block",
            Some(Doing::LookFor { .. }) => "looking for something",
            Some(Doing::PutOn { .. }) => "putting on a companion genome",
            Some(Doing::TakeOff { .. }) => "putting her own genome on again",
            Some(Doing::Control { .. }) => "waiting for the companion",
            Some(Doing::Orbit { .. }) => "changing orbit",
            Some(Doing::Steer { .. }) => "steering",
            Some(Doing::Walk { gate, .. }) => if gate.is_some() { "walking to a gate" } else { "walking" },
            Some(Doing::Seek { .. }) => "feeling for a door",
            Some(Doing::Sense { .. }) => "sensing",
            Some(Doing::Listen { .. }) => "listening for answers",
            Some(Doing::Write { .. }) => "waiting for the crystal's beat",
        }
    }
    pub fn path(&self) -> Vec<usize> {
        match &self.now { Some(Doing::Move { path, .. }) => path.clone(), _ => vec![] }
    }
    pub fn stop(&mut self, why: &str) {
        if self.busy() {
            self.results.push(json!({"ok": false, "text": why}));
        }
        self.now = None;
        self.plan.clear();
    }
    /// A step that was under way went wrong; the rest of the plan goes with it.
    pub(crate) fn fail(&mut self, why: &str) {
        self.results.push(json!({"ok": false, "text": why}));
        self.now = None;
        self.plan.clear();
    }
    pub fn done(&mut self, text: String, data: Value) {
        self.now = None;
        let mut r = json!({"ok": true, "text": text});
        if !data.is_null() {
            r["data"] = data;
        }
        self.results.push(r);
    }
}

fn name(w: &World, r: &Rules, id: u32) -> String {
    w.at(id).map(|i| format!("{} {id}", r.species[w.all[i].sp as usize].name)).unwrap_or(format!("creature {id}"))
}

/// The energy of whoever she is now, and how much that body can hold.
pub fn fuel<'a>(w: &'a mut World, r: &'a Rules) -> (&'a mut Fuel, f32) {
    match w.her.body.and_then(|b| w.at(b)) {
        Some(i) => {
            let c = &mut w.all[i];
            (&mut c.fuel, r.energy.diets[c.sp as usize].store)
        }
        None => (&mut w.her.fuel, r.energy.her.store),
    }
}
pub fn spend(w: &mut World, r: &Rules, cost: f32, what: &str) -> Result<(), String> {
    let cost = cost * w.her.thrift(w.time());
    let (f, _) = fuel(w, r);
    if f.energy <= cost {
        return Err(format!("{what} costs {cost:.1} energy and she has {:.1}", f.energy));
    }
    f.energy -= cost;
    Ok(())
}
/// Her own energy has run out. She falls asleep and wakes in the Sleep space.
pub fn faint(w: &mut World, r: &Rules) {
    crate::genes::event(w, r, "energy_empty", json!({}));
    if let Some(part) = w.her.bred.wakes {
        w.her.fuel.energy = r.energy.her.store * part;
        let text = "Her energy ran out. She slept like a tardigrade and woke where she was, with half of it back.";
        w.say("daughter", text.into(), 0);
        return w.her.stop(text);
    }
    w.her.fuel.energy = r.energy.her.store * r.energy.young;
    let Some(k) = r.space_of(w.star, |l| l.entrance == "sleeping") else { return };
    if !matches!(w.her.realm, Realm::Liminal(_)) {
        w.her.back = Some((w.her.realm, w.her.p, w.her.orbit));
    }
    w.her.realm = Realm::Liminal(k);
    w.her.v = (0..r.liminal[k as usize].dims).map(|_| w.rng.below(64) as f32).collect();
    let text = "Her energy ran out. She fell asleep and woke in the Sleep space with a quarter of it back.";
    w.say("daughter", text.into(), 0);
    w.her.stop(text);
}

/// How loud a door sounds from an address, and the distance that loudness means.
fn door_amp(r: &Rules, space: u8, v: &[f32], door: usize, ear: f32) -> f32 {
    let s = &r.liminal[space as usize];
    r.door.1 * (-apart(v, &s.doors[door].address) / (s.base * ear * (8.0 / r.door.0 as f32).sqrt())).exp()
}
fn door_far(r: &Rules, space: u8, amp: f32, ear: f32) -> f32 {
    (r.door.1 / amp).ln() * r.liminal[space as usize].base * ear * (8.0 / r.door.0 as f32).sqrt()
}
fn address(v: &[f32]) -> String {
    v.iter().map(|x| format!("{x:.0}")).collect::<Vec<_>>().join(" ")
}

pub fn step(w: &mut World, r: &Rules) {
    if !w.her.here {
        return;
    }
    let n = w.her.results.len();
    go_on(w, r);
    crate::jam::tick(w, r, w.time());
    crate::genes::tick(w, r, n);
    crate::goal::tick(w, r, n);
}
fn go_on(w: &mut World, r: &Rules) {
    let t = w.time();
    w.her.boosts.retain(|b| t < b.until);
    crate::high::refresh(w, r);
    crate::high::work(w, r, t);
    crate::system::arrive(w, r, t);
    fall(w, r);
    weigh(w, r);
    crate::breath::tick(w, r, 1.0 / TICKS as f32);
    if w.came.is_none() && matches!(w.her.realm, Realm::Map) { w.came = Some(w.her.p); w.first = !std::mem::replace(&mut w.her.began, true) }
    crate::origin::haze(w, r);
    crate::hall::keep(w);
    if let Some(id) = w.her.body {
        observe(w, r, id, t);
    } else if w.her.worn.is_none() {
        w.burn_her(r, t); // while she wears a companion genome her own place and energy are held
    }
    if w.her.now.is_none() {
        if w.her.travel.is_some() { return } // she goes there first, then on with her plan
        let Some(step) = w.her.plan.pop_front() else { return glide(w, r, t) };
        w.her.deed = crate::goal::deed(w, r, &step);
        match crate::goal::asks(w, r, &step).and_then(|_| begin(w, r, &step, t)) {
            Ok(Some(mut d)) => {
                crate::high::hasten(w, &mut d, t);
                w.her.now = Some(d)
            }
            Ok(None) => {}
            Err(why) => {
                // The rest of the plan was built on this step, so it is dropped too.
                w.her.plan.clear();
                w.her.results.push(json!({"ok": false, "text": format!("Refused {}: {why}", step["do"].as_str().unwrap_or("step"))}));
            }
        }
        return;
    }
    let mut now = w.her.now.take().unwrap();
    let mut over: Option<(String, Value)> = None;
    match &mut now {
        Doing::Grind { m, want, got, from, at } => if let Some(text) = matter::grinding(w, r, *m, *want, got, *from, at, t) {
            if *got == 0 { return w.her.fail(&text) }
            over = Some((text, Value::Null));
        },
        Doing::Refine { m, at } => match matter::refining(w, r, *m, *at, t) {
            Ok(x) => over = x.map(|x| (x, Value::Null)),
            Err(why) => return w.her.fail(&why),
        },
        Doing::Collect { f, from, at } => match crate::origin::collecting(w, r, *f, *from, *at, t) {
            Ok(x) => over = x,
            Err(why) => return w.her.fail(&format!("She could not gather it: {why}.")),
        },
        Doing::LookFor { what, at } => match crate::origin::looking(w, r, what, *at, t) {
            Ok(x) => over = x,
            Err(why) => return w.her.fail(&why),
        },
        Doing::PutOn { id, at } => match crate::coil::putting_on(w, *id, *at, t) {
            Ok(x) => over = x.map(|x| (x, Value::Null)),
            Err(why) => return w.her.fail(&why),
        },
        Doing::TakeOff { at } => if t >= *at { over = Some((crate::coil::taken_off(w), Value::Null)) },
        Doing::Control { step, at } => if t >= *at { over = Some(crate::coil::controlled(w, r, step, t)) },
        Doing::Break { c, at } => over = matter::striking(w, r, *c, at, t).map(|x| (x, Value::Null)),
        Doing::Orbit { .. } if w.her.trip.is_some() => {} // `system::arrive` ends it
        Doing::Orbit { height, speed, body, give_up } => {
            let (h, v) = (w.her.p[2], w.her.orbit);
            let push = w.her.going(t) * w.her.bred.thrust / TICKS as f32;
            let mut want = v;
            if t > *give_up {
                return w.her.fail("She could not reach that orbit in ten minutes.");
            }
            if w.her.realm != Realm::Space {
                over = Some((if w.airless { format!("She landed on body {}, in the black sky over its surface.", w.body) } else { format!("She landed on body {} and is in its thin air.", w.body) }, Value::Null));
            } else if let Some(b) = *body {
                want = 64.0;
                if v >= 1.4 * steady(h) {
                    crate::system::set_out(w, r, b, t);
                }
            } else if let Some(goal) = *height {
                // Aim to climb gently, then hold the steady speed for that height.
                // The steady speed changes by 32/h^1.5 for each cell, so near a
                // body she must go slowly enough for her own speed to keep up.
                let most = if goal == 0.0 { 1.0 } else { (0.6 * w.her.going(t) * h.min(goal).max(1.0).powf(1.5) / 32.0).min(1.0) };
                let climb = ((goal - h) * 0.25).clamp(-most, most);
                want = steady(h) + climb / r.guess("climb_per_speed");
                if (goal - h).abs() < 0.5 && (v - steady(h)).abs() < 0.5 {
                    w.her.p[2] = goal;
                    w.her.orbit = steady(goal);
                    over = Some((format!("Holding height {goal:.0} at steady speed {:.0}.", steady(goal)), Value::Null));
                }
                if goal == 0.0 && h == 0.0 {
                    over = Some((format!("Landed on body {}.", w.her.p[1]), Value::Null));
                }
            } else if let Some(s) = *speed {
                want = s;
                if (v - s).abs() < 0.01 {
                    over = Some((format!("Her speed is {s:.0}. The steady speed at height {h:.1} is {:.0}.", steady(h)), Value::Null));
                }
            }
            if w.her.realm == Realm::Space && over.is_none() && w.her.trip.is_none() {
                w.her.orbit = (v + (want - v).clamp(-push, push)).clamp(0.0, 64.0);
            }
        }
        Doing::Steer { left } => {
            let go = w.her.going(t) / TICKS as f32;
            let n = (w.her.tuned(t) as usize).min(left.len());
            for (i, to) in left.iter().take(n) {
                let x = &mut w.her.v[*i];
                *x += (to - *x).clamp(-go, go);
            }
            left.retain(|(i, to)| (w.her.v[*i] - to).abs() > 1e-4);
            if left.is_empty() {
                over = Some((format!("Her address is now {}.", address(&w.her.v)), Value::Null));
            }
        }
        Doing::Walk { to, gate, what } => match crate::hall::walking(w, r, *to, *gate, what, t) {
            Ok(x) => over = x.map(|x| (x, Value::Null)),
            Err(why) => return w.her.fail(&why),
        },
        Doing::Seek { door, next, before, find } => {
            // She moves one number by 1, listens, and works out from the change
            // in loudness where the door sits along that number.
            let Realm::Liminal(s) = w.her.realm else { return w.her.fail("She left the Liminal space.") };
            let n = w.her.v.len();
            let was = find[*next]; // holds the number's old value until it is solved
            let dir = if was >= 32.0 { -1.0 } else { 1.0 };
            let go = w.her.going(t) / TICKS as f32;
            let x = &mut w.her.v[*next];
            *x += (was + dir - *x).clamp(-go, go);
            if (*x - was - dir).abs() < 1e-4 {
                *x = was + dir;
                let ear = w.her.bred.door;
                let after = door_far(r, s, door_amp(r, s, &w.her.v, *door, ear), ear);
                // n(d1² - d0²) = (x + dir - b)² - (x - b)² = 1 + 2·dir·(x - b)
                let b = was - dir * (n as f32 * (after * after - *before * *before) - 1.0) / 2.0;
                find[*next] = b.round().clamp(0.0, 63.0);
                *before = after;
                *next += 1;
                if *next == n {
                    w.her.doors.insert((s, *door as u8));
                    over = Some((format!("She worked out where the loudest unknown door is. Its address is {}. It is {after:.0} away.", address(find)), json!({"door": door, "address": find})));
                }
            }
        }
        Doing::Eat { from, ate, wait } => {
            let who = w.her.body.and_then(|b| w.at(b));
            if let Some(what) = w.mouthful(r, who, t) {
                if !ate.contains(&what) {
                    ate.push(what);
                }
                *wait = t + 2.0 * r.guess("mouthful_every_seconds") as f64;
            }
            let (f, full) = fuel(w, r);
            if f.energy + f.coming > full - 1.0 || t > *wait {
                let now = f.energy;
                if ate.is_empty() {
                    return w.her.fail("There is nothing within reach that this body eats.");
                }
                let gain = (now - *from).max(0.0);
                over = Some((format!("Ate {}. That gave {gain:.0} energy, and she has {now:.0} of {full:.0}.", ate.join(" and ")), json!({"ate": ate})));
            }
        }
        Doing::Read { book, aloud, again, at } => {
            if t >= *at { over = Some(crate::books::turned(&w.her, *book, *aloud, *again)) }
        }
        Doing::Heart { book, take, belief, at } => {
            if t >= *at { over = Some(crate::books::hearted(&mut w.her, *book, *take, belief)) }
        }
        Doing::Pen { text, at } => {
            if t >= *at { over = Some(("She wrote a page in The Hundredth Book.".into(), json!({"wrote": text}))) }
        }
        Doing::Trick { step, at } => {
            if t >= *at {
                match crate::custom::acted(w, r, step, t) {
                    Err(why) => return w.her.fail(&why),
                    // A walk reports for itself when it is over.
                    Ok((text, Some(walk))) => { w.say("daughter", text, 0); w.her.now = Some(walk); return }
                    Ok((text, None)) => { w.say("daughter", text.clone(), 0); over = Some((text, Value::Null)) }
                }
            }
        }
        Doing::Forge { name, at } => {
            if t >= *at { match crate::custom::made(w, r, name) { Ok(x) => over = Some(x), Err(why) => return w.her.fail(&why) } }
        }
        Doing::Craft { k, at } => {
            if t >= *at { match crate::craft::made(w, r, *k) { Ok(x) => over = Some(x), Err(why) => return w.her.fail(&why) } }
        }
        Doing::Luthier { tool, at } => {
            if t >= *at { match crate::jam::made(w, r, *tool) { Ok(x) => over = Some(x), Err(why) => return w.her.fail(&why) } }
        }
        Doing::Until(end, said) => {
            if t >= *end {
                over = Some((std::mem::take(said), Value::Null));
            }
        }
        Doing::Move { path, to, end, give_up, dash } => {
            let trapped = w.her.body.and_then(|b| w.at(b)).is_some_and(|i| t < w.all[i].trapped);
            let pace = match w.her.body.and_then(|b| w.at(b)) {
                Some(i) => w.all[i].fuel.pace(r, &r.energy.diets[w.all[i].sp as usize], t),
                None => w.her.fuel.pace(r, &r.energy.her, t),
            };
            let me = w.her.at();
            let near = to.map(|id| w.at(id).map(|i| me.map_or(f32::INFINITY, |m| dist(w.all[i].at(), m))));
            if t > *give_up {
                return w.her.fail("She could not get there in time.");
            }
            if near == Some(None) {
                return w.her.fail("The creature she was walking to has died.");
            }
            // She is slow, so a creature that is after nothing waits for her once she is close.
            if let Some(i) = to.filter(|_| near.flatten().is_some_and(|d| d < 6.0)).and_then(|id| w.at(id)) {
                if !w.all[i].hunting { w.all[i].still = w.all[i].still.max(t + 0.5) }
            }
            // What flies over her stays out of reach, unless a jump gets her to it.
            let under = to.and_then(|id| w.at(id)).map(|i| w.all[i].at()).filter(|a| near.flatten().is_some_and(|d| d >= 1.0) && (a.p[0] - w.her.p[0]).hypot(a.p[1] - w.her.p[1]) < 0.7 && w.her.fall == 0.0 && foot(w, r, a.p)[2] == w.her.p[2]);
            if w.her.for_air { *give_up += 1.0 / TICKS as f64 } else if let Some(a) = under {
                let up = w.her.p[2] - a.p[2];
                over = Some((format!("Reached {}. It is {up:.0} cells above her, {}.", name(w, r, to.unwrap()), if off_her(w, a) <= r.guess("touch_cells") { "and she can jump up to it" } else { "too high to jump to; it must come down to her" }), Value::Null));
            } else if near.flatten().is_some_and(|d| d < 1.0) {
                over = Some((format!("Reached {}.", name(w, r, to.unwrap())), Value::Null));
            } else if !trapped && pace > 0.0 {
                if path.is_empty() {
                    if let Some(id) = *to {
                        let goal = w.all[w.at(id).unwrap()].p;
                        *end = foot(w, r, goal);
                        match route(w, r, *end) {
                            Some(p) => *path = p,
                            None => return w.her.fail("There is no way through to it."),
                        }
                    }
                }
                let target = match path.last() {
                    Some(&c) if path.len() > 1 => center(c),
                    _ => *end,
                };
                let d = dist(At { space: false, p: target }, At { space: false, p: w.her.p });
                let (c, legs) = (cell(w.her.p), w.legs(r, w.her.body.and_then(|b| w.at(b))));
                w.her.holds = w.holdable(c) && w.her.fall == 0.0; // she climbs where the way goes up or down
                if !legs.flies && !w.her.holds && (!w.rests(c, legs.trees) || crate::breath::sinking(w, legs)) || w.her.fall != 0.0 {
                    // She drops; what she falls past is behind her.
                    while path.len() > 1 && path.last().is_some_and(|&n| n % (N * N) == c % (N * N) && n <= c) { path.pop(); }
                    w.her.now = Some(now);
                    return;
                }
                let go = w.her.going(t) * r.guess("her_cells_per_speed") * pace * *dash * crate::breath::stroke(w, r) * w.slowed(r, At { space: false, p: w.her.p }, None) / TICKS as f32;
                if d <= go {
                    w.her.p = target;
                    path.pop();
                    // Following something that moves: look again every few cells.
                    if to.is_some() && path.len() % 4 == 0 {
                        path.clear();
                    }
                    if path.is_empty() && to.is_none() {
                        let p = w.her.p;
                        over = Some((format!("Arrived at {:.0}, {:.0}, depth {:.0}, in {}.", p[0].floor(), p[1].floor(), p[2].floor(), w.called(r, At { space: false, p })), Value::Null));
                    }
                } else {
                    for k in 0..3 {
                        w.her.p[k] += (target[k] - w.her.p[k]) / d * go;
                    }
                }
            }
        }
        Doing::Jump { from, to, run, at } => {
            if let Some(to) = to {
                let u = ((t - *at) / r.guess("jump_seconds") as f64).min(1.0) as f32;
                w.her.p[2] = from[2] + (to[2] - from[2]) * u;
                if u >= 1.0 { over = Some(("She went up a little.".into(), Value::Null)) }
            } else if w.her.fall != 0.0 {
                let me = w.her.body.and_then(|b| w.at(b));
                for k in 0..2 {
                    let mut p = w.her.p;
                    p[k] += run[k] / TICKS as f32;
                    if fits(w, r, me, p) { w.her.p = p }
                }
            } else {
                let (p, far) = (w.her.p, line([from[0], from[1], 0.0], [w.her.p[0], w.her.p[1], 0.0]));
                over = Some((if p[2] < from[2] - 0.5 { "She jumped up." } else if p[2] > from[2] + 0.5 { "She jumped down." } else if far > 0.5 { "She jumped." } else { "She jumped on the spot." }.into(), Value::Null));
            }
        }
        Doing::Over { side, until } => {
            if over_edge(w, *side) { over = Some((format!("She crossed over the {} edge into the next land.", crate::planet::SIDES[*side]), Value::Null)) }
            else if t >= *until { return w.her.fail("There is only mist beyond the edge. Nobody knows that land yet.") }
        }
        Doing::Sense { sets, next, found, channels } => {
            if t >= *next {
                let set = sets.remove(0);
                let Some(at) = w.her.at() else { return w.her.fail("She left while sensing.") };
                let far = w.her.stat("sense_reach").0;
                for c in w.all.iter().filter(|c| Some(c.id) != w.her.body && c.iron > 0) {
                    for &hz in r.species[c.sp as usize].channels.iter().filter(|h| set.contains(h)) {
                        let a = w.bio_far(r, c, at, hz, far);
                        if a >= 1.0 {
                            let e = found.entry(c.id).or_insert_with(|| {
                                json!({"id": c.id, "species": r.species[c.sp as usize].name, "at": place(c.at()),
                                    "distance": (dist(c.at(), at) * 10.0).round() / 10.0, "iron": c.iron, "heard": {}}).as_object().unwrap().clone()
                            });
                            e["heard"][format!("{hz} Hz")] = json!((a * 10.0).round() / 10.0);
                            w.her.known.insert(c.id, (c.at(), t));
                        }
                    }
                }
                *next = t + r.guess("sense_seconds") as f64 * w.her.law.time as f64;
                if sets.is_empty() {
                    let heard = w.her.at().map_or(vec![], |at| things::heard(w, r, at, |hz| channels.contains(&hz)));
                    let new = heard.iter().filter(|x| w.her.found.insert(**x)).count();
                    let n = found.len();
                    let list: Vec<Value> = std::mem::take(found).into_values().map(Value::Object).collect();
                    over = Some((if n == 0 { "She sensed no creature.".to_string() } else { format!("She sensed {n} creature{}.", if n == 1 { "" } else { "s" }) } + &if heard.is_empty() { String::new() } else { format!(" She heard {} things hum, {new} of them new to her.", heard.len()) }, json!(list)));
                }
            }
        }
        Doing::Listen { until, to, text, answers, jammed, .. } => {
            // One creature gives one answer. After a call to many she listens
            // until no answer has come for as long as one could take.
            if t >= *until || (to.is_some() && answers.len() + *jammed > 0) {
                let mut said = format!("{text} {} answered.", answers.len());
                if *jammed > 0 {
                    said += &format!(" {jammed} more answered at the same time as others, and she could not make them out.");
                } else if answers.is_empty() {
                    said += " Nothing she could hear came back.";
                }
                w.say("daughter", said.clone(), 0);
                over = Some((said, json!(std::mem::take(answers))));
            }
        }
        Doing::Write { at, target, pair, slot } => {
            if t >= *at {
                let me = w.her.body.unwrap();
                let cost = if std::mem::take(&mut w.her.free_write) { 0.0 } else { r.energy.write_cost * w.her.stat("pattern_cost").0 * fuel(w, r).1 };
                let Some(i) = w.at(*target) else { return w.her.fail("The creature she was writing on has died.") };
                if *target != me && off_her(w, w.all[i].at()) > r.guess("touch_cells") {
                    return w.her.fail("It moved out of touch before the crystal's beat came.");
                }
                if let Err(why) = spend(w, r, cost, "writing a pattern") {
                    return w.her.fail(&format!("She could not write: {why}."));
                }
                let c = &mut w.all[i];
                let (sp, g) = (&r.species[c.sp as usize], c.g);
                match methylate(sp, &g, &mut c.marks, *pair, *slot) {
                    Err(e) => return w.her.fail(&e),
                    Ok(_) => {
                        let strand = write(sp, &c.g, &c.marks, c.male, c.iron).join(" ");
                        w.get(me).unwrap().crystal = t;
                        if w.her.body == Some(*target) {
                            w.her.learned |= 1 << *pair;
                        }
                        let n = name(w, r, *target);
                        let text = format!("Wrote {} on {n}.", r.pattern_name(*pair));
                        w.say("write", text.clone(), *target);
                        over = Some((text, json!({"strand": strand})));
                    }
                }
            }
        }
    }
    match over {
        Some((text, data)) => w.her.done(text, data),
        None => w.her.now = Some(now),
    }
    let p = w.her.p;
    if let Some(c) = w.her.body.and_then(|b| w.get(b)) {
        c.p = p;
    }
}

/// The keys move her directly, at her own pace and under the same rules as a
/// plan. In Space they change her orbit speed. In a Liminal space she walks
/// with the first two, and the third turns one of her numbers.
fn glide(w: &mut World, r: &Rules, t: f64) {
    let (push, dt) = (w.her.drive, 1.0 / TICKS as f32);
    let me = w.her.body.and_then(|b| w.at(b));
    if me.is_some_and(|i| !w.all[i].g.moves() || t < w.all[i].trapped) || w.her.has("rooted", t) {
        return;
    }
    let pace = me.map_or_else(|| w.her.fuel.pace(r, &r.energy.her, t), |i| w.all[i].fuel.pace(r, &r.energy.diets[w.all[i].sp as usize], t));
    match w.her.realm {
        Realm::Liminal(_) => {
            crate::hall::walk(w, r, t);
            return;
        }
        Realm::Space if w.her.trip.is_some() => {}
        Realm::Space => {
            // With no key down she settles at the steady speed for her height.
            if push[2] > 0.0 && w.her.p[2] <= 1.0 {
                w.her.p[2] = r.guess("enter_height");
                w.her.orbit = steady(w.her.p[2]);
            }
            if w.her.p[2] > 0.0 {
                let (v, go) = (w.her.orbit, w.her.going(t) * dt);
                w.her.orbit = if push[2] != 0.0 { v + push[2].signum() * go } else { v + (steady(w.her.p[2]) - v).clamp(-go, go) }.clamp(0.0, 64.0);
            }
        }
        Realm::Map => {
            let long = push.iter().map(|x| x * x).sum::<f32>().sqrt();
            if long < 1e-3 {
                return;
            }
            let slow = w.slowed(r, At { space: false, p: w.her.p }, None) * crate::breath::stroke(w, r);
            let go = push.map(|x| x / long.max(1.0) * w.her.going(t) * r.guess("her_cells_per_speed") * pace * slow * dt);
            // Over an edge she comes into the next section, if anyone knows what is there.
            let over = [w.her.p[0] + go[0], w.her.p[1] + go[1], w.her.p[2]];
            if !(0.0..N as f32).contains(&over[0]) || !(0.0..N as f32).contains(&over[1]) {
                let side = if over[0] < 0.0 { 0 } else if over[0] >= N as f32 { 1 } else if over[1] < 0.0 { 2 } else { 3 };
                if over_edge(w, side) { return }
            }
            // Along a wall she slides, one axis at a time.
            let legs = w.legs(r, me);
            let afloat = |w: &World, c: usize| legs.flies || (w.watery(c) && !legs.sinks) || w.grid[c] >= ROCK;
            for k in 0..2 {
                let mut p = w.her.p;
                p[k] += go[k];
                let c = cell(w.her.p);
                if fits(w, r, me, p) { w.her.p = p }
                else if go[k] != 0.0 && inside(p) && !afloat(w, c) && w.her.fall == 0.0 && w.ledge(c, cell(p)) == Some(1) && fits(w, r, me, [p[0], p[1], p[2] - 1.0]) {
                    w.her.fall = -w.pull.push(1.15); // a step up
                }
            }
            let (c, mut p) = (cell(w.her.p), w.her.p);
            p[2] += go[2];
            if afloat(w, c) {
                if inside(p) && fits(w, r, me, p) && (afloat(w, cell(p)) || go[2] > 0.0) { w.her.p = p }
            } else if go[2] < 0.0 && legs.climbs && w.her.fall >= 0.0 && w.holdable(c) {
                // Up a rock face or a trunk.
                if inside(p) && w.grid[cell(p)] < ROCK { w.her.p = p; (w.her.fall, w.her.holds) = (0.0, true) }
            } else if go[2] > 0.0 && w.her.fall == 0.0 && inside(p) && w.grid[cell(p)] < ROCK {
                let ground = cell(p) + N * N >= w.grid.len() || w.grid[cell(p) + N * N] >= ROCK;
                if ground { p[2] = p[2].min(p[2].floor() + 0.5); w.her.holds = false }
                w.her.p = p;
            }
        }
    }
    let p = w.her.p;
    if let Some(i) = me {
        w.all[i].p = p;
    }
}

/// The portals whose hum reaches her: which one, where to stand, how far that is, and whether she can step in.
pub fn portals(w: &World, r: &Rules) -> Vec<(usize, At, f32, bool)> {
    let Some(at) = w.her.at() else { return vec![] };
    w.portals.iter().enumerate().filter(|(_, p)| (p.zone == 0) == at.space).filter_map(|(i, p)| {
        if at.space {
            let ground = At { space: true, p: [at.p[0], at.p[1], 0.0] };
            return (w.sent(r, ground, at, r.hum.1, r.hum.0) >= 1.0).then(|| (i, At { space: true, p: [at.p[0], at.p[1], 1.0] }, (at.p[2] - 1.0).max(0.0), at.p[2] > 0.0 && at.p[2] <= 1.0));
        }
        let from = At { space: false, p: p.middle()? };
        let near = p.cells.iter().any(|&c| line(center(c), at.p) <= 1.5);
        (near || w.her.bred.portals || w.sent(r, from, at, r.hum.1, r.hum.0) >= 1.0).then(|| (i, from, dist(from, at), near))
    }).collect()
}

/// Step over an edge of the map: west, east, north or south. False if nobody knows what is there.
fn over_edge(w: &mut World, side: usize) -> bool {
    let (p, n) = (w.her.p, N as f32);
    let over = match side { 0 => [-0.05, p[1], p[2]], 1 => [n + 0.05, p[1], p[2]], 2 => [p[0], -0.05, p[2]], _ => [p[0], n + 0.05, p[2]] };
    let (to, p) = crate::planet::cross(w.section, over);
    if w.ways >> to & 1 == 0 || w.her.worn.is_some() { return false }
    w.her.travel = Some(Travel { to: (w.number, w.star, w.body), section: Some(to), p: Some(p) });
    true
}

/// In orbit, faster than steady rises and slower sinks. At height 0 she lands.
fn fall(w: &mut World, r: &Rules) {
    if w.her.realm != Realm::Space || w.her.trip.is_some() || w.her.p[2] == 0.0 {
        return;
    }
    let h = w.her.p[2];
    w.her.turned = (w.her.turned + w.her.orbit as f64 / 200.0 / TICKS as f64) % std::f64::consts::TAU;
    let mut up = h + (w.her.orbit - steady(h)) * r.guess("climb_per_speed") / TICKS as f32;
    // Over a gas giant there is nothing to stand on, and without a suit she does not go down to a moon.
    let least = if !w.firm { 4.0 } else if w.airless && !crate::system::suited(w, r) { 2.0 } else { 0.0 };
    if up < least {
        let why = crate::system::can_land(w, r, w.star, w.body).err().unwrap_or_default();
        w.her.p[2] = least;
        w.her.orbit = steady(least);
        let down = matches!(w.her.now, Some(Doing::Orbit { height: Some(h), body: None, .. }) if h < least);
        if down { w.her.fail(&format!("She came up again: {why}.")) } else if w.her.busy() || w.her.drive[2] != 0.0 { w.her.results.push(json!({"ok": false, "text": format!("She came up again: {why}.")})); w.her.drive = [0.0; 3] }
        return;
    }
    if h < 1.0 && least > 0.0 { up = least }
    w.her.p[2] = up.clamp(0.0, 64.0);
    if h < 1.0 || up <= 0.0 {
        w.her.p[2] = 0.0;
        w.her.orbit = 0.0;
        if w.her.body.is_none() {
            w.her.realm = Realm::Map;
            w.her.p = if w.her.over == [0.0; 3] { [w.shore[0], w.shore[1], TOP as f32 + 0.5] } else { w.her.over };
        }
    }
}

/// A place in words the plan can use again.
pub fn place(a: At) -> String {
    let [x, y, z] = a.p;
    if a.space { format!("body {y:.0}, height {z:.0}") } else { format!("x {}, y {}, depth {}", x as i32, y as i32, z as i32) }
}
fn in_space(w: &World) -> Result<(), String> {
    if w.her.realm == Realm::Space { Ok(()) } else { Err("she is not in Space".into()) }
}
fn in_liminal(w: &World) -> Result<u8, String> {
    match w.her.realm { Realm::Liminal(s) => Ok(s), _ => Err("she is not in a Liminal space".into()) }
}

/// Her body's senses collect at their own rates and keep the last 64.
fn observe(w: &mut World, r: &Rules, id: u32, t: f64) {
    let Some(i) = w.at(id) else { return };
    let g = w.all[i].g;
    for s in 0..g.ns as usize {
        let hz = w.rate(r, &w.all[i], s);
        if w.ticks * hz as u64 / TICKS == (w.ticks - 1) * hz as u64 / TICKS {
            continue;
        }
        let at = w.all[i].at();
        let mut best = (0.0f32, 0u32);
        for c in w.all.iter().filter(|c| c.id != id && dist(c.at(), at) < r.bio_max) {
            for &h in r.species[c.sp as usize].channels.iter().filter(|&&h| h <= hz) {
                let a = w.bio_far(r, c, at, h, w.her.stat("sense_reach").0);
                if a > best.0 {
                    best = (a, c.id);
                }
            }
        }
        let o = &mut w.her.obs[s];
        o.push_back((t, best.0, best.1));
        if o.len() > 64 {
            o.pop_front();
        }
    }
}

pub fn begin(w: &mut World, r: &Rules, s: &Value, t: f64) -> Result<Option<Doing>, String> {
    let num = |k: &str| s[k].as_f64().ok_or(format!("it needs a number for {k}"));
    let known = |w: &World, id: u32| -> Result<usize, String> {
        if !w.her.known.contains_key(&id) {
            return Err(format!("she has not sensed creature {id}"));
        }
        w.at(id).ok_or(format!("creature {id} is no longer alive"))
    };
    let my_rate = |w: &World| w.her.body.and_then(|b| w.at(b)).map(|i| w.hears(r, &w.all[i])).unwrap_or(64);
    let what = s["do"].as_str().unwrap_or("");
    if let Some(x) = &w.her.worn {
        if !["control", "return", "say", "wait", "move", "sense", "look", "look for", "look_for"].contains(&what) { return Err(format!("she wears {} now. In it she can move about, look, sense, look for things and do what its strand holds. \"return\" takes her back to where her own lies and puts her own genome on again", x.coil.name)) }
        if what == "return" { return Ok(Some(crate::coil::take_off(t))) }
    }
    // On the way between two bodies there is nothing to reach, and no way out.
    if w.her.trip.is_some() && !["say", "wait", "look", "look for", "look_for", "build", "name", "refine", "read", "write in a book", "hold", "take in hand", "take_in_hand", "eat", "use", "play", "move", "speed", "make a new thing", "make_a_new_thing", "tune her eyes", "tune eyes", "tune_her_eyes"].contains(&what) {
        return Err(format!("she is on her way between two bodies, in the orbit of neither. She is there in {:.0} seconds", (w.her.trip.unwrap().there - t).max(0.0).ceil()));
    }
    match what {
        "put on" | "put_on" => crate::coil::put_on(w, s, t),
        "control" => crate::coil::control(w, s, t).map(Some),
        "do a new thing" | "do_a_new_thing" => crate::custom::act(w, r, s, t).map(Some),
        "make a new thing" | "make_a_new_thing" => crate::custom::make(w, r, s, t).map(Some),
        "tune her eyes" | "tune eyes" | "tune_her_eyes" => crate::waves::tune(w, r, s).map(|_| None),
        "program" => crate::jobs::give(w, r, s, t).map(|_| None),
        "stop program" | "stop_program" => crate::jobs::stop(w, r, s).map(|_| None),
        "take" => things::take(w, r, s).map(|_| None),
        "hold" | "take in hand" | "take_in_hand" => crate::high::take_in_hand(w, r, s).map(|_| None),
        "travel" => crate::high::travel(w, r, s, t).map(|_| None),
        "put" => things::put(w, r, s).map(|_| None),
        "look" => things::look(w, r, s).map(|_| None),
        "build" if r.crafts.plan(w, r, s).is_some() => crate::craft::make(w, r, r.crafts.plan(w, r, s).unwrap(), t).map(Some),
        "build" => match crate::jam::plan(w, r, s) { Some(k) => crate::jam::make(w, r, k, t).map(Some), None => things::build(w, r, s).map(|_| None) },
        "start a jam" | "start_a_jam" => crate::jam::start(w, r, s, t).map(|(said, data)| { w.say("daughter", said.clone(), 0); w.her.done(said, data); None }),
        "change the jam" | "change_the_jam" => crate::jam::change(w, s).map(|_| None),
        "stop the jam" | "stop_the_jam" => crate::jam::stop(w).map(|_| None),
        "name" => matter::give_name(w, r, s).map(|_| None),
        "look for" | "look_for" => crate::origin::look_for(w, r, s, t),
        "gather" | "collect" | "grind" => crate::origin::gather(w, r, s, t),
        "refine" => matter::refine(w, r, s, t),
        "place" => matter::place_block(w, r, s).map(|_| None),
        "break" => matter::strike(w, s, t),
        "read" | "read aloud" | "read_aloud" => crate::books::read(w, r, s, t).map(Some),
        "take to heart" | "take_to_heart" => crate::books::heart(w, s, t, true).map(Some),
        "let go of story" | "let_go_of_story" => crate::books::heart(w, s, t, false).map(Some),
        "write in book" | "write_in_book" => crate::books::pen(w, s, t).map(Some),
        "use" => things::employ(w, r, s, t),
        "move" => {
            if w.her.has("rooted", t) {
                return Err("she has made herself unable to move for now".into());
            }
            if let Some(i) = w.her.body.and_then(|b| w.at(b)) {
                if !w.all[i].g.moves() {
                    return Err("this body has no Travel verb, so it cannot move".into());
                }
                if w.all[i].fuel.energy <= 0.0 {
                    return Err("this body has no energy left, so it cannot move until it eats".into());
                }
            }
            let to = s["to"].as_u64().map(|v| v as u32);
            if let Realm::Liminal(_) = w.her.realm {
                return Err("in a Liminal space she uses walk, or steers her numbers".into());
            }
            if w.her.realm == Realm::Space {
                let goal = match to {
                    Some(id) => w.all[known(w, id)?].p,
                    None => [w.her.p[0], s["body"].as_f64().unwrap_or(w.her.p[1] as f64) as f32, s["height"].as_f64().unwrap_or(w.her.p[2] as f64) as f32],
                };
                if w.her.trip.is_some() { return Err("she is on her way to another body and cannot turn round".into()) }
                if goal[0] != w.her.p[0] {
                    return Err("another star is too far to fly to; she needs a door in a Liminal space".into());
                }
                if goal[1] < 0.0 || goal[1] >= r.bodies as f32 {
                    return Err(format!("this star has bodies 0 to {}", r.bodies - 1));
                }
                // At height 1 the steady speed is her greatest, so she could not climb from there either.
                if w.her.p[2] <= 1.0 && (goal[2] > w.her.p[2] || goal[1] != w.her.p[1]) {
                    let h = r.guess("enter_height");
                    w.her.p[2] = h; // she launches into a low orbit
                    w.her.orbit = steady(h);
                }
                let body = (goal[1] != w.her.p[1]).then_some(goal[1] as u8);
                let from_here = (goal[1] == w.her.p[1]).then_some(w.body);
                if let Some(b) = from_here.filter(|_| goal[2] < 1.0 && to.is_none()) { crate::system::can_land(w, r, w.star, b)? }
                if body.is_some() { crate::system::can_fly(w, r)? }
                if body.is_some() && (s["height"].is_number() || to.is_some()) {
                    // Cross first, then settle at the height she asked for.
                    w.her.plan.push_front(json!({"do": "move", "height": goal[2]}));
                }
                return Ok(Some(Doing::Orbit { height: Some(goal[2].clamp(0.0, 64.0)), speed: None, body, give_up: t + 600.0 }));
            }
            let asked = match to {
                Some(id) if w.all[known(w, id)?].space => return Err("that creature is in Space".into()),
                Some(id) => w.all[known(w, id)?].p,
                None => [num("x")?.floor() as f32 + 0.5, num("y")?.floor() as f32 + 0.5, num("depth")?.floor() as f32 + 0.5],
            };
            if !inside(asked) {
                return Err("that is outside this section of the ground; to go on over an edge, use cross with toward west, east, north or south".into());
            }
            let end = foot(w, r, asked);
            let path = route(w, r, end).ok_or(if w.grid[cell(end)] >= ROCK { "that is solid rock" } else if w.her.body.is_some() { "this body cannot leave its own zone, except to eat when it is hungry and its food lives elsewhere" } else if w.legs(r, None).sinks && !crate::breath::geared(w, r) { "there is no way through on foot; deep water may be in the way, and she cannot swim yet" } else { "there is no way through" })?;
            crate::breath::reach(w, r, &path)?;
            Ok(Some(Doing::Move { path, to, end, give_up: t + 600.0, dash: 1.0 }))
        }
        "jump" => jump(w, r, s, t).map(Some),
        "ram" => ram(w, r, s, t).map(|_| None),
        "cross" => {
            if w.her.realm != Realm::Map { return Err("she can cross an edge only on the map".into()) }
            if w.her.worn.is_some() { return Err("a companion's genome cannot leave the section where hers lies".into()) }
            let side = crate::planet::SIDES.iter().position(|x| s["toward"].as_str().is_some_and(|t| t.eq_ignore_ascii_case(x))).ok_or("toward must be west, east, north or south")?;
            let far = |c: &usize| { let p = center(*c); match side { 0 => p[0], 1 => N as f32 - p[0], 2 => p[1], _ => N as f32 - p[1] } };
            let legs = w.legs(r, w.her.body.and_then(|b| w.at(b)));
            let mut can: Vec<usize> = (TOP * N * N..w.grid.len()).filter(|c| far(c) < 1.0 && w.grid[*c] < ROCK && (legs.flies || w.rests(*c, legs.trees))).collect();
            can.sort_by(|a, b| line(center(*a), w.her.p).total_cmp(&line(center(*b), w.her.p)));
            // From the nearest on; if there is no way to it, try one farther along.
            let path = can.iter().step_by(7).take(8).chain(can.iter().rev().take(1)).find_map(|&c| route(w, r, center(c)).map(|p| (p, center(c))));
            let (path, end) = path.ok_or("there is no way through to that edge")?;
            w.her.plan.push_front(json!({"do": "step over", "toward": crate::planet::SIDES[side]}));
            Ok(Some(Doing::Move { path, to: None, end, give_up: t + 600.0, dash: 1.0 }))
        }
        "come down" => {
            // From a low orbit she can choose where on the planet to land.
            in_space(w)?;
            if w.her.body.is_some() { return Err("she must be herself to come down".into()) }
            if w.her.p[2] > 4.0 { return Err("she must be in a low orbit first, at height 4 or less".into()) }
            crate::system::can_land(w, r, w.star, w.body)?;
            let k = s["section"].as_u64().filter(|k| *k < 18 && w.ways >> k & 1 == 1).ok_or("nobody knows that land yet")? as u8;
            (w.her.realm, w.her.orbit) = (Realm::Map, 0.0);
            if k == w.section { w.her.p = w.shore } else { w.her.travel = Some(Travel { to: (w.number, w.star, w.body), section: Some(k), p: None }) }
            w.her.done(format!("She came down on its shore, {}.", crate::planet::lands(k).unwrap_or("in the land where we began".into())), Value::Null);
            Ok(None)
        }
        "step over" => {
            let side = crate::planet::SIDES.iter().position(|x| s["toward"] == *x).ok_or("no edge")?;
            Ok(Some(Doing::Over { side, until: t + 20.0 }))
        }
        "set weather" => {
            let k = s["weather"].as_str().and_then(|n| r.planets.kind(n)).ok_or(format!("weather must be one of: {}", r.planets.kinds.iter().map(|k| k.name.as_str()).collect::<Vec<_>>().join(", ")))?;
            if w.her.realm != Realm::Map { return Err("there is weather only on the map".into()) }
            if !w.her.bag.iter().any(|x| ["Weather machine", "Weather station"].contains(&&*x.title(&r.kinds))) { return Err("she needs a Weather machine or a Weather station with her".into()) }
            w.set_weather(k, 300.0);
            w.her.done(format!("She set the weather to {} for 300 seconds.", r.planets.kinds[k as usize].name), Value::Null);
            Ok(None)
        }
        "speed" => {
            in_space(w)?;
            if w.her.trip.is_some() { return Err("she is on her way to another body and cannot turn round".into()) }
            Ok(Some(Doing::Orbit { height: None, speed: Some(num("speed")?.clamp(0.0, 64.0) as f32), body: None, give_up: t + 600.0 }))
        }
        "enter" => {
            if w.her.body.is_some() {
                return Err("she must return to herself first, because a body stays in its own zone".into());
            }
            let place = s["place"].as_str().unwrap_or("");
            let zone = w.her.at().map(|a| w.zone(a));
            if place.eq_ignore_ascii_case("space") {
                crate::system::can_fly(w, r)?;
                let up = w.her.at().filter(|a| !a.space && inside(a.p)).ok_or("she can take off only from the map")?;
                if (TOP..up.p[2] as usize).any(|z| w.grid[z * N * N + cell(up.p) % (N * N)] >= ROCK) {
                    return Err("there is rock over her, and her ship needs the open sky".into());
                }
                let h = r.guess("enter_height");
                w.her.gate = Some(things::stand(w));
                w.her.over = w.her.p;
                w.her.realm = Realm::Space;
                w.her.p = [w.star as f32, w.body as f32, h];
                w.her.orbit = steady(h);
                w.her.done(format!("She rose into Space over body {}, height {h:.0}, at the steady speed of {:.0}.", w.body, steady(h)), Value::Null);
                return Ok(None);
            }
            if place.eq_ignore_ascii_case("portal") {
                let (i, ..) = portals(w, r).into_iter().find(|p| p.3).ok_or("no portal is within 1.5 cells of her; over a body she must be at height 1")?;
                let p = &w.portals[i];
                let front = p.front.iter().map(|&c| center(c)).min_by(|a, b| line(*a, w.her.p).total_cmp(&line(*b, w.her.p))).unwrap_or(w.her.p);
                let l = &r.liminal[p.to as usize];
                w.her.gate = Some(things::stand(w));
                w.her.back = Some((w.her.realm, if w.her.realm == Realm::Map { center(w.land(cell(front), true)) } else { front }, w.her.orbit));
                w.her.realm = Realm::Liminal(p.to);
                w.her.v = p.v.clone();
                w.her.done(format!("The portal took her into {}, a Liminal space of star {} with {} numbers. It always opens at {}.", l.name, l.star, l.dims, address(&p.v)), Value::Null);
                return Ok(None);
            }
            let k = r.space_of(w.star, |l| l.name.eq_ignore_ascii_case(place)).ok_or(format!("there is no place called {place} to enter"))?;
            let l = &r.liminal[k as usize];
            match l.entrance.as_str() {
                "map" if w.her.realm != Realm::Map || !(l.zone == zone || matches!(l.zone, Some(1 | 3)) && (1..=w.over(cell(w.her.p))).any(|k| Some(w.grid[cell(w.her.p) - k * N * N]) == l.zone)) => return Err(format!("she can enter it only from that crossing on the map ({})", l.name)),
                "dreaming" if !matches!(w.her.realm, Realm::Liminal(s) if r.liminal[s as usize].entrance == "sleeping") => return Err("dreams open only from Sleep".into()),
                "sleeping" if matches!(w.her.realm, Realm::Liminal(_)) => return Err("she can fall asleep only on the map or in Space".into()),
                _ => {}
            }
            if !matches!(w.her.realm, Realm::Liminal(_)) {
                w.her.back = Some((w.her.realm, w.her.p, w.her.orbit));
                w.her.gate = Some(things::stand(w));
            }
            w.her.realm = Realm::Liminal(k);
            w.her.v = (0..l.dims).map(|_| w.rng.below(64) as f32).collect();
            w.her.done(format!("She entered {}, a Liminal space of star {} with {} numbers. Her address is {}.", l.name, l.star, l.dims, address(&w.her.v)), Value::Null);
            Ok(None)
        }
        "leave" => {
            if !matches!(w.her.realm, Realm::Liminal(_)) {
                return Err("she is not in a Liminal space".into());
            }
            let (realm, p, orbit) = w.her.back.take().unwrap_or((Realm::Map, w.shore, 0.0));
            w.her.realm = realm;
            w.her.p = p;
            w.her.orbit = orbit;
            w.her.done("She came back out where she went in.".into(), Value::Null);
            Ok(None)
        }
        "steer" => {
            in_liminal(w)?;
            let mut left: Vec<(usize, f32)> = vec![];
            let n = w.her.v.len();
            let mut put = |i: usize, x: f64| if i < n { left.push((i, x.clamp(0.0, 63.0) as f32)); Ok(()) } else { Err(format!("this space has numbers 0 to {} only", n - 1)) };
            if let Some(a) = s["address"].as_array() {
                for (i, x) in a.iter().enumerate() {
                    put(i, x.as_f64().ok_or("an address is a list of numbers")?)?;
                }
            }
            if let Some(m) = s["set"].as_object() {
                for (i, x) in m {
                    put(i.parse().map_err(|_| "each number is named by its place, from 0")?, x.as_f64().ok_or("each value must be a number")?)?;
                }
            }
            if left.is_empty() {
                return Err("it needs an address, or a set of numbers to change".into());
            }
            Ok(Some(Doing::Steer { left }))
        }
        "walk" => crate::hall::set_out(w, s).map(Some),
        "seek" => {
            let l = in_liminal(w)?;
            let door = (0..r.liminal[l as usize].doors.len()).filter(|&d| !w.her.doors.contains(&(l, d as u8)))
                .max_by(|&a, &b| door_amp(r, l, &w.her.v, a, w.her.bred.door).total_cmp(&door_amp(r, l, &w.her.v, b, w.her.bred.door))).ok_or("she already knows every door in this space")?;
            let before = door_far(r, l, door_amp(r, l, &w.her.v, door, w.her.bred.door), w.her.bred.door);
            for x in &mut w.her.v {
                *x = x.round();
            }
            let before = if w.her.v.is_empty() { before } else { door_far(r, l, door_amp(r, l, &w.her.v, door, w.her.bred.door), w.her.bred.door) };
            Ok(Some(Doing::Seek { door, next: 0, before, find: w.her.v.clone() }))
        }
        "open" => {
            let l = in_liminal(w)?;
            let sp = &r.liminal[l as usize];
            let (k, door) = sp.doors.iter().enumerate().min_by(|a, b| apart(&w.her.v, &a.1.address).total_cmp(&apart(&w.her.v, &b.1.address))).unwrap();
            if apart(&w.her.v, &door.address) > r.door.2 {
                return Err(format!("no door is within {} of her address", r.door.2));
            }
            w.her.doors.insert((l, k as u8));
            w.her.gate = Some(things::stand(w));
            w.her.back = None;
            match door.to {
                Beyond::Star(s) => {
                    // Another star is another world. Without a ship she comes out on the ground.
                    let n = crate::system::world_of(w, r, s);
                    let s = crate::system::star_of(w, r, n);
                    if crate::system::ship(w, r).is_some() {
                        let h = r.guess("arrive_height");
                        w.her.realm = Realm::Space;
                        w.her.travel = Some(Travel { to: (n, s, 0), section: None, p: Some([s as f32, 0.0, h]) });
                        w.her.orbit = steady(h);
                        w.her.done(format!("The door opened on another star. She is in world {n}, over body 0, at height {h:.0}."), Value::Null);
                    } else {
                        w.her.realm = Realm::Map;
                        w.her.travel = Some(Travel { to: (n, s, 0), section: None, p: None });
                        w.her.done(format!("The door opened under another star. She is in world {n}, on the shore of body 0, since she has no ship to be in orbit with."), Value::Null);
                    }
                }
                Beyond::World(n) => {
                    let n = if n == w.number { n + 1 } else { n };
                    w.her.realm = Realm::Map;
                    let s = crate::system::star_of(w, r, n);
                    w.her.travel = Some(Travel { to: (n, s, 0), section: None, p: None });
                    w.her.done(format!("The door opened on world {n}. She is on the shore of body 0."), Value::Null);
                }
            }
            Ok(None)
        }
        "eat" => {
            if w.her.at().is_none() {
                return Err(if w.her.trip.is_some() { "nothing grows between two bodies" } else { "there is no food in a Liminal space" }.into());
            }
            let from = fuel(w, r).0.energy;
            Ok(Some(Doing::Eat { from, ate: vec![], wait: t + 2.0 * r.guess("mouthful_every_seconds") as f64 }))
        }
        "say" => {
            // Her voice goes to her companion, not into the world, so it works anywhere.
            let text: String = s["text"].as_str().unwrap_or("").chars().take(400).collect();
            if text.is_empty() {
                return Err("it needs text to say".into());
            }
            w.her.results.push(json!({"ok": true, "text": format!("“{text}”"), "said": text}));
            Ok(None)
        }
        "wait" => Ok(Some(Doing::Until(t + num("seconds")?.clamp(0.0, 600.0), "Waited.".into()))),
        "sense" => {
            if let Realm::Liminal(l) = w.her.realm {
                let mut a: Vec<f32> = (0..r.liminal[l as usize].doors.len()).map(|d| door_amp(r, l, &w.her.v, d, w.her.bred.door)).filter(|&a| a >= 1.0).collect();
                a.sort_by(|a, b| b.total_cmp(a));
                w.her.done(format!("She hears {} doors on {} Hz.", a.len(), r.door.0), json!({"loudness": a, "distance": a.iter().map(|&x| door_far(r, l, x, w.her.bred.door)).collect::<Vec<_>>()}));
                return Ok(None);
            }
            let max = my_rate(w);
            let asked: Vec<u8> = match s["channels"].as_array() {
                Some(a) if !a.is_empty() => a.iter().filter_map(|c| c.as_u64()).filter(|c| (1..=64).contains(c)).map(|c| c as u8).collect(),
                _ => (1..=max).collect(),
            };
            let can: Vec<u8> = asked.iter().copied().filter(|&c| c <= max).collect();
            if can.is_empty() {
                return Err(format!("this body hears only channels 1 to {max}"));
            }
            let sets: Vec<Vec<u8>> = can.chunks(w.her.tuned(t) as usize).map(|c| c.to_vec()).collect();
            Ok(Some(Doing::Sense { sets, next: t + r.guess("sense_seconds") as f64, found: BTreeMap::new(), channels: can }))
        }
        "act" => act(w, r, s, t),
        "command" => command(w, r, s, t).map(Some),
        "become" => {
            if w.her.body.is_some() {
                return Err("she must return to herself first".into());
            }
            let id = num("id")? as u32;
            let i = known(w, id)?;
            // With the Underworld she steps straight out of a dying body into another near it.
            let out = w.her.fell.filter(|f| w.her.law.step_out > 0.0 && t <= f.1 + 30.0 && dist(w.all[i].at(), f.0) <= w.her.law.step_out).is_some();
            if !out && off_her(w, w.all[i].at()) > r.guess("touch_cells") {
                return Err(format!("creature {id} is not close enough to touch"));
            }
            let chance = things::chance(w, id, t);
            if !out && !things::agrees(w, id, t) {
                w.her.plan.clear();
                let text = format!("{} did not accept her this time. The chance was {:.0} in 100.", name(w, r, id), chance * 100.0);
                w.her.results.push(json!({"ok": false, "text": text}));
                return Ok(None);
            }
            w.her.fell = None;
            w.all[i].hers = true;
            w.all[i].v = [0.0; 3];
            w.her.p = w.all[i].p;
            w.her.body = Some(id);
            w.her.obs = Default::default();
            let text = format!("She became {}.", name(w, r, id));
            w.say("daughter", text.clone(), id);
            w.her.done(text, Value::Null);
            Ok(None)
        }
        "return" => {
            let id = w.her.body.ok_or("she is already herself")?;
            if let Some(c) = w.get(id) {
                c.hers = false;
            }
            w.her.body = None;
            w.her.done(format!("She left {} and is herself again.", name(w, r, id)), Value::Null);
            Ok(None)
        }
        "write" => {
            let me = w.her.body.ok_or("she must be in a body to use its time crystal")?;
            let b = w.at(me).unwrap();
            let sp = &r.species[w.all[b].sp as usize];
            let want = s["pattern"].as_str().unwrap_or("");
            let pair = (0..16u8).find(|&p| r.patterns[p as usize].as_deref().is_some_and(|n| n.eq_ignore_ascii_case(want))).ok_or(format!("there is no pattern called {want}"))?;
            let target = s["on"].as_u64().map(|v| v as u32).unwrap_or(me);
            if pair != sp.native_pair && (target != me || w.her.learned & (1 << pair) == 0) {
                return Err(if target != me { format!("a crystal can write only its native pattern, {}, on another creature", r.pattern_name(sp.native_pair)) }
                    else { format!("she has not learned {want}, and this crystal's native pattern is {}", r.pattern_name(sp.native_pair)) });
            }
            let ti = if target == me { b } else { known(w, target)? };
            if target != me && off_her(w, w.all[ti].at()) > r.guess("touch_cells") {
                return Err(format!("creature {target} is not close enough to touch"));
            }
            let c = &w.all[ti];
            let (csp, g) = (&r.species[c.sp as usize], &c.g);
            // Find the block: the one she names, or the first with room for the pair.
            let block = s["block"].as_str().unwrap_or("");
            let mut slots: Vec<Slot> = (0..g.nv).map(Slot::Verb).chain((0..g.ns).map(Slot::Sense)).chain((0..g.nr).map(Slot::Rate)).collect();
            slots.push(Slot::Code);
            if target == me && pair == sp.native_pair && block.is_empty() {
                slots.insert(0, csp.native_slot);
            }
            let fits = |sl: &Slot| match *sl {
                _ if block.is_empty() => true,
                Slot::Verb(i) => r.verbs[g.verb[i as usize] as usize].eq_ignore_ascii_case(block),
                Slot::Sense(i) => r.senses[g.sense[i as usize] as usize >> 2].eq_ignore_ascii_case(block),
                Slot::Rate(i) => block.eq_ignore_ascii_case(&format!("rate {}", i + 1)),
                Slot::Code => block.eq_ignore_ascii_case("species"),
            };
            let mut why = format!("{} has no block called {block}", csp.name);
            for slot in slots.into_iter().filter(fits) {
                match methylate(csp, g, &mut c.marks.clone(), pair, slot) {
                    Ok(_) => {
                        let beat = 64.0 / w.all[b].g.rate_of(0) as f64;
                        return Ok(Some(Doing::Write { at: (w.all[b].crystal + beat).max(t), target, pair, slot }));
                    }
                    Err(e) => why = e,
                }
            }
            Err(why)
        }
        other => Err(format!("\"{other}\" is not an action she has")),
    }
}

/// Send one verb on one channel. Each creature that hears it answers on the
/// same channel, and she learns only the answers that reach her.
fn command(w: &mut World, r: &Rules, s: &Value, t: f64) -> Result<Doing, String> {
    let hz = s["channel"].as_u64().filter(|c| (1..=64).contains(c)).ok_or("the channel must be 1 to 64 Hz")? as u8;
    let v = s["verb"].as_str().unwrap_or("");
    let verb = r.verbs.iter().position(|n| n.eq_ignore_ascii_case(v)).ok_or(format!("there is no verb called {v}"))? as u8;
    let to = s["to"].as_u64().map(|x| x as u32);
    let only = match s["species"].as_str() {
        Some(n) => Some(r.species.iter().position(|x| x.name.eq_ignore_ascii_case(n)).ok_or(format!("there is no species called {n}"))? as u8),
        None => None,
    };
    // One of the nine commands may say whom or what it is about.
    let aim: String = s["aim"].as_str().unwrap_or("").trim().chars().take(60).collect();
    if !aim.is_empty() && r.minds.command(verb).is_none() { return Err(format!("{} takes no aim", r.verbs[verb as usize])) }
    let at = w.her.at().ok_or("nothing in this Liminal space can answer a command")?;
    let amp = w.her.amplitude(t);
    if !std::mem::take(&mut w.her.free) && w.her.law.channels == 0 {
        spend(w, r, r.energy.send(r.command_letters, amp) * w.her.stat("message_cost").0 * w.her.bred.send, "that command")?;
    }
    let any = std::mem::take(&mut w.her.wide);
    let whole = w.her.boost("attenuation", t).0 == 0.0;
    let letters = r.command_letters * (w.her.boost("message_seconds", t).0 * w.her.stat("message_seconds").0) as f64;
    w.send(at, 0, hz, amp, letters, t, Message::Command { verb, to, only, any, aim });
    let fading = w.her.stat("message_fading").0;
    let s = w.signals.last_mut().unwrap();
    (s.whole, s.fading) = (whole, fading);
    // How long an answer can take: both messages, the slowest way to the edge
    // of her reach and back, and the random pause if she asked more than one.
    let slow = |z: usize| r.reach(amp, z as u8, hz) / fading / r.carry[z];
    let far = if at.space { slow(0) } else { (1..=ROCK as usize).map(slow).fold(0.0, f32::max) };
    let trip = (r.command_letters + r.reply_letters) / hz as f64 + 2.0 * far as f64;
    let (gap, most) = if to.is_some() { (trip, trip) } else { (trip + r.pause * r.reply_letters / hz as f64, trip + r.give_up) };
    let text = format!("Sent {} on {hz} Hz, reach about {:.0} cells.", r.verbs[verb as usize], r.reach(amp, w.zone(at), hz) / fading);
    Ok(Doing::Listen { since: t, until: t + gap.min(most), gap, most: t + most, to, text, answers: vec![], jammed: 0 })
}

/// She uses a verb of the body she is in. What it does depends on its family.
/// A jump: one level up and, if a way is given, up to two cells on. It clears one
/// block or one step of rock. In water and in the air it is a stroke upward.
fn jump(w: &mut World, r: &Rules, s: &Value, t: f64) -> Result<Doing, String> {
    if w.her.realm != Realm::Map { return Err("she can jump only in the sea, on land and in the air".into()) }
    let me = w.her.body.and_then(|b| w.at(b));
    if me.is_some_and(|i| !w.all[i].g.moves()) { return Err("this body never leaves its place".into()) }
    if me.is_some_and(|i| t < w.all[i].trapped) || w.her.has("rooted", t) { return Err("she is held fast".into()) }
    if t - w.her.jumped < (r.guess("jump_again_seconds") + r.guess("jump_seconds")) as f64 { return Err("she has only just jumped".into()) }
    if w.her.fall != 0.0 { return Err("she has nothing under her to jump from".into()) }
    let (from, legs) = (w.her.p, w.legs(r, me));
    let c = cell(from);
    let up = [from[0], from[1], from[2] - 1.0];
    if !inside(up) || w.grid[cell(up)] >= ROCK { return Err("there is no room above her".into()) }
    // In water and on the wing it is one stroke upward; at the top of the water she leaps out of it.
    let stroke = legs.flies || (w.watery(c) && w.watery(cell(up)) && !legs.sinks);
    let floor = legs.sinks && w.deep(c);
    if floor && w.bottom(c, legs) != c { return Err("there is only water under her, and she cannot swim yet".into()) }
    if stroke && !fits(w, r, me, up) { return Err("there is no room above her".into()) }
    let (f, store) = fuel(w, r);
    if f.energy < store * 0.25 { return Err("she is too weak to jump, and needs to eat first".into()) }
    let cost = if w.her.body.is_some() { store * 0.01 } else { 1.0 };
    spend(w, r, cost, "a jump")?;
    w.her.jumped = t;
    if stroke { return Ok(Doing::Jump { from, to: Some(up), run: [0.0; 2], at: t }) }
    let way = [0, 1].map(|k| s["toward"][k].as_f64().unwrap_or(0.0) as f32);
    let long = way[0].hypot(way[1]);
    // She goes as high as the pull of this body lets her, or until her head meets something.
    let push = w.pull.push(if floor { 1.15 } else { w.pull.leap });
    let across = if long < 1e-3 { 0.0 } else { w.pull.far / (2.0 * push / w.pull.by) / long };
    (w.her.fall, w.her.holds) = (-push, false);
    Ok(Doing::Jump { from, to: None, run: way.map(|x| x * across), at: t })
}

fn act(w: &mut World, r: &Rules, s: &Value, t: f64) -> Result<Option<Doing>, String> {
    let me = w.her.body.ok_or("she has no such verb as herself; she must be in a body")?;
    let v = s["verb"].as_str().unwrap_or("");
    let i = w.at(me).ok_or("that body is no longer alive")?;
    let verb = r.verbs.iter().position(|n| n.eq_ignore_ascii_case(v)).filter(|&n| w.all[i].reads().has_verb(n as u8)).ok_or(format!("this body has no verb called {v}"))? as u8;
    let v = &r.verbs[verb as usize];
    if w.all[i].fuel.energy <= 0.0 {
        return Err("this body has no energy left".into());
    }
    w.all[i].hush = 0.0;
    if let Some(x) = r.minds.command(verb).filter(|x| x.name != "Search") { return do_command(w, r, i, &x.name, s, t) }
    let (sp, at, hears) = (w.all[i].sp, w.all[i].at(), w.hears(r, &w.all[i]));
    match verb >> 4 {
        0 => {
            // Attune: she learns of every creature this body can sense from here.
            let loudest = |c: &Creature| r.species[c.sp as usize].channels.iter().filter(|&&h| h <= hears).map(|&h| w.bio_far(r, c, at, h, w.her.stat("sense_reach").0)).fold(0.0, f32::max);
            let mut near: Vec<(f32, u32, At)> = w.all.iter().filter(|c| c.id != me && c.iron > 0).map(|c| (loudest(c), c.id, c.at())).filter(|x| x.0 >= 1.0).collect();
            near.sort_by(|a, b| b.0.total_cmp(&a.0));
            for &(_, id, p) in &near {
                w.her.known.insert(id, (p, t));
            }
            let text = match near.first() {
                None => format!("{v}: nothing is near enough to sense."),
                Some(&(_, id, p)) => format!("{v}: {} is the strongest, at {}{}.", name(w, r, id), place(p), if near.len() > 1 { format!(", and {} more are near", near.len() - 1) } else { String::new() }),
            };
            let data = near.iter().take(12).map(|x| json!({"id": x.1, "species": r.species[w.all[w.at(x.1).unwrap()].sp as usize].name, "at": place(x.2)})).collect();
            w.her.done(text, data);
            Ok(None)
        }
        1 => {
            // Connect: its own kind hears it, and each may come.
            let amp = w.all[i].loud(r, t);
            spend(w, r, r.energy.send(r.command_letters, amp), v)?;
            let kin: Vec<usize> = (0..w.all.len()).filter(|&j| w.all[j].sp == sp && w.all[j].id != me && w.sent(r, at, w.all[j].at(), amp, hears) >= 1.0).collect();
            let mut come = 0;
            for &j in &kin {
                let (id, p) = (w.all[j].id, w.all[j].at());
                w.her.known.insert(id, (p, t));
                if w.all[j].g.moves() && things::follows(w, r, id, t) {
                    w.all[j].order = Some((Order::Come, t + r.guess("obey_for_seconds") as f64));
                    come += 1;
                }
            }
            w.her.done(format!("{v}: {} of its kind heard, and {come} {} coming.", kin.len(), if come == 1 { "is" } else { "are" }), Value::Null);
            Ok(None)
        }
        2 => {
            // Grow: it holds fast, and nothing can knock or trap it.
            let long = r.guess("hold_fast_seconds") as f64;
            w.all[i].held = t + long;
            Ok(Some(Doing::Until(t + long, format!("{v}: it held fast for {long:.0} seconds, safe from blows and traps."))))
        }
        _ if at.space => {
            let h = at.p[2] + if ["Sail", "Rise", "Climb", "Fly"].contains(&v.as_str()) { 8.0 } else { 0.0 };
            begin(w, r, &json!({"do": "move", "height": h.round().clamp(1.0, 64.0)}), t)
        }
        _ => {
            // Travel: a dash the way she faces.
            let way = match v.as_str() {
                "Dive" => [0.0, 0.0, 1.0],
                "Rise" | "Climb" => [0.0, 0.0, -1.0],
                _ => [0, 1, 2].map(|k| s["toward"][k].as_f64().unwrap_or(if k == 0 { 1.0 } else { 0.0 }) as f32),
            };
            let long = way.iter().map(|x| x * x).sum::<f32>().sqrt().max(1e-6);
            let steps = (1..=r.guess("dash_cells") as usize).map(|k| [0, 1, 2].map(|a| at.p[a] + way[a] / long * k as f32));
            let end = steps.take_while(|&p| inside(p) && w.may_be_in(r, &w.all[i], w.grid[cell(p)])).last().ok_or(format!("there is no room to {} that way", v.to_lowercase()))?;
            let mut go = begin(w, r, &json!({"do": "move", "x": end[0], "y": end[1], "depth": end[2]}), t)?;
            if let Some(Doing::Move { dash, .. }) = &mut go {
                *dash = r.guess("dash_speed_factor");
            }
            Ok(go)
        }
    }
}

const TOUCH: f32 = 2.5; // as in a mind's moves
/// She does one of the nine commands in the body she is in. Search is an ordinary look around, in `act`.
fn do_command(w: &mut World, r: &Rules, i: usize, name_of: &str, s: &Value, t: f64) -> Result<Option<Doing>, String> {
    let (me, at, hears) = (w.all[i].id, w.all[i].at(), w.hears(r, &w.all[i]));
    match name_of {
        "Collect" => return crate::origin::gather(w, r, s, t),
        "Take" => return things::take(w, r, s).map(|_| None),
        "Put" => {
            // The last thing she picked up, if she does not say which.
            let last = json!({"item": w.her.bag.last().map(|x| x.id)});
            return things::put(w, r, if s["item"].is_null() && !w.her.bag.is_empty() { &last } else { s }).map(|_| None);
        }
        _ => {}
    }
    // The creature she named, or the nearest that this body senses. Only what can move can be trapped or charged.
    let named = s["to"].as_u64().map(|x| x as u32);
    let fits = |c: &&Creature| c.id != me && c.iron > 0 && c.space == at.space && named.is_none_or(|n| n == c.id) && (!["Trap", "Charge"].contains(&name_of) || c.g.moves());
    let (far, id) = w.all.iter().filter(fits).map(|c| (dist(c.at(), at), c)).filter(|x| x.0 <= r.energy.notice.max(TOUCH) || w.felt(r, x.1, at, hears)).map(|x| (x.0, x.1.id)).min_by(|a, b| a.0.total_cmp(&b.0))
        .ok_or(format!("this body senses nothing to {}", name_of.to_lowercase()))?;
    let who = name(w, r, id);
    let j = w.at(id).unwrap();
    w.her.known.insert(id, (w.all[j].at(), t));
    match name_of {
        "Attack" | "Trap" => {
            if far > TOUCH { return Err(format!("{who} is the nearest, and it is {far:.0} cells away, out of reach")) }
            if t < w.all[j].held { return Err(format!("{who} holds fast, so nothing can hurt or trap it now")) }
            let store = r.energy.diets[w.all[i].sp as usize].store;
            if name_of == "Trap" && t < w.all[j].trapped { return Err(format!("{who} is held already")) }
            spend(w, r, store * 0.01, "that")?;
            if name_of == "Trap" { w.all[j].trapped = t + 10.0 }
            let had = w.all[j].iron;
            w.hurt(r, j, if name_of == "Trap" { 2 } else { 0 });
            let left = w.at(id).map_or(0, |j| w.all[j].iron);
            let (hit, dead) = (left < had, left == 0);
            let text = match (name_of, hit) {
                ("Trap", _) => format!("Trap: {who} is held for 10 seconds."),
                (_, true) => format!("Attack: the blow took one iron from {who}."),
                _ => format!("Attack: the blow did nothing to {who}."),
            };
            w.her.done(text + if dead { " It died." } else { "" }, Value::Null);
            Ok(None)
        }
        _ => {
            if name_of == "Charge" && far > 14.0 { return Err(format!("{who} is the nearest, and it is too far away to charge")) }
            let mut go = begin(w, r, &json!({"do": "move", "to": id}), t)?;
            if let Some(Doing::Move { dash, give_up, .. }) = &mut go {
                match name_of {
                    "Stalk" => { *dash = 0.6; w.all[i].hush = t + 60.0; *give_up = t + 60.0 }
                    "Charge" => { *dash = 2.2; *give_up = t + 30.0; w.her.plan.push_front(json!({"do": "ram", "to": id})) }
                    _ => {}
                }
            }
            Ok(go)
        }
    }
}
/// The end of a charge.
fn ram(w: &mut World, r: &Rules, s: &Value, t: f64) -> Result<(), String> {
    let me = w.her.body.and_then(|b| w.at(b)).ok_or("she can charge only in a body")?;
    if !w.all[me].reads().verb[..w.all[me].reads().nv as usize].iter().any(|v| r.minds.command(*v).is_some_and(|x| x.name == "Charge")) { return Err("this body cannot charge".into()) }
    let id = s["to"].as_u64().unwrap_or(0) as u32;
    let j = w.at(id).ok_or("it is no longer alive")?;
    let who = name(w, r, id);
    if dist(w.all[j].at(), w.all[me].at()) > TOUCH { return Err(format!("{who} got away")) }
    if t < w.all[j].held { return Err(format!("{who} held fast, and the charge did nothing")) }
    w.all[j].trapped = w.all[j].trapped.max(t + 3.0);
    w.her.done(format!("Charge: {who} is stunned for 3 seconds."), Value::Null);
    Ok(())
}

/// A creature has heard a command at time `t`. It decides and acts. Returns its answer.
pub fn obey(w: &mut World, r: &Rules, id: u32, verb: u8, aim: &str, hz: u8, t: f64) -> Option<Value> {
    let i = w.at(id)?;
    let c = &w.all[i];
    let mut a = json!({"id": id, "species": r.species[c.sp as usize].name});
    let (cp, camp) = (c.at(), r.iron_amp * c.iron as f32);
    if !c.reads().has_verb(verb) {
        a["answer"] = json!(if c.g.has_verb(verb) { "no, the part of me that leads does not use that verb now" } else { "no, that verb is not in my strand" });
    } else if !crate::mind::obeys(w, r, i) || !things::follows(w, r, id, t) {
        a["answer"] = json!("no");
    } else if let Some(x) = r.minds.command(verb).filter(|x| x.name != "Search" || !aim.is_empty()) { // asked to search for nothing in particular, it tells what it senses
        a["answer"] = json!(crate::mind::told_to(w, r, i, x, aim, t));
    } else {
        let until = t + r.guess("obey_for_seconds") as f64;
        a["answer"] = json!(match verb >> 4 {
            0 => {
                // Attune: it gives what it senses.
                let hears = w.hears(r, &w.all[i]);
                let mut near: Vec<(f32, &Creature)> = w.all.iter().filter(|o| o.id != id && o.iron > 0)
                    .flat_map(|o| r.species[o.sp as usize].channels.iter().filter(|&&h| h <= hears).map(move |&h| (o, h)))
                    .map(|(o, h)| (w.bio(r, o, cp, h), o)).filter(|x| x.0 >= 1.0).collect();
                near.sort_by(|a, b| b.0.total_cmp(&a.0));
                match near.first() {
                    Some((_, o)) => format!("yes, I sense {} at {}", r.species[o.sp as usize].name, place(o.at())),
                    None => "yes, I sense nothing nearby".into(),
                }
            }
            1 => {
                // Connect: it names the others of its kind it can reach.
                let sp = w.all[i].sp;
                let n = w.all.iter().filter(|o| o.sp == sp && o.id != id && w.sent(r, cp, o.at(), camp, hz) >= 1.0).count();
                format!("yes, {n} of my kind can hear me")
            }
            2 => {
                w.all[i].order = Some((Order::Stay, until));
                "yes, I will stay here and do it".into()
            }
            _ => {
                w.all[i].order = Some((Order::Come, until));
                "yes, I am coming to you".to_string()
            }
        });
    }
    Some(a)
}

/// An answer has reached her at time `t`. `clear` is false if others covered it.
pub fn answered(w: &mut World, r: &Rules, id: u32, from: At, hz: u8, asked: f64, mut a: Value, clear: bool, t: f64) {
    let rate = w.her.body.and_then(|b| w.at(b)).map_or(64, |i| w.hears(r, &w.all[i]));
    if hz > rate {
        return; // the body she is in cannot hear this channel
    }
    if clear {
        w.her.known.insert(id, (from, t));
    }
    if let Some(Doing::Listen { since, until, gap, most, answers, jammed, .. }) = &mut w.her.now {
        if asked != *since {
            return; // a late answer to an earlier command
        }
        *until = (t + *gap).min(*most);
        if clear {
            a["after_seconds"] = json!(((t - *since) * 1000.0).round() / 1000.0);
            answers.push(a);
        } else {
            *jammed += 1;
        }
    }
}

/// Every cell she can come to on foot, by climbing or swimming from where she is. With `wet` also through deep water
/// when she cannot swim.
pub fn reached(w: &World, r: &Rules, wet: bool) -> Vec<bool> {
    let who = w.her.body.and_then(|b| w.at(b));
    let legs = w.legs(r, who);
    let from = cell(w.her.p);
    let ok = may_go(w, r, None, wet);
    let (mut seen, mut q, mut next) = (vec![false; w.grid.len()], vec![from], vec![]);
    seen[from] = true;
    while let Some(c) = q.pop() {
        w.onward(c, legs, &ok, &mut next);
        for &n in &next { if !seen[n] { seen[n] = true; q.push(n) } }
    }
    seen
}
/// The shortest way through cells she may enter, last step first. While she has to hold her breath,
/// a step under water counts as four, so she swims at the surface where she can.
pub(crate) fn route(w: &World, r: &Rules, end: P) -> Option<Vec<usize>> {
    let who = w.her.body.and_then(|b| w.at(b));
    let legs = w.legs(r, who);
    let (from, to) = (cell(w.her.p), cell(end));
    let ok = may_go(w, r, Some(to), false);
    if !ok(to) {
        return None;
    }
    let lungs = crate::breath::hers(w, r);
    let holds = lungs.air && !lungs.water && !crate::breath::geared(w, r);
    let step = |c: usize| if holds && w.watery(c) && c >= N * N && w.watery(c - N * N) { 4 } else { 1 };
    let mut prev = vec![u32::MAX; w.grid.len()];
    let mut cost = vec![u32::MAX; w.grid.len()];
    // One line for each cost from now to four steps on.
    let mut lines: [Vec<usize>; 5] = Default::default();
    let mut next = vec![];
    (prev[from], cost[from]) = (from as u32, 0);
    lines[0].push(from);
    let (mut far, mut idle) = (0u32, 0);
    while idle < 5 {
        let line = std::mem::take(&mut lines[far as usize % 5]);
        if line.is_empty() { (far, idle) = (far + 1, idle + 1); continue }
        idle = 0;
        for c in line {
            if cost[c] != far { continue }
            if c == to {
                let (mut path, mut c) = (vec![to], to);
                while c != from {
                    c = prev[c] as usize;
                    if c != from {
                        path.push(c);
                    }
                }
                return Some(path);
            }
            w.onward(c, legs, &ok, &mut next);
            for &n in &next {
                let t = far + step(n);
                if t < cost[n] {
                    (prev[n], cost[n]) = (c as u32, t);
                    lines[t as usize % 5].push(n);
                }
            }
        }
        far += 1;
    }
    None
}
/// Where she comes to stand when she goes to a point: there, or on the ground under it unless she can fly.
fn foot(w: &World, r: &Rules, end: P) -> P {
    let legs = w.legs(r, w.her.body.and_then(|b| w.at(b)));
    let c = cell(end);
    if legs.flies || !inside(end) || w.rests(c, legs.trees) { return end }
    let q = center(w.land(c, legs.trees));
    [end[0], end[1], q[2]]
}
/// Where she may go by herself: not into rock or heat, and without swimming not into water over her head, unless she
/// is in it already, has air with her, or is asked to go there.
fn may_go<'a>(w: &'a World, r: &'a Rules, to: Option<usize>, wet: bool) -> impl Fn(usize) -> bool + use<'a> {
    let who = w.her.body.and_then(|b| w.at(b));
    let (from, legs) = (cell(w.her.p), w.legs(r, who));
    let shy = !wet && legs.sinks && !w.deep(from) && !to.is_some_and(|t| w.deep(t)) && !crate::breath::geared(w, r);
    let rock = w.her.law.rock;
    let kinds = who.map(|i| (0..=20u8).map(|z| w.may_be_in(r, &w.all[i], z)).collect::<Vec<_>>());
    move |c| c == from || (!w.hot(c) && !(shy && w.deep(c)) && kinds.as_ref().map_or(w.grid[c] < ROCK || (rock && w.grid[c] == ROCK), |k| k.get(w.grid[c] as usize).copied().unwrap_or(false)))
}
/// How she goes now. In a jump from the ground she passes the branches, and comes down again.
fn legs_now(w: &World, r: &Rules) -> crate::weight::Legs {
    let mut legs = w.legs(r, w.her.body.and_then(|b| w.at(b)));
    if let Some(Doing::Jump { from, to: None, .. }) = w.her.now { legs.trees &= w.grid[cell(from)] == 3 }
    legs
}
/// Her weight. She stays up in water, in branches and in a body that flies, and hangs on to what she climbs.
fn weigh(w: &mut World, r: &Rules) {
    if w.her.realm != Realm::Map || !inside(w.her.p) { (w.her.fall, w.her.holds) = (0.0, false); return }
    let me = w.her.body.and_then(|b| w.at(b));
    let legs = legs_now(w, r);
    let c = cell(w.her.p);
    w.her.holds &= w.holdable(c) && !(w.rests(c, legs.trees) && !crate::breath::sinking(w, legs) && (w.her.p[2] - center(c)[2]).abs() < 0.01);
    let (p, fall) = w.sink(w.her.p, w.her.fall, 1.0 / TICKS as f32, legs, w.her.holds || (w.her.law.rock && (w.her.drive[2] != 0.0 || matches!(w.her.now, Some(Doing::Move { .. })))));
    (w.her.p, w.her.fall) = (p, fall);
    if let Some(i) = me { w.all[i].p = p }
}
/// How far something on the map is from her, once she has jumped for it.
pub fn off_her(w: &World, at: At) -> f32 { w.her.at().map_or(f32::INFINITY, |m| w.hop_to(m, at)) }
/// Whether she may be at this point of the map: for one with weight, whether she may be on the ground there.
fn fits(w: &World, r: &Rules, me: Option<usize>, p: P) -> bool {
    let Some(i) = me else { return inside(p) && (w.grid[cell(p)] < ROCK || (w.her.law.rock && w.grid[cell(p)] == ROCK)) };
    if !inside(p) { return false }
    let (c, legs) = (cell(p), w.legs(r, me));
    w.may_be_in(r, &w.all[i], w.grid[if legs.flies || w.grid[c] >= ROCK { c } else { w.land(c, legs.trees) }])
}
/// How many cells she is over the place where she would come down: 0 on the ground, in water, in a tree or when she can fly.
pub fn above(w: &World, r: &Rules) -> f32 {
    let legs = legs_now(w, r);
    if w.her.realm != Realm::Map || !inside(w.her.p) || legs.flies { return 0.0 }
    let c = cell(w.her.p);
    // In a leap out of water or a tree she is still over the cell she left.
    (center(w.land(c, legs.trees))[2] - w.her.p[2]).max(0.0) * if w.watery(c) { 0.0 } else { 1.0 }
}
