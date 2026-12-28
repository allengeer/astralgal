//! Hunger, light, age, seeds, births, lava and springs, and the time she is away.
use astralgal::{living, world::*, Sim};
use serde_json::{json, Value};

fn sim() -> Sim {
    let f = |n: &str| -> Value { serde_json::from_str(&std::fs::read_to_string(format!("{}/../data/{n}", env!("CARGO_MANIFEST_DIR"))).unwrap()).unwrap() };
    Sim::new(&f("species.json"), &f("world.json"), &f("guesses.json"), &f("entities.json")).unwrap()
}
fn kind(s: &Sim, n: &str) -> u8 { s.rules.species.iter().position(|x| x.name == n).unwrap() as u8 }
/// The first map with only this one creature on it, and its number.
fn alone(s: &mut Sim, n: &str) -> u32 {
    if s.worlds.is_empty() { s.call(&json!({"op": "new_world", "seed": 5})).unwrap(); }
    let sp = kind(s, n);
    let w = &mut s.worlds[0];
    let id = w.all.iter().find(|c| c.sp == sp).unwrap().id;
    let keep = [id];
    w.all.retain(|c| keep.contains(&c.id));
    w.count = vec![0; w.count.len()];
    w.count[sp as usize] = 1;
    w.seeds.clear();
    id
}
fn run(s: &mut Sim, seconds: f64) { s.step(0, (seconds * 64.0) as u32) }

