//! Astral Gal, command line: astralgal [run|survey|evolve|read|bench] …
use astralgal::{genetics::*, world::*, Sim};
use serde_json::{json, Value};
use std::time::Instant;

fn data(name: &str) -> Value {
    let dir = std::env::var("ASTRALGAL_DATA").unwrap_or("data".into());
    let t = std::fs::read_to_string(format!("{dir}/{name}.json")).unwrap_or_else(|e| panic!("{dir}/{name}.json: {e}"));
    serde_json::from_str(&t).unwrap()
}

fn main() {
    let a: Vec<String> = std::env::args().skip(1).collect();
    let arg = |i: usize, d: f64| a.get(i).and_then(|x| x.parse().ok()).unwrap_or(d);
    let mut sim = Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap();
    match a.first().map(String::as_str).unwrap_or("") {
        // run <seconds> <seed>: let one world live, then count it
        "run" => {
            sim.call(&json!({"op": "new_world", "seed": arg(2, 1.0) as u64})).unwrap();
            let (secs, t) = (arg(1, 600.0), Instant::now());
            sim.step(0, (secs * TICKS as f64) as u32);
            let real = t.elapsed().as_secs_f64();
            let s = sim.call(&json!({"op": "state"})).unwrap();
            for (i, sp) in sim.rules.species.iter().enumerate() {
                println!("{:18} {:3}", sp.name, s["population"][i]);
            }
            println!("alive {}  offspring made {}  deaths {}  iron lost to blows, meals, traps, hunger, prey {}", s["alive"], s["offspring_made"], s["deaths"], s["iron_lost"]);
            println!("{secs} world seconds in {real:.2} s: {:.0} times real time", secs / real);
        }
        // evolve <species> <population> <generations>: genetics alone, no map.
        // Generation 0 carries the native pattern as a methylated pair.
        "evolve" => {
            let name = a.get(1).cloned().unwrap_or("Wolf".into());
            let s = sim.rules.species.iter().find(|s| s.name.eq_ignore_ascii_case(&name)).expect("no such species");
            let (n, gens) = (arg(2, 10000.0) as usize, arg(3, 20.0) as usize);
            let mut rng = Rng::new(1);
            let mark = [Mark { slot: s.native_slot, at: s.native_at, pair: s.native_pair }];
            let mut pop = vec![s.base; n];
            let k = if s.repro == Repro::Asexual { 1 } else { 2 };
            for g in 0..gens {
                let m: &[Mark] = if g == 0 { &mark } else { &[] };
                pop = (0..n).map(|_| {
                    let ps = [(pop[rng.below(n)], m), (pop[rng.below(n)], m)];
                    offspring(&ps[..k], sim.rules.mutation, &mut rng)
                }).collect();
                let have = pop.iter().filter(|c| c.has_pattern(s.native_pair)).count();
                let changed = pop.iter().filter(|c| c.verb != s.base.verb || c.sense != s.base.sense || c.rate != s.base.rate).count();
                println!("generation {:3}  {} in genome {:5.1}%  mutated {:5.1}%", g + 1, sim.rules.pattern_name(s.native_pair), 100.0 * have as f64 / n as f64, 100.0 * changed as f64 / n as f64);
            }
        }
        "read" => println!("{}", serde_json::to_string_pretty(&sim.call(&json!({"op": "read", "strand": a[1..].join(" ")})).unwrap_or_else(|e| json!(e))).unwrap()),
        // survey <worlds> <seconds>: let many worlds live, and see who lasts
        "survey" => {
            let (n, secs) = (arg(1, 20.0) as usize, arg(2, 3600.0));
            let (r, next) = (&sim.rules, std::sync::atomic::AtomicUsize::new(0));
            let cores = std::thread::available_parallelism().map_or(1, |c| c.get()).min(n);
            struct Life { alive: usize, energy: f32, minutes: f64, lost: [u64; 5] }
            let mut rows: Vec<Vec<Life>> = std::thread::scope(|s| {
                let all: Vec<_> = (0..cores).map(|_| s.spawn(|| {
                    let mut out = vec![];
                    loop {
                        let k = next.fetch_add(1, std::sync::atomic::Ordering::Relaxed);
                        if k >= n { return out }
                        let mut w = World::new((0, 0, 0), k as u64 + 1, r);
                        let mut seen = vec![0.0; r.species.len()]; // when each was last alive, in minutes
                        for tick in 0..(secs * TICKS as f64) as u64 {
                            if tick % (15 * TICKS) == 0 {
                                for c in &w.all { seen[c.sp as usize] = w.time() / 60.0 }
                            }
                            w.step(r);
                        }
                        out.push((0..r.species.len()).map(|i| {
                            let e: Vec<f32> = w.all.iter().filter(|c| c.sp as usize == i).map(|c| c.fuel.energy / r.energy.diets[i].store).collect();
                            Life { alive: e.len(), energy: e.iter().sum::<f32>() / e.len().max(1) as f32, minutes: seen[i], lost: w.lost_by[i] }
                        }).collect());
                    }
                })).collect();
                all.into_iter().flat_map(|h| h.join().unwrap()).collect()
            });
            rows.sort_by(|a: &Vec<Life>, b| a[0].lost.cmp(&b[0].lost)); // any fixed order
            println!("{n} worlds, {secs} s each. The last five columns are iron lost per world.");
            println!("{:18} {:>8} {:>8} {:>8} {:>7} {:>8} {:>7} {:>6} {:>6} {:>6} {:>6}", "species", "died out", "minute", "at limit", "average", "energy", "blows", "eaten", "traps", "hunger", "prey");
            for (i, sp) in r.species.iter().enumerate() {
                let of = |f: &dyn Fn(&Life) -> bool| rows.iter().map(|x| &x[i]).filter(|x| f(x)).count();
                let gone = of(&|x| x.alive == 0);
                let mean = |f: &dyn Fn(&Life) -> f64, k: usize| if k == 0 { "-".to_string() } else { format!("{:.0}", rows.iter().map(|x| f(&x[i])).sum::<f64>() / k as f64) };
                print!("{:18} {:8} {:>8} {:8} {:>7} {:>8}", sp.name, gone, mean(&|x| if x.alive == 0 { x.minutes } else { 0.0 }, gone), of(&|x| x.alive >= r.max_per),
                    mean(&|x| x.alive as f64, n), mean(&|x| 100.0 * x.energy as f64, n - gone));
                for c in 0..5 { print!(" {:>6}", mean(&|x| x.lost[c] as f64, n)) }
                println!();
            }
        }
        "bench" => {
            let s = &sim.rules.species[0];
            let mark = [Mark { slot: s.native_slot, at: s.native_at, pair: s.native_pair }];
            let ps: [(Genome, &[Mark]); 2] = [(s.base, &mark), (s.base, &[])];
            let (mut rng, n, t, mut x) = (Rng::new(1), 20_000_000, Instant::now(), 0);
            for _ in 0..n {
                x += offspring(&ps, 0.001, &mut rng).integrated();
            }
            println!("{:.1} million offspring a second on one core ({:.4} carry the pattern, 1/8 expected)", n as f64 / t.elapsed().as_secs_f64() / 1e6, x as f64 / n as f64);
        }
        _ => println!("astralgal run <seconds> <seed> | survey <worlds> <seconds> | evolve <species> <population> <generations> | read <strand> | bench"),
    }
}
