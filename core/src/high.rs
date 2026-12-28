//! What things do to Daughter while she has them: the one in her hand changes her
//! numbers, and the great objects change a rule for as long as she carries them.
//! Also the map's record of itself, for going back in time.
use crate::daughter::*;
use crate::things::*;
use crate::world::*;
use serde_json::{json, Value};

pub const STATS: [&str; 25] = ["vision", "projection", "speed", "message_seconds", "message_cost", "message_fading", "channels", "follow_chance", "energy_costs", "energy_per_second", "food_energy", "walk_cost", "rest_cost", "bad_effect_seconds", "sense_reach", "dark_vision", "noticed_from", "strike_chance", "chase_length", "blows_spared", "pushed", "chance", "gather_seconds", "pattern_cost", "mutation"];

/// One line of an item's effect while in hand: which number, a factor, and an extra (or a chance).
#[derive(Clone, PartialEq, serde::Serialize, serde::Deserialize)]
pub struct Held {
    pub stat: usize,
    pub factor: f32,
    pub add: f32,
    pub does: String,
}
pub fn held(v: &Value) -> Result<Vec<Held>, String> {
    v["on_her"]["in_hand"].as_array().into_iter().flatten().map(|h| Ok(Held {
        stat: STATS.iter().position(|s| h["stat"] == *s).ok_or(format!("{}: no such number as {}", v["name"], h["stat"]))?,
        factor: h["factor"].as_f64().unwrap_or(1.0) as f32, add: h["add"].as_f64().or(h["chance"].as_f64()).unwrap_or(0.0) as f32, does: h["does"].as_str().unwrap_or("").into(),
    })).collect()
}
#[derive(Clone, Copy, PartialEq)]
#[derive(serde::Serialize, serde::Deserialize)]
pub enum Hand {
    Thing(u32),
    Stuff(u8),
}
/// Factors multiplied and extras added, for each of STATS.
#[derive(Clone)]
pub struct Stats(pub [(f32, f32); STATS.len()]);
impl Default for Stats {
    fn default() -> Self { Stats([(1.0, 0.0); STATS.len()]) }
}

/// The rules that the objects she carries change. Each is at rest unless one is there.
#[derive(Clone)]
pub struct Laws {
    pub no_death: f32,       // nothing this near her can die
    pub stay: bool,          // followers do not stop following
    pub pass_on: bool,       // her patterns always join
    pub regrow: f32,         // how much faster food grows back
    pub safe: bool,          // nothing hunts her
    pub bring: usize,        // creatures that come along
    pub time: f32,           // part of the time her steps take
    pub step_out: f32,       // how far she can step out of a dying body
    pub no_loss: bool,       // no energy is lost
    pub rock: bool,          // rock does not stop her
    pub feed: (f32, f32),    // how near, and energy a second
    pub rolls: u8,           // tries at each chance
    pub copies: usize,       // of each level 2 object she makes
    pub children: u8,        // iron more for offspring
    pub longer: f64,         // how much longer her effects last
    pub channels: u8,        // all at once, and messages are free, if above 0
    pub skill: f32,          // at least
    pub born: usize,         // when one of a species is left
    pub heal: (f32, f64),    // how near, and how often an iron comes back
    pub back: bool,          // blows fall on the one who strikes
    pub choose: f64,         // seconds between the chances she decides
    pub travel: f64,         // seconds between her journeys without a portal
    pub fresh: bool,         // what she makes has all its uses
}
impl Default for Laws {
    fn default() -> Self {
        Laws { no_death: -1.0, stay: false, pass_on: false, regrow: 1.0, safe: false, bring: 0, time: 1.0, step_out: 0.0, no_loss: false, rock: false, feed: (-1.0, 0.0), rolls: 1, copies: 1, children: 0, longer: 1.0,
            channels: 0, skill: 0.0, born: 0, heal: (-1.0, 0.0), back: false, choose: 0.0, travel: 0.0, fresh: false }
    }
}
impl Laws {
    /// False if the design has a rule that is not known here.
    pub fn add(&mut self, v: &Value) -> bool {
        let n = |k: &str| v[k].as_f64().unwrap_or(1.0);
        match v["rule"].as_str().unwrap_or("") {
            "no_death_near_her" => self.no_death = n("radius") as f32,
            "followers_stay" => self.stay = true,
            "patterns_always_pass_on" => self.pass_on = true,
            "food_regrows_faster" => self.regrow = n("factor") as f32,
            "not_hunted" => self.safe = true,
            "bring_creatures" => self.bring = n("creatures") as usize,
            "her_time_runs_faster" => self.time = n("factor") as f32,
            "step_out_of_death" => self.step_out = n("radius") as f32,
            "no_energy_loss" => self.no_loss = true,
            "moves_through_rock" => self.rock = true,
            "feeds_everything_near" => self.feed = (n("radius") as f32, n("energy_per_second") as f32),
            "better_of_two" => self.rolls = n("rolls") as u8,
            "two_for_one" => self.copies = n("copies") as usize,
            "stronger_children" => self.children = n("extra_iron") as u8,
            "effects_last_longer" => self.longer = n("factor"),
            "free_messages" => self.channels = n("channels") as u8,
            "skill_is_ten" => self.skill = n("skill") as f32,
            "no_extinction" => self.born = n("born") as usize,
            "iron_returns" => self.heal = (n("radius") as f32, n("seconds")),
            "blows_return" => self.back = true,
            "chooses_a_chance" => self.choose = n("every_seconds"),
            "travel_without_portals" => self.travel = n("every_seconds"),
            "makes_things_new" => self.fresh = true,
            _ => return false,
        }
        true
    }
}

