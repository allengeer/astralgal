//! Her jump: up and down, over a block, onto a step, and when she cannot.
use astralgal::{world::*, Sim};
use serde_json::{json, Value};
fn data(name: &str) -> Value { serde_json::from_str(&std::fs::read_to_string(format!("../data/{name}.json")).unwrap()).unwrap() }
fn at(x: usize, y: usize, d: usize) -> usize { (d * 64 + y) * 64 + x }
/// Flat rock with open land over it, and her on it at 20.5, 20.5, depth 16.
fn floor() -> Sim {
    let mut s = Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap();
    s.call(&json!({"op": "new_world", "seed": 1})).unwrap();
    let w = &mut s.worlds[0];
    w.portals.clear();
    for y in 10..40 { for x in 10..40 { for d in 12..17 { w.grid[at(x, y, d)] = 4 } w.grid[at(x, y, 17)] = 8 } }
    w.her.p = [20.5, 20.5, 16.5];
    w.her.fuel.energy = 80.0;
    s
}
fn jump(s: &mut Sim, step: Value) -> (Value, f32) {
    s.call(&json!({"op": "plan", "world": 0, "steps": [step]})).unwrap();
    let mut top = f32::INFINITY;
    for _ in 0..90 { s.step(0, 1); top = top.min(s.worlds[0].her.p[2]); assert!(s.worlds[0].grid[cell(s.worlds[0].her.p)] < 8, "in rock at {:?}", s.worlds[0].her.p) }
    (s.worlds[0].her.results[0].clone(), top)
}
fn near(a: [f32; 3], b: [f32; 3]) -> bool { a.iter().zip(b).all(|(a, b)| (a - b).abs() < 0.01) }

#[test]
fn on_the_spot_and_again_after_a_moment() {
    let mut s = floor();
    let (r, top) = jump(&mut s, json!({"do": "jump"}));
    println!("{r} {top}");
    assert!(r["ok"] == true && (14.45..14.6).contains(&top) && near(s.worlds[0].her.p, [20.5, 20.5, 16.5]));
    assert!(s.worlds[0].her.fuel.energy < 79.1);
    let (r, _) = jump(&mut s, json!({"do": "jump"}));
    assert!(r["ok"] == false, "{r}");
    s.step(0, 64);
    assert!(jump(&mut s, json!({"do": "jump"})).0["ok"] == true);
}
#[test]
fn over_a_block_and_onto_a_step() {
    let mut s = floor();
    s.worlds[0].grid[at(21, 20, 16)] = 10;
    let (r, _) = jump(&mut s, json!({"do": "jump", "toward": [1, 0]}));
    let p = s.worlds[0].her.p;
    assert!(r["ok"] == true && p[0] > 22.0 && p[2] == 16.5, "{r} {p:?}");
    let mut s = floor();
    for x in 21..30 { s.worlds[0].grid[at(x, 20, 16)] = 8 }
    let (r, _) = jump(&mut s, json!({"do": "jump", "toward": [1, 0]}));
    let p = s.worlds[0].her.p;
    assert!(r["text"] == "She jumped up." && p[0] > 21.0 && p[2] == 15.5, "{r} {p:?}");
    let mut s = floor();
    for x in 21..30 { for d in 12..17 { s.worlds[0].grid[at(x, 20, d)] = 8 } }
    let (r, _) = jump(&mut s, json!({"do": "jump", "toward": [1, 0]}));
    let p = s.worlds[0].her.p;
    assert!(r["ok"] == true && p[0] < 21.0 && p[2] == 16.5, "{r} {p:?}");
}
#[test]
fn when_she_cannot() {
    let mut s = floor();
    s.worlds[0].grid[at(20, 20, 15)] = 8;
    assert!(jump(&mut s, json!({"do": "jump"})).0["text"].as_str().unwrap().contains("no room"));
    let mut s = floor();
    s.worlds[0].her.fuel.energy = 5.0;
    assert!(jump(&mut s, json!({"do": "jump"})).0["text"].as_str().unwrap().contains("too weak"));
    // In water it is a stroke upward.
    let mut s = floor();
    s.worlds[0].her.bred.swims = true;
    for d in 12..17 { s.worlds[0].grid[at(20, 20, d)] = 6 }
    let (_, top) = jump(&mut s, json!({"do": "jump"}));
    assert!(top < 15.55 && s.worlds[0].her.p[2] <= top + 0.05, "a stroke up, and then she floats up: {top}");
}
/// Branches over her do not catch her: she comes down again. Who jumps in a tree stays in it.
#[test]
fn under_a_tree() {
    let mut s = floor();
    for y in 10..40 { for x in 10..40 { for d in 14..16 { s.worlds[0].grid[at(x, y, d)] = 3 } } }
    let (r, top) = jump(&mut s, json!({"do": "jump"}));
    assert!(r["ok"] == true && top < 14.6 && near(s.worlds[0].her.p, [20.5, 20.5, 16.5]), "{r} {top} {:?}", s.worlds[0].her.p);
    s.worlds[0].her.p = [20.5, 20.5, 15.5];
    s.step(0, 64);
    assert_eq!(s.worlds[0].her.p[2], 15.5);
}
