//! Names, the Astral Spirit Mother gene, grinding, refining and blocks.
use astralgal::{daughter::Realm, world::*, Sim};
use serde_json::{json, Value};

fn data(n: &str) -> Value {
    serde_json::from_str(&std::fs::read_to_string(format!("{}/../data/{n}.json", env!("CARGO_MANIFEST_DIR"))).unwrap()).unwrap()
}
fn sim(seed: u64) -> Sim {
    let mut s = Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap();
    s.call(&json!({"op": "new_world", "seed": seed})).unwrap();
    s.worlds[0].all.clear();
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
fn m(s: &Sim, n: &str) -> u8 {
    s.rules.matter.all.iter().position(|x| x.name == n).unwrap() as u8
}
fn has(s: &Sim, n: &str) -> u16 {
    astralgal::matter::has(&s.worlds[0], m(s, n))
}

#[test]
fn a_place_takes_one_name_and_remembers_who_gave_it() {
    let mut s = sim(1);
    let r = run(&mut s, json!([{"do": "name", "what": "spot", "name": "First  Shore", "by": "companion"}]));
    assert_eq!((&r[0]["data"]["name"], &r[0]["data"]["named_by"]), (&json!("First Shore"), &json!("companion")));
    let r = run(&mut s, json!([{"do": "name", "what": "spot", "name": "Other"}]));
    assert!(r[0]["text"].as_str().unwrap().contains("already has a name: First Shore, given by her companion"), "{r:?}");
    let r = run(&mut s, json!([{"do": "name", "what": "body", "name": "first shore"}]));
    assert_eq!(r[0]["ok"], false, "used once in a world");
    let r = run(&mut s, json!([{"do": "name", "what": "body", "name": "Home"}, {"do": "name", "what": "star", "name": "Lamp"}, {"do": "name", "what": "world", "name": "Alpha"}, {"do": "enter", "place": "Sleep"}, {"do": "name", "what": "Liminal space", "name": "The hush"}]));
    assert!(r.iter().all(|x| x["ok"] == true), "{r:?}");
    let st = s.call(&json!({"op": "state", "world": 0})).unwrap();
    assert_eq!(st["her"]["names_here"]["Liminal space"]["named_by"], "Daughter");
    assert_eq!(st["her"]["names_here"].as_object().unwrap().len(), 3);
    // Kept, and given back on the next visit.
    let kept = st["her"]["names"].clone();
    let mut again = sim(1);
    run(&mut again, json!([{"do": "name", "what": "world", "name": "Beta"}]));
    again.call(&json!({"op": "restore", "world": 0, "names": kept, "mother": {"time": 3.0, "place": "here"}})).unwrap();
    let st = again.call(&json!({"op": "state", "world": 0})).unwrap();
    assert_eq!((&st["her"]["names_here"]["world"]["name"], &st["her"]["names_here"]["spot"]["name"], st["her"]["names"].as_array().unwrap().len()), (&json!("Alpha"), &json!("First Shore"), 5));
    assert_eq!(st["her"]["mother"]["time"], 3.0);
    let long = "x".repeat(41);
    assert_eq!(run(&mut again, json!([{"do": "name", "what": "portal", "name": long}]))[0]["ok"], false);
}

#[test]
fn every_ground_material_has_its_source() {
    for n in ["Stone", "Clay", "Sand", "Wood", "Resin", "Fiber", "Iron ore", "Copper ore", "Shell", "Basalt"] {
        let mut s = sim(3);
        let q = s.call(&json!({"op": "source", "world": 0, "name": n})).unwrap();
        s.worlds[0].her.p = [0, 1, 2].map(|k| q["p"][k].as_f64().unwrap() as f32);
        let c = cell(s.worlds[0].her.p);
        let zone = s.worlds[0].grid[c];
        s.worlds[0].her.fuel.coming = 0.0; s.worlds[0].her.fuel.energy = 90.0;
        let (e, t) = (s.worlds[0].her.fuel.energy, s.worlds[0].time());
        let r = run(&mut s, json!([{"do": "grind", "material": n, "portions": 2}]));
        assert_eq!(has(&s, n), 2, "{r:?}");
        assert!((s.worlds[0].time() - t - 10.0).abs() < 0.2 && s.worlds[0].her.fuel.energy < e - 3.0, "{n} {} {} {e}", s.worlds[0].time() - t, s.worlds[0].her.fuel.energy);
        assert!(s.worlds[0].grid[c] == zone);
    }
    let mut s = sim(3);
    s.worlds[0].her.realm = Realm::Space;
    s.worlds[0].her.p = [0.0, 0.0, 1.0];
    s.worlds[0].her.orbit = 64.0;
    let r = run(&mut s, json!([{"do": "gather", "item": "Regolith", "portions": 9}]));
    assert_eq!(has(&s, "Regolith"), 4, "four portions, then none for 300 seconds: {r:?}");
    assert!(r[0]["text"].as_str().unwrap().contains("no more here"));
    let r = run(&mut s, json!([{"do": "enter", "place": "Sleep"}]));
    assert_eq!(s.worlds[0].her.haze.len(), 0, "{r:?}");
    s.step(0, 1);
    assert_eq!(s.worlds[0].her.haze.len(), 6);
    let v = s.worlds[0].her.haze[0].0.clone();
    assert!(v.iter().zip(&s.worlds[0].her.v).filter(|x| x.0 != x.1).count() <= 3);
    let r = run(&mut s, json!([{"do": "steer", "address": v}, {"do": "grind"}]));
    assert_eq!(has(&s, "Haze"), 1, "{r:?}");
}

#[test]
fn refining_needs_the_link_the_portions_the_energy_and_the_gene() {
    let mut s = sim(1);
    let (wood, coal) = (m(&s, "Wood"), json!([{"do": "refine", "material": "Charcoal"}]));
    let no = |s: &mut Sim, why: &str| { let r = run(s, json!([{"do": "refine", "material": "Charcoal"}])); assert!(r[0]["ok"] == false && r[0]["text"].as_str().unwrap().contains(why), "{why}: {r:?}") };
    no(&mut s, "Astral Spirit Mother");
    assert_eq!(s.call(&json!({"op": "voice", "world": 0})).unwrap(), true);
    assert_eq!(s.call(&json!({"op": "voice", "world": 0})).unwrap(), false, "only the first time");
    no(&mut s, "not linked");
    s.call(&json!({"op": "link", "world": 0, "bonded": true, "voice": true})).unwrap();
    no(&mut s, "3 Wood");
    s.worlds[0].her.stuff = vec![(wood, 7)];
    s.worlds[0].her.fuel.energy = 40.0;
    no(&mut s, "50 or more");
    s.worlds[0].her.fuel.energy = 90.0;
    let t = s.worlds[0].time();
    let r = run(&mut s, coal.clone());
    assert!(r[0]["ok"] == true && (s.worlds[0].time() - t - 20.0).abs() < 0.2, "{r:?}");
    assert_eq!((has(&s, "Wood"), has(&s, "Charcoal")), (4, 1));
    assert!(s.worlds[0].her.fuel.energy < 81.0);
    // The link drops half way: she keeps the portions, but not the energy.
    s.call(&json!({"op": "plan", "world": 0, "steps": coal})).unwrap();
    s.step(0, 64 * 5);
    let e = s.worlds[0].her.fuel.energy;
    s.call(&json!({"op": "link", "world": 0, "voice": false})).unwrap();
    s.step(0, 64);
    assert!(!s.worlds[0].her.busy() && s.worlds[0].her.fuel.energy <= e);
    assert_eq!((has(&s, "Wood"), has(&s, "Charcoal")), (4, 1));
}

#[test]
fn a_block_is_solid_until_it_breaks() {
    let mut s = sim(1);
    let sand = m(&s, "Clay");
    s.worlds[0].her.stuff = vec![(sand, 65)];
    assert_eq!(astralgal::matter::carried(&s.worlds[0], &s.rules), 2, "64 portions share a place");
    let p = s.worlds[0].her.p;
    let c = [[1.0, 0.0], [-1.0, 0.0], [0.0, 1.0], [0.0, -1.0]].map(|d| [p[0] + d[0], p[1] + d[1], p[2]]).into_iter().find(|&q| s.worlds[0].grid[cell(q)] < ROCK && !s.worlds[0].things.iter().any(|t| !t.1.space && cell(t.1.p) == cell(q))).unwrap();
    let was = s.worlds[0].grid[cell(c)];
    let at = json!({"do": "place", "material": "Clay", "x": c[0], "y": c[1], "depth": c[2]});
    let r = run(&mut s, json!([at, at]));
    assert!(r[0]["ok"] == true && r[1]["ok"] == false, "{r:?}");
    assert_eq!((s.worlds[0].grid[cell(c)], has(&s, "Clay")), (BUILT, 64));
    assert_eq!(run(&mut s, json!([{"do": "move", "x": c[0], "y": c[1], "depth": c[2]}]))[0]["ok"], false);
    s.step(0, 640);
    let t = s.worlds[0].time();
    let r = run(&mut s, json!([{"do": "break", "x": c[0], "y": c[1], "depth": c[2]}]));
    assert!(r[0]["ok"] == true && (s.worlds[0].time() - t - 2.0).abs() < 0.1, "{r:?}");
    assert_eq!((s.worlds[0].grid[cell(c)], has(&s, "Clay")), (was, 64));
}

#[test]
fn an_empty_patch_goes_and_another_comes() {
    let mut s = sim(3);
    let q = s.call(&json!({"op": "source", "world": 0, "name": "Shell"})).unwrap();
    s.worlds[0].her.p = [0, 1, 2].map(|k| q["p"][k].as_f64().unwrap() as f32);
    s.worlds[0].her.fuel.energy = 90.0;
    let k = m(&s, "Shell");
    let n = |s: &Sim| s.worlds[0].patches.iter().filter(|p| p.m == k).count();
    run(&mut s, json!([{"do": "grind", "material": "Shell", "portions": 6}]));
    assert_eq!((has(&s, "Shell"), n(&s)), (6, 5));
    s.step(0, 64 * 302);
    assert_eq!(n(&s), 6);
}
