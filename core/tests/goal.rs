//! Goals: counted by the simulator, never by her model.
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
    s.call(&json!({"op": "plan", "world": 0, "steps": steps})).unwrap();
    for _ in 0..64 * 900 {
        s.step(0, 1);
        if !s.worlds[0].her.busy() { break }
    }
    s.worlds[0].her.results.clone()
}
fn goal(s: &mut Sim, q: Value) -> Value {
    let mut q = q;
    q["op"] = json!("goal");
    s.call(&q).unwrap()
}
fn now(s: &mut Sim) -> Value { s.call(&json!({"op": "goal_now"})).unwrap() }

#[test]
fn she_stops_when_it_is_met_and_the_count_goes_up() {
    let mut s = sim(1);
    s.worlds[0].her.fuel.energy = 100.0;
    let g = goal(&mut s, json!({"tests": [{"kind": "has", "what": "Wood", "n": 3}], "parts": [{"what": "stand by a tree", "test": {"kind": "at", "source": "Wood"}}]}));
    assert_eq!((g["met"].clone(), g["tests"][0]["count"].as_f64()), (json!(false), Some(0.0)));
    let p = s.call(&json!({"op": "source", "name": "Wood"})).unwrap()["p"].clone();
    let out = run(&mut s, json!([{"do": "move", "x": p[0], "y": p[1], "depth": p[2]}, {"do": "gather", "item": "Wood", "portions": 2}, {"do": "gather", "item": "Wood", "portions": 2}, {"do": "wait", "seconds": 300}]));
    let g = now(&mut s);
    assert!(g["met"] == true && g["parts"][0]["met"] == true && g["progress"].as_u64().unwrap() >= 2, "{g} {out:?}");
    assert!(g["age"].as_f64().unwrap() < 300.0 && out.last().unwrap()["goal"] == true, "she did not stop: {out:?}");
}
#[test]
fn what_she_does_and_sees_counts_from_then_on() {
    let mut s = sim(2);
    let l = s.worlds[0].her.p;
    let id = s.worlds[0].all.iter().find(|c| s.rules.species[c.sp as usize].name == "Honeybee").unwrap().id;
    s.worlds[0].get(id).unwrap().p = l;
    run(&mut s, json!([{"do": "sense"}, {"do": "wait", "seconds": 1}]));
    assert!(s.worlds[0].her.known.contains_key(&id));
    goal(&mut s, json!({"tests": [{"kind": "does", "action": "wait", "n": 2}, {"kind": "sees", "species": "honeybee"}]}));
    assert_eq!(now(&mut s)["tests"][1]["count"], 0.0);
    s.worlds[0].get(id).unwrap().p = s.worlds[0].her.p;
    run(&mut s, json!([{"do": "wait", "seconds": 1}, {"do": "sense"}]));
    s.worlds[0].get(id).unwrap().p = s.worlds[0].her.p;
    let g = now(&mut s);
    assert_eq!(g["tests"][0]["count"], 1.0);
    let old = g.clone();
    let g = goal(&mut s, json!({"tests": old["tests"], "was": old}));
    assert_eq!((g["tests"][0]["count"].clone(), g["progress"].clone()), (old["tests"][0]["count"].clone(), old["progress"].clone()));
    run(&mut s, json!([{"do": "wait", "seconds": 1}]));
    assert_eq!(now(&mut s)["tests"][0]["met"], true);
}
#[test]
fn only_real_proofs_count() {
    let mut s = sim(3);
    let no = |s: &mut Sim, t: Value| { goal(s, json!({"tests": [t]})); s.call(&json!({"op": "goal_impossible", "proof": "rule"})).unwrap()["agreed"] == true };
    assert!(no(&mut s, json!({"kind": "is", "what": "Dragon"})));
    assert!(no(&mut s, json!({"kind": "at", "star": 12})));
    assert!(no(&mut s, json!({"kind": "energy", "n": 9000})));
    assert!(!no(&mut s, json!({"kind": "has", "what": "Blade", "n": 17})));
    assert!(!no(&mut s, json!({"kind": "has", "what": "Wood", "n": 200})));
    assert!(!no(&mut s, json!({"kind": "is", "what": "Wolf"})));
    let id = s.worlds[0].all[0].id;
    assert!(!no(&mut s, json!({"kind": "sees", "creature": id})));
    s.worlds[0].leave(id);
    assert!(no(&mut s, json!({"kind": "sees", "creature": id})));
    goal(&mut s, json!({"tests": [{"kind": "is", "what": "Wolf"}], "time_limit": 5}));
    run(&mut s, json!([{"do": "wait", "seconds": 6}]));
    assert_eq!(s.call(&json!({"op": "goal_impossible", "proof": "time"})).unwrap()["agreed"], true);
    assert!(s.call(&json!({"op": "goal", "tests": [{"kind": "wins"}]})).is_err());
}
#[test]
fn her_own_goals_ask_first() {
    let mut s = sim(4);
    goal(&mut s, json!({"own": true, "tests": [{"kind": "named", "what": "world"}]}));
    let out = run(&mut s, json!([{"do": "name", "what": "world", "name": "Mine"}]));
    assert!(out[0]["ok"] == false && out[0]["text"].as_str().unwrap().contains("asks her companion"), "{out:?}");
    assert_eq!(run(&mut s, json!([{"do": "name", "what": "spot", "name": "Mine"}]))[0]["ok"], true);
    goal(&mut s, json!({"tests": [{"kind": "named", "what": "world"}]}));
    assert_eq!(run(&mut s, json!([{"do": "name", "what": "world", "name": "Ours"}]))[0]["ok"], true);
    assert_eq!(now(&mut s)["met"], true);
}
