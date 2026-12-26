//! Companion genomes made by her companion: placed on the map, put on, and used to
//! control a companion. Nothing real moves or answers: a small made-up room stands in.

use crate::daughter::*;
use crate::things::REACH;
use crate::world::*;
use serde_json::{json, Value};

pub const MOST: usize = 8;
const ON: f64 = 10.0; // seconds to shed her genome and put this one on
const OFF: f64 = 2.0;
const COST: f32 = 5.0;
const APART: f64 = 6.0; // cells between two places in the room
pub const PLACES: [&str; 6] = ["door", "window", "table", "shelf", "plant pot", "middle of the room"];

/// A companion genome, as a coil of light on the map.
#[derive(Clone)]
#[derive(serde::Serialize, serde::Deserialize)]
pub struct Coil {
    pub id: u32,
    pub name: String,
    pub kind: String, // person, animal, plant, microbe or device
    pub p: P,
    pub hz: u8,
    pub does: Vec<String>,
    pub learns: Vec<String>,
    pub shows: Vec<String>,
    pub attributes: [f32; 4], // projection, speed, channels, skill
}
#[derive(Clone)]
#[derive(serde::Serialize, serde::Deserialize)]
pub struct Worn {
    pub coil: Coil,
    pub room: Room,
    pub own: P, // where her own genome lies until she returns to it
    no: Vec<(String, f64)>, // commands it refused, and when it can be asked again
}
#[derive(Clone)]
#[derive(serde::Serialize, serde::Deserialize)]
pub struct Room {
    at: usize,
    lamp: bool,
    screen: bool,
    door: bool,
    rang: f64,
    table: Vec<String>, // what has been fetched
    water: f32,
    warmth: f32,
    light: f32,
}
impl Room {
    fn show(&self, t: f64) -> Value {
        json!({"companion_is_at": PLACES[self.at], "lamp": if self.lamp { "on" } else { "off" }, "screen": if self.screen { "on" } else { "off" }, "door": if self.door { "open" } else { "closed" }, "bell": if t - self.rang < 5.0 { "ringing" } else { "silent" }, "on_the_table": self.table})
    }
    fn bright(&self) -> f32 { (self.light + if self.lamp { 40.0 } else { 0.0 }).min(100.0) }
}
fn text(v: &Value, k: &str) -> String { v[k].as_str().unwrap_or("").trim().to_lowercase() }

