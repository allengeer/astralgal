//! The design's rules, checked one by one against the data files.
use astralgal::{genetics::*, world::*, Sim};
use serde_json::{json, Value};

fn data(n: &str) -> Value {
    serde_json::from_str(&std::fs::read_to_string(format!("{}/../data/{n}.json", env!("CARGO_MANIFEST_DIR"))).unwrap()).unwrap()
}
fn sim() -> Sim {
    Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap()
}
fn find<'a>(s: &'a Sim, n: &str) -> &'a Species {
    s.rules.species.iter().find(|x| x.name == n).unwrap()
}
fn run(s: &mut Sim, steps: Value) -> Vec<Value> {
    let w = here(s); s.call(&json!({"op": "plan", "world": w, "steps": steps})).unwrap();
    for _ in 0..64 * 1500 {
        let w = here(s); s.step(w, 1);
        if !s.worlds[here(s)].her.busy() { break }
    }
    s.worlds[here(s)].her.results.clone()
}
fn here(s: &Sim) -> usize {
    s.worlds.iter().position(|w| w.her.here).unwrap()
}

fn ship(s: &mut Sim) {
    let t = s.rules.kinds.new_thing("Star ship").unwrap();
    let w = here(s);
    s.worlds[w].her.bag.push(t);
}

#[test]
fn every_strand_reads_and_writes_back_the_same() {
    let (s, d) = (sim(), data("species"));
    for (sp, v) in s.rules.species.iter().zip(d["species"].as_array().unwrap()) {
        assert_eq!(write(sp, &sp.base, &[], false, 0).concat(), v["strand"].as_str().unwrap(), "{}", sp.name);
        assert_eq!(write(sp, &sp.base, &[], false, sp.iron).concat(), v["with_iron"].as_str().unwrap());
        if let Some(m) = v["strand_male"].as_str() {
            assert_eq!(write(sp, &sp.base, &[], true, 0).concat(), m);
            assert!(read(m).unwrap().male);
        }
        assert_eq!(json!(sp.channels), v["biofield_channels_hz"]);
        let hz: Vec<_> = (0..sp.base.ns as usize).map(|i| json!(sp.base.rate_of(i))).collect();
        let want: Vec<_> = v["senses"].as_array().unwrap().iter().map(|x| x["hz"].clone()).collect();
        assert_eq!(hz, want);
    }
}

#[test]
fn the_wolf_example() {
    let s = sim();
    let w = find(&s, "Wolf");
    let mut m = vec![];
    methylate(w, &w.base, &mut m, 5, Slot::Verb(0)).unwrap(); // CC on Call
    let text = write(w, &w.base, &m, false, 4).join(" ");
    assert!(text.contains("GCG(CC)A"), "{text}");
    let back = read(&text).unwrap();
    assert_eq!((back.marks, back.iron), (m.clone(), 4));
    let mut g = w.base;
    g.verb_p[0] = 1 << 5;
    let daughter = write(w, &g, &[], false, 0).concat();
    assert_eq!(daughter, "CCCCCTTAGCGCCACTCCCAGCGACAGCGTCAGCGATCGCGACGGCGCCTGCGGTTGCGTTGGCGTTTAGACCGAGAGAGAAAATTAAAATTGTAAACGTAAACGTAAAGTGTGCTAAAACATTTTTTTTTTTT");
    assert_eq!(read(&daughter).unwrap().genome, g);
}

#[test]
fn methylation_limits() {
    let s = sim();
    let w = find(&s, "Honeybee");
    let mut m = vec![];
    assert!(methylate(w, &w.base, &mut m, 15, Slot::Verb(0)).is_err()); // no TT in Dance
    methylate(w, &w.base, &mut m, 5, Slot::Code).unwrap(); // CCCAAT: first CC
    assert!(methylate(w, &w.base, &mut m, 5, Slot::Code).is_err()); // the second CC shares a letter
    methylate(w, &w.base, &mut m, 0, Slot::Code).unwrap();
    methylate(w, &w.base, &mut m, 6, Slot::Verb(0)).unwrap();
    assert!(methylate(w, &w.base, &mut m, 6, Slot::Verb(1)).unwrap_err().contains("three"));
}

#[test]
fn integration_odds() {
    let s = sim();
    let w = find(&s, "Wolf");
    let m = [Mark { slot: w.native_slot, at: w.native_at, pair: w.native_pair }];
    let mut r = Rng::new(9);
    let mut rate = |ps: &[(Genome, &[Mark])]| (0..400_000).filter(|_| offspring(ps, 0.0, &mut r).has_pattern(w.native_pair)).count() as f64 / 400_000.0;
    assert!((rate(&[(w.base, &m)]) - 0.25).abs() < 0.005);
    assert!((rate(&[(w.base, &m), (w.base, &[])]) - 0.125).abs() < 0.005);
    assert!((rate(&[(w.base, &m), (w.base, &[]), (w.base, &[]), (w.base, &[])]) - 0.0625).abs() < 0.005);
}

#[test]
fn mutation_rate_and_places() {
    let s = sim();
    let w = find(&s, "Wolf");
    let mut r = Rng::new(3);
    let mut changed = 0;
    for _ in 0..200_000 {
        let c = offspring(&[(w.base, &[])], 0.001, &mut r);
        let d = |a: &[u8; MAX], b: &[u8; MAX]| (0..MAX).map(|i| (0..3).filter(|k| (a[i] ^ b[i]) >> (2 * k) & 3 != 0).count()).sum::<usize>();
        changed += d(&c.verb, &w.base.verb) + d(&c.sense, &w.base.sense) + d(&c.rate, &w.base.rate);
        assert_eq!((c.nv, c.ns, c.nr), (w.base.nv, 2, 2));
    }
    let per = changed as f64 / 200_000.0 / (3.0 * (w.base.nv + 4) as f64);
    assert!((per - 0.001).abs() < 0.0001, "{per}");
}

