//! The nine commands, as moves of a mind: each needs its own gene, and does what it says.
use astralgal::{genetics::*, world::*, Sim};
use serde_json::{json, Value};

fn data(n: &str) -> Value { serde_json::from_str(&std::fs::read_to_string(format!("{}/../data/{n}.json", env!("CARGO_MANIFEST_DIR"))).unwrap()).unwrap() }
fn sim() -> Sim {
    let mut s = Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap();
    s.call(&json!({"op": "new_world", "seed": 4})).unwrap();
    s
}
const RUN: &str = "TCA";
/// One of a species that has only these verbs, wide awake and fed.
fn only(s: &mut Sim, species: &str, genes: &[&str]) -> u32 {
    let sp = s.rules.species.iter().position(|x| x.name == species).unwrap() as u8;
    let w = &mut s.worlds[0];
    let i = w.all.iter().position(|c| c.sp == sp && c.iron > 0).unwrap();
    let c = &mut w.all[i];
    c.g.nv = genes.len() as u8;
    for (k, g) in genes.iter().enumerate() { c.g.verb[k] = value(g).unwrap() as u8 }
    c.fuel.energy = 0.8 * s.rules.energy.diets[sp as usize].store;
    c.id
}
fn library(name: &str) -> Value { data("world")["psyche"]["actions"].as_array().unwrap().iter().find(|m| m["name"] == name).unwrap().clone() }
/// Give it a mind of one segment that does these commands, each with its aim.
fn mind(s: &mut Sim, ids: &[u32], list: &[(&str, &str)]) {
    let moves: Vec<Value> = list.iter().map(|(n, aim)| { let mut m = library(n); m["aim"] = json!(aim); if !aim.is_empty() && !m["when"]["energy_below"].is_null() { m["when"] = json!({"prey_within": m["when"]["prey_within"]}) } m }).collect();
    let p = json!({"id": "made", "name": "Made", "broadcast_hz": 8, "segments": [{"name": "Self", "hz": 1, "actions": list.iter().map(|x| x.0).collect::<Vec<_>>()}], "stages": [{"name": "One", "awake": ["Self"]}], "moves": moves, "pair": {"within": 32.0, "most": 10}});
    s.call(&json!({"op": "psyche_make", "psyche": p})).unwrap();
    for id in ids { s.call(&json!({"op": "psyche", "id": id, "mind": "made"})).unwrap(); }
}
fn show(s: &mut Sim, id: u32) -> Value { s.call(&json!({"op": "psyche", "id": id})).unwrap() }
fn of(s: &Sim, id: u32) -> Creature { s.worlds[0].all[s.worlds[0].at(id).unwrap()].clone() }
/// Let time go on until something holds. The animals named stay fed, and no accident happens to them.
fn until(s: &mut Sim, keep: &[u32], seconds: usize, ok: impl Fn(&mut Sim) -> bool) -> bool {
    (0..seconds * 4).any(|_| {
        for id in keep { let Some(i) = s.worlds[0].at(*id) else { continue }; let store = s.rules.energy.diets[s.worlds[0].all[i].sp as usize].store; let c = &mut s.worlds[0].all[i]; c.fuel.energy = 0.8 * store; c.held = c.held.max(0.0); }
        s.step(0, 16);
        ok(s)
    })
}