pub fn add(w: &mut World, v: &Value) -> Result<Value, String> {
    if w.coils.len() >= MOST { return Err(format!("there are {MOST} companion genomes on this map already. Take one away first")) }
    if w.her.realm != Realm::Map { return Err("a companion genome is placed on a map: in the sea, on land or in the air".into()) }
    let list = |k: &str| v[k].as_array().into_iter().flatten().filter_map(|x| x.as_str().map(String::from)).collect::<Vec<_>>();
    let name: String = v["name"].as_str().unwrap_or("").trim().chars().take(40).collect();
    if name.is_empty() { return Err("it needs a name".into()) }
    let free = |w: &World, c: usize| w.grid[c] < ROCK && !w.coils.iter().any(|x| cell(x.p) == c);
    let c = match v["p"].as_array() {
        Some(p) => {
            let p = [0, 1, 2].map(|k| p.get(k).and_then(Value::as_f64).unwrap_or(-1.0) as f32 + 0.5);
            if !inside(p) || !free(w, cell(p)) { return Err("that cell is not free".into()) }
            cell(p)
        }
        None => { let p = w.her.p; crate::matter::cube(p).filter(|&c| free(w, c) && c != cell(p)).min_by(|a, b| line(center(*a), p).total_cmp(&line(center(*b), p))).ok_or("there is no free cell beside her")? }
    };
    let n = |k: &str, d: f64| v["attributes"][k].as_f64().unwrap_or(d) as f32;
    let id = w.coils.iter().map(|x| x.id).chain(w.her.worn.as_ref().map(|x| x.coil.id)).max().unwrap_or(0) + 1;
    w.coils.push(Coil { id, name, kind: text(v, "type"), p: center(c), hz: v["carrier"].as_u64().unwrap_or(8).clamp(1, 64) as u8, does: list("does"), learns: list("learns"), shows: list("shows"),
        attributes: [n("projection", 12.0), n("speed", 2.0), n("channels", 4.0), n("skill", 1.0)] });
    Ok(json!(id))
}
pub fn take_away(w: &mut World, id: u32) {
    if w.her.worn.as_ref().is_some_and(|x| x.coil.id == id) {
        w.her.stop("The companion genome was taken away, so she is back where she shed her own, and wears it again.");
        if let Some(x) = w.her.worn.take() { w.her.p = x.own }
    }
    w.coils.retain(|x| x.id != id);
}
fn card(c: &Coil) -> Value { json!({"id": c.id, "name": c.name, "type": c.kind, "does": c.does, "learns": c.learns, "shows": c.shows}) }
/// The ones on this map, for the page and for her.
pub fn show(w: &World, r: &Rules) -> Value {
    let worn = w.her.worn.as_ref().map(|x| x.coil.id);
    w.coils.iter().map(|c| {
        let mut v = card(c);
        let at = At { space: false, p: c.p };
        v["p"] = json!(c.p);
        v["at"] = json!(place(at));
        v["say_where"] = json!(crate::speech::from_start(w, at));
        v["within_reach"] = json!(w.her.realm == Realm::Map && line(c.p, w.her.p) <= REACH + 0.25);
        v["she_hears_it"] = json!(w.her.at().is_some_and(|a| w.sent(r, at, a, 8.0, c.hz) >= 1.0));
        v["worn"] = json!(worn == Some(c.id));
        v
    }).collect()
}
pub fn worn(w: &World) -> Value {
    let Some(x) = &w.her.worn else { return Value::Null };
    let mut v = card(&x.coil);
    v["room"] = x.room.show(w.time());
    v["places"] = json!(PLACES);
    v["her_own_genome_is_at"] = json!(place(At { space: false, p: x.own }));
    v["own"] = json!(x.own);
    v["note"] = json!("Simulated. The room is made up, and nothing real moves or answers.");
    v
}

pub fn put_on(w: &mut World, s: &Value, t: f64) -> Result<Option<Doing>, String> {
    if w.her.realm != Realm::Map { return Err("she can do that only on the map".into()) }
    if w.her.struck_at.is_some_and(|x| t - x < 5.0) { return Err("she is being struck".into()) }
    let c = w.coils.iter().find(|c| s["genome"].as_u64().map_or_else(|| s["genome"].as_str().map_or(true, |n| n.eq_ignore_ascii_case(&c.name)), |id| id == c.id as u64) && (line(c.p, w.her.p) <= REACH + 0.25 || !s["genome"].is_null())).ok_or("there is no such companion genome on this map")?;
    if line(c.p, w.her.p) > REACH + 0.25 { return Err(format!("it is not within 1.5 cells of her. It is {}, at {}", crate::speech::from_her(w, At { space: false, p: c.p }), place(At { space: false, p: c.p }))) }
    if w.her.fuel.energy <= COST { return Err(format!("it costs {COST:.0} of her own energy and she has {:.1}", w.her.fuel.energy)) }
    let id = c.id;
    // From a creature's body she goes back to herself first, and it lives on.
    if let Some(b) = w.her.body.take() { if let Some(c) = w.get(b) { c.hers = false } }
    Ok(Some(Doing::PutOn { id, at: t + ON }))
}
pub fn putting_on(w: &mut World, id: u32, at: f64, t: f64) -> Result<Option<String>, String> {
    if w.her.struck_at.is_some_and(|x| t - x < 1.0) { return Err("She was struck, so she kept her own genome.".into()) }
    let Some(c) = w.coils.iter().find(|c| c.id == id && line(c.p, w.her.p) <= REACH + 0.25).cloned() else { return Err("The companion genome is no longer beside her.".into()) };
    if t < at { return Ok(None) }
    w.her.fuel.energy = (w.her.fuel.energy - COST).max(1.0);
    let room = Room { at: 5, lamp: false, screen: false, door: false, rang: -1e9, table: vec![], water: 20.0 + w.rng.f() * 60.0, warmth: 17.0 + w.rng.f() * 7.0, light: 10.0 + w.rng.f() * 40.0 };
    let text = format!("She shed her own genome and put on {}. She can walk about in it. Her own lies safe where she shed it, and its genes rest until she returns to it.", c.name);
    w.her.worn = Some(Worn { coil: c, room, own: w.her.p, no: vec![] });
    w.say("daughter", text.clone(), 0);
    Ok(Some(text))
}
pub fn take_off(t: f64) -> Doing { Doing::TakeOff { at: t + OFF } }
pub fn taken_off(w: &mut World) -> String {
    let Some(x) = w.her.worn.take() else { return "She wears her own genome.".into() };
    let far = line(w.her.p, x.own) > 1.0;
    w.her.p = x.own;
    w.her.fuel.last = x.own;
    let text = format!("She took off {} and wears her own genome again{}. All her genes are back.", x.coil.name, if far { ", back where she had shed it" } else { "" });
    w.say("daughter", text.clone(), 0);
    text
}

