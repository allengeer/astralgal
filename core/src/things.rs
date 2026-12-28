//! Entities: things with a picture, actions, a blueprint and uses. Every map is
//! seeded with one of each fundamental. Daughter carries them, uses them and
//! joins them. An effect the simulator cannot carry out is refused and costs no use.
use crate::daughter::*;
use crate::energy::Fuel;
use crate::genetics::*;
use crate::world::*;
use serde_json::{json, Value};
use std::sync::atomic::{AtomicU32, Ordering};

const TOLD: usize = 20; // so many kinds of things with a whole card
pub const REACH: f32 = 1.5;

pub struct Action {
    pub name: String,
    pub does: String,
    pub effects: Vec<Value>,
}
/// A fundamental, or a known object: of level 2 from fundamentals, and above that from whole objects.
pub struct Kind {
    pub level: u8,
    pub status: String,        // from level 4 on
    pub made_of: Vec<String>,  // from level 3 on, by name
    pub lasts: bool,           // false for a legendary object, which never wears out
    pub hand: Vec<crate::high::Held>, // what it does to her while she holds it
    pub carried: Value,        // the rule it changes while she carries it
    pub name: String,
    pub what: String,
    pub zone: u8,
    pub hz: u8,
    pub uses: u16,
    pub ship: f32, // how fast it flies between bodies, or 0
    pub parts: Vec<u8>, // its fundamentals, in order; none for a fundamental
    pub action: Action,
}
#[derive(Default)]
pub struct Kinds {
    pub base: Vec<Kind>,
    pub made: Vec<Kind>,
    pub amp: f32,
    pub book: Vec<crate::high::Held>, // what any book does in her hand
    next: AtomicU32, // the number of the next thing
}
#[derive(Clone)]
#[derive(serde::Serialize, serde::Deserialize)]
pub struct Part {
    pub f: u8,
    pub left: u16,
    pub copy: bool,
}
#[derive(Clone)]
#[derive(serde::Serialize, serde::Deserialize)]
pub struct Thing {
    pub id: u32,
    pub parts: Vec<Part>,
    pub made: Option<u8>,
    pub name: String, // chosen by her for a join that is on no list
    pub what: String,
    pub attributes: Value,
    pub wild: bool, // it turned up here by itself
    pub inner: Vec<Thing>, // from level 3 on: what it was made of, as it was then
    pub left: u16, // from level 3 on: its own uses
    pub copy: bool, // the same: it is a copy
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub book: u8, // which of the 100 books it is, or 0
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub custom: Option<Box<crate::custom::Custom>>, // one of her own making
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub by_line: bool, // a line has built it or brought it
}
/// A place on a map where something is going on.
#[derive(Clone, Copy, PartialEq)]
#[derive(serde::Serialize, serde::Deserialize)]
pub enum Spot {
    Jam,
    Barrier,
    Fire,
}
/// Something that lasts a while for her.
#[derive(Clone)]
#[derive(serde::Serialize, serde::Deserialize)]
pub struct Boost {
    pub what: String,
    pub factor: f32,
    pub add: f32,
    pub until: f64,
}
/// Where she stood, for going back there.
#[derive(Clone)]
#[derive(serde::Serialize, serde::Deserialize)]
pub struct Stand {
    pub place: (u32, u8, u8),
    #[serde(default = "crate::planet::home")]
    pub section: u8,
    pub realm: Realm,
    pub p: P,
    pub orbit: f32,
    pub v: Vec<f32>,
    pub back: Option<(Realm, P, f32)>,
}

impl Kinds {
    pub fn load(v: &Value) -> Result<Kinds, String> {
        let mut k = Kinds { amp: v["hum"]["amplitude"].as_f64().unwrap_or(8.0) as f32, book: crate::high::held(&v["book_type"])?, ..Default::default() };
        let action = |a: &Value| Action {
            name: a["name"].as_str().unwrap_or("").into(),
            does: a["does"].as_str().unwrap_or("").into(),
            effects: a["effects"].as_array().cloned().unwrap_or_else(|| vec![a["effect"].clone()]),
        };
        let kind = |e: &Value, parts: Vec<u8>| Kind {
            name: e["name"].as_str().unwrap_or("?").into(), what: e["what"].as_str().unwrap_or("").into(),
            zone: ZONES.iter().position(|z| e["zone"] == *z).unwrap_or(0) as u8, hz: e["hum_hz"].as_u64().unwrap_or(1).clamp(1, 64) as u8,
            uses: e["durability"].as_u64().unwrap_or(1) as u16, parts, action: action(&e["actions"][0]),
            level: e["level"].as_u64().unwrap_or(1) as u8, status: e["status"].as_str().unwrap_or("").into(), lasts: e["durability"].is_number(), carried: e["while_carried"].clone(),
            ship: e["ship"]["speed"].as_f64().unwrap_or(0.0) as f32,
            made_of: if e["level"].as_u64() > Some(2) { e["made_of"].as_array().into_iter().flatten().filter_map(|x| x.as_str().map(String::from)).collect() } else { vec![] }, hand: vec![],
        };
        let codes: Vec<&str> = v["fundamentals"].as_array().ok_or("no fundamentals")?.iter().map(|e| e["code"].as_str().unwrap_or("")).collect();
        for e in v["fundamentals"].as_array().unwrap() {
            k.base.push(Kind { hand: crate::high::held(e)?, ..kind(e, vec![]) });
        }
        for e in v["objects"].as_array().into_iter().flatten(){
            let codes: &[&str] = if e["level"] == 2 { &codes } else { &[] };
            let parts = if codes.is_empty() { vec![] } else { e["blueprint"].as_array().ok_or("an object has no blueprint")?.iter()
                .map(|c| codes.iter().position(|x| c == x).map(|i| i as u8).ok_or(format!("{}: no fundamental {c}", e["name"]))).collect::<Result<_, _>>()? };
            let made = Kind { hand: crate::high::held(e)?, ..kind(e, parts) };
            if let Some(x) = made.made_of.iter().find(|n| k.named(n).is_none()) { return Err(format!("{} is made of {x}, which is on no list", made.name)) }
            if !made.carried.is_null() && !crate::high::Laws::default().add(&made.carried) { return Err(format!("{}: its rule is not known", made.name)) }
            k.made.push(made);
        }
        Ok(k)
    }
    fn new_id(&self) -> u32 {
        self.next.fetch_add(1, Ordering::Relaxed) + 1
    }
    /// A new one of a known kind, by name.
    pub fn new_thing(&self, n: &str) -> Option<Thing> {
        if let Some(f) = self.base.iter().position(|k| k.name == n) { return Some(self.fresh(f as u8)) }
        let m = self.made.iter().position(|k| k.name == n)?;
        let k = &self.made[m];
        if k.level > 2 {
            return Some(Thing { parts: vec![], made: Some(m as u8), left: k.uses, inner: k.made_of.iter().map(|n| self.new_thing(n)).collect::<Option<_>>()?, ..self.fresh(0) });
        }
        Some(Thing { parts: self.made[m].parts.iter().map(|&f| Part { f, left: self.base[f as usize].uses, copy: false }).collect(), made: Some(m as u8), ..self.fresh(0) })
    }
    /// A thing that came back with its number: new ones are numbered after it.
    pub fn taken(&self, x: &Thing) {
        let mut ids = vec![];
        x.ids(&mut ids);
        for i in ids { self.next.fetch_max(i.saturating_add(1), std::sync::atomic::Ordering::Relaxed); }
    }
    pub fn fresh(&self, f: u8) -> Thing {
        Thing { id: self.new_id(), parts: vec![Part { f, left: self.base[f as usize].uses, copy: false }], made: None, name: String::new(), what: String::new(), attributes: Value::Null, wild: false, inner: vec![], left: 0, copy: false, book: 0, custom: None, by_line: false }
    }
    /// The object of level 3 or more made of exactly the things with these names.
    fn great(&self, names: &[&str]) -> Option<u8> {
        let mut have = names.to_vec();
        have.sort();
        self.made.iter().position(|m| m.level > 2 && m.made_of.len() == have.len() && { let mut x: Vec<&str> = m.made_of.iter().map(String::as_str).collect(); x.sort(); x == have }).map(|i| i as u8)
    }
    /// The known object made of exactly these, in any order.
    fn recipe(&self, parts: &[u8]) -> Option<u8> {
        let sorted = |p: &[u8]| { let mut p = p.to_vec(); p.sort(); p };
        self.made.iter().position(|m| m.level == 2 && sorted(&m.parts) == sorted(parts)).map(|i| i as u8)
    }
    fn named(&self, n: &str) -> Option<&Kind> {
        self.base.iter().chain(&self.made).find(|k| k.name.eq_ignore_ascii_case(n))
    }
}
impl Thing {
    pub fn kind<'a>(&self, k: &'a Kinds) -> Option<&'a Kind> {
        self.made.map(|m| &k.made[m as usize]).or((self.parts.len() == 1).then(|| &k.base[self.parts[0].f as usize]))
    }
    pub fn level(&self, k: &Kinds) -> u8 { if self.book > 0 { return 1 } if let Some(c) = &self.custom { return c.level } self.made.map_or(if self.parts.len() == 1 { 1 } else { 2 }, |m| k.made[m as usize].level) }
    /// The first fundamental in it, which gives it its hum. A book has none and is silent.
    pub fn first(&self) -> Option<u8> { self.parts.first().map(|p| p.f).or_else(|| self.inner.first().and_then(Thing::first)) }
    /// Whether this legendary object is in it, or is it.
    pub fn holds(&self, made: u8) -> bool { self.made == Some(made) || self.inner.iter().any(|x| x.holds(made)) }
    pub fn ids(&self, out: &mut Vec<u32>) { out.push(self.id); for x in &self.inner { x.ids(out) } }
    /// Give it back all its uses, unless it is a copy.
    fn renew(&mut self, k: &Kinds) {
        for p in self.parts.iter_mut().filter(|p| !p.copy) { p.left = k.base[p.f as usize].uses }
    }
    /// How fast it flies between bodies, if it is a ship.
    pub fn ship(&self, r: &Rules) -> f32 { if self.custom.is_some() { r.crafts.speed(self) } else { self.kind(&r.kinds).map_or(0.0, |k| k.ship) } }
    pub fn title<'a>(&'a self, k: &'a Kinds) -> &'a str {
        match self.made {
            Some(m) => &k.made[m as usize].name,
            None if self.parts.len() == 1 => &k.base[self.parts[0].f as usize].name,
            None => &self.name,
        }
    }
    /// What it can do now: name, words, effects and which parts each wears.
    fn actions<'a>(&'a self, k: &'a Kinds) -> Vec<(&'a str, String, Vec<&'a Value>, Vec<usize>)> {
        let all: Vec<usize> = (0..self.parts.len()).collect();
        let mut out = vec![];
        if let Some(c) = &self.custom { return vec![(c.act.as_str(), c.does.clone(), c.effects.iter().collect(), vec![])] }
        if !self.inner.is_empty() {
            // The parts of a great object rest while they are joined.
            let a = &self.kind(k).unwrap().action;
            return vec![(a.name.as_str(), a.does.clone(), a.effects.iter().collect(), vec![])];
        }
        if let Some(m) = self.made {
            let a = &k.made[m as usize].action;
            // A ship never wears out, and its parts do nothing by themselves.
            if !k.made[m as usize].lasts { return vec![(a.name.as_str(), a.does.clone(), a.effects.iter().collect(), vec![])] }
            if self.parts.iter().all(|p| p.left > 0) {
                out.push((a.name.as_str(), a.does.clone(), a.effects.iter().collect(), all.clone()));
            }
        }
        for (i, p) in self.parts.iter().enumerate().filter(|(_, p)| p.left > 0) {
            let a = &k.base[p.f as usize].action;
            out.push((a.name.as_str(), a.does.clone(), a.effects.iter().collect(), vec![i]));
        }
        if self.made.is_none() && self.parts.len() > 1 && self.parts.iter().all(|p| p.left > 0) {
            let each = self.parts.iter().map(|p| &k.base[p.f as usize].action);
            out.push(("Everything at once", each.clone().map(|a| a.does.as_str()).collect::<Vec<_>>().join(" "), each.flat_map(|a| a.effects.iter()).collect(), all));
        }
        out
    }
    /// Whether the design has an entry for it, or she made it up.
    pub fn listed(&self) -> bool { self.made.is_some() || self.parts.len() == 1 }
    pub fn card(&self, r: &Rules) -> Value {
        let k = &r.kinds;
        let one = self.kind(k);
        let great = !self.inner.is_empty();
        let uses = if self.book > 0 { None } else if crate::jam::is(self) { None } else if self.custom.is_some() { Some(self.left) } else if great { one.filter(|o| o.lasts).map(|_| self.left) } else if one.is_some_and(|o| !o.lasts) { None } else if self.made.is_some() { self.parts.iter().map(|p| p.left).min() } else { Some(self.parts.iter().map(|p| p.left).sum()) };
        json!({"id": self.id, "name": self.title(k), "what": one.map_or(self.what.as_str(), |o| &o.what), "attributes": self.attributes, "uses_left": uses,
            "book": self.book, "custom": self.custom.as_ref().map(|c| json!({"image": c.image, "made_of": c.made_of, "code": c.code})), "level": self.level(k), "status": one.map_or("", |o| &o.status), "listed": one.is_some(), "copy": self.copy || self.parts.iter().any(|p| p.copy),
            "on_her_in_hand": crate::high::in_hand(r, self).iter().map(|h| &h.does).filter(|x| !x.is_empty()).collect::<Vec<_>>(), "while_carried": one.map_or(&Value::Null, |o| &o.carried["does"]),
            "parts": if great { json!(self.inner.iter().map(|x| json!({"name": x.title(k), "level": x.level(k)})).collect::<Vec<_>>()) } else { json!(self.parts.iter().map(|p| json!({"f": p.f, "name": k.base[p.f as usize].name, "left": p.left})).collect::<Vec<_>>()) },
            "actions": self.actions(k).iter().map(|a| json!({"name": a.0, "does": a.1, "works": a.2.iter().any(|e| works(e)), "needs": needs(&a.2)})).collect::<Vec<_>>()})
    }
}