#[test]
fn reach_matches_the_design_table() {
    let s = sim();
    let a = (12.0f32 / 8.0).exp();
    for (z, want) in [(0u8, [68., 24., 8.]), (6, [51., 18., 6.]), (2, [34., 12., 4.]), (4, [17., 6., 2.])] {
        for (hz, w) in [1u8, 8, 64].iter().zip(want) {
            assert_eq!(s.rules.reach(a, z, *hz).round(), w, "zone {z} at {hz} Hz");
        }
    }
    let d = data("species");
    for (i, v) in d["species"].as_array().unwrap().iter().enumerate() {
        for (k, want) in v["biofield_radius_cells"].as_array().unwrap().iter().enumerate() {
            let sp = &s.rules.species[i];
            let got = s.rules.bio_reach(sp.iron, s.rules.home[i], sp.channels[k]);
            assert!((got as f64 - want.as_f64().unwrap()).abs() < 0.06, "{} {got} {want}", sp.name);
        }
    }
}

#[test]
fn crossing_zones_adds_up() {
    let mut s = sim();
    s.call(&json!({"op": "new_world", "seed": 1})).unwrap();
    let (w, r) = (&s.worlds[0], &s.rules);
    // Straight down through thin air (2 levels) into Air (6).
    let l = w.way(r, At { space: false, p: [5.5, 5.5, 8.0] }, At { space: false, p: [5.5, 5.5, 16.0] }, 8).loss;
    assert!((l - (2.0 / 12.0 + 6.0 / 8.0)).abs() < 1e-3, "{l}");
    let o = |b: f32, h: f32| At { space: true, p: [0.0, b, h] };
    assert_eq!(dist(o(1.0, 4.0), o(1.0, 9.0)), 5.0);
    assert_eq!(dist(o(1.0, 4.0), o(3.0, 9.0)), 128.0);
    assert!(dist(o(1.0, 4.0), At { space: true, p: [1.0, 1.0, 4.0] }).is_infinite());
}

#[test]
fn the_same_seed_gives_the_same_world() {
    let go = |seed| {
        let mut s = sim();
        s.call(&json!({"op": "new_world", "seed": seed})).unwrap();
        s.step(0, 64 * 300);
        s.call(&json!({"op": "state"})).unwrap()
    };
    let a = go(4);
    assert_eq!(a, go(4));
    assert_ne!(a["events"], go(5)["events"]);
}

#[test]
fn life_keeps_its_rules() {
    let mut s = sim();
    s.call(&json!({"op": "new_world", "seed": 2})).unwrap();
    for _ in 0..25 {
        s.step(0, 64 * 60);
        let (w, r) = (&s.worlds[0], &s.rules);
        for c in &w.all {
            let sp = &r.species[c.sp as usize];
            assert!(c.iron >= 1 && c.iron <= sp.iron);
            assert!(w.may_be_in(r, c, w.zone(c.at())), "{} is where it has no food", sp.name);
        }
        for i in 0..r.species.len() {
            assert!(w.all.iter().filter(|c| c.sp as usize == i).count() <= 64);
        }
    }
}

#[test]
fn she_acts_only_within_the_rules() {
    let mut s = sim();
    s.call(&json!({"op": "new_world", "seed": 1})).unwrap();
    let no = |v: Vec<Value>, part: &str| assert!(v[0]["ok"] == false && v[0]["text"].as_str().unwrap().contains(part), "{v:?}");
    no(run(&mut s, json!([{"do": "become", "id": 3}])), "not sensed");
    no(run(&mut s, json!([{"do": "teleport"}])), "not an action");
    no(run(&mut s, json!([{"do": "write", "pattern": "Ring"}])), "in a body");
    no(run(&mut s, json!([{"do": "move", "x": 99, "y": 0, "depth": 0}])), "outside");
    // Walk to a crow, sense it, become it, write, and leave.
    let sp = s.rules.species.iter().position(|x| x.name == "Crow").unwrap() as u8;
    let (id, p) = s.worlds[0].all.iter().find(|c| c.sp == sp).map(|c| (c.id, c.p)).unwrap();
    s.worlds[0].her.set(&json!({"skill": 10, "speed": 8, "channels": 64}));
    s.worlds[0].her.bred.swims = true;
    let _ = p;
    // It sits in the air just over the shore, a few steps away.
    let me = s.worlds[0].her.p;
    let w = &mut s.worlds[0];
    let c = (16 * N * N..17 * N * N).filter(|&c| w.grid[c] == 2 && w.grid[c + N * N] == SHORE && line(center(c), me) > 4.0).min_by(|&a, &b| line(center(a), me).total_cmp(&line(center(b), me))).unwrap();
    let i = w.at(id).unwrap();
    (w.all[i].p, w.all[i].trapped) = (center(c), 1e9);
    let p = center(c);
    let r = run(&mut s, json!([{"do": "move", "x": p[0], "y": p[1], "depth": p[2]}, {"do": "sense"}, {"do": "move", "to": id}]));
    let i = s.worlds[0].at(id).unwrap();
    s.worlds[0].all[i].trapped = 0.0;
    assert!(r.iter().all(|x| x["ok"] == true), "{r:?}");
    assert!(r[1]["data"].as_array().unwrap().iter().any(|c| c["id"] == id));
    for _ in 0..30 {
        run(&mut s, json!([{"do": "move", "to": id}, {"do": "become", "id": id}]));
        if s.worlds[0].her.body.is_some() { break }
    }
    assert_eq!(s.worlds[0].her.body, Some(id));
    no(run(&mut s, json!([{"do": "write", "pattern": "Drift"}])), "not learned");
    let i = s.worlds[0].at(id).unwrap();
    s.worlds[0].all[i].fuel.energy = 50.0; // full, so it stays at home
    s.worlds[0].all[i].p = s.worlds[0].all[i].left;
    s.worlds[0].her.p = s.worlds[0].all[i].left;
    let r = run(&mut s, json!([{"do": "write", "pattern": "Ring"}, {"do": "move", "x": 30, "y": 30, "depth": 8}]));
    assert!(r[0]["data"]["strand"].as_str().unwrap().contains("GCG(AC)C"), "{r:?}");
    assert!(r[1]["text"].as_str().unwrap().contains("cannot leave its own zone"), "{r:?}");
    assert_eq!(run(&mut s, json!([{"do": "return"}]))[0]["ok"], true);
    // A dead body sends her to Liminal.
    let i = s.worlds[0].at(id).unwrap();
    s.worlds[0].her.body = Some(id);
    s.worlds[0].all[i].hers = true;
    while s.worlds[0].all[i].iron > 0 { let Sim { rules, worlds, .. } = &mut s; worlds[0].hurt(rules, i, 0); }
    let w = &s.worlds[0];
    assert!(w.her.body.is_none() && [1, 3, 5, 7].contains(&w.zone(w.her.at().unwrap())));
}

