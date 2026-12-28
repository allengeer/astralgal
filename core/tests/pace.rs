//! How fast she walks, and that she can still reach what she goes for.
use astralgal::{world::*, Sim};
use serde_json::{json, Value};
fn data(name: &str) -> Value { serde_json::from_str(&std::fs::read_to_string(format!("../data/{name}.json")).unwrap()).unwrap() }

#[test]
fn slow_but_she_gets_there() {
    let (mut reached, mut tried) = (0, 0);
    for seed in 1..17 {
        let mut s = Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap();
        s.call(&json!({"op": "new_world", "seed": seed})).unwrap();
        s.worlds[0].her.bred.swims = true;
        let p = s.worlds[0].her.p;
        s.worlds[0].her.drive = [1.0, 0.0, 0.0];
        s.step(0, 64);
        let went = p[0] - s.worlds[0].her.p[0];
        let went = went.abs();
        assert!(went < 0.95, "it was 2 cells or more in a second: {went} {p:?} {:?}", s.worlds[0].her.p);
        s.worlds[0].her.drive = [0.0; 3];
        s.worlds[0].her.fuel.energy = 100.0;
        // The nearest creature that can move, wherever it goes meanwhile.
        s.call(&json!({"op": "plan", "world": 0, "steps": [{"do": "sense"}]})).unwrap();
        s.step(0, 64 * 12);
        let w = &s.worlds[0];
        let Some(id) = w.her.known.keys().copied().find(|id| w.at(*id).is_some_and(|i| w.all[i].g.moves())) else { continue };
        tried += 1;
        s.call(&json!({"op": "plan", "world": 0, "steps": [{"do": "move", "to": id}]})).unwrap();
        s.step(0, 64 * 240);
        let r = &s.worlds[0].her.results;
        println!("{seed} {r:?}");
        if r.iter().any(|x| x["ok"] == true) { reached += 1 }
    }
    println!("{reached} of {tried}");
    assert!(tried >= 4 && reached * 4 >= tried * 3);
}
