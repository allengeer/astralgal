//! The band: who may play, who comes in, what it does to them, and when it ends.
use astralgal::{world::*, Sim};
use serde_json::{json, Value};

fn data(name: &str) -> Value { serde_json::from_str(&std::fs::read_to_string(format!("../data/{name}.json")).unwrap()).unwrap() }
fn sim() -> Sim {
    let mut s = Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap();
    s.call(&json!({"op": "new_world", "seed": 3})).unwrap();
    s
}
fn here(s: &Sim) -> usize { s.worlds.iter().position(|w| w.her.here).unwrap() }
fn op(s: &mut Sim, mut q: Value) -> Result<Value, String> { q["world"] = json!(here(s)); s.call(&q) }
fn plan(s: &mut Sim, steps: Value, secs: u32) -> Vec<Value> {
    op(s, json!({"op": "plan", "steps": steps})).unwrap();
    s.step(here(s), secs * 64);
    s.worlds[here(s)].her.results.clone()
}
fn her(s: &mut Sim) -> Value { op(s, json!({"op": "state"})).unwrap()["her"].clone() }
fn genes(s: &mut Sim, names: &[&str], levels: Value) { op(s, json!({"op": "genes", "effects": [], "names": names, "all": names, "levels": levels})).unwrap(); }
fn carries(s: &mut Sim, list: &[(&str, u16)]) {
    let w = here(s);
    let stuff = list.iter().map(|x| (s.rules.matter.all.iter().position(|m| m.name == x.0).unwrap() as u8, x.1 as u32)).collect();
    s.worlds[w].her.stuff = stuff;
    s.worlds[w].her.fuel.energy = 100.0;
}
/// Only these creatures, each beside her, fed and awake for good.
fn company(s: &mut Sim, list: &[&str]) {
    let w = here(s);
    let r = &mut s.rules;
    for a in r.planets.awake.iter_mut() { *a = 255 }
    let p = s.worlds[w].her.p;
    let mut keep = vec![];
    for (k, n) in list.iter().enumerate() {
        let sp = r.species.iter().position(|x| x.name == *n).unwrap() as u8;
        if !s.worlds[w].lives(sp) { s.worlds[w].bring(r, sp, 2) }
        let i = s.worlds[w].all.iter().position(|c| c.sp == sp && !keep.contains(&c.id)).unwrap();
        let c = &mut s.worlds[w].all[i];
        (c.space, c.p, c.iron, c.fuel.energy) = (false, [p[0] + 1.0 + k as f32, p[1], p[2]], 20, r.energy.diets[sp as usize].store);
        c.still = 60.0; // so that none strolls off before there is a chair for it
        keep.push(c.id);
    }
    s.worlds[w].all.retain(|c| keep.contains(&c.id));
}
fn happened(s: &mut Sim, what: &str) -> usize { op(s, json!({"op": "happened"})).unwrap().as_array().unwrap().iter().filter(|e| e["event"] == what).count() }