/// False for the few effects that are not built yet.
pub fn works(e: &Value) -> bool {
    e["what"] != "view of another body"
}
/// What to name when using it. Anything left out is chosen for her.
fn needs(e: &[&Value]) -> Vec<&'static str> {
    let mut out: Vec<&str> = e.iter().filter_map(|e| Some(match e["do"].as_str()? {
        "strike" | "bind" | "befriend" | "move_energy" => "on",
        "sure_followers" if e["who"] == "one creature" => "on",
        "reveal" if e["what"].as_str()?.contains("one creature") => "on",
        "reveal" if e["what"].as_str()?.contains("one species") => "species",
        "calm" if e["who"] == "one species" => "species",
        "new_creature" => "species",
        "reveal" if e["what"].as_str()?.contains("fundamental") => "want",
        "bring_entity" => "want",
        "copy_entity" | "mend_entity" => "with",
        "move_to" | "scout" | "pull" | "fire" => "x, y, depth",
        "push" => "toward",
        "write_pattern" => "pattern",
        "warp" if e["to"].as_str()?.contains("any place") => "world, star, body or space",
        "warp" if e["to"].as_str()?.contains("space of any") => "star, space",
        "warp" if e["to"].as_str()?.contains("any Liminal") || e["to"].as_str()?.contains("or Dreams") => "space",
        "warp" if e["to"].as_str()?.contains("any world") && e["to"].as_str()?.contains("any star") => "world, star, body",
        "warp" if e["to"].as_str()?.contains("any star") => "star, body",
        "warp" if e["to"].as_str()?.contains("body") => "body",
        "warp" if e["to"].as_str()?.contains("visited") => "world",
        "new_world" => "name",
        _ => return None,
    })).collect();
    out.dedup();
    out
}

impl Daughter {
    /// Everything of one kind that is working for her now: factors multiplied, extras added.
    pub fn boost(&self, what: &str, t: f64) -> (f32, f32) {
        self.boosts.iter().filter(|b| t < b.until && b.what == what).fold((1.0, 0.0), |a, b| (a.0 * b.factor, a.1 + b.add))
    }
    pub fn has(&self, what: &str, t: f64) -> bool {
        self.boosts.iter().any(|b| t < b.until && b.what == what)
    }
    fn with(&self, base: f32, what: &str, t: f64) -> f32 {
        let hand = if crate::high::STATS.contains(&what) { self.stat(what) } else { (1.0, 0.0) };
        let (f, a) = if self.boosts.is_empty() { (1.0, 0.0) } else { self.boost(what, t) };
        base * f * hand.0 + a + hand.1
    }
    pub fn quick(&self, t: f64) -> f32 {
        if let Some(x) = &self.worn { return x.coil.attributes[1].clamp(0.5, 8.0) } // the companion's own
        self.with(self.speed + self.bred.add[1], "speed", t).min(self.speed.max(8.0))
    }
    /// The same, with what her own time does to it.
    pub fn going(&self, t: f64) -> f32 {
        self.quick(t) / self.law.time
    }
    pub fn skilled(&self, t: f64) -> f32 {
        self.with(self.skill + self.bred.add[3], "skill", t).min(10.0).max(self.law.skill)
    }
    pub fn sharp(&self, t: f64) -> f32 {
        self.with(self.vision + self.bred.add[5], "vision", t).min(64.0)
    }
    pub fn tuned(&self, t: f64) -> u8 {
        if let Some(x) = &self.worn { return x.coil.attributes[2].clamp(1.0, 64.0) as u8 }
        if self.law.channels > 0 { self.law.channels } else if self.has("one channel", t) { 1 } else { (self.with(self.channels as f32 + self.bred.add[2], "channels", t) + self.lent as f32).clamp(1.0, 64.0) as u8 }
    }
    /// exp(projection / 8), so that projection is her reach at 8 Hz in Air.
    pub fn amplitude(&self, t: f64) -> f32 {
        if let Some(x) = &self.worn { return (x.coil.attributes[0].clamp(1.0, 64.0) / 8.0).exp() }
        (self.with(self.projection + self.bred.add[0], "projection", t).min(64.0) / 8.0).exp()
    }
    /// The part of the usual energy that things cost her.
    pub fn thrift(&self, t: f64) -> f32 {
        if self.law.no_loss { return 0.0 }
        self.stat("energy_costs").0 * if self.boosts.is_empty() { 1.0 } else { self.boost("energy_costs", t).0 }
    }
    /// What living, resting and walking take, as parts of the usual.
    pub fn costs(&self, t: f64) -> [f32; 3] {
        [self.thrift(t), self.stat("rest_cost").0 * self.bred.rest, self.stat("walk_cost").0]
    }
    /// Dots on her retina, in eights.
    pub fn dots(&self) -> u8 { (self.retina as f32 + self.bred.add[4]).min(64.0) as u8 }
    fn lend(&mut self, what: &str, factor: f32, add: f32, until: f64) {
        self.boosts.push(Boost { what: what.into(), factor, add, until });
    }
}

