//! Entities: seeding, carrying, using, wearing out, building.
use astralgal::{daughter::Realm, world::*, Sim};
use serde_json::{json, Value};

fn data(n: &str) -> Value {
    serde_json::from_str(&std::fs::read_to_string(format!("{}/../data/{n}.json", env!("CARGO_MANIFEST_DIR"))).unwrap()).unwrap()
}
fn sim(seed: u64) -> Sim {
    let mut s = Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap();
    s.call(&json!({"op": "new_world", "seed": seed})).unwrap();
    s
}
fn here(s: &Sim) -> usize {
    s.worlds.iter().position(|w| w.her.here).unwrap()
}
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
fn give(s: &mut Sim, n: &str) {
    let t = s.rules.kinds.new_thing(n).unwrap();
    let w = here(s);
    s.worlds[w].her.bag.push(t);
}
/// Stand her in a zone: Land, or high enough to enter Space.
fn put_in(s: &mut Sim, zone: u8) {
    let h = here(s);
    let w = &mut s.worlds[h];
    let c = if zone == 0 { (0..w.grid.len()).find(|&c| c / 4096 == 8 && w.grid[c] < ROCK) } else { (0..w.grid.len()).find(|&c| w.grid[c] == zone) }.unwrap();
    w.her.p = center(c);
    w.her.over = w.her.p;
}
fn space(s: &mut Sim) {
    let h = here(s);
    if !s.worlds[h].her.bag.iter().any(|t| t.title(&s.rules.kinds) == "Star ship") { give(s, "Star ship") }
    put_in(s, 0);
    let out = run(s, json!([{"do": "enter", "place": "Space"}]));
    assert!(out[0]["ok"] == true, "{out:?}");
    assert!(matches!(s.worlds[here(s)].her.realm, Realm::Space), "{out:?}");
}
/// Put creatures beside her: a pair of wolves, a rabbit-sized plant eater and so on, whatever fits here.
fn company(s: &mut Sim) {
    let w = here(s);
    let r = &s.rules;
    let w = &mut s.worlds[w];
    let Some(at) = w.her.at() else { return };
    let z = w.zone(at);
    for k in (0..r.species.len()).filter(|&k| r.home[k] == z) {
        for male in [true, false] {
            w.add(r, k as u8, at.p, r.species[k].base, male, 0, vec![]);
        }
    }
}
fn body(s: &mut Sim) {
    let w = here(s);
    let r = &s.rules;
    let w = &mut s.worlds[w];
    let at = w.her.at().unwrap();
    let k = (0..w.all.len()).filter(|&i| !w.all[i].space && w.zone(w.all[i].at()) == 4 && w.all[i].g.moves()).next().unwrap();
    let _ = (at, r);
    let id = w.all[k].id;
    w.her.body = Some(id);
    w.all[k].hers = true;
}

#[test]
fn every_map_has_one_of_each_random_fundamental_in_its_places() {
    for seed in 1..20 {
        let s = sim(seed);
        let w = &s.worlds[here(&s)];
        let mut got: Vec<u8> = w.things.iter().map(|t| t.0.parts[0].f).collect();
        got.sort();
        let want: Vec<u8> = (0..64).filter(|&f| !s.rules.origins.base[f as usize].collected).collect();
        assert_eq!((got.len(), &got), (36, &want));
        for (t, at) in &w.things {
            let o = &s.rules.origins.base[t.parts[0].f as usize];
            assert!(t.wild && if at.space { let h = o.heights.unwrap(); (h[0]..=h[1]).contains(&at.p[2]) } else { astralgal::origin::fits(w, o, cell(at.p)) }, "{}", t.title(&s.rules.kinds));
        }
        for (m, o) in s.rules.origins.stuff.iter().enumerate().filter(|(_, o)| !o.collected && !o.cells.is_empty()) {
            let here = o.style.is_none() || o.style.as_deref() == s.rules.systems.style(w.star, w.body).filter(|_| w.styled).map(|x| x.name.as_str());
            assert_eq!(w.patches.iter().filter(|p| p.m as usize == m && astralgal::origin::fits(w, o, p.cell)).count(), if here { 6 } else { 0 }, "{}", o.text);
        }
    }
}

