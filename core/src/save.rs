//! What is kept between visits: Daughter herself, and the blocks of each map. Creatures begin again.

use crate::things::{Part, Thing};
use crate::world::*;
use crate::{daughter::*, Sim};
use serde_json::{json, Value};

fn thing(t: &Thing) -> Value {
    json!({"parts": t.parts.iter().map(|p| json!([p.f, p.left, p.copy])).collect::<Vec<_>>(), "made": t.made, "name": t.name, "what": t.what, "attributes": t.attributes, "inner": t.inner.iter().map(thing).collect::<Vec<_>>(), "left": t.left, "copy": t.copy, "book": t.book, "custom": t.custom})
}
fn read(r: &Rules, v: &Value) -> Option<Thing> {
    let parts: Vec<Part> = v["parts"].as_array()?.iter().map(|p| Some(Part { f: p[0].as_u64().filter(|f| (*f as usize) < r.kinds.base.len())? as u8, left: p[1].as_u64()? as u16, copy: p[2] == true })).collect::<Option<_>>()?;
    let text = |k: &str| v[k].as_str().unwrap_or("").to_string();
    let t = Thing { parts, made: v["made"].as_u64().filter(|m| (*m as usize) < r.kinds.made.len()).map(|m| m as u8), name: text("name"), what: text("what"), attributes: v["attributes"].clone(), left: v["left"].as_u64().unwrap_or(0) as u16, copy: v["copy"] == true, book: v["book"].as_u64().filter(|b| *b <= 100).unwrap_or(0) as u8,
        custom: serde_json::from_value(v["custom"].clone()).ok().flatten(), inner: v["inner"].as_array().into_iter().flatten().map(|x| read(r, x)).collect::<Option<_>>()?, ..r.kinds.fresh(0) };
    // A great object holds things and has no fundamentals of its own; anything else has some.
    if t.book > 0 || t.custom.is_some() { return (t.parts.is_empty() && t.inner.is_empty() && t.made.is_none()).then_some(t) }
    (t.kind(&r.kinds).is_some_and(|k| k.level > 2) != t.inner.is_empty() && t.parts.is_empty() != t.inner.is_empty()).then_some(t)
}
pub fn save(w: &World) -> Value {
    let h = &w.her;
    // From a Liminal space she comes back to where she went in.
    let (space, p, orbit) = match (h.realm, h.back) { (Realm::Liminal(_), Some((realm, p, o))) => (realm == Realm::Space, p, o), (realm, _) => (realm == Realm::Space, h.worn.as_ref().map_or(h.p, |x| x.own), h.orbit) };
    json!({"version": 1, "place": [w.number, w.star, w.body], "time": w.time(), "space": space, "p": p, "orbit": orbit, "came": w.came, "first": w.first, "energy": h.fuel.energy,
        "bag": h.bag.iter().map(thing).collect::<Vec<_>>(), "legends": h.legends, "hand": match h.hand { Some(crate::high::Hand::Thing(id)) => json!({"thing": h.bag.iter().position(|x| x.id == id)}), Some(crate::high::Hand::Stuff(m)) => json!({"stuff": m}), None => Value::Null }, "stuff": h.stuff, "learned": h.learned, "log": crate::log::show(&h.log), "task": h.task,
        "ready": w.ready.iter().collect::<Vec<_>>(), "blocks": w.blocks.iter().map(|(c, b)| json!([c, b.m, b.blows])).collect::<Vec<_>>()})
}
/// Put back the blocks of a map that has just been opened.
pub fn rebuild(w: &mut World, r: &Rules, v: &Value) {
    for b in v.as_array().into_iter().flatten() {
        let (Some(c), Some(m), Some(blows)) = (b[0].as_u64().map(|c| c as usize), b[1].as_u64(), b[2].as_u64()) else { continue };
        if c < w.grid.len() && w.grid[c] < ROCK && (m as usize) < r.matter.all.len() {
            w.blocks.insert(c, Block { m: m as u8, blows: blows as u16, was: w.grid[c] });
            w.grid[c] = BUILT;
        }
    }
}
impl Sim {
    /// Daughter as she was left: where, with what, and at what time.
    pub fn load(&mut self, v: &Value) -> Result<Value, String> {
        if v["version"] != 1 { return Err("this was saved by another version".into()) }
        let n = |v: &Value| v.as_f64().map(|x| x as f32);
        let p: P = [n(&v["p"][0]).ok_or("no place")?, n(&v["p"][1]).ok_or("no place")?, n(&v["p"][2]).ok_or("no place")?];
        let at = |k: usize, most: u8| v["place"][k].as_u64().unwrap_or(0).min(most as u64 - 1) as u8;
        let to = (v["place"][0].as_u64().unwrap_or(0) as u32, at(1, self.rules.stars), at(2, self.rules.bodies));
        let was = self.worlds.iter().position(|w| w.her.here).ok_or("she is nowhere")?;
        let i = self.open(to);
        if i != was { self.travel(was, Travel { to, section: None, p: None }) }
        let (r, w) = (&self.rules, &mut self.worlds[i]);
        let d = (v["time"].as_f64().unwrap_or(0.0) - w.time()).max(0.0);
        w.ticks += (d * TICKS as f64) as u64;
        for c in &mut w.all {
            c.born += d;
            c.ready += d;
        }
        rebuild(w, r, &v["blocks"]);
        for x in v["ready"].as_array().into_iter().flatten() { if let (Some(f), Some(t)) = (x[0].as_u64(), x[1].as_f64()) { w.ready.insert(f as u8, t); } }
        w.came = v["came"].as_array().map(|c| [0, 1, 2].map(|k| c.get(k).and_then(n).unwrap_or(0.0)));
        w.first = v["first"] == true;
        let h = &mut w.her;
        h.began = true;
        h.bag = v["bag"].as_array().into_iter().flatten().filter_map(|t| read(r, t)).collect();
        h.stuff = v["stuff"].as_array().into_iter().flatten().filter_map(|x| Some((x[0].as_u64().filter(|m| (*m as usize) < r.matter.all.len())? as u8, x[1].as_u64()? as u32))).collect();
        h.log = crate::log::read(&v["log"]);
        h.legends = v["legends"].as_array().into_iter().flatten().filter_map(|x| Some((x[0].as_u64()? as u32, x[1].as_u64()? as u8))).collect();
        h.hand = v["hand"]["thing"].as_u64().and_then(|k| h.bag.get(k as usize)).map(|x| crate::high::Hand::Thing(x.id)).or(v["hand"]["stuff"].as_u64().map(|m| crate::high::Hand::Stuff(m as u8)));
        h.learned = v["learned"].as_u64().unwrap_or(0) as u16;
        h.task = v["task"].as_u64().map(|f| f as u8);
        h.fuel.energy = n(&v["energy"]).unwrap_or(75.0).clamp(1.0, r.energy.her.store);
        if v["space"] == true {
            (h.realm, h.p, h.orbit) = (Realm::Space, [w.star as f32, w.body as f32, p[2].clamp(1.0, 64.0)], n(&v["orbit"]).unwrap_or(steady(p[2])));
        } else if inside(p) && w.grid[cell(p)] < ROCK {
            (h.realm, h.p) = (Realm::Map, p);
        } else {
            (h.realm, h.p) = (Realm::Map, w.shore);
        }
        h.fuel.last = h.p;
        crate::system::settle(w, r);
        Ok(json!(i))
    }
}
