//! The ship's way between bodies: curves round the star, and swings past planets.
use astralgal::{route::Route, system::{Sort, Systems}, Sim};
use serde_json::{json, Value};
use std::f64::consts::TAU;

fn data(n: &str) -> Value { serde_json::from_str(&std::fs::read_to_string(format!("../data/{n}.json")).unwrap()).unwrap() }
fn sim() -> Sim { Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap() }
fn apart(a: [f64; 2], b: [f64; 2]) -> f64 { let q = |p: [f64; 2]| ((p[0] * TAU).cos() * p[1], (p[0] * TAU).sin() * p[1]); let ((x, y), (i, j)) = (q(a), q(b)); (x - i).hypot(y - j) }
fn place(y: &Systems, star: u8, b: u8, time: f64) -> [f64; 2] { let b = y.body(star, b); [y.turned(b, time), b.distance] }
/// Every journey from home, at some moments over the years.
fn each(y: &Systems, mut f: impl FnMut(u8, u8, f64, Route)) {
    for star in 0..8 { for k in 0..6 { for b in 1..y.bodies() { let t = k as f64 * 5003.0 + 11.0; f(star, b, t, y.route(star, 0, b, t, 1.0)) } } }
}

#[test]
fn a_way_holds_together_and_meets_its_planets_where_they_will_be() {
    let s = sim();
    let y = &s.rules.systems;
    each(y, |star, b, t, r| {
        let what = format!("star {star}, body {b}, time {t}");
        let (first, last) = (&r.stretches[0].points[0], r.stretches.last().unwrap().points.last().unwrap());
        assert!(first[0] == 0.0 && (last[0] - 1.0).abs() < 1e-6, "{what}");
        for s in &r.stretches {
            assert!(s.points.windows(2).all(|p| p[1][0] > p[0][0] && (p[1][1] - p[0][1]).abs() < 0.25), "{what}: time goes on and nothing jumps");
            // No nearer to the star than she can bear, and never lost far outside.
            if s.around.is_none() { assert!(s.points.iter().all(|p| p[2] > 1.4 && p[2] < 60.0), "{what}: {:?}", s.points) }
        }
        // Each leg round the star begins and ends at the place that its planet has at that moment.
        let ends: Vec<_> = r.stretches.iter().filter(|s| s.around.is_none()).map(|s| (s.points[0], *s.points.last().unwrap())).collect();
        if ends.is_empty() { assert!(b == 8, "{what}"); return }
        let mut stops = vec![0u8];
        stops.extend(r.swings.iter().map(|s| s.body));
        stops.push(y.body(star, b).orbits.unwrap_or(b));
        assert_eq!(ends.len() + 1, stops.len());
        for (i, (p, q)) in ends.iter().enumerate() { for (x, k) in [(p, stops[i]), (q, stops[i + 1])] {
            let far = apart([x[1], x[2]], place(y, star, k, t + x[0] * r.seconds));
            assert!(far < 0.02, "{what}: {far} away from body {k}");
        } }
        assert!(r.swings.len() < 3 && r.swings.iter().all(|x| x.body != 0 && x.part > 0.0 && x.part < 1.0), "{what}");
    });
}
#[test]
fn no_way_is_straight_and_many_swing_past_a_planet() {
    let s = sim();
    let y = &s.rules.systems;
    let (mut all, mut past, mut bent, mut faster, mut swings) = (0, 0, 0, 0, 0);
    let mut took: [Vec<f64>; 2] = Default::default();
    each(y, |star, b, _, r| {
        if b == 8 { return }
        took[(y.body(star, b).sort != Sort::Rocky) as usize].push(r.seconds);
        for s in r.stretches.iter().filter(|s| s.around.is_none()) {
            let p = &s.points;
            let long: f64 = p.windows(2).map(|w| apart([w[0][1], w[0][2]], [w[1][1], w[1][2]])).sum();
            all += 1;
            bent += (long > 1.003 * apart([p[0][1], p[0][2]], [p[40][1], p[40][2]])) as u32;
        }
        past += !r.swings.is_empty() as u32;
        swings += r.swings.len();
        faster += r.swings.iter().filter(|x| x.gain > 0.0).count();
    });
    for t in &mut took { t.sort_by(f64::total_cmp) }
    println!("{bent} of {all} legs are bent; {past} of {} journeys swing past a planet, {faster} of {swings} swings make her faster", took[0].len() + took[1].len());
    for t in &took { println!("{:.0} to {:.0} seconds, half under {:.0}", t[0], t[t.len() - 1], t[t.len() / 2]) }
    assert!(bent as f64 > all as f64 * 0.95);
    assert!(past as usize * 5 > (took[0].len() + took[1].len()) * 2);
    assert!(took[0][0] > 20.0 && *took[1].last().unwrap() < 1000.0);
}
#[test]
fn a_faster_ship_takes_less_time_and_the_same_is_told_twice() {
    let s = sim();
    let y = &s.rules.systems;
    for b in 1..20 {
        let t: Vec<f64> = [1.0, 2.0, 4.0, 8.0, 16.0].iter().map(|v| y.seconds(0, 0, b, 70.0, *v)).collect();
        assert!(t.windows(2).all(|p| p[1] < p[0] || p[1] == y.least), "{t:?}");
        assert_eq!(y.route(0, 0, b, 70.0, 2.0).show(), y.route(0, 0, b, 70.0, 2.0).show());
        assert_eq!(y.route(0, 0, b, 70.0, 2.0).seconds, t[1]);
    }
    assert_eq!(y.seconds(0, 0, 8, 0.0, 1.0).round(), 20.0, "the home moon, as before");
}
#[test]
fn the_page_can_read_a_way() {
    let mut s = sim();
    s.call(&json!({"op": "new_world", "seed": 1, "number": 0, "body": 0})).unwrap();
    let w = s.worlds.iter().position(|w| w.her.here).unwrap();
    assert!(s.call(&json!({"op": "route", "world": w, "to": 6})).unwrap().is_null(), "without a ship there is no way");
    let x = s.rules.kinds.new_thing("Star ship").unwrap();
    s.worlds[w].her.bag.push(x);
    let r = s.call(&json!({"op": "route", "world": w, "to": 6})).unwrap();
    assert!(r["seconds"].as_f64().unwrap() > 20.0 && r["route"][0]["points"].as_array().unwrap().len() > 20, "{r}");
    assert_eq!(s.call(&json!({"op": "system", "world": w})).unwrap()["bodies"][6]["trip"], r["seconds"]);
}
#[test]
fn a_game_kept_on_the_old_straight_way_goes_on_and_she_knows_what_she_swings_past() {
    let mut s = sim();
    s.call(&json!({"op": "new_world", "seed": 1, "number": 0, "body": 0})).unwrap();
    let here = |s: &Sim| s.worlds.iter().position(|w| w.her.here).unwrap();
    let w = here(&s);
    let x = s.rules.kinds.new_thing("Star ship").unwrap();
    let h = &mut s.worlds[w].her;
    h.bag.push(x);
    (h.realm, h.p, h.orbit) = (astralgal::daughter::Realm::Space, [0.0, 0.0, 16.0], 16.0);
    let told = astralgal::system::sketch(&s.worlds[w], &s.rules)["bodies"].to_string();
    assert!(told.contains("swinging past body"), "{told}");
    s.worlds[w].her.trip = Some(serde_json::from_value(json!({"from": 0, "to": 6, "left": 0.0, "there": 20.0})).unwrap());
    let ship = s.call(&json!({"op": "system", "world": w})).unwrap()["ship"].clone();
    assert!(ship["to"] == 6 && !ship["way"]["route"].as_array().unwrap().is_empty(), "{ship}");
    s.step(w, 64 * 21);
    let w = here(&s);
    assert!(s.worlds[w].her.trip.is_none() && s.worlds[w].body == 6);
}