/// The chance that a creature does as she asks.
pub fn chance(w: &World, id: u32, t: f64) -> f32 {
    let Some(i) = w.at(id) else { return 0.0 };
    let (c, s) = (&w.all[i], w.her.skilled(t));
    if c.friend { 1.0 } else { (s / (s + c.iron as f32) * w.her.boost("follow_chance", t).0 * w.her.stat("follow_chance").0 * crate::genes::pack(w) * w.her.stat("chance").0 * if crate::jam::pal(w, id, t) { 2.0 } else { 1.0 }).min(1.0) }
}
/// Try that chance, more than once if a die or a wheel says so.
pub fn agrees(w: &mut World, id: u32, t: f64) -> bool {
    let p = chance(w, id, t);
    let tries = std::mem::replace(&mut w.her.rolls, 1).max(1) as u32 * w.her.law.rolls as u32;
    let yes = (0..tries).fold(false, |a, _| w.rng.chance(p) || a);
    if !yes && w.her.law.choose > 0.0 && t >= w.her.chose + w.her.law.choose {
        // Destiny: the next chance that goes against her is hers to choose.
        w.her.chose = t;
        w.say("daughter", "A chance went against her, and she chose how it turned out.".into(), 0);
        return true;
    }
    yes
}
/// The same for a command, which a creature may have promised to follow.
pub fn follows(w: &mut World, r: &Rules, id: u32, t: f64) -> bool {
    let sure = w.her.sure.iter_mut().find(|s| s.0 == id && s.1 > 0).map(|s| s.1 -= 1).is_some();
    let yes = sure || agrees(w, id, t);
    if yes {
        w.her.follower = Some(id);
        if let Some(i) = w.at(id) { let s = r.species[w.all[i].sp as usize].name.clone(); crate::genes::event(w, r, "followed_by", serde_json::json!({"species": s})) }
    }
    yes
}

pub fn stand(w: &World) -> Stand {
    let h = &w.her;
    Stand { place: (w.number, w.star, w.body), section: w.section, realm: h.realm, p: h.p, orbit: h.orbit, v: h.v.clone(), back: h.back }
}
pub fn go(w: &mut World, s: Stand) {
    if (s.place, s.section) != ((w.number, w.star, w.body), w.section) {
        w.her.travel = Some(Travel { to: s.place, section: Some(s.section), p: Some(s.p) });
    }
    let h = &mut w.her;
    h.trip = None;
    (h.realm, h.p, h.orbit, h.v, h.back) = (s.realm, s.p, s.orbit, s.v, s.back);
}

/// The things she can hear humming from where she is, with their loudness on their own channel.
pub fn heard(w: &World, r: &Rules, at: At, set: impl Fn(u8) -> bool) -> Vec<u32> {
    w.things.iter().filter(|(t, p)| p.space == at.space && (if t.parts.is_empty() { t.first().into_iter().collect::<Vec<u8>>() } else { t.parts.iter().map(|x| x.f).collect() }).into_iter().any(|f| {
        let hz = r.kinds.base[f as usize].hz;
        set(hz) && w.sent(r, *p, at, r.kinds.amp, hz) >= 1.0
    })).map(|x| x.0.id).collect()
}
/// What lies here. In a Liminal space, only what she left at this address.
fn near(w: &World) -> Vec<(u32, f32)> {
    let mut v: Vec<(u32, f32)> = match (w.her.realm, w.her.at()) {
        (Realm::Liminal(s), _) => w.her.stash.iter().filter(|x| x.0 == s).map(|x| (x.2.id, apart(&x.1, &w.her.v))).collect(),
        (_, Some(_)) => w.things.iter().map(|(t, p)| (t.id, crate::daughter::off_her(w, *p))).collect(),
        _ => vec![],
    };
    let far = if matches!(w.her.realm, Realm::Liminal(_)) { REACH } else { w.her.bred.hands.max(REACH) };
    v.retain(|x| x.1 <= far);
    v.sort_by(|a, b| a.1.total_cmp(&b.1));
    v
}
pub fn in_reach(w: &World) -> Vec<u32> {
    near(w).into_iter().map(|x| x.0).collect()
}

/// What her model is told of what she carries. She can carry any number, so things that are alike stand together,
/// only the newest kinds have a whole card, and what is empty is left out.
pub fn told(w: &World, r: &Rules) -> Value {
    let mut kinds: Vec<Vec<&Thing>> = vec![];
    for t in w.her.bag.iter().rev() {
        let name = t.title(&r.kinds);
        match kinds.iter_mut().find(|k| k[0].title(&r.kinds) == name) { Some(k) => k.push(t), None => kinds.push(vec![t]) }
    }
    json!(kinds.iter().enumerate().map(|(n, k)| {
        let mut v = if n < TOLD { k[0].card(r) } else { json!({"id": k[0].id, "name": k[0].title(&r.kinds)}) };
        if let Some(o) = v.as_object_mut() { o.retain(|_, x| !(x.is_null() || *x == "" || *x == false || *x == json!(0) || x.as_array().is_some_and(|a| a.is_empty()))) }
        if k.len() > 1 { v["count"] = json!(k.len()); v["ids"] = json!(k.iter().take(8).map(|x| x.id).collect::<Vec<_>>()) }
        v
    }).collect::<Vec<_>>())
}

/// Which carried thing a step means: by id, by name, or by its place in the list from 1.
pub fn carried(w: &World, r: &Rules, v: &Value) -> Result<usize, String> {
    let id = v.as_u64();
    let name = v.as_str().unwrap_or("");
    w.her.bag.iter().position(|t| Some(t.id as u64) == id || t.title(&r.kinds).eq_ignore_ascii_case(name)).ok_or(format!("she carries no such thing as {v}"))
}