#[test]
fn commands_need_hearing_a_verb_and_a_yes() {
    let mut s = sim();
    s.call(&json!({"op": "new_world", "seed": 1})).unwrap();
    let sp = s.rules.species.iter().position(|x| x.name == "Wolf").unwrap() as u8;
    let (id, p) = s.worlds[0].all.iter().find(|c| c.sp == sp).map(|c| (c.id, c.p)).unwrap();
    s.worlds[0].her.p = p;
    let ask = |s: &mut Sim, verb: &str, hz: u32| { let p = s.worlds[0].all[s.worlds[0].at(id).unwrap()].p; s.worlds[0].her.p = p; run(s, json!([{"do": "command", "verb": verb, "channel": hz, "to": id}]))[0]["data"].clone() };
    assert_eq!(ask(&mut s, "Run", 17), json!([])); // a wolf samples at 16 Hz
    assert!(ask(&mut s, "Fly", 16)[0]["answer"].as_str().unwrap().contains("not in my strand"));
    // A split wolf still has Track in its strand, and says that only the part that leads does not use it.
    let mut parts = 0;
    // A blow splits it.
    let i = s.worlds[0].at(id).unwrap();
    s.worlds[0].all[i].psyche.as_mut().unwrap().hurt(true, false, p, 0.0);
    for _ in 0..400 {
        let i = s.worlds[0].at(id).unwrap(); s.worlds[0].all[i].iron = 4; s.worlds[0].all[i].fuel.energy = 100.0; s.worlds[0].her.fuel.energy = 100.0;
        let a = ask(&mut s, "Track", 16)[0]["answer"].as_str().unwrap_or("").to_string();
        assert!(!a.contains("not in my strand"));
        parts += a.contains("the part of me that leads") as u32;
    }
    assert!(parts > 0);
    let yes = (0..400).filter(|_| { let i = s.worlds[0].at(id).unwrap(); s.worlds[0].all[i].iron = 4; s.worlds[0].all[i].fuel.energy = 100.0; s.worlds[0].all[i].fuel.fx.clear(); s.worlds[0].all[i].psyche = None; /* a split mind may be led by a part that does not read Track */ s.worlds[0].her.fuel.energy = 100.0; ask(&mut s, "Track", 16)[0]["answer"].as_str().unwrap().starts_with("yes") }).count();
    assert!((50..115).contains(&yes), "{yes} of 400, 80 expected at skill 1 against 4 Fe");
}

#[test]
fn space_orbits_and_the_way_home() {
    let mut s = sim();
    s.call(&json!({"op": "new_world", "seed": 1})).unwrap();
    ship(&mut s);
    s.worlds[0].her.p[2] = 8.5;
    s.worlds[0].her.over = s.worlds[0].her.p;
    let r = run(&mut s, json!([{"do": "enter", "place": "Space"}, {"do": "move", "height": 16}]));
    assert_eq!(r.len(), 2);
    assert!(r[1]["text"].as_str().unwrap().contains("Holding height 16 at steady speed 16"), "{r:?}");
    // At its steady speed an orbit holds.
    run(&mut s, json!([{"do": "wait", "seconds": 100}]));
    assert!((s.worlds[0].her.p[2] - 16.0).abs() < 0.01);
    // Slower sinks, faster rises.
    let h = |s: &mut Sim, v: f64| { run(s, json!([{"do": "speed", "speed": v}, {"do": "wait", "seconds": 2}])); s.worlds[0].her.p[2] };
    assert!(h(&mut s, 12.0) < 16.0);
    let low = s.worlds[0].her.p[2];
    assert!(h(&mut s, 30.0) > low);
    // Body 3 of the same star is another place, with a map and creatures of its own.
    let r = run(&mut s, json!([{"do": "move", "body": 3, "height": 4}]));
    assert!(r[0]["text"].as_str().unwrap().contains("Arrived at body 3"), "{r:?}");
    assert!(r[1]["text"].as_str().unwrap().contains("Holding height 4"), "{r:?}");
    let k = here(&s);
    let w = &s.worlds[k];
    assert_eq!((w.number, w.star, w.body, w.her.p[1]), (0, 0, 3, 3.0));
    assert!(w.grid != s.worlds[0].grid && w.all.iter().filter(|c| c.space).all(|c| c.p[1] == 3.0));
    let r = run(&mut s, json!([{"do": "move", "height": 0}]));
    assert!(r[0]["text"].as_str().unwrap().contains("landed on body 3"), "{r:?}");
    let w = &s.worlds[k];
    assert_eq!(w.zone(w.her.at().unwrap()), 1, "she lands in that body's thin air");
    // And the way back leads to the first place, as it was.
    let r = run(&mut s, json!([{"do": "enter", "place": "Space"}, {"do": "move", "body": 0}, {"do": "move", "height": 0}]));
    assert!(r.iter().all(|x| x["ok"] == true), "{r:?}");
    assert_eq!((here(&s), s.worlds.len()), (0, 2));
}

