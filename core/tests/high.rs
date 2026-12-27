//! Objects of levels 3 to 6, what she holds in her hand, and going back in time.
use astralgal::{daughter::Realm, high::*, world::*, Sim};
use serde_json::{json, Value};

fn data(n: &str) -> Value {
    serde_json::from_str(&std::fs::read_to_string(format!("{}/../data/{n}.json", env!("CARGO_MANIFEST_DIR"))).unwrap()).unwrap()
}
fn sim(seed: u64) -> Sim {
    let mut s = Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap();
    s.call(&json!({"op": "new_world", "seed": seed, "number": 1})).unwrap();
    s
}
fn here(s: &Sim) -> usize { s.worlds.iter().position(|w| w.her.here).unwrap() }
fn run(s: &mut Sim, steps: Value) -> Vec<Value> {
    let w = here(s);
    s.call(&json!({"op": "plan", "world": w, "steps": steps})).unwrap();
    for _ in 0..64 * 600 {
        let w = here(s);
        s.step(w, 1);
        if !s.worlds[here(s)].her.busy() { break }
    }
    s.worlds[here(s)].her.results.clone()
}
fn give(s: &mut Sim, n: &str) -> u32 {
    let t = s.rules.kinds.new_thing(n).unwrap();
    let id = t.id;
    let w = here(s);
    s.worlds[w].her.bag.push(t);
    id
}
fn empty(s: &mut Sim) { let w = here(s); s.worlds[w].her.bag.clear(); s.worlds[w].her.legends.clear() }
fn fine(out: &[Value]) { assert!(!out.is_empty() && out.iter().all(|x| x["ok"] == true), "{out:?}") }

