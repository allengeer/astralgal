//! The psyche: an animal's awareness, whole or split into as many as 21 segments. This file knows nothing of maps. It is
//! told what the animal notices, and says which stage its mind is in, which segment leads, and which move it begins.
//! What a move does in a world is in mind.rs.
use crate::genetics::{Genome, Rng};
use serde::{Deserialize, Serialize};
use std::collections::BTreeMap;

pub const MOST: usize = 21;
const NEVER: f64 = -1e9;
const REMEMBERS: usize = 8; // things in the memory of one segment
const PAGES: usize = 8; // the last things said in it

fn one() -> f32 { 1.0 }
fn rest() -> f64 { 5.0 }
fn pause() -> f64 { 15.0 }
fn long() -> f64 { 30.0 }
fn plain<T: Default + PartialEq>(x: &T) -> bool { *x == T::default() }
fn is_one(x: &f32) -> bool { *x == 1.0 }
fn is_yes(x: &bool) -> bool { *x }

/// How a mind is made. It is the same for every animal that has it.
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct Psyche {
    pub id: String,
    pub name: String,
    #[serde(default)]
    pub what: String,
    pub broadcast_hz: u8, // all segments hear this channel
    pub segments: Vec<Segment>,
    pub stages: Vec<Stage>, // it is born in the first
    #[serde(default)]
    pub links: Vec<Link>,
    #[serde(default)]
    pub triggers: Vec<Trigger>, // the first that holds is the one that acts
    #[serde(default)]
    pub moves: Vec<Move>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub pair: Option<Pair>,
}
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct Segment {
    pub name: String,
    #[serde(default)]
    pub what: String,
    pub hz: u8, // only this segment hears this channel
    #[serde(default, skip_serializing_if = "plain")]
    pub genome: String, // the part of the animal's own genome that is read while it leads, when it does not retain all of it
    #[serde(default, skip_serializing_if = "plain")]
    pub actions: Vec<String>, // its moves, the one it would rather do first
    #[serde(default)]
    pub attributes: Attributes,
}
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields, default)]
pub struct Attributes {
    #[serde(skip_serializing_if = "is_yes")]
    pub retain_memories: bool, // it takes over what the last leader remembers
    #[serde(skip_serializing_if = "is_yes")]
    pub retain_genome: bool, // it reads the whole genome of the animal, and not only a part
    #[serde(skip_serializing_if = "plain")]
    pub pack: bool, // it joins the moves that others of the same mind call for
    #[serde(skip_serializing_if = "is_yes")]
    pub obeys: bool, // it may do what Daughter asks
    #[serde(skip_serializing_if = "plain")]
    pub hidden_from: Vec<String>, // segments that do not know it is there
    #[serde(skip_serializing_if = "Option::is_none")]
    pub eats_below: Option<f32>, // the part of a full store at which it is hungry
    #[serde(skip_serializing_if = "is_one")]
    pub chase: f32,
    #[serde(skip_serializing_if = "is_one")]
    pub pace: f32,
}
impl Default for Attributes {
    fn default() -> Self { Attributes { retain_memories: true, retain_genome: true, pack: false, obeys: true, hidden_from: vec![], eats_below: None, chase: 1.0, pace: 1.0 } }
}
/// Which segments are awake. With none, the mind is whole and the animal is only itself.
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct Stage {
    pub name: String,
    #[serde(default)]
    pub awake: Vec<String>, // the first one leads
}
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct Link { pub from: String, pub to: String, pub kind: String }