/// What each thing would do in her hand. A join on no list does what its parts do.
pub fn in_hand<'a>(r: &'a Rules, t: &'a Thing) -> Vec<&'a Held> {
    match t.kind(&r.kinds) {
        _ if t.book > 0 => r.kinds.book.iter().collect(),
        _ if t.custom.is_some() => t.custom.iter().map(|c| &c.hand).collect(),
        Some(k) => k.hand.iter().collect(),
        None => t.parts.iter().flat_map(|p| &r.kinds.base[p.f as usize].hand).collect(),
    }
}
/// Work out again what she holds and carries. It is little work, so nothing that gives or takes a thing has to do it.
pub fn refresh(w: &mut World, r: &Rules) {
    let list: Vec<&Held> = match w.her.hand {
        Some(Hand::Thing(id)) => match w.her.bag.iter().find(|x| x.id == id) { Some(x) => in_hand(r, x), None => { w.her.hand = None; vec![] } },
        Some(Hand::Stuff(m)) => if crate::matter::has(w, m) > 0 { r.matter.all[m as usize].hand.iter().collect() } else { w.her.hand = None; vec![] },
        None => vec![],
    };
    let mut s = Stats::default();
    for h in list {
        s.0[h.stat].0 *= h.factor;
        s.0[h.stat].1 += h.add;
    }
    w.her.held = s;
    let mut l = Laws::default();
    for k in w.her.bag.iter().filter_map(|x| x.kind(&r.kinds)).filter(|k| !k.carried.is_null()) { l.add(&k.carried); }
    w.her.law = l;
}
impl Daughter {
    pub fn stat(&self, name: &str) -> (f32, f32) {
        self.held.0[STATS.iter().position(|s| *s == name).expect("a known number")]
    }
    /// The seconds that gathering takes her, as a part of the usual.
    pub fn gathering(&self) -> f64 { (self.stat("gather_seconds").0 * self.law.time) as f64 * self.bred.gather }
}
/// Take one thing in hand, or nothing.
pub fn take_in_hand(w: &mut World, r: &Rules, s: &Value) -> Result<(), String> {
    if s["item"].is_null() {
        w.her.hand = None;
        w.her.done("Her hand is empty.".into(), Value::Null);
        return Ok(());
    }
    if let Some(m) = r.matter.find(&s["item"]).filter(|m| crate::matter::has(w, *m) > 0) {
        w.her.hand = Some(Hand::Stuff(m));
    } else {
        let k = carried(w, r, &s["item"])?;
        w.her.hand = Some(Hand::Thing(w.her.bag[k].id));
    }
    refresh(w, r);
    let (name, does) = hand(w, r).unwrap();
    w.her.done(format!("She holds the {name}. {}", does.join(" ")), Value::Null);
    Ok(())
}
/// The name of what she holds, and what it does.
pub fn hand(w: &World, r: &Rules) -> Option<(String, Vec<String>)> {
    match w.her.hand? {
        Hand::Thing(id) => w.her.bag.iter().find(|x| x.id == id).map(|x| (x.title(&r.kinds).to_string(), in_hand(r, x).iter().map(|h| h.does.clone()).collect())),
        Hand::Stuff(m) => Some((r.matter.all[m as usize].name.clone(), r.matter.all[m as usize].hand.iter().map(|h| h.does.clone()).collect())),
    }
}
pub fn show(w: &World, r: &Rules) -> Value {
    hand(w, r).map_or(Value::Null, |(name, does)| json!({"id": match w.her.hand { Some(Hand::Thing(id)) => json!(id), _ => Value::Null }, "name": name, "does": does}))
}

