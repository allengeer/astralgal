//! AG's nine commands are in the genomes, and maps saved before them still open.
use astralgal::Sim;
use serde_json::{json, Value};

fn data(n: &str) -> Value { serde_json::from_str(&std::fs::read_to_string(format!("../data/{n}.json")).unwrap()).unwrap() }
fn sim(seed: u64) -> Sim {
    let mut s = Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap();
    s.call(&json!({"op": "new_world", "seed": seed})).unwrap();
    s
}

#[test]
fn every_command_is_in_the_genomes_the_design_names() {
    let s = sim(1);
    let d = data("species");
    for c in d["commands"].as_array().unwrap() {
        let verb = s.rules.verbs.iter().position(|v| v == c["verb"].as_str().unwrap()).unwrap() as u8;
        for sp in &s.rules.species {
            assert_eq!(sp.base.has_verb(verb), c["species"].as_array().unwrap().iter().any(|n| n == sp.name.as_str()), "{} {}", sp.name, c["command"]);
        }
    }
    let shrimp = s.rules.species.iter().find(|x| x.name == "Mantis shrimp").unwrap();
    assert!(!shrimp.base.moves(), "Attack is not a verb of travel");
}

/// A map from before: lists of six, and animals without the new genes.
#[test]
fn an_older_map_opens_and_its_animals_catch_up() {
    let mut s = sim(5);
    s.step(0, 64 * 30);
    let mut m: Value = serde_json::from_str(s.call(&json!({"op": "keep_map", "world": 0})).unwrap().as_str().unwrap()).unwrap();
    for g in m["genes"].as_array_mut().unwrap() {
        g["nv"] = json!(g["nv"].as_u64().unwrap().min(3));
        for k in ["verb", "sense", "rate", "verb_p", "sense_p", "rate_p"] {
            let l = g[k].as_array_mut().unwrap();
            l.truncate(6);
            if k == "verb" { for x in &mut l[3..] { *x = json!(0) } }
        }
    }
    let mut t = sim(9);
    assert_eq!(t.call(&json!({"op": "shelve", "maps": [m.to_string()]})).unwrap(), 1);
    let her = s.call(&json!({"op": "keep_her", "world": 0})).unwrap();
    t.call(&json!({"op": "wake", "her": her})).unwrap();
    assert_eq!(t.worlds[0].all.len(), s.worlds[0].all.len());
    for (a, b) in t.worlds[0].all.iter().zip(&s.worlds[0].all) {
        // What it had stays as it was, changed letters too; what is new comes from its species.
        let (base, name) = (&t.rules.species[a.sp as usize].base, &t.rules.species[a.sp as usize].name);
        assert_eq!((a.g.nv, &a.g.verb[..3], a.g.sense), (base.nv, &b.g.verb[..3], b.g.sense), "{name}");
        assert_eq!(a.g.verb[3..], base.verb[3..], "{name}");
    }
    t.step(0, 64 * 30);
}