#[test]
fn every_collected_fundamental_has_a_source_she_can_stand_at() {
    let names: Vec<(u8, String)> = { let s = sim(4); (0..64).filter(|&f| s.rules.origins.base[f as usize].collected).map(|f| (f, s.rules.kinds.base[f as usize].name.clone())).collect() };
    assert_eq!(names.len(), 28);
    for (f, n) in names {
        let mut s = sim(4);
        let h = here(&s);
        s.worlds[h].her.bred.swims = true;
        if let Some(k) = s.rules.origins.base[f as usize].species { if !s.worlds[h].lives(k) { s.worlds[h].bring(&s.rules, k, 4) } }
        let q = s.call(&json!({"op": "source", "world": h, "name": n})).unwrap();
        let w = &mut s.worlds[h];
        w.her.p = [0, 1, 2].map(|k| q["p"][k].as_f64().unwrap() as f32);
        w.her.bred.swims = true;
        if q["space"] == true { w.her.realm = Realm::Space; w.her.orbit = 64.0 / w.her.p[2].sqrt(); }
        w.her.fuel.coming = 0.0;
        if let Some(id) = q["creature"].as_u64() { w.all.retain(|c| c.id as u64 == id) }
        for c in &mut w.all { c.fuel.energy = 400.0; c.hunting = false }
        // She stands on the ground, and the creature has come down to her.
        if q["creature"].is_u64() && q["space"] != true { w.her.p = center(w.land(cell(w.her.p), true)); let p = w.her.p; w.all[0].p = p }
        let t = w.time();
        let r = run(&mut s, json!([{"do": "gather", "item": n}, {"do": "gather", "item": n}]));
        assert!(r[0]["ok"] == true && r[1]["ok"] == false, "{n}: {r:?}");
        let w = &s.worlds[h];
        assert!(w.her.bag[0].parts[0].f == f && w.time() - t > 9.9 && w.ready[&f] > w.time() + 590.0);
    }
}

#[test]
fn what_lost_its_species_turns_up_at_random() {
    let mut s = sim(4);
    let h = here(&s);
    let k = s.rules.species.iter().position(|x| x.name == "Crow").unwrap() as u8;
    s.worlds[h].all.retain(|c| c.sp != k);
    s.worlds[h].count[k as usize] = 0;
    s.step(h, 128);
    let f = s.rules.kinds.base.iter().position(|x| x.name == "Spell").unwrap() as u8;
    assert_eq!(s.worlds[h].things.iter().filter(|x| x.0.parts[0].f == f).count(), 1);
}

#[test]
fn every_action_of_every_kind_does_something() {
    let names: Vec<(String, String)> = { let s = sim(3); s.rules.kinds.base.iter().chain(&s.rules.kinds.made).filter(|k| k.level <= 2).map(|k| (k.name.clone(), k.action.name.clone())).collect() };
    assert_eq!(names.len(), 192);
    let mut never = vec![];
    let mut partly = vec![];
    for (n, a) in &names {
        let mut why = vec![];
        let mut good = false;
        let mut full = false;
        // As herself on the map, in a body, in Space, and in a Liminal space.
        for how in 0..4 {
            let mut s = sim(3);
            if how == 2 { space(&mut s) } else { put_in(&mut s, 4) }
            company(&mut s);
            if how == 1 { body(&mut s); company(&mut s); }
            if how == 3 { run(&mut s, json!([{"do": "enter", "place": "Sleep"}])); }
            let h = here(&s);
            { // something just died, she has a follower, has been elsewhere, is tired
                let r = &s.rules;
                let w = &mut s.worlds[h];
                let dead = w.all.iter().filter(|c| w.her.at().is_some_and(|a| dist(a, c.at()) < 1.0) && Some(c.id) != w.her.body).last().map(|c| c.id);
                if let Some(d) = dead { let i = w.at(d).unwrap(); while w.all[i].iron > 0 { w.hurt(r, i, 2); } w.step(r); }
                if how != 1 { w.her.gate = Some(astralgal::things::stand(w)); }
                w.her.follower = w.all.iter().find(|c| !c.hers).map(|c| c.id);
                w.her.visited.push((w.number, w.star, (w.body + 1) % 8));
                w.her.fuel.energy *= 0.5;
                for c in &mut w.all { c.fuel.energy *= 0.5; }
            }
            give(&mut s, n);
            give(&mut s, "Neuron");
            let w = h;
            if how == 2 { s.worlds[w].her.bag.rotate_left(1) } // the ship goes last
            s.worlds[w].her.bag[1].parts[0].left = 1;
            let id = s.worlds[w].her.bag[0].id;
            let sp = if how == 2 { "Tardigrade" } else { "Wolf" };
            let mut st = json!({"do": "use", "item": id, "action": a, "species": sp});
            let p = s.worlds[w].her.p;
            for (k, v) in ["x", "y", "depth"].iter().zip(p) { st[*k] = json!(v) }
            if how == 2 { st["height"] = json!(p[2]) }
            let left = s.worlds[w].her.bag[0].parts[0].left;
            let out = run(&mut s, json!([st, {"do": "wait", "seconds": 0.1}]));
            let ok = out.iter().find(|x| x["ok"] == true && x["text"].as_str().is_some_and(|t| t.contains(a.as_str())));
            let bag = &s.worlds[here(&s)].her.bag;
            let now = bag.iter().find(|t| t.id == id).map_or(0, |t| t.parts[0].left);
            match ok {
                Some(x) => { assert!(if n == "Star ship" { now == left } else { now < left }, "{n}: {left} uses, then {now}"); good = true; full |= !x["text"].as_str().unwrap().contains("did nothing"); if !full { why.push(x.to_string()) } }
                None => { assert_eq!(now, left, "{n} wore out for nothing: {out:?}"); why.push(format!("{how}: {}", out[0])) }
            }
            if full { break }
        }
        if !good { never.push(format!("{n}: {why:?}")) } else if !full { partly.push(format!("{n}: {}", why.last().unwrap())) }
    }
    println!("never:\n{}\npartly:\n{}", never.join("\n"), partly.join("\n"));
    assert!(never.len() <= 1, "{}", never.len());
}