/// The rules that work by themselves, once a second or so.
pub fn work(w: &mut World, r: &Rules, t: f64) {
    let sec = w.ticks % TICKS == 0;
    // Rock closes behind her once she no longer has a way through it.
    if !w.her.law.rock && matches!(w.her.realm, Realm::Map) && w.grid[cell(w.her.p)] >= ROCK {
        let p = w.her.p;
        if let Some(c) = (0..w.grid.len()).filter(|&c| w.grid[c] < ROCK).min_by(|a, b| line(center(*a), p).total_cmp(&line(center(*b), p))) { w.her.p = center(c) }
    }
    let gain = w.her.stat("energy_per_second").1 / TICKS as f32;
    if gain > 0.0 && w.her.worn.is_none() {
        let (f, store) = fuel(w, r);
        f.energy = (f.energy + gain).min(store);
    }
    let law = w.her.law.clone();
    if law.bring > 0 && !matches!(w.her.realm, Realm::Liminal(_)) {
        let at = w.her.at().unwrap();
        let mut near: Vec<(f32, u32)> = w.all.iter().filter(|c| c.iron > 0 && !c.hers).map(|c| (dist(c.at(), at), c.id)).filter(|x| x.0 <= 3.0).collect();
        near.sort_by(|a, b| a.0.total_cmp(&b.0));
        w.her.crew = near.into_iter().take(law.bring).map(|x| x.1).collect();
    } else if law.bring == 0 { w.her.crew.clear() }
    if !sec { return }
    if law.regrow > 1.0 { w.larder.hurry(t as f32, law.regrow - 1.0) }
    if let Some(at) = w.her.at() {
        if law.feed.0 > 0.0 {
            for c in w.all.iter_mut().filter(|c| dist(c.at(), at) <= law.feed.0) { c.fuel.energy = (c.fuel.energy + law.feed.1).min(r.energy.diets[c.sp as usize].store) }
        }
        if law.heal.0 > 0.0 && t >= w.her.healed + law.heal.1 {
            w.her.healed = t;
            for c in w.all.iter_mut().filter(|c| c.iron > 0 && c.iron < r.species[c.sp as usize].iron && dist(c.at(), at) <= law.heal.0) { c.iron += 1 }
        }
    }
    if law.born > 0 {
        for sp in (0..r.species.len()).filter(|&s| w.count[s] == 1).collect::<Vec<_>>() {
            let Some(i) = w.all.iter().position(|c| c.sp as usize == sp && c.iron > 0) else { continue };
            let (p, male) = (w.all[i].p, w.all[i].male);
            for k in 0..law.born { w.add(r, sp as u8, p, r.species[sp].base, r.species[sp].repro == crate::genetics::Repro::Sexual && (male == (k % 2 == 1)), 0, vec![]); }
            w.say("birth", format!("Only one {} was left, so {} more were born.", r.species[sp].name, law.born), 0);
        }
    }
}
/// Half the time for whatever she has just begun, if her time runs faster. Waiting is what she asked for, so it stays.
pub fn hasten(w: &World, d: &mut Doing, t: f64) {
    let k = w.her.law.time as f64;
    if k == 1.0 { return }
    match d {
        Doing::Refine { at, .. } | Doing::Break { at, .. } | Doing::LookFor { at, .. } | Doing::PutOn { at, .. } | Doing::TakeOff { at } | Doing::Control { at, .. } | Doing::Write { at, .. } => *at = t + (*at - t) * k,
        Doing::Sense { next, .. } => *next = t + (*next - t) * k,
        _ => {}
    }
}