pub fn take(w: &mut World, r: &Rules, s: &Value) -> Result<(), String> {
    let near = near(w);
    let named = |w: &World, id: u32| {
        let t = w.things.iter().map(|x| &x.0).chain(w.her.stash.iter().map(|x| &x.2)).find(|t| t.id == id).unwrap();
        s["item"].is_null() || s["item"].as_u64() == Some(id as u64) || s["item"].as_str().is_some_and(|n| n.eq_ignore_ascii_case(t.title(&r.kinds)))
    };
    let Some(id) = near.iter().map(|x| x.0).find(|&id| named(w, id)) else { return crate::jobs::take(w, r, s).unwrap_or(Err(format!("nothing like that lies within {} cells of her", w.her.bred.hands.max(REACH)))) };
    // With Octopus Hands whatever else lies about in her reach comes along, but not what somebody put down.
    let mut ids = vec![id];
    if w.her.bred.hands > 0.0 { ids.extend(w.things.iter().filter(|x| x.0.wild && x.0.id != id && near.iter().any(|n| n.0 == x.0.id)).map(|x| x.0.id)) }
    let (mut names, mut more, mut card) = (vec![], String::new(), Value::Null);
    for id in ids {
        let mut t = match w.things.iter().position(|x| x.0.id == id) {
            Some(k) => w.things.remove(k).0,
            None => { let k = w.her.stash.iter().position(|x| x.2.id == id).unwrap(); w.her.stash.remove(k).2 }
        };
        names.push(format!("the {}", t.title(&r.kinds)));
        more += &task_done(w, &t);
        crate::origin::taken(w, r, &mut t);
        if card.is_null() { card = t.card(r) }
        w.her.bag.push(t);
    }
    let last = names.pop().unwrap();
    w.her.done(format!("She took {}{last}.{more}", if names.is_empty() { String::new() } else { names.join(", ") + " and " }), card);
    Ok(())
}
/// If this was what she was sent to find, she is rewarded.
pub fn task_done(w: &mut World, t: &Thing) -> String {
    if !w.her.task.is_some_and(|f| t.parts.iter().any(|p| p.f == f)) {
        return String::new();
    }
    w.her.task = None;
    w.her.happened.push(serde_json::json!({"event": "finishes_task"}));
    w.her.skill = (w.her.skill + 1.0).min(10.0);
    format!(" That was her task. Her skill is now {:.0} for good.", w.her.skill)
}
pub fn put(w: &mut World, r: &Rules, s: &Value) -> Result<(), String> {
    let k = match carried(w, r, &s["item"]) { Ok(k) => k, Err(why) => return crate::jobs::put(w, r, s).unwrap_or(Err(why)) };
    crate::system::keeps(w, r, k)?;
    if w.her.trip.is_some() { return Err("between two bodies it would drift away for good".into()) }
    let t = w.her.bag.remove(k);
    let text = format!("She put the {} down.", t.title(&r.kinds));
    match (w.her.realm, w.her.at()) {
        (Realm::Liminal(l), _) => w.her.stash.push((l, w.her.v.clone(), t)),
        (_, at) => w.things.push((t, at.unwrap())),
    }
    w.her.done(text, Value::Null);
    Ok(())
}
/// Read a card: of something carried, of something in reach, or of any known kind by its name.
pub fn look(w: &mut World, r: &Rules, s: &Value) -> Result<(), String> {
    let near = in_reach(w);
    let card = match carried(w, r, &s["item"]) {
        Ok(k) => w.her.bag[k].card(r),
        Err(_) if crate::matter::look_up(r, &s["item"]).is_some() => crate::matter::look_up(r, &s["item"]).unwrap(),
        Err(why) => match w.things.iter().find(|x| near.contains(&x.0.id) && Some(x.0.id as u64) == s["item"].as_u64()) {
            Some(x) => x.0.card(r),
            None => {
                let k = r.kinds.named(s["item"].as_str().unwrap_or("")).ok_or(why)?;
                json!({"name": k.name, "what": k.what, "level": k.level, "status": k.status, "on_her_in_hand": k.hand.iter().map(|h| &h.does).collect::<Vec<_>>(), "while_carried": k.carried["does"], "found_in": if k.level == 1 { json!(ZONES[k.zone as usize]) } else { Value::Null },
                    "made_of": if k.level > 2 { k.made_of.iter().collect::<Vec<_>>() } else { k.parts.iter().map(|&p| &r.kinds.base[p as usize].name).collect() }, "uses": if k.lasts { json!(k.uses) } else { json!("never wears out") }, "action": k.action.name, "does": k.action.does})
            }
        },
    };
    w.her.done(format!("She looked at the {}.", card["name"].as_str().unwrap_or("thing")), card);
    Ok(())
}
/// Whether this use would make a new world.
pub fn makes_a_world(w: &World, r: &Rules, s: &Value) -> bool {
    w.her.bag.iter().filter(|x| Some(x.id as u64) == s["item"].as_u64() || s["item"].as_str().is_some_and(|n| n.eq_ignore_ascii_case(x.title(&r.kinds))))
        .any(|x| x.actions(&r.kinds).iter().any(|a| s["action"].as_str().is_none_or(|n| n.eq_ignore_ascii_case(&a.0)) && a.2.iter().any(|e| e["do"] == "new_world")))
}
pub fn build(w: &mut World, r: &Rules, s: &Value) -> Result<(), String> {
    let list = s["parts"].as_array().ok_or("it needs a list of parts")?;
    let mut at = vec![];
    for v in list {
        // Two parts may have the same name, so each is looked for among those not picked yet.
        let k = (0..w.her.bag.len()).find(|k| !at.contains(k) && { let t = &w.her.bag[*k]; Some(t.id as u64) == v.as_u64() || v.as_str().is_some_and(|n| n.eq_ignore_ascii_case(t.title(&r.kinds))) });
        at.push(k.ok_or(format!("she carries no such thing as {v}"))?);
    }
    let title = |k: usize| w.her.bag[k].title(&r.kinds);
    if let Some(&k) = at.iter().find(|&&k| w.her.bag[k].book > 0) { return Err(format!("{} is a book, and books cannot be joined", title(k))) }
    if let Some(&k) = at.iter().find(|&&k| w.her.bag[k].custom.is_some()) { return Err(format!("{} is of her own making, and is part of no recipe", title(k))) }
    if at.iter().any(|&k| !w.her.bag[k].inner.is_empty() || w.her.bag[k].kind(&r.kinds).is_some_and(|x| x.level > 1 && !x.lasts)) && r.kinds.great(&at.iter().map(|&k| title(k)).collect::<Vec<_>>()).is_none_or(|m| r.kinds.made[m as usize].ship == 0.0) { for &k in &at { crate::system::keeps(w, r, k)? } }
    if let Some(m) = r.kinds.great(&at.iter().filter(|&&k| w.her.bag[k].listed()).map(|&k| title(k)).collect::<Vec<_>>()).filter(|_| at.iter().all(|&k| w.her.bag[k].listed())) {
        return great(w, r, m, at);
    }
    if let Some(&k) = at.iter().find(|&&k| !w.her.bag[k].inner.is_empty()) {
        return Err(format!("the {} joins only with exactly what a recipe asks for", title(k)));
    }
    let parts: Vec<Part> = at.iter().flat_map(|&k| w.her.bag[k].parts.clone()).collect();
    if at.len() < 2 || parts.len() > 4 {
        return Err("she can join 2 to 4 things, with no more than 4 fundamentals in all".into());
    }
    for &k in &at { crate::system::keeps(w, r, k)? }
    let made = r.kinds.recipe(&parts.iter().map(|p| p.f).collect::<Vec<_>>());
    let words = |k: &str, most: usize| s[k].as_str().unwrap_or("").chars().take(most).collect::<String>();
    let mut name = words("name", 40);
    if name.is_empty() {
        name = parts.iter().map(|p| r.kinds.base[p.f as usize].name.as_str()).collect::<Vec<_>>().join(" and ");
    }
    let attributes = if s["attributes"].is_object() && s["attributes"].to_string().len() < 600 { s["attributes"].clone() } else { Value::Null };
    let t = Thing { id: r.kinds.new_id(), parts, made, name, what: words("what", 200), attributes, ..r.kinds.fresh(0) };
    let mut t = t;
    if w.her.law.fresh { t.renew(&r.kinds) }
    at.sort();
    for k in at.into_iter().rev() {
        w.her.bag.remove(k);
    }
    let mut text = format!("She made {}{}.", if made.is_some() { "a known object: " } else { "something new: " }, t.title(&r.kinds));
    let card = t.card(r);
    let more = made.and_then(|m| r.kinds.new_thing(&r.kinds.made[m as usize].name));
    w.her.bag.push(t);
    for _ in 1..w.her.law.copies {
        if let Some(x) = more.clone() {
            w.her.bag.push(Thing { id: r.kinds.new_id(), ..x });
            text += " The Replicator gave her a second one.";
        }
    }
    w.her.done(text, card);
    Ok(())
}
/// Join whole things into an object of level 3 or more. They stay inside it as they are now.
fn great(w: &mut World, r: &Rules, m: u8, mut at: Vec<usize>) -> Result<(), String> {
    let k = &r.kinds.made[m as usize];
    if !k.lasts && (w.her.legends.contains(&(w.number, m)) || w.her.bag.iter().any(|x| x.holds(m))) {
        return Err(format!("there is already a {} in this world, and there can be only one", k.name));
    }
    at.sort();
    let mut inner: Vec<Thing> = at.into_iter().rev().map(|k| w.her.bag.remove(k)).collect();
    inner.reverse();
    if !k.lasts { w.her.legends.push((w.number, m)) }
    let t = Thing { parts: vec![], made: Some(m), inner, left: k.uses, ..r.kinds.fresh(0) };
    let kind = if k.status.is_empty() { format!("an object of level {}", k.level) } else { format!("a {} object of level {}", k.status, k.level) };
    let mut text = format!("She made {kind}: {}.", k.name);
    if let Some(x) = k.carried["does"].as_str() { text += &format!(" {x}") }
    let card = t.card(r);
    w.her.bag.push(t);
    w.say("daughter", text.clone(), 0);
    w.her.done(text, card);
    Ok(())
}

/// Run effects one after the other: what came of them, what did nothing and why, what she learned, and a walk it began.
pub fn run(w: &mut World, r: &Rules, effects: &[&Value], s: &Value, t: f64, me: u32) -> (Vec<String>, Vec<String>, Vec<Value>, Option<Doing>) {
    let (mut said, mut no, mut data, mut doing) = (vec![], vec![], vec![], None);
    // Whatever takes her away comes last, so that the rest works where she is.
    let (away, first): (Vec<&Value>, Vec<&Value>) = effects.iter().partition(|e| e["do"] == "warp");
    for e in first.into_iter().chain(away) {
        match effect(w, r, e, s, t, me) {
            Ok((text, d, then)) => {
                said.push(text);
                if !d.is_null() { data.push(d) }
                doing = doing.or(then);
            }
            Err(why) => no.push(why),
        }
    }
    (said, no, data, doing)
}

