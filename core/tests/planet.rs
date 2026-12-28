//! The globe: the sun, the weather, and walking from one section into the next.
use astralgal::{planet, world::*, Sim};
use serde_json::{json, Value};

fn data(n: &str) -> Value { serde_json::from_str(&std::fs::read_to_string(format!("../data/{n}.json")).unwrap()).unwrap() }
fn sample(n: &str) -> Value { serde_json::from_str(&std::fs::read_to_string(format!("tests/data/{n}.json")).unwrap()).unwrap() }
fn sim(seed: u64) -> Sim {
    let mut s = Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap();
    s.call(&json!({"op": "new_world", "seed": seed})).unwrap();
    s
}
fn here(s: &Sim) -> usize { s.worlds.iter().position(|w| w.her.here).unwrap() }
fn run(s: &mut Sim, steps: Value) -> Vec<Value> {
    let w = here(s);
    s.call(&json!({"op": "plan", "world": w, "steps": steps})).unwrap();
    for _ in 0..64 * 200 { let w = here(s); s.step(w, 1); if !s.worlds[here(s)].her.busy() { break } }
    s.worlds[here(s)].her.results.clone()
}
/// A section that is known on every side of the first one.
fn known(s: &mut Sim) {
    let x = sample("section");
    for k in [0, 7, 11, 12] { s.call(&json!({"op": "section", "number": 0, "star": 0, "body": 0, "section": k, "recipe": x["recipe"], "seed": 40 + k, "sea": x["sea"]})).unwrap(); }
}