#[test]
fn every_command_has_one_gene_of_its_own() {
    let genes: Vec<String> = ["Collect", "Search", "Take", "Put", "Stalk", "Follow", "Trap", "Charge", "Attack"].iter().map(|n| library(n)["gene"].as_str().unwrap().to_string()).collect();
    assert_eq!(genes, ["GCGCAT", "GCGATC", "GCGCCT", "GCGTTT", "GCGACG", "GCGACA", "GCGATT", "GCGTTG", "GCGGTT"]);
    let mut s = sim();
    let a = only(&mut s, "Wolf", &["CAT", RUN]);
    mind(&mut s, &[a], &[("Collect", "Wood"), ("Put", ""), ("Attack", "Caribou"), ("Search", "Wood")]);
    assert_eq!(show(&mut s, a)["moves"], json!(["Collect"]));
}
#[test]
fn it_collects_a_load_and_puts_it_down_where_it_began() {
    let mut s = sim();
    let a = only(&mut s, "Wolf", &["CAT", "TTT", RUN]);
    s.worlds[0].piles.clear();
    mind(&mut s, &[a], &[("Collect", "Wood"), ("Put", "")]);
    assert!(until(&mut s, &[a], 600, |s| !show(s, a)["carries"].as_array().unwrap().is_empty()), "it carries nothing: {}", show(&mut s, a));
    // What it carries is still there when the map is opened again.
    let text = s.call(&json!({"op": "keep_map", "world": 0})).unwrap();
    assert!(text.as_str().unwrap().contains("errand"));
    assert!(until(&mut s, &[a], 900, |s| !s.worlds[0].piles.is_empty()), "nothing was put down: {}", show(&mut s, a));
}
#[test]
fn it_takes_what_was_put_down_and_brings_it_to_its_aim() {
    let mut s = sim();
    let a = only(&mut s, "Wolf", &["CCT", "TTT", RUN]);
    let (m, at) = (s.rules.matter.find(&json!("Stone")).unwrap(), of(&s, a).at());
    s.worlds[0].piles = vec![];
    astralgal::jobs::pile(&mut s.worlds[0], m, 1, at);
    mind(&mut s, &[a], &[("Take", "Stone"), ("Put", "Caribou")]);
    assert!(until(&mut s, &[a], 20, |s| s.worlds[0].piles.is_empty()));
    assert_eq!(show(&mut s, a)["carries"].as_array().unwrap().len(), 1);
    assert!(until(&mut s, &[a], 600, |s| !s.worlds[0].piles.is_empty()));
    let (w, c) = (&s.worlds[0], s.rules.species.iter().position(|x| x.name == "Caribou").unwrap() as u8);
    assert!(w.all.iter().any(|x| x.sp == c && dist(x.at(), w.piles[0].at) < 6.0));
}
#[test]
fn it_searches_and_goes_there() {
    let mut s = sim();
    let a = only(&mut s, "Wolf", &["ATC", RUN]);
    mind(&mut s, &[a], &[("Search", "Honeybee")]);
    assert!(until(&mut s, &[a], 600, |s| show(s, a)["remembers"][0]["things"].as_u64().unwrap() > 0 && show(s, a)["said"].as_array().unwrap().iter().any(|x| x["text"] == "Here it is.")), "{}", show(&mut s, a));
}
fn beside(s: &mut Sim, a: u32, b: u32, far: f32) {
    // Two of the same zone, near each other.
    let w = &mut s.worlds[0];
    let (i, j) = (w.at(a).unwrap(), w.at(b).unwrap());
    let (p, z) = (w.all[j].p, w.zone(w.all[j].at()));
    let q = (0..64).map(|k| { let v = k as f32 * 0.0982; [p[0] + far * v.cos(), p[1] + far * v.sin(), p[2]] }).find(|q| q[..2].iter().all(|x| (1.0..63.0).contains(x)) && w.zone(At { space: false, p: *q }) == z).unwrap();
    w.all[i].p = q;
}
#[test]
fn it_follows_charges_and_attacks_whom_it_was_told_to() {
    for (what, gene) in [("Follow", "ACA"), ("Charge", "TTG"), ("Attack", "GTT"), ("Trap", "ATT")] {
        let mut s = sim();
        let genes = if what == "Charge" { vec![gene] } else { vec![gene, RUN] };
        let (a, b) = (only(&mut s, "Wolf", &genes), only(&mut s, "Caribou", &[RUN]));
        beside(&mut s, a, b, 5.0);
        mind(&mut s, &[a], &[(what, "Caribou")]);
        // Only these two, so that nobody else does it.
        s.worlds[0].all.retain(|c| c.id == a || c.id == b);
        let sp = |s: &Sim, id| of(s, id).sp as usize;
        s.worlds[0].count = { let mut n = vec![0; s.rules.species.len()]; n[sp(&s, a)] = 1; n[sp(&s, b)] = 1; n };
        let iron = of(&s, b).iron;
        assert!(until(&mut s, &[a, b], 120, |s| show(s, a)["doing"]["move"] == what), "{what}: {}", show(&mut s, a));
        if what == "Trap" { beside(&mut s, b, a, 2.0) } // it lies still, and the other comes by
        assert!(until(&mut s, &[a, b], 90, |s| {
            let Some(j) = s.worlds[0].at(b) else { return what == "Attack" };
            let (c, t) = (&s.worlds[0].all[j], s.worlds[0].time());
            match what { "Follow" => dist(c.at(), of(s, a).at()) <= 3.2, "Attack" => c.iron < iron, _ => t < c.trapped }
        }), "{what}: {}", show(&mut s, a));
    }
}
#[test]
fn many_animals_can_have_the_same_mind() {
    let mut s = sim();
    let ids: Vec<u32> = s.worlds[0].all.iter().map(|c| c.id).collect();
    mind(&mut s, &ids, &[("Collect", ""), ("Put", ""), ("Search", "Wolf"), ("Follow", "")]);
    for i in 0..s.worlds[0].all.len() { let c = &mut s.worlds[0].all[i]; let n = c.g.nv as usize; if n < MAX { c.g.verb[n] = value("CAT").unwrap() as u8; c.g.nv += 1 } }
    let t = std::time::Instant::now();
    s.step(0, 64 * 120);
    println!("{} animals: 120 s in {:?}", ids.len(), t.elapsed());
    assert!(ids.iter().filter(|id| s.worlds[0].at(**id).is_some()).all(|id| s.worlds[0].all[s.worlds[0].at(*id).unwrap()].psyche.as_ref().unwrap().mind == "made"));
    assert!(s.worlds[0].all.iter().filter(|c| c.errand.as_ref().is_some_and(|j| j.carries() > 0)).count() > 5);
}