#[test]
fn an_empty_animal_loses_iron_and_is_full_again() {
    let mut s = sim();
    let id = alone(&mut s, "Wolf");
    for left in (0..4).rev() {
        s.worlds[0].get(id).unwrap().fuel.energy = 0.0;
        run(&mut s, 0.5);
        match s.worlds[0].at(id) {
            Some(i) => { let c = &s.worlds[0].all[i]; assert_eq!(c.iron, left); assert!(c.fuel.energy > 99.0) }
            None => assert_eq!(left, 0),
        }
    }
    assert!(s.worlds[0].at(id).is_none() && s.worlds[0].larder.remains.len() == 1, "it leaves what it was made of");
}
#[test]
fn a_day_costs_an_animal_what_the_design_says() {
    let mut s = sim();
    let id = alone(&mut s, "Wolf");
    s.worlds[0].get(id).unwrap().calm = 1e9;
    run(&mut s, 1.0);
    let before = s.worlds[0].get(id).unwrap().fuel.energy;
    let day = s.worlds[0].day();
    run(&mut s, day);
    let used = before - s.worlds[0].get(id).unwrap().fuel.energy;
    // Awake it uses 36 a day, asleep a quarter of that.
    assert!((36.0 * 0.4..=37.0).contains(&used), "{used}");
}
#[test]
fn a_plant_makes_one_a_minute_in_the_light_and_loses_half_in_the_dark() {
    let mut s = sim();
    let id = alone(&mut s, "Oak");
    let (mut lit, mut dark) = (0, 0);
    for _ in 0..60 {
        let c = s.worlds[0].get(id).unwrap();
        c.fuel.energy = 200.0;
        let was = c.lit;
        run(&mut s, 20.0);
        let c = s.worlds[0].get(id).unwrap();
        let by = (c.fuel.energy - 200.0) * 3.0;
        if was && c.lit { lit += 1; assert!((by - 1.0).abs() < 0.05, "{by}") }
        if !was && !c.lit { dark += 1; assert!((by + 0.5).abs() < 0.05, "{by}") }
    }
    assert!(lit > 10 && dark > 10, "{lit} {dark}");
}
#[test]
fn a_plant_waits_five_days_without_energy_and_grows_old() {
    let mut s = sim();
    let id = alone(&mut s, "Oak");
    run(&mut s, 5.0);
    let (day, t) = (s.worlds[0].day(), s.worlds[0].time());
    let c = s.worlds[0].get(id).unwrap();
    (c.fuel.energy, c.fuel.starve, c.lit) = (0.0, f64::INFINITY, false);
    run(&mut s, 1.0);
    let c = s.worlds[0].get(id).unwrap();
    if c.fuel.energy == 0.0 { assert!((c.fuel.starve - t - 5.0 * day).abs() < 2.0, "five days of this planet") }
    c.fuel.energy = 0.0;
    c.lit = false;
    c.fuel.starve = t;
    run(&mut s, 0.5);
    let c = s.worlds[0].get(id).unwrap();
    assert_eq!((c.iron, c.fuel.energy > 390.0), (1, true));
    // Its age: the last iron goes too, and it dies.
    c.aged = t;
    run(&mut s, 0.5);
    assert!(s.worlds[0].at(id).is_none());
}
#[test]
fn seeds_come_up_only_where_they_can_live() {
    let mut s = sim();
    alone(&mut s, "Oak");
    let r = &s.rules;
    let w = &mut s.worlds[0];
    let (oak, t) = (kind_of(r, "Oak"), w.time());
    let put = |w: &mut World, zone: u8, n: usize| {
        let cells: Vec<usize> = (0..w.grid.len()).filter(|&c| w.grid[c] == zone && c / N / N == 18 && w.grid[c + N * N] >= ROCK || (zone == 6 && w.grid[c] == 6)).step_by(23).take(n).collect();
        for c in &cells { w.seeds.push(living::Seed { sp: oak, p: center(*c), g: r.species[oak as usize].base, due: t, generation: 1, of: 1 }) }
        cells.len()
    };
    assert_eq!(put(w, 6, 30), 30);
    w.sprout(r);
    assert_eq!((w.count[oak as usize], w.seeds.len()), (1, 0), "not in the sea");
    put(w, 4, 30);
    w.sprout(r);
    assert!((4..30).contains(&w.count[oak as usize]), "on land about four in ten do: {}", w.count[oak as usize]);
    // On a moon there is no air for it, and Giant kelp does not grow where it is too warm.
    assert!(!r.grows(oak, 0, 8, 15.0) && !r.grows(kind_of(r, "Giant kelp"), 0, 0, 40.0) && r.grows(kind_of(r, "Giant kelp"), 0, 0, 15.0));
}
fn kind_of(r: &Rules, n: &str) -> u8 { r.species.iter().position(|x| x.name == n).unwrap() as u8 }
#[test]
fn a_plant_seeds_and_the_seeds_wait() {
    let mut s = sim();
    let id = alone(&mut s, "Oak");
    run(&mut s, 1.0);
    let t = s.worlds[0].time();
    s.worlds[0].get(id).unwrap().ready = t;
    run(&mut s, 0.5);
    let (w, day) = (&s.worlds[0], s.worlds[0].day());
    let p = w.all[0].p;
    assert!((1..=3).contains(&w.seeds.len()));
    for x in &w.seeds { assert!((x.p[0] - p[0]).hypot(x.p[1] - p[1]) <= 8.0 && x.due > t + 2.0 * day && x.due < t + 4.0 * day) }
}
#[test]
fn a_pair_meets_the_female_carries_and_the_young_grow_up() {
    let mut s = sim();
    alone(&mut s, "Wolf");
    let r = &s.rules;
    let w = &mut s.worlds[0];
    let wolf = kind_of(r, "Wolf");
    let at = w.all[0].p;
    w.all.clear();
    w.count[wolf as usize] = 0;
    let l = &r.living.lives[wolf as usize];
    let mut ids = vec![];
    for male in [false, true] {
        let p = w.near([at[0] + male as u8 as f32 * 6.0 - 3.0, at[1], at[2]], 4, 1.0);
        let id = w.add(r, wolf, p, r.species[wolf as usize].base, male, 0, vec![]);
        let c = w.get(id).unwrap();
        (c.full, c.fuel.energy) = (l.full - 1, 100.0);
        ids.push(id);
    }
    let day = w.day();
    for _ in 0..200 { w.step(r) }
    assert!(w.all.iter().all(|c| c.carry.is_none()), "one day short");
    for id in &ids { w.get(*id).unwrap().full = l.full }
    for _ in 0..64 * 60 { w.step(r); if w.all.iter().any(|c| c.carry.is_some()) { break } }
    let (a, b) = (w.at(ids[0]).unwrap(), w.at(ids[1]).unwrap());
    assert!(w.all[a].carry.is_some() && w.all[b].carry.is_none(), "she carries, not he");
    assert!(dist(w.all[a].at(), w.all[b].at()) <= 2.5 && w.all[a].full == 0 && w.all[b].full == 0);
    let left = w.all[a].carry.as_ref().unwrap().due - w.time();
    assert!((left - l.carry as f64 * day).abs() < 1.0);
    w.all[a].carry.as_mut().unwrap().due = w.time();
    for _ in 0..32 { w.step(r) }
    let young: Vec<&Creature> = w.all.iter().filter(|c| !ids.contains(&c.id)).collect();
    assert!((1..=l.live).contains(&young.len()) && young.iter().all(|c| !w.grown(c) && c.parents.len() == 2 && c.generation == 1));
    assert!((young[0].grows - w.time() - l.grown as f64 * day).abs() < 1.0);
    assert!(young.iter().all(|c| { let mut c = (*c).clone(); c.full = 60; !w.fit(r, &c) }), "too young to breed");
}
#[test]
fn a_day_begun_hungry_starts_the_count_again() {
    let mut s = sim();
    s.rules.living.wander = 0.0; // or it may walk on to the next section meanwhile
    let id = alone(&mut s, "Wolf");
    s.worlds[0].get(id).unwrap().full = 0;
    s.worlds[0].get(id).unwrap().calm = 1e9;
    let day = s.worlds[0].day();
    for _ in 0..(day * 2.5) as usize { s.worlds[0].get(id).unwrap().fuel.energy = 95.0; run(&mut s, 1.0) }
    let full = s.worlds[0].get(id).unwrap().full;
    assert!((1..=3).contains(&full), "{full}");
    for _ in 0..(day * 1.2) as usize { s.worlds[0].get(id).unwrap().fuel.energy = 60.0; run(&mut s, 1.0) }
    assert_eq!(s.worlds[0].get(id).unwrap().full, 0);
}
#[test]
fn caves_have_stairs_and_the_dark_has_its_plants() {
    let mut s = sim();
    for (n, body) in [(0u32, 0u8), (1, 1), (4, 2), (9, 3)] {
        let i = s.open((n, 0, body));
        s.worlds[i].her.bred.swims = true; // some lie across the water
        let w = &s.worlds[i];
        let caves: Vec<usize> = (0..w.grid.len()).filter(|&c| living::cave(w.airless, &w.grid, c)).collect();
        assert!(caves.len() > 100, "{n} {body}: {}", caves.len());
        let mut her = w.her.p;
        her[2] = w.shore[2];
        let seen = astralgal::daughter::reached(w, &s.rules, false);
        let floor: Vec<&usize> = caves.iter().filter(|c| w.grid[**c + N * N] >= ROCK && !w.hot(**c)).collect();
        let reach = floor.iter().filter(|c| seen[***c]).count();
        assert!(reach * 10 > floor.len() * 9, "{n} {body}: {reach} of {}", floor.len());
        assert_eq!(w.called(&s.rules, At { space: false, p: center(caves[0]) }), "Cave");
        for plant in ["Chimney fern", "Sulfur mat", "Ember cap", "Ghost root"] {
            let sp = kind(&s, plant);
            let l = &s.rules.living.lives[sp as usize];
            let all: Vec<&Creature> = w.all.iter().filter(|c| c.sp == sp).collect();
            assert!(!all.is_empty(), "{n} {body} {plant}");
            assert!(all.iter().all(|c| w.biome(c.at()) == Some(l.biome) && w.by_source(l.from == living::From::Heat, c.p)));
        }
        // The same places every time.
        let again = World::new((n, 0, body), w.seed, &s.rules);
        assert_eq!((again.lava, again.grid == w.grid), (w.lava.clone(), true));
    }
}
#[test]
fn a_moon_has_lava_springs_and_two_plants() {
    let mut s = sim();
    for body in [8u8, 11, 15] {
        let i = s.open((0, 0, body));
        let w = &s.worlds[i];
        assert!(!w.lava.is_empty() && w.sources.iter().any(|x| !x.lava));
        for plant in ["Iron bloom", "Cinder rose"] { assert!(w.count[kind(&s, plant) as usize] > 0, "{body} {plant}") }
        assert_eq!(w.count[kind(&s, "Oak") as usize], 0);
    }
}
#[test]
fn lava_burns() {
    let mut s = sim();
    let id = alone(&mut s, "Wolf");
    let w = &mut s.worlds[0];
    let c = *w.lava.iter().find(|c| living::cave(false, &w.grid, **c)).unwrap();
    let i = w.at(id).unwrap();
    (w.all[i].p, w.all[i].still) = (center(c), 1e9);
    (w.her.p, w.her.fuel.energy) = (center(c), 50.0);
    run(&mut s, 1.0);
    let w = &s.worlds[0];
    assert_eq!(w.all[0].iron, 3);
    assert!(!w.hot(cell(w.her.p)) && (w.her.fuel.energy - 40.0).abs() < 1.0, "{:?} {}", w.her.p, w.her.fuel.energy);
}
#[test]
fn time_goes_on_while_she_is_away() {
    let mut s = sim();
    s.call(&json!({"op": "new_world", "seed": 5})).unwrap();
    s.step(0, 640);
    let wolf = kind(&s, "Wolf");
    s.worlds[0].all.iter_mut().find(|c| c.sp == wolf).unwrap().friend = true;
    let friend = s.worlds[0].all.iter().find(|c| c.friend).unwrap().id;
    let (before, t, day) = (s.worlds[0].count.clone(), s.worlds[0].time(), s.worlds[0].day());
    s.worlds[0].catch_up(&s.rules, 40.0 * day);
    let (w, r) = (&s.worlds[0], &s.rules);
    assert!((w.time() - t - 40.0 * day).abs() < 0.1);
    assert!(w.at(friend).is_some());
    let gone: Vec<&str> = w.cast.iter().filter(|&&k| w.count[k as usize] == 0).map(|&k| r.species[k as usize].name.as_str()).collect();
    println!("after 40 days: {:?}", w.cast.iter().map(|&k| (r.species[k as usize].name.as_str(), before[k as usize], w.count[k as usize])).collect::<Vec<_>>());
    assert!(gone.len() <= 2, "{gone:?}");
    assert!(before != w.count && (0..r.species.len()).all(|k| w.count[k] <= r.living.lives[k].room.max(before[k])));
    let mut n = vec![0; r.species.len()];
    for c in &w.all { n[c.sp as usize] += 1 }
    assert_eq!(n, w.count);
    assert!(w.all.windows(2).all(|x| x[0].id < x[1].id));
    // It is kept with the map, and nothing is worked out twice.
    let x = astralgal::keep::open(&astralgal::keep::map(w), r).unwrap();
    assert_eq!((x.count.clone(), x.seeds.len(), x.book.is_some()), (w.count.clone(), w.seeds.len(), true));
}
#[test]
fn an_older_map_gets_the_plants_of_the_dark() {
    let mut s = sim();
    s.call(&json!({"op": "new_world", "seed": 5})).unwrap();
    s.step(0, 64);
    let r = &s.rules;
    let dark: Vec<u8> = ["Chimney fern", "Ember cap"].iter().map(|n| kind_of(r, n)).collect();
    let w = &mut s.worlds[0];
    w.all.retain(|c| !dark.contains(&c.sp));
    let mut v: Value = serde_json::from_str(&astralgal::keep::map(w)).unwrap();
    v["life"] = json!(2);
    for k in ["seeds", "book", "seen"] { v.as_object_mut().unwrap().remove(k); }
    for c in v["all"].as_array_mut().unwrap() { for k in ["grows", "full", "dawn", "slept", "aged", "lit", "carry"] { c[1].as_object_mut().unwrap().remove(k); } }
    let mut x = astralgal::keep::open(&v.to_string(), r).unwrap();
    for d in dark { assert!(x.count[d as usize] >= 4) }
    for _ in 0..640 { x.step(r) }
    assert!(x.all.iter().filter(|c| r.living.lives[c.sp as usize].plant).all(|c| c.aged > 0.0));
}