/// Go to a place by name, as far as the words of an action allow.
pub fn go_to(w: &mut World, r: &Rules, s: &Value, to: &str) -> Result<String, String> {
    let n = |k: &str| s[k].as_u64();
    // A world has one star, so another star is another world.
    let world = n("world").map(|x| x as u32).unwrap_or_else(|| n("star").filter(|s| *s != w.star as u64 && *s < r.stars as u64).map_or(w.number, |s| crate::system::world_of(w, r, s as u8)));
    let named_star = n("world").is_none() && n("star").is_some_and(|s| s != w.star as u64);
    let star = if n("star").is_some_and(|s| s >= r.stars as u64) { r.stars as u64 } else { crate::system::star_of(w, r, world) as u64 };
    if star >= r.stars as u64 { return Err(format!("the stars are 0 to {}", r.stars - 1)) }
    let (star, body) = (star as u8, n("body"));
    if body.is_some_and(|b| b >= r.bodies as u64) { return Err(format!("a star has bodies 0 to {}", r.bodies - 1)) }
    if world != w.number && !named_star {
        if !to.contains("any world") { return Err("it reaches only this world".into()) }
        if to.contains("visited") && !w.her.visited.iter().any(|v| v.0 == world) { return Err(format!("she has never been to world {world}")) }
    }
    if star != w.star && !to.contains("any star") && !to.contains("any world") { return Err("it reaches only this star".into()) }
    let anywhere = to.contains("any place");
    let gate = stand(w);
    if to.contains("space of") || (anywhere && s["space"].is_string()) {
        let named = s["space"].as_str().unwrap_or("");
        let can: Vec<u8> = (0..r.liminal.len() as u8).filter(|&k| { let l = &r.liminal[k as usize]; l.star == star && (to.starts_with("any") || to.contains(l.name.as_str())) && (named.is_empty() || l.name.eq_ignore_ascii_case(named)) }).collect();
        if can.is_empty() { return Err(format!("it does not open into {named}")) }
        let k = can[w.rng.below(can.len())];
        let far = (world, star) != (w.number, w.star);
        if far { w.her.travel = Some(Travel { to: (world, star, 0), section: None, p: None }); w.her.back = None } else if !matches!(w.her.realm, Realm::Liminal(_)) { w.her.back = Some((w.her.realm, w.her.p, w.her.orbit)) }
        w.her.gate = Some(gate);
        w.her.realm = Realm::Liminal(k);
        w.her.v = (0..r.liminal[k as usize].dims).map(|_| w.rng.below(64) as f32).collect();
        return Ok(format!("She is inside {}, a Liminal space{}.", r.liminal[k as usize].name, if far { format!(" of world {world}") } else { String::new() }));
    }
    if to.contains("any portal") && body.is_none() {
        let want = s["portal"].as_str().unwrap_or("");
        let p = w.portals.iter().filter(|p| want.is_empty() || ZONES[p.zone as usize].eq_ignore_ascii_case(want)).filter_map(|p| p.middle()).min_by(|a, b| line(*a, w.her.p).total_cmp(&line(*b, w.her.p))).ok_or("there is no such portal here")?;
        if !matches!(w.her.realm, Realm::Map) { return Err("she must be on the map to go to a portal; she can name a body instead".into()) }
        w.her.gate = Some(gate);
        w.her.p = p;
        return Ok(format!("She stands in front of the portal at {}.", place(At { space: false, p })));
    }
    if body.is_none() && (world, star) == (w.number, w.star) { return Err("it needs the number of a body, a star or a world to go to".into()) }
    let b = body.unwrap_or(0) as u8;
    let fly = to.contains("orbit");
    let has = crate::system::can_fly(w, r);
    if !fly { crate::system::can_land(w, r, star, b)? } else if has.is_err() { crate::system::can_land(w, r, star, b).and(has.clone().or(if (world, star, b) == (w.number, w.star, w.body) { has.clone() } else { Ok(()) }))? }
    w.her.gate = Some(gate);
    w.her.back = None;
    w.her.trip = None;
    if fly && has.is_ok() {
        let h = r.guess("arrive_height");
        w.her.realm = Realm::Space;
        w.her.orbit = steady(h);
        w.her.travel = Some(Travel { to: (world, star, b), section: None, p: Some([star as f32, b as f32, h]) });
        return Ok(format!("She is in orbit around body {b} in world {world}."));
    }
    w.her.realm = Realm::Map;
    w.her.travel = Some(Travel { to: (world, star, b), section: None, p: None });
    Ok(format!("She is on the {} of body {b} in world {world}{}.", if r.systems.airless(star, b) { "ground" } else { "shore" }, if fly { ", since she has no ship to be in orbit with" } else { "" }))
}
/// Her own step while she carries the Multiverse gate.
pub fn travel(w: &mut World, r: &Rules, s: &Value, t: f64) -> Result<(), String> {
    let every = w.her.law.travel;
    if every == 0.0 { return Err("she can do that only while she carries the Multiverse gate".into()) }
    if w.her.body.is_some() { return Err("she must return to herself first".into()) }
    if t < w.her.went + every { return Err(format!("she can do that again in {:.0} seconds", (w.her.went + every - t).ceil())) }
    let text = go_to(w, r, s, "any place in any world")?;
    w.her.went = t;
    w.her.done(text, Value::Null);
    Ok(())
}

