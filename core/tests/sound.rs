//! Sound: fading, delay, muffling and echoes, by the numbers in world.json.
use astralgal::{sound::heard, world::*, Sim};
use serde_json::{json, Value};

fn data(n: &str) -> Value {
    serde_json::from_str(&std::fs::read_to_string(format!("{}/../data/{n}.json", env!("CARGO_MANIFEST_DIR"))).unwrap()).unwrap()
}
/// An empty map of one zone.
fn sim(zone: u8) -> Sim {
    let mut s = Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap();
    s.call(&json!({"op": "new_world", "seed": 1})).unwrap();
    s.worlds[0].grid.fill(zone);
    s
}
fn near(a: &Value, b: f64) -> bool {
    (a.as_f64().unwrap() - b).abs() < 0.05 * b.abs().max(0.1)
}

#[test]
fn it_fades_and_takes_time() {
    let s = sim(2);
    let (a, b) = ([20.5, 20.5, 14.5], [30.5, 20.5, 14.5]);
    let h = heard(&s.worlds[0], &s.rules, 60.0, a, b);
    assert_eq!(h.len(), 1, "open air has no echoes");
    assert!(near(&h[0][0], 60.0 - 20.0 - 4.0) && near(&h[0][1], 10.0 / 34.0) && near(&h[0][2], 12000.0 / 1.625), "{h:?}");
    // A normal sound reaches 28 cells of air, and no further.
    let at = |d: f32| heard(&s.worlds[0], &s.rules, 40.0, [10.5, 20.5, 14.5], [10.5 + d, 20.5, 14.5]).len();
    assert_eq!((at(26.0), at(30.0)), (1, 0));
}

#[test]
fn rock_muffles_and_walls_send_it_back() {
    let mut s = sim(2);
    for y in 0..64 { for z in 0..24 { s.worlds[0].grid[(z * 64 + y) * 64 + 40] = ROCK } }
    // Both on the same side of a cliff ten cells away: the straight copy, then the echo.
    let h = heard(&s.worlds[0], &s.rules, 60.0, [30.5, 30.5, 14.5], [28.5, 30.5, 14.5]);
    assert!(h.len() >= 2 && h[0][4] == false && h[1..].iter().all(|e| e[4] == true) && h.len() <= 7, "{h:?}");
    let path = 9.0 + 11.0;
    assert!(h[1..].iter().any(|e| near(&e[0], 60.0 - 20.0 * f64::log10(path) - 0.4 * path - 3.0) && near(&e[1], path / 34.0)), "{h:?}");
    // Through the cliff: muffled.
    let h = heard(&s.worlds[0], &s.rules, 60.0, [36.5, 30.5, 14.5], [44.5, 30.5, 14.5]);
    assert!(h[0][2] == 500.0 && h.iter().all(|e| e[4] == false), "{h:?}");
}

#[test]
fn the_surface_of_the_sea_keeps_most_of_it() {
    let mut s = sim(2);
    for c in 20 * 4096..32 * 4096 { s.worlds[0].grid[c] = 6 }
    let h = heard(&s.worlds[0], &s.rules, 60.0, [30.5, 30.5, 18.5], [30.5, 30.5, 22.5]);
    assert!(h[0][0].as_f64().unwrap() < 60.0 - 12.0 - 30.0 && !h.is_empty(), "{h:?}");
}