#[test]
fn a_map_from_before_the_twelve_new_kinds_changes_once() {
    let mut s = sim();
    s.call(&json!({"op": "new_world", "seed": 5, "body": 1})).unwrap();
    s.step(0, 64);
    let r = &s.rules;
    let w = &mut s.worlds[0];
    // One kind that no longer lives here, with one of them marked; and one that has come since.
    let gone = (0..r.species.len() as u8).find(|&k| !w.cast.contains(&k) && r.home[k as usize] != 0 && r.species[k as usize].base.moves()).unwrap();
    let new = *w.cast.iter().find(|&&k| r.species[k as usize].base.moves() && r.home[k as usize] != 0).unwrap();
    let at = w.shore;
    w.arrive_some(r, gone, at, 4);
    let kept = w.all.iter().find(|c| c.sp == gone).unwrap().id;
    w.get(kept).unwrap().friend = true;
    w.all.retain(|c| c.sp != new);
    let mut v: Value = serde_json::from_str(&astralgal::keep::map(w)).unwrap();
    v["life"] = json!(3);
    let x = astralgal::keep::open(&v.to_string(), r).unwrap();
    assert_eq!(x.count[gone as usize], 1);
    assert!(x.count[new as usize] >= 2 && x.all.iter().filter(|c| c.sp == gone).all(|c| c.id == kept));
    let y = astralgal::keep::open(&astralgal::keep::map(&x), r).unwrap();
    assert_eq!(y.count, x.count);
}