#[test]
fn she_takes_looks_puts_down_and_carries_more() {
    let mut s = sim(5);
    let h = here(&s);
    let at = s.worlds[h].her.at().unwrap();
    for x in &mut s.worlds[h].things { x.1 = at; }
    let out = run(&mut s, json!((0..17).map(|_| json!({"do": "take"})).collect::<Vec<_>>()));
    assert_eq!(out.iter().filter(|x| x["ok"] == true).count(), 17);
    // What no kind here gives turns up by itself, so there may be more than the 20 that were left.
    assert!(s.worlds[h].things.len() >= 19);
    let name = out[0]["data"]["name"].clone();
    let out = run(&mut s, json!([{"do": "look", "item": name}, {"do": "put", "item": name}, {"do": "take", "item": name}]));
    assert!(out.iter().all(|x| x["ok"] == true), "{out:?}");
    // In a Liminal space it stays at that address.
    let out = run(&mut s, json!([{"do": "enter", "place": "Sleep"}, {"do": "put", "item": name}]));
    assert!(out.iter().all(|x| x["ok"] == true), "{out:?}");
    assert_eq!((s.worlds[h].her.stash.len(), s.worlds[h].things.iter().any(|x| x.0.title(&s.rules.kinds) == name)), (1, false));
    s.worlds[h].her.v[0] += 10.0;
    assert_eq!(run(&mut s, json!([{"do": "take"}]))[0]["ok"], false);
    s.worlds[h].her.v[0] -= 10.0;
    assert_eq!(run(&mut s, json!([{"do": "take"}]))[0]["ok"], true);
}

#[test]
fn every_recipe_makes_its_object_in_any_order() {
    let mut s = sim(1);
    let h = here(&s);
    for k in 0..128 {
        let (name, parts, uses) = { let ks = &s.rules.kinds; let m = &ks.made[k]; (m.name.clone(), m.parts.iter().rev().map(|&p| ks.base[p as usize].name.clone()).collect::<Vec<_>>(), m.uses) };
        s.worlds[h].her.bag.clear();
        for p in &parts { give(&mut s, p) }
        let out = run(&mut s, json!([{"do": "build", "parts": parts}]));
        assert_eq!(out[0]["data"]["name"], json!(name), "{out:?}");
        assert_eq!(out[0]["data"]["uses_left"], if name == "Star ship" { Value::Null } else { json!(uses) }, "{name}");
        assert_eq!(s.worlds[h].her.bag.len(), 1);
    }
}