/// The map as it was at one moment.
pub struct Past {
    taken: f64, // when, on the clock its times are written in
    when: f64,  // when that moment is now, after any going back
    all: Vec<Creature>,
    things: Vec<(Thing, At)>,
    piles: Vec<crate::jobs::Pile>,
    fading: std::collections::BTreeMap<u32, f64>,
    patches: Vec<crate::origin::Patch>,
    again: Vec<(f64, u8)>,
    patch_again: Vec<(f64, u8)>,
    ready: std::collections::BTreeMap<u8, f64>,
    ground: std::collections::BTreeMap<u64, (u8, f64)>,
    blocks: Vec<(usize, Block)>,
    count: Vec<usize>,
    food: crate::energy::Stock,
}
pub const EVERY: f64 = 20.0; // seconds between two records
const KEPT: usize = 32;
/// Remember the map as it is. It keeps a little more than ten minutes.
pub fn record(w: &mut World) {
    let t = w.time();
    if w.past.len() >= KEPT { w.past.remove(0); }
    let p = Past { taken: t, when: t, all: w.all.clone(), things: w.things.clone(), piles: w.piles.clone(), fading: w.fading.clone(), patches: w.patches.clone(), again: w.again.clone(), patch_again: w.patch_again.clone(), ready: w.ready.clone(), ground: w.ground.clone(),
        blocks: w.blocks.iter().map(|(c, b)| (*c, b.clone())).collect(), count: w.count.clone(), food: w.larder.stock(t as f32) };
    w.past.push(p);
}
/// Put the map, and everything on it but her, back as it was. Its clock goes on, so every time in it moves along.
pub fn rewind(w: &mut World, r: &Rules, seconds: f64) -> Result<String, String> {
    if w.her.at().is_none() { return Err("she must be on the map or in Space".into()) }
    let t = w.time();
    let want = t - seconds;
    let k = (0..w.past.len()).min_by(|&a, &b| (w.past[a].when - want).abs().total_cmp(&(w.past[b].when - want).abs())).filter(|&k| w.past[k].when <= want + EVERY / 2.0);
    let k = k.ok_or_else(|| format!("she has not been here for {seconds:.0} seconds, so the map cannot go back that far"))?;
    let old = w.past.remove(k);
    w.past.truncate(k);
    let back = t - old.when;
    for p in &mut w.past { p.when += back }
    let d = t - old.taken;
    // The body she is in stays as it is now.
    let body = w.her.body.and_then(|b| w.at(b)).map(|i| w.all[i].clone());
    w.all = old.all;
    w.piles = old.piles;
    for p in &mut w.piles { if p.gone > 0.0 { p.gone += d } }
    for c in &mut w.all {
        c.shift(d);
        c.hers = false;
    }
    w.count = old.count;
    if let Some(b) = body {
        match w.at(b.id) { Some(i) => w.all[i] = b, None => { w.count[b.sp as usize] += 1; let at = w.all.partition_point(|c| c.id < b.id); w.all.insert(at, b) } }
    }
    // What she has with her is with her, and what she made and put down since stays where it lies.
    let mut hers = vec![];
    for x in &w.her.bag { x.ids(&mut hers) }
    let kept: Vec<(Thing, At)> = std::mem::replace(&mut w.things, old.things).into_iter().filter(|x| !x.0.wild && !w.fading.contains_key(&x.0.id)).collect();
    w.fading = old.fading.into_iter().map(|(k, x)| (k, x + d)).collect();
    for x in &kept { x.0.ids(&mut hers) }
    w.things.retain(|x| !hers.contains(&x.0.id));
    w.things.extend(kept);
    w.patches = old.patches;
    let later = |v: Vec<(f64, u8)>| v.into_iter().map(|x| (x.0 + d, x.1)).collect();
    (w.again, w.patch_again) = (later(old.again), later(old.patch_again));
    w.ready = old.ready.into_iter().map(|(k, x)| (k, x + d)).collect();
    w.ground = old.ground.into_iter().map(|(k, x)| (k, (x.0, x.1 + d))).collect();
    for (c, b) in std::mem::take(&mut w.blocks) { w.grid[c] = b.was }
    let here = cell(w.her.p);
    for (c, b) in old.blocks.into_iter().filter(|x| x.0 != here || w.her.realm != Realm::Map) {
        w.grid[c] = BUILT;
        w.blocks.insert(c, b);
    }
    w.larder.restore(old.food, t as f32, d as f32);
    w.spots.clear();
    w.dead.clear();
    w.quiet();
    w.her.known.clear();
    w.her.pals.clear();
    let ids: Vec<u32> = w.things.iter().map(|x| x.0.id).collect();
    w.her.found.retain(|x| ids.contains(x));
    let _ = r;
    Ok(format!("The map, and everything on it but her, is as it was {back:.0} seconds ago."))
}