#[test]
fn a_body_goes_with_her_to_another_planet() {
    let mut s = sim();
    s.call(&json!({"op": "new_world", "seed": 1})).unwrap();
    let sp = kind(&s, "Sail-ray");
    let id = s.worlds[0].all.iter().find(|c| c.sp == sp).unwrap().id;
    s.step(0, 64 * 30);
    ship(&mut s);
    let w = &mut s.worlds[0];
    let i = w.at(id).unwrap();
    let (n, energy) = (w.count[sp as usize], w.all[i].fuel.energy);
    w.all[i].hers = true;
    w.her.realm = astralgal::daughter::Realm::Space;
    (w.her.p, w.her.body, w.her.orbit) = (w.all[i].p, Some(id), steady(w.all[i].p[2]));
    let r = run(&mut s, json!([{"do": "move", "body": 1}]));
    assert!(r[0]["ok"] == true, "{r:?}");
    let w = &s.worlds[here(&s)];
    let c = &w.all[w.at(w.her.body.unwrap()).unwrap()];
    assert_eq!((w.body, c.sp, c.hers, c.p), (1, sp, true, w.her.p));
    println!("{} {energy} {} {}", c.fuel.energy, w.all.iter().filter(|c| c.sp == sp).count(), w.count[sp as usize]);
    assert!((c.fuel.energy - energy).abs() < 40.0 && w.all.iter().filter(|c| c.sp == sp).count() == w.count[sp as usize]);
    assert!(s.worlds[0].at(id).is_none() && s.worlds[0].count[sp as usize] >= n - 1);
}

#[test]
fn a_body_can_use_its_own_verbs() {
    let as_one = |n: &str| {
        let mut s = alone(n);
        let w = &mut s.worlds[0];
        w.all[0].hers = true;
        (w.her.body, w.her.p) = (Some(w.all[0].id), w.all[0].p);
        s
    };
    let mut s = as_one("Bat");
    assert!(run(&mut s, json!([{"do": "act", "verb": "Swim"}]))[0]["ok"] == false);
    // Fly dashes 6 cells at twice her walk of 0.6 cells a second, so it takes about five seconds.
    let open = |w: &World, c: usize| (0..=6).all(|k| c % N + 6 < N && w.grid[c + k] == 2);
    let w = &mut s.worlds[0];
    let c = (0..w.grid.len()).find(|&c| open(w, c)).unwrap();
    (w.her.p, w.all[0].p) = (center(c), center(c));
    let t = w.time();
    let r = run(&mut s, json!([{"do": "act", "verb": "Fly", "toward": [1, 0, 0]}]));
    let w = &s.worlds[0];
    assert!(r[0]["ok"] == true && (w.her.p[0] - center(c)[0] - 6.0).abs() < 0.01, "{r:?}");
    assert!((4.9..5.3).contains(&(w.time() - t)), "{}", w.time() - t);
    // Echo calls its kind, and Dodge tells what is near: nobody, here.
    let r = run(&mut s, json!([{"do": "act", "verb": "Echo"}, {"do": "act", "verb": "Dodge"}]));
    assert!(r[0]["text"].as_str().unwrap().contains("0 of its kind") && r[1]["text"].as_str().unwrap().contains("nothing is near"), "{r:?}");
    // Holding fast keeps blows away.
    let mut s = as_one("Axolotl");
    s.rules.g["blow_every_seconds"] = json!(1.0);
    let r = run(&mut s, json!([{"do": "act", "verb": "Regrow"}]));
    assert!(r[0]["text"].as_str().unwrap().contains("held fast"), "{r:?}");
    assert_eq!(s.worlds[0].lost[0], 0);
}

#[test]
fn liminal_doors_lead_to_other_worlds() {
    let mut s = sim();
    s.call(&json!({"op": "new_world", "seed": 1})).unwrap();
    let l = &s.rules.liminal;
    assert_eq!(l.len(), 48);
    for (i, x) in l.iter().enumerate() {
        assert_eq!((x.star as usize, x.dims), (i / 6, [2, 3, 8, 16, 32, 100][i % 6]));
        assert!(x.doors.iter().all(|d| d.to != Beyond::Star(x.star)), "a door never leads back to its own star");
    }
    assert!(l[0].doors[0].address != l[6].doors[0].address);
    assert!(run(&mut s, json!([{"do": "open"}]))[0]["ok"] == false);
    assert!(run(&mut s, json!([{"do": "enter", "place": "Deep dark"}]))[0]["ok"] == false);
    s.worlds[0].her.set(&json!({"channels": 64, "speed": 8}));
    for place in ["Shore", "Sleep"] {
        let mut worlds = 0;
        for _ in 0..8 {
            let r = run(&mut s, json!([{"do": "enter", "place": place}, {"do": "seek"}]));
            assert!(r.iter().all(|x| x["ok"] == true), "{r:?}");
            let a = r[1]["data"]["address"].clone();
            let r = run(&mut s, json!([{"do": "steer", "address": a}, {"do": "open"}]));
            assert!(r[1]["text"].as_str().unwrap().contains("The door opened"), "{r:?}");
            let w = here(&s);
            if s.worlds[w].number > 0 { worlds += 1 }
            assert_eq!(s.worlds[w].body, 0);
            // Put her back on the first shore for the next one.
            let mut her = std::mem::replace(&mut s.worlds[w].her, astralgal::daughter::Daughter::new(&s.rules));
            her.realm = astralgal::daughter::Realm::Map;
            her.p = s.worlds[0].shore;
            s.worlds[0].her = her;
        }
        assert_eq!(worlds, 8, "one star for each world, so every door leads to another world");
    }
    assert!(s.worlds.len() > 1);
    assert_eq!(s.worlds.iter().filter(|w| w.her.here).count(), 1);
    // The 100-number space, from the bottom of the sea.
    let w = here(&s);
    let c = (0..s.worlds[w].grid.len()).find(|&c| s.worlds[w].grid[c] == 7).unwrap();
    s.worlds[w].her.p = center(c);
    let r = run(&mut s, json!([{"do": "enter", "place": "Deep dark"}, {"do": "seek"}]));
    let a = r[1]["data"]["address"].clone();
    let r = run(&mut s, json!([{"do": "steer", "address": a}, {"do": "open"}]));
    assert!(r[1]["ok"] == true, "{r:?}");
}