/// When something happens to the mind, and what: it goes to another stage, or another segment leads.
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct Trigger {
    pub name: String,
    #[serde(rename = "in", default, skip_serializing_if = "plain")]
    pub stage: Vec<String>, // only in these stages
    #[serde(default, skip_serializing_if = "plain")]
    pub from: Vec<String>, // only while one of these leads
    pub when: When,
    pub go: Go,
    #[serde(default, skip_serializing_if = "plain")]
    pub says: String,
    #[serde(default = "rest")]
    pub rest: f64, // seconds before it can act again
}
#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "snake_case", deny_unknown_fields)]
pub enum Go {
    Stage(String),
    Lead(String),
    Along(String), // to the segment that a link of this kind points to
    Open,          // to one that nobody in its group is led by
}
/// Everything named here must hold.
#[derive(Clone, Debug, Default, Serialize, Deserialize, PartialEq)]
#[serde(deny_unknown_fields, default)]
pub struct When {
    #[serde(skip_serializing_if = "Option::is_none")] pub age: Option<f64>, // seconds, at least
    #[serde(skip_serializing_if = "Option::is_none")] pub stage_for: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")] pub lead_for: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")] pub deaths: Option<u32>, // times it was killed and got up again
    #[serde(skip_serializing_if = "Option::is_none")] pub died_within: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")] pub hurt_within: Option<f64>, // lost iron in the last so many seconds
    #[serde(skip_serializing_if = "Option::is_none")] pub safe_for: Option<f64>, // lost none for so long
    #[serde(skip_serializing_if = "Option::is_none")] pub fed_within: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")] pub energy_below: Option<f32>, // part of a full store
    #[serde(skip_serializing_if = "Option::is_none")] pub energy_above: Option<f32>,
    #[serde(skip_serializing_if = "Option::is_none")] pub trapped: Option<bool>,
    #[serde(skip_serializing_if = "Option::is_none")] pub carries: Option<bool>, // something it collected or took
    #[serde(skip_serializing_if = "Option::is_none")] pub full: Option<bool>, // as much as it can carry
    #[serde(skip_serializing_if = "Option::is_none")] pub night: Option<bool>,
    #[serde(skip_serializing_if = "Option::is_none")] pub prey_within: Option<f32>, // cells
    #[serde(skip_serializing_if = "Option::is_none")] pub her_within: Option<f32>, // Daughter
    #[serde(skip_serializing_if = "Option::is_none")] pub kin: Option<Kin>,
    #[serde(skip_serializing_if = "Option::is_none")] pub hurt_kin_within: Option<f32>,
    #[serde(skip_serializing_if = "Option::is_none")] pub trapped_kin_within: Option<f32>,
    #[serde(skip_serializing_if = "Option::is_none")] pub hungry_kin_within: Option<f32>,
    #[serde(skip_serializing_if = "Option::is_none")] pub group: Option<usize>, // at least so many others of the same mind
    #[serde(skip_serializing_if = "Option::is_none")] pub lead_shared: Option<bool>, // an older one in its group has the same leader
    #[serde(skip_serializing_if = "Option::is_none")] pub nobody_leads: Option<String>, // nor does it itself
    #[serde(skip_serializing_if = "Option::is_none")] pub called: Option<String>, // a segment, or "all"
    #[serde(skip_serializing_if = "Option::is_none")] pub knows: Option<Target>, // the leader remembers such a place
    #[serde(skip_serializing_if = "Option::is_none")] pub chance_per_minute: Option<f32>,
    #[serde(skip_serializing_if = "plain")] pub any: Vec<When>, // and one of these
}
#[derive(Clone, Copy, Debug, Serialize, Deserialize, PartialEq)]
#[serde(deny_unknown_fields)]
pub struct Kin { pub count: usize, pub within: f32 }

/// Something the whole body does, step by step, such as Stalk.
#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
#[serde(deny_unknown_fields)]
pub struct Move {
    pub name: String,
    #[serde(default, skip_serializing_if = "plain")]
    pub what: String,
    #[serde(default)]
    pub gene: String, // the verb it comes from, or several, of which it needs one
    #[serde(default, skip_serializing_if = "plain")]
    pub aim: String, // whom or what it is about: a species, "daughter", an item, a zone or a named spot. Empty: whatever is usual
    #[serde(default)]
    pub when: When,
    pub steps: Vec<Step>,
    #[serde(default, skip_serializing_if = "plain")]
    pub together: bool, // it calls the others of its mind to do the same
    #[serde(default = "pause")]
    pub rest: f64,
    #[serde(default = "long")]
    pub most: f64, // seconds, after which it gives up
}
#[derive(Clone, Copy, Debug, Serialize, Deserialize, PartialEq, Eq, PartialOrd, Ord)]
#[serde(rename_all = "snake_case")]
pub enum Target { Prey, Kin, HurtKin, TrappedKin, HungryKin, Food, HurtPlace, FedPlace, ToldPlace, Her }
#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "snake_case")]
pub enum Do {
    Go(Target),
    Away(Target),
    Circle(Target),            // to its far side, away from the others
    Between([Target; 2]),
    Wait(f64),
    Roam(f64),
    Strike(Target),            // after it, and eats it whether hungry or not
    Snare(Target),             // makes it immobile, which costs it one iron
    Share(Target),             // gives it a tenth of a full store
    Free(Target),
    Call(String),              // a segment, or "all", in every animal of this mind that hears it
    Hit(Target),               // a blow, which costs it one iron
    Ram(Target),               // straight at it, and it is stunned for a moment
    Follow(Target),            // stays near it
    // These use the aim of the move, and work on the map only.
    Search(f64),               // for so many seconds at most
    Collect(u16),              // so many from where they grow or lie wild; 0 for all it can carry
    Take(u16),                 // what somebody put down
    Put(bool),                 // all it carries, at the aim, or where its work began
}
#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
pub struct Step {
    #[serde(flatten)]
    pub act: Do,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub until: Option<f32>, // cells from it
    #[serde(rename = "for", default, skip_serializing_if = "Option::is_none")]
    pub seconds: Option<f64>,
    #[serde(default = "one", skip_serializing_if = "is_one")]
    pub pace: f32,
    #[serde(default = "one", skip_serializing_if = "is_one")]
    pub quiet: f32, // its biofield is this much of the usual
    #[serde(default, skip_serializing_if = "plain")]
    pub say: String,
}
/// How animals of the same mind work as one.
#[derive(Clone, Copy, Debug, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct Pair {
    pub within: f32,
    pub most: usize, // others
}

