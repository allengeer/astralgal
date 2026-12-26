//! The psyche of a creature in a world: what it notices, and what its moves do.
use crate::genetics::Genome;
use crate::jobs::{self, Errand, Got};
use crate::psyche::*;
use crate::world::*;
use serde_json::{json, Value};

const TOUCH: f32 = 2.5; // near enough to snare, repel, share or free
const HOLD: f64 = 10.0; // seconds in a snare
const STUNS: f64 = 3.0; // seconds after a charge
const GIVES: f32 = 0.1; // of a full store
const LETTERS: f64 = 6.0; // of a call
const LOOKS: u64 = 4; // it looks around once in so many quarter seconds
const TRIES: usize = 4; // of the nearest, how many it tries to sense
const FAR: f32 = 40.0; // it gives up on something farther away

pub struct Minds {
    pub all: Vec<Psyche>,
    pub of: Vec<Option<String>>, // the mind of each species, none for a unitary one
    own: usize, // how many are the design's own
    pub commands: Vec<Move>, // AG's nine, each with one gene of its own
}
impl Minds {
    pub fn load(v: &Value, species: impl Iterator<Item = String>) -> Result<Minds, String> {
        let all = v["psyches"].as_array().into_iter().flatten().map(Psyche::read).collect::<Result<Vec<_>, _>>()?;
        let of = species.map(|n| {
            let id = v["of_species"].as_object().into_iter().flatten().find(|(_, l)| l.as_array().is_some_and(|l| l.iter().any(|x| *x == n.as_str()))).map(|x| x.0.clone());
            match id { Some(id) if !all.iter().any(|m| m.id == id) => Err(format!("{n}: there is no psyche {id}")), id => Ok(id) }
        }).collect::<Result<_, _>>()?;
        let named = |x: &Value| v["commands"].as_array().is_some_and(|l| l.contains(&x["name"]));
        let commands = v["actions"].as_array().into_iter().flatten().filter(|x| named(x)).map(|x| serde_json::from_value(x.clone()).map_err(|e| format!("{}: {e}", x["name"]))).collect::<Result<_, _>>()?;
        Ok(Minds { own: all.len(), all, of, commands })
    }
    pub fn get(&self, id: &str) -> Option<&Psyche> { self.all.iter().find(|m| m.id == id) }
    pub fn fresh(&self, sp: u8, t: f64) -> Option<Box<State>> { self.get(self.of.get(sp as usize)?.as_ref()?).map(|m| Box::new(State::new(m, t))) }
    /// The command that a verb stands for, if it is one of the nine.
    pub fn command(&self, verb: u8) -> Option<&Move> { self.commands.iter().find(|x| is(&x.gene, "GCG", verb)) }
    /// Add one that somebody made, or change it. Those of the design stay as they are.
    pub fn make(&mut self, v: &Value) -> Result<Value, String> {
        let (p, fixed) = (Psyche::read(v)?, self.own);
        match self.all.iter().position(|m| m.id == p.id) {
            Some(k) if k < fixed => return Err(format!("{} is one of the design's own", p.name)),
            Some(k) => self.all[k] = p,
            None if self.all.len() >= fixed + 64 => return Err("there are 64 already".into()),
            None => self.all.push(p),
        }
        Ok(Value::Null)
    }
}

type Seen = Option<(u32, At, f32)>;

