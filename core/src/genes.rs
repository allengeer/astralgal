//! What the genes she has gained do to her, and what happens to her that counts toward the next ones.
//! The page keeps the list of genes and the counts; here are only the effects and the events.

use crate::daughter::*;
use crate::world::*;
use serde_json::{json, Value};
use std::collections::BTreeMap;

const ATTRIBUTES: [&str; 6] = ["projection", "speed", "channels", "skill", "retina", "vision"];

#[derive(Clone)]
pub struct Bred {
    pub add: [f32; 6],       // to each attribute
    pub hands: f32,          // from how far she takes everything at once, or 0
    pub light: f32,          // energy a second in light, as herself
    pub pack: (f32, f32),    // how much likelier the next follows, for each follower, and at most
    pub rest: f32,           // parts of the usual
    pub send: f32,
    pub gather: f64,
    pub look: bool,          // Look for is free and takes no time
    pub thrust: f32,
    pub wakes: Option<f32>,  // where she was, with this part of her store
    pub portals: bool,       // heard from anywhere on the map
    pub spared: bool,        // the first blow against each body
    pub door: f32,           // how much farther she hears doors
    pub swims: bool,
}
impl Default for Bred {
    fn default() -> Self { Bred { add: [0.0; 6], hands: 0.0, light: 0.0, pack: (0.0, 0.0), rest: 1.0, send: 1.0, gather: 1.0, look: false, thrust: 1.0, wakes: None, portals: false, spared: false, door: 1.0, swims: false } }
}
impl Bred {
    /// From the effects in progress.json. What only the page can do (memory, sight, music) is left to it.
    pub fn read(list: &Value) -> Bred {
        let mut b = Bred::default();
        for e in list.as_array().into_iter().flatten() {
            let n = |k: &str, d: f64| e[k].as_f64().unwrap_or(d);
            if let Some(k) = ATTRIBUTES.iter().position(|a| e["attribute"] == *a) { b.add[k] += n("add", 0.0) as f32 }
            match e["rule"].as_str().unwrap_or("") {
                "take_all_within" => b.hands = b.hands.max(n("radius", 0.0) as f32),
                "light_income" => b.light += n("add_per_second", 0.0) as f32,
                "follow_bonus_per_follower" => b.pack = (n("add", 0.0) as f32, n("up_to", 0.0) as f32),
                "rest_cost_factor" => b.rest *= n("factor", 1.0) as f32,
                "send_cost_factor" => b.send *= n("factor", 1.0) as f32,
                "gather_time_factor" => b.gather *= n("factor", 1.0),
                "look_for_free_and_moving" => b.look = true,
                "space_thrust_factor" => b.thrust *= n("factor", 1.0) as f32,
                "empty_wakes_here" => b.wakes = Some(n("store_fraction", 0.5) as f32),
                "portals_always_seen" => b.portals = true,
                "first_blow_spared" => b.spared = true,
                "swims" => b.swims = true,
                "door_reach_factor" => b.door *= n("factor", 1.0) as f32,
                _ => {}
            }
        }
        b
    }
}

/// What she was like a moment ago, to notice what changes.
#[derive(Clone, Default)]
#[derive(serde::Serialize, serde::Deserialize)]
pub struct Track {
    zone: String,
    map: String,
    left: String, // the zone she was in before this one
    space: Option<u8>, // the Liminal space
    p: P,
    far: f32,
    body: Option<u32>,
    iron: u8,
    hurt: bool, // the body lost iron while she was in it
    spared: Option<u32>,
    met: BTreeMap<String, f64>,
    from: BTreeMap<u32, String>, // the map each thing she carries came from
}
fn key(w: &World) -> String { format!("{}-{}-{}", w.number, w.star, w.body) }
fn body(w: &World, r: &Rules) -> String { w.her.body.and_then(|b| w.at(b)).map_or("herself".into(), |i| r.species[w.all[i].sp as usize].name.clone()) }

pub fn event(w: &mut World, r: &Rules, name: &str, mut more: Value) {
    more["event"] = json!(name);
    if more["body"].is_null() { more["body"] = json!(body(w, r)) }
    if w.her.happened.len() < 400 { w.her.happened.push(more) }
}
pub fn followers(w: &World) -> impl Iterator<Item = &Creature> {
    let t = w.time();
    w.all.iter().filter(move |c| c.iron > 0 && (c.friend || matches!(c.order, Some((Order::Come, until)) if until > t)))
}
/// How much likelier a creature is to follow because others already do.
pub fn pack(w: &World) -> f32 {
    let (add, most) = w.her.bred.pack;
    if add > 0.0 { 1.0 + (add * followers(w).count() as f32).min(most) } else { 1.0 }
}
/// The first blow against each body she takes.
pub fn spares(w: &mut World, id: u32) -> bool {
    if !w.her.bred.spared || w.her.track.spared == Some(id) { return false }
    w.her.track.spared = Some(id);
    true
}

