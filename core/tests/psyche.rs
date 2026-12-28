//! The psyche: how each mind splits and moves, and what it does in a world.
use astralgal::{genetics::*, psyche::*, world::*, Sim};
use serde_json::{json, Value};

fn data(n: &str) -> Value {
    serde_json::from_str(&std::fs::read_to_string(format!("{}/../data/{n}.json", env!("CARGO_MANIFEST_DIR"))).unwrap()).unwrap()
}
fn sim() -> Sim { Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap() }
fn mind(id: &str) -> Psyche {
    let w = data("world");
    Psyche::read(w["psyche"]["psyches"].as_array().unwrap().iter().find(|m| m["id"] == id).unwrap()).unwrap()
}
fn well() -> Facts { Facts { energy: 0.7, seconds: 0.25, ..Facts::default() } }
fn lead(m: &Psyche, s: &State) -> String { s.lead.map_or("whole".into(), |l| m.segments[l as usize].name.clone()) }
/// Let time pass, and list who leads each time that changes.
fn pass(m: &Psyche, s: &mut State, f: &Facts, from: f64, to: f64) -> Vec<(f64, String)> {
    let (mut rng, mut out, mut t) = (Rng::new(3), vec![], from);
    while t < to {
        let was = lead(m, s);
        s.turn(m, f, t, &mut rng);
        if lead(m, s) != was { out.push((t, lead(m, s))) }
        t += 0.25;
    }
    out
}

#[test]
fn a_psyche_has_1_to_21_segments() {
    let of = |n: usize| json!({"id": "x", "name": "X", "broadcast_hz": 64, "segments": (0..n).map(|k| json!({"name": format!("S{k}"), "hz": k + 1})).collect::<Vec<_>>(), "stages": [{"name": "All", "awake": (0..n).map(|k| format!("S{k}")).collect::<Vec<_>>()}]});
    assert!(Psyche::read(&of(0)).unwrap_err().contains("1 to 21"));
    for n in 1..=21 { let m = Psyche::read(&of(n)).unwrap(); assert_eq!(State::new(&m, 0.0).awake(&m).len(), n) }
    assert!(Psyche::read(&of(22)).unwrap_err().contains("this has 22"));
    let bad = |k: &str, v: Value| { let mut p = of(2); p[k] = v; Psyche::read(&p).unwrap_err() };
    assert!(bad("triggers", json!([{"name": "T", "when": {}, "go": {"lead": "Nobody"}}])).contains("no segment called Nobody"));
    assert!(bad("triggers", json!([{"name": "T", "when": {"moon": 1}, "go": {"lead": "S1"}}])).contains("moon"));
    assert!(bad("segments", json!([{"name": "A", "hz": 3}, {"name": "B", "hz": 3}])).contains("taken"));
    assert!(bad("segments", json!([{"name": "A", "hz": 3, "actions": ["Fly"]}])).contains("no move called Fly"));
}

#[test]
fn a_unitary_mind_never_splits() {
    let m = mind("unitary");
    let mut s = State::new(&m, 0.0);
    s.hurt(true, false, [0.0; 3], 5.0);
    assert!(pass(&m, &mut s, &well(), 0.0, 5000.0).is_empty());
    assert_eq!(lead(&m, &s), "Self");
}

#[test]
fn good_and_evil_split_after_20_minutes_or_one_death() {
    let m = mind("good-evil");
    let mut s = State::new(&m, 0.0);
    assert_eq!(pass(&m, &mut s, &well(), 0.0, 1300.0), [(1200.0, "Good".to_string())]);
    let mut s = State::new(&m, 0.0);
    assert!(pass(&m, &mut s, &well(), 0.0, 100.0).is_empty());
    s.hurt(false, false, [1.0; 3], 100.0); // trapped: it lost iron, but was not killed
    assert!(pass(&m, &mut s, &well(), 100.0, 200.0).is_empty());
    s.hurt(true, false, [1.0; 3], 200.0);
    assert_eq!(pass(&m, &mut s, &well(), 200.0, 201.0), [(200.0, "Good".to_string())]);
}

