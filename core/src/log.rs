//! What she has met so far, for the catalog: the world time when she first saw a kind of thing, first had it, and first built it.

use crate::daughter::Realm;
use crate::world::*;
use serde_json::{json, Value};
use std::collections::BTreeMap;

/// Seen, had (or been, eaten, visited, learned) and built.
pub type Log = BTreeMap<String, [Option<f64>; 3]>;
pub const SEEN: usize = 0;
pub const HAD: usize = 1;
pub const BUILT_IT: usize = 2;

/// `kind` is species, item, own (a join on no list), book, material, food, liminal or pattern. Having something means she has seen it too.
pub fn mark(log: &mut Log, kind: &str, name: &str, how: usize, t: f64) {
    let e = log.entry(format!("{kind}:{name}")).or_default();
    for k in [SEEN, how] { e[k].get_or_insert(t); }
}
fn sort(x: &crate::things::Thing) -> &'static str { if x.book > 0 { "book" } else if x.listed() || crate::jam::is(x) { "item" } else { "own" } }
/// Called a few times a second, so that nothing which gives her a thing has to remember to write it down.
pub fn notice(w: &mut World, r: &Rules) {
    let t = w.time();
    let mut new: Vec<(&str, String, usize)> = vec![];
    let h = &w.her;
    for i in h.known.keys().filter_map(|id| w.at(*id)) { new.push(("species", r.species[w.all[i].sp as usize].name.clone(), SEEN)) }
    if let Some(i) = h.body.and_then(|b| w.at(b)) { new.push(("species", r.species[w.all[i].sp as usize].name.clone(), HAD)) }
    for x in w.things.iter().filter(|x| h.found.contains(&x.0.id)) { new.push((sort(&x.0), x.0.title(&r.kinds).to_string(), SEEN)) }
    for x in &h.bag {
        let kind = sort(x);
        new.push((kind, x.title(&r.kinds).to_string(), HAD));
        // Nothing made lies about by itself, so whatever is joined was joined by her.
        if x.level(&r.kinds) > 1 { new.push((kind, x.title(&r.kinds).to_string(), BUILT_IT)) }
    }
    for (m, n) in &h.stuff { if *n > 0 { let k = &r.matter.all[*m as usize]; new.push(("material", k.name.clone(), if k.needs.is_empty() { HAD } else { BUILT_IT })) } }
    if h.realm == Realm::Map {
        // A patch she stands near enough to see in full detail, on her own level or the next.
        for p in &w.patches {
            let c = [(p.cell % N) as f32 + 0.5, (p.cell / N % N) as f32 + 0.5, (p.cell / N / N) as f32 + 0.5];
            if (c[2] - h.p[2]).abs() <= 1.5 && (c[0] - h.p[0]).hypot(c[1] - h.p[1]) <= h.vision.min(8.0) { new.push(("material", r.matter.all[p.m as usize].name.clone(), SEEN)) }
        }
    }
    if let Realm::Liminal(k) = h.realm { new.push(("liminal", r.liminal[k as usize].name.clone(), HAD)) }
    for p in (0..16u8).filter(|p| h.learned & (1 << p) != 0) { new.push(("pattern", r.pattern_name(p).to_string(), HAD)) }
    for (kind, name, how) in new { mark(&mut w.her.log, kind, &name, how, t) }
}
pub fn show(log: &Log) -> Value { json!(log.iter().map(|(k, v)| (k.clone(), json!(v.map(|t| t.map(|t| t.floor()))))).collect::<serde_json::Map<_, _>>()) }
pub fn read(v: &Value) -> Log {
    v.as_object().into_iter().flatten().map(|(k, v)| (k.clone(), [0, 1, 2].map(|i| v[i].as_f64()))).collect()
}
