//! Lines: programs without an end, counted by real days where nobody looks on.
use astralgal::{world::At, Sim};
use serde_json::{json, Value};

fn data(name: &str) -> Value { serde_json::from_str(&std::fs::read_to_string(format!("../data/{name}.json")).unwrap()).unwrap() }
fn sim() -> Sim {
    let mut s = Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap();
    s.call(&json!({"op": "new_world", "seed": 0, "number": 0})).unwrap();
    // No accidents and no sleep, so that a test is about the job.
    s.rules.g["blow_every_seconds"] = json!(1e12);
    s.rules.g["trapped_every_seconds"] = json!(1e12);
    for a in s.rules.planets.awake.iter_mut() { *a = 255 }
    s.worlds[0].her.mother = Some((0.0, "here".into()));
    (s.worlds[0].her.bonded, s.worlds[0].her.linked) = (true, true);
    s
}
fn sp(s: &Sim, n: &str) -> u8 { s.rules.species.iter().position(|x| x.name == n).unwrap() as u8 }
fn stuff(s: &Sim, n: &str) -> u8 { s.rules.matter.all.iter().position(|x| x.name == n).unwrap() as u8 }
fn one(s: &Sim, n: &str) -> u32 { let k = sp(s, n); s.worlds[0].all.iter().find(|c| c.sp == k && !c.space).unwrap_or_else(|| panic!("no {n}")).id }
/// Give it a program from beside it. She is certain to be obeyed.
fn tell_all(s: &mut Sim, id: u32, mut q: Value) -> Value {
    let w = &mut s.worlds[0];
    let i = w.at(id).unwrap();
    w.her.p = w.all[i].p;
    w.all[i].fuel.energy = s.rules.energy.diets[w.all[i].sp as usize].store;
    w.her.sure = vec![(id, 5)];
    (q["do"], q["id"]) = (json!("program"), json!(id));
    s.call(&json!({"op": "plan", "world": 0, "steps": [q]})).unwrap();
    s.step(0, 8);
    s.worlds[0].her.results[0].clone()
}
fn piled(s: &Sim, n: &str) -> u16 { let m = stuff(s, n); s.worlds[0].piles.iter().filter(|p| p.m == m && p.gone == 0.0).map(|p| p.n).sum() }
fn job(s: &mut Sim, id: u32) -> &mut astralgal::jobs::Job { s.worlds[0].get(id).unwrap().job.as_mut().unwrap() }
fn lines(s: &mut Sim, now: f64, live: bool) -> Value { s.call(&json!({"op": "lines", "now": now, "live": live})).unwrap() }
const NOW: f64 = 1.8e9;
const DAY: f64 = 86400.0;

