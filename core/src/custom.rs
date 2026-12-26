//! What Claude makes up for her: new actions, and new things made from what she carries. The page writes and checks
//! the recipes with custom.js and hands them over; a step can only name one she has, never bring effects of its own.
use crate::daughter::*;
use crate::high::{Held, STATS};
use crate::things::*;
use crate::world::*;
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};

pub const ACT_GENES: [&str; 3] = ["Wish Tongue", "Making Hand", "Answering World"];
pub const MAKE_GENES: [&str; 5] = ["First Spark", "Shaping Hand", "Matter Sense", "Living Verb", "True Name"];
const SECONDS: f64 = 5.0;
const WAIT: f64 = 30.0;
const KEPT: usize = 16;
const MAKING: f64 = 10.0;
const MAKE_COST: f32 = 30.0;
const PER_WORLD: usize = 64;
const DESIGNS: usize = 4;

/// What only a custom thing has. Its name, words, attributes and uses are kept as for any other.
#[derive(Clone, PartialEq, Serialize, Deserialize)]
pub struct Custom {
    pub code: String,
    pub level: u8,
    pub image: String,
    pub made_of: Vec<String>,
    pub act: String,
    pub does: String,
    pub effects: Vec<Value>,
    pub hand: Held,
}
fn all(w: &World, genes: &[&str]) -> Result<(), String> {
    let no: Vec<&str> = genes.iter().copied().filter(|g| !w.her.genes.iter().any(|h| h == *g)).collect();
    if no.is_empty() { Ok(()) } else { Err(format!("it takes {} genes together, and she still needs {}", genes.len(), no.join(", "))) }
}
fn named<'a>(list: &'a [Value], s: &Value) -> Option<&'a Value> {
    let n = s["name"].as_str().unwrap_or("").trim();
    list.iter().find(|x| x["name"].as_str().is_some_and(|x| x.eq_ignore_ascii_case(n)))
}

/// Keep a recipe that the page has checked: {name, tried, outcomes, cost, does}. With `for` it takes that one's place.
pub fn learn(w: &mut World, q: &Value) -> Result<Value, String> {
    all(w, &ACT_GENES)?;
    let x = &q["recipe"];
    if x["name"].as_str().is_none_or(str::is_empty) || x["outcomes"].as_array().is_none_or(Vec::is_empty) || !x["cost"].is_number() { return Err("that is not a recipe".into()) }
    let gone = q["for"].as_str().unwrap_or("").to_string();
    let same = x["name"].as_str().unwrap().to_string();
    w.her.tricks.retain(|t| t["name"] != gone.as_str() && t["name"] != same.as_str());
    if w.her.tricks.len() >= KEPT { return Err(format!("she knows {KEPT} already, and must forget one first")) }
    w.her.tricks.push(x.clone());
    Ok(Value::Null)
}
pub fn forget(w: &mut World, q: &Value) -> Result<Value, String> {
    let n = q["name"].as_str().unwrap_or("").to_string();
    w.her.tricks.retain(|t| t["name"] != n.as_str());
    w.her.designs.retain(|t| t["name"] != n.as_str());
    Ok(Value::Null)
}
/// Keep the plan of a thing, as `Custom.makeItem` gives it, until she makes it.
pub fn design(w: &mut World, q: &Value) -> Result<Value, String> {
    all(w, &MAKE_GENES)?;
    let x = &q["item"];
    held(x).ok_or("that is not a thing she can make")?;
    let n = x["name"].clone();
    w.her.designs.retain(|d| d["name"] != n);
    if w.her.designs.len() >= DESIGNS { w.her.designs.remove(0); }
    w.her.designs.push(x.clone());
    Ok(Value::Null)
}
fn held(x: &Value) -> Option<Held> {
    let (stat, percent) = (x["in_hand"]["stat"].as_str()?, x["in_hand"]["percent"].as_f64().filter(|p| (0.0..=20.0).contains(p))?);
    let (p, k) = (percent as f32 / 100.0, STATS.iter().position(|s| *s == stat)?);
    let (factor, add, does) = match stat {
        "vision" => (1.0 + p, 0.0, format!("She sees {percent}% farther in full detail.")),
        "projection" => (1.0 + p, 0.0, format!("She projects {percent}% farther.")),
        "speed" => (1.0 + p, 0.0, format!("She moves {percent}% faster.")),
        "follow_chance" => (1.0 + p, 0.0, format!("Creatures are {percent}% more likely to follow her.")),
        "sense_reach" => (1.0 + p, 0.0, format!("Her senses reach {percent}% farther.")),
        "dark_vision" => (1.0 + p, 0.0, format!("She sees {percent}% farther where there is little light.")),
        "walk_cost" => (1.0 - p, 0.0, format!("Walking costs her {percent}% less energy.")),
        "rest_cost" => (1.0 - p, 0.0, format!("Resting costs her {percent}% less energy.")),
        "gather_seconds" => (1.0 - p, 0.0, format!("She gathers {percent}% faster.")),
        "strike_chance" => (1.0 - p, 0.0, format!("Creatures are {percent}% less likely to strike her.")),
        "noticed_from" => (1.0 - p, 0.0, format!("Creatures notice her from {percent}% less far away.")),
        "blows_spared" => (1.0, p, format!("{percent} in 100 blows against her do nothing.")),
        _ => return None,
    };
    Some(Held { stat: k, factor, add, does })
}

