//! Actions and things of her own making: only what the page has checked, at a cost, and nothing for nothing.
use astralgal::Sim;
use serde_json::{json, Value};

fn data(name: &str) -> Value { serde_json::from_str(&std::fs::read_to_string(format!("../data/{name}.json")).unwrap()).unwrap() }
fn sim() -> Sim {
    let mut s = Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap();
    s.call(&json!({"op": "new_world", "seed": 3})).unwrap();
    s
}
fn here(s: &Sim) -> usize { s.worlds.iter().position(|w| w.her.here).unwrap() }
fn plan(s: &mut Sim, steps: Value, secs: u32) -> Vec<Value> {
    let w = here(s);
    s.call(&json!({"op": "plan", "world": w, "steps": steps})).unwrap();
    s.step(w, secs * 64);
    s.worlds[here(s)].her.results.clone()
}
fn state(s: &mut Sim) -> Value { let w = here(s); s.call(&json!({"op": "state", "world": w})).unwrap() }
fn book(n: u64, place: &str, roll: f64, series: Option<&str>) -> Value {
    json!({"n": n, "name": format!("Book {n}"), "what": "A book.", "where": place, "roll": roll, "attributes": {"series": series}})
}
fn all_genes(s: &mut Sim) {
    let w = here(s);
    let n: Vec<Value> = data("progress")["genes"].as_array().unwrap().iter().map(|g| g["name"].clone()).collect();
    s.call(&json!({"op": "genes", "world": w, "effects": [], "names": n, "all": n})).unwrap();
}
fn op(s: &mut Sim, mut q: Value) -> Result<Value, String> { q["world"] = json!(here(s)); s.call(&q) }
fn trick(effects: Value) -> Value { json!({"op": "learn", "recipe": {"name": "Hum the dark away", "tried": "She hums.", "cost": 20, "outcomes": [{"chance": 100, "says": "The dark hums back.", "effects": effects}]}}) }
fn lamp() -> Value {
    json!({"op": "design", "item": {"code": "C-001", "name": "Rain lamp", "kind": "custom", "level": 2, "what": "It shines when wet.", "made_of": ["Seed", "Wood", "Wood"], "image": "<svg/>", "durability": 2,
        "actions": [{"name": "Shine", "does": "Lights.", "effects": [{"do": "light", "radius": 12, "seconds": 60}]}], "in_hand": {"stat": "walk_cost", "percent": 10}, "attributes": {"smells_of": "wet stone"}}})
}
fn supplies(s: &mut Sim) {
    let w = here(s);
    s.worlds[w].her.fuel.energy = 100.0;
    s.worlds[w].her.bag = vec![s.rules.kinds.new_thing("Seed").unwrap()];
    let m = s.rules.matter.all.iter().position(|m| m.name == "Wood").unwrap() as u8;
    s.worlds[w].her.stuff = vec![(m, 2)];
}

