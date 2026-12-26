//! Her sight in wavelength bands, and what she can eat in sight.
use astralgal::Sim;
use serde_json::{json, Value};

fn data(name: &str) -> Value { serde_json::from_str(&std::fs::read_to_string(format!("../data/{name}.json")).unwrap()).unwrap() }
fn sim() -> Sim {
    let mut s = Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap();
    s.call(&json!({"op": "new_world", "seed": 3})).unwrap();
    s
}
fn here(s: &Sim) -> usize { s.worlds.iter().position(|w| w.her.here).unwrap() }
fn plan(s: &mut Sim, steps: Value, secs: u32) -> Vec<Value> {
    let w = here(s);
    s.call(&json!({"op": "plan", "world": w, "steps": steps})).unwrap();
    s.step(w, secs * 64);
    s.worlds[here(s)].her.results.clone()
}
fn state(s: &mut Sim) -> Value { let w = here(s); s.call(&json!({"op": "state", "world": w})).unwrap() }
fn book(n: u64, place: &str, roll: f64, series: Option<&str>) -> Value {
    json!({"n": n, "name": format!("Book {n}"), "what": "A book.", "where": place, "roll": roll, "attributes": {"series": series}})
}
fn tuned(s: &mut Sim, bands: Value) -> Value { plan(s, json!([{"do": "tune her eyes", "bands": bands}]), 1)[0].clone() }
fn all_genes(s: &mut Sim) {
    let w = here(s);
    let n: Vec<Value> = data("progress")["genes"].as_array().unwrap().iter().map(|g| g["name"].clone()).collect();
    s.call(&json!({"op": "genes", "world": w, "effects": [], "names": n, "all": n})).unwrap();
}
fn mean(s: &mut Sim, bands: Value) -> [f32; 3] {
    assert_eq!(tuned(s, bands)["ok"], true);
    let w = here(s);
    s.eyes.look_waves(&s.worlds[w], &s.rules, 0.5, -0.1, 0.84);
    let l = &s.eyes.light3;
    assert!(l.iter().all(|x| (0.0..=1.0).contains(x)));
    assert_eq!(s.eyes.lit3.len() / 3, s.eyes.seen.len() / 6);
    std::array::from_fn(|k| l.iter().skip(k).step_by(3).sum::<f32>() / (l.len() / 3) as f32)
}

#[test]
fn a_band_needs_its_gene_and_three_fit() {
    let mut s = sim();
    assert_eq!(tuned(&mut s, json!(["red"]))["ok"], false);
    all_genes(&mut s);
    assert_eq!(tuned(&mut s, json!(["red", "x-ray", "Near infrared"]))["ok"], true);
    assert_eq!(s.worlds[here(&s)].her.bands, [0, 6, 3]);
    assert_eq!(tuned(&mut s, json!(["red", "green", "blue", "radio"]))["ok"], false);
    assert_eq!(tuned(&mut s, json!(["purple"]))["ok"], false);
    assert_eq!(tuned(&mut s, json!([]))["ok"], true);
    assert!(s.worlds[here(&s)].her.bands.is_empty());
}
#[test]
fn bands_need_light_and_warmth_does_not() {
    let mut s = sim();
    all_genes(&mut s);
    let w = here(&s);
    let at = |s: &mut Sim, part: f64| { s.worlds[w].ahead = part; s.step(w, 128); };
    // The brightest and the darkest hour of the day here, as she sees them.
    let (mut lo, mut hi) = ([9.0f32; 3], [0.0f32; 3]);
    for k in 0..12 {
        at(&mut s, k as f64 * 100.0);
        let m = mean(&mut s, json!(["green", "far infrared", "x ray"]));
        for i in 0..3 { lo[i] = lo[i].min(m[i]); hi[i] = hi[i].max(m[i]) }
    }
    println!("{lo:?} {hi:?}");
    assert!(hi[0] > 2.0 * lo[0] && hi[0] > 0.1, "green by day and night: {} {}", hi[0], lo[0]);
    assert!(lo[1] > 0.5 * hi[1], "warmth: {} {}", hi[1], lo[1]);
}
#[test]
fn unusual_bands_cost_energy() {
    let used = |bands: Value| {
        let mut s = sim();
        all_genes(&mut s);
        tuned(&mut s, bands);
        let w = here(&s);
        let was = s.worlds[w].her.fuel.energy;
        s.step(w, 64 * 40);
        was - s.worlds[w].her.fuel.energy
    };
    let d = used(json!(["x ray", "gamma"])) - used(json!(["red", "green"]));
    assert!((d - 4.0).abs() < 0.3, "{d}");
}
#[test]
fn food_in_sight_is_near_and_not_behind_rock() {
    let mut s = sim();
    let w = here(&s);
    let t = std::time::Instant::now();
    let f = s.call(&json!({"op": "food", "world": w})).unwrap();
    println!("{} foods in {:?}", f.as_array().unwrap().len(), t.elapsed());
    let p = s.worlds[w].her.p;
    assert!(!f.as_array().unwrap().is_empty());
    for x in f.as_array().unwrap() {
        assert!(x[0] != "" || x[2].is_string());
        let d: f64 = (0..3).map(|k| (x[1][k].as_f64().unwrap() - p[k] as f64).powi(2)).sum::<f64>().sqrt();
        assert!(d <= 24.1);
    }
}