fn look(w: &World, r: &Rules, i: usize, m: &Psyche, t: f64) -> (Facts, Near) {
    let c = &w.all[i];
    let [mut near_kin, mut hurt, mut trapped, mut hungry]: [Seen; 4] = [None; 4];
    let (at, sp, s) = (c.at(), c.sp as usize, c.psyche.as_ref().unwrap());
    let hears = w.hears(r, c);
    let wide = m.pair.map_or(0.0, |p| p.within).max(r.bio_max).max(24.0);
    let (mut kin, mut mates, mut prey) = (vec![], vec![], vec![]);
    let calm = t < c.calm || w.asleep(r, c.sp, at) && c.fuel.energy >= 0.5 * r.energy.diets[sp].store;
    let pal = crate::jam::pal(w, c.id, t);
    let put = |to: &mut Seen, x: (u32, At, f32)| if to.is_none_or(|o| x.2 < o.2) { *to = Some(x) };
    for o in &w.all {
        if o.id == c.id || o.iron == 0 || o.space != c.space { continue }
        let d = dist(o.at(), at);
        if d > wide { continue }
        let x = (o.id, o.at(), d);
        if o.sp == c.sp {
            kin.push(d);
            put(&mut near_kin, x);
            if o.psyche.as_ref().is_some_and(|p| t - p.hurt_at < 10.0) { put(&mut hurt, x) }
            if t < o.trapped { put(&mut trapped, x) }
            if o.fuel.energy < 0.3 * r.energy.diets[sp].store { put(&mut hungry, x) }
        }
        if m.pair.is_some_and(|p| d <= p.within) && o.psyche.as_ref().is_some_and(|p| p.mind == s.mind) && o.sp == c.sp { mates.push((d, o)) }
        if d > r.bio_max { continue }
        if !calm && r.eats[sp].contains(&o.sp) && !(pal && o.hers) && w.huntable(r, o) { prey.push(x) }
    }
    // One that cannot move and eats no animal can still hold whatever comes by.
    if r.eats[sp].is_empty() && !c.g.moves() && !calm { prey.extend(w.all.iter().filter(|o| o.sp != c.sp && !o.hers && o.g.moves() && o.space == c.space && w.huntable(r, o)).map(|o| (o.id, o.at(), dist(o.at(), at))).filter(|x| x.2 <= 4.0)) }
    // It has to notice them, so one that keeps quiet comes nearer.
    let first = |list: &mut Vec<(u32, At, f32)>| {
        list.sort_by(|a, b| a.2.total_cmp(&b.2));
        list.iter().take(TRIES).find(|x| x.2 <= r.energy.notice * 0.5 || w.at(x.0).is_some_and(|j| w.felt(r, &w.all[j], at, hears))).copied()
    };
    // Whom its moves are about.
    let mut aims: std::collections::BTreeMap<String, (u32, f32)> = Default::default();
    for x in s.told.iter().chain(s.choices(m, &c.g)).filter(|x| !x.aim.is_empty()) {
        let Some(k) = r.species.iter().position(|q| q.name.eq_ignore_ascii_case(&x.aim)) else { continue };
        if let Some(o) = w.all.iter().filter(|o| o.sp as usize == k && o.id != c.id && o.iron > 0 && !o.hers && o.space == c.space).map(|o| (o.id, dist(o.at(), at))).filter(|o| o.1 <= wide).min_by(|a, b| a.1.total_cmp(&b.1)) { aims.insert(x.aim.clone(), o); }
    }
    let load = c.errand.as_ref().map_or(0, |j| j.carries());
    let prey = first(&mut prey);
    mates.sort_by(|a, b| a.0.total_cmp(&b.0));
    mates.truncate(m.pair.map_or(0, |p| p.most));
    let (d, id) = (|x: &Seen| x.map(|x| x.2), |x: Seen| x.map(|x| x.0));
    (Facts {
        energy: c.fuel.energy / r.energy.diets[sp].store, trapped: t < c.trapped, carries: load > 0, full: load >= crate::jobs::holds(r, c.sp), aims: aims.iter().map(|(k, x)| (k.clone(), x.1)).collect(), night: !at.space && w.daylight(at.p) < 0.1,
        prey: d(&prey), her: w.her.at().filter(|_| w.her.here && !c.hers).map(|h| dist(h, at)), kin, hurt_kin: d(&hurt), trapped_kin: d(&trapped), hungry_kin: d(&hungry),
        group: mates.iter().map(|x| Mate { lead: x.1.psyche.as_ref().and_then(|p| p.lead), older: x.1.id < c.id }).collect(), seconds: LOOKS as f32 / 4.0,
    }, Near { prey: id(prey), kin: id(near_kin), hurt: id(hurt), trapped: id(trapped), hungry: id(hungry), group: mates.iter().map(|x| x.1.id).collect(), aims: aims.into_iter().map(|(k, x)| (k, x.0)).collect() })
}

