//! Liminal spaces as buildings: the words of an address, walking, and the pull of the gates.
use astralgal::{daughter::Realm, hall, world::*, Sim};
use serde_json::{json, Value};

fn data(n: &str) -> Value {
    serde_json::from_str(&std::fs::read_to_string(format!("{}/../data/{n}.json", env!("CARGO_MANIFEST_DIR"))).unwrap()).unwrap()
}
fn sim() -> Sim {
    let mut s = Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap();
    s.call(&json!({"op": "new_world", "seed": 1})).unwrap();
    s
}
fn inside(s: &mut Sim, space: &str, v: Vec<f32>) {
    let k = s.rules.liminal.iter().position(|l| l.star == 0 && l.name == space).unwrap();
    assert_eq!(s.rules.liminal[k].dims, v.len());
    let h = &mut s.worlds[0].her;
    h.back = Some((Realm::Map, h.p, 0.0));
    (h.realm, h.v) = (Realm::Liminal(k as u8), v);
    s.step(0, 1);
}
fn run(s: &mut Sim, steps: Value, seconds: usize) -> Vec<Value> {
    s.call(&json!({"op": "plan", "world": 0, "steps": steps})).unwrap();
    for _ in 0..64 * seconds { s.step(0, 1); if !s.worlds[0].her.busy() { break } }
    s.worlds.iter().find(|w| w.her.here).unwrap().her.results.clone()
}

#[test]
fn every_list_has_64_words_and_an_address_picks_from_them() {
    let d = data("liminal");
    for l in d["lists"].as_array().unwrap() { assert_eq!(l["words"].as_array().unwrap().len(), 64) }
    let v: Vec<f32> = (0..100).map(|i| (i * 7 % 64) as f32).collect();
    let p = hall::picks(5, &v);
    assert_eq!(p.len(), 13);
    for (i, x) in v.iter().enumerate() { assert_eq!(p[i / 8][i % 8] as f32, *x) }
    // A short address names a few things, and the space the rest, always the same.
    let (a, b) = (hall::picks(0, &[3.0, 9.0]), hall::picks(0, &[40.0, 9.0]));
    assert_eq!((a.len(), a[0][0], b[0][0]), (1, 3, 40));
    assert_eq!(a[0][1..], b[0][1..]);
}

#[test]
fn every_building_can_be_walked_from_end_to_end() {
    let mut s = sim();
    let mut rng = astralgal::genetics::Rng::new(4);
    for place in 0..64 {
        for (space, n) in [("Shore", 2), ("Thin air", 8), ("Sleep", 16), ("Dreams", 32), ("Deep dark", 100)] {
            let v = (0..n).map(|i| if i % 8 == 0 { ((place + i) % 64) as f32 } else { rng.below(64) as f32 }).collect();
            inside(&mut s, space, v);
            let h = s.worlds[0].her.hall.as_ref().unwrap();
            assert_eq!(h.gates.len(), 8);
            let w = h.size.0;
            let mut seen = vec![false; h.grid.len()];
            let mut line = vec![h.gates[0].front];
            seen[line[0]] = true;
            while let Some(c) = line.pop() { for n in [c + 1, c - 1, c + w, c - w] { if h.free(n) && !seen[n] { seen[n] = true; line.push(n) } } }
            assert!((0..h.grid.len()).all(|c| h.free(c) == seen[c]), "{space} {place}: a part is cut off");
            assert!(h.gates.iter().all(|g| seen[g.front] && h.grid[g.cell] == hall::GATE), "{space} {place}: a gate is shut in");
            let mut cells: Vec<_> = h.gates.iter().map(|g| g.cell).collect();
            cells.sort(); cells.dedup();
            assert_eq!(cells.len(), 8, "{space}: two gates in one place");
            // Nothing opens onto the outside.
            for c in 0..h.grid.len() { if c % w == 0 || c % w == w - 1 || c < w || c >= h.grid.len() - w { assert!(!h.free(c)) } }
            assert!(seen.iter().filter(|x| **x).count() > 90 * h.picks.len(), "{space} {place}: hardly any floor");
        }
    }
}

#[test]
fn she_walks_to_rooms_and_gates_and_a_gate_opens() {
    let mut s = sim();
    inside(&mut s, "Sleep", vec![20.0; 16]);
    let r = run(&mut s, json!([{"do": "walk", "room": 1}, {"do": "walk", "room": 0}, {"do": "walk", "to": "nowhere like this"}]), 600);
    assert!(r[0]["ok"] == true && r[1]["ok"] == true && r[2]["ok"] == false, "{r:?}");
    for g in [0, 5] {
        let mut s = sim();
        inside(&mut s, "Sleep", vec![31.0; 16]);
        let r = run(&mut s, json!([{"do": "walk", "gate": g}, {"do": "open"}]), 900);
        assert!(r[1]["text"].as_str().unwrap_or("").contains("The door opened"), "{r:?}");
        let i = s.worlds.iter().position(|w| w.her.here).unwrap();
        assert!(!matches!(s.worlds[i].her.realm, Realm::Liminal(_)));
    }
}

#[test]
fn keys_walk_her_into_walls_but_not_through() {
    let mut s = sim();
    inside(&mut s, "Shore", vec![16.0, 16.0]);
    for (x, y) in [(1.0, 0.0), (0.3, -1.0), (-1.0, 0.2), (0.0, 1.0)] {
        s.worlds[0].her.drive = [x, y, 0.0];
        for _ in 0..64 * 30 {
            s.step(0, 1);
            let her = &s.worlds[0].her;
            let h = her.hall.as_ref().unwrap();
            assert!(h.free(her.p[1] as usize * h.size.0 + her.p[0] as usize));
        }
    }
    // The third key turns the number it names, and the words follow.
    s.worlds[0].her.drive = [0.0, 0.0, 2.0];
    let (a, p) = (s.worlds[0].her.v.clone(), s.worlds[0].her.p);
    for _ in 0..64 { s.step(0, 1) }
    let her = &s.worlds[0].her;
    assert!(her.v[1] > a[1] + 1.5 && her.v[0] == a[0] && her.p == p, "{a:?} {:?}", her.v);
    assert_eq!(her.hall.as_ref().unwrap().picks[0][1], her.v[1].round() as u8);
}

#[test]
fn she_comes_back_out_where_she_went_in_and_a_save_keeps_her_spot() {
    let mut s = sim();
    let before = s.worlds[0].her.p;
    inside(&mut s, "Shore", vec![2.0, 2.0]);
    run(&mut s, json!([{"do": "walk", "gate": 3}]), 200);
    let p = s.worlds[0].her.p;
    let text = s.call(&json!({"op": "keep_her", "world": 0})).unwrap();
    let mut t = sim();
    t.call(&json!({"op": "wake", "her": text})).unwrap();
    t.step(0, 1);
    assert!(line(t.worlds[0].her.p, p) < 0.1, "{:?} {p:?}", t.worlds[0].her.p);
    let r = run(&mut s, json!([{"do": "leave"}]), 5);
    assert!(r[0]["ok"] == true);
    s.step(0, 1);
    assert_eq!(s.worlds[0].her.p, before);
    assert!(s.worlds[0].her.hall.is_none());
}