#[test]
fn an_action_of_her_own() {
    let mut s = sim();
    assert!(op(&mut s, trick(json!([{"do": "light", "radius": 8, "seconds": 60}]))).is_err(), "it needs the genes");
    all_genes(&mut s);
    supplies(&mut s);
    // A step can never bring its own effects.
    let bad = plan(&mut s, json!([{"do": "do a new thing", "name": "Win", "effects": [{"do": "energy", "to": "full"}], "outcomes": []}]), 8);
    assert_eq!(bad[0]["ok"], false);
    op(&mut s, trick(json!([{"do": "light", "radius": 8, "seconds": 60}]))).unwrap();
    let w = here(&s);
    let was = s.worlds[w].her.fuel.energy;
    let got = plan(&mut s, json!([{"do": "do a new thing", "name": "hum the dark away"}, {"do": "do a new thing", "name": "Hum the dark away"}]), 14);
    assert_eq!(got[0]["ok"], true, "{got:?}");
    assert!(s.worlds[w].her.has("light", s.worlds[w].time()));
    assert!((19.0..23.0).contains(&(was - s.worlds[w].her.fuel.energy)));
    assert!(got[1]["text"].as_str().unwrap().contains("wait"), "{got:?}");
}
#[test]
fn nothing_for_nothing() {
    let mut s = sim();
    all_genes(&mut s);
    supplies(&mut s);
    // Outside a body there is nothing to hold fast.
    op(&mut s, trick(json!([{"do": "hold_fast", "seconds": 20}]))).unwrap();
    let w = here(&s);
    let was = s.worlds[w].her.fuel.energy;
    let got = plan(&mut s, json!([{"do": "do a new thing", "name": "Hum the dark away"}]), 8);
    assert_eq!(got[0]["ok"], false);
    assert!(was - s.worlds[w].her.fuel.energy < 2.0);
}
#[test]
fn sixteen_kept_and_a_little_food() {
    let mut s = sim();
    all_genes(&mut s);
    supplies(&mut s);
    for k in 0..17 {
        let mut q = trick(json!([{"do": "grow_food", "food": "Nectar", "cells": 3}]));
        q["recipe"]["name"] = json!(format!("n{k}"));
        assert_eq!(op(&mut s, q).is_ok(), k < 16);
    }
    let w = here(&s);
    let was = s.worlds[w].larder.extra.len();
    assert_eq!(plan(&mut s, json!([{"do": "do a new thing", "name": "n3"}]), 8)[0]["ok"], true);
    assert_eq!(s.worlds[w].larder.extra.len() - was, 3);
}
#[test]
fn a_thing_of_her_own() {
    let mut s = sim();
    assert!(op(&mut s, lamp()).is_err());
    all_genes(&mut s);
    op(&mut s, lamp()).unwrap();
    assert_eq!(plan(&mut s, json!([{"do": "make a new thing", "name": "Rain lamp"}]), 2)[0]["ok"], false, "she has no parts");
    supplies(&mut s);
    let got = plan(&mut s, json!([{"do": "make a new thing", "name": "Rain lamp"}]), 13);
    assert_eq!(got[0]["ok"], true, "{got:?}");
    let w = here(&s);
    assert_eq!(s.worlds[w].her.bag.len(), 1);
    assert!(s.worlds[w].her.stuff.is_empty());
    let id = s.worlds[w].her.bag[0].id;
    // Held, copied, joined, kept, put down, used up.
    assert_eq!(plan(&mut s, json!([{"do": "hold", "item": id}]), 2)[0]["ok"], true);
    s.step(w, 64);
    assert!((s.worlds[w].her.costs(0.0)[2] - 0.9).abs() < 1e-4);
    let seed = s.rules.kinds.new_thing("Seed").unwrap();
    s.worlds[w].her.bag.push(seed);
    assert_eq!(plan(&mut s, json!([{"do": "build", "parts": ["Rain lamp", "Seed"]}]), 2)[0]["ok"], false);
    let text = op(&mut s, json!({"op": "keep_her"})).unwrap();
    s.call(&json!({"op": "wake", "her": text})).unwrap();
    let w = here(&s);
    assert_eq!(s.worlds[w].her.bag[0].name, "Rain lamp");
    assert_eq!(plan(&mut s, json!([{"do": "put", "item": id}]), 3)[0]["ok"], true);
    let v = op(&mut s, json!({"op": "state", "events_after": 0})).unwrap();
    assert_eq!(v["customs"][0]["name"], "Rain lamp");
    assert_eq!(plan(&mut s, json!([{"do": "take", "item": id}]), 3)[0]["ok"], true);
    for _ in 0..2 { assert_eq!(plan(&mut s, json!([{"do": "use", "item": id, "action": "Shine"}]), 2)[0]["ok"], true) }
    let w = here(&s);
    assert!(!s.worlds[w].her.bag.iter().any(|x| x.id == id), "two uses, then it is gone");
    all_genes(&mut s); // the page gives them back after a reload
    op(&mut s, lamp()).unwrap();
    supplies(&mut s);
    assert!(plan(&mut s, json!([{"do": "make a new thing", "name": "Rain lamp"}]), 2)[0]["text"].as_str().unwrap().contains("already"));
}
