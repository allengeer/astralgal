//! Which species live where, how a planet keeps them, and what becomes of an older save.
use astralgal::{life, world::*, Sim};
use serde_json::{json, Value};
fn data(name: &str) -> Value { serde_json::from_str(&std::fs::read_to_string(format!("../data/{name}.json")).unwrap()).unwrap() }
fn sim() -> Sim { Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap() }

#[test]
fn the_same_cast_as_the_design() {
    let s = sim();
    let want: Value = serde_json::from_str(&std::fs::read_to_string("tests/data/cast.json").unwrap()).unwrap();
    for (n, all) in want.as_object().unwrap() {
        for (k, names) in all.as_array().unwrap().iter().enumerate() {
            let c = life::cast(&s.rules, (n.parse().unwrap(), (k / s.rules.bodies as usize) as u8, (k % s.rules.bodies as usize) as u8));
            let n = names.as_array().unwrap().len();
            let got: Vec<&str> = c[..n].iter().map(|&x| s.rules.species[x as usize].name.as_str()).collect();
            assert_eq!(json!(got), *names, "world {n}, planet {k}");
            // The kinds the rest live on: three in every orbit, and on the ground those that its climate and air suit.
            let (rest, moon) = (&c[n..], k % 20 >= 8);
            assert!(rest.iter().all(|&x| s.rules.species[x as usize].role == 0));
            let ground = rest.iter().filter(|&&x| s.rules.home[x as usize] != 0).count();
            assert_eq!(rest.len() - ground, 3);
            assert!(if moon { ground == 2 } else if k % 20 < 4 { (6..=13).contains(&ground) } else { ground == 0 }, "{k} {ground}");
        }
    }
}
#[test]
fn only_the_cast_lives_there_and_it_lasts() {
    let s = sim();
    let r = &s.rules;
    std::thread::scope(|sc| {
        for (star, body) in [(0u8, 0u8), (0, 3), (2, 5), (7, 7)] {
            sc.spawn(move || {
                let mut w = World::new((1, star, body), 11, r);
                assert!((0..r.species.len()).all(|k| (w.count[k] > 0) == w.lives(k as u8)));
                for _ in 0..TICKS * 1801 { w.step(r) }
                let gone: Vec<&str> = w.cast.iter().filter(|&&k| w.count[k as usize] == 0).map(|&k| r.species[k as usize].name.as_str()).collect();
                println!("{star} {body}: gone {gone:?}; {:?}", w.cast.iter().map(|&k| (r.species[k as usize].name.as_str(), w.count[k as usize])).collect::<Vec<_>>());
                assert!(gone.len() <= 1, "{gone:?}");
                assert!((0..r.species.len()).all(|k| w.count[k] == 0 || w.lives(k as u8)));
            });
        }
    });
}
#[test]
fn an_older_map_opens_and_changes_once() {
    let mut s = sim();
    s.call(&json!({"op": "new_world", "seed": 5})).unwrap();
    s.step(0, 640);
    let r = &s.rules;
    let w = &mut s.worlds[0];
    // As before: moths and octopuses everywhere, no whales, and lists of 25.
    let find = |n: &str| r.species.iter().position(|x| x.name == n).unwrap() as u8;
    let (moth, octopus, whale) = (find("Moth"), find("Octopus"), find("Humpback whale"));
    w.all.retain(|c| c.sp != whale);
    let at = w.all.iter().find(|c| c.sp == find("Bat")).unwrap().p;
    let ids: Vec<u32> = (0..4).map(|_| w.add(r, moth, at, r.species[moth as usize].base, false, 0, vec![])).collect();
    w.add(r, octopus, at, r.species[octopus as usize].base, false, 0, vec![]);
    w.get(ids[1]).unwrap().friend = true;
    let wolves = w.count[find("Wolf") as usize];
    let mut v: Value = serde_json::from_str(&astralgal::keep::map(w)).unwrap();
    v.as_object_mut().unwrap().remove("life");
    v["lost_by"].as_array_mut().unwrap().truncate(25);
    let x = astralgal::keep::open(&v.to_string(), r).expect("an older map opens");
    assert_eq!((x.count[moth as usize], x.count[octopus as usize], x.count[find("Wolf") as usize]), (1, 0, wolves));
    assert!(x.at(ids[1]).is_some() && x.count[whale as usize] > 1 && x.all.windows(2).all(|p| p[0].id < p[1].id));
    // The second time nothing more happens.
    let again = astralgal::keep::open(&astralgal::keep::map(&x), r).unwrap();
    assert_eq!(again.count, x.count);
}
