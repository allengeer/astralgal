//! What has weight stays on the ground, and the weaker a planet pulls the higher a jump goes.
use astralgal::{world::*, Sim};
use serde_json::{json, Value};
fn data(name: &str) -> Value { serde_json::from_str(&std::fs::read_to_string(format!("../data/{name}.json")).unwrap()).unwrap() }
fn sim() -> Sim { Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap() }
const GROUNDS: [(u32, u8, u8); 8] = [(0, 0, 0), (1, 1, 2), (2, 2, 3), (3, 3, 1), (0, 0, 8), (0, 0, 12), (4, 4, 10), (5, 5, 19)];

#[test]
fn who_flies() {
    let r = sim().rules;
    let f = |n: &str| r.flies[r.species.iter().position(|s| s.name == n).unwrap_or_else(|| panic!("{n}"))];
    for n in ["Crow", "Honeybee", "Dandelion seed", "Andean condor", "Burying beetle", "Moth", "Haze ray", "Vent lantern"] { assert!(f(n), "{n}") }
    for n in ["Wolf", "Caribou", "Oak", "Sloth", "Flying squirrel", "Ghost crab", "Scrap rover", "Humpback whale", "Kangaroo"] { assert!(!f(n), "{n}") }
}
#[test]
fn animals_with_weight_are_on_the_ground() {
    let s = sim();
    let r = &s.rules;
    for at in GROUNDS {
        let mut w = World::new(at, 7, r);
        for _ in 0..64 * 5 { w.step(r) }
        let (mut up, mut all, mut gone) = (0, 0, 0.0f32);
        let start: std::collections::BTreeMap<u32, P> = w.all.iter().map(|c| (c.id, c.p)).collect();
        for k in 0..64 * 120 {
            w.step(r);
            if k % 16 != 0 { continue }
            for c in w.all.iter().filter(|c| !c.space && c.iron > 0 && !r.flies[c.sp as usize]) {
                all += 1;
                let on = w.rests(cell(c.p), r.home[c.sp as usize] == 3);
                assert!(w.grid[cell(c.p)] < ROCK, "{} in rock at {:?} on {at:?}", r.species[c.sp as usize].name, c.p);
                if !on || c.fall != 0.0 { up += 1 }
            }
        }
        for c in w.all.iter().filter(|c| !c.space && !r.flies[c.sp as usize] && c.g.moves()) { if let Some(p) = start.get(&c.id) { gone = gone.max(line(*p, c.p)) } }
        println!("{at:?} pull {:.2} jump {:.1}: {up} of {all} off the ground, farthest gone {gone:.0}", w.pull.g, w.pull.leap);
        assert!(up * 10 < all, "{at:?}: {up} of {all} in the air");
        assert!(gone > 4.0);
    }
}
#[test]
fn she_falls_and_jumps_as_high_as_the_planet_lets_her() {
    let mut s = sim();
    let mut tops = vec![];
    for at in [(0, 0, 0), (0, 0, 8), (4, 4, 10)] {
        s.call(&json!({"op": "world", "world": at.0, "star": at.1, "body": at.2, "seed": 1})).ok();
        let r = &s.rules;
        let mut w = World::new(at, 7, r);
        w.all.clear();
        w.her.here = true;
        w.her.realm = astralgal::daughter::Realm::Map;
        // Bare ground with clear sky over it, near the middle.
        let c = (0..N * N).filter(|c| { let k = w.land(TOP * N * N + c, false); w.grid[k] == 4 && (TOP..k / N / N).all(|z| w.grid[z * N * N + c] < ROCK) }).min_by_key(|c| (c % N).abs_diff(32) + (c / N).abs_diff(32)).unwrap();
        for z in TOP..17 { if w.grid[z * N * N + c] == 3 { w.grid[z * N * N + c] = 2 } }
        let ground = center(w.land(TOP * N * N + c, false));
        w.her.p = [ground[0], ground[1], 8.5];
        let mut ticks = 0;
        while (w.her.p[2] - ground[2]).abs() > 0.001 || w.her.fall != 0.0 { w.step(r); ticks += 1; assert!(ticks < 64 * 20, "still at {:?}", w.her.p) }
        for _ in 0..64 { w.step(r) }
        assert_eq!(w.her.p[2], ground[2]);
        w.her.fuel.energy = 80.0;
        w.her.plan.push_back(json!({"do": "jump"}));
        let (mut top, mut long) = (99.0f32, 0);
        for k in 0..64 * 10 { w.step(r); top = top.min(w.her.p[2]); if w.her.p[2] < ground[2] - 0.01 { long = k } }
        println!("{at:?} pull {:.2}: up {:.2} of {:.2} cells, {:.1} s, {:?}", w.pull.g, ground[2] - top, w.pull.leap, long as f32 / 64.0, w.her.results);
        assert!((ground[2] - top - w.pull.leap.min(ground[2] - TOP as f32 - 0.05)).abs() < 0.3);
        assert!(w.her.fall == 0.0 && w.her.p[2] == ground[2]);
        tops.push(ground[2] - top);
    }
    assert!(tops[0] + 2.0 < tops[1]);
}
/// Everything that lies, floats or grows on a map can still be come by without wings.
#[test]
fn she_can_get_at_everything() {
    let mut s = sim();
    let names: Vec<(String, bool)> = data("entities")["fundamentals"].as_array().unwrap().iter().map(|x| (x["name"].as_str().unwrap().to_string(), false)).chain(data("entities")["materials"].as_array().unwrap().iter().map(|x| (x["name"].as_str().unwrap().to_string(), true))).collect();
    let _ = &mut s;
    let r = &s.rules;
    for at in GROUNDS {
        for seed in 1..4 {
            let mut w = World::new(at, seed, r);
            w.her.realm = astralgal::daughter::Realm::Map;
            w.her.here = true;
            w.her.bred.swims = true;
            for _ in 0..130 { w.step(r) }
            // Where she can get to.
            let legs = w.legs(r, None);
            let (from, ok) = (cell(w.her.p), |c: usize| w.grid[c] < ROCK);
            let (mut seen, mut q, mut next) = (vec![false; w.grid.len()], vec![from], vec![]);
            seen[from] = true;
            while let Some(c) = q.pop() { w.onward(c, legs, &ok, &mut next); for &n in &next { if !seen[n] { seen[n] = true; q.push(n) } } }
            // Some caves of a moon are shut on every side.
            let (mut open, mut q) = (vec![false; w.grid.len()], vec![from]);
            open[from] = true;
            while let Some(c) = q.pop() { w.onward(c, astralgal::weight::Legs { flies: true, ..legs }, &ok, &mut next); for &n in &next { if !open[n] { open[n] = true; q.push(n) } } }
            let near = |p: P| (0..w.grid.len()).any(|c| seen[c] && w.rests(c, true) && w.hop_to(At { space: false, p: center(c) }, At { space: false, p }) <= 1.5);
            for (t, a) in w.things.iter().filter(|x| !x.1.space) { assert!(near(a.p) || !open[cell(a.p)], "{} at {:?} on {at:?} seed {seed}", t.title(&r.kinds), a.p) }
            for p in &w.portals { if let Some(m) = p.middle() { assert!(p.cells.iter().any(|&c| (0..w.grid.len()).any(|n| seen[n] && w.rests(n, true) && line(center(n), center(c)) <= 1.5)), "portal {m:?} on {at:?}") } }
            let lost = (TOP * N * N..w.grid.len()).filter(|&c| w.grid[c] < ROCK && w.rests(c, true) && !seen[c] && open[c]).count();
            println!("{at:?} seed {seed}: {lost} of {} resting cells she cannot come to", (TOP * N * N..w.grid.len()).filter(|&c| w.grid[c] < ROCK && w.rests(c, true) && open[c]).count());
            for (n, _) in &names {
                let v = astralgal::origin::nearest(&w, r, &json!(n));
                let Ok(v) = v else { continue };
                if v["space"] == true || !v["thing"].is_null() || !v["p"].is_array() { continue }
                let p = [0, 1, 2].map(|k| v["p"][k].as_f64().unwrap() as f32);
                if v["creature"].is_null() && v["id"].is_null() { assert!((seen[cell(p)] || !open[cell(p)]) && w.rests(cell(p), true), "{n}: {v} on {at:?} seed {seed}, in {}", ZONES[w.grid[cell(p)] as usize]) }
            }
        }
    }
}
/// A Wing lifts her: she flies while it lasts, and comes down when it ends.
#[test]
fn a_wing_carries_her() {
    let mut s = sim();
    s.call(&json!({"op": "new_world", "seed": 1})).unwrap();
    let t = s.rules.kinds.new_thing("Wing").unwrap();
    let id = t.id;
    s.worlds[0].her.bag.push(t);
    s.worlds[0].her.fuel.energy = 90.0;
    let p = s.worlds[0].her.p;
    s.call(&json!({"op": "plan", "world": 0, "steps": [{"do": "use", "item": id, "action": "Lift"}, {"do": "move", "x": p[0] as u32, "y": p[1] as u32, "depth": 12}]})).unwrap();
    s.step(0, 64 * 30);
    println!("{:?}", s.worlds[0].her.results);
    assert!(s.worlds[0].her.p[2] < 13.0, "{:?}", s.worlds[0].her.p);
    s.step(0, 64 * 50);
    assert!(s.worlds[0].her.p[2] > 16.0, "{:?}", s.worlds[0].her.p);
}