/// The mind of one animal.
#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
pub struct State {
    pub mind: String,
    pub born: f64,
    pub stage: u8,
    pub lead: Option<u8>,
    pub stage_at: f64,
    pub lead_at: f64,
    pub deaths: u32,
    pub died_at: f64,
    pub hurt_at: f64,
    pub fed_at: f64,
    pub memory: Vec<Vec<Memory>>, // for each segment
    pub said: Vec<Said>,
    pub acted: Vec<f64>, // when each trigger last did
    pub rested: BTreeMap<String, f64>,
    pub doing: Option<Doing>,
    #[serde(default, skip_serializing_if = "plain")]
    pub saved: Vec<Move>, // moves this animal's psyche has been given, for all segments
    #[serde(default, skip_serializing_if = "plain")]
    pub told: Option<Move>, // what Daughter asked it to do. It goes before its own moves and is forgotten once done
    #[serde(skip)]
    pub ended: bool, // the last move came to its end, and was not given up
    // Kept too, so that a map which is opened again goes on just as it was.
    #[serde(default, skip_serializing_if = "plain")]
    pub now: Drive,
    #[serde(default, skip_serializing_if = "plain")]
    pub near: Near,
}
/// Who it noticed when it last looked around.
#[derive(Clone, Debug, Default, Serialize, Deserialize, PartialEq)]
#[serde(default)]
pub struct Near { #[serde(skip_serializing_if = "plain")] pub prey: Option<u32>, #[serde(skip_serializing_if = "plain")] pub kin: Option<u32>, #[serde(skip_serializing_if = "plain")] pub hurt: Option<u32>, #[serde(skip_serializing_if = "plain")] pub trapped: Option<u32>, #[serde(skip_serializing_if = "plain")] pub hungry: Option<u32>, #[serde(skip_serializing_if = "plain")] pub group: Vec<u32>, #[serde(skip_serializing_if = "plain")] pub aims: BTreeMap<String, u32> }
#[derive(Clone, Copy, Debug, Serialize, Deserialize, PartialEq)]
pub struct Memory { pub what: Target, pub space: bool, pub p: [f32; 3], pub t: f64 }
#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
pub struct Said {
    pub t: f64,
    pub hz: u8,
    pub by: Option<u32>,      // another animal, or a voice inside
    pub from: Option<u8>,     // the segment that spoke; none for the whole animal
    pub to: Option<u8>,       // none for all
    pub heard: Vec<u8>,       // the segments that heard it
    pub nameless: Vec<u8>,    // those of them that do not know who spoke
    pub text: String,
}
#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
pub struct Doing {
    pub name: String,
    pub step: usize,
    pub began: f64,
    pub step_at: f64,
    pub target: Option<u32>, // the one it was called to
    #[serde(default)]
    pub joined: bool, // somebody else called for it
}
/// What the mind asks of the body until the next time it thinks.
#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
#[serde(default)]
pub struct Drive {
    pub eats: Option<f32>,
    pub chase: f32,
    pub pace: f32,
    pub quiet: f32,
    pub goal: Option<(bool, [f32; 3])>,
    pub still: bool,
    #[serde(skip_serializing_if = "plain")]
    pub errand: bool, // it may leave its zone as one with a program may
    #[serde(skip)] // read again from the leading segment when the map is opened
    pub genome: Option<Genome>,
}
impl Default for Drive {
    fn default() -> Self { Drive { eats: None, chase: 1.0, pace: 1.0, quiet: 1.0, goal: None, still: false, errand: false, genome: None } }
}

/// What the animal notices now. A distance is in cells, and missing when there is none.
#[derive(Clone, Debug, Default, Deserialize)]
#[serde(default)]
pub struct Facts {
    pub energy: f32, // part of a full store
    pub trapped: bool,
    pub carries: bool,
    pub full: bool,
    pub aims: BTreeMap<String, f32>, // the nearest of each species that one of its moves is about
    pub night: bool,
    pub prey: Option<f32>,
    pub her: Option<f32>,
    pub kin: Vec<f32>,
    pub hurt_kin: Option<f32>,
    pub trapped_kin: Option<f32>,
    pub hungry_kin: Option<f32>,
    pub group: Vec<Mate>,
    pub seconds: f32, // since it last thought
}
#[derive(Clone, Copy, Debug, Deserialize)]
pub struct Mate { pub lead: Option<u8>, pub older: bool }

impl Step {
    /// Those it cannot be done without.
    pub fn targets(&self) -> Vec<Target> {
        match &self.act {
            Do::Go(t) | Do::Away(t) | Do::Circle(t) | Do::Strike(t) | Do::Snare(t) | Do::Share(t) | Do::Free(t) | Do::Hit(t) | Do::Ram(t) | Do::Follow(t) => vec![*t],
            Do::Between(two) => two.to_vec(),
            _ => vec![],
        }
    }
    fn travels(&self) -> bool { matches!(self.act, Do::Go(_) | Do::Away(_) | Do::Circle(_) | Do::Between(_) | Do::Roam(_) | Do::Strike(_) | Do::Ram(_) | Do::Follow(_) | Do::Search(_) | Do::Collect(_) | Do::Take(_) | Do::Put(_)) }
}
impl Move {
    /// Whether this genome has what it takes: the gene of the move, and one to travel with if the move goes anywhere.
    pub fn can(&self, g: &Genome) -> bool {
        let verbs = &g.verb[..g.nv as usize];
        self.gene.split_whitespace().any(|b| verbs.iter().any(|v| is(b, "GCG", *v))) && (g.moves() || !self.steps.iter().any(|s| s.travels()))
    }
}

impl Psyche {
    pub fn read(v: &serde_json::Value) -> Result<Psyche, String> {
        let p: Psyche = serde_json::from_value(v.clone()).map_err(|e| format!("{}: {e}", v["name"].as_str().unwrap_or("this psyche")))?;
        p.check().map_err(|e| format!("{}: {e}", p.name))?;
        Ok(p)
    }
    pub fn seg(&self, name: &str) -> Option<u8> { self.segments.iter().position(|s| s.name == name).map(|k| k as u8) }
    fn check(&self) -> Result<(), String> {
        let n = self.segments.len();
        if !(1..=MOST).contains(&n) { return Err(format!("a psyche has 1 to {MOST} segments, and this has {n}")) }
        if self.id.is_empty() || self.name.trim().is_empty() { return Err("it needs a name".into()) }
        if self.stages.is_empty() { return Err("it needs at least one stage".into()) }
        let seg = |s: &String| if self.seg(s).is_some() { Ok(()) } else { Err(format!("there is no segment called {s}")) };
        let stage = |s: &String| if self.stages.iter().any(|x| x.name == *s) { Ok(()) } else { Err(format!("there is no stage called {s}")) };
        let mut hz = vec![self.broadcast_hz];
        for (k, s) in self.segments.iter().enumerate() {
            if s.name.trim().is_empty() || s.name == "all" || self.seg(&s.name) != Some(k as u8) { return Err(format!("\"{}\" cannot be the name of segment {}", s.name, k + 1)) }
            if hz.contains(&s.hz) { return Err(format!("{} needs a channel of its own, and {} Hz is taken", s.name, s.hz)) }
            hz.push(s.hz);
            if s.attributes.retain_genome != s.genome.trim().is_empty() { return Err(format!("{}: it either retains the whole genome or lists the part it reads", s.name)) }
            for b in s.genome.split_whitespace() { block(b, &["GCG", "AGA"]).map_err(|e| format!("{}: {e}", s.name))? }
            for a in &s.actions { if !self.moves.iter().any(|m| m.name == *a) { return Err(format!("{}: there is no move called {a}", s.name)) } }
            for h in &s.attributes.hidden_from { seg(h)?; if *h == s.name { return Err(format!("{h} cannot be hidden from itself")) } }
            let a = &s.attributes;
            if !(0.0..=4.0).contains(&a.chase) || !(0.0..=4.0).contains(&a.pace) || a.eats_below.is_some_and(|e| !(0.0..=1.0).contains(&e)) { return Err(format!("{}: chase and pace go from 0 to 4, and eats_below from 0 to 1", s.name)) }
        }
        if hz.iter().any(|h| !(1..=64).contains(h)) { return Err("channels go from 1 to 64 Hz".into()) }
        for (k, s) in self.stages.iter().enumerate() {
            if self.stages.iter().position(|x| x.name == s.name) != Some(k) { return Err(format!("two stages are called {}", s.name)) }
            for a in &s.awake { seg(a)? }
        }
        for l in &self.links { seg(&l.from)?; seg(&l.to)? }
        for t in &self.triggers {
            let named = |e: String| format!("trigger \"{}\": {e}", t.name);
            t.stage.iter().try_for_each(stage).and_then(|_| t.from.iter().try_for_each(seg)).map_err(named)?;
            match &t.go {
                Go::Stage(s) => stage(s),
                Go::Lead(s) => seg(s),
                Go::Along(k) => if self.links.iter().any(|l| l.kind == *k) { Ok(()) } else { Err(format!("no link is of the kind {k}")) },
                Go::Open => Ok(()),
            }.map_err(named)?;
            self.sound(&t.when).map_err(named)?;
        }
        for (k, m) in self.moves.iter().enumerate() {
            if self.moves.iter().position(|x| x.name == m.name) != Some(k) { return Err(format!("two moves are called {}", m.name)) }
            self.fits(m)?;
        }
        if self.pair.is_some_and(|p| p.most == 0 || p.most >= MOST || !(1.0..=64.0).contains(&p.within)) { return Err(format!("it can pair with 1 to {} others within 1 to 64 cells", MOST - 1)) }
        Ok(())
    }
    fn sound(&self, w: &When) -> Result<(), String> {
        if let Some(c) = &w.called { if c != "all" && self.seg(c).is_none() { return Err(format!("there is no segment called {c}")) } }
        if let Some(c) = &w.nobody_leads { if self.seg(c).is_none() { return Err(format!("there is no segment called {c}")) } }
        w.any.iter().try_for_each(|w| self.sound(w))
    }
    /// Whether a move can be saved to this psyche.
    pub fn fits(&self, m: &Move) -> Result<(), String> {
        let e = |x: String| Err(format!("move \"{}\": {x}", m.name));
        if m.name.trim().is_empty() || m.steps.is_empty() || m.steps.len() > 12 { return e("it needs a name and 1 to 12 steps".into()) }
        if m.aim.chars().count() > 60 { return e("the name of its aim is too long".into()) }
        if !(1.0..=300.0).contains(&m.most) || !(1.0..=3600.0).contains(&m.rest) { return e("it lasts 1 to 300 seconds and rests 1 to 3600".into()) }
        if m.gene.trim().is_empty() { return e("it needs a gene, since every action is part of the genome".into()) }
        for b in m.gene.split_whitespace() { if let Err(x) = block(b, &["GCG"]) { return e(x) } }
        if let Err(x) = self.sound(&m.when) { return e(x) }
        for s in &m.steps {
            if let Do::Call(to) = &s.act { if to != "all" && self.seg(to).is_none() { return e(format!("there is no segment called {to}")) } }
            if !(0.0..=4.0).contains(&s.pace) || !(0.0..=1.0).contains(&s.quiet) { return e("pace goes from 0 to 4, and quiet from 0 to 1".into()) }
        }
        Ok(())
    }
    /// Whether segment `a` knows of `b`.
    pub fn sees(&self, a: u8, b: u8) -> bool { a == b || !self.segments[b as usize].attributes.hidden_from.contains(&self.segments[a as usize].name) }
}

/// A block of six letters: a marker, then a descriptor in which N stands for any letter.
fn block(b: &str, marks: &[&str]) -> Result<(), String> {
    if b.len() == 6 && b.is_ascii() && marks.contains(&&b[..3]) && b[3..].bytes().all(|c| b"ACGTN".contains(&c)) { return Ok(()) }
    Err(format!("{b} is not a block of six letters that starts with {}", marks.join(" or ")))
}
/// Whether a block, which may have an N in it, names this descriptor.
pub fn is(b: &str, mark: &str, v: u8) -> bool {
    b.len() == 6 && b.starts_with(mark) && b.bytes().skip(3).zip([4, 2, 0]).all(|(c, at)| c == b'N' || c == b"ACGT"[(v >> at & 3) as usize])
}
/// The part of the animal's genome that these blocks name. It is never more than the animal has at that moment. A sense
/// keeps its own rate, and patterns stay with the genes they are in.
pub fn express(own: &Genome, blocks: &str) -> Genome {
    let reads = |mark: &str, v: u8| blocks.split_whitespace().any(|b| is(b, mark, v));
    let mut g = Genome { code_p: own.code_p, ..Genome::default() };
    for k in (0..own.nv as usize).filter(|k| reads("GCG", own.verb[*k])) {
        let n = g.nv as usize;
        (g.verb[n], g.verb_p[n], g.nv) = (own.verb[k], own.verb_p[k], g.nv + 1);
    }
    for k in (0..own.ns as usize).filter(|k| reads("AGA", own.sense[*k])) {
        let n = g.ns as usize;
        (g.sense[n], g.sense_p[n], g.rate[n], g.ns) = (own.sense[k], own.sense_p[k], own.rate_of(k) - 1, g.ns + 1);
        if k < own.nr as usize { g.rate_p[n] = own.rate_p[k] }
    }
    g.nr = g.ns;
    g
}

impl State {
    pub fn new(m: &Psyche, born: f64) -> State {
        let lead = m.stages[0].awake.first().and_then(|s| m.seg(s));
        State { mind: m.id.clone(), born, stage: 0, lead, stage_at: born, lead_at: born, deaths: 0, died_at: NEVER, hurt_at: NEVER, fed_at: NEVER, memory: vec![vec![]; m.segments.len()], said: vec![],
            acted: vec![NEVER; m.triggers.len()], rested: BTreeMap::new(), doing: None, saved: vec![], told: None, ended: false, now: Drive::default(), near: Near::default() }
    }
    /// Whether it can be the state of this mind, which may have been changed since it was kept.
    pub fn fits(&self, m: &Psyche) -> bool {
        let n = m.segments.len();
        self.mind == m.id && (self.stage as usize) < m.stages.len() && self.lead.is_none_or(|l| (l as usize) < n) && self.memory.len() == n && self.acted.len() == m.triggers.len()
            && self.said.iter().all(|s| s.from.iter().chain(&s.to).chain(&s.heard).chain(&s.nameless).all(|k| (*k as usize) < n)) && self.saved.iter().all(|x| m.fits(x).is_ok())
    }
    pub fn shift(&mut self, d: f64) {
        for x in [&mut self.born, &mut self.stage_at, &mut self.lead_at, &mut self.died_at, &mut self.hurt_at, &mut self.fed_at] { *x += d }
        for x in self.memory.iter_mut().flatten() { x.t += d }
        for x in &mut self.said { x.t += d }
        for x in self.acted.iter_mut().chain(self.rested.values_mut()) { *x += d }
        if let Some(x) = &mut self.doing { x.began += d; x.step_at += d }
    }
    pub fn awake(&self, m: &Psyche) -> Vec<u8> { m.stages[self.stage as usize].awake.iter().filter_map(|s| m.seg(s)).collect() }