/// A quarter of a second of a creature's mind. What it asks of the body is left in `now`.
pub fn live(w: &mut World, r: &Rules, i: usize, working: bool, t: f64) {
    let Some(m) = w.all[i].psyche.as_ref().and_then(|s| r.minds.get(&s.mind)) else { return };
    // One that never splits and has no moves is only the animal itself.
    if m.triggers.is_empty() && w.all[i].psyche.as_ref().unwrap().told.is_none() && w.all[i].psyche.as_ref().unwrap().choices(m, &w.all[i].g).is_empty() { return }
    let (id, hers) = (w.all[i].id, w.all[i].hers);
    // It looks around once a second, and at once when it has just been hurt. In between it goes on with what it is doing.
    let looks = (w.ticks / 16 + id as u64 / 16) % LOOKS == 0 || t - w.all[i].psyche.as_ref().unwrap().hurt_at < 0.25;
    let f = looks.then(|| look(w, r, i, m, t));
    let mut s = w.all[i].psyche.take().unwrap();
    let was = s.stage;
    let f = f.map(|(f, near)| { s.near = near; f });
    if let Some(k) = f.as_ref().and_then(|f| s.turn(m, f, t, &mut w.rng)) {
        // She is told of the body she is in, and of splits in those she knows.
        if hers || (s.stage != was && w.her.here && w.her.known.contains_key(&id)) {
            let (x, name) = (&m.triggers[k], &r.species[w.all[i].sp as usize].name);
            let now = s.lead.map_or("Its mind is whole".into(), |l| format!("{} leads", m.segments[l as usize].name));
            w.say("psyche", format!("{name} {id}: {}. {now}.{}", x.name, if x.says.is_empty() { String::new() } else { format!(" \"{}\"", x.says) }), id);
        }
    }
    s.now = s.drive(m, &w.all[i].g);
    // In her body the mind goes on, but she is the one who moves it. One that works on its program begins no moves either.
    if hers || working || w.all[i].order.is_some() { (s.doing, s.told) = (None, None) } else {
        if let Some(name) = f.as_ref().and_then(|f| s.choose(m, &w.all[i].g, f, t, &mut w.rng)) {
            if s.find(m, &name).is_some_and(|x| x.together) && !s.near.group.is_empty() {
                let aim = s.find(m, &name).and_then(|x| x.steps.iter().flat_map(|y| y.targets()).find_map(|k| if k == Target::Prey { s.find(m, &name).filter(|x| !x.aim.is_empty()).map_or(s.near.prey, |x| s.near.aims.get(&x.aim).copied()) } else { None }));
                call(w, r, i, m, s.lead, None, &format!("{name}, together"), Some((name, aim)), None, t);
            }
        }
        act(w, r, i, m, &mut s, t);
    }
    if s.doing.is_none() { s.told = None }
    w.all[i].psyche = Some(s);
}

/// Daughter asked for one of the nine commands, and the animal does it. Returns what it says to her. `aim` is a species,
/// an item, a zone, a named spot or "daughter"; without one it does what is usual, but follows her and brings things to her.
pub fn told_to(w: &mut World, r: &Rules, i: usize, command: &Move, aim: &str, t: f64) -> String {
    if w.all[i].job.is_some() { return "no, I am at work on my program".into() }
    if w.all[i].psyche.is_none() { w.all[i].psyche = r.minds.get("unitary").map(|m| Box::new(State::new(m, w.all[i].born))) }
    let Some(m) = w.all[i].psyche.as_ref().and_then(|s| r.minds.get(&s.mind)) else { return "no".into() };
    let mut x = command.clone();
    x.aim = if aim.is_empty() && ["Follow", "Put"].contains(&x.name.as_str()) { "daughter".into() } else { aim.into() };
    if m.fits(&x).is_err() { return "no, I do not understand what it is about".into() }
    if !x.can(&w.all[i].g) { return "no, I cannot leave my place".into() }
    let name = x.name.clone();
    w.all[i].order = None;
    w.all[i].psyche.as_mut().unwrap().told = Some(x);
    let (_, near) = look(w, r, i, m, t);
    let mut s = w.all[i].psyche.take().unwrap();
    s.near = near;
    s.now = s.drive(m, &w.all[i].g);
    s.begin(&name, None, true, t);
    // It tries at once, so that it never says yes to what cannot be done.
    act(w, r, i, m, &mut s, t);
    let (going, done) = (s.doing.is_some(), s.ended);
    if !going { s.told = None }
    w.all[i].psyche = Some(s);
    let what = name.to_lowercase();
    if going { return if aim.is_empty() { format!("yes, I {what}") } else { format!("yes, I {what}: {aim}") } }
    if done { return "yes, it is done".into() }
    match name.as_str() {
        "Put" => "I carry nothing to put down".into(),
        "Take" | "Collect" if w.all[i].errand.as_ref().is_some_and(|j| j.carries() >= jobs::holds(r, w.all[i].sp)) => "I can carry no more".into(),
        _ if w.all[i].space => "I cannot do that in orbit".into(),
        _ => format!("I would, but I find nothing here to {what}"),
    }
}