#[test]
fn the_sun_is_the_one_of_the_page() {
    for x in sample("sun").as_array().unwrap() {
        let n = |k: usize| x[k].as_f64().unwrap();
        let (up, hour) = planet::sun(&planet::spin(n(0) as u32, n(1) as u8, n(2) as u8), n(3), planet::place(2, 10.0, 50.0));
        assert!((up - n(4)).abs() < 1e-6 && (hour - n(5)).abs() < 1e-6, "{x} {up} {hour}");
    }
}
#[test]
fn a_day_has_a_night_and_feeds_a_plant_as_before() {
    let mut s = sim(3);
    let (mut sum, mut dark, mut parts) = (0.0, 1.0f32, std::collections::BTreeSet::new());
    let p = [32.5, 32.5, 18.5];
    for _ in 0..240 {
        for _ in 0..5 * 64 { s.step(0, 1) }
        sum += s.worlds[0].growth(&s.rules, p);
        dark = dark.min(s.worlds[0].daylight(p));
        parts.insert(s.worlds[0].sun_now(p).2);
    }
    assert!((sum / 240.0 - 1.0).abs() < 0.03, "{}", sum / 240.0);
    assert!(dark < 0.06);
    assert_eq!(parts.len(), 4, "{parts:?}");
}
#[test]
fn weather_comes_and_goes_and_comes_back_the_same() {
    let look = |s: &mut Sim| s.call(&json!({"op": "sky"})).unwrap();
    let (mut s, mut seen) = (sim(3), vec![]);
    for _ in 0..90 {
        for _ in 0..20 * 64 { s.step(0, 1) }
        let w = look(&mut s)["weather"].as_str().unwrap().to_string();
        if seen.last() != Some(&w) { seen.push(w) }
    }
    println!("{seen:?}");
    assert!(seen.len() > 4);
    let (map, now) = (s.call(&json!({"op": "keep_map"})).unwrap(), look(&mut s));
    let mut t = sim(3);
    t.call(&json!({"op": "shelve", "maps": [map]})).unwrap();
    let back = look(&mut t);
    for k in ["weather", "seconds_left", "hour", "sun"] { assert_eq!(now[k], back[k], "{k}") }
}
#[test]
fn she_picks_the_weather_only_with_the_machine() {
    let mut s = sim(3);
    assert_eq!(run(&mut s, json!([{"do": "set weather", "weather": "snow"}]))[0]["ok"], false);
    let t = s.rules.kinds.new_thing("Weather machine").unwrap();
    s.worlds[0].her.bag.push(t);
    assert_eq!(run(&mut s, json!([{"do": "set weather", "weather": "storm"}]))[0]["ok"], true);
    let mut bolts = 0;
    for _ in 0..120 { for _ in 0..64 { s.step(0, 1) } bolts += (s.worlds[0].sky.bolts.last().is_some_and(|b| s.worlds[0].time() - b.0 < 1.0)) as u32 }
    assert!(bolts > 2, "{bolts}");
}
#[test]
fn over_the_edge_she_comes_into_the_next_section() {
    let mut s = sim(3);
    s.worlds[0].her.bred.swims = true;
    let r = run(&mut s, json!([{"do": "cross", "toward": "east"}]));
    assert_eq!(r.last().unwrap()["ok"], false, "nobody knows it yet: {r:?}");
    known(&mut s);
    let r = run(&mut s, json!([{"do": "cross", "toward": "east"}]));
    assert_eq!(r.last().unwrap()["ok"], true, "{r:?}");
    let w = &s.worlds[here(&s)];
    assert_eq!(w.section, 7);
    assert!(w.her.p[0] < 6.0 && w.grid[cell(w.her.p)] < ROCK, "{:?}", w.her.p);
    println!("{}", astralgal::speech::here(w));
    assert!((w.planet_time() - s.worlds[0].planet_time()).abs() < 0.1);
    let count = |n: &str| { let sp = s.rules.species.iter().position(|x| x.name == n).unwrap(); (w.count[sp], s.worlds[0].count[sp]) };
    assert!(count("Oak").0 <= count("Oak").1);
    let sea: usize = (0..N * N).filter(|c| matches!(w.grid[(D - 1) * N * N + c], 6 | 7)).count();
    assert!((sea as f32 / 4096.0 - 0.5).abs() < 0.05, "{sea}");
    assert!(w.mark.is_some());
    // The keys do the same, and she can go back.
    let i = here(&s);
    s.call(&json!({"op": "set", "world": i, "drive": [-1, 0, 0]})).unwrap();
    for _ in 0..64 * 8 { let w = here(&s); s.worlds[w].her.drive = [-1.0, 0.0, 0.0]; s.step(w, 1); if s.worlds[here(&s)].section == 6 { break } }
    assert_eq!(s.worlds[here(&s)].section, 6);
    // Saved there, she wakes there.
    let r = run(&mut s, json!([{"do": "cross", "toward": "west"}]));
    println!("{r:?} from {:?}", s.worlds[here(&s)].her.p);
    let i = here(&s);
    assert_eq!(s.worlds[i].section, 11);
    let (map, her) = (s.call(&json!({"op": "keep_map", "world": i})).unwrap(), s.call(&json!({"op": "keep_her", "world": i})).unwrap());
    let mut t = sim(3);
    t.call(&json!({"op": "shelve", "maps": [map]})).unwrap();
    t.call(&json!({"op": "wake", "her": her})).unwrap();
    let j = here(&t);
    assert_eq!((t.worlds[j].section, t.worlds[j].her.p), (11, s.worlds[i].her.p));
    assert_eq!(t.worlds[j].grid, s.worlds[i].grid);
}
#[test]
fn over_the_pole_is_the_other_side() {
    assert_eq!(planet::cross(0, [10.0, -0.5, 18.0]).0, 3);
    assert_eq!(planet::cross(17, [10.0, 64.5, 18.0]).0, 14);
    assert_eq!(planet::beside(6), [11, 7, 0, 12]);
    assert_eq!(planet::lands(2).unwrap(), "two lands east of where we began, and one north");
    assert_eq!(planet::lands(11).unwrap(), "one land west of where we began");
    assert_eq!(planet::lands(6), None);
}
