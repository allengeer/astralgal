//! Not a check but a count: how much of each mind is used in ordinary worlds. Run with --ignored --nocapture.
use astralgal::{world::*, Sim};
use serde_json::Value;
use std::collections::BTreeMap;
#[test]
#[ignore]
fn count() {
    let data = |n: &str| -> Value { serde_json::from_str(&std::fs::read_to_string(format!("{}/../data/{n}.json", env!("CARGO_MANIFEST_DIR"))).unwrap()).unwrap() };
    let s = Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap();
    let r = &s.rules;
    let all: Vec<BTreeMap<String, usize>> = std::thread::scope(|sc| (1..=4u64).map(|k| (k, k as u8 * 2 - 1)).map(|(seed, body)| sc.spawn(move || {
        let (mut w, mut n) = (World::new((0, 0, body), seed, r), BTreeMap::new());
        let mut last: BTreeMap<u32, (Option<u8>, String)> = BTreeMap::new();
        for _ in 0..1200 * 4 {
            for _ in 0..16 { w.step(r) }
            for c in &w.all {
                let Some(p) = &c.psyche else { continue };
                let (m, sp) = (r.minds.get(&p.mind).unwrap(), &r.species[c.sp as usize].name);
                *n.entry(format!("{sp:20} time  {}", p.lead.map_or("whole", |l| &m.segments[l as usize].name))).or_default() += 1;
                let now = (p.lead, p.doing.as_ref().map_or(String::new(), |d| format!("{}{} {}", d.name, if d.joined { " (joined)" } else { "" }, d.began)));
                let was = last.insert(c.id, now.clone()).unwrap_or_default();
                if now.1 != was.1 && !now.1.is_empty() { *n.entry(format!("{sp:20} move  {}", now.1.rsplit_once(' ').unwrap().0)).or_default() += 1 }
                if now.0 != was.0 { *n.entry(format!("{sp:20} turns")).or_default() += 1 }
            }
        }
        n
    })).collect::<Vec<_>>().into_iter().map(|h| h.join().unwrap()).collect());
    let mut sum: BTreeMap<String, usize> = BTreeMap::new();
    for m in all { for (k, x) in m { *sum.entry(k).or_default() += x } }
    for (k, x) in sum { println!("{k:46} {}", if k.contains(" time ") { x / 4 } else { x }) }
}

/// Which species die out within 20 minutes on 12 planets, with the minds and with unitary minds only.
#[test]
#[ignore]
fn balance() {
    let data = |n: &str| -> Value { serde_json::from_str(&std::fs::read_to_string(format!("{}/../data/{n}.json", env!("CARGO_MANIFEST_DIR"))).unwrap()).unwrap() };
    let sims = [true, false].map(|minds| {
        let mut w = data("world");
        if !minds { w["psyche"]["of_species"] = serde_json::json!({}) }
        Sim::new(&data("species"), &w, &data("guesses"), &data("entities")).unwrap()
    });
    let (sims, next) = (&sims, &std::sync::atomic::AtomicUsize::new(0));
    let mut rows: Vec<(u8, bool, Vec<String>, usize)> = std::thread::scope(|sc| (0..4).map(|_| sc.spawn(move || {
        let mut out = vec![];
        loop {
            let k = next.fetch_add(1, std::sync::atomic::Ordering::Relaxed);
            if k >= 24 { return out }
            let (planet, r) = ((k / 2) as u8, &sims[k % 2].rules);
            let mut w = World::new((0, planet / 8, planet % 8), 7, r);
            let there: Vec<usize> = (0..r.species.len()).filter(|&s| w.count[s] > 0).collect();
            for _ in 0..1200 * 64 { w.step(r) }
            out.push((planet, k % 2 == 0, there.iter().filter(|s| w.count[**s] == 0).map(|s| r.species[*s].name.clone()).collect(), w.all.len()));
        }
    })).collect::<Vec<_>>().into_iter().flat_map(|h| h.join().unwrap()).collect());
    rows.sort();
    for (p, minds, gone, n) in rows { println!("planet {p:2} {} alive {n:5}, died out: {}", if minds { "minds  " } else { "unitary" }, gone.join(", ")) }
}