#[test]
fn other_joins_are_named_by_her_and_do_what_the_parts_do() {
    let mut s = sim(1);
    let ks = &s.rules.kinds;
    let two = (0..64u8).flat_map(|a| (0..64u8).map(move |b| (a, b))).find(|&(a, b)| a != b && !ks.made.iter().any(|m| m.parts.len() == 2 && m.parts.contains(&a) && m.parts.contains(&b))).unwrap();
    let n = [two.0, two.1].map(|f| ks.base[f as usize].name.clone());
    let sum = ks.base[two.0 as usize].uses + ks.base[two.1 as usize].uses;
    for x in &n { give(&mut s, x) }
    let out = run(&mut s, json!([{"do": "build", "parts": n, "name": "Odd lamp", "what": "It hums.", "attributes": {"mood": "warm"}}]));
    let c = &out[0]["data"];
    assert_eq!((&c["name"], &c["uses_left"], &c["attributes"]["mood"], c["actions"].as_array().unwrap().len()), (&json!("Odd lamp"), &json!(sum), &json!("warm"), 3), "{c}");
}

#[test]
fn what_she_takes_is_followed_by_another_and_what_breaks_is_gone() {
    let mut s = sim(2);
    let h = here(&s);
    let (f, at) = { let x = &s.worlds[h].things.iter().find(|x| x.0.title(&s.rules.kinds) == "Token").unwrap(); (x.0.parts[0].f, x.1) };
    s.worlds[h].her.p = at.p;
    run(&mut s, json!([{"do": "take", "item": "Token"}]));
    let n = |s: &Sim| s.worlds[h].things.iter().filter(|x| x.0.parts[0].f == f).count();
    s.step(h, 64 * 590);
    assert_eq!(n(&s), 0);
    s.step(h, 64 * 12);
    assert_eq!(n(&s), 1);
    // Putting one down does not count as turning up, and breaking one brings none back.
    run(&mut s, json!([{"do": "put", "item": "Token"}, {"do": "take", "item": "Token"}]));
    assert_eq!((n(&s), s.worlds[h].again.len()), (1, 0));
    give(&mut s, "Neuron");
    s.worlds[h].her.bag[1].parts[0].left = 1;
    company(&mut s);
    let out = run(&mut s, json!([{"do": "use", "item": "Neuron"}]));
    assert!(out[0]["text"].as_str().unwrap().contains("It broke") && s.worlds[h].her.bag.len() == 1, "{out:?}");
}

#[test]
fn things_go_with_her_between_places() {
    let mut s = sim(2);
    give(&mut s, "Neuron");
    space(&mut s);
    let h = here(&s);
    let (n, star, b) = (s.worlds[h].number, s.worlds[h].star, s.worlds[h].body);
    s.worlds[h].her.travel = Some(astralgal::daughter::Travel { to: (n, star, (b + 1) % 8), section: None, p: None });
    s.step(h, 1);
    let h2 = here(&s);
    assert_ne!(h, h2);
    assert_eq!(s.worlds[h2].her.bag.len(), 2, "the neuron and the ship");
    assert!(matches!(s.worlds[h2].her.realm, Realm::Space | Realm::Map));
}

#[test]
fn every_species_gives_something_as_herself_and_in_a_body() {
    use astralgal::origin::Gift;
    let n = sim(4).rules.species.len();
    assert_eq!(n, sim(4).rules.origins.gives.len());
    for k in 0..n {
        let mut s = sim(4);
        // Aliens and robots live only on moons of their landscape.
        if s.rules.species[k].role > 0 && s.rules.home[k] != 0 {
            if let Some((n, b)) = (0..160u8).map(|i| (i / 20, i % 20)).find(|&(n, b)| b >= 8 && s.rules.systems.style(n, b).unwrap().cast.contains(&(k as u8))) {
                s = Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap();
                s.call(&json!({"op": "new_world", "seed": 4, "number": n, "body": b})).unwrap();
            }
        }
        let h = here(&s);
        let gifts: Vec<String> = s.rules.origins.gives[k].iter().map(|g| match g.0 { Gift::Base(f) => s.rules.kinds.base[f as usize].name.clone(), Gift::Stuff(m) => s.rules.matter.all[m as usize].name.clone() }).collect();
        assert!(!gifts.is_empty());
        let w = &mut s.worlds[h];
        w.her.fuel.energy = 90.0;
        w.her.bred.swims = true;
        if !w.lives(k as u8) { w.bring(&s.rules, k as u8, 1) }
        let i = w.all.iter().position(|c| c.sp as usize == k).unwrap();
        let (id, iron) = (w.all[i].id, w.all[i].iron);
        // Alone, so that nothing hunts it meanwhile.
        w.all.retain(|c| c.id == id);
        let i = 0;
        for c in &mut w.all { c.fuel.energy = 400.0; c.held = 1e9 }
        // On the map she stands on the ground, and it has come down to her.
        if !w.all[i].space { w.all[i].p = center(w.land(cell(w.all[i].p), true)) }
        w.her.p = w.all[i].p;
        w.her.orbit = 64.0 / w.her.p[2].sqrt();
        w.her.realm = if w.all[i].space { Realm::Space } else { Realm::Map };
        for g in gifts {
            let r = run(&mut s, json!([{"do": "gather", "item": g, "from": id}]));
            let name = &s.rules.species[k].name;
            assert!(r[0]["ok"] == true, "{name}, {g}: {r:?}");
            assert!(r[0]["text"].as_str().unwrap().contains("gathered"), "{name}, {g}: {r:?}");
        }
        let w = &mut s.worlds[h];
        let j = w.at(id).unwrap();
        assert!(w.all[j].iron == iron);
        // In its body she gathers from the body itself.
        w.her.body = Some(id);
        w.her.p = w.all[j].p;
        w.all[j].hers = true;
        w.ready.clear();
        w.ground.clear();
        // A blow may stop her; then she tries again.
        let r = (0..5).map(|_| run(&mut s, json!([{"do": "gather", "from": id}]))).find(|r| r[0]["ok"] == true || !r[0]["text"].as_str().unwrap().contains("struck")).unwrap();
        assert!(r[0]["ok"] == true, "{}: {r:?}", s.rules.species[k].name);
    }
}