#[test]
fn evil_wakes_when_hurt_and_good_never_learns_of_it() {
    let m = mind("good-evil");
    let (good, evil) = (m.seg("Good").unwrap(), m.seg("Evil").unwrap());
    let mut s = State::new(&m, 0.0);
    s.fed(false, [9.0; 3], 10.0); // while it is whole, both will remember
    s.hurt(true, false, [1.0; 3], 100.0);
    pass(&m, &mut s, &well(), 100.0, 120.0);
    assert!(s.memory.iter().all(|x| x.len() == 2));
    s.hurt(true, false, [30.0; 3], 120.0);
    assert_eq!(pass(&m, &mut s, &well(), 120.0, 121.0), [(120.0, "Evil".to_string())]);
    s.fed(false, [50.0; 3], 130.0);
    assert!(!m.sees(good, evil) && m.sees(evil, good));
    let said = s.said.last().unwrap();
    assert_eq!((said.text.as_str(), said.heard.clone(), said.nameless.clone()), ("My turn.", vec![good], vec![good])); // it hears a voice and does not know whose
    assert_eq!(pass(&m, &mut s, &well(), 130.0, 500.0), [(360.0, "Good".to_string())]);
    assert_eq!(s.recall(Target::FedPlace).unwrap().p, [9.0; 3]); // not where Evil ate
    assert!(s.memory[evil as usize].iter().any(|x| x.p == [50.0; 3]));
}

#[test]
fn a_voice_reaches_one_segment_or_all() {
    let m = mind("bee");
    let mut s = State::new(&m, 0.0);
    s.say(&m, None, None, None, "Nobody is awake.", 1.0);
    assert!(s.said[0].heard.is_empty());
    pass(&m, &mut s, &well(), 0.0, 31.0);
    s.say(&m, None, None, None, "All of you.", 32.0);
    let all = s.said.last().unwrap();
    assert_eq!((all.hz, all.heard.len()), (m.broadcast_hz, 6));
    s.say(&m, None, None, m.seg("Guard"), "Only you.", 33.0);
    let one = s.said.last().unwrap();
    assert_eq!((one.hz, one.heard.clone()), (5, vec![m.seg("Guard").unwrap()]));
}

#[test]
fn the_drama_triangle_turns_and_dissolves() {
    let m = mind("drama-triangle");
    let mut s = State::new(&m, 0.0);
    let hurt = |s: &mut State, t| s.hurt(true, false, [1.0; 3], t);
    hurt(&mut s, 10.0);
    assert_eq!(pass(&m, &mut s, &well(), 10.0, 21.0), [(10.0, "Victim".to_string())]);
    hurt(&mut s, 21.0);
    assert_eq!(pass(&m, &mut s, &well(), 21.0, 50.0)[0], (21.0, "Persecutor".to_string()));
    let trouble = Facts { hurt_kin: Some(5.0), ..well() };
    assert_eq!(pass(&m, &mut s, &trouble, 50.0, 60.0), [(50.0, "Rescuer".to_string())]);
    let spent = Facts { energy: 0.3, ..well() };
    assert_eq!(pass(&m, &mut s, &spent, 60.0, 61.0), [(60.0, "Victim".to_string())]);
    assert_eq!(pass(&m, &mut s, &well(), 61.0, 2000.0).last().unwrap(), &(910.0, "whole".to_string())); // 15 minutes after it formed
    // Company splits it as well, but only after ten minutes.
    let company = Facts { kin: vec![4.0], ..well() };
    assert_eq!(pass(&m, &mut s, &company, 2000.0, 2001.0), [(2000.0, "Victim".to_string())]);
}