    /// The leader remembers it. While the mind is whole, every segment will.
    pub fn remember(&mut self, x: Memory) {
        for (k, list) in self.memory.iter_mut().enumerate() {
            if self.lead.is_some_and(|l| l as usize != k) { continue }
            // The same place again only makes it newer.
            list.retain(|o| !(o.what == x.what && o.space == x.space && o.p.iter().zip(x.p).all(|(a, b)| (a - b).abs() < 2.0)));
            list.push(x);
            if list.len() > REMEMBERS { list.remove(0); }
        }
    }
    pub fn recall(&self, what: Target) -> Option<Memory> {
        self.memory.get(self.lead.unwrap_or(0) as usize)?.iter().rev().find(|x| x.what == what).copied()
    }
    /// It lost iron. Whether it was killed, or only trapped or hungry, is not the same.
    pub fn hurt(&mut self, killed: bool, space: bool, p: [f32; 3], t: f64) {
        self.hurt_at = t;
        if killed { self.deaths += 1; self.died_at = t }
        self.remember(Memory { what: Target::HurtPlace, space, p, t });
    }
    pub fn fed(&mut self, space: bool, p: [f32; 3], t: f64) {
        self.fed_at = t;
        self.remember(Memory { what: Target::FedPlace, space, p, t });
    }
    /// Something is said, on the channel of one segment or on the one all of them hear. Those asleep hear nothing.
    pub fn say(&mut self, m: &Psyche, from: Option<u8>, by: Option<u32>, to: Option<u8>, text: &str, t: f64) {
        let heard: Vec<u8> = self.awake(m).into_iter().filter(|k| to.is_none_or(|x| x == *k) && (by.is_some() || from != Some(*k))).collect();
        let nameless = heard.iter().copied().filter(|k| from.is_some_and(|f| !m.sees(*k, f))).collect();
        let hz = to.map_or(m.broadcast_hz, |k| m.segments[k as usize].hz);
        self.said.push(Said { t, hz, by, from, to, heard, nameless, text: text.into() });
        if self.said.len() > PAGES { self.said.remove(0); }
    }