/// A world with nobody in it but `n` wolves, on one straight strip of Land.
/// Her place comes first, then theirs. Nobody moves.
fn strip(n: usize, far: &[f32]) -> (Sim, At) {
    let mut s = sim();
    s.call(&json!({"op": "new_world", "seed": 1})).unwrap();
    let sp = s.rules.species.iter().position(|x| x.name == "Wolf").unwrap() as u8;
    let w = &mut s.worlds[0];
    let long = far.iter().fold(0.0f32, |a, b| a.max(*b)) as usize;
    let c = (0..w.grid.len()).find(|&c| c / N / N == 18 && c % N + long < N && (0..=long).all(|k| w.grid[c + k] == 4)).unwrap();
    let start = center(c);
    w.all.retain(|x| x.sp == sp);
    w.all.truncate(n);
    for (x, d) in w.all.iter_mut().zip(far) {
        x.p = [start[0] + d, start[1], start[2]];
        x.iron = 4;
        x.trapped = 1e9;
        x.ready = 1e9;
    }
    w.her.p = start;
    (s, At { space: false, p: start })
}

#[test]
fn messages_take_the_time_the_design_says() {
    for (hz, want) in [(8, 1.5), (1, 9.375)] {
        let (mut s, _) = strip(1, &[6.0]);
        let id = s.worlds[0].all[0].id;
        let r = run(&mut s, json!([{"do": "command", "verb": "Call", "channel": hz, "to": id}]));
        assert_eq!(r[0]["data"][0]["after_seconds"], want, "{r:?}");
        assert!((s.worlds[0].time() - want).abs() < 0.05, "she waited {}", s.worlds[0].time());
    }
    // Out of reach: 6 cells at 8 Hz on Land is her edge, and 7 is past it.
    let (mut s, _) = strip(1, &[7.0]);
    assert_eq!(run(&mut s, json!([{"do": "command", "verb": "Call", "channel": 8}]))[0]["data"], json!([]));
}

#[test]
fn overlapping_answers_need_twice_the_strength() {
    // With no random pause, every creature answers at once.
    let ask = |far: &[f32], then: Value| { let (mut s, _) = strip(far.len(), far); s.rules.pause = 0.0; run(&mut s, json!([then]))[0].clone() };
    let call = json!({"do": "command", "verb": "Call", "channel": 8});
    // The same distance: the same strength at the same time, so neither is clear.
    let r = ask(&[3.0, 3.0], call.clone());
    assert_eq!(r["data"], json!([]));
    assert!(r["text"].as_str().unwrap().contains("2 more answered"), "{r}");
    // 1 and 4.5 cells: exp(3.5 / 4) is more than twice, so the near one is clear.
    let (mut s, at) = strip(2, &[1.0, 4.5]);
    let ids: Vec<u32> = s.worlds[0].all.iter().map(|c| c.id).collect();
    for (id, d) in ids.iter().zip([1.0, 4.5]) {
        let from = At { space: false, p: [at.p[0] + d, at.p[1], at.p[2]] };
        s.worlds[0].send(from, *id, 8, 16.0, 3.0, 0.0, Message::Reply { asked: 0.0, text: json!({}) });
    }
    s.step(0, 128);
    assert_eq!(s.worlds[0].her.known.keys().collect::<Vec<_>>(), [&ids[0]]);
}

#[test]
fn media_and_boundaries() {
    let mut s = sim();
    s.call(&json!({"op": "new_world", "seed": 1})).unwrap();
    let (w, r) = (&s.worlds[0], &s.rules);
    let at = |x: usize, y: usize, z: f32| At { space: false, p: [x as f32 + 0.5, y as f32 + 0.5, z] };
    let zone = |x: usize, y: usize, z: usize| w.grid[(z * N + y) * N + x];
    let columns = || (0..N * N).map(|i| (i % N, i / N));
    // Straight through the sea's surface, one cell each side.
    let (x, y, z) = columns().find_map(|(x, y)| (9..D).find(|&z| zone(x, y, z - 1) == 2 && zone(x, y, z) == 6).map(|z| (x, y, z))).unwrap();
    let v = w.way(r, at(x, y, z as f32 - 1.0), at(x, y, z as f32 + 0.999), 8);
    assert_eq!(v.gain, 0.25);
    assert!((v.delay - (1.0 / 16.0 + 1.0 / 64.0)).abs() < 1e-3, "{}", v.delay);
    // Into rock from below the land.
    let (x, y, z) = columns().find_map(|(x, y)| (9..D).find(|&z| zone(x, y, z - 1) == 4 && zone(x, y, z) == ROCK).map(|z| (x, y, z))).unwrap();
    let v = w.way(r, at(x, y, z as f32 - 1.0), at(x, y, z as f32 + 0.999), 8);
    assert_eq!(v.gain, 0.5);
    assert!((v.loss - (1.0 / 4.0 + 1.0 / 2.0)).abs() < 1e-2);
    // Between bodies in Space: one second for each step.
    let o = |b: f32| At { space: true, p: [0.0, b, 4.0] };
    assert_eq!(w.way(r, o(1.0), o(2.0), 8).delay, 1.0);
}

#[test]
fn a_crowd_takes_turns() {
    // Four wolves a few cells apart, which can all hear one another.
    let mut heard = vec![];
    for seed in 0..40 {
        let (mut s, _) = strip(4, &[1.0, 2.0, 3.0, 4.0]);
        s.worlds[0].rng = Rng::new(seed);
        let r = run(&mut s, json!([{"do": "command", "verb": "Call", "channel": 8}]));
        heard.push(r[0]["data"].as_array().unwrap().len());
        assert!(s.worlds[0].time() < 34.0);
    }
    let all: usize = heard.iter().sum();
    assert!(all > 120, "{all} of 160 answers understood: {heard:?}");
}