#[test]
fn the_pentagon_goes_around_the_sides_and_along_the_star() {
    let m = mind("pentagon");
    let mut s = State::new(&m, 0.0);
    s.hurt(true, false, [1.0; 3], 1.0);
    let names = |x: Vec<(f64, String)>| x.into_iter().map(|x| x.1).collect::<Vec<_>>();
    assert_eq!(names(pass(&m, &mut s, &well(), 1.0, 250.0)), ["Watch", "Shield", "Snare", "Mender", "Spear", "Watch"]);
    let prey = Facts { energy: 0.4, prey: Some(6.0), ..well() };
    let star = names(pass(&m, &mut s, &prey, 250.0, 355.0));
    assert_eq!(m.stages[s.stage as usize].name, "Attack");
    assert_eq!(star, ["Snare", "Spear", "Shield", "Mender", "Watch"]);
    s.hurt(true, false, [1.0; 3], 355.0);
    pass(&m, &mut s, &well(), 355.0, 356.0);
    assert_eq!(m.stages[s.stage as usize].name, "Defend");
}

#[test]
fn a_bee_grows_through_its_jobs() {
    let m = mind("bee");
    assert_eq!(m.segments.len(), 6);
    let mut s = State::new(&m, 0.0);
    let jobs = pass(&m, &mut s, &well(), 0.0, 520.0);
    assert_eq!(jobs, [(30.0, "Cleaner"), (150.0, "Nurse"), (270.0, "Builder"), (390.0, "Guard"), (510.0, "Forager")].map(|x| (x.0, x.1.to_string())));
    let scout = pass(&m, &mut s, &well(), 520.0, 5000.0);
    assert!(scout.windows(2).all(|x| x[0].1 != x[1].1) && scout.iter().all(|x| x.1 == "Scout" || x.1 == "Forager") && scout.len() >= 2);
    // A nurse goes to the door when another is hurt and nobody is on guard.
    let mut s = State::new(&m, 0.0);
    pass(&m, &mut s, &well(), 0.0, 200.0);
    let hunted = Facts { hurt_kin: Some(5.0), ..well() };
    let watched = Facts { group: vec![Mate { lead: m.seg("Guard"), older: true }], ..hunted.clone() };
    assert!(pass(&m, &mut s, &watched, 200.0, 201.0).is_empty());
    assert_eq!(pass(&m, &mut s, &hunted, 201.0, 202.0), [(201.0, "Guard".to_string())]);
}

fn own(sim: &Sim, name: &str) -> Genome { sim.rules.species.iter().find(|s| s.name == name).unwrap().base }
fn blocks(g: &Genome) -> Vec<(u8, u8)> { g.verb[..g.nv as usize].iter().map(|v| (0, *v)).chain((0..g.ns as usize).flat_map(|k| [(1, g.sense[k]), (2 + g.sense[k], g.rate_of(k))])).collect() }

#[test]
fn a_segment_reads_a_part_of_the_genome_and_never_more() {
    let sim = sim();
    let wolf = own(&sim, "Wolf");
    let v = |x: &str| value(x).unwrap() as u8;
    let g = express(&wolf, "GCGCCC GCGACA AGAGAN"); // Share, which a wolf does not have, Track, and its hearing
    assert_eq!((g.nv, g.has_verb(v("ACA")), g.has_verb(v("CCC")), g.ns, g.rate_of(0)), (1, true, false, 1, 16));
    assert_eq!(express(&wolf, "GCGNNN AGANNN").verb, wolf.verb);
    // What it has now counts, and not what its species began with.
    let mut changed = wolf;
    changed.verb[1] = v("CCC");
    let g = express(&changed, "GCGCCC GCGACA");
    assert_eq!((g.nv, g.has_verb(v("CCC")), g.has_verb(v("ACA"))), (1, true, false));
    // Every segment of every mind, in every species.
    for m in &sim.rules.minds.all { for s in &sim.rules.species { for k in &m.segments {
        let (all, part) = (blocks(&s.base), blocks(&if k.attributes.retain_genome { s.base } else { express(&s.base, &k.genome) }));
        assert!(part.iter().all(|x| all.contains(x)), "{} {} {}", m.name, k.name, s.name);
    } } }
}