/// Speak to other animals of the same mind. It travels and fades as every message does.
fn call(w: &mut World, r: &Rules, i: usize, m: &Psyche, from: Option<u8>, to: Option<u8>, text: &str, task: Option<(String, Option<u32>)>, place: Option<Memory>, t: f64) {
    let c = &mut w.all[i];
    let hz = to.map_or(m.broadcast_hz, |k| m.segments[k as usize].hz);
    let amp = r.iron_amp * c.iron as f32;
    let cost = r.energy.send(LETTERS, amp);
    if c.fuel.energy <= cost { return }
    c.fuel.energy -= cost;
    let (at, id, sp) = (c.at(), c.id, c.sp);
    w.send(at, id, hz, amp, LETTERS, t, Message::Mind(Box::new(Call { mind: m.id.clone(), sp, from, to, text: text.into(), task, place })));
}
pub struct Call { pub mind: String, pub sp: u8, from: Option<u8>, to: Option<u8>, text: String, task: Option<(String, Option<u32>)>, place: Option<Memory> }

/// A call has reached a creature of the same mind.
pub fn told(w: &mut World, r: &Rules, who: u32, by: u32, c: (Option<u8>, Option<u8>, String, Option<(String, Option<u32>)>, Option<Memory>), t: f64) {
    let Some(i) = w.at(who) else { return };
    let Some(m) = w.all[i].psyche.as_ref().and_then(|s| r.minds.get(&s.mind)) else { return };
    let g = w.all[i].g;
    let s = w.all[i].psyche.as_mut().unwrap();
    let (from, to, text, task, place) = c;
    s.say(m, from, Some(by), to, &text, t);
    if let Some(p) = place { s.remember(Memory { what: Target::ToldPlace, t, ..p }) }
    let pack = s.lead.is_some_and(|l| m.segments[l as usize].attributes.pack);
    // A call goes before what it was doing by itself. It joins only in what its own genome lets it do.
    if let Some((name, target)) = task.filter(|t| pack && s.doing.as_ref().is_none_or(|d| !d.joined && d.name != t.0)) { if s.find(m, &name).is_some_and(|x| x.can(s.reads(m, &g).as_ref().unwrap_or(&g))) { s.begin(&name, target, true, t) } }
}
impl Call {
    pub fn parts(&self) -> (Option<u8>, Option<u8>, String, Option<(String, Option<u32>)>, Option<Memory>) { (self.from, self.to, self.text.clone(), self.task.clone(), self.place) }
}

