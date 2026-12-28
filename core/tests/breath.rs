//! Breath, sinking, and what a body leaves.
use astralgal::{breath, daughter::Realm, world::*, Sim};
use serde_json::{json, Value};
fn data(name: &str) -> Value { serde_json::from_str(&std::fs::read_to_string(format!("../data/{name}.json")).unwrap()).unwrap() }
fn sim(number: u32, body: u8) -> Sim {
    let mut s = Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap();
    s.call(&json!({"op": "new_world", "seed": number + 1, "number": number, "body": body})).unwrap();
    s
}
fn deep(s: &Sim) -> P {
    // Open sea, a few cells under the surface.
    let w = &s.worlds[0];
    center((20 * N * N..21 * N * N).filter(|&c| w.grid[c] == 6 && w.under(center(c), 2) && w.watery(c + N * N)).min_by(|&a, &b| line(center(a), w.shore).total_cmp(&line(center(b), w.shore))).unwrap())
}
#[test]
fn she_starts_dry_and_every_kind_has_lungs() {
    for (n, b) in [(0, 0), (1, 1), (2, 2), (3, 3), (0, 1), (5, 0), (0, 8)] {
        let mut s = sim(n, b);
        s.step(0, 64 * 90);
        let w = &s.worlds[0];
        assert!(!w.watery(cell(w.her.p)) && w.her.gasped == 0.0, "{n} {b} {:?}", w.her.p);
    }
    let s = sim(0, 0);
    assert_eq!(s.rules.breath.kinds.len(), s.rules.species.len());
    assert!(s.rules.breath.leaves.iter().all(|l| !l.is_empty()));
}
#[test]
fn she_sinks_and_comes_back_where_she_went_in() {
    let mut s = sim(0, 0);
    s.step(0, 32);
    let from = s.worlds[0].her.p;
    let t = s.rules.kinds.new_thing("Wing").unwrap();
    s.worlds[0].her.bag.push(t);
    let p = deep(&s);
    s.worlds[0].her.p = p;
    s.step(0, 64 * 6);
    let w = &s.worlds[0];
    assert!((w.her.p[2] - p[2] - 3.0).abs() < 0.6 || !w.watery(cell(w.her.p) + N * N), "{p:?} {:?}", w.her.p);
    let b = breath::show(w, &s.rules);
    assert!(b["breaths"].as_f64().unwrap() < 12.0 && b["under_water"] == true, "{b}");
    s.step(0, 64 * 55);
    let w = &s.worlds[0];
    assert!(line(w.her.p, from) < 0.1 && w.her.gasped > 0.0 && w.her.bag.len() == 1 && w.her.realm == Realm::Map, "{from:?} {:?}", w.her.p);
    assert_eq!(breath::show(w, &s.rules)["breaths"], 12.0);
}
#[test]
fn swimming_up_fills_her_lungs_and_scuba_needs_none() {
    let mut s = sim(0, 0);
    let p = deep(&s);
    s.worlds[0].her.p = p;
    s.step(0, 64 * 30);
    assert!(s.worlds[0].her.spent > 25.0);
    s.worlds[0].her.drive = [0.0, 0.0, -1.0];
    s.step(0, 64 * 40);
    assert!(s.worlds[0].her.spent == 0.0 && s.worlds[0].her.gasped == 0.0, "{} {:?}", s.worlds[0].her.spent, s.worlds[0].her.p);
    let mut s = sim(0, 0);
    let rubber = s.rules.matter.all.iter().position(|m| m.name == "Living rubber").unwrap() as u8;
    s.worlds[0].her.stuff.push((rubber, 2));
    for n in ["Breath", "Breath", "Breath", "Weight"] { let t = s.rules.kinds.new_thing(n).unwrap(); s.worlds[0].her.bag.push(t) }
    s.worlds[0].her.fuel.energy = 90.0;
    s.call(&json!({"op": "plan", "world": 0, "steps": [{"do": "build", "name": "SCUBA"}]})).unwrap();
    s.step(0, 64 * 22);
    assert!(breath::geared(&s.worlds[0], &s.rules), "{:?}", s.worlds[0].her.results);
    let p = deep(&s);
    s.worlds[0].her.p = p;
    s.step(0, 64 * 100);
    assert!(s.worlds[0].her.gasped == 0.0 && s.worlds[0].her.spent == 0.0 && s.worlds[0].her.p[2] > p[2] + 0.5);
}
#[test]
fn an_animal_that_cannot_breathe_dies_and_leaves_its_bones() {
    let mut s = sim(0, 0);
    let wolf = s.rules.species.iter().position(|x| x.name == "Elephant" || x.name == "Caribou").unwrap();
    let k = (0..s.rules.species.len()).find(|&k| s.worlds[0].lives(k as u8) && s.rules.breath.kinds[k].air && !s.rules.breath.kinds[k].water && s.rules.home[k] == 4).unwrap_or(wolf);
    let p = deep(&s);
    let i = s.worlds[0].all.iter().position(|c| c.sp as usize == k).unwrap();
    let id = s.worlds[0].all[i].id;
    s.worlds[0].her.p = p;
    s.call(&json!({"op": "become", "world": 0, "id": id})).ok();
    s.worlds[0].all[i].p = p;
    s.worlds[0].her.body = Some(id);
    s.worlds[0].all[i].hers = true;
    let secs = s.rules.breath.kinds[k].seconds;
    let rules = s.rules.breath.leaves[k].iter().map(|x| x.1 as usize).sum::<usize>();
    s.step(0, 64 * (secs as u32 + 2));
    let w = &s.worlds[0];
    assert!(w.at(id).is_none() && w.her.body.is_none() && w.her.gasped > 0.0 && !w.watery(cell(w.her.p)), "{:?}", w.her.p);
    let near = |a: P| (a[0] - p[0]).hypot(a[1] - p[1]) < 3.0;
    let lie = w.piles.iter().filter(|x| x.gone > 0.0 && near(x.at.p)).map(|x| x.n as usize).sum::<usize>() + w.things.iter().filter(|x| w.fading.contains_key(&x.0.id) && near(x.1.p)).count();
    assert!(lie >= rules && rules > 0, "{lie} of {rules}");
    s.step(0, 64 * 610);
    assert!(s.worlds[0].piles.iter().all(|x| x.gone == 0.0 || x.gone > s.worlds[0].time() - 1.0));
}
#[test]
fn whales_come_up_and_nobody_drowns_by_itself() {
    let all: Vec<_> = [(0u32, 0u8), (1, 1), (2, 2), (3, 3), (0, 1), (0, 2), (4, 0)].into_iter().map(|(n, b)| std::thread::spawn(move || {
        let mut s = sim(n, b);
        let (mut most, mut said) = (std::collections::BTreeMap::<String, (f32, P, P)>::new(), std::collections::BTreeSet::new());
        for _ in 0..20 * 6 {
            s.step(0, 64 * 10);
            let w = &s.worlds[0];
            for c in w.all.iter().filter(|c| c.spent > 0.0) {
                let l = s.rules.breath.kinds[c.sp as usize];
                let e = most.entry(s.rules.species[c.sp as usize].name.clone()).or_insert((0.0, c.p, c.v));
                if c.spent / l.seconds > e.0 { *e = (c.spent / l.seconds, c.p, c.v) }
            }
            for e in &w.events { let x = e.to_string(); if x.contains("ran out of breath") { said.insert(x); } }
        }
        let w = &s.worlds[0];
        println!("{n} {b}: {} piles, {} things of bodies, {most:?} {said:?}", w.piles.len(), w.fading.len());
        assert!(w.piles.iter().filter(|p| p.gone > 0.0).count() <= 170 && w.fading.len() <= 200);
        said.len()
    })).collect();
    let drowned: usize = all.into_iter().map(|t| t.join().unwrap()).sum();
    assert!(drowned <= 2, "{drowned}");
}
