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
    s.worlds[0].her.bred.swims = true;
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

#[test]
fn without_the_gene_she_walks_on_the_floor() {
    let mut s = sim(0, 0);
    let w = &mut s.worlds[0];
    let all: Vec<usize> = (20 * N * N..21 * N * N).filter(|&c| w.deep(c) && !w.holdable(c)).collect();
    let p = center(all[all.len() / 2]);
    w.her.p = p;
    w.her.drive = [0.0, 0.0, -1.0];
    s.step(0, 64 * 4);
    assert!(s.worlds[0].her.p[2] > p[2] + 1.0, "she went up: {p:?} {:?}", s.worlds[0].her.p);
    // On land she keeps out of deep water, and is told why there is no way.
    let mut s = sim(0, 0);
    let seen = astralgal::daughter::reached(&s.worlds[0], &s.rules, false);
    let deep_ones = |s: &Sim, seen: &[bool]| (0..seen.len()).filter(|&c| seen[c] && s.worlds[0].deep(c)).count();
    assert_eq!(deep_ones(&s, &seen), 0);
    assert!(seen.iter().filter(|x| **x).count() > 2000);
    s.worlds[0].her.bred.swims = true;
    let seen = astralgal::daughter::reached(&s.worlds[0], &s.rules, false);
    assert!(deep_ones(&s, &seen) > 500);
}
#[test]
fn she_floats_crosses_and_dives_for_one_breath() {
    let mut s = sim(0, 0);
    let p = deep(&s);
    let w = &mut s.worlds[0];
    (w.her.p, w.her.bred.swims) = (p, true);
    s.step(0, 64 * 12);
    let q = s.worlds[0].her.p;
    assert!(!s.worlds[0].under(q, 1) && s.worlds[0].watery(cell(q)) && s.worlds[0].her.spent == 0.0, "{p:?} {q:?}");
    s.step(0, 64 * 20);
    assert_eq!(s.worlds[0].her.p, q);
    // Along the surface, at 0.7 of her walk.
    let go = |s: &mut Sim, d: P| { let a = s.worlds[0].her.p; s.worlds[0].her.drive = d; s.step(0, 64); line(a, s.worlds[0].her.p) };
    let far = [[1.0, 0.0, 0.0], [-1.0, 0.0, 0.0], [0.0, 1.0, 0.0]].map(|d| go(&mut s, d)).into_iter().fold(0.0, f32::max);
    let walk = s.worlds[0].her.going(s.worlds[0].time()) * s.rules.guess("her_cells_per_speed");
    assert!((far / walk - 0.7).abs() < 0.1, "{far} {walk}");
    // Held down she stays; let go under water she comes up in time by herself, and never runs out.
    s.worlds[0].her.drive = [0.0, 0.0, 1.0];
    s.step(0, 64 * 8);
    assert!(s.worlds[0].her.spent > 3.0);
    s.worlds[0].her.drive = [0.01, 0.0, 0.0]; // hardly anything, so that she is not idle
    let mut turned = false;
    for _ in 0..70 { s.step(0, 64); turned |= s.worlds[0].her.for_air }
    assert!(turned && s.worlds[0].her.gasped == 0.0, "{}", s.worlds[0].her.spent);
}
#[test]
fn a_swimmer_dives_for_something_and_is_refused_what_is_too_deep() {
    let mut s = sim(0, 0);
    s.step(0, 32);
    let p = deep(&s);
    let w = &mut s.worlds[0];
    w.her.bred.swims = true;
    let f = [p[0], p[1], 23.5];
    s.call(&json!({"op": "plan", "world": 0, "steps": [{"do": "move", "x": f[0].floor(), "y": f[1].floor(), "depth": f[2].floor()}]})).unwrap();
    let mut near = f32::INFINITY;
    for _ in 0..200 { s.step(0, 64); near = near.min(line(s.worlds[0].her.p, f)); if !s.worlds[0].her.results.is_empty() { break } }
    let w = &s.worlds[0];
    assert!(near < 0.5 && w.her.gasped == 0.0, "{near} {f:?} {:?} {:?}", w.her.p, w.her.results);
    s.call(&json!({"op": "plan", "world": 0, "steps": [{"do": "move", "x": f[0].floor(), "y": f[1].floor(), "depth": 31}]})).unwrap();
    s.step(0, 64);
    assert!(s.worlds[0].her.results.last().unwrap()["text"].as_str().unwrap().contains("one breath"));
}
#[test]
fn she_can_climb_out_of_the_sea() {
    // The sides of the sea are steep. With air for it she walks along the floor and climbs out.
    let mut out = 0;
    for n in 0..4 {
        let mut s = sim(n, n as u8);
        s.step(0, 32);
        let w = &s.worlds[0];
        let floor: Vec<usize> = ((D - 1) * N * N..w.grid.len()).filter(|&c| w.grid[c] < ROCK && w.deep(c)).collect();
        let Some(&c) = floor.iter().min_by(|&&a, &&b| line(center(a), w.her.p).total_cmp(&line(center(b), w.her.p))) else { continue };
        s.worlds[0].her.p = center(c);
        let seen = astralgal::daughter::reached(&s.worlds[0], &s.rules, false);
        out += (0..seen.len()).any(|c| seen[c] && !s.worlds[0].watery(c)) as u32;
    }
    assert!(out >= 2, "{out}");
    let mut s = sim(0, 0);
    let dry = s.worlds[0].her.p;
    let w = &mut s.worlds[0];
    let c = ((D - 1) * N * N..w.grid.len()).filter(|&c| w.deep(c)).min_by(|&a, &b| line(center(a), dry).total_cmp(&line(center(b), dry))).unwrap();
    w.her.p = center(c);
    s.rules.breath.hers.seconds = 1e9;
    s.call(&json!({"op": "plan", "world": 0, "steps": [{"do": "move", "x": dry[0].floor(), "y": dry[1].floor(), "depth": dry[2].floor()}]})).unwrap();
    for _ in 0..200 { s.step(0, 64); if !s.worlds[0].her.results.is_empty() { break } }
    assert!(line(s.worlds[0].her.p, dry) < 1.0, "{dry:?} {:?} {:?}", s.worlds[0].her.p, s.worlds[0].her.results);
}