#[test]
fn a_line_that_has_done_one_round_goes_on_while_nobody_looks() {
    let mut s = sim();
    let id = one(&s, "Crow");
    let x = tell_all(&mut s, id, json!({"repeat": "until stopped", "steps": [{"job": "collect", "item": "Fiber", "count": 2}]}));
    assert_eq!(x["ok"], true, "{x}");
    lines(&mut s, NOW, true);
    let x = lines(&mut s, NOW + DAY, false);
    assert_eq!((x["report"][0]["lines"][0]["rounds"].as_u64(), x["report"][0]["lines"][0]["waits"].as_bool(), piled(&s, "Fiber")), (Some(0), Some(true), 0), "{x}");
    for _ in 0..1800 { if job(&mut s, id).proved { break } s.step(0, 64) }
    assert!(job(&mut s, id).proved, "no round in half an hour");
    let had = piled(&s, "Fiber");
    // While she looks on nothing is counted, since it is acted out.
    assert_eq!(lines(&mut s, NOW + DAY + 60.0, true)["report"], json!([]));
    let x = lines(&mut s, NOW + 3.0 * DAY + 120.0, true);
    assert_eq!((x["report"][0]["lines"][0]["rounds"].as_u64(), x["report"][0]["lines"][0]["made"]["Fiber"].as_u64()), (Some(24), Some(48)), "{x}");
    assert!((48..=50).contains(&(piled(&s, "Fiber") - had)), "{had} {}", piled(&s, "Fiber"));
    assert_eq!((x["lines"].as_u64(), x["most"].as_u64()), (Some(1), Some(6)));
    // It works on afterwards.
    let n = piled(&s, "Fiber");
    for _ in 0..1800 { if piled(&s, "Fiber") > n { break } s.step(0, 64) }
    assert!(piled(&s, "Fiber") > n);
}
#[test]
fn a_map_kept_as_text_is_counted_once_and_given_back() {
    let mut s = sim();
    let id = one(&s, "Crow");
    tell_all(&mut s, id, json!({"repeat": "until stopped", "steps": [{"job": "collect", "item": "Fiber", "count": 2}]}));
    job(&mut s, id).proved = true;
    lines(&mut s, NOW, true);
    let text = s.call(&json!({"op": "keep_map", "world": 0})).unwrap();
    let mut b = Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap();
    b.call(&json!({"op": "new_world", "seed": 5, "number": 5})).unwrap();
    assert_eq!(b.call(&json!({"op": "shelve", "maps": [text]})).unwrap(), 1);
    let x = lines(&mut b, NOW + 10.0 * DAY, true);
    assert_eq!(x["report"][0]["lines"][0]["made"]["Fiber"], 240, "{}", x["report"]);
    assert_eq!((x["more"].as_bool(), x["lines"].as_u64()), (Some(false), Some(1)));
    assert!(x["kept"]["text"].is_string());
    let again = lines(&mut b, NOW + 10.0 * DAY + 60.0, true);
    assert_eq!((again["report"].clone(), again["kept"].clone()), (json!([]), Value::Null));
    // The text it gave back is up to date.
    let mut c = Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap();
    c.call(&json!({"op": "new_world", "seed": 5, "number": 5})).unwrap();
    c.call(&json!({"op": "shelve", "maps": [x["kept"]["text"]]})).unwrap();
    assert_eq!(lines(&mut c, NOW + 10.0 * DAY + 60.0, true)["report"], json!([]));
}
#[test]
fn what_one_line_brings_the_next_one_uses() {
    let mut s = sim();
    let (crow, bee) = (one(&s, "Crow"), one(&s, "Honeybee"));
    tell_all(&mut s, bee, json!({"repeat": "until stopped", "steps": [{"job": "refine", "material": "Canvas"}]}));
    tell_all(&mut s, crow, json!({"repeat": "until stopped", "steps": [{"job": "collect", "item": "Fiber", "count": 2}, {"job": "transfer", "to": bee}, {"job": "collect", "item": "Resin", "count": 1}, {"job": "transfer", "to": bee}]}));
    for id in [crow, bee] { job(&mut s, id).proved = true }
    lines(&mut s, NOW, true);
    let x = lines(&mut s, NOW + 5.0 * DAY, true);
    println!("{}", x["report"][0]["lines"]);
    let made = x["report"][0]["lines"].as_array().unwrap().iter().find_map(|l| l["made"]["Canvas"].as_u64()).unwrap_or(0);
    assert!(made >= 30, "{x}");
    assert!(piled(&s, "Canvas") >= made as u16);
}
#[test]
fn a_line_outlasts_its_animal_if_another_can_take_over() {
    let mut s = sim();
    let wolf = one(&s, "Wolf");
    let x = tell_all(&mut s, wolf, json!({"repeat": "until stopped", "steps": [{"job": "scout", "seconds": 60}]}));
    assert_eq!(x["ok"], true, "{x}");
    job(&mut s, wolf).proved = true;
    // Nothing it eats is left.
    let k = sp(&s, "Wolf");
    let prey = s.rules.eats[k as usize].clone();
    let gone: Vec<u32> = s.worlds[0].all.iter().filter(|c| prey.contains(&c.sp)).map(|c| c.id).collect();
    for id in gone { s.worlds[0].leave(id); }
    let (many, iron) = (s.worlds[0].count[k as usize], s.worlds[0].get(wolf).unwrap().iron as f64);
    lines(&mut s, NOW, true);
    let x = lines(&mut s, NOW + (iron + 1.0) * DAY, false);
    let l = &x["report"][0]["lines"][0];
    assert!(l["took_over_from"].is_string() && l["id"] != wolf, "{x}");
    assert_eq!(s.worlds[0].count[k as usize], many - 1);
    let x = lines(&mut s, NOW + 199.0 * DAY, false);
    assert!(x["report"][0]["lines"][0]["stopped"].is_string(), "{x}");
    assert_eq!(x["lines"], 0);
}
#[test]
fn she_can_have_four_lines_and_one_for_each_room() {
    let mut s = sim();
    s.worlds[0].her.lines = 6;
    let id = one(&s, "Crow");
    let go = |s: &mut Sim, q: Value| tell_all(s, id, q);
    let x = go(&mut s, json!({"repeat": "until stopped", "steps": [{"job": "collect", "item": "Fiber", "count": 2}]}));
    assert!(x["ok"] == false && x["text"].as_str().unwrap().contains("6 lines"), "{x}");
    assert_eq!(go(&mut s, json!({"steps": [{"job": "collect", "item": "Fiber", "count": 2}]}))["ok"], true);
    s.worlds[0].her.room = 3;
    assert_eq!(go(&mut s, json!({"repeat": "until stopped", "steps": [{"job": "collect", "item": "Fiber", "count": 2}]}))["ok"], true);
}
#[test]
fn a_store_that_lines_filled_begins_a_work_which_then_uses_it_up_day_by_day() {
    let mut s = sim();
    let id = one(&s, "Crow");
    let p = s.worlds[0].all[s.worlds[0].at(id).unwrap()].p;
    tell_all(&mut s, id, json!({"repeat": "until stopped", "steps": [{"job": "collect", "item": "Fiber", "count": 2}]}));
    job(&mut s, id).proved = true;
    // What she lays there by hand is in the store, but does not count at the start.
    let m = stuff(&s, "Fiber");
    let ground = s.worlds[0].piles.len();
    assert_eq!(ground, 0);
    astralgal::jobs::pile(&mut s.worlds[0], m, 10, At { space: false, p });
    let midnight = 20_000.0 * DAY;
    let site = json!({"place": [0, 0, 0, 6], "p": p, "begun": false, "begin": {"Fiber": 60}, "uses": {"Fiber": 30}});
    let ask = |s: &mut Sim, now: f64, live: bool| s.call(&json!({"op": "lines", "now": now, "live": live, "since": 0, "site": site})).unwrap();
    ask(&mut s, midnight, true);
    let x = ask(&mut s, midnight + 6.0 * DAY + 5.0, false);
    let d = &x["days"][0]["days"];
    // 24 a day: 24, 48, 72 and it has begun; then 6 fewer on each day.
    let store = |k: i64| (d[&(20_000 + k).to_string()]["store"]["Fiber"][0].as_i64().unwrap(), d[&(20_000 + k).to_string()]["store"]["Fiber"][1].as_i64().unwrap(), d[&(20_000 + k).to_string()]["begun"].as_bool().unwrap());
    assert_eq!([store(0), store(1), store(2), store(3), store(5)].map(|x| x.2), [false, false, true, true, true], "{d}");
    assert_eq!((store(0).0, store(0).1, store(2).0, store(3).0, store(5).0), (34, 24, 82, 76, 64), "{d}");
    assert_eq!((d["20003"]["least"].as_i64(), d["20003"]["made"]["Fiber"].as_i64(), d["20003"]["lines"].as_i64(), x["begun"].as_bool()), (Some(12), Some(24), Some(1), Some(true)), "{d}");
    // Midnight while she looks on ends a day too.
    let x = ask(&mut s, midnight + 7.0 * DAY - 30.0, true);
    assert!(x["days"][0]["days"]["20006"].is_null());
    let x = ask(&mut s, midnight + 7.0 * DAY + 30.0, true);
    assert_eq!(x["days"][0]["days"]["20006"]["over"], true, "{x}");
}