#[test]
fn every_action_needs_its_gene() {
    let sim = sim();
    let (wolf, bison, tiger) = (own(&sim, "Wolf"), own(&sim, "Bison"), own(&sim, "Tiger"));
    let bison = Genome { nv: 3, ..bison }; // without the commands, so that it has no gene to hunt with
    let m = mind("pentagon");
    let mut s = State::new(&m, 0.0);
    s.hurt(true, false, [1.0; 3], 1.0);
    pass(&m, &mut s, &well(), 1.0, 2.0);
    let names = |m: &Psyche, s: &State, g: &Genome| s.choices(m, g).iter().map(|x| x.name.clone()).collect::<Vec<_>>();
    s.hand_over(&m, m.seg("Spear"), 2.0);
    assert_eq!((names(&m, &s, &wolf), names(&m, &s, &bison)), (vec!["Hunt".to_string(), "Range out".into()], vec!["Range out".to_string()]));
    s.hand_over(&m, m.seg("Shield"), 3.0);
    assert_eq!(names(&m, &s, &bison), ["Stand guard", "Sit it out", "Close ranks"]);
    assert_eq!(names(&m, &s, &wolf), ["Close ranks"]);
    // A tiger has Stalk, but Good does not read it.
    let m = mind("good-evil");
    let mut s = State::new(&m, 0.0);
    s.hurt(true, false, [1.0; 3], 1.0);
    pass(&m, &mut s, &well(), 1.0, 2.0);
    assert!(!names(&m, &s, &tiger).contains(&"Stalk".to_string()));
    s.hand_over(&m, m.seg("Evil"), 2.0);
    assert_eq!(names(&m, &s, &tiger), ["Pounce", "Stalk"]);
    let lost = express(&tiger, "GCGTNN AGANNN"); // its genome changes, and the actions go with the genes
    assert!(names(&m, &s, &lost).iter().all(|x| x == "Pounce"));
    // No action without a gene, and nothing in a psyche knows of a hunter.
    let with = |mv: Value| Psyche::read(&json!({"id": "x", "name": "X", "broadcast_hz": 8, "segments": [{"name": "A", "hz": 1}], "stages": [{"name": "A", "awake": ["A"]}], "moves": [mv]}));
    assert!(with(json!({"name": "Go", "steps": [{"roam": 5}]})).unwrap_err().contains("needs a gene"));
    assert!(with(json!({"name": "Go", "gene": "GCGTNN", "steps": [{"roam": 5}]})).is_ok());
    assert!(with(json!({"name": "Go", "gene": "GCGTNN", "when": {"hunter_within": 5}, "steps": [{"roam": 5}]})).is_err());
    assert!(!data("world")["psyche"].to_string().to_lowercase().contains("hunter"));
}

/// A flat map with nothing alive, on which creatures are put one by one.
fn empty(s: &mut Sim) {
    s.call(&json!({"op": "new_world", "seed": 5})).unwrap();
    let (w, r) = (&mut s.worlds[0], &s.rules);
    w.all.clear();
    w.count = vec![0; r.species.len()];
}
fn put(s: &mut Sim, name: &str, beside: f32) -> u32 {
    let sp = s.rules.species.iter().position(|x| x.name == name).unwrap();
    let (w, r) = (&mut s.worlds[0], &s.rules);
    // The middle of the widest stretch of its zone.
    let free = |c: usize| w.is_home(r, sp as u8, c);
    let c = (0..w.grid.len()).filter(|&c| free(c)).max_by_key(|&c| (1..14).take_while(|k| [(1i32, 0i32), (-1, 0), (0, 1), (0, -1)].iter().all(|d| {
        let (x, y) = ((c % N) as i32 + d.0 * k, (c / N % N) as i32 + d.1 * k);
        x >= 0 && y >= 0 && x < N as i32 && y < N as i32 && free(c / N / N * N * N + y as usize * N + x as usize)
    })).count()).unwrap();
    let mut p = center(c);
    p[0] += beside;
    let g = r.species[sp].base;
    let id = w.add(r, sp as u8, p, g, false, 0, vec![]);
    w.get(id).unwrap().ready = 1e9;
    id
}
fn show(s: &mut Sim, id: u32) -> Value { s.call(&json!({"op": "psyche", "id": id})).unwrap() }

