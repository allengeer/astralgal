//! Companion genomes: placed, put on, used, taken off.
use astralgal::Sim;
use serde_json::{json, Value};

fn data(n: &str) -> Value {
    serde_json::from_str(&std::fs::read_to_string(format!("{}/../data/{n}.json", env!("CARGO_MANIFEST_DIR"))).unwrap()).unwrap()
}
fn sim(seed: u64) -> Sim {
    let mut s = Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap();
    s.call(&json!({"op": "new_world", "seed": seed})).unwrap();
    s
}
fn run(s: &mut Sim, steps: Value) -> Vec<Value> {
    s.call(&json!({"op": "plan", "steps": steps})).unwrap();
    for _ in 0..64 * 900 {
        s.step(0, 1);
        if !s.worlds[0].her.busy() { break }
    }
    s.worlds[0].her.results.clone()
}
fn lamp(kind: &str) -> Value {
    json!({"op": "coil", "name": "Lamp", "type": kind, "carrier": 16, "does": ["switch", "fetch"], "learns": ["measure"], "shows": ["words"], "attributes": {"projection": 9, "speed": 2, "channels": 4, "skill": 1}})
}

#[test]
fn she_puts_it_on_uses_it_and_comes_back() {
    let mut s = sim(1);
    let id = s.call(&lamp("device")).unwrap();
    s.worlds[0].her.fuel.energy = 100.0; // full, so that nothing she eats meanwhile can hide the cost
    let (p, e) = (s.worlds[0].her.p, s.worlds[0].her.fuel.energy);
    let out = run(&mut s, json!([{"do": "put on", "genome": id}]));
    assert!(out[0]["ok"] == true, "{out:?}");
    let took = s.worlds[0].her.fuel.energy;
    assert!(e - took >= 4.5 && e - took < 9.0, "{e} {took}");
    let out = run(&mut s, json!([{"do": "control", "command": "switch", "thing": "lamp"}, {"do": "control", "command": "measure", "thing": "light"}, {"do": "control", "command": "fetch", "thing": "cup"}, {"do": "control", "command": "show", "as": "words", "text": "Hello"}, {"do": "wait", "seconds": 600}]));
    assert!(out.iter().all(|x| x["ok"] == true) && out[..4].iter().all(|x| x["text"].as_str().unwrap().ends_with("(Simulated)")), "{out:?}");
    assert_eq!((s.worlds[0].her.p, s.worlds[0].her.fuel.energy), (p, took), "her own place and energy are held");
    assert_eq!(s.call(&json!({"op": "state"})).unwrap()["her"]["worn"]["room"]["lamp"], "on");
    // She walks in it, by keys and by plan, at its own speed, and her own energy is still held.
    s.worlds[0].her.drive = [1.0, 0.0, 0.0];
    s.step(0, 64);
    s.worlds[0].her.drive = [0.0; 3];
    let q = s.worlds[0].her.p;
    let went = q[0] - p[0];
    assert!(went.abs() < 1e-3 || (went - 0.6).abs() < 0.1, "{went}");
    let to = (0..s.worlds[0].grid.len()).map(astralgal::world::center).filter(|&c| s.worlds[0].grid[astralgal::world::cell(c)] == 5 && (6.0..9.0).contains(&astralgal::world::line(c, p))).next().unwrap();
    let out = run(&mut s, json!([{"do": "move", "x": to[0].floor(), "y": to[1].floor(), "depth": to[2].floor()}, {"do": "control", "command": "switch", "thing": "lamp"}]));
    assert!(out.iter().all(|x| x["ok"] == true) && s.worlds[0].her.p == to, "{out:?}");
    assert_eq!(s.worlds[0].her.fuel.energy, took);
    assert_eq!(s.call(&json!({"op": "save"})).unwrap()["p"], json!(p), "she is saved where her own genome lies");
    for no in [json!({"do": "control", "command": "move", "place": "door"}), json!({"do": "enter", "place": "Space"}), json!({"do": "gather", "item": "Wood"}), json!({"do": "control", "command": "show", "as": "voice", "text": "a"})] {
        assert_eq!(run(&mut s, json!([no]))[0]["ok"], false);
    }
    let out = run(&mut s, json!([{"do": "return"}, {"do": "wait", "seconds": 1}]));
    assert!(out.iter().all(|x| x["ok"] == true) && s.worlds[0].her.worn.is_none() && s.worlds[0].coils.len() == 1, "{out:?}");
    assert!(astralgal::world::line(s.worlds[0].her.p, p) < 0.01, "she is back where she shed her own");
}
#[test]
fn it_must_be_near_and_taking_it_away_brings_her_back() {
    let mut s = sim(2);
    let id = s.call(&lamp("device")).unwrap();
    let p = s.worlds[0].coils[0].p;
    s.worlds[0].coils[0].p = [p[0], (p[1] + 20.0) % 64.0, p[2]];
    assert_eq!(run(&mut s, json!([{"do": "put on", "genome": id}]))[0]["ok"], false);
    s.worlds[0].coils[0].p = p;
    run(&mut s, json!([{"do": "put on"}]));
    assert!(s.worlds[0].her.worn.is_some());
    s.call(&json!({"op": "coil_away", "id": id})).unwrap();
    assert!(s.worlds[0].her.worn.is_none() && s.worlds[0].coils.is_empty());
    for _ in 0..8 { s.call(&lamp("plant")).unwrap(); }
    assert!(s.call(&lamp("plant")).is_err());
}
#[test]
fn an_animal_may_refuse_and_is_not_asked_again_at_once() {
    let mut s = sim(3);
    s.call(&lamp("animal")).unwrap();
    run(&mut s, json!([{"do": "put on"}]));
    let mut no = 0;
    for _ in 0..300 {
        let x = run(&mut s, json!([{"do": "control", "command": "switch", "thing": "lamp"}]))[0].clone();
        if x["ok"] == false {
            assert!(x["text"].as_str().unwrap().contains("rather not"), "{x}");
            assert!(run(&mut s, json!([{"do": "control", "command": "switch", "thing": "lamp"}]))[0]["text"].as_str().unwrap().contains("a moment ago"));
            run(&mut s, json!([{"do": "wait", "seconds": 61}]));
            no += 1;
        }
    }
    assert!((12..=55).contains(&no), "{no} of 300 refused");
}
