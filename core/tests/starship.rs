//! One star for each world, ships, journeys, gas giants, moons without air and the suit.
use astralgal::{daughter::Realm, system, world::*, Sim};
use serde_json::{json, Value};

fn data(n: &str) -> Value { serde_json::from_str(&std::fs::read_to_string(format!("../data/{n}.json")).unwrap()).unwrap() }
fn sim() -> Sim { Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap() }
fn begin(number: u32, body: u8, seed: u64) -> Sim { let mut s = sim(); s.call(&json!({"op": "new_world", "seed": seed, "number": number, "body": body})).unwrap(); s }
fn here(s: &Sim) -> usize { s.worlds.iter().position(|w| w.her.here).unwrap() }
fn run(s: &mut Sim, steps: Value) -> Vec<Value> {
    let w = here(s);
    s.call(&json!({"op": "plan", "world": w, "steps": steps})).unwrap();
    for _ in 0..64 * 1500 { let w = here(s); s.step(w, 1); if !s.worlds[here(s)].her.busy() { break } }
    s.worlds[here(s)].her.results.clone()
}
fn give(s: &mut Sim, n: &str) { let t = s.rules.kinds.new_thing(n).unwrap_or_else(|| panic!("no {n}")); let w = here(s); s.worlds[w].her.bag.push(t) }
fn stuff(s: &mut Sim, n: &str, k: u32) { let m = s.rules.matter.find(&json!(n)).unwrap(); let w = here(s); s.worlds[w].her.stuff.push((m, k as _)) }
fn high(s: &mut Sim) {
    let h = here(s);
    let w = &mut s.worlds[h];
    let c = (0..w.grid.len()).find(|&c| c / 4096 == 8 && w.grid[c] < ROCK).unwrap();
    (w.her.p, w.her.over) = (center(c), center(c));
}
fn fly(s: &mut Sim) { give(s, "Star ship"); high(s); let r = run(s, json!([{"do": "enter", "place": "Space"}])); assert!(r[0]["ok"] == true, "{r:?}") }
fn suit(s: &mut Sim) {
    for (n, k) in [("Living rubber", 2), ("Sun glass", 1), ("Air moss", 2), ("Frost wool", 2)] { stuff(s, n, k) }
    let r = run(s, json!([{"do": "build", "name": "Space suit"}]));
    assert!(r[0]["ok"] == true, "{r:?}");
}
fn told(r: &[Value]) -> String { r.iter().map(|x| x["text"].as_str().unwrap_or("").to_string()).collect::<Vec<_>>().join(" | ") }

