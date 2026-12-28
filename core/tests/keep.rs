//! Everything comes back as it was.
use astralgal::{world::*, Sim};
use serde_json::{json, Value};

fn data(n: &str) -> Value { serde_json::from_str(&std::fs::read_to_string(format!("../data/{n}.json")).unwrap()).unwrap() }
fn sim(seed: u64) -> Sim {
    let mut s = Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap();
    s.call(&json!({"op": "new_world", "seed": seed})).unwrap();
    s
}
fn here(s: &Sim) -> usize { s.worlds.iter().position(|w| w.her.here).unwrap() }
fn run(s: &mut Sim, steps: Value) -> Vec<Value> {
    let w = here(s);
    s.call(&json!({"op": "plan", "world": w, "steps": steps})).unwrap();
    for _ in 0..64 * 600 { let w = here(s); s.step(w, 1); if !s.worlds[here(s)].her.busy() { break } }
    s.worlds[here(s)].her.results.clone()
}
fn text(s: &mut Sim, op: &str, w: usize) -> String { s.call(&json!({"op": op, "world": w})).unwrap().as_str().unwrap().to_string() }

fn same(a: &str, b: &str) {
    if let Some(i) = a.bytes().zip(b.bytes()).position(|(a, b)| a != b) { panic!("differs at {i}:\n{}\n{}", &a[i.saturating_sub(120)..(i + 60).min(a.len())], &b[i.saturating_sub(120)..(i + 60).min(b.len())]) }
    assert_eq!(a.len(), b.len());
}
#[test]
fn every_map_and_she_come_back_as_they_were() {
    let mut s = sim(5);
    s.call(&json!({"op": "coil", "world": 0, "name": "Rex", "type": "animal", "carrier": 16, "does": ["press"], "learns": ["look"], "shows": [], "attributes": [8, 3, 4, 2]})).unwrap();
    for n in ["Village", "Blade", "Lens"] { let t = s.rules.kinds.new_thing(n).unwrap(); s.worlds[0].her.bag.push(t); }
    let wood = s.rules.matter.all.iter().position(|m| m.name == "Wood").unwrap() as u8;
    s.worlds[0].her.stuff.push((wood, 5));
    let out = run(&mut s, json!([{"do": "hold", "item": "Village"}, {"do": "place", "material": "Wood"}, {"do": "put", "item": "Lens"}, {"do": "sense"}, {"do": "name", "what": "spot", "name": "Home"}, {"do": "wait", "seconds": 300}]));
    assert!(out.iter().all(|x| x["ok"] == true), "{out:?}");
    let (map, her) = (text(&mut s, "keep_map", 0), text(&mut s, "keep_her", 0));
    std::fs::write("/tmp/map.json", &map).unwrap();
    println!("map {} bytes with {} creatures, her {} bytes", map.len(), s.worlds[0].all.len(), her.len());

    let mut t = sim(9);
    assert_eq!(t.call(&json!({"op": "shelve", "maps": [map, "{}"]})).unwrap(), 1);
    t.call(&json!({"op": "wake", "her": her})).unwrap();
    same(&text(&mut t, "keep_map", 0), &map);
    let (a, b): (Value, Value) = (serde_json::from_str(&text(&mut t, "keep_her", 0)).unwrap(), serde_json::from_str(&her).unwrap());
    for (k, v) in b["her"].as_object().unwrap() { assert_eq!(&a["her"][k], v, "{k}") }
    // Both go on in the same way.
    for q in [&mut s, &mut t] { q.worlds[0].signals.clear(); q.step(0, 64 * 60); }
    assert_eq!(s.worlds[0].all.iter().map(|c| (c.id, c.iron)).collect::<Vec<_>>(), t.worlds[0].all.iter().map(|c| (c.id, c.iron)).collect::<Vec<_>>());
    // New things get numbers of their own.
    let id = t.rules.kinds.new_thing("Blade").unwrap().id;
    assert!(t.worlds[0].her.bag.iter().map(|x| x.id).chain(t.worlds[0].things.iter().map(|x| x.0.id)).all(|x| x < id));
}