/// One command to the companion. It takes effect when it is done.
pub fn control(w: &mut World, s: &Value, t: f64) -> Result<Doing, String> {
    let agrees = w.rng.f() >= 0.1;
    let x = w.her.worn.as_mut().ok_or("she must put on a companion genome first")?;
    let c = text(s, "command").replace('_', " ");
    let c = if c.is_empty() { return Err("it needs a \"command\"".into()) } else { c };
    let (k, thing) = (&x.coil, text(s, "thing"));
    let has = |l: &Vec<String>, n: &str| l.iter().any(|a| a.replace('_', " ") == n);
    let show = c == "show";
    if show { if !has(&k.shows, &text(s, "as")) { return Err(format!("{} can show only: {}", k.name, or_none(&k.shows))) } }
    else if !has(&k.does, &c) && !has(&k.learns, &c) { return Err(format!("{}'s strand has no {c}. It can: {}", k.name, or_none(&[k.does.clone(), k.learns.clone()].concat()))) }
    let one = |of: &[&str]| if of.contains(&thing.as_str()) { Ok(()) } else { Err(format!("{c} needs a \"thing\": {}", of.join(", "))) };
    let far = |a: usize, b: usize| if a == b { 0.0 } else { APART / k.attributes[1].max(0.5) as f64 };
    let table = 2;
    let long = match c.as_str() {
        "switch" => { one(&["lamp", "screen"])?; 1.0 }
        "press" => { one(&["bell", "door"])?; 1.0 }
        "fetch" => { one(&["ball", "cup", "book"])?; if x.room.table.contains(&thing) { return Err(format!("the {thing} is on the table already")) } 2.0 * far(3, table) }
        "move" => { let to = text(s, "place"); let to = PLACES.iter().position(|p| *p == to).ok_or(format!("move needs a \"place\": {}", PLACES.join(", ")))?; far(x.room.at, to).max(1.0) }
        "measure" => { one(&["moisture", "warmth", "light"])?; 1.0 }
        "show" if s["text"].as_str().unwrap_or("").is_empty() && text(s, "as") != "light" => return Err("it needs \"text\": what to show".into()),
        _ => 1.0,
    };
    let key = format!("{c} {thing}{}", text(s, "place"));
    if let Some(n) = x.no.iter().find(|n| n.0 == key && t < n.1) { return Err(format!("{} refused that a moment ago. It can be asked again in {:.0} seconds", k.name, n.1 - t)) }
    // A person or an animal may refuse.
    if !agrees && ["person", "animal"].contains(&k.kind.as_str()) {
        x.no.retain(|n| t < n.1);
        x.no.push((key, t + 60.0));
        return Err(format!("{} would rather not. (Simulated)", k.name));
    }
    Ok(Doing::Control { step: s.clone(), at: t + long })
}
fn or_none(l: &[String]) -> String { if l.is_empty() { "nothing".into() } else { l.join(", ").replace('_', " ") } }
/// What came of it.
pub fn controlled(w: &mut World, r: &Rules, s: &Value, t: f64) -> (String, Value) {
    let c = text(s, "command").replace('_', " ");
    let thing = text(s, "thing");
    let about = text(s, "about");
    let line = || {
        let n = |x: &str| !about.is_empty() && x.to_lowercase().contains(&about);
        r.kinds.base.iter().chain(&r.kinds.made).find(|k| n(&k.name)).map(|k| format!("{}: {}", k.name, k.what))
            .or_else(|| r.matter.all.iter().find(|m| n(&m.name)).map(|m| format!("{}: {}", m.name, m.what)))
            .or_else(|| r.species.iter().enumerate().find(|x| n(&x.1.name)).map(|(i, x)| format!("{}: it stores {:.0} energy", x.name, r.energy.diets[i].store)))
            .unwrap_or("nothing in the game's own notes about that".into())
    };
    let looked = if c == "look up" { line() } else { String::new() };
    let Some(x) = w.her.worn.as_mut() else { return ("She wears her own genome.".into(), Value::Null) };
    let (n, m) = (x.coil.name.clone(), &mut x.room);
    let on = |b: bool| if b { "on" } else { "off" };
    let said = match c.as_str() {
        "switch" => { let k = if thing == "lamp" { &mut m.lamp } else { &mut m.screen }; *k = s["on"].as_bool().unwrap_or(!*k); format!("{n} switched the {thing} {}.", on(*k)) }
        "press" if thing == "door" => { m.door = !m.door; format!("{n} pressed the door button. The door is {}.", if m.door { "open" } else { "closed" }) }
        "press" => { m.rang = t; format!("{n} rang the bell.") }
        "fetch" => { m.table.push(["ball", "cup", "book"].into_iter().find(|k| *k == thing).unwrap().into()); m.at = 2; format!("{n} brought the {thing} to the table.") }
        "move" => { m.at = PLACES.iter().position(|p| *p == text(s, "place")).unwrap_or(m.at); format!("{n} is at the {} now.", PLACES[m.at]) }
        "measure" => match thing.as_str() { "moisture" => format!("The soil in the plant pot is {:.0} in 100 wet.", m.water), "warmth" => format!("The room is {:.1} degrees C.", m.warmth), _ => format!("The light in the room is {:.0} in 100.", m.bright()) },
        "look" => format!("{n} sees a room with a table, a shelf, a plant pot, a window and a door. The lamp is {}, the screen is {} and the door is {}.{}", on(m.lamp), on(m.screen), if m.door { "open" } else { "closed" }, if m.table.is_empty() { String::new() } else { format!(" On the table: {}.", m.table.join(", ")) }),
        "listen" => format!("{n} hears {}.", if t - m.rang < 10.0 { "the bell" } else if m.water > 50.0 { "rain on the window" } else { "a quiet room" }),
        "look up" => format!("{n} looked it up. {looked}."),
        _ => { let (how, what) = (text(s, "as"), s["text"].as_str().unwrap_or("").chars().take(120).collect::<String>()); if how == "light" { format!("{n} lit up the room.") } else { format!("{n} showed this as {}: {what}", if how == "picture" { "a picture" } else if how == "voice" { "speech" } else { "words" }) } }
    };
    (format!("{said} (Simulated)"), m.show(t))
}