#[test]
fn an_instrument_is_made_and_kept() {
    let mut s = sim();
    carries(&mut s, &[("Wood", 1), ("Fiber", 2)]);
    let no = plan(&mut s, json!([{"do": "build", "name": "Upright bass"}]), 1);
    assert!(no[0]["text"].as_str().unwrap().contains("1 Resin and 1 Wood"), "{no:?}");
    carries(&mut s, &[("Wood", 2), ("Fiber", 1), ("Resin", 1)]);
    let yes = plan(&mut s, json!([{"do": "build", "parts": ["Wood", "Resin", "wood", "Fiber"]}]), 12);
    assert_eq!(yes[0]["data"]["name"], "Upright bass", "{yes:?}");
    assert!(yes[0]["data"]["uses_left"].is_null());
    let h = her(&mut s);
    assert!(h["log"]["item:Upright bass"].is_array() && h["log"]["own:Upright bass"].is_null(), "{}", h["log"]);
    assert!(s.worlds[here(&s)].her.stuff.is_empty());
    // A flute is made of a bone, which is a thing, and resin, which is not.
    carries(&mut s, &[("Resin", 1)]);
    let w = here(&s);
    let bone = s.rules.kinds.new_thing("Bone").unwrap();
    s.worlds[w].her.bag.insert(0, bone);
    assert_eq!(plan(&mut s, json!([{"do": "build", "parts": ["Bone", "Resin"]}]), 12)[0]["data"]["name"], "Flute");
    assert_eq!(s.worlds[w].her.bag.len(), 2);
    let kept = op(&mut s, json!({"op": "keep_her"})).unwrap();
    s.wake(kept.as_str().unwrap()).unwrap();
    assert_eq!(her(&mut s)["bag"][0]["name"], "Upright bass");
}
#[test]
fn she_needs_the_genes_and_the_thing() {
    let mut s = sim();
    let go = json!([{"do": "start a jam", "instrument": "Upright bass"}]);
    assert!(plan(&mut s, go.clone(), 1)[0]["text"].as_str().unwrap().contains("First Downbeat"));
    genes(&mut s, &["First Downbeat"], json!({}));
    assert!(plan(&mut s, go.clone(), 1)[0]["text"].as_str().unwrap().contains("Deep Walker"));
    genes(&mut s, &["First Downbeat", "Deep Walker", "Front Song"], json!({}));
    assert!(plan(&mut s, go.clone(), 1)[0]["text"].as_str().unwrap().contains("carries no"));
    assert_eq!(plan(&mut s, json!([{"do": "start a jam", "instrument": "lead voice"}]), 1)[0]["ok"], true);
    assert_eq!(her(&mut s)["jam"]["chair"], "Vocals");
    assert!(plan(&mut s, json!([{"do": "change the jam", "to": "louder"}]), 1)[0]["ok"] == false, "the page has said nothing of it yet");
    op(&mut s, json!({"op": "jam_page", "bpm": 120, "hers": [true, true, true, true], "options": ["louder"]})).unwrap();
    assert!(plan(&mut s, json!([{"do": "change the jam", "to": "louder"}]), 1)[0]["ok"] == true);
    assert_eq!(plan(&mut s, json!([{"do": "stop the jam"}]), 1)[0]["ok"], true);
    assert!(her(&mut s)["jam"].is_null());
}
#[test]
fn a_bass_line_fills_the_band() {
    let mut s = sim();
    genes(&mut s, &["First Downbeat", "Deep Walker"], json!({"Upright bass": 2}));
    carries(&mut s, &[("Wood", 2), ("Fiber", 1), ("Resin", 1)]);
    plan(&mut s, json!([{"do": "build", "name": "Upright bass"}]), 11);
    // The caribou takes the drums first, and moves over to the trumpet when the shrimp has nowhere else to sit.
    company(&mut s, &["Caribou", "Mantis shrimp", "Wolf", "Oak", "Octopus"]);
    let id = s.worlds[here(&s)].her.bag[0].id;
    let got = plan(&mut s, json!([{"do": "use", "item": id}]), 1);
    assert_eq!(got[0]["ok"], true, "{got:?}");
    op(&mut s, json!({"op": "jam_page", "bpm": 120, "hers": [true, false, true, true], "options": []})).unwrap();
    happened(&mut s, "");
    s.step(here(&s), 64 * 2);
    assert_eq!(her(&mut s)["jam"]["players"].as_array().unwrap().len(), 0, "nobody before the third bar");
    s.step(here(&s), 64 * 38);
    let j = her(&mut s)["jam"].clone();
    assert_eq!(j["full"], true, "{j}");
    assert_eq!(j["level"], 2);
    let mut chairs: Vec<&str> = j["players"].as_array().unwrap().iter().map(|p| p["chair"].as_str().unwrap()).collect();
    chairs.sort();
    assert_eq!(chairs, ["Brass", "Guitar", "Percussion", "Vocals", "Winds"], "{j}");
    let l = op(&mut s, json!({"op": "happened"})).unwrap();
    let count = |n: &str| l.as_array().unwrap().iter().filter(|e| e["event"] == n).count();
    assert_eq!(count("full_band"), 1);
    assert!((13..=17).contains(&count("jam_bar")), "three bars of four count: {}", count("jam_bar"));
    // Whoever played long enough is a friend for a while.
    let (w, id) = (here(&s), j["players"][0]["id"].as_u64().unwrap() as u32);
    let t = s.worlds[w].time();
    let one = astralgal::things::chance(&s.worlds[w], id, t);
    plan(&mut s, json!([{"do": "stop the jam"}]), 1);
    let t = s.worlds[w].time();
    assert!(astralgal::jam::pal(&s.worlds[w], id, t + 500.0) && !astralgal::jam::pal(&s.worlds[w], id, t + 700.0));
    s.worlds[w].her.pals.clear();
    assert!((one / astralgal::things::chance(&s.worlds[w], id, t) - 2.0).abs() < 0.01 || one == 1.0);
}
#[test]
fn it_ends_by_itself() {
    let mut s = sim();
    genes(&mut s, &["First Downbeat", "Front Song"], json!({}));
    let sing = json!([{"do": "start a jam", "instrument": "Lead voice"}]);
    let w = here(&s);
    plan(&mut s, sing.clone(), 1);
    s.worlds[w].her.fuel.energy = 4.0;
    s.step(w, 8);
    assert!(s.worlds[w].her.jam.is_none(), "too tired");
    s.worlds[w].her.fuel.energy = 100.0;
    company(&mut s, &["Wolf"]);
    let e = s.worlds[w].her.fuel.energy;
    plan(&mut s, sing.clone(), 590);
    assert!(s.worlds[w].her.jam.is_some());
    assert!((s.worlds[w].her.fuel.energy - e).abs() < 1.0, "she rests for nothing while she plays");
    s.step(w, 64 * 12);
    assert!(s.worlds[w].her.jam.is_none(), "ten minutes");
}
#[test]
fn a_player_comes_near_in_its_own_zone() {
    let mut s = sim();
    genes(&mut s, &["First Downbeat", "Deep Walker", "Low Current", "Long Slide"], json!({}));
    let w = here(&s);
    company(&mut s, &["Wolf"]);
    // She stands on Land with a wolf 12 cells off that would rather wander.
    let sp = s.worlds[w].all[0].sp as usize;
    let land: Vec<P> = (0..s.worlds[w].grid.len()).filter(|&c| s.worlds[w].grid[c] == s.rules.home[sp]).map(center).collect();
    let (a, b) = land.iter().flat_map(|a| land.iter().map(move |b| (*a, *b))).find(|(a, b)| a[2] == b[2] && (11.0..13.0).contains(&line(*a, *b)) && (1..12).all(|k| { let q = [0, 1, 2].map(|j| a[j] + (b[j] - a[j]) * k as f32 / 12.0); s.worlds[w].grid[cell(q)] == s.rules.home[sp] })).unwrap();
    s.worlds[w].her.p = a;
    s.worlds[w].her.realm = astralgal::daughter::Realm::Map;
    s.worlds[w].all[0].p = b;
    s.worlds[w].her.bag = vec![];
    carries(&mut s, &[("Copper", 2), ("Resin", 1)]);
    plan(&mut s, json!([{"do": "build", "name": "Trombone"}]), 11);
    s.worlds[w].all[0].p = b;
    plan(&mut s, json!([{"do": "start a jam", "instrument": "Trombone"}]), 60);
    let j = her(&mut s)["jam"].clone();
    assert_eq!(j["players"][0]["instrument"], "Lead voice", "{j}");
    let c = &s.worlds[w].all[0];
    assert!(line(c.p, a) <= 7.0, "it came: {}", line(c.p, a));
    assert_eq!(s.worlds[w].grid[cell(c.p)], s.rules.home[sp]);
}