fn act(w: &mut World, r: &Rules, i: usize, m: &Psyche, s: &mut State, t: f64) {
    s.ended = false;
    let near = s.near.clone();
    // Steps that take no time follow one another at once.
    for _ in 0..12 {
        let Some(d) = s.doing.clone() else { return };
        let g = s.reads(m, &w.all[i].g).unwrap_or(w.all[i].g);
        let Some(mv) = s.find(m, &d.name).filter(|x| x.can(&g)).cloned() else { s.doing = None; return };
        let Some(step) = mv.steps.get(d.step) else { s.ended = true; return s.finish(m, t) };
        if t - d.began > mv.most { return s.finish(m, t) }
        let (at, sp) = (w.all[i].at(), w.all[i].sp as usize);
        let place = |k: Target| s.recall(k).map(|x| (0, At { space: x.space, p: x.p })).map(|x| (x.0, x.1, dist(x.1, at)));
        let find = |w: &World, k: Target| -> Seen {
            // The one it was called to, if there is one, and otherwise the nearest.
            let seen = |id: Option<u32>| id.and_then(|id| w.at(id)).map(|j| &w.all[j]).filter(|c| c.iron > 0 && (k != Target::Prey || !mv.aim.is_empty() || w.huntable(r, c))).map(|c| (c.id, c.at(), dist(c.at(), at)));
            seen(d.target.filter(|_| k == Target::Prey)).or_else(|| match k {
                Target::Prey if !mv.aim.is_empty() => seen(near.aims.get(&mv.aim).copied()),
                Target::Prey => seen(near.prey), Target::Kin => seen(near.kin), Target::HurtKin => seen(near.hurt), Target::TrappedKin => seen(near.trapped), Target::HungryKin => seen(near.hungry),
                Target::Food => w.forage(r, i, t).map(|p| (0, p, dist(p, at))),
                Target::Her => w.her.at().filter(|_| w.her.here).map(|p| (0, p, dist(p, at))),
                _ => place(k),
            }).filter(|x| x.2 <= FAR || matches!(k, Target::FedPlace | Target::ToldPlace | Target::HurtPlace) && x.2.is_finite())
        };
        // It follows whom the move is about, and one of its kind if it is about nobody.
        let whom = |k: Target| match &step.act { Do::Follow(_) if mv.aim.eq_ignore_ascii_case("daughter") => Target::Her, Do::Follow(_) if !mv.aim.is_empty() => Target::Prey, _ => k };
        let aims: Vec<Seen> = step.targets().into_iter().map(|k| find(w, whom(k))).collect();
        if aims.iter().any(|x| x.is_none()) { return s.finish(m, t) } // it is gone
        let aim = aims.first().copied().flatten();
        let past = t - d.step_at;
        let up = |usual: f64| past >= step.seconds.unwrap_or(usual);
        let mut n = s.now.clone();
        n.pace *= step.pace;
        n.quiet = step.quiet;
        let mut toward = |p: At| n.goal = Some((p.space, p.p));
        let within = |x: Seen, cells: f32| x.is_some_and(|x| x.2 <= cells);
        let done = match &step.act {
            Do::Go(_) => { let ok = within(aim, step.until.unwrap_or(1.5)); if !ok { toward(aim.unwrap().1) } ok || up(20.0) }
            Do::Away(_) => { let p = aim.unwrap().1.p; toward(At { space: at.space, p: [0, 1, 2].map(|k| 2.0 * at.p[k] - p[k]) }); up(8.0) }
            Do::Circle(_) => {
                // Past it, seen from the nearest of its group.
                let a = aim.unwrap().1;
                let from = near.group.first().and_then(|g| w.at(*g)).map_or(at, |j| w.all[j].at());
                let (d, far) = (dist(a, from).max(0.1), step.until.unwrap_or(4.0));
                let p = At { space: at.space, p: [0, 1, 2].map(|k| a.p[k] + (a.p[k] - from.p[k]) / d * if k == 2 && !at.space { 0.0 } else { far }) };
                toward(p);
                dist(p, at) <= 1.5 || up(8.0)
            }
            Do::Between(_) => { let (a, b) = (aims[0].unwrap().1, aims[1].unwrap().1); toward(At { space: at.space, p: [0, 1, 2].map(|k| (a.p[k] + b.p[k]) / 2.0) }); up(10.0) }
            Do::Wait(x) => { n.still = true; past >= *x || step.until.is_some_and(|c| find(w, Target::Prey).is_some_and(|x| x.2 <= c)) }
            Do::Roam(x) => {
                // One direction for the whole step.
                let a = (w.all[i].id as f64 * 2.399 + d.step_at) as f32;
                toward(At { space: at.space, p: [at.p[0] + 20.0 * a.cos(), at.p[1] + 20.0 * a.sin(), at.p[2]] });
                past >= *x
            }
            Do::Strike(_) => {
                n.eats = Some(0.95);
                n.pace *= r.energy.chase * n.chase;
                w.all[i].hunting = true;
                if aim.and_then(|x| w.at(x.0)).is_some_and(|j| w.all[j].hers) { w.her.hunter = Some((w.all[i].id, t)) }
                toward(aim.unwrap().1);
                s.fed_at >= d.step_at || w.all[i].fuel.energy >= 0.95 * r.energy.diets[sp].store || up(15.0)
            }
            Do::Snare(_) | Do::Share(_) | Do::Free(_) => {
                let (id, p, far) = aim.unwrap();
                if far > step.until.unwrap_or(TOUCH) { if g.moves() { toward(p) } up(10.0) } else {
                    let j = w.at(id).unwrap();
                    match &step.act {
                        // Her own body, and what cannot move, are not caught.
                        Do::Snare(_) => if !w.all[j].hers && w.all[j].g.moves() && t >= w.all[j].trapped && t >= w.all[j].held { w.all[j].trapped = t + step.seconds.unwrap_or(HOLD); w.hurt(r, j, 2); }
                        Do::Share(_) => {
                            let full = r.energy.diets[sp].store;
                            let give = (full * GIVES).min(w.all[i].fuel.energy - 0.2 * full).min(full - w.all[j].fuel.energy).max(0.0);
                            w.all[i].fuel.energy -= give;
                            w.all[j].fuel.energy += give;
                        }
                        _ => w.all[j].trapped = t,
                    }
                    true
                }
            }
            Do::Hit(_) | Do::Ram(_) => {
                let ram = matches!(step.act, Do::Ram(_));
                let (id, p, far) = aim.unwrap();
                if far > step.until.unwrap_or(TOUCH) { if g.moves() { toward(p) } up(10.0) } else {
                    let j = w.at(id).unwrap();
                    if !w.all[j].hers {
                        if !ram { w.hurt(r, j, 0); } else if w.all[j].g.moves() && t >= w.all[j].held { w.all[j].trapped = w.all[j].trapped.max(t + STUNS) }
                    }
                    true
                }
            }
            Do::Follow(_) => { if !within(aim, step.until.unwrap_or(3.0)) { toward(aim.unwrap().1) } else { n.still = true } up(60.0) }
            Do::Search(_) | Do::Collect(_) | Do::Take(_) | Do::Put(_) => {
                let what = match step.act { Do::Search(x) => Errand::Search(x), Do::Collect(n) => Errand::Collect(n), Do::Take(n) => Errand::Take(n), _ => Errand::Put };
                // It has to live first, and nobody looks for ever.
                if w.all[i].fuel.energy < 0.2 * r.energy.diets[sp].store || matches!(what, Errand::Search(x) if past > x) { return s.finish(m, t) }
                n.errand = true;
                match jobs::errand(w, r, i, what, &mv.aim, d.step_at, t) {
                    Got::On(Some(p)) => { n.goal = Some((false, p)); false }
                    Got::On(None) => { n.still = true; false }
                    Got::Done(p) => { if let Some(p) = p { s.remember(Memory { what: Target::ToldPlace, space: false, p, t }) } true }
                    Got::Not => return s.finish(m, t),
                }
            }
            Do::Call(to) => {
                // After a search it tells them what it found. Otherwise only one that is called by name hears of food.
                let found = mv.steps[..d.step].iter().any(|x| matches!(x.act, Do::Search(_)));
                let known = if found { s.recall(Target::ToldPlace) } else { s.recall(Target::FedPlace).filter(|_| to != "all") };
                let text = if step.say.is_empty() { d.name.as_str() } else { step.say.as_str() };
                let lead = s.lead;
                s.say(m, lead, None, m.seg(to), text, t);
                call(w, r, i, m, lead, m.seg(to), text, None, known, t);
                true
            }
        };
        if !done { s.now = n; return }
        if let Some(x) = &mut s.doing { x.step += 1; x.step_at = t }
        // What the last step asked for does not hold for the next.
        s.now = s.drive(m, &w.all[i].g);
    }
}