fn energy(w: &mut World, r: &Rules, cost: f32) -> Result<(), String> {
    let has = fuel(w, r).0.energy;
    if has < cost { Err(format!("it costs {cost:.0} energy, and she has {has:.0}")) } else { Ok(()) }
}
/// "Do a new thing": one of those she knows, by name.
pub fn act(w: &mut World, r: &Rules, s: &Value, t: f64) -> Result<Doing, String> {
    all(w, &ACT_GENES)?;
    let x = named(&w.her.tricks, s).cloned().ok_or(format!("she knows no such thing. She knows: {}", w.her.tricks.iter().filter_map(|x| x["name"].as_str()).collect::<Vec<_>>().join(", ")))?;
    if t < w.her.tricked + WAIT { return Err(format!("she must wait {:.0} more seconds between two of these", (w.her.tricked + WAIT - t).ceil())) }
    energy(w, r, x["cost"].as_f64().unwrap_or(60.0) as f32)?;
    Ok(Doing::Trick { step: s.clone(), at: t + SECONDS })
}
/// It is done: one outcome comes. It costs nothing if nothing at all came of it.
pub fn acted(w: &mut World, r: &Rules, s: &Value, t: f64) -> Result<(String, Option<Doing>), String> {
    let x = named(&w.her.tricks, s).cloned().ok_or("she has forgotten how")?;
    let cost = x["cost"].as_f64().unwrap_or(60.0) as f32;
    energy(w, r, cost)?;
    let list = x["outcomes"].as_array().cloned().unwrap_or_default();
    let mut roll = w.rng.below(100) as f64;
    let o = list.iter().find(|o| { roll -= o["chance"].as_f64().unwrap_or(0.0); roll < 0.0 }).or(list.last()).ok_or("nothing can come of it")?;
    // Paid first, so that an outcome which gives energy gives it to somebody who has room for it.
    fuel(w, r).0.energy -= cost;
    let e: Vec<&Value> = o["effects"].as_array().into_iter().flatten().collect();
    let (said, no, _, doing) = run(w, r, &e, s, t, 0);
    if said.is_empty() {
        fuel(w, r).0.energy += cost;
        return Err(format!("nothing came of it, and it cost her no energy: {}", no.join("; ")));
    }
    w.her.tricked = t;
    let mut text = format!("{}. {} {}", x["name"].as_str().unwrap_or(""), o["says"].as_str().unwrap_or(""), said.join(" "));
    if !no.is_empty() { text += &format!(" One part did nothing: {}.", no.join("; ")) }
    Ok((text, doing))
}