#[test]
fn a_blow_stops_her_gathering() {
    let mut s = sim(4);
    let h = here(&s);
    let q = s.call(&json!({"op": "source", "world": h, "name": "Stone"})).unwrap();
    s.worlds[h].her.p = [0, 1, 2].map(|k| q["p"][k].as_f64().unwrap() as f32);
    s.call(&json!({"op": "plan", "world": h, "steps": [{"do": "gather", "item": "Stone", "portions": 4}]})).unwrap();
    s.step(h, 64 * 6);
    s.worlds[h].her.struck = true;
    s.step(h, 2);
    assert!(!s.worlds[h].her.busy());
}

#[test]
fn a_blade_cuts_three_portions_and_she_can_look_for_one() {
    let mut s = sim(4);
    let h = here(&s);
    let r = run(&mut s, json!([{"do": "look for", "item": "Blade"}, {"do": "look for", "item": "Blade"}]));
    let text = r[0]["text"].as_str().unwrap();
    assert!(r[0]["ok"] == true && text.contains("The nearest Blade is") && !text.chars().any(|c| c.is_ascii_digit()), "{r:?}");
    assert!(r[1]["ok"] == false);
    let q = s.call(&json!({"op": "source", "world": h, "name": "Wood"})).unwrap();
    s.worlds[h].her.p = [0, 1, 2].map(|k| q["p"][k].as_f64().unwrap() as f32);
    s.worlds[h].her.fuel.energy = 90.0;
    let r = run(&mut s, json!([{"do": "gather", "item": "Wood"}]));
    assert!(r[0]["text"].as_str().unwrap().contains("1 portion of Wood"), "{r:?}");
    give(&mut s, "Blade");
    let left = s.worlds[h].her.bag[0].parts[0].left;
    let r = run(&mut s, json!([{"do": "gather", "item": "Wood"}]));
    assert!(r[0]["text"].as_str().unwrap().contains("3 portions of Wood"), "{r:?}");
    assert_eq!(s.worlds[h].her.bag[0].parts[0].left, left - 1);
}

#[test]
fn places_are_told_from_the_start_without_numbers() {
    let mut s = sim(4);
    let h = here(&s);
    s.step(h, 1);
    let p = s.worlds[h].came.unwrap();
    let say = |s: &mut Sim, dx: f32, dy: f32| s.call(&json!({"op": "whereabouts", "world": h, "x": (p[0] + dx) as i32, "y": (p[1] + dy) as i32, "depth": p[2] as i32})).unwrap().as_str().unwrap().to_string();
    let (x, y) = (if p[0] < 32.0 { 1.0 } else { -1.0 }, if p[1] < 32.0 { 1.0 } else { -1.0 });
    let t = say(&mut s, 5.0 * x, 14.0 * y);
    assert!(t.starts_with(&format!("a short walk {0}-{0}{1} of where we started", if y > 0.0 { "south" } else { "north" }, if x > 0.0 { "east" } else { "west" })), "{t}");
    assert!(say(&mut s, 0.0, 0.0).starts_with("right by where we started"));
}