#[test]
fn she_sees_only_what_her_signal_reaches() {
    let (mut s, _) = strip(2, &[3.0, 5.0]);
    s.worlds[0].things.clear();
    let Sim { worlds, rules, eyes, .. } = &mut s;
    let far = |e: &astralgal::eyes::Eyes| e.light.iter().zip(&e.far).filter(|x| *x.0 > 0.0 && *x.1 < 1e8).map(|x| *x.1).fold(0.0, f32::max);
    eyes.look(&worlds[0], rules, 0.0, -0.3, 0.8, 8);
    let near = far(eyes);
    assert!(near > 1.0 && near <= 18.0, "{near}"); // no zone on the map carries 8 Hz past 21 cells
    // Straight ahead, the nearer wolf is the brighter one.
    let seen: Vec<_> = eyes.seen.chunks(6).collect();
    assert_eq!(seen.len(), 2);
    assert!((seen[0][2] - 3.0).abs() < 1e-3 && seen[0][3].abs() < 1e-3);
    assert!(seen[0][5] > seen[1][5] && seen[1][5] > 0.0, "{seen:?}");
    // A lower channel shows her more, and a higher one less.
    let lit = |e: &astralgal::eyes::Eyes| e.light.iter().sum::<f32>();
    let mid = lit(eyes);
    eyes.look(&worlds[0], rules, 0.0, -0.3, 0.8, 1);
    assert!(lit(eyes) > mid);
    eyes.look(&worlds[0], rules, 0.0, -0.3, 0.8, 64);
    assert!(lit(eyes) < mid);
    assert!(eyes.light.iter().all(|x| (0.0..=1.0).contains(x)));
}

fn kind(s: &Sim, n: &str) -> u8 {
    s.rules.species.iter().position(|x| x.name == n).unwrap() as u8
}
/// One creature of a species, alone in its world, safe from accidents.
fn alone(n: &str) -> Sim {
    let mut s = sim();
    s.rules.g["blow_every_seconds"] = json!(1e12);
    s.rules.g["trapped_every_seconds"] = json!(1e12);
    s.call(&json!({"op": "new_world", "seed": 1})).unwrap();
    let sp = kind(&s, n);
    if !s.worlds[0].lives(sp) { s.worlds[0].bring(&s.rules, sp, 1) }
    s.worlds[0].all.retain(|c| c.sp == sp);
    s.worlds[0].all.truncate(1);
    s.worlds[0].all[0].ready = 1e9;
    s
}

#[test]
fn resting_costs_and_an_empty_body_loses_iron() {
    let mut s = alone("Wolf"); // no caribou, so nothing to eat
    s.worlds[0].all[0].trapped = 1e9; // it stays still
    s.step(0, 64 * 100);
    let e = s.worlds[0].all[0].fuel.energy;
    assert!(e < 74.5 && e > 73.0, "it rests, and still spends a little: {e}");
    s.worlds[0].all[0].fuel.energy = 0.0;
    s.step(0, 64);
    let c = &s.worlds[0].all[0];
    assert_eq!((c.iron, s.worlds[0].lost[3]), (3, 1));
    assert!(c.fuel.energy > 99.0, "an iron fills it up again: {}", c.fuel.energy);
    let c = &mut s.worlds[0].all[0];
    (c.iron, c.fuel.energy) = (1, 0.0);
    s.step(0, 64);
    assert!(s.worlds[0].all.is_empty());
    let left: f32 = s.worlds[0].larder.remains.iter().map(|x| x.left).sum();
    assert_eq!(left, 50.0, "remains hold half its store");
    // So does a tardigrade.
    let mut s = alone("Tardigrade");
    s.worlds[0].all[0].fuel.energy = 0.0;
    s.step(0, 64 * 600);
    assert_eq!(s.worlds[0].all[0].iron, 3);
}

#[test]
fn light_feeds_plants_and_fades_in_the_sea() {
    let mut s = alone("Oak");
    s.worlds[0].all[0].fuel.energy = 100.0;
    s.step(0, 64 * 120);
    let e = s.worlds[0].all[0].fuel.energy;
    assert!((e - 102.0).abs() < 0.1, "one a minute in the light: {e}");
    let w = &s.worlds[0];
    let sea = |z: usize| (0..N * N).map(|i| z * N * N + i).find(|&c| w.grid[c] == 6).map(|c| w.light(At { space: false, p: center(c) })).unwrap();
    assert_eq!((sea(17), sea(21), sea(25)), (1.0, 0.5, 0.25));
}

#[test]
fn food_fills_and_has_its_effects() {
    // An elephant bites an oak: 4 energy over a minute, and the oak has 10 less.
    let mut s = sim();
    s.rules.g["blow_every_seconds"] = json!(1e12);
    s.rules.g["trapped_every_seconds"] = json!(1e12);
    s.call(&json!({"op": "new_world", "seed": 1})).unwrap();
    let (el, oak) = (kind(&s, "Elephant"), kind(&s, "Oak"));
    let w = &mut s.worlds[0];
    w.bring(&s.rules, el, 1);
    w.count[oak as usize] = 16; // nobody at home eats oaks, so only a few start there
    w.all.retain(|c| c.sp == el || c.sp == oak);
    let o = w.all.iter().position(|c| c.sp == oak).unwrap();
    let (keep, p) = (w.all[o].id, w.all[o].p);
    let before = w.all[o].fuel.energy;
    let e = w.all.iter().find(|c| c.sp == el).unwrap().id;
    w.all.retain(|c| c.id == keep || c.id == e);
    for c in &mut w.all { c.p = p; c.ready = 1e9 }
    let i = w.at(e).unwrap();
    w.all[i].fuel.energy = 100.0;
    let r = &s.rules;
    assert_eq!(s.worlds[0].mouthful(r, Some(i), 0.0).as_deref(), Some("Oak"));
    let c = &s.worlds[0].all[i];
    assert_eq!((c.fuel.energy, c.fuel.coming), (100.0, 4.0));
    let o = &s.worlds[0].all[s.worlds[0].at(keep).unwrap()];
    assert_eq!((o.iron, o.fuel.energy), (2, before - 10.0));
    assert!(s.worlds[0].mouthful(r, Some(i), 1.0).is_none(), "one mouthful every two seconds");
    // Nectar makes a bee a quarter faster, for 30 seconds.
    let mut s = alone("Honeybee");
    let r = &s.rules;
    let w = &mut s.worlds[0];
    let c = (0..w.grid.len()).find(|&c| w.grid[c] == 2 && c / N / N == 15).unwrap();
    w.all[0].p = center(c);
    w.all[0].fuel.energy = 10.0;
    assert_eq!(w.mouthful(r, Some(0), 0.0).as_deref(), Some("Nectar"));
    let pace = |t: f64| s.worlds[0].all[0].fuel.pace(r, &r.energy.diets[s.worlds[0].all[0].sp as usize], t);
    assert_eq!((s.worlds[0].all[0].fuel.energy, pace(29.0), pace(31.0)), (20.0, 1.25, 1.0));
}