    fn holds(&self, m: &Psyche, w: &When, f: &Facts, t: f64, rng: &mut Rng) -> bool {
        let near = |have: Option<f32>, want: Option<f32>| want.is_none_or(|w| have.is_some_and(|d| d <= w));
        let since = |at: f64, want: Option<f64>| want.is_none_or(|s| t - at >= s);
        let lately = |at: f64, want: Option<f64>| want.is_none_or(|s| t - at <= s);
        since(self.born, w.age) && since(self.stage_at, w.stage_for) && since(self.lead_at, w.lead_for) && since(self.hurt_at, w.safe_for)
            && lately(self.died_at, w.died_within) && lately(self.hurt_at, w.hurt_within) && lately(self.fed_at, w.fed_within)
            && w.deaths.is_none_or(|n| self.deaths >= n)
            && w.energy_below.is_none_or(|e| f.energy < e) && w.energy_above.is_none_or(|e| f.energy >= e)
            && w.trapped.is_none_or(|x| x == f.trapped) && w.carries.is_none_or(|x| x == f.carries) && w.full.is_none_or(|x| x == f.full) && w.night.is_none_or(|x| x == f.night)
            && near(f.prey, w.prey_within) && near(f.her, w.her_within)
            && near(f.hurt_kin, w.hurt_kin_within) && near(f.trapped_kin, w.trapped_kin_within) && near(f.hungry_kin, w.hungry_kin_within)
            && w.kin.is_none_or(|k| f.kin.iter().filter(|d| **d <= k.within).count() >= k.count)
            && w.group.is_none_or(|n| f.group.len() >= n)
            && w.lead_shared.is_none_or(|x| x == (self.lead.is_some() && f.group.iter().any(|g| g.older && g.lead == self.lead)))
            && w.nobody_leads.as_ref().is_none_or(|s| { let k = m.seg(s); self.lead != k && f.group.iter().all(|g| g.lead != k) })
            && w.called.as_ref().is_none_or(|s| self.said.iter().any(|x| t - x.t <= 5.0 && x.t > self.lead_at && if s == "all" { x.to.is_none() && x.by.is_some() } else { x.to.is_some() && x.to == m.seg(s) }))
            && w.knows.is_none_or(|k| self.recall(k).is_some())
            && (w.any.is_empty() || w.any.iter().any(|w| self.holds(m, w, f, t, rng)))
            && w.chance_per_minute.is_none_or(|p| rng.chance(p * f.seconds / 60.0))
    }
    /// Another segment leads from now on.
    pub fn hand_over(&mut self, m: &Psyche, to: Option<u8>, t: f64) {
        if to == self.lead { return }
        if let (Some(a), Some(b)) = (self.lead, to) {
            if m.segments[b as usize].attributes.retain_memories && m.sees(b, a) {
                for x in self.memory[a as usize].clone() { if !self.memory[b as usize].contains(&x) { self.memory[b as usize].push(x) } }
                let list = &mut self.memory[b as usize];
                list.sort_by(|a, b| a.t.total_cmp(&b.t));
                let extra = list.len().saturating_sub(REMEMBERS);
                list.drain(..extra);
            }
        }
        if to.is_none() {
            // Whole again: whatever any of them knew, all of them know.
            let mut all: Vec<Memory> = vec![];
            for x in self.memory.iter().flatten() { if !all.contains(x) { all.push(*x) } }
            all.sort_by(|a, b| a.t.total_cmp(&b.t));
            let extra = all.len().saturating_sub(REMEMBERS);
            all.drain(..extra);
            self.memory.fill(all);
        }
        (self.lead, self.lead_at, self.doing) = (to, t, None);
    }
    pub fn enter(&mut self, m: &Psyche, stage: u8, t: f64) {
        (self.stage, self.stage_at) = (stage, t);
        let awake = self.awake(m);
        // Whoever leads goes on, unless it is asleep in the new stage.
        if !self.lead.is_some_and(|l| awake.contains(&l)) { self.hand_over(m, awake.first().copied(), t) }
    }
    /// The first trigger that holds acts. Returns its number.
    pub fn turn(&mut self, m: &Psyche, f: &Facts, t: f64, rng: &mut Rng) -> Option<usize> {
        for (k, x) in m.triggers.iter().enumerate() {
            if !x.stage.is_empty() && !x.stage.contains(&m.stages[self.stage as usize].name) || t - self.acted[k] < x.rest { continue }
            if !x.from.is_empty() && !self.lead.is_some_and(|l| x.from.contains(&m.segments[l as usize].name)) { continue }
            let awake = self.awake(m);
            // One that would change nothing is passed over.
            let to = match &x.go {
                Go::Stage(s) => { if m.stages[self.stage as usize].name == *s { continue } None }
                Go::Lead(s) => m.seg(s),
                Go::Along(kind) => self.lead.and_then(|l| m.links.iter().find(|x| x.kind == *kind && x.from == m.segments[l as usize].name && m.seg(&x.to).is_some_and(|k| awake.contains(&k)))).and_then(|x| m.seg(&x.to)),
                Go::Open => {
                    let from = self.lead.and_then(|l| awake.iter().position(|a| *a == l)).unwrap_or(0);
                    (1..awake.len()).map(|k| awake[(from + k) % awake.len()]).find(|a| f.group.iter().all(|g| g.lead != Some(*a)))
                }
            };
            let stage = matches!(x.go, Go::Stage(_));
            if !stage && (to.is_none() || to == self.lead || !awake.contains(&to.unwrap())) { continue }
            if !self.holds(m, &x.when, f, t, rng) { continue }
            if let Go::Stage(s) = &x.go { self.enter(m, m.stages.iter().position(|x| x.name == *s)? as u8, t) } else { self.hand_over(m, to, t) }
            self.acted[k] = t;
            if !x.says.is_empty() { self.say(m, self.lead, None, None, &x.says, t) }
            return Some(k);
        }
        None
    }
    pub fn find<'a>(&'a self, m: &'a Psyche, name: &str) -> Option<&'a Move> { self.told.iter().chain(&self.saved).chain(&m.moves).find(|x| x.name == name) }
    /// The moves it can begin with this genome: those saved to it, then those of the segment that leads.
    pub fn choices<'a>(&'a self, m: &'a Psyche, own: &Genome) -> Vec<&'a Move> {
        let part = self.reads(m, own);
        let g = part.as_ref().unwrap_or(own);
        let of = self.lead.map(|l| m.segments[l as usize].actions.iter().filter_map(|a| m.moves.iter().find(|x| x.name == *a)).collect::<Vec<_>>()).unwrap_or_default();
        self.saved.iter().chain(of).filter(|x| x.can(g)).collect()
    }
    /// If it is doing nothing yet, the first of its moves that fits the moment.
    pub fn choose(&mut self, m: &Psyche, own: &Genome, f: &Facts, t: f64, rng: &mut Rng) -> Option<String> {
        if self.doing.is_some() { return None }
        let name = self.choices(m, own).into_iter().find(|x| self.rested.get(&x.name).is_none_or(|u| t >= *u) && if x.aim.is_empty() { self.holds(m, &x.when, f, t, rng) } else {
            // What it says of prey is then said of whom it is about.
            self.holds(m, &x.when, &Facts { prey: f.aims.get(&x.aim).copied(), ..f.clone() }, t, rng)
        })?.name.clone();
        self.begin(&name, None, false, t);
        Some(name)
    }
    pub fn begin(&mut self, name: &str, target: Option<u32>, joined: bool, t: f64) {
        self.doing = Some(Doing { name: name.into(), step: 0, began: t, step_at: t, target, joined });
    }
    pub fn finish(&mut self, m: &Psyche, t: f64) {
        let Some(d) = self.doing.take() else { return };
        let rest = self.find(m, &d.name).map_or(0.0, |x| x.rest);
        self.told = None;
        self.rested.insert(d.name, t + rest);
        self.rested.retain(|_, u| *u > t);
    }
    /// The part of the genome that the leader reads, or none if it reads all of it.
    pub fn reads(&self, m: &Psyche, own: &Genome) -> Option<Genome> {
        let s = &m.segments[self.lead? as usize];
        (!s.attributes.retain_genome).then(|| express(own, &s.genome))
    }
    /// What the leader changes in the body.
    pub fn drive(&self, m: &Psyche, own: &Genome) -> Drive {
        let Some(s) = self.lead.map(|l| &m.segments[l as usize]) else { return Drive::default() };
        let a = &s.attributes;
        Drive { eats: a.eats_below, chase: a.chase, pace: a.pace, genome: self.reads(m, own), ..Drive::default() }
    }
}