#[test]
fn she_is_kept_between_visits() {
    let mut s = sim(1);
    let h = here(&s);
    give(&mut s, "Blade");
    give(&mut s, "Boat");
    let wood = s.rules.matter.all.iter().position(|m| m.name == "Wood").unwrap() as u8;
    s.worlds[h].her.stuff.push((wood, 5));
    let r = run(&mut s, json!([{"do": "place", "material": "Wood"}, {"do": "wait", "seconds": 60}]));
    assert!(r[0]["ok"] == true, "{r:?}");
    let kept = s.call(&json!({"op": "save", "world": h})).unwrap();
    let kept: Value = serde_json::from_str(&kept.to_string()).unwrap();
    let mut t = sim(1);
    t.call(&json!({"op": "load", "her": kept})).unwrap();
    let again = t.call(&json!({"op": "save", "world": here(&t)})).unwrap();
    assert_eq!(serde_json::from_str::<Value>(&again.to_string()).unwrap(), kept);
    let h = here(&t);
    t.step(h, 64 * 20);
    assert!(t.worlds[h].her.bag.len() == 2 && t.worlds[h].time() > 80.0);
    // From another star, too.
    s.call(&json!({"op": "new_world", "number": 0, "star": 3, "body": 2})).unwrap();
    let mut far = kept.clone();
    far["place"] = json!([0, 3, 2]);
    far["blocks"] = json!([]);
    let mut t = sim(1);
    t.call(&json!({"op": "load", "her": far})).unwrap();
    let w = &t.worlds[here(&t)];
    assert!((w.star, w.body, w.her.bag.len()) == (3, 2, 2) && t.worlds.iter().filter(|w| w.her.here).count() == 1);
    assert!(t.call(&json!({"op": "load", "her": {"version": 9}})).is_err());
}

#[test]
fn she_carries_any_number_of_things() {
    let mut s = sim(5);
    for _ in 0..300 { give(&mut s, "Goal") }
    for n in ["Blade", "Boat"] { give(&mut s, n) }
    let w = here(&s);
    let m = s.rules.matter.find(&json!("Wood")).unwrap();
    astralgal::matter::add(&mut s.worlds[w], m, 70_000);
    // She takes one more thing, and loses none.
    let at = s.worlds[w].her.at().unwrap();
    let t = s.rules.kinds.new_thing("Seed").unwrap();
    let id = t.id;
    s.worlds[w].things.push((t, at));
    let r = run(&mut s, json!([{"do": "take", "item": id}]));
    assert_eq!(r[0]["ok"], true, "{r:?}");
    let q = s.call(&json!({"op": "look", "world": w})).unwrap();
    let c = q["carries"].as_array().unwrap();
    assert_eq!(c.len(), 4, "things that are alike stand together");
    assert_eq!(c.iter().find(|x| x["name"] == "Goal").unwrap()["count"], 300);
    assert_eq!(astralgal::matter::has(&s.worlds[w], m), 70_000);
}
#[test]
fn octopus_hands_take_what_lies_about_but_not_what_was_put_down() {
    let mut s = sim(5);
    let w = here(&s);
    let at = s.worlds[w].her.at().unwrap();
    s.worlds[w].things.clear();
    let mut lay = |n: &str, dx: f32, wild: bool| { let mut t = s.rules.kinds.new_thing(n).unwrap(); t.wild = wild; let mut a = at; a.p[0] += dx; let id = t.id; s.worlds[w].things.push((t, a)); id };
    let (first, _, _, _) = (lay("Seed", 3.0, true), lay("Blade", -3.0, true), lay("Goal", 1.0, false), lay("Token", 6.0, true));
    assert_eq!(run(&mut s, json!([{"do": "take", "item": first}]))[0]["ok"], false);
    s.call(&json!({"op": "genes", "world": w, "effects": [{"rule": "take_all_within", "radius": 4}], "levels": {}, "names": [], "all": [], "books": []})).unwrap();
    let r = run(&mut s, json!([{"do": "take", "item": first}]));
    assert_eq!(r[0]["ok"], true, "{r:?}");
    assert_eq!(s.worlds[w].her.bag.len(), 2, "{r:?}");
    let still = |n: &str| s.worlds[w].things.iter().any(|x| x.0.title(&s.rules.kinds) == n);
    assert!(still("Goal") && still("Token") && !still("Blade"));
}