#[test]
fn a_world_has_one_star_with_the_planets_as_the_design_says() {
    let s = sim();
    let r = &s.rules;
    assert_eq!((r.bodies, r.systems.styles.len()), (20, 12));
    assert_eq!(r.systems.styles.iter().filter(|x| x.air).count(), 4);
    for star in 0..8 {
        for b in 0..20u8 {
            let x = r.systems.body(star, b);
            assert_eq!(x.sort, if b < 4 { system::Sort::Rocky } else if b < 8 { system::Sort::Gas } else { system::Sort::Moon });
            assert_eq!(x.orbits.is_some(), b >= 8);
            assert_eq!(r.systems.style(star, b).map(|x| x.air), if b < 4 { Some(true) } else if b < 8 { None } else { Some(false) });
        }
        let mut air: Vec<&str> = (0..4).map(|b| r.systems.style(star, b).unwrap().name.as_str()).collect();
        air.sort();
        assert_eq!(air, ["Amber dunes", "Drowned forest", "Green shores", "White taiga"], "star {star}: all that the suit needs");
    }
    for n in [0, 3, 8, 21] { let s = begin(n, 0, 1); assert_eq!(s.worlds[0].star as u32, n % 8) }
}
#[test]
fn no_way_leads_into_space_without_a_ship() {
    // By the sky.
    let mut s = begin(0, 0, 1);
    high(&mut s);
    let r = run(&mut s, json!([{"do": "enter", "place": "Space"}]));
    assert!(r[0]["ok"] == false && told(&r).contains("without a ship"), "{r:?}");
    // By the keys.
    let h = here(&s);
    s.worlds[h].her.drive = [0.0, 0.0, -1.0];
    s.step(h, 64 * 10);
    assert!(s.worlds[h].her.realm == Realm::Map && s.worlds[h].her.p[2] >= 8.0);
    let f = s.call(&json!({"op": "notice", "world": h})).unwrap();
    assert_eq!(f["stopped"], "needs_ship");
    s.worlds[h].her.drive = [0.0; 3];
    // By every object that could take her there.
    let names: Vec<String> = s.rules.kinds.base.iter().chain(&s.rules.kinds.made).filter(|k| k.ship == 0.0 && k.action.effects.iter().any(|e| ["warp", "swap", "new_world"].iter().any(|d| e["do"] == *d))).map(|k| k.name.clone()).collect();
    assert!(names.len() > 5);
    for n in names {
        let mut s = begin(0, 0, 1);
        give(&mut s, &n);
        let h = here(&s);
        s.worlds[h].her.visited.push((0, 0, 1));
        for body in [1, 5, 8] {
            run(&mut s, json!([{"do": "use", "item": n, "body": body}, {"do": "wait", "seconds": 0.2}]));
            let w = &s.worlds[here(&s)];
            assert!(w.her.realm != Realm::Space, "{n} took her into Space");
            assert!(w.her.realm != Realm::Map || (w.firm && !w.airless), "{n} put her on body {}", w.body);
        }
    }
    // By a door: without a ship it opens on a shore.
    for _ in 0..12 {
        let mut s = begin(0, 0, 1);
        s.worlds[0].her.set(&json!({"channels": 64, "speed": 8}));
        let r = run(&mut s, json!([{"do": "enter", "place": "Sleep"}, {"do": "seek"}]));
        let r = run(&mut s, json!([{"do": "steer", "address": r[1]["data"]["address"]}, {"do": "open"}]));
        assert!(r[1]["ok"] == true, "{r:?}");
        let w = &s.worlds[here(&s)];
        assert!(w.her.realm == Realm::Map && w.firm && !w.airless, "{:?}", w.her.realm);
    }
}
#[test]
fn what_the_first_ship_needs_lies_on_every_planet_with_air() {
    for seed in 1..6 { for (n, body) in [(0, 0), (0, 1), (0, 2), (0, 3), (3, 0), (5, 2)] {
        let s = begin(n, body, seed);
        let w = &s.worlds[0];
        for part in ["Fallen star", "Goal"] {
            let (_, at) = w.things.iter().find(|x| x.0.title(&s.rules.kinds) == part).unwrap_or_else(|| panic!("no {part} on body {body} of world {n}"));
            assert!(!at.space && w.grid[cell(at.p)] < ROCK, "{part}");
        }
    } }
    // And she can fetch and join them herself.
    let mut s = begin(0, 0, 3);
    let h = here(&s);
    for part in ["Fallen star", "Goal"] {
        let at = s.worlds[h].things.iter().find(|x| x.0.title(&s.rules.kinds) == part).unwrap().1.p;
        s.worlds[h].her.fuel.energy = 100.0;
        let r = run(&mut s, json!([{"do": "move", "x": at[0].floor(), "y": at[1].floor(), "depth": at[2].floor()}, {"do": "take", "item": part}]));
        assert!(r.iter().all(|x| x["ok"] == true), "{part}: {r:?}");
    }
    let r = run(&mut s, json!([{"do": "build", "parts": ["Fallen star", "Goal"]}, {"do": "use", "item": "Star ship"}]));
    assert!(r.iter().all(|x| x["ok"] == true) && s.worlds[h].her.realm == Realm::Space, "{r:?}");
}
#[test]
fn a_journey_takes_the_time_of_the_ship() {
    let mut took = vec![];
    for name in ["Star ship", "Sun sailer", "Iron comet", "Moonrunner", "Dream clipper"] {
        let mut s = begin(0, 0, 1);
        fly(&mut s);
        if name != "Star ship" {
            let e = data("entities");
            let needs = e["ships"].as_array().unwrap().iter().find(|x| x["name"] == name).unwrap()["needs"].clone();
            for (k, n) in needs.as_object().unwrap() { if s.rules.matter.find(&json!(k)).is_some() { stuff(&mut s, k, n.as_u64().unwrap() as u32) } else if k != "Star ship" {
                if s.rules.kinds.new_thing(k).is_some() { give(&mut s, k) } else { // an earlier ship
                    let mut chain = vec![k.clone()];
                    while let Some(x) = e["ships"].as_array().unwrap().iter().find(|x| x["name"] == *chain.last().unwrap()) { match x["needs"].as_object().unwrap().keys().find(|k| e["ships"].as_array().unwrap().iter().any(|y| y["name"] == **k)) { Some(k) => chain.push(k.clone()), None => break } }
                    for c in chain.iter().rev() {
                        let x = e["ships"].as_array().unwrap().iter().find(|x| x["name"] == *c).unwrap();
                        for (k, n) in x["needs"].as_object().unwrap() { if s.rules.matter.find(&json!(k)).is_some() { stuff(&mut s, k, n.as_u64().unwrap() as u32) } else if s.rules.kinds.new_thing(k).is_some() && k != "Star ship" { give(&mut s, k) } }
                        let h = here(&s); s.worlds[h].her.fuel.energy = 100.0;
                        let r = run(&mut s, json!([{"do": "build", "name": c}]));
                        assert!(r[0]["ok"] == true, "{c}: {r:?}");
                    }
                }
            } }
            let h = here(&s); s.worlds[h].her.fuel.energy = 100.0;
            let r = run(&mut s, json!([{"do": "build", "name": name}]));
            assert!(r[0]["ok"] == true, "{name}: {r:?}");
        }
        let h = here(&s);
        let show = s.call(&json!({"op": "system", "world": h})).unwrap();
        assert_eq!((show["carries_ship"].as_str(), show["bodies"].as_array().unwrap().len()), (Some(name), 20));
        let speed = show["speed"].as_f64().unwrap();
        let want = show["bodies"][2]["trip"].as_f64().unwrap();
        let t = s.worlds[h].time();
        let w = h;
        s.call(&json!({"op": "plan", "world": w, "steps": [{"do": "move", "body": 2}]})).unwrap();
        s.step(w, 64 * 3);
        // On the way she is nowhere, and says so.
        let w = here(&s);
        assert!(s.worlds[w].her.trip.is_some() && s.worlds[w].her.at().is_none());
        let on = s.call(&json!({"op": "system", "world": w})).unwrap();
        assert!(on["ship"]["to"] == 2 && on["ship"]["part"].as_f64().unwrap() > 0.0 && on["ship"]["name"] == name, "{}", on["ship"]);
        let mut n = 3 * 64;
        while s.worlds[here(&s)].her.busy() { let w = here(&s); s.step(w, 1); n += 1; assert!(n < 64 * 1500) }
        let k = here(&s);
        assert_eq!((s.worlds[k].body, s.worlds[k].her.realm), (2, Realm::Space));
        assert!((n as f64 / 64.0 - want).abs() < want * 0.1 + 8.0, "{name}: {} s, told {want}", n as f64 / 64.0);
        assert!(want >= 5.0);
        took.push((speed, want));
        let _ = t;
    }
    assert_eq!(took.iter().map(|x| x.0).collect::<Vec<_>>(), [1.0, 2.0, 4.0, 8.0, 16.0]);
    assert!(took.windows(2).all(|p| p[1].1 < p[0].1), "{took:?}");
}
#[test]
fn a_gas_giant_has_only_orbits() {
    let mut s = begin(0, 5, 1);
    fly_there(&mut s);
    let h = here(&s);
    let w = &s.worlds[h];
    assert!(!w.firm && w.portals.is_empty() && w.all.iter().all(|c| c.space));
    let r = run(&mut s, json!([{"do": "move", "height": 0}]));
    assert!(r.last().unwrap()["ok"] == false && told(&r).contains("gas giant"), "{r:?}");
    let r = run(&mut s, json!([{"do": "speed", "speed": 1}, {"do": "wait", "seconds": 60}]));
    let w = &s.worlds[here(&s)];
    assert!(w.her.realm == Realm::Space && w.her.p[2] >= 4.0, "{} {r:?}", w.her.p[2]);
}
/// Into the orbit of the body whose map she would begin on.
fn fly_there(s: &mut Sim) {
    give(s, "Star ship");
    let h = here(s);
    let w = &mut s.worlds[h];
    (w.her.realm, w.her.p, w.her.orbit) = (Realm::Space, [w.star as f32, w.body as f32, 16.0], steady(16.0));
}
#[test]
fn a_moon_needs_the_suit_and_can_be_walked() {
    for body in 8..20u8 {
        let mut s = begin(1, body, 7);
        fly_there(&mut s);
        let r = run(&mut s, json!([{"do": "move", "height": 0}]));
        assert!(r.last().unwrap()["ok"] == false && told(&r).contains("Space suit"), "{r:?}");
        assert!(s.worlds[here(&s)].her.realm == Realm::Space);
        suit(&mut s);
        let r = run(&mut s, json!([{"do": "move", "height": 0}]));
        let h = here(&s);
        assert!(s.worlds[h].her.realm == Realm::Map, "body {body}: {r:?}");
        let w = &s.worlds[h];
        assert!(w.airless && !w.grid.iter().any(|&z| z == 5 || z == 6), "body {body} has a sea");
        assert!(w.portals.iter().any(|p| p.zone == 4), "body {body}: no portal on the ground");
        let (level, open) = (w.her.p[2], w.shore);
        assert!(w.grid[cell(open)] < ROCK, "{level}");
        // Aliens and robots live there and nothing of the planets.
        for c in w.all.iter().filter(|c| !c.space) { assert!(c.sp as usize >= 75, "{}", s.rules.species[c.sp as usize].name) }
        assert!(w.all.iter().filter(|c| !c.space).count() > 20);
        // The subsurface and the deep can be reached from the surface.
        let mut seen = vec![false; w.grid.len()];
        let mut todo = vec![cell(open)];
        seen[cell(open)] = true;
        while let Some(c) = todo.pop() {
            let (x, y, z) = (c % N, c / N % N, c / N / N);
            for q in [(x > 0).then(|| c - 1), (x + 1 < N).then(|| c + 1), (y > 0).then(|| c - N), (y + 1 < N).then(|| c + N), (z > 8).then(|| c - N * N), (z < 31).then(|| c + N * N)].into_iter().flatten() { if !seen[q] && w.grid[q] < ROCK { seen[q] = true; todo.push(q) } }
        }
        let names: std::collections::BTreeSet<&str> = (0..seen.len()).filter(|&c| seen[c]).map(|c| w.called(&s.rules, At { space: false, p: center(c) })).collect();
        for n in ["Sky", "Surface", "Subsurface", "Deep"] { assert!(names.contains(n), "body {body}: no way to {n}, only {names:?}") }
        let part = seen.iter().enumerate().filter(|(c, x)| **x && w.grid[*c] == 7).count() as f32 / w.grid.iter().filter(|z| **z == 7).count() as f32;
        assert!(part > 0.3, "body {body}: {part} of the deep can be reached");
        // She cannot put her suit or, in Space, her only ship down.
        let r = run(&mut s, json!([{"do": "put", "item": "Space suit"}]));
        assert!(r[0]["ok"] == false, "{r:?}");
        let l = s.call(&json!({"op": "look", "world": here(&s)})).unwrap();
        assert!(["Sky", "Surface"].contains(&l["zone"].as_str().unwrap()), "{}", l["zone"]);
        assert!(l["nearest_cell_of_each_zone"]["Subsurface"].is_object() && l["star_system"]["space_suit"] == true);
        // It lives on for ten minutes, and comes back from a save as it was.
        let h = here(&s);
        s.step(h, 64 * 600);
        let w = &s.worlds[h];
        assert!(w.all.iter().filter(|c| !c.space).count() > 10, "body {body}: {}", w.all.len());
        let text = s.call(&json!({"op": "keep_map", "world": h})).unwrap();
        let x = astralgal::keep::open(text.as_str().unwrap(), &s.rules).unwrap();
        assert!(x.grid == s.worlds[h].grid && x.all.len() == s.worlds[h].all.len());
    }
}
#[test]
fn the_parts_of_the_suit_are_spread_over_the_planets_with_air() {
    let mut where_ = vec![];
    for (part, style) in [("Living rubber", "Green shores"), ("Sun glass", "Amber dunes"), ("Air moss", "Drowned forest"), ("Frost wool", "White taiga")] {
        for body in 0..4u8 {
            let mut s = begin(2, body, 5);
            give(&mut s, "Star ship");
            let there = s.rules.systems.style(2, body).unwrap().name == style;
            let q = s.call(&json!({"op": "source", "world": 0, "name": part}));
            let found = q.as_ref().is_ok_and(|q| q["p"].is_array());
            assert_eq!(found, there, "{part} on body {body}: {q:?}");
            if there {
                where_.push(body);
                let q = q.unwrap();
                s.worlds[0].her.p = [0, 1, 2].map(|k| q["p"][k].as_f64().unwrap() as f32);
                let r = run(&mut s, json!([{"do": "gather", "item": part, "portions": 1}]));
                assert!(r[0]["ok"] == true, "{part}: {r:?}");
            }
        }
    }
    where_.sort();
    assert_eq!(where_, [0, 1, 2, 3]);
}
#[test]
fn an_older_game_goes_on() {
    // One that was left on ground that is a gas giant now, one on a moonless body with air, and one in Space without a ship.
    for (body, realm, want) in [(5u8, "Map", Realm::Space), (2, "Map", Realm::Map), (0, "Space", Realm::Space)] {
        let mut s = begin(0, body.min(3), 9);
        if realm == "Space" { s.worlds[0].her.realm = Realm::Space; s.worlds[0].her.p = [0.0, body as f32, 9.0]; s.worlds[0].her.orbit = steady(9.0) }
        let map: Value = serde_json::from_str(s.call(&json!({"op": "keep_map", "world": 0})).unwrap().as_str().unwrap()).unwrap();
        let mut her: Value = serde_json::from_str(s.call(&json!({"op": "keep_her", "world": 0})).unwrap().as_str().unwrap()).unwrap();
        her["place"][2] = json!(body);
        let mut t = begin(3, 0, 1);
        t.call(&json!({"op": "shelve", "maps": [map.to_string()]})).unwrap();
        t.call(&json!({"op": "wake", "her": her.to_string()})).unwrap();
        let w = &t.worlds[here(&t)];
        assert_eq!((w.body, w.her.realm), (body, want));
        assert_eq!(system::ship(w, &t.rules).is_some(), body == 5, "a ship is lent only to one who would be stuck");
        // She can come down from where she is, or go on.
        let h = here(&t);
        t.step(h, 64 * 5);
        if realm == "Space" { let r = run(&mut t, json!([{"do": "move", "height": 0}])); assert!(r[0]["ok"] == true, "{r:?}") }
        if body == 5 { let r = run(&mut t, json!([{"do": "move", "body": 1}, {"do": "move", "height": 0}])); assert!(r.iter().all(|x| x["ok"] == true), "{r:?}") }
        assert!(t.worlds[here(&t)].her.realm == Realm::Map);
    }
}
#[test]
fn sound_does_not_cross_ground_without_air() {
    let s = begin(1, 8, 7);
    let w = &s.worlds[0];
    let deaf = !s.rules.systems.style(1, 8).unwrap().sound;
    let c = (0..w.grid.len()).find(|&c| c % N < 50 && (0..6).all(|k| w.outside(center(c + k)))).unwrap();
    let h = astralgal::sound::heard(w, &s.rules, 70.0, center(c), center(c + 5));
    assert_eq!(h.iter().any(|x| x[4] == false), !deaf, "{h:?}");
}
