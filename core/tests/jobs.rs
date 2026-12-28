//! Animals with a program: each of the seven jobs, a load handed on, and what comes before work.
use astralgal::{world::*, Sim};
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
fn tell(s: &mut Sim, id: u32, steps: Value) -> Value { tell_all(s, id, json!({"steps": steps})) }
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
/// Step until it has no program left, or time is up. Gives back what was said about jobs.
fn wait(s: &mut Sim, id: u32, secs: u32) -> (bool, Vec<String>) {
    let mut said = vec![];
    for _ in 0..secs {
        s.step(0, 64);
        let w = &mut s.worlds[0];
        said.extend(w.events.drain(..).filter(|e| e["kind"] == "jobs").map(|e| e["text"].as_str().unwrap().to_string()));
        if w.at(id).is_none_or(|i| w.all[i].job.is_none()) { return (true, said) }
    }
    (false, said)
}
fn piled(s: &Sim, n: &str) -> u16 { let m = stuff(s, n); s.worlds[0].piles.iter().filter(|p| p.m == m && p.gone == 0.0).map(|p| p.n).sum() }
fn at(s: &Sim, id: u32) -> P { let w = &s.worlds[0]; w.all[w.at(id).unwrap()].p }

#[test]
fn a_crow_collects_more_than_it_can_carry_and_brings_it_back() {
    let mut s = sim();
    let id = one(&s, "Crow");
    let from = at(&s, id);
    let x = tell(&mut s, id, json!([{"job": "collect", "item": "Fiber", "count": 5}]));
    assert_eq!(x["ok"], true, "{x}");
    let (done, said) = wait(&mut s, id, 1800);
    assert!(done, "{said:?} {}", s.call(&json!({"op": "state", "world": 0})).unwrap()["jobs"]);
    assert_eq!(piled(&s, "Fiber"), 5, "{said:?}");
    assert!(s.worlds[0].piles.iter().filter(|p| p.gone == 0.0).all(|p| (p.at.p[0] - from[0]).hypot(p.at.p[1] - from[1]) < 2.5 && s.worlds[0].rests(cell(p.at.p), true)), "{said:?} {from:?} {:?}", s.worlds[0].piles.iter().map(|p| (p.n, p.at.p)).collect::<Vec<_>>());
}
#[test]
fn a_caribou_a_crow_and_a_honeybee_make_canvas_together() {
    let mut s = sim();
    let (crow, bee, deer) = (one(&s, "Crow"), one(&s, "Honeybee"), one(&s, "Caribou"));
    // Nobody who would eat one of them.
    let three = ["Crow", "Honeybee", "Caribou"].map(|n| sp(&s, n));
    let hunts: Vec<bool> = s.rules.eats.iter().enumerate().map(|(k, e)| !three.contains(&(k as u8)) && three.iter().any(|x| e.contains(x))).collect();
    s.worlds[0].all.retain(|c| !hunts[c.sp as usize]);
    // The other crows would eat the bee as well.
    s.worlds[0].all.retain(|c| c.sp != three[0] || c.id == crow);
    let ok = |x: Value| assert_eq!(x["ok"], true, "{x}");
    ok(tell(&mut s, bee, json!([{"job": "refine", "material": "Canvas"}])));
    let (p, w) = (at(&s, deer), &mut s.worlds[0]);
    let place = [w.number as i64, w.star as i64, w.body as i64].into_iter().chain(p.map(|x| x as i64)).chain([0, w.section as i64]).collect();
    w.her.names.push(astralgal::matter::Name { name: "The store".into(), what: "spot".into(), place, by: "Daughter".into(), time: 0.0, body: Value::Null });
    ok(tell(&mut s, deer, json!([{"job": "collect", "item": "Fiber", "count": 3}, {"job": "return", "to": "the store"}])));
    // The bee has no way to where the caribou walks, so the caribou fills a store and the crow brings it over.
    ok(tell_all(&mut s, crow, json!({"repeat": "until stopped", "steps": [{"job": "collect", "item": "Resin", "count": 1}, {"job": "transfer", "to": bee}, {"job": "transfer", "item": "Fiber", "count": 3, "from": "the store", "to": bee}]})));
    let mut all = vec![];
    for _ in 0..4 {
        let (_, said) = wait(&mut s, bee, 900);
        all.extend(said);
        if piled(&s, "Canvas") > 0 { break }
        if s.worlds[0].at(bee).is_some() { tell(&mut s, bee, json!([{"job": "refine", "material": "Canvas"}])); }
    }
    assert_eq!(piled(&s, "Canvas"), 1, "{all:#?} {}", s.call(&json!({"op": "state", "world": 0})).unwrap()["piles"]);
}
#[test]
fn a_pack_animal_moves_a_store_in_several_trips() {
    let mut s = sim();
    let (deer, wolf) = (one(&s, "Caribou"), one(&s, "Wolf"));
    // The wolf stands on the same land, some way off.
    let there = s.worlds[0].all.iter().filter(|c| c.sp == sp(&s, "Caribou")).map(|c| c.p).max_by(|a, b| line(*a, at(&s, deer)).total_cmp(&line(*b, at(&s, deer)))).unwrap();
    s.worlds[0].get(wolf).unwrap().p = there;
    let clay = stuff(&s, "Clay");
    let p = at(&s, deer);
    astralgal::jobs::pile(&mut s.worlds[0], clay, 20, At { space: false, p });
    // It stays there.
    let t = s.worlds[0].time();
    s.worlds[0].get(wolf).unwrap().order = Some((Order::Stay, t + 9000.0));
    let to = at(&s, wolf);
    let x = tell(&mut s, deer, json!([{"job": "transfer", "item": "Clay", "from": "start", "to": wolf}]));
    assert_eq!(x["ok"], true, "{x}");
    let (done, said) = wait(&mut s, deer, 3600);
    let near: u16 = s.worlds[0].piles.iter().filter(|x| x.m == clay && line(x.at.p, to) < 4.0).map(|x| x.n).sum();
    assert!(done && near == 20, "{near} {} {said:?} {p:?} {to:?} {:?}", piled(&s, "Clay"), s.worlds[0].piles.iter().map(|p| (p.n, p.at.p)).collect::<Vec<_>>());
}
#[test]
fn a_load_goes_from_one_worker_to_another_and_to_daughter() {
    let mut s = sim();
    let (a, b) = { let k = sp(&s, "Caribou"); let mut i = s.worlds[0].all.iter().filter(|c| c.sp == k); (i.next().unwrap().id, i.next().unwrap().id) };
    let shell = stuff(&s, "Shell");
    tell(&mut s, b, json!([{"job": "follow", "who": a, "seconds": 600}]));
    tell(&mut s, a, json!([{"job": "transfer", "to": b}]));
    s.worlds[0].get(a).unwrap().job.as_mut().unwrap().stuff.push((shell, 3));
    // It failed at once if it had nothing yet, so give it the job again with its load.
    tell(&mut s, a, json!([{"job": "transfer", "item": "Shell", "from": "start", "to": b}]));
    let p = at(&s, a);
    astralgal::jobs::pile(&mut s.worlds[0], shell, 3, At { space: false, p });
    let has = |s: &Sim| { let w = &s.worlds[0]; w.all[w.at(b).unwrap()].job.as_ref().map_or(0, |j| j.stuff.iter().filter(|x| x.0 == shell).map(|x| x.1).sum::<u16>()) };
    for _ in 0..300 { s.step(0, 64); if has(&s) >= 3 { break } }
    assert!(has(&s) >= 3, "{} {}", has(&s), piled(&s, "Shell"));
    let x = tell(&mut s, a, json!([{"job": "transfer", "item": "Shell", "count": 2, "from": b, "to": "daughter"}]));
    assert_eq!(x["ok"], true, "{x}");
    let (done, said) = wait(&mut s, a, 900);
    let hers = s.worlds[0].her.stuff.iter().filter(|x| x.0 == shell).map(|x| x.1).sum::<u32>() as u16;
    assert!(done && hers + piled(&s, "Shell") >= 2, "{hers} {said:?}");
}
#[test]
fn a_round_that_came_to_nothing_is_not_tried_again_at_once() {
    let mut s = sim();
    let id = one(&s, "Caribou");
    tell_all(&mut s, id, json!({"repeat": "until stopped", "steps": [{"job": "transfer", "to": "daughter"}]}));
    let (_, said) = wait(&mut s, id, 50);
    assert!(said.len() <= 4, "{said:?}");
}
#[test]
fn a_wolf_scouts_one_way_and_tells_her_whom_it_saw() {
    let mut s = sim();
    let id = one(&s, "Wolf");
    s.worlds[0].her.known.clear();
    assert_eq!(tell(&mut s, id, json!([{"job": "scout", "seconds": 120}]))["ok"], true);
    let (done, said) = wait(&mut s, id, 900);
    assert!(done && said.iter().any(|x| x.contains("has scouted")), "{said:?}");
    assert!(!s.worlds[0].her.known.is_empty());
}
#[test]
fn a_bat_looks_for_a_species_and_a_crow_for_an_item() {
    let mut s = sim();
    let id = one(&s, "Bat");
    assert_eq!(tell(&mut s, id, json!([{"job": "look for", "what": "Honeybee"}]))["ok"], true);
    let (done, said) = wait(&mut s, id, 1800);
    assert!(done && said.iter().any(|x| x.contains("found honeybee")), "{said:?}");
    let id = one(&s, "Crow");
    assert_eq!(tell(&mut s, id, json!([{"job": "look for", "what": "Wood"}, {"job": "return", "to": "found"}]))["ok"], true);
    let (done, said) = wait(&mut s, id, 1800);
    assert!(done && said.iter().any(|x| x.contains("found Wood")), "{said:?}");
}
#[test]
fn a_caribou_follows_and_stays_close() {
    let mut s = sim();
    let (id, wolf) = (one(&s, "Caribou"), one(&s, "Wolf"));
    let near = at(&s, id);
    s.worlds[0].get(wolf).unwrap().p = near;
    assert_eq!(tell(&mut s, id, json!([{"job": "follow", "who": wolf, "seconds": 60}]))["ok"], true);
    s.step(0, 64 * 50);
    let far = line(at(&s, id), at(&s, wolf));
    let (done, said) = wait(&mut s, id, 900);
    assert!(done && far < 10.0, "{far} {said:?}");
}
#[test]
fn a_crow_builds_a_wall_and_an_object() {
    let mut s = sim();
    let id = one(&s, "Crow");
    let p = At { space: false, p: at(&s, id) };
    let wood = stuff(&s, "Wood");
    astralgal::jobs::pile(&mut s.worlds[0], wood, 8, p);
    assert_eq!(tell(&mut s, id, json!([{"job": "build", "shape": "wall", "material": "Wood", "size": 3}]))["ok"], true);
    let (done, said) = wait(&mut s, id, 1800);
    let n = s.worlds[0].blocks.len();
    assert!(done && n >= 3, "{n} {said:?}");
    assert_eq!(n as u16 + piled(&s, "Wood"), 8, "nothing is lost or made up: {said:?}");
    let p = At { space: false, p: at(&s, id) };
    let parts: Vec<_> = { let k = &s.rules.kinds; k.made.iter().find(|m| m.name == "Lantern").unwrap().parts.iter().map(|&f| k.fresh(f)).collect() };
    for x in parts { s.worlds[0].things.push((x, p)) }
    assert_eq!(tell(&mut s, id, json!([{"job": "build", "object": "Lantern"}]))["ok"], true);
    let (done, said) = wait(&mut s, id, 1200);
    assert!(done && s.worlds[0].things.iter().any(|x| x.0.title(&s.rules.kinds) == "Lantern"), "{said:?}");
}
#[test]
fn a_workshop_uses_what_lies_beside_it_and_pays_itself() {
    let mut s = sim();
    let id = one(&s, "Coral");
    let p = At { space: false, p: at(&s, id) };
    let (shell, sand) = (stuff(&s, "Shell"), stuff(&s, "Sand"));
    astralgal::jobs::pile(&mut s.worlds[0], shell, 4, p);
    astralgal::jobs::pile(&mut s.worlds[0], sand, 2, p);
    let mine = s.worlds[0].her.fuel.energy;
    let x = tell(&mut s, id, json!([{"job": "refine", "material": "Mortar", "count": 2}]));
    assert_eq!(x["ok"], true, "{x}");
    let (done, said) = wait(&mut s, id, 900);
    assert!(done, "{said:?}");
    assert_eq!((piled(&s, "Mortar"), piled(&s, "Shell"), piled(&s, "Sand")), (2, 0, 0));
    assert!(mine - s.worlds[0].her.fuel.energy < 10.0 + 900.0);
}
#[test]
fn what_makes_no_sense_is_refused_and_says_why() {
    let mut s = sim();
    let why = |x: Value| { assert_eq!(x["ok"], false, "{x}"); x["text"].as_str().unwrap().to_string() };
    let (oak, wolf, crow, bee) = (one(&s, "Oak"), one(&s, "Wolf"), one(&s, "Crow"), one(&s, "Honeybee"));
    assert!(why(tell(&mut s, oak, json!([{"job": "return"}]))).contains("cannot be programmed"));
    assert!(why(tell(&mut s, wolf, json!([{"job": "collect", "item": "Bone"}]))).contains("cannot collect"));
    assert!(why(tell(&mut s, crow, json!([{"job": "collect", "item": "Brick"}]))).contains("refined, not collected"));
    assert!(why(tell(&mut s, crow, json!([]))).contains("1 to 6"));
    s.worlds[0].her.mother = None;
    assert!(why(tell(&mut s, bee, json!([{"job": "refine", "material": "Canvas"}]))).contains("gene"));
}
#[test]
fn hunger_and_her_word_come_before_work_and_death_leaves_the_load() {
    let mut s = sim();
    let id = one(&s, "Crow");
    tell(&mut s, id, json!([{"job": "collect", "item": "Fiber", "count": 60}]));
    let resin = stuff(&s, "Resin");
    s.worlds[0].get(id).unwrap().job.as_mut().unwrap().stuff.push((resin, 2));
    s.worlds[0].get(id).unwrap().fuel.energy = 10.0;
    s.step(0, 64);
    let jobs = |s: &mut Sim| s.call(&json!({"op": "state", "world": 0})).unwrap()["jobs"].clone();
    assert_eq!(jobs(&mut s)[0]["state"], "eating");
    let store = s.rules.energy.diets[sp(&s, "Crow") as usize].store;
    let t = s.worlds[0].time();
    let c = s.worlds[0].get(id).unwrap();
    (c.fuel.energy, c.order) = (store, Some((Order::Stay, t + 5.0)));
    let before = at(&s, id);
    s.step(0, 64 * 3);
    assert!(line(at(&s, id), before) < 0.5, "it stays when told to");
    let i = s.worlds[0].at(id).unwrap();
    s.worlds[0].all[i].iron = 1;
    let (w, r) = (&mut s.worlds[0], &s.rules);
    w.hurt(r, i, 0);
    assert!(piled(&s, "Resin") >= 2);
}
#[test]
fn a_program_goes_on_after_a_visit_and_can_be_stopped() {
    let mut s = sim();
    let id = one(&s, "Crow");
    tell_all(&mut s, id, json!({"repeat": "until stopped", "steps": [{"job": "collect", "item": "Fiber", "count": 2}, {"job": "return", "to": "daughter"}]}));
    s.step(0, 64 * 5);
    let text = s.call(&json!({"op": "keep_map", "world": 0})).unwrap();
    let mut again = sim();
    assert_eq!(again.call(&json!({"op": "shelve", "maps": [text]})).unwrap(), 1);
    let i = again.worlds[0].at(id).unwrap();
    assert!(again.worlds[0].all[i].job.is_some());
    again.step(0, 64 * 30);
    again.call(&json!({"op": "plan", "world": 0, "steps": [{"do": "stop program", "id": id}]})).unwrap();
    again.step(0, 8);
    let i = again.worlds[0].at(id).unwrap();
    assert!(again.worlds[0].all[i].job.is_none());
}
#[test]
fn she_puts_materials_down_and_takes_them_up_again() {
    let mut s = sim();
    let clay = stuff(&s, "Clay");
    s.worlds[0].her.stuff = vec![(clay, 5)];
    s.call(&json!({"op": "plan", "world": 0, "steps": [{"do": "put", "item": "Clay", "portions": 3}]})).unwrap();
    s.step(0, 8);
    assert_eq!((piled(&s, "Clay"), s.worlds[0].her.stuff[0].1), (3, 2));
    s.call(&json!({"op": "plan", "world": 0, "steps": [{"do": "take", "item": "Clay"}]})).unwrap();
    s.step(0, 8);
    assert_eq!((piled(&s, "Clay"), s.worlds[0].her.stuff[0].1), (0, 5));
}
