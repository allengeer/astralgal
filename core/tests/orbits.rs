//! What Daughter sees and is told in orbit.
use astralgal::{daughter::Realm, orbits::*, world::*, Sim};
use serde_json::{json, Value};
fn data(n: &str) -> Value { serde_json::from_str(&std::fs::read_to_string(format!("../data/{n}.json")).unwrap()).unwrap() }
fn up() -> Sim {
    let mut s = Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap();
    s.call(&json!({"op": "new_world", "seed": 1, "number": 0, "body": 0})).unwrap();
    let x = s.rules.kinds.new_thing("Star ship").unwrap();
    let h = &mut s.worlds[0].her;
    h.bag.push(x);
    (h.realm, h.p, h.orbit) = (Realm::Space, [0.0, 0.0, 16.0], 16.0);
    s
}
#[test]
fn others_fly_past_her_and_none_jumps() {
    let mut s = up();
    let ids: Vec<(u32, f32)> = s.worlds[0].all.iter().filter(|c| c.at().space && c.p[1] == 0.0).map(|c| (c.id, c.p[2])).collect();
    let size = s.rules.guess("body_radius_seen");
    let (mut near, mut moved, mut fast) = (std::collections::BTreeSet::new(), 0, 0);
    let mut last: Vec<Option<P>> = vec![None; ids.len()];
    for _ in 0..1200 {
        s.step(0, 8);
        let w = &s.worlds[0];
        for (k, (id, _)) in ids.iter().enumerate() {
            let Some(c) = w.at(*id).map(|i| &w.all[i]).filter(|c| c.at().space) else { last[k] = None; continue };
            let p = beside(size, (w.her.turned, w.her.p[2]), of_creature(*id), c.p[2], w.time());
            if let Some(q) = last[k] { let d = gap([p[0] - q[0], p[1] - q[1], p[2] - q[2]]); moved += (d > 0.05) as u32; fast += (d > 5.0) as u32 }
            last[k] = Some(p);
            if gap(p) < 10.0 { near.insert(*id); }
        }
    }
    println!("{} creatures, {} came within 10 cells in 150 seconds, {moved} steps seen, {fast} of them faster than 40 cells a second", ids.len(), near.len());
    assert!(near.len() > 20 && fast * 200 < moved);
}
#[test]
fn what_is_at_her_height_stays_beside_her() {
    for id in 0..200 { for t in 0..200 {
        let p = beside(30.0, (t as f64 * 0.08, 16.0), id as f64, 16.4, t as f64);
        assert!((4.0..8.5).contains(&gap(p)), "{p:?}");
    } }
}
#[test]
fn she_is_told_of_the_orbit_and_not_of_the_ground() {
    let mut s = up();
    let ground = s.call(&json!({"op": "look", "world": 0})).unwrap();
    let o = &ground["in_orbit"];
    assert!(o["seconds_for_one_turn"].as_f64().unwrap() > 10.0, "{o}");
    let sky = o["in_the_sky"].as_array().unwrap().len() + o["behind_the_planet_now"].as_array().unwrap().len();
    assert_eq!(sky, 2, "the sun and the moon of the first planet: {o}");
    assert_eq!(ground["orbit"]["sky"].as_array().unwrap().len(), 9);
    let mut passed = false;
    for _ in 0..60 { s.step(0, 64); passed |= !s.call(&json!({"op": "notice", "world": 0})).unwrap()["in_orbit"]["passing_her"].as_array().unwrap().is_empty() }
    assert!(passed);
    s.worlds[0].her.realm = Realm::Map;
    assert!(s.call(&json!({"op": "look", "world": 0})).unwrap()["in_orbit"].is_null());
}
