//! That animals get about the way their kind does.
use astralgal::{world::*, Sim};
use serde_json::Value;
fn data(name: &str) -> Value { serde_json::from_str(&std::fs::read_to_string(format!("../data/{name}.json")).unwrap()).unwrap() }
fn sim() -> Sim { Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap() }

/// Only this species, well fed, from when it is next awake, or asleep, on. Where each one is, every second.
fn watch(s: &Sim, name: &str, many: usize, place: (u32, u8, u8), seconds: u64, asleep: bool) -> Vec<Vec<(u32, P, bool)>> {
    let r = &s.rules;
    let sp = r.species.iter().position(|x| x.name == name).unwrap() as u8;
    let mut w = World::new(place, 5, r);
    w.all.clear();
    w.count = vec![0; r.species.len()];
    w.cast = vec![];
    w.bring(r, sp, many);
    let near = w.all[0].p;
    for _ in 0..3600 { if w.asleep(r, sp, At { space: false, p: near }) == asleep { break } w.ahead += 1.0; astralgal::planet::turn(&mut w, r) }
    let mut out = vec![];
    for k in 0..seconds * TICKS as u64 {
        for c in &mut w.all { c.fuel.energy = r.energy.diets[sp as usize].store; c.ready = f64::INFINITY; c.iron = 9; c.trapped = 0.0 }
        w.step(r);
        if k % TICKS as u64 == 0 { out.push(w.all.iter().map(|c| (c.id, c.p, c.landed(r))).collect()) }
    }
    out
}
fn flat(a: P, b: P) -> f32 { (a[0] - b[0]).hypot(a[1] - b[1]) }
/// How far from the middle of the group three quarters of them are.
fn wide(g: &[(u32, P, bool)]) -> f32 {
    let m = [0, 1].map(|k| { let mut v: Vec<f32> = g.iter().map(|c| c.1[k]).collect(); v.sort_by(f32::total_cmp); v[v.len() / 2] });
    let mut d: Vec<f32> = g.iter().map(|c| flat(c.1, [m[0], m[1], 0.0])).collect();
    d.sort_by(f32::total_cmp);
    d[d.len() * 3 / 4]
}

#[test]
fn every_animal_that_moves_has_a_way_of_its_own() {
    let s = sim();
    let own = &s.rules.g["movement"]["species"];
    for x in s.rules.species.iter().filter(|x| x.base.moves()) { assert!(own[&x.name].is_object(), "{}", x.name) }
    for (n, _) in own.as_object().unwrap() { assert!(s.rules.species.iter().any(|x| x.name == *n), "{n}") }
}
#[test]
fn crows_fly_straight_and_land_together() {
    let g = watch(&sim(), "Crow", 8, (0, 0, 0), 500, false);
    let g = &g[60..];
    let straight = g.windows(31).map(|x| { let f = |k: usize| x[k][0].1; (flat(f(0), f(30)), (0..30).map(|k| flat(f(k), f(k + 1))).sum::<f32>()) }).filter(|x| x.0 > 6.0 && x.0 > 0.97 * x.1).count();
    assert!(straight > 60, "seconds of straight flight: {straight}");
    let down = g.iter().filter(|x| x.iter().filter(|c| c.2).count() >= 7).count();
    assert!(down > 60, "seconds all on the ground: {down}");
    let close = g.iter().filter(|x| wide(x) < 6.0).count();
    if close * 10 <= g.len() * 9 { for x in g.iter().step_by(40) { println!("{:.1} {:?}", wide(x), x.iter().map(|c| (c.1[0] as i32, c.1[1] as i32, c.2)).collect::<Vec<_>>()) } }
    assert!(close * 10 > g.len() * 9, "together {close} of {}", g.len());
}
#[test]
fn bees_go_round_flowers_in_a_swarm() {
    let s = sim();
    let g = watch(&s, "Honeybee", 12, (0, 0, 0), 400, false);
    let g = &g[60..];
    let close = g.iter().filter(|x| wide(x) < 4.0).count();
    assert!(close * 10 > g.len() * 8, "together {close} of {}", g.len());
    // They get nowhere for a while, yet never stop.
    let round = g.windows(16).filter(|x| flat(x[0][3].1, x[15][3].1) < 3.0 && (0..15).map(|k| flat(x[k][3].1, x[k + 1][3].1)).sum::<f32>() > 2.0).count();
    assert!(round > 100, "seconds going round: {round}");
}
#[test]
fn bats_hang_by_day_and_fly_in_a_group_by_night() {
    let s = sim();
    let gone = |g: &[Vec<(u32, P, bool)>]| g.windows(2).map(|x| flat(x[0][2].1, x[1][2].1)).sum::<f32>();
    let (day, night) = (watch(&s, "Bat", 8, (0, 0, 0), 150, true), watch(&s, "Bat", 8, (0, 0, 0), 150, false));
    assert!(gone(&day[60..]) < 5.0 && gone(&night[60..]) > 15.0, "{} {}", gone(&day[60..]), gone(&night[60..]));
    assert!(night[60..].iter().filter(|x| wide(x) < 6.0).count() > 75);
}
/// For looking at: `WAYS=file cargo test --release paths -- --ignored`
#[test]
#[ignore]
fn paths() {
    let s = sim();
    let names = ["Crow", "Honeybee", "Bat", "Caribou", "Bar-headed goose", "Griffon vulture", "Wolf", "Humpback whale", "Monarch butterfly", "Hare", "Dragonfly", "Barracuda"];
    let all: serde_json::Map<String, Value> = names.iter().map(|n| (n.to_string(), serde_json::json!(watch(&s, n, 8, (0, 0, 0), 300, false)))).collect();
    std::fs::write(std::env::var("WAYS").unwrap(), Value::Object(all).to_string()).unwrap();
}
