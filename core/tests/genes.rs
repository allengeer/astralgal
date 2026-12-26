//! What her genes do, and what is told to the page so that it can count toward them.
use astralgal::Sim;
use serde_json::{json, Value};

fn data(name: &str) -> Value { serde_json::from_str(&std::fs::read_to_string(format!("../data/{name}.json")).unwrap()).unwrap() }
fn sim() -> Sim {
    let mut s = Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap();
    s.call(&json!({"op": "new_world", "seed": 3})).unwrap();
    s
}
fn effects(names: &[&str]) -> Value {
    json!(data("progress")["genes"].as_array().unwrap().iter().filter(|g| names.contains(&g["name"].as_str().unwrap())).map(|g| g["effect"].clone()).collect::<Vec<_>>())
}
fn give(s: &mut Sim, w: usize, names: &[&str]) { s.call(&json!({"op": "genes", "world": w, "effects": effects(names)})).unwrap(); }
fn here(s: &Sim) -> usize { s.worlds.iter().position(|w| w.her.here).unwrap() }
fn plan(s: &mut Sim, steps: Value, secs: u32) -> Vec<Value> {
    let w = here(s);
    s.call(&json!({"op": "plan", "world": w, "steps": steps})).unwrap();
    s.step(w, secs * 64);
    s.worlds[here(s)].her.results.clone()
}
fn happened(s: &mut Sim) -> Vec<Value> { let w = here(s); s.call(&json!({"op": "happened", "world": w})).unwrap().as_array().unwrap().clone() }

#[test]
fn genes_change_her_numbers() {
    let mut s = sim();
    let w = here(&s);
    let before = s.call(&json!({"op": "state", "world": w})).unwrap()["her"].clone();
    give(&mut s, w, &["Whale Song", "Octopus Hands", "Mantis Eye", "Bat Echo", "Crow Words", "Goose Height", "Reader's Bone"]);
    let after = s.call(&json!({"op": "state", "world": w})).unwrap()["her"].clone();
    for (k, add) in [("projection", 6.0), ("retina", 8.0), ("vision", 8.0), ("channels", 4.0), ("speed", 1.0), ("skill", 1.0)] {
        let d = after["attributes"][k].as_f64().unwrap() - before["attributes"][k].as_f64().unwrap();
        assert!((d - add).abs() < 0.01, "{k} changed by {d}");
    }
    assert_eq!(after["places"].as_u64().unwrap(), 20);
    // Given again they do not add up, and without them she is as she was.
    give(&mut s, w, &[]);
    assert_eq!(s.call(&json!({"op": "state", "world": w})).unwrap()["her"]["attributes"], before["attributes"]);
}
#[test]
fn tardigrade_sleep_keeps_her_where_she_was() {
    for with in [false, true] {
        let mut s = sim();
        let w = here(&s);
        if with { give(&mut s, w, &["Tardigrade Sleep"]) }
        s.worlds[w].her.fuel.energy = 0.001;
        s.step(w, 64);
        let st = s.call(&json!({"op": "state", "world": w})).unwrap();
        assert_eq!(st["her"]["liminal"].is_null(), with);
        assert!(happened(&mut s).iter().any(|e| e["event"] == "energy_empty" && e["body"] == "herself"));
        if with { let e = s.worlds[w].her.fuel.energy; assert!(e > 48.0 && e < 65.0, "{e}") }
    }
}
#[test]
fn kelp_light_and_oak_patience() {
    let left = |names: &[&str]| { let mut s = sim(); let w = here(&s); give(&mut s, w, names); s.worlds[w].her.fuel.energy = 60.0; s.step(w, 64 * 20); let e = s.worlds[here(&s)].her.fuel.energy; e };
    let (none, oak, kelp) = (left(&[]), left(&["Oak Patience"]), left(&["Kelp Light"]));
    assert!((60.0 - oak) < (60.0 - none) * 0.6, "{none} {oak}");
    assert!(kelp > none + 2.0, "{none} {kelp}");
}
#[test]
fn the_first_blow_is_spared_once_for_each_body() {
    let mut s = sim();
    let w = here(&s);
    let i = s.worlds[w].all.iter().position(|c| c.iron > 2).unwrap();
    let id = s.worlds[w].all[i].id;
    s.worlds[w].all[i].hers = true;
    s.worlds[w].her.body = Some(id);
    give(&mut s, w, &["Axolotl Mend"]);
    let iron = s.worlds[w].all[i].iron;
    let Sim { rules, worlds, .. } = &mut s;
    assert!(!worlds[w].hurt(rules, i, 0));
    assert!(worlds[w].hurt(rules, i, 0));
    assert_eq!(worlds[w].all[i].iron, iron - 1);
}
#[test]
fn what_happens_is_told_once() {
    let mut s = sim();
    let r = plan(&mut s, json!([{"do": "wait", "seconds": 1}, {"do": "say", "text": "Hello."}, {"do": "name", "what": "spot", "name": "Here"}]), 4);
    assert!(r.iter().all(|x| x["ok"] == true), "{r:?}");
    let all = happened(&mut s);
    let steps: Vec<&str> = all.iter().filter(|e| e["event"] == "step").map(|e| e["step"]["do"].as_str().unwrap()).collect();
    assert_eq!(steps, ["wait", "say", "name"]);
    assert!(all.iter().any(|e| e["event"] == "seconds_in_zone"));
    assert!(all.iter().any(|e| e["event"] == "reaches_zone" && e["zone"].is_string()));
    assert!(happened(&mut s).is_empty());
    // A step that is refused is not told.
    plan(&mut s, json!([{"do": "become", "id": 999999}]), 1);
    assert!(happened(&mut s).iter().all(|e| e["event"] != "step"));
}
#[test]
fn portals_are_heard_from_anywhere_with_star_lily_turn() {
    let mut s = sim();
    let w = here(&s);
    give(&mut s, w, &["Star Lily Turn"]);
    let st = s.call(&json!({"op": "state", "world": w})).unwrap();
    let on_map = s.worlds[w].portals.iter().filter(|p| p.zone != 0).count();
    assert_eq!(st["her"]["portals"].as_array().unwrap().len(), on_map);
}