#[test]
fn five_wolves_take_the_five_corners() {
    let mut s = sim();
    empty(&mut s);
    let ids: Vec<u32> = (0..5).map(|k| put(&mut s, "Wolf", k as f32)).collect();
    for id in &ids { let t = s.worlds[0].time(); s.worlds[0].get(*id).unwrap().psyche.as_mut().unwrap().hurt(true, false, [30.0; 3], t); }
    s.step(0, 64 * 40);
    let mut leads: Vec<String> = ids.iter().map(|id| show(&mut s, *id)["lead"].as_str().unwrap().to_string()).collect();
    leads.sort();
    assert_eq!(leads, ["Mender", "Shield", "Snare", "Spear", "Watch"]);
}

#[test]
fn two_of_the_same_mind_hunt_together() {
    let mut s = sim();
    empty(&mut s);
    let (a, b) = (put(&mut s, "Tiger", 0.0), put(&mut s, "Tiger", 2.0));
    let food = { let r = &s.rules; r.species[*r.eats[r.species.iter().position(|x| x.name == "Tiger").unwrap()].iter().find(|x| r.species[**x as usize].base.moves()).unwrap() as usize].name.clone() };
    for _ in 0..16 { put(&mut s, &food, 7.0); }
    for id in [a, b] {
        let c = s.worlds[0].get(id).unwrap();
        c.fuel.energy *= 0.45;
        s.call(&json!({"op": "psyche", "id": id, "mind": "good-evil"})).unwrap();
        s.worlds[0].get(id).unwrap().psyche.as_mut().unwrap().hurt(true, false, [30.0; 3], 0.0);
    }
    s.step(0, 64);
    s.call(&json!({"op": "psyche", "id": a, "call": "Evil"})).unwrap();
    s.call(&json!({"op": "psyche", "id": b, "call": "Evil"})).unwrap();
    s.worlds[0].get(b).unwrap().psyche.as_mut().unwrap().rested.insert("Stalk".into(), 1e9); // only a call can start it
    let mut seen = [false; 2]; // a stalks of its own will, and b because it was called
    for _ in 0..24 {
        s.step(0, 16);
        let d = |id| s.worlds[0].all[s.worlds[0].at(id).unwrap()].psyche.as_ref().unwrap().doing.clone().filter(|d| d.name == "Stalk");
        seen[0] |= d(a).is_some_and(|d| !d.joined);
        seen[1] |= d(b).is_some_and(|d| d.joined && d.target.is_some());
    }
    assert_eq!(seen, [true, true]);
}

#[test]
fn a_saved_move_is_carried_out_and_kept() {
    let mut s = sim();
    empty(&mut s);
    let (a, b) = (put(&mut s, "Elephant", 0.0), put(&mut s, "Elephant", 5.0));
    s.call(&json!({"op": "psyche", "id": a, "mind": "unitary"})).unwrap();
    s.worlds[0].get(b).unwrap().trapped = 60.0;
    let free = json!({"name": "Free", "gene": "GCGTCG", "when": {"trapped_kin_within": 16}, "steps": [{"go": "trapped_kin", "until": 2}, {"free": "trapped_kin"}]});
    assert!(s.call(&json!({"op": "psyche", "id": a, "save": {"name": "Bad", "gene": "GCGTCG", "steps": [{"fly": 3}]}})).is_err());
    assert!(s.call(&json!({"op": "psyche", "id": a, "save": {"name": "Stalk", "gene": "GCGACG", "steps": [{"wait": 3}]}})).unwrap_err().contains("no gene for it"));
    assert_eq!(s.call(&json!({"op": "psyche", "id": a, "save": free})).unwrap()["saved_moves"], json!(["Free"]));
    // It survives being kept outside.
    let text = s.call(&json!({"op": "keep_map", "world": 0})).unwrap();
    let mut s2 = sim();
    s2.call(&json!({"op": "new_world", "seed": 5})).unwrap();
    assert_eq!(s2.call(&json!({"op": "shelve", "maps": [text]})).unwrap(), 1);
    let kept = |s: &Sim, id| s.worlds[0].all[s.worlds[0].at(id).unwrap()].clone();
    assert_eq!(kept(&s, a).psyche, kept(&s2, a).psyche);
    s.step(0, 64 * 12);
    assert!(kept(&s, b).trapped < 13.0, "{}", kept(&s, b).trapped);
}

