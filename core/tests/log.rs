//! What the catalog says she has seen, had and built.
use astralgal::Sim;
use serde_json::{json, Value};

fn data(n: &str) -> Value {
    serde_json::from_str(&std::fs::read_to_string(format!("{}/../data/{n}.json", env!("CARGO_MANIFEST_DIR"))).unwrap()).unwrap()
}
#[test]
fn seen_had_and_built_are_told_apart_and_kept() {
    let mut s = Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap();
    s.call(&json!({"op": "new_world", "seed": 3})).unwrap();
    assert!(s.worlds[0].her.log.is_empty());
    s.call(&json!({"op": "plan", "steps": [{"do": "sense"}, {"do": "eat"}]})).unwrap();
    s.step(0, 64 * 60);
    let log = s.worlds[0].her.log.clone();
    assert!(log.iter().any(|(k, v)| k.starts_with("species:") && v[0].is_some() && v[1].is_none()), "{log:?}");
    assert!(log.iter().any(|(k, v)| k.starts_with("food:") && v[1].is_some()), "{log:?}");
    assert!(log.values().all(|v| v[2].is_none()), "nothing is built yet: {log:?}");
    // Two fundamentals in her bag, then what they make.
    let made = data("entities")["objects"].as_array().unwrap().iter().find(|o| o["level"] == 2 && o["made_of"].as_array().unwrap().len() == 2).unwrap().clone();
    let base = data("entities")["fundamentals"].as_array().unwrap().iter().map(|f| f["name"].clone()).collect::<Vec<_>>();
    let mut saved = s.call(&json!({"op": "save", "world": 0})).unwrap();
    saved["bag"] = json!(made["made_of"].as_array().unwrap().iter().map(|n| json!({"parts": [[base.iter().position(|b| b == n).unwrap(), 9, false]], "made": null, "name": "", "what": "", "attributes": {}})).collect::<Vec<_>>());
    s.call(&json!({"op": "load", "her": saved})).unwrap();
    s.step(0, 32);
    let first = format!("item:{}", made["made_of"][0].as_str().unwrap());
    assert!(s.worlds[0].her.log[&first][1].is_some() && s.worlds[0].her.log[&first][2].is_none());
    assert!(log.keys().all(|k| s.worlds[0].her.log.contains_key(k)), "kept through a save");
    let ids: Vec<u32> = s.worlds[0].her.bag.iter().map(|t| t.id).collect();
    s.call(&json!({"op": "plan", "steps": [{"do": "build", "parts": ids}]})).unwrap();
    s.step(0, 64 * 60);
    assert!(s.worlds[0].her.log.get(&format!("item:{}", made["name"].as_str().unwrap())).is_some_and(|v| v[2].is_some()), "{:?} {:?}", s.worlds[0].her.results, s.worlds[0].her.log.keys());
}