/// Not a check but a count, run with --ignored: how many of each kind there are, day by day.
#[test]
#[ignore]
fn how_planets_last() {
    let days: usize = std::env::var("DAYS").ok().and_then(|x| x.parse().ok()).unwrap_or(4);
    let pick: Vec<(u32, u8, u8)> = std::env::var("AT").ok().map(|x| x.split(' ').map(|p| { let v: Vec<u32> = p.split(',').map(|x| x.parse().unwrap()).collect(); (v[0], v[1] as u8, v[2] as u8) }).collect()).unwrap_or(vec![(0, 0, 0), (1, 1, 1), (2, 2, 2), (3, 3, 3)]);
    std::thread::scope(|s| for at in pick { s.spawn(move || {
        let mut s = sim();
        let w = s.open(at);
        let names: Vec<String> = s.rules.species.iter().map(|x| x.name.clone()).collect();
        let mut out = format!("{at:?} {} day {} s, caves {} lava {} springs {}\n", s.rules.systems.style(at.1, at.2).map_or("", |x| &x.name), s.worlds[w].day(), (0..s.worlds[w].grid.len()).filter(|&c| astralgal::living::cave(s.worlds[w].airless, &s.worlds[w].grid, c)).count(), s.worlds[w].lava.len(), s.worlds[w].sources.iter().filter(|x| !x.lava).count());
        let cast = s.worlds[w].cast.clone();
        let mut rows: Vec<Vec<String>> = cast.iter().map(|_| vec![]).collect();
        let start = std::time::Instant::now();
        for d in 0..=days {
            for (i, &c) in cast.iter().enumerate() { let v = s.worlds[w].all.iter().filter(|x| x.sp == c); rows[i].push(format!("{}/{}", s.worlds[w].count[c as usize], v.filter(|x| !s.worlds[w].grown(x)).count())) }
            if d < days { let n = (s.worlds[w].day() * 64.0) as u32; s.step(w, n) }
        }
        let x = &s.worlds[w];
        for (i, &c) in cast.iter().enumerate() {
            let e: f32 = x.all.iter().filter(|x| x.sp == c).map(|x| x.fuel.energy / s.rules.energy.diets[c as usize].store).sum::<f32>() / x.count[c as usize].max(1) as f32;
            out += &format!("{:16} role {} room {:2} full {:.2} lost {:?} | {}\n", names[c as usize], s.rules.species[c as usize].role, s.rules.living.lives[c as usize].room, e, x.lost_by[c as usize], rows[i].join(" "));
        }
        out += &format!("sown {:?} seeds {} born {} deaths {} took {:.0} s\n", x.sown, x.seeds.len(), x.made, x.deaths, start.elapsed().as_secs_f32());
        println!("{out}");
    }); });
}