// ---- asked by Daughter, and done by her in a body ----
fn her_run(s: &mut Sim, steps: Value) -> Vec<Value> {
    s.call(&json!({"op": "plan", "world": 0, "steps": steps})).unwrap();
    for _ in 0..64 * 300 { s.step(0, 1); if !s.worlds[0].her.busy() { break } }
    s.worlds[0].her.results.clone()
}
/// Only these two, with Daughter beside the first, who always agrees.
fn two(genes: &[&str], far: f32) -> (Sim, u32, u32) {
    let mut s = sim();
    let (a, b) = (only(&mut s, "Wolf", genes), only(&mut s, "Caribou", &[RUN]));
    beside(&mut s, a, b, far);
    let sp = |s: &Sim, id| of(s, id).sp as usize;
    s.worlds[0].all.retain(|c| c.id == a || c.id == b);
    s.worlds[0].count = { let mut n = vec![0; s.rules.species.len()]; n[sp(&s, a)] = 1; n[sp(&s, b)] = 1; n };
    s.worlds[0].her.here = true;
    s.worlds[0].her.skill = 1e6;
    s.worlds[0].her.p = of(&s, a).p;
    let i = s.worlds[0].at(a).unwrap();
    s.worlds[0].all[i].psyche = None;
    (s, a, b)
}
fn ask(s: &mut Sim, id: u32, verb: &str, aim: &str) -> String {
    // It may refuse her, as any animal may, so she asks until it does not.
    for _ in 0..60 {
        let i = s.worlds[0].at(id).unwrap();
        (s.worlds[0].her.p, s.worlds[0].her.fuel.energy) = (s.worlds[0].all[i].p, 100.0);
        let r = her_run(s, json!([{"do": "command", "verb": verb, "channel": 8, "to": id, "aim": aim}]));
        match r[0]["data"][0]["answer"].as_str() { Some("no") => {} Some(x) => return x.to_string(), None => panic!("{r:?}") }
    }
    panic!("it never agreed")
}
#[test]
fn an_animal_does_what_she_asks_and_says_so_only_then() {
    let (mut s, a, b) = two(&["GTT", RUN], 5.0);
    let iron = of(&s, b).iron;
    assert!(ask(&mut s, a, "Attack", "Caribou").starts_with("yes"));
    assert!(until(&mut s, &[a, b], 20, |s| s.worlds[0].at(b).is_none() || of(s, b).iron < iron));
    let (mut s, a, _) = two(&["ATC", RUN], 5.0);
    assert!(ask(&mut s, a, "Seek", "").starts_with("yes, I sense"));
    assert!(ask(&mut s, a, "Seek", "Caribou").starts_with("yes, I search: Caribou"));
    let (mut s, a, _) = two(&["CAT", "TTT", "CCT", RUN], 5.0);
    assert_eq!(ask(&mut s, a, "Put", ""), "I carry nothing to put down");
    s.worlds[0].piles.clear();
    let said = ask(&mut s, a, "Take", "Stone");
    assert!(said.contains("find nothing"), "{said}");
    assert!(ask(&mut s, a, "Collect", "Wood").starts_with("yes"));
    assert!(until(&mut s, &[a], 600, |s| !show(s, a)["carries"].as_array().unwrap().is_empty()));
    s.worlds[0].her.p = of(&s, a).p;
    let i = s.worlds[0].at(a).unwrap(); s.worlds[0].all[i].still = 0.0;
    assert!(until(&mut s, &[a], 60, |s| show(s, a)["doing"].is_null()), "{}", show(&mut s, a));
    assert!(ask(&mut s, a, "Put", "").starts_with("yes"));
    // It brings the wood to her, into her hands.
    assert!(until(&mut s, &[a], 200, |s| s.worlds[0].her.stuff.iter().any(|x| x.1 > 0)), "{}", show(&mut s, a));
}
#[test]
fn in_a_body_the_commands_do_what_they_say() {
    let inside = |genes: &[&str], far: f32| { let (mut s, a, b) = two(genes, far); let w = &mut s.worlds[0]; let i = w.at(a).unwrap(); w.all[i].hers = true; (w.her.body, w.her.p) = (Some(a), w.all[i].p); (s, a, b) };
    let (mut s, _, b) = inside(&["GTT", "ATT", RUN], 2.0);
    let iron = of(&s, b).iron;
    let r = her_run(&mut s, json!([{"do": "act", "verb": "Attack"}]));
    assert!(r[0]["ok"] == true && of(&s, b).iron == iron - 1, "{r:?}");
    let r = her_run(&mut s, json!([{"do": "act", "verb": "Trap"}]));
    assert!(r[0]["ok"] == true && of(&s, b).trapped > s.worlds[0].time(), "{r:?}");
    let (mut s, _, b) = inside(&["GTT", RUN], 6.0);
    let iron = of(&s, b).iron;
    let r = her_run(&mut s, json!([{"do": "act", "verb": "Attack", "to": b}]));
    assert!(r[0]["ok"] == false && of(&s, b).iron == iron, "out of reach: {r:?}");
    let (mut s, a, b) = inside(&["TTG", "ACG", "ACA", RUN], 5.0);
    let j = s.worlds[0].at(b).unwrap(); s.worlds[0].all[j].trapped = 0.0;
    let r = her_run(&mut s, json!([{"do": "act", "verb": "Charge"}]));
    assert!(r.last().unwrap()["text"].as_str().unwrap().contains("stunned"), "{r:?}");
    for v in ["Stalk", "Track"] { let r = her_run(&mut s, json!([{"do": "act", "verb": v}])); assert!(r[0]["ok"] == true && dist(of(&s, a).at(), of(&s, b).at()) < 1.6, "{v} {r:?}"); }
    let (mut s, _, _) = inside(&["CAT", "CCT", "TTT", RUN], 5.0);
    s.worlds[0].piles.clear();
    let r = her_run(&mut s, json!([{"do": "act", "verb": "Put"}]));
    assert!(r[0]["ok"] == false, "{r:?}");
}