#[test]
fn a_snare_costs_iron_and_a_gift_costs_energy() {
    let mut s = sim();
    empty(&mut s);
    let (a, b) = (put(&mut s, "Wolf", 0.0), put(&mut s, "Wolf", 1.0));
    let deer: Vec<u32> = (0..16).map(|_| put(&mut s, "Caribou", 2.0)).collect();
    let before: u32 = deer.iter().map(|d| s.worlds[0].all[s.worlds[0].at(*d).unwrap()].iron as u32).sum();
    for (id, x) in [(a, json!({"name": "Hold", "gene": "GCGACA", "when": {"prey_within": 4}, "steps": [{"snare": "prey"}], "rest": 100})), (b, json!({"name": "Give", "gene": "GCGCCA", "when": {"hungry_kin_within": 4}, "steps": [{"share": "hungry_kin"}], "rest": 100}))] {
        s.call(&json!({"op": "psyche", "id": id, "mind": "unitary"})).unwrap();
        s.call(&json!({"op": "psyche", "id": id, "save": x})).unwrap();
    }
    let e = |s: &Sim, id| s.worlds[0].all[s.worlds[0].at(id).unwrap()].fuel.energy;
    s.worlds[0].get(a).unwrap().calm = 0.0;
    s.worlds[0].get(a).unwrap().fuel.energy = 45.0; // it is night: only a hungry one hunts
    for x in [a, b] { s.worlds[0].get(x).unwrap().fuel.mouth = 1e9 } // but they do not bite
    s.step(0, 64);
    let after: u32 = deer.iter().map(|d| s.worlds[0].all[s.worlds[0].at(*d).unwrap()].iron as u32).sum();
    assert_eq!(after, before - 1);
    s.worlds[0].get(a).unwrap().calm = 1e9; // it eats nothing more
    let c = s.worlds[0].get(a).unwrap();
    c.fuel.energy *= 0.25;
    let (x, y) = (e(&s, a), e(&s, b));
    s.step(0, 64);
    let (x2, y2) = (e(&s, a), e(&s, b));
    assert!(x2 > x + 1.0 && y2 < y - 1.0, "{x} {x2} {y} {y2}");
    assert!((x2 + y2 - x - y).abs() < 1.0);
}

#[test]
fn evil_does_not_listen_to_her() {
    let mut s = sim();
    empty(&mut s);
    let a = put(&mut s, "Wolf", 0.0);
    s.call(&json!({"op": "psyche", "id": a, "mind": "good-evil"})).unwrap();
    let ok = |s: &Sim| astralgal::mind::obeys(&s.worlds[0], &s.rules, s.worlds[0].at(a).unwrap());
    assert!(s.call(&json!({"op": "psyche", "id": a, "call": "Evil"})).unwrap_err().contains("not awake"));
    s.worlds[0].get(a).unwrap().psyche.as_mut().unwrap().hurt(true, false, [1.0; 3], 0.0);
    s.step(0, 32);
    assert!(ok(&s));
    s.call(&json!({"op": "psyche", "id": a, "call": "Evil"})).unwrap();
    assert!(!ok(&s));
}