#[test]
fn every_great_object_is_made_as_the_design_says() {
    let mut s = sim(1);
    let list: Vec<Value> = data("entities")["objects"].as_array().unwrap().iter().filter(|o| o["level"].as_u64() > Some(2)).cloned().collect();
    assert_eq!(list.len(), 120);
    for o in &list {
        empty(&mut s);
        let mut parts: Vec<u32> = o["made_of"].as_array().unwrap().iter().map(|n| give(&mut s, n.as_str().unwrap())).collect();
        parts.reverse();
        let out = run(&mut s, json!([{"do": "build", "parts": parts}]));
        fine(&out);
        let c = &out[0]["data"];
        assert_eq!((&c["name"], &c["level"], &c["uses_left"]), (&o["name"], &o["level"], &o["durability"]));
        assert_eq!(c["status"].as_str().unwrap(), o["status"].as_str().unwrap_or(""));
        assert_eq!(c["on_her_in_hand"].as_array().unwrap().len(), o["on_her"]["in_hand"].as_array().unwrap().len());
        assert!(c["actions"][0]["works"] == true, "{}", o["name"]);
        // It survives being saved.
        let h = here(&s);
        let saved = s.call(&json!({"op": "save", "world": h})).unwrap();
        let mut b = sim(1);
        b.call(&json!({"op": "load", "her": saved})).unwrap();
        let k = here(&b);
        assert_eq!(b.worlds[k].her.bag[0].card(&b.rules)["parts"], c["parts"], "{}", o["name"]);
    }
}
#[test]
fn every_action_of_a_great_object_does_something() {
    let list: Vec<Value> = data("entities")["objects"].as_array().unwrap().iter().filter(|o| o["level"].as_u64() > Some(2)).cloned().collect();
    let mut bad = vec![];
    for o in &list {
        let act = o["actions"][0]["effects"].to_string();
        let mut why = vec![];
        // On the map, in Space, and in a body: it has to work somewhere.
        let ok = (0..3).any(|k| {
            let mut s = sim(5);
            let w0 = here(&s);
            s.step(w0, 64 * 5);
            if k == 1 {
                let w = &mut s.worlds[w0];
                let c = (0..w.grid.len()).find(|&c| c / 4096 == 8 && w.grid[c] < ROCK).unwrap();
                w.her.p = center(c);
                give(&mut s, "Star ship");
                fine(&run(&mut s, json!([{"do": "enter", "place": "Space"}])));
            }
            let h = here(&s);
            let r = &s.rules;
            let w = &mut s.worlds[h];
            let at = w.her.at().unwrap();
            let z = if k == 2 { 4 } else { w.zone(at) };
            if k == 2 { let c = (0..w.grid.len()).find(|&c| w.grid[c] == 4).unwrap(); w.her.p = center(c) }
            let at = w.her.at().unwrap();
            for sp in (0..r.species.len()).filter(|&x| r.home[x] == z) { for male in [true, false] { w.add(r, sp as u8, at.p, r.species[sp].base, male, 0, vec![]); } }
            if k == 2 { let i = w.all.iter().rposition(|c| c.g.moves()).unwrap(); w.all[i].hers = true; w.her.body = Some(w.all[i].id); }
            if act.contains("rebirth") { let i = w.all.len() - 1; while w.all[i].iron > 0 { w.hurt(r, i, 0); } }
            w.her.visited.push((7, 0, 0));
            if act.contains("rewind") { let ho = here(&s); s.step(ho, 64 * 640) }
            give(&mut s, o["name"].as_str().unwrap());
            if act.contains("copy_entity") || act.contains("mend_entity") { give(&mut s, "Blade"); let h = here(&s); s.worlds[h].her.bag.last_mut().unwrap().parts[0].left = 1; }
            let out = run(&mut s, json!([{"do": "use", "item": o["name"], "body": 3, "star": if act.contains("any star") { 2 } else { 1 }}, {"do": "wait", "seconds": 1}]));
            let all = out[0]["ok"] == true && !out[0]["text"].as_str().unwrap().contains("did nothing");
            if !all { why.push(out[0]["text"].to_string()) }
            all
        });
        if !ok { bad.push(format!("{}: {}", o["name"], why.join(" | "))) }
    }
    assert!(bad.is_empty(), "{}", bad.join("\n"));
}
#[test]
fn it_wears_by_its_own_uses_and_comes_apart_into_its_parts() {
    let mut s = sim(2);
    let list = ["Lens", "Star chart", "Hourglass"];
    let ids: Vec<u32> = list.iter().map(|n| give(&mut s, n)).collect();
    let w = here(&s);
    s.worlds[w].her.bag[0].parts[0].left = 2;
    fine(&run(&mut s, json!([{"do": "build", "parts": ids}])));
    s.worlds[w].her.bag[0].left = 1;
    // Its parts rest while they are joined.
    assert!(run(&mut s, json!([{"do": "use", "item": "Observatory", "action": "Focus"}]))[0]["ok"] == false);
    let out = run(&mut s, json!([{"do": "use", "item": "Observatory"}]));
    fine(&out);
    assert!(out[0]["text"].as_str().unwrap().contains("came apart"), "{out:?}");
    let h = &s.worlds[w].her;
    assert_eq!(h.bag.len(), 3);
    assert_eq!(h.bag.iter().find(|x| x.title(&s.rules.kinds) == "Lens").unwrap().parts[0].left, 2);
}
#[test]
fn only_one_legendary_of_a_kind_in_a_world_and_no_copies() {
    let mut s = sim(3);
    for _ in 0..2 { give(&mut s, "Time capsule"); give(&mut s, "Hourglass"); }
    let two = json!([{"do": "build", "parts": ["Time capsule", "Hourglass"]}]);
    fine(&run(&mut s, two.clone()));
    let out = run(&mut s, two);
    assert!(out[0]["ok"] == false && out[0]["text"].as_str().unwrap().contains("only one"), "{out:?}");
    empty(&mut s);
    give(&mut s, "Factory");
    give(&mut s, "Time machine");
    assert!(run(&mut s, json!([{"do": "use", "item": "Factory", "with": "Time machine"}]))[0]["ok"] == false);
}
#[test]
fn what_she_holds_changes_her_numbers() {
    let mut s = sim(4);
    let w = here(&s);
    let ents = data("entities");
    let of = |stat: &str, factor: bool| -> (String, f32) {
        for e in ents["objects"].as_array().unwrap() { let h = &e["on_her"]["in_hand"][0]; if h["stat"] == stat { return (e["name"].as_str().unwrap().into(), if factor { h["factor"].as_f64() } else { h["add"].as_f64() }.unwrap() as f32) } }
        panic!("nothing changes {stat}")
    };
    s.step(w, 1);
    let look = |s: &Sim| { let h = &s.worlds[w].her; let t = s.worlds[w].time(); (h.quick(t), h.costs(t), h.amplitude(t).ln()) };
    let before = look(&s);
    for (stat, k) in [("speed", 0), ("projection", 1), ("walk_cost", 2), ("rest_cost", 3), ("energy_costs", 4)] {
        empty(&mut s);
        let (n, f) = of(stat, true);
        give(&mut s, &n);
        s.step(w, 1);
        assert!(look(&s) == before, "{n} works before it is in her hand");
        fine(&run(&mut s, json!([{"do": "take in hand", "item": n}])));
        s.step(w, 1);
        let now = look(&s);
        let got = [now.0 / before.0, now.2 / before.2, now.1[2] / before.1[2], now.1[1] / before.1[1], now.1[0] / before.1[0]][k];
        assert!((got - f).abs() < 1e-3, "{n}: {stat} is {got} and should be {f}");
        fine(&run(&mut s, json!([{"do": "put", "item": n}])));
        s.step(w, 1);
        assert!(look(&s) == before, "{n} works after she put it down");
    }
    let (n, add) = of("energy_per_second", false);
    empty(&mut s);
    give(&mut s, &n);
    fine(&run(&mut s, json!([{"do": "hold", "item": n}])));
    let gain = |s: &mut Sim| { s.worlds[w].her.fuel.energy = 60.0; s.step(w, 640); s.worlds[w].her.fuel.energy - 60.0 };
    let with = gain(&mut s);
    fine(&run(&mut s, json!([{"do": "hold"}])));
    let without = gain(&mut s);
    assert!((with - without - 10.0 * add).abs() < 0.05, "{with} {without} {add}");
}
#[test]
fn the_rules_of_what_she_carries() {
    let mut s = sim(6);
    let w = here(&s);
    let wolf = s.rules.species.iter().position(|x| x.name == "Gray wolf" || x.name == "Wolf").unwrap_or(0);
    let near = |s: &mut Sim| { let r = &s.rules; let x = &mut s.worlds[w]; let p = x.her.p; x.add(r, wolf as u8, p, r.species[wolf].base, true, 0, vec![]) };
    // Holy city: nothing near her can die.
    give(&mut s, "Holy city");
    s.step(w, 1);
    let id = near(&mut s);
    let hit = |s: &mut Sim, id: u32, n: usize| { let r = &s.rules; let x = &mut s.worlds[w]; for _ in 0..n { if let Some(i) = x.at(id) { x.hurt(r, i, 0); } } s.worlds[w].at(id).map_or(0, |i| s.worlds[w].all[i].iron) };
    assert_eq!(hit(&mut s, id, 20), 1);
    empty(&mut s);
    s.step(w, 1);
    assert_eq!(hit(&mut s, id, 1), 0);
    // Superintelligence, Star core, Dyson sphere, Time machine.
    let t = s.worlds[w].time();
    give(&mut s, "Superintelligence"); give(&mut s, "Star core"); give(&mut s, "Dyson sphere"); give(&mut s, "Time machine");
    s.step(w, 1);
    let h = &s.worlds[w].her;
    assert!(h.skilled(t) == 10.0 && h.thrift(t) == 0.0 && h.tuned(t) == 64 && h.going(t) == 2.0 * h.quick(t));
    let e = h.fuel.energy;
    s.step(w, 64 * 30);
    assert!(s.worlds[w].her.fuel.energy >= e);
    // Gaia: when one is left, two more are born.
    empty(&mut s);
    give(&mut s, "Gaia");
    let sp = s.worlds[w].all[0].sp;
    { let x = &mut s.worlds[w]; let keep = x.all.iter().position(|c| c.sp == sp).unwrap(); let id = x.all[keep].id; x.all.retain(|c| c.sp != sp || c.id == id); x.count[sp as usize] = 1; }
    s.step(w, 128);
    assert!(s.worlds[w].count[sp as usize] >= 3);
    // Titan: rock is no wall.
    empty(&mut s);
    let c = (0..s.worlds[w].grid.len()).find(|&c| s.worlds[w].grid[c] == ROCK && c > 4096 && s.worlds[w].grid[c - 4096] == 4).unwrap();
    let p = center(c);
    s.worlds[w].her.p = center(c - 4096);
    let go = json!([{"do": "move", "x": p[0].floor(), "y": p[1].floor(), "depth": p[2].floor()}]);
    assert!(run(&mut s, go.clone())[0]["ok"] == false);
    give(&mut s, "Titan");
    s.step(w, 1);
    fine(&run(&mut s, go));
    assert!(s.worlds[w].grid[cell(s.worlds[w].her.p)] == ROCK);
    empty(&mut s);
    s.step(w, 2);
    assert!(s.worlds[w].grid[cell(s.worlds[w].her.p)] < ROCK);
    // Multiverse gate: anywhere, once a minute.
    assert!(run(&mut s, json!([{"do": "travel", "world": 9}]))[0]["ok"] == false);
    give(&mut s, "Multiverse gate");
    s.step(w, 1);
    fine(&run(&mut s, json!([{"do": "travel", "world": 9, "star": 2, "body": 3}])));
    let k = here(&s);
    s.step(k, 1);
    let k = here(&s);
    assert_eq!((s.worlds[k].number, s.worlds[k].star, s.worlds[k].body), (9, 1, 3), "a world has one star, so asking for another changes nothing");
    assert!(run(&mut s, json!([{"do": "travel", "world": 1}]))[0]["ok"] == false);
}
#[test]
fn creatures_come_along_with_the_generation_ship() {
    let mut s = sim(7);
    let w = here(&s);
    give(&mut s, "Generation ship");
    let sp = s.rules.species.iter().position(|x| x.name == "Wolf" || x.name == "Gray wolf").unwrap_or(5);
    for _ in 0..3 { let r = &s.rules; let x = &mut s.worlds[w]; let p = x.her.p; x.add(r, sp as u8, p, r.species[sp].base, true, 0, vec![]); }
    let before = s.worlds[w].all.len();
    s.step(w, 1);
    let crew = s.worlds[w].her.crew.len();
    assert!(crew >= 3);
    fine(&run(&mut s, json!([{"do": "use", "item": "Generation ship", "body": 2}])));
    let k = here(&s);
    assert!(k != w && s.worlds[w].all.len() + crew <= before + 2 && matches!(s.worlds[k].her.realm, Realm::Space));
    assert!(s.worlds[k].all.len() > 40);
}
#[test]
fn the_map_goes_back_but_she_does_not() {
    let mut s = sim(8);
    let w = here(&s);
    give(&mut s, "Time machine");
    s.step(w, 64 * 61);
    let past: Vec<(u32, u8)> = { let x = &s.worlds[w]; x.all.iter().map(|c| (c.id, c.iron)).collect() };
    let lying = s.worlds[w].things.len();
    s.step(w, 64 * 59);
    // A minute later she takes something, and builds.
    let id = s.worlds[w].things.iter().find(|x| !x.1.space).unwrap().0.id;
    s.worlds[w].her.p = s.worlds[w].things.iter().find(|x| x.0.id == id).unwrap().1.p;
    fine(&run(&mut s, json!([{"do": "take", "item": id}])));
    let e = s.worlds[w].her.fuel.energy;
    let out = run(&mut s, json!([{"do": "use", "item": "Time machine"}]));
    fine(&out);
    let x = &s.worlds[w];
    assert!((x.her.fuel.energy - e).abs() < 1.0 && x.her.bag.len() == 2);
    assert_eq!(x.things.len(), lying - 1, "what she took is with her and nowhere else");
    let now: Vec<(u32, u8)> = x.all.iter().map(|c| (c.id, c.iron)).collect();
    let same = now.iter().filter(|c| past.contains(c)).count();
    assert!(same * 10 >= past.len() * 9, "{same} of {}", past.len());
    assert!(x.all.windows(2).all(|p| p[0].id < p[1].id));
    let mut n = vec![0; s.rules.species.len()];
    for c in &x.all { n[c.sp as usize] += 1 }
    assert_eq!(n, x.count);
    s.step(w, 64 * 60);
    // A map she has only just reached has nothing to go back to.
    let mut s = sim(9);
    give(&mut s, "Time machine");
    assert!(run(&mut s, json!([{"do": "use", "item": "Time machine"}]))[0]["ok"] == false);
    let _ = STATS;
}