#[test]
fn she_eats_spends_and_falls_asleep() {
    let (mut s, _) = strip(0, &[1.0]);
    let r = run(&mut s, json!([{"do": "eat"}]));
    assert!(r[0]["text"].as_str().unwrap().contains("Ate Nectar"), "{r:?}");
    assert!(s.worlds[0].her.fuel.energy > 95.0);
    // A command costs 0.08 for each of 6 letters times ln(amplitude).
    let was = s.worlds[0].her.fuel.energy;
    run(&mut s, json!([{"do": "command", "verb": "Call", "channel": 64}]));
    let spent = was - s.worlds[0].her.fuel.energy - 0.1 * 2.0;
    assert!((0.5..1.1).contains(&spent), "{spent}");
    s.worlds[0].her.fuel.energy = 0.001;
    s.step(0, 64);
    let w = &s.worlds[0];
    assert!(w.her.at().is_none() && (w.her.fuel.energy - 25.0).abs() < 0.2, "asleep, with a quarter back");
}

#[test]
fn hunters_leave_home_to_eat_and_come_back() {
    let mut s = alone("Crow");
    let r = &s.rules;
    let w = &mut s.worlds[0];
    let sp = w.all[0].sp;
    assert!(w.feeds_in(r, sp, 5) && !w.feeds_in(r, sp, ROCK) && !w.feeds_in(r, sp, 0));
    assert!(!w.feeds_in(r, kind_of(r, "Elephant"), 6)); // everything it eats is on Land
    // Fed, on the shore, two cells under the place where it left the air.
    let c = (0..w.grid.len()).find(|&c| w.grid[c] == 5 && w.grid[c - N * N] == 2 && w.grid[c - 2 * N * N] == 2).unwrap();
    w.all[0].p = center(c);
    w.all[0].left = center(c - N * N);
    w.all[0].fuel.energy = 50.0;
    s.step(0, 64 * 6);
    let w = &s.worlds[0];
    assert_eq!(w.zone(w.all[0].at()), 2);
    // Prey cannot be hunted once 4 or fewer are left.
    let mut s = sim();
    s.call(&json!({"op": "new_world", "seed": 1})).unwrap();
    let sp = kind(&s, "Mudskipper");
    let w = &mut s.worlds[0];
    w.bring(&s.rules, sp, 16);
    let i = w.all.iter().position(|c| c.sp == sp).unwrap();
    assert_eq!(w.count[sp as usize], 16);
    assert!(w.huntable(&s.rules, &w.all[i]));
    w.count[sp as usize] = 4;
    assert!(!w.huntable(&s.rules, &w.all[i]));
}
fn kind_of(r: &Rules, n: &str) -> u8 {
    r.species.iter().position(|x| x.name == n).unwrap() as u8
}

/// Not a rule, only a measurement: cargo test --release crowd_size -- --ignored --nocapture
#[test]
#[ignore]
fn crowd_size() {
    for (hz, warm) in [(8, 5), (2, 5), (1, 5), (8, 300), (2, 300), (1, 300)] {
        let (mut heard, mut lost, mut none, mut took) = (0, 0, 0, 0.0);
        for seed in 0..20 {
            let mut s = sim();
            s.call(&json!({"op": "new_world", "seed": seed})).unwrap();
            s.step(0, 64 * warm);
            let r = run(&mut s, json!([{"do": "command", "verb": "Call", "channel": hz}]));
            let n = r[0]["data"].as_array().unwrap().len();
            let text = r[0]["text"].as_str().unwrap();
            lost += text.split(" more answered").next().and_then(|a| a.rsplit(' ').next()).and_then(|a| a.parse::<usize>().ok()).unwrap_or(0);
            heard += n;
            none += (n == 0) as u32;
            took += s.worlds[0].time() - warm as f64;
        }
        println!("{hz} Hz after {warm} s: understood {:.1}, jammed {:.1}, none in {none} of 20, {:.0} s", heard as f32 / 20.0, lost as f32 / 20.0, took / 20.0);
    }
}