#[test]
fn a_kept_map_waits_until_she_goes_there() {
    let mut s = sim(5);
    s.call(&json!({"op": "new_world", "number": 0, "star": 2, "body": 3})).unwrap();
    s.step(1, 64 * 50);
    let maps = [text(&mut s, "keep_map", 0), text(&mut s, "keep_map", 1)];
    // In a body, in Space, and wearing a companion genome, she comes back there too.
    let near = s.worlds[0].all.iter().find(|c| !c.space).map(|c| (c.id, c.p)).unwrap();
    s.worlds[0].her.body = Some(near.0);
    s.worlds[0].get(near.0).unwrap().hers = true;
    let her = text(&mut s, "keep_her", 0);
    let mut t = sim(1);
    t.call(&json!({"op": "shelve", "maps": maps})).unwrap();
    assert!(t.worlds.len() == 1 && t.shelf.len() == 1);
    t.call(&json!({"op": "wake", "her": her})).unwrap();
    assert!(t.worlds[0].her.body == Some(near.0) && t.worlds[0].get(near.0).unwrap().hers);
    let i = t.open((0, 2, 3));
    assert!(t.shelf.is_empty() && t.worlds[i].time() == 50.0);
    same(&text(&mut t, "keep_map", i), &maps[1]);
    // A creature that is gone cannot hold her, and nonsense changes nothing.
    let lost = her.replace(&format!("\"body\":{}", near.0), "\"body\":4000000");
    t.call(&json!({"op": "wake", "her": lost})).unwrap();
    assert!(t.worlds[0].her.body.is_none() && t.worlds.iter().filter(|w| w.her.here).count() == 1);
    for bad in ["", "{}", "{\"v\":1,\"place\":[0,99,0],\"her\":{}}", "{\"v\":1,\"place\":[0,0,0],\"her\":{\"bag\":7}}"] { assert!(t.call(&json!({"op": "wake", "her": bad})).is_err()) }
    t.step(0, 64 * 5);
    let _ = N;
}

#[test]
fn wherever_she_is_she_wakes_there() {
    for (k, steps) in [json!([{"do": "enter", "place": "Sleep"}, {"do": "sense"}]), json!([{"do": "put on", "genome": 1}, {"do": "wait", "seconds": 3}]), Value::Null].into_iter().enumerate() {
        let mut s = sim(5);
        let p = s.worlds[0].her.p.map(f32::floor);
        s.call(&json!({"op": "coil", "world": 0, "name": "Rex", "type": "device", "carrier": 16, "does": ["press"], "learns": ["look"], "shows": [], "attributes": [8, 3, 4, 2], "p": p})).unwrap();
        if steps.is_null() {
            let c = (0..s.worlds[0].grid.len()).find(|&c| c / 4096 == 8 && s.worlds[0].grid[c] < ROCK).unwrap();
            s.worlds[0].her.p = center(c);
            let t = s.rules.kinds.new_thing("Star ship").unwrap();
            s.worlds[0].her.bag.push(t);
            assert!(run(&mut s, json!([{"do": "enter", "place": "Space"}]))[0]["ok"] == true);
        } else { let out = run(&mut s, steps); assert!(out.iter().all(|x| x["ok"] == true), "{out:?}"); }
        let (map, her) = (text(&mut s, "keep_map", 0), text(&mut s, "keep_her", 0));
        let mut t = sim(9);
        t.call(&json!({"op": "shelve", "maps": [map]})).unwrap();
        t.call(&json!({"op": "wake", "her": her})).unwrap();
        let (a, b) = (&t.worlds[0].her, &s.worlds[0].her);
        assert!(a.realm == b.realm && a.p == b.p && a.v == b.v && a.orbit == b.orbit && a.worn.is_some() == (k == 1), "{k}");
        t.call(&json!({"op": "state", "world": 0})).unwrap();
        let out = run(&mut t, if k == 1 { json!([{"do": "control", "command": "press", "thing": "bell"}, {"do": "return"}]) } else { json!([{"do": "wait", "seconds": 2}]) });
        assert!(out.iter().all(|x| x["ok"] == true), "{out:?}");
    }
}