#[test]
fn somebody_can_make_a_new_psyche() {
    let mut s = sim();
    empty(&mut s);
    let a = put(&mut s, "Wolf", 0.0);
    let p = json!({"id": "mine", "name": "Mine", "broadcast_hz": 8, "segments": [{"name": "Day", "hz": 1}, {"name": "Night", "hz": 2}], "stages": [{"name": "Both", "awake": ["Day", "Night"]}],
        "triggers": [{"name": "Dusk", "from": ["Day"], "when": {"lead_for": 5}, "go": {"lead": "Night"}}]});
    s.call(&json!({"op": "psyche_make", "psyche": p})).unwrap();
    assert!(s.call(&json!({"op": "psyche_make", "psyche": {"id": "bee", "name": "Bee", "broadcast_hz": 8, "segments": [{"name": "A", "hz": 1}], "stages": [{"name": "A"}]}})).unwrap_err().contains("design's own"));
    s.call(&json!({"op": "psyche", "id": a, "mind": "mine"})).unwrap();
    s.step(0, 64 * 7);
    assert_eq!(show(&mut s, a)["lead"], "Night");
    // Changed to fewer segments while the one that is gone leads, it starts afresh and goes on.
    s.call(&json!({"op": "psyche_make", "psyche": {"id": "mine", "name": "Mine", "broadcast_hz": 8, "segments": [{"name": "Day", "hz": 1}], "stages": [{"name": "One", "awake": ["Day"]}]}})).unwrap();
    assert_eq!(show(&mut s, a)["lead"], "Day");
    s.step(0, 64 * 7);
    assert_eq!(show(&mut s, a)["segments"], 1);
}

#[test]
fn without_split_minds_the_world_is_as_it_was() {
    // Every species with a unitary mind, given openly or not at all, lives the same life to the letter.
    let run = |give: bool| {
        let mut w = data("world");
        w["psyche"]["of_species"] = json!({});
        let mut s = Sim::new(&data("species"), &w, &data("guesses"), &data("entities")).unwrap();
        s.call(&json!({"op": "new_world", "seed": 2})).unwrap();
        if give { for id in s.worlds[0].all.iter().map(|c| c.id).collect::<Vec<_>>() { s.call(&json!({"op": "psyche", "id": id, "mind": "unitary"})).unwrap(); } }
        s.step(0, 64 * 120);
        s.worlds[0].all.iter().map(|c| (c.id, c.p, c.iron, c.fuel.energy)).collect::<Vec<_>>()
    };
    assert_eq!(run(true), run(false));
}

#[test]
fn a_sense_that_is_not_read_hears_nothing_and_a_body_without_travel_stays() {
    let mut s = sim();
    empty(&mut s);
    let a = put(&mut s, "Wolf", 0.0);
    let p = json!({"id": "mine", "name": "Mine", "broadcast_hz": 8, "segments": [{"name": "Nose", "hz": 1, "genome": "GCGCCA AGAGAN", "attributes": {"retain_genome": false}}], "stages": [{"name": "One", "awake": ["Nose"]}],
        "triggers": [{"name": "Never", "when": {"deaths": 99}, "go": {"stage": "One"}}]});
    s.call(&json!({"op": "psyche_make", "psyche": p})).unwrap();
    s.call(&json!({"op": "psyche", "id": a, "mind": "mine"})).unwrap();
    s.step(0, 64);
    let at = |s: &Sim| { let w = &s.worlds[0]; w.all[w.at(a).unwrap()].clone() };
    let (c, r) = (at(&s), &s.rules);
    let sense = |k: usize| s.worlds[0].rate(r, &c, k);
    assert_eq!((sense(0), sense(1)), (0, 16)); // scent, then sound
    let from = c.p;
    s.step(0, 64 * 20);
    let to = at(&s).p;
    assert!((0..2).all(|k| (from[k] - to[k]).abs() < 0.2), "{from:?} {to:?}");
}