/// Use one action of a thing she carries. It costs a use only if something came of it.
pub fn employ(w: &mut World, r: &Rules, s: &Value, t: f64) -> Result<Option<Doing>, String> {
    let k = carried(w, r, &s["item"])?;
    let id = w.her.bag[k].id;
    let thing = w.her.bag[k].clone();
    let acts = thing.actions(&r.kinds);
    let want = s["action"].as_str().unwrap_or("");
    let a = acts.iter().find(|a| want.is_empty() || a.0.eq_ignore_ascii_case(want))
        .ok_or(format!("the {} can only: {}", thing.title(&r.kinds), acts.iter().map(|a| a.0).collect::<Vec<_>>().join(", ")))?;
    let (said, no, mut data, doing) = run(w, r, &a.2, s, t, id);
    if said.is_empty() {
        return Err(no.join("; "));
    }
    let title = thing.title(&r.kinds).to_string();
    let mut text = format!("{title}, {}: {}", a.0, said.join(" "));
    if !no.is_empty() {
        text += &format!(" One part did nothing: {}.", no.join("; "));
    }
    // Wear. What has no uses left breaks and is gone.
    let mut out = vec![];
    if let Some(k) = w.her.bag.iter().position(|x| x.id == id && x.custom.is_some()) {
        if !crate::jam::is(&w.her.bag[k]) { w.her.bag[k].left = w.her.bag[k].left.saturating_sub(1) }
        if w.her.bag[k].left == 0 { text += " It was used up, and it is gone."; w.her.bag.remove(k); }
    } else if let Some(k) = w.her.bag.iter().position(|x| x.id == id && !x.inner.is_empty()) {
        let lasts = w.her.bag[k].kind(&r.kinds).is_some_and(|x| x.lasts);
        if lasts { w.her.bag[k].left = w.her.bag[k].left.saturating_sub(1) }
        if lasts && w.her.bag[k].left == 0 {
            let x = w.her.bag.remove(k);
            if x.copy { text += " It was a copy, and it is gone." } else {
                text += &format!(" It was used up and came apart into {}.", x.inner.iter().map(|p| p.title(&r.kinds)).collect::<Vec<_>>().join(" and "));
                out = x.inner;
            }
        }
    } else if let Some(k) = w.her.bag.iter().position(|x| x.id == id) {
        for &p in &a.3 {
            let left = &mut w.her.bag[k].parts[p].left;
            *left = left.saturating_sub(1);
        }
        if w.her.bag[k].parts.iter().all(|p| p.left == 0) && !w.her.bag[k].kind(&r.kinds).is_some_and(|x| x.level == 2 && !x.lasts) {
            text += " It broke, and it is gone.";
            w.her.bag.remove(k);
        }
    }
    w.her.bag.extend(out);
    let data = if data.len() == 1 { data.remove(0) } else if data.is_empty() { Value::Null } else { json!(data) };
    w.say("daughter", text.clone(), 0);
    match doing {
        // A walk reports for itself when it is over.
        Some(d) => { w.her.results.push(json!({"ok": true, "text": text})); Ok(Some(d)) }
        None => { w.her.done(text, data); Ok(None) }
    }
}