/// Where each part is: a thing in her bag, or a material.
enum From { Bag(usize), Stuff(u8) }
fn parts(w: &World, r: &Rules, x: &Value) -> Result<Vec<From>, String> {
    let (mut out, mut used, mut taken) = (vec![], vec![], vec![0u16; r.matter.all.len()]);
    for n in x["made_of"].as_array().into_iter().flatten().filter_map(|n| n.as_str()) {
        let k = (0..w.her.bag.len()).find(|k| !used.contains(k) && { let b = &w.her.bag[*k]; b.title(&r.kinds).eq_ignore_ascii_case(n) && may(b, r) });
        if let Some(k) = k { used.push(k); out.push(From::Bag(k)); continue }
        let m = r.matter.all.iter().position(|m| m.name.eq_ignore_ascii_case(n)).filter(|&m| crate::matter::has(w, m as u8) > taken[m]).ok_or(format!("she no longer carries {n}"))?;
        taken[m] += 1;
        out.push(From::Stuff(m as u8));
    }
    if (2..=4).contains(&out.len()) { Ok(out) } else { Err("it is made from 2 to 4 things".into()) }
}
/// Whether a thing can become a part: no book, no legend, nothing custom.
pub fn may(b: &Thing, r: &Rules) -> bool { b.book == 0 && b.custom.is_none() && b.kind(&r.kinds).is_none_or(|k| k.lasts) }
/// "Make a new thing": one she has a plan of, by name.
pub fn make(w: &mut World, r: &Rules, s: &Value, t: f64) -> Result<Doing, String> {
    all(w, &MAKE_GENES)?;
    let x = named(&w.her.designs, s).cloned().ok_or("she has no plan of such a thing")?;
    can(w, r, &x)?;
    Ok(Doing::Forge { name: x["name"].as_str().unwrap_or("").into(), at: t + MAKING })
}
fn can(w: &mut World, r: &Rules, x: &Value) -> Result<Vec<From>, String> {
    let p = parts(w, r, x)?;
    energy(w, r, MAKE_COST)?;
    if w.her.customs.iter().any(|c| x["name"].as_str().is_some_and(|n| n.eq_ignore_ascii_case(&c.1))) { return Err("there is already a thing with that name".into()) }
    if w.her.customs.iter().filter(|c| c.0 == w.number).count() >= PER_WORLD { return Err(format!("this world holds {PER_WORLD} of her own things already")) }
    let free = p.iter().any(|x| match x { From::Bag(_) => true, From::Stuff(m) => crate::matter::has(w, *m) == 1 });
    if !free && crate::matter::carried(w, r) >= w.her.places() { return Err("she has no free place for it".into()) }
    Ok(p)
}
pub fn made(w: &mut World, r: &Rules, name: &str) -> Result<(String, Value), String> {
    let x = named(&w.her.designs, &json!({"name": name})).cloned().ok_or("she has no plan of such a thing")?;
    let p = can(w, r, &x)?;
    let text = |v: &Value| v.as_str().unwrap_or("").to_string();
    let a = &x["actions"][0];
    let c = Custom {
        code: text(&x["code"]), level: x["level"].as_u64().unwrap_or(2) as u8, image: text(&x["image"]), hand: held(&x).ok_or("that is not a thing she can make")?,
        made_of: x["made_of"].as_array().into_iter().flatten().map(text).collect(), act: text(&a["name"]), does: text(&a["does"]), effects: a["effects"].as_array().cloned().unwrap_or_default(),
    };
    fuel(w, r).0.energy -= MAKE_COST;
    let mut bag: Vec<usize> = p.iter().filter_map(|x| if let From::Bag(k) = x { Some(*k) } else { None }).collect();
    for x in &p { if let From::Stuff(m) = x { crate::matter::add(w, *m, -1) } }
    bag.sort();
    for k in bag.into_iter().rev() { w.her.bag.remove(k); }
    let b = Thing { parts: vec![], name: text(&x["name"]), what: text(&x["what"]), attributes: x["attributes"].clone(), left: x["durability"].as_u64().unwrap_or(4) as u16, custom: Some(Box::new(c)), ..r.kinds.fresh(0) };
    let card = b.card(r);
    w.her.customs.push((w.number, b.name.clone()));
    w.her.designs.retain(|d| d["name"] != name);
    let said = format!("She made a new thing: {}. {}", b.name, b.what);
    w.her.bag.push(b);
    w.say("daughter", said.clone(), 0);
    Ok((said, card))
}
/// For the page and for her model.
pub fn show(w: &World, r: &Rules, t: f64) -> Value {
    json!({"actions": w.her.tricks, "designs": w.her.designs, "names_taken": w.her.customs.iter().map(|c| &c.1).collect::<Vec<_>>(), "wait": (w.her.tricked + WAIT - t).max(0.0).ceil(),
        "can_act": all(w, &ACT_GENES).is_ok(), "can_make": all(w, &MAKE_GENES).is_ok(),
        "parts": w.her.bag.iter().filter(|b| may(b, r)).map(|b| json!({"name": b.title(&r.kinds), "level": b.level(&r.kinds), "id": b.id})).chain(w.her.stuff.iter().map(|x| json!({"name": r.matter.all[x.0 as usize].name, "level": 1, "portions": x.1}))).collect::<Vec<_>>()})
}