#[test]
fn every_species_can_do_the_commands_the_design_gives_it() {
    let (d, s) = (data("species"), sim());
    for c in d["commands"].as_array().unwrap() {
        let m: astralgal::psyche::Move = serde_json::from_value(library(c["command"].as_str().unwrap())).unwrap();
        for sp in &s.rules.species {
            assert_eq!(m.can(&sp.base), c["species"].as_array().unwrap().iter().any(|n| n == sp.name.as_str()), "{} {}", sp.name, c["command"]);
        }
    }
}
#[test]
fn coral_holds_what_comes_by_without_moving() {
    let mut s = Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap();
    s.call(&json!({"op": "new_world", "seed": 4})).unwrap();
    let of = |s: &Sim, n: &str| s.rules.species.iter().position(|x| x.name == n).unwrap() as u8;
    let (coral, w) = (of(&s, "Coral"), 0);
    let m = data("world")["psyche"]["actions"].as_array().unwrap().iter().find(|m| m["name"] == "Trap").unwrap().clone();
    s.call(&json!({"op": "psyche_make", "psyche": {"id": "made", "name": "Made", "broadcast_hz": 8, "segments": [{"name": "Self", "hz": 1, "actions": ["Trap"]}], "stages": [{"name": "One", "awake": ["Self"]}], "moves": [m]}})).unwrap();
    let i = s.worlds[w].all.iter().position(|c| c.sp == coral).unwrap();
    let (id, p) = (s.worlds[w].all[i].id, s.worlds[w].all[i].p);
    s.call(&json!({"op": "psyche", "id": id, "mind": "made"})).unwrap();
    let j = s.worlds[w].all.iter().position(|c| c.sp != coral && c.g.moves() && !c.space && s.worlds[w].count[c.sp as usize] > 6).unwrap();
    let prey = s.worlds[w].all[j].id;
    let caught = (0..60 * 4).any(|_| {
        let store = s.rules.energy.diets[coral as usize].store;
        if let Some(i) = s.worlds[w].at(id) { s.worlds[w].all[i].fuel.energy = 0.7 * store }
        if let Some(j) = s.worlds[w].at(prey) { s.worlds[w].all[j].p = [p[0] + 0.5, p[1], p[2]]; }
        s.step(w, 16);
        s.worlds[w].at(prey).is_some_and(|j| s.worlds[w].all[j].trapped > s.worlds[w].time())
    });
    assert!(caught);
    let i = s.worlds[w].at(id).unwrap();
    assert_eq!(s.worlds[w].all[i].p, p);
}