type Out = Result<(String, Value, Option<Doing>), String>;
fn effect(w: &mut World, r: &Rules, e: &Value, s: &Value, t: f64, me: u32) -> Out {
    let num = |k: &str, d: f32| e[k].as_f64().map_or(d, |x| x as f32);
    let word = |v: &Value| v.as_str().unwrap_or("").to_string();
    let (radius, secs) = (num("radius", REACH), e["seconds"].as_f64().unwrap_or(0.0) * w.her.law.longer);
    let until = t + secs;
    let ok = |s: String| Ok((s, Value::Null, None));
    let what = word(&e["what"]);
    let my = w.her.body;
    // Creatures within reach of the effect, nearest first.
    let around = |w: &World, far: f32| -> Vec<usize> {
        let Some(at) = w.her.at() else { return vec![] };
        let mut v: Vec<(usize, f32)> = w.all.iter().enumerate().filter(|(_, c)| Some(c.id) != my && c.iron > 0).map(|(i, c)| (i, dist(c.at(), at))).filter(|x| x.1 <= far).collect();
        v.sort_by(|a, b| a.1.total_cmp(&b.1));
        v.into_iter().map(|x| x.0).collect()
    };
    let one = |w: &World, far: f32| -> Result<usize, String> {
        let v = around(w, far);
        match s["on"].as_u64() {
            Some(id) => v.into_iter().find(|&i| w.all[i].id as u64 == id).ok_or(format!("creature {id} is not within {far} cells")),
            None => v.first().copied().ok_or(format!("no creature is within {far} cells")),
        }
    };
    let name = |w: &World, i: usize| format!("{} {}", r.species[w.all[i].sp as usize].name, w.all[i].id);
    let species = || r.species.iter().position(|x| s["species"].as_str().is_some_and(|n| n.eq_ignore_ascii_case(&x.name)));
    let point = |w: &World| -> Result<At, String> {
        let at = w.her.at().ok_or("it does nothing in a Liminal space")?;
        if at.space { return Ok(at) }
        let p = match (s["x"].as_f64(), s["y"].as_f64(), s["depth"].as_f64()) {
            (Some(x), Some(y), Some(z)) => [x.floor() as f32 + 0.5, y.floor() as f32 + 0.5, z.floor() as f32 + 0.5],
            _ => at.p,
        };
        if inside(p) { Ok(At { space: false, p }) } else { Err("that is outside the world".into()) }
    };
    let known = |w: &mut World, list: &[usize]| -> Value {
        for &i in list {
            let (id, at) = (w.all[i].id, w.all[i].at());
            w.her.known.insert(id, (at, t));
        }
        list.iter().take(40).map(|&i| json!({"id": w.all[i].id, "species": r.species[w.all[i].sp as usize].name, "at": place(w.all[i].at())})).collect()
    };
    let square = |cells: f32| (cells.sqrt() / 2.0).floor() as i32;
    match e["do"].as_str().unwrap_or("") {
        "energy" => {
            let full = e["to"] == "full";
            let give = |f: &mut Fuel, store: f32| f.energy = if full { store } else { (f.energy + num("amount", 0.0)).min(store) };
            if e["who"].is_string() {
                let mut n = 0;
                for c in w.all.iter_mut().filter(|c| r.energy.diets[c.sp as usize].light > 0.0) {
                    give(&mut c.fuel, r.energy.diets[c.sp as usize].store);
                    n += 1;
                }
                return ok(format!("{n} creatures that live on light are full of energy."));
            }
            let (f, store) = fuel(w, r);
            give(f, store);
            let now = f.energy;
            if w.her.travel.is_some() && e["radius"].is_number() {
                w.her.dawn = radius; // she is on her way to a new world, so it is that world's creatures
                return ok("She and every creature near where she arrives are full of energy.".into());
            }
            let near = if e["radius"].is_number() { around(w, radius) } else { vec![] };
            for &i in &near {
                let c = &mut w.all[i];
                give(&mut c.fuel, r.energy.diets[c.sp as usize].store);
            }
            ok(format!("She has {now:.0} of {store:.0} energy{}.", if near.is_empty() { String::new() } else { format!(", and {} creatures near her had some too", near.len()) }))
        }
        "move_energy" => {
            let i = one(w, radius)?;
            let (sp, theirs) = (w.all[i].sp as usize, w.all[i].fuel.energy);
            let give = s["give"].as_bool().unwrap_or(false);
            let (mine, full) = { let (f, full) = fuel(w, r); (f.energy, full) };
            let n = num("amount", 0.0).min(if give { mine.min(r.energy.diets[sp].store - theirs) } else { theirs.min(full - mine) });
            let n = if give { n } else { -n };
            w.all[i].fuel.energy += n;
            fuel(w, r).0.energy -= n;
            ok(format!("{:.0} energy went {} {}.", n.abs(), if give { "from her to" } else { "to her from" }, name(w, i)))
        }
        "boost" => {
            let limited = e["channels_limited_to"].is_number();
            if what == "mutation_chance" && my.is_none() {
                return Err("she is in no body".into());
            }
            w.her.lend(&what, num("factor", 1.0), num("add", 0.0), until);
            if limited { w.her.lend("one channel", 1.0, 0.0, until) }
            if e["any_zone"] == true { w.her.lend("any zone", 1.0, 0.0, until) }
            ok(format!("Her {} {} for {secs:.0} seconds.", what.replace('_', " "), match e["add"].as_f64() { Some(a) => format!("is up by {a}"), None => format!("is {} times what it was", num("factor", 1.0)) }))
        }
        "dormant" => {
            w.her.lend("energy_costs", 0.0, 0.0, until);
            w.her.lend("rooted", 1.0, 0.0, until);
            ok(format!("She spends no energy and cannot move for {secs:.0} seconds."))
        }
        "hide" => { w.her.lend("hidden", 1.0, 0.0, until); ok(format!("No creature can sense her for {secs:.0} seconds.")) }
        "light" => { w.her.lend("light", 1.0, radius, until); ok(format!("Every cell within {radius:.0} of her is lit for {secs:.0} seconds.")) }
        "revive_body" => {
            my.ok_or("she is in no body")?;
            let long = e["within_seconds"].as_f64().unwrap_or(0.0);
            w.her.lend("revive", 1.0, num("iron_per_end", 1.0), t + long);
            ok(format!("If this body dies within {long:.0} seconds, it comes back."))
        }
        "block" => { w.her.guard += num("blows", 1.0) as u32; ok(format!("The next {} blows on her body, or beside her, do nothing.", w.her.guard)) }
        "hold_fast" => {
            let i = my.and_then(|b| w.at(b)).ok_or("nothing can hurt her outside a body")?;
            w.all[i].held = w.all[i].held.max(until);
            ok(format!("Her body holds fast for {secs:.0} seconds."))
        }
        "next_chance" => { w.her.rolls = num("rolls", 2.0) as u8; ok(format!("Her next chance is tried {} times.", w.her.rolls)) }
        "next_command" => { w.her.wide = true; ok("Her next command goes out on every channel at once.".into()) }
        "next_message" => { w.her.free = true; ok("Her next message costs no energy.".into()) }
        "sure_followers" => {
            let i = if e["who"] == "last to follow" { w.her.follower.and_then(|f| w.at(f)).ok_or("no creature here has followed her yet")? } else { one(w, radius)? };
            let n = num("commands", 1.0) as u32;
            w.her.sure.push((w.all[i].id, n));
            let list = known(w, &[i]);
            Ok((format!("{} will follow her next {n} command{} for certain.", name(w, i), if n == 1 { "" } else { "s" }), list, None))
        }
        "jam" => {
            let n = w.her.bag.iter().find(|x| x.id == me).map(|x| x.name.clone()).ok_or("she does not carry it")?;
            let (said, data) = crate::jam::start(w, r, &json!({"instrument": n}), t)?;
            Ok((said, data, None))
        }
        "befriend" => {
            let i = one(w, radius)?;
            let c = &mut w.all[i];
            c.fuel.energy = r.energy.diets[c.sp as usize].store;
            c.friend = true;
            let list = known(w, &[i]);
            Ok((format!("{} is full of energy and will follow her for good.", name(w, i)), list, None))
        }
        "strike" => {
            let i = one(w, radius)?;
            let n = name(w, i);
            for _ in 0..num("iron_per_end", 1.0) as u32 { w.hurt(r, i, 0); }
            ok(format!("{n} was struck. {} Fe left on each end.", w.all[i].iron))
        }
        "bind" => {
            let i = one(w, radius)?;
            w.all[i].trapped = w.all[i].trapped.max(until);
            ok(format!("{} cannot move for {secs:.0} seconds.", name(w, i)))
        }
        "calm" => {
            if e["toward"].is_string() {
                w.her.lend("hidden", 1.0, 0.0, until);
                return ok(format!("Nothing strikes her body for {secs:.0} seconds."));
            }
            let hit: Vec<usize> = if e["who"].is_string() {
                let sp = species().or_else(|| around(w, 1e9).first().map(|&i| w.all[i].sp as usize)).ok_or("there is no such species here")?;
                (0..w.all.len()).filter(|&i| w.all[i].sp as usize == sp).collect()
            } else { around(w, radius) };
            for &i in &hit { w.all[i].calm = until }
            ok(format!("{} creatures will not hunt for {secs:.0} seconds.", hit.len()))
        }
        "scare" | "gather" => {
            let away = e["do"] == "scare";
            let ear = e["needs_sense"].as_str().and_then(|n| r.senses.iter().position(|x| x == n));
            let hit: Vec<usize> = around(w, radius).into_iter().filter(|&i| { let g = &w.all[i].g; g.moves() && ear.map_or(true, |x| g.sense[..g.ns as usize].iter().any(|&q| q as usize >> 2 == x)) }).collect();
            if hit.is_empty() { return Err(format!("no creature that can move is within {radius:.0} cells")) }
            for &i in &hit { w.all[i].order = Some((if away { Order::Flee } else { Order::Come }, until)) }
            ok(format!("{} creatures {} for {secs:.0} seconds.", hit.len(), if away { "flee from her" } else { "come toward her" }))
        }
        "pull" => {
            let to = point(w)?;
            let hit: Vec<usize> = around(w, radius).into_iter().filter(|&i| w.all[i].g.moves()).collect();
            for &i in &hit { w.all[i].order = Some((Order::To(to.p), until)) }
            ok(format!("{} creatures are drawn to {} for {secs:.0} seconds.", hit.len(), place(to)))
        }
        "push" => {
            let to = [0, 1, 2].map(|k| s["toward"][k].as_f64().unwrap_or(if k == 0 { 1.0 } else { 0.0 }) as f32);
            let long = to.iter().map(|x| x * x).sum::<f32>().sqrt().max(1e-6);
            let hit = around(w, radius);
            let mut moved = 0;
            for i in hit {
                let from = w.all[i].p;
                for _ in 0..num("cells", 1.0) as u32 {
                    let c = &w.all[i];
                    let p = if c.space { [c.p[0], c.p[1], (c.p[2] - to[2] / long).clamp(1.0, 64.0)] } else { [0, 1, 2].map(|k| c.p[k] + to[k] / long) };
                    if !c.space && !(inside(p) && w.may_be_in(r, c, w.grid[cell(p)])) { break }
                    w.all[i].p = p;
                }
                moved += (w.all[i].p != from) as u32;
            }
            ok(format!("{moved} creatures were carried away."))
        }
        "dull_sense" => {
            let hit = around(w, radius);
            for &i in &hit { w.all[i].dull = until }
            ok(format!("{} creatures cannot see for {secs:.0} seconds.", hit.len()))
        }
        "jam_channels" | "barrier" => {
            let jam = e["do"] == "jam_channels";
            let at = w.her.at().ok_or("it does nothing in a Liminal space")?;
            w.spots.push((if jam { Spot::Jam } else { Spot::Barrier }, at, radius, until));
            ok(if jam { format!("No message can be understood within {radius:.0} cells of here for {secs:.0} seconds.") } else { format!("No creature can enter the circle of {radius:.0} cells here for {secs:.0} seconds.") })
        }
        "fire" => {
            let at = point(w)?;
            if at.space { return Err("nothing burns in Space".into()) }
            let k = square(num("cells", 9.0));
            for c in block(at.p, k) { w.larder.scorch(c, until) }
            w.spots.push((Spot::Fire, at, k as f32 + 0.5, until));
            ok(format!("The {} cells around {} burn for {secs:.0} seconds.", num("cells", 9.0), place(at)))
        }
        "grow_food" => {
            let at = w.her.at().filter(|a| !a.space).ok_or("nothing grows here")?;
            let f = r.energy.foods.iter().position(|f| e["food"] == f.name.as_str()).ok_or("there is no such food")? as u8;
            // Fewer than a square of nine: the cell she is in, then those beside her.
            let mut cells: Vec<usize> = block(at.p, square(num("cells", 9.0).max(9.0))).filter(|&c| w.grid[c] < ROCK).collect();
            cells.sort_by(|a, b| line(center(*a), at.p).total_cmp(&line(center(*b), at.p)));
            cells.truncate(num("cells", 9.0) as usize);
            for &c in &cells { w.larder.extra.push((f, c, num("portions", 1.0) as u8)) }
            ok(format!("{} grew in {} cells around her.", r.energy.foods[f as usize].name, cells.len()))
        }
        "clear_effects" => {
            let bad = |f: &mut Fuel| { let n = f.fx.len(); f.fx.retain(|x| !r.energy.effects[x.0 as usize].harmful()); n - f.fx.len() };
            let mut n = bad(fuel(w, r).0);
            for i in around(w, radius) { n += bad(&mut w.all[i].fuel) }
            ok(format!("{n} bad effects ended."))
        }
        "breed_now" => {
            let v = around(w, radius);
            let pair = v.iter().find_map(|&a| v.iter().find(|&&b| a != b && w.all[a].sp == w.all[b].sp && (r.species[w.all[a].sp as usize].repro != Repro::Sexual || w.all[a].male != w.all[b].male)).map(|&b| (a, b))).ok_or("no two of one species that could breed are near enough")?;
            for i in [pair.0, pair.1] { let c = &mut w.all[i]; (c.ready, c.full, c.grows) = (t, c.full.max(r.living.lives[c.sp as usize].full), c.grows.min(t)) }
            ok(format!("{} and {} will breed now, as soon as they are next to each other.", name(w, pair.0), name(w, pair.1)))
        }
        "rebirth" => {
            let at = w.her.at().ok_or("it does nothing in a Liminal space")?;
            let k = w.dead.iter().rposition(|d| t - d.0 <= e["within_seconds"].as_f64().unwrap_or(60.0) && dist(d.1.at(), at) <= radius).ok_or(format!("nothing has died within {radius:.0} cells in the last minute"))?;
            let c = w.dead.remove(k).1;
            if w.count[c.sp as usize] >= r.living.lives[c.sp as usize].room { return Err("there is no place left for that species".into()) }
            let id = w.add(r, c.sp, c.p, c.g, c.male, c.generation, vec![]);
            ok(format!("{} was born again, as number {id}.", r.species[c.sp as usize].name))
        }
        "new_creature" => {
            let at = w.her.at().ok_or("nothing lives here")?;
            let z = w.zone(at);
            let can: Vec<usize> = (0..r.species.len()).filter(|&k| w.lives(k as u8) && r.home[k] == z && w.count[k] < r.living.lives[k].room).collect();
            let many = (e["count"].as_u64().unwrap_or(1) as usize).max(1);
            let sp = match species() { Some(k) if can.contains(&k) => k, Some(k) => return Err(format!("{} cannot be born in {}", r.species[k].name, ZONES[z as usize])), None if can.is_empty() => return Err(format!("no species lives in {}", ZONES[z as usize])), None => can[w.rng.below(can.len())] };
            let mut ids = vec![];
            for _ in 0..many.min(r.living.lives[sp].room - w.count[sp]) {
                let male = r.species[sp].repro == Repro::Sexual && (ids.len() % 2 == 1 || (many == 1 && w.rng.next() & 1 == 1));
                let id = w.add(r, sp as u8, at.p, r.species[sp].base, male, 0, vec![]);
                w.her.known.insert(id, (at, t));
                ids.push(id.to_string());
            }
            ok(format!("{} {} {} born beside her.", r.species[sp].name, ids.join(" and "), if ids.len() == 1 { "was" } else { "were" }))
        }
        "copy_entity" | "mend_entity" => {
            let k = if s["with"].is_null() { w.her.bag.iter().position(|x| x.id != me) } else { carried(w, r, &s["with"]).ok().filter(|&k| w.her.bag[k].id != me) }.ok_or("it needs another thing that she carries")?;
            if w.her.bag[k].custom.is_some() { return Err("a thing of her own making cannot be copied or mended".into()) }
            let great = w.her.bag[k].kind(&r.kinds).filter(|x| x.level > 2);
            if let Some(x) = great.filter(|x| !x.lasts) { return Err(format!("the {} is legendary: {}", x.name, if e["do"] == "copy_entity" { "there can be only one" } else { "it never wears out" })) }
            if e["do"] == "copy_entity" {
                let mut c = w.her.bag[k].clone();
                c.id = r.kinds.new_id();
                if great.is_some() { (c.left, c.copy) = (num("copy_uses", 1.0) as u16, true) }
                for p in &mut c.parts { (p.left, p.copy) = (num("copy_uses", 1.0) as u16, true) }
                let n = c.title(&r.kinds).to_string();
                w.her.bag.push(c);
                return ok(format!("She has a copy of the {n}."));
            }
            if w.her.bag[k].book > 0 { return Err("a book does not wear out".into()) }
            if let Some(x) = great {
                let n = if w.her.bag[k].copy { 0 } else { (num("uses", 1.0) as u16).min(x.uses.saturating_sub(w.her.bag[k].left)) };
                if n == 0 { return Err("that thing cannot be mended any further".into()) }
                w.her.bag[k].left += n;
                return ok(format!("The {} has {n} more uses.", x.name));
            }
            let mut n = num("uses", 1.0) as u16;
            for p in w.her.bag[k].parts.iter_mut().filter(|p| !p.copy) {
                let add = n.min(r.kinds.base[p.f as usize].uses.saturating_sub(p.left));
                p.left += add;
                n -= add;
            }
            let n = num("uses", 1.0) as u16 - n;
            if n == 0 { return Err("that thing is as good as new".into()) }
            ok(format!("The {} has {n} more uses.", w.her.bag[k].title(&r.kinds)))
        }
        "bring_entity" => {
            let mut got = vec![];
            for n in 0..e["count"].as_u64().unwrap_or(1).max(1) as usize {
            // With two to bring, "want" may name two.
            let want = s["want"].as_str().or(s["want"][n].as_str()).filter(|_| n == 0 || s["want"].is_array()).unwrap_or("");
            let k = w.things.iter().position(|(x, _)| x.parts.len() == 1 && (want.is_empty() || x.title(&r.kinds).eq_ignore_ascii_case(want))).ok_or(format!("no {want} lies on this map"));
            let k = match k { Ok(k) => k, Err(_) if n > 0 => break, Err(why) => return Err(why) };
            let mut x = w.things.remove(k).0;
            crate::origin::taken(w, r, &mut x);
            let n = x.title(&r.kinds).to_string();
            w.her.bag.push(x);
            got.push(n);
            }
            ok(format!("She has the {} now.", got.join(" and the ")))
        }
        "write_pattern" => {
            let me = my.ok_or("she is in no body")?;
            let native = r.pattern_name(r.species[w.all[w.at(me).unwrap()].sp as usize].native_pair).to_string();
            let step = json!({"do": "write", "pattern": s["pattern"].as_str().unwrap_or(&native), "block": s["block"]});
            let d = begin(w, r, &step, t)?;
            w.her.free_write = true;
            Ok(("She starts to write, at no cost.".into(), Value::Null, d))
        }
        "move_to" => {
            let mut d = begin(w, r, &json!({"do": "move", "x": s["x"], "y": s["y"], "depth": s["depth"], "height": s["height"], "to": s["to"]}), t)?;
            if let Some(Doing::Move { dash, .. }) = &mut d { *dash = num("speed_factor", 1.0) }
            Ok((format!("She goes there {} times as fast.", num("speed_factor", 1.0)), Value::Null, d))
        }
        "mark_then_return" => match w.her.mark.take() {
            None => { w.her.mark = Some(stand(w)); ok("She marked this spot. Using it again brings her back.".into()) }
            Some(m) if my.is_none() => { crate::system::may_be(w, r, &m)?; go(w, m); ok("She is back at the spot she marked.".into()) }
            m => { w.her.mark = m; Err("she must be herself to go back".into()) }
        },
        "give_task" => {
            let k = w.things.iter().filter(|x| x.0.parts.len() == 1).map(|x| x.0.parts[0].f).collect::<Vec<_>>();
            let f = *k.get(w.rng.below(k.len().max(1))).ok_or("there is nothing here to look for")?;
            w.her.task = Some(f);
            ok(format!("Her task: find the {} and take it. It lies in {}.", r.kinds.base[f as usize].name, ZONES[r.kinds.base[f as usize].zone as usize]))
        }
        "scout" => {
            let at = w.her.at().filter(|a| !a.space).ok_or("it works only in the sea, on land and in the air")?;
            let mut to = point(w)?;
            if to.p == at.p {
                let v = [0, 1, 2].map(|k| s["toward"][k].as_f64().unwrap_or(if k == 0 { 1.0 } else { 0.0 }) as f32);
                to.p = [0, 1, 2].map(|k| (at.p[k] + v[k] * radius).clamp(if k == 2 { TOP as f32 + 0.5 } else { 0.5 }, if k == 2 { D as f32 - 0.5 } else { N as f32 - 0.5 }));
            }
            if dist(to, at) > radius { return Err(format!("that is more than {radius:.0} cells away")) }
            let found: Vec<usize> = (0..w.all.len()).filter(|&i| Some(w.all[i].id) != my && w.all[i].iron > 0 && dist(w.all[i].at(), to) <= r.bio_max).collect();
            let list = known(w, &found);
            Ok((format!("Her senses went to {} and found {} creatures.", place(to), found.len()), list, None))
        }
        "reveal" => reveal(w, r, &what, e["seconds"].as_f64().unwrap_or(30.0), s, t, my, one(w, if e["radius"].is_number() { radius } else { 24.0 }), species(), &known),
        "warp" => {
            let to = word(&e["to"]);
            if my.is_some() { return Err("she must return to herself first".into()) }
            // The names of places she may choose, from level 3 on.
            if to.starts_with("any portal") || to.contains("Dreams") || to.contains("any star") || to.starts_with("any Liminal") || to.starts_with("any place") {
                return ok(crate::high::go_to(w, r, s, &to)?);
            }
            let h = &w.her;
            let space = matches!(h.realm, Realm::Space);
            if to.starts_with("random Liminal") || to.contains("Sleep") {
                let can: Vec<u8> = (0..r.liminal.len() as u8).filter(|&k| { let l = &r.liminal[k as usize]; l.star == w.star && (!to.contains("Sleep") || l.entrance == "sleeping") }).collect();
                let k = can[w.rng.below(can.len())];
                if !matches!(w.her.realm, Realm::Liminal(_)) { w.her.back = Some((w.her.realm, w.her.p, w.her.orbit)) }
                w.her.gate = Some(stand(w));
                w.her.realm = Realm::Liminal(k);
                w.her.v = (0..r.liminal[k as usize].dims).map(|_| w.rng.below(64) as f32).collect();
                return ok(format!("She is inside {}, a Liminal space.", r.liminal[k as usize].name));
            }
            if to.contains("visited") {
                let here = (w.number, w.star, w.body);
                let p = h.visited.iter().rev().find(|p| **p != here && s["world"].as_u64().map_or(true, |n| n == p.0 as u64) && crate::system::can_land(w, r, p.1, p.2).is_ok()).copied().ok_or("she has been to no other such place with ground she can stand on")?;
                w.her.trip = None;
                (w.her.realm, w.her.back) = (Realm::Map, None);
                w.her.travel = Some(Travel { to: p, section: None, p: None });
                return ok(format!("She is on the shore of body {} in world {}.", p.2, p.0));
            }
            if to.contains("last crossing") {
                let g = w.her.gate.clone().ok_or("she has used no crossing, portal or door yet")?;
                crate::system::may_be(w, r, &g)?;
                go(w, g);
                return ok("She is back where she last crossed.".into());
            }
            if to.contains("surface") {
                if !space || h.trip.is_some() { return Err("she is not above a body".into()) }
                crate::system::can_land(w, r, w.star, w.body)?;
                w.her.p[2] = w.her.p[2].min(0.5);
                return ok(format!("She fell to body {}, unharmed.", w.body));
            }
            if to.contains("around this body") {
                if !matches!(h.realm, Realm::Map) { return Err("she can launch only from the ground".into()) }
                crate::system::can_fly(w, r)?;
                let up = r.guess("enter_height");
                w.her.gate = Some(stand(w));
                w.her.over = w.her.p;
                w.her.realm = Realm::Space;
                w.her.p = [w.star as f32, w.body as f32, up];
                w.her.orbit = steady(up);
                return ok(format!("She rose into orbit around body {}, height {up:.0}.", w.body));
            }
            if h.trip.is_some() { return Err("she is between two bodies".into()) }
            if to.contains("nearest portal") {
                if space && !w.firm { return Err("a gas giant has no portal".into()) }
                if space { w.her.p[2] = 1.0; w.her.orbit = steady(1.0); return ok("She is at the portal on this body.".into()) }
                if !matches!(h.realm, Realm::Map) { return Err("there is no portal in a Liminal space".into()) }
                let p = w.portals.iter().filter_map(|p| p.middle()).min_by(|a, b| line(*a, w.her.p).total_cmp(&line(*b, w.her.p))).ok_or("there is no portal here")?;
                w.her.p = p;
                return ok(format!("She stands in front of the portal at {}.", place(At { space: false, p })));
            }
            if !space { return Err("it works only in Space".into()) }
            crate::system::can_fly(w, r)?;
            let b = s["body"].as_u64().filter(|b| *b < r.bodies as u64).unwrap_or((w.body as u64 + 1) % r.bodies as u64) as u8;
            w.her.travel = Some(Travel { to: (w.number, w.star, b), section: None, p: Some([w.star as f32, b as f32, w.her.p[2]]) });
            ok(format!("She is in orbit around body {b}."))
        }
        "rewind_map" => ok(crate::high::rewind(w, r, e["seconds"].as_f64().unwrap_or(60.0))?),
        "new_world" => {
            if my.is_some() { return Err("she must return to herself first".into()) }
            // Doors open on worlds 1 to 99, so a world of her own has a higher number.
            let n = (100..).find(|n| *n != w.number && !w.her.visited.iter().any(|v| v.0 == *n) && !w.her.names.iter().any(|x| x.place[0] == *n as i64)).unwrap();
            w.her.gate = Some(stand(w));
            (w.her.realm, w.her.back) = (Realm::Map, None);
            w.her.trip = None;
            w.her.travel = Some(Travel { to: (n, (n % r.stars as u32) as u8, 0), section: None, p: None });
            let name: String = s["name"].as_str().unwrap_or("").trim().chars().take(40).collect();
            if !name.is_empty() {
                w.her.names.push(crate::matter::Name { name: name.clone(), what: "world".into(), place: vec![n as i64], by: "Daughter".into(), time: 0.0, body: Value::Null });
            }
            ok(if name.is_empty() { format!("World {n} began, and she is on its shore. It has no name yet.") } else { format!("A new world began, world {n}. She called it {name}, and she is on its shore.") })
        }
        other => Err(format!("\"{other}\" is not built yet")),
    }
}