/// After each tick; `n` is how many results there were before it.
pub fn tick(w: &mut World, r: &Rules, n: usize) {
    let (map, t) = (key(w), w.time());
    // Every step that has ended.
    for x in w.her.results.get(n..).unwrap_or(&[]).to_vec() {
        if x["ok"] != true || x["goal"] == true { continue }
        let deed = if x["said"].is_string() { json!({"do": "say"}) } else { w.her.deed.clone() };
        let gone: Vec<String> = w.her.track.from.iter().filter(|(id, _)| !w.her.bag.iter().any(|b| b.id == **id)).map(|x| x.1.clone()).collect();
        if deed["do"] == "sense" {
            if let Some(i) = w.her.body.and_then(|b| w.at(b)) {
                let g = &w.all[i].g;
                let list: Vec<String> = (0..g.ns as usize).map(|s| r.sense_name(g.sense[s]).to_string()).collect();
                let me = body(w, r);
                for s in list { event(w, r, "uses_sense", json!({"sense": s, "species": me})) }
            }
        }
        let before = w.her.track.left.clone();
        event(w, r, "step", json!({"step": deed, "result": {"ok": true, "data": x["data"]}, "parts_from": gone, "zone_before": before}));
    }
    // A blow, and leaving the body it fell on.
    let now = w.her.body.and_then(|b| w.at(b)).map(|i| (w.all[i].id, w.all[i].iron, r.species[w.all[i].sp as usize].name.clone()));
    let k = &mut w.her.track;
    if now.as_ref().map(|x| x.0) != k.body {
        let (was, hurt) = (k.body, std::mem::take(&mut k.hurt));
        (k.body, k.iron) = (now.as_ref().map(|x| x.0), now.as_ref().map_or(0, |x| x.1));
        if let Some(i) = was.filter(|_| hurt).and_then(|id| w.at(id)) {
            if w.all[i].iron > 0 { let s = r.species[w.all[i].sp as usize].name.clone(); event(w, r, "leaves_hurt_body_alive", json!({"species": s, "body": s})) }
        }
    } else if let Some((_, iron, _)) = now {
        k.hurt |= iron < k.iron;
        k.iron = iron;
    }
    if w.ticks % 8 != 0 { return }
    // Where she is.
    let (zone, p) = (w.her.at().map_or("Liminal", |a| ZONES[w.zone(a) as usize]).to_string(), w.her.p);
    if w.her.track.map != map {
        let first = w.her.track.map.is_empty();
        w.her.track.map = map.clone();
        w.her.track.p = p;
        if !first { event(w, r, "reaches_body", json!({"body_id": map, "star": format!("{}-{}", w.number, w.star)})) }
    }
    if w.her.track.zone != zone {
        w.her.track.left = std::mem::replace(&mut w.her.track.zone, zone.clone());
        event(w, r, "reaches_zone", json!({"zone": zone, "map": map, "time": t}));
    }
    let far = line(p, w.her.track.p);
    if far < 4.0 && w.her.realm == Realm::Map { w.her.track.far += far }
    w.her.track.p = p;
    let inside = if let Realm::Liminal(k) = w.her.realm { Some(k) } else { None };
    if w.her.track.space != inside {
        w.her.track.space = inside;
        if let Some(k) = inside { event(w, r, "enters_liminal", json!({"space": r.liminal[k as usize].name})) }
    }
    let ids: Vec<u32> = w.her.bag.iter().map(|x| x.id).collect();
    w.her.track.from.retain(|id, _| ids.contains(id));
    for id in ids { w.her.track.from.entry(id).or_insert_with(|| map.clone()); }
    if w.ticks % TICKS as u64 != 0 { return }
    // Once a second.
    if w.her.body.is_some() { event(w, r, "seconds_in_body", json!({"n": 1})) }
    event(w, r, "seconds_in_zone", json!({"zone": zone, "n": 1}));
    if w.her.track.far >= 1.0 { let n = std::mem::take(&mut w.her.track.far); event(w, r, "cells_travelled", json!({"n": n})) }
    if w.her.realm == Realm::Space { event(w, r, "reaches_height", json!({"n": w.her.p[2].floor()})) }
    let n = followers(w).count();
    if n > 0 { event(w, r, "followers_at_once", json!({"n": n})) }
    let new: Vec<(u32, String, At)> = w.her.known.iter().filter(|x| t - x.1.1 < 1.0).filter_map(|x| w.at(*x.0).map(|i| (*x.0, r.species[w.all[i].sp as usize].name.clone(), x.1.0))).collect();
    for (id, s, at) in &new {
        // To meet one again, she has to have been without it for a minute.
        let id = format!("{map}-{}-{id}", w.section);
        if w.her.track.met.insert(id.clone(), t).map_or(true, |x| t - x > 60.0 || x > t) {
            let place = crate::speech::from_start(w, *at);
            event(w, r, "meets_same_creature", json!({"id": id, "species": s, "where": place, "cell": at.p.map(|x| x.floor()), "number": new.iter().filter(|x| x.1 == *s).count()}))
        }
        event(w, r, "senses_species", json!({"species": s}));
    }
    if w.her.track.met.len() > 400 { let old = w.her.track.met.iter().min_by(|a, b| a.1.total_cmp(b.1)).unwrap().0.clone(); w.her.track.met.remove(&old); }
}