/// Whether the segment that leads may do what Daughter asks.
pub fn obeys(w: &World, r: &Rules, i: usize) -> bool {
    w.all[i].psyche.as_ref().and_then(|s| Some(r.minds.get(&s.mind)?.segments[s.lead? as usize].attributes.obeys)).unwrap_or(true)
}

fn names(m: &Psyche, list: &[u8]) -> Vec<String> { list.iter().map(|k| m.segments[*k as usize].name.clone()).collect() }
/// For people, and for Daughter's model.
pub fn show(w: &World, r: &Rules, i: usize) -> Value {
    let (c, t) = (&w.all[i], w.time());
    match c.psyche.as_ref().and_then(|s| Some((s, r.minds.get(&s.mind)?))) {
        None => json!({"mind": "Unitary mind", "id": "unitary", "segments": 1, "stage": "Whole", "whole": true}),
        Some((s, m)) => { let mut v = told_as(s, m, &c.g, t); v["carries"] = json!(jobs::bag(r, c)); v }
    }
}
pub fn told_as(s: &State, m: &Psyche, g: &Genome, t: f64) -> Value {
    let name = |k: Option<u8>| k.map(|k| m.segments[k as usize].name.clone());
    json!({"mind": m.name, "id": m.id, "segments": m.segments.len(), "stage": m.stages[s.stage as usize].name, "whole": s.lead.is_none(), "awake": names(m, &s.awake(m)), "lead": name(s.lead), "lead_seconds": (t - s.lead_at).round(), "times_killed": s.deaths,
        "doing": s.doing.as_ref().map(|d| json!({"move": d.name, "step": d.step + 1, "joined": d.joined})), "moves": s.choices(m, g).iter().map(|x| &x.name).collect::<Vec<_>>(), "saved_moves": s.saved.iter().map(|x| &x.name).collect::<Vec<_>>(),
        "remembers": m.segments.iter().zip(&s.memory).map(|(g, l)| json!({"segment": g.name, "things": l.len()})).collect::<Vec<_>>(),
        "said": s.said.iter().map(|x| json!({"seconds_ago": (t - x.t).round(), "hz": x.hz, "by": x.by, "from": name(x.from), "to": name(x.to).unwrap_or("all".into()), "heard_by": names(m, &x.heard), "without_knowing_who": names(m, &x.nameless), "text": x.text})).collect::<Vec<_>>()})
}