#[allow(clippy::too_many_arguments)]
fn reveal(w: &mut World, r: &Rules, what: &str, secs: f64, s: &Value, t: f64, my: Option<u32>, one: Result<usize, String>, sp: Option<usize>, known: &dyn Fn(&mut World, &[usize]) -> Value) -> Out {
    let at = w.her.at();
    let far = |p: At| at.map_or(f32::MAX, |a| dist(a, p));
    if what.contains("every body of this star") {
        w.her.sky = true; // the other bodies are maps of their own, so `Sim` looks
        return Ok(("She looks at the sky around every body of this star.".into(), Value::Null, None));
    }
    if what.contains("full sheet of every creature") {
        let v: Vec<usize> = (0..w.all.len()).filter(|&i| w.all[i].iron > 0 && Some(w.all[i].id) != my && far(w.all[i].at()) <= 32.0).collect();
        if v.is_empty() { return Err("no creature is within 32 cells".into()) }
        known(w, &v);
        return Ok((format!("She knows all about {} creatures now.", v.len()), v.iter().take(12).map(|&i| crate::inspect(w, r, i)).collect(), None));
    }
    if what.contains("one creature") {
        let i = one?;
        known(w, &[i]);
        return Ok((format!("She knows all about {} {} now.", r.species[w.all[i].sp as usize].name, w.all[i].id), crate::inspect(w, r, i), None));
    }
    if what.contains("chance") {
        let next = w.her.plan.front().cloned().ok_or("she has no next step to test; use it just before the step")?;
        let id = next["id"].as_u64().or(next["to"].as_u64()).filter(|_| ["become", "command"].contains(&next["do"].as_str().unwrap_or("")));
        return Ok((match id { Some(id) => format!("Her next step has a chance of {:.0} in 100.", chance(w, id as u32, t) * 100.0), None => "Nothing about her next step is left to chance.".into() }, Value::Null, None));
    }
    if what.contains("view of another") {
        return Err("seeing another body from here is not built yet".into());
    }
    let gates: Vec<(String, f32)> = w.portals.iter().filter_map(|p| p.middle().map(|m| (place(At { space: false, p: m }), far(At { space: false, p: m })))).collect();
    if what.contains("portal or door") {
        if let Realm::Liminal(l) = w.her.realm {
            let d = r.liminal[l as usize].doors.iter().min_by(|a, b| apart(&a.address, &w.her.v).total_cmp(&apart(&b.address, &w.her.v))).unwrap();
            return Ok((format!("The nearest door is {:.0} away.", apart(&d.address, &w.her.v)), json!({"address": d.address}), None));
        }
        let g = gates.iter().min_by(|a, b| a.1.total_cmp(&b.1)).ok_or("there is no portal here")?;
        return Ok((format!("The nearest portal is at {}.", g.0), Value::Null, None));
    }
    if what.contains("fundamental") {
        let want = s["want"].as_str().unwrap_or("");
        let x = w.things.iter().filter(|(x, _)| x.parts.len() == 1 && (want.is_empty() || x.title(&r.kinds).eq_ignore_ascii_case(want))).min_by(|a, b| far(a.1).total_cmp(&far(b.1))).ok_or(());
        let Ok(x) = x else {
            // One that is collected: the way to its nearest source.
            if want.is_empty() { return Err("nothing lies on this map".into()) }
            let s = crate::origin::nearest(w, r, &json!(want))?;
            let at = At { space: s["space"] == true, p: [0, 1, 2].map(|k| s["p"][k].as_f64().unwrap_or(0.0) as f32) };
            return Ok((format!("The nearest source of {want} is at {}: {}.", place(at), s["source"].as_str().unwrap_or("")), Value::Null, None));
        };
        let (id, text) = (x.0.id, format!("The {} is at {}.", x.0.title(&r.kinds), place(x.1)));
        w.her.found.insert(id);
        return Ok((text, Value::Null, None));
    }
    let mut data = json!({});
    let mut said = vec![];
    if what.contains("portal") {
        data["portals"] = json!(gates.iter().map(|g| &g.0).collect::<Vec<_>>());
        said.push(format!("{} portals", gates.len()));
    }
    if what.contains("entit") {
        let mut ids: Vec<(u32, f32)> = w.things.iter().filter(|x| !what.contains("in orbit") || x.1.space).map(|x| (x.0.id, far(x.1))).collect();
        ids.sort_by(|a, b| a.1.total_cmp(&b.1));
        if what.contains("3 nearest") { ids.truncate(3) }
        w.her.found.extend(ids.iter().map(|x| x.0));
        said.push(format!("{} things", ids.len()));
    }
    if what == "food" {
        let long = secs * w.her.law.longer;
        w.her.lend("food shown", 1.0, 0.0, t + long);
        return Ok((format!("Every bit of food within 64 cells shows for {long:.0} seconds."), Value::Null, None));
    }
    if what.contains("creature") || what.contains("species") {
        let sp = if what.contains("one species") { Some(sp.ok_or("it needs the name of a species")?) } else { None };
        let moving = what.contains("moving");
        let v: Vec<usize> = (0..w.all.len()).filter(|&i| { let c = &w.all[i]; Some(c.id) != my && c.iron > 0 && sp.map_or(true, |s| s == c.sp as usize) && (!moving || c.v != [0.0; 3]) }).collect();
        data["creatures"] = known(w, &v);
        said.push(format!("{} creatures", v.len()));
    }
    Ok((format!("It showed her {}.", said.join(" and ")), data, None))
}
/// The cells in a square around a point, on its level.
fn block(p: P, k: i32) -> impl Iterator<Item = usize> {
    (-k..=k).flat_map(move |b| (-k..=k).map(move |a| [p[0] + a as f32, p[1] + b as f32, p[2]])).filter(|&q| inside(q)).map(cell)
}