#[test]
fn portals_replace_bare_stone_and_lead_to_a_liminal_space() {
    let mut s = sim();
    for seed in 0..60 {
        let star = (seed % 8) as u8;
        let w = World::new((900, star, 3), seed, &s.rules);
        assert_eq!(w.portals.iter().map(|p| p.zone).collect::<Vec<_>>(), [2, 4, 0], "seed {seed}");
        let again = World::new((900, star, 3), seed, &s.rules);
        for (p, q) in w.portals.iter().zip(&again.portals) {
            assert!(p.size[0] >= 4 && p.size[1] >= 3);
            assert_eq!((p.to, &p.v, &p.cells), (q.to, &q.v, &q.cells));
            assert_eq!(s.rules.liminal[p.to as usize].star, star);
            assert_eq!(p.cells.len(), if p.zone == 0 { 0 } else { (p.size[0] * p.size[1]) as usize });
            assert!(p.cells.iter().all(|&c| w.grid[c] == PORTAL) && p.front.iter().all(|&c| w.grid[c] == p.zone));
        }
        assert_eq!(w.grid.iter().filter(|&&z| z == PORTAL).count(), w.portals.iter().map(|p| p.cells.len()).sum::<usize>());
    }
    s.call(&json!({"op": "new_world", "seed": 1})).unwrap();
    s.call(&json!({"op": "set", "speed": 8})).unwrap();
    let r = run(&mut s, json!([{"do": "enter", "place": "portal"}]));
    assert_eq!(r[0]["ok"], false);
    for k in 0..2 {
        let (at, v) = (s.worlds[0].portals[k].middle().unwrap(), s.worlds[0].portals[k].v.clone());
        let r = run(&mut s, json!([{"do": "move", "x": at[0], "y": at[1], "depth": at[2]}, {"do": "enter", "place": "Portal"}]));
        assert_eq!(r[1]["ok"], true, "{r:?}");
        assert!(s.worlds[0].her.v == v && s.worlds[0].her.at().is_none());
        run(&mut s, json!([{"do": "leave"}]));
        let (p, w) = (s.worlds[0].her.p, &s.worlds[0]);
        assert!((p[0] - at[0]).hypot(p[1] - at[1]) < 3.0 && w.rests(cell(p), true), "{p:?} {at:?}");
    }
    let p = s.worlds[0].her.p;
    ship(&mut s);
    let r = run(&mut s, json!([{"do": "move", "x": p[0], "y": p[1], "depth": 8}, {"do": "enter", "place": "Space"}, {"do": "enter", "place": "Portal"}]));
    assert_eq!(r[2]["ok"], false, "too high");
    let r = run(&mut s, json!([{"do": "move", "height": 1}, {"do": "enter", "place": "Portal"}, {"do": "leave"}, {"do": "move", "height": 5}]));
    assert!(r.len() == 4 && r.iter().all(|x| x["ok"] == true), "{r:?}");
}

#[test]
fn keys_move_her_under_the_same_rules() {
    let mut s = sim();
    s.call(&json!({"op": "new_world", "seed": 1})).unwrap();
    // On open ground, with nothing near to climb.
    let w = &mut s.worlds[0];
    for d in 9..19 { for y in 18..28 { for x in 16..40 { w.grid[(d * N + y) * N + x] = if d == 18 { 8 } else { 4 } } } }
    w.her.p = [22.5, 23.5, 17.5];
    let from = w.her.p;
    s.step(0, 64);
    let from = [from[0], from[1], s.worlds[0].her.p[2]];
    s.worlds[0].her.drive = [0.0, 0.0, -1.0];
    s.step(0, 64 * 3);
    assert!(s.worlds[0].her.p[2] > 16.9, "she has no wings {from:?} {:?}", s.worlds[0].her.p);
    s.worlds[0].her.drive = [1.0, 0.0, 0.0];
    s.step(0, 64 * 3);
    let p = s.worlds[0].her.p;
    assert!((1.7..2.4).contains(&(p[0] - from[0])), "0.6 cells a second, {p:?}");
    s.worlds[0].her.drive = [0.0, 0.0, 1.0];
    s.step(0, 64 * 60);
    let w = &s.worlds[0];
    assert!(w.grid[cell(w.her.p)] < ROCK, "stone stops her");
    // A plan comes first.
    let r = run(&mut s, json!([{"do": "say", "text": "Hello"}, {"do": "wait", "seconds": 1}]));
    assert_eq!((r[0]["said"].as_str(), r.len()), (Some("Hello"), 2));
    // In orbit, up makes her faster, so she rises; let go and she holds.
    s.worlds[0].her.drive = [0.0; 3];
    let p = s.worlds[0].her.p;
    ship(&mut s);
    run(&mut s, json!([{"do": "move", "x": p[0], "y": p[1], "depth": 8}, {"do": "enter", "place": "Space"}, {"do": "move", "height": 9}]));
    s.worlds[0].her.drive = [0.0, 0.0, 1.0];
    s.step(0, 64 * 5);
    s.worlds[0].her.drive = [0.0; 3];
    s.step(0, 64 * 30);
    let w = &s.worlds[0];
    assert!(w.her.p[2] > 10.0 && (w.her.orbit - steady(w.her.p[2])).abs() < 0.1, "{:?} {}", w.her.p, w.her.orbit);
}

#[test]
fn hearing_her_companion_she_finishes_the_step_only() {
    let mut s = sim();
    s.call(&json!({"op": "new_world", "seed": 1})).unwrap();
    s.call(&json!({"op": "plan", "steps": [{"do": "wait", "seconds": 2}, {"do": "wait", "seconds": 90}]})).unwrap();
    s.step(0, 10);
    assert_eq!(s.call(&json!({"op": "hold"})).unwrap(), json!([{"do": "wait", "seconds": 90}]));
    assert!(s.worlds[0].her.busy());
    s.step(0, 64 * 3);
    assert!(!s.worlds[0].her.busy() && s.worlds[0].her.results.len() == 1);
}

#[test]
fn her_picture_has_eight_dots_for_each_step_of_her_retina() {
    let mut s = sim();
    s.call(&json!({"op": "new_world", "seed": 1})).unwrap();
    for n in [1, 28, 64] {
        s.call(&json!({"op": "set", "retina": n})).unwrap();
        let mut e = astralgal::eyes::Eyes::default();
        let t = std::time::Instant::now();
        e.look(&s.worlds[0], &s.rules, 0.0, 0.0, 0.84, 1);
        println!("retina {n}: {:?}", t.elapsed());
        assert_eq!(e.light.len(), (8 * n) * (8 * n));
    }
}