/// {"op": "psyche", "id": creature, and one of: "mind": psyche id, "call": segment, "say": text, "save": move, "forget": name of a move}. With none it only shows it.
pub fn ask(w: &mut World, r: &Rules, q: &Value) -> Result<Value, String> {
    let i = w.at(q["id"].as_u64().unwrap_or(0) as u32).ok_or("it is no longer alive")?;
    let t = w.time();
    if let Some(id) = q["mind"].as_str() {
        let m = r.minds.get(id).ok_or(format!("there is no psyche {id}"))?;
        crate::jobs::drop_errand(w, i);
        w.all[i].psyche = Some(Box::new(State::new(m, t)));
        return Ok(show(w, r, i));
    }
    let changes = ["call", "say", "save", "forget"].iter().any(|k| !q[*k].is_null());
    if changes && w.all[i].psyche.is_none() { w.all[i].psyche = r.minds.get("unitary").map(|m| Box::new(State::new(m, w.all[i].born))) }
    if !changes { return Ok(show(w, r, i)) }
    let g = w.all[i].g;
    let s = w.all[i].psyche.as_mut().ok_or("it has no psyche")?;
    let m = r.minds.get(&s.mind).ok_or("its psyche is unknown")?;
    if let Some(n) = q["call"].as_str() {
        let k = m.seg(n).ok_or(format!("there is no segment called {n}"))?;
        if !s.awake(m).contains(&k) { return Err(format!("{n} is not awake: the mind is in the stage {}", m.stages[s.stage as usize].name)) }
        s.say(m, None, None, Some(k), q["say"].as_str().unwrap_or("Come forward."), t);
        s.hand_over(m, Some(k), t);
    } else if let Some(text) = q["say"].as_str() { s.say(m, None, None, None, text, t) }
    if !q["save"].is_null() {
        let x: Move = serde_json::from_value(q["save"].clone()).map_err(|e| format!("this move cannot be read: {e}"))?;
        m.fits(&x)?;
        if !x.can(&g) { return Err(format!("{}: this animal has no gene for it", x.name)) }
        s.saved.retain(|o| o.name != x.name);
        if s.saved.len() >= 8 { return Err("a psyche keeps 8 saved moves".into()) }
        s.saved.push(x);
    }
    if let Some(n) = q["forget"].as_str() { s.saved.retain(|o| o.name != n) }
    Ok(show(w, r, i))
}
