//! Ships and gear: made like an instrument, of materials and of things she carries, and never worn out.
use crate::custom::Custom;
use crate::daughter::*;
use crate::things::Thing;
use crate::world::*;
use serde_json::{json, Value};

enum Need { Stuff(u8), Thing(String) }
struct Craft { name: String, needs: Vec<(Need, u32)>, energy: f32, seconds: f64, ship: f32, suit: bool, scuba: bool, made: Thing }
#[derive(Default)]
pub struct Crafts(Vec<Craft>);

fn has(w: &World, r: &Rules, n: &Need) -> u32 {
    match n { Need::Stuff(m) => crate::matter::has(w, *m), Need::Thing(n) => w.her.bag.iter().filter(|x| x.title(&r.kinds).eq_ignore_ascii_case(n)).count() as u32 }
}
fn name<'a>(r: &'a Rules, n: &'a Need) -> &'a str { match n { Need::Stuff(m) => &r.matter.all[*m as usize].name, Need::Thing(n) => n } }

impl Crafts {
    pub fn load(v: &Value, kinds: &crate::things::Kinds, matter: &crate::matter::Matter) -> Result<Crafts, String> {
        let text = |x: &Value| x.as_str().unwrap_or("").to_string();
        ["ships", "gear"].iter().flat_map(|k| v[*k].as_array().into_iter().flatten()).map(|e| {
            let (n, a) = (text(&e["name"]), &e["actions"][0]);
            let needs = e["needs"].as_object().ok_or(format!("{n}: it is made of nothing"))?.iter().map(|(k, c)| (matter.find(&json!(k)).map_or(Need::Thing(k.clone()), Need::Stuff), c.as_u64().unwrap_or(1) as u32)).collect();
            let c = Custom {
                code: text(&e["code"]), level: 2, image: text(&e["image"]), made_of: e["blueprint"].as_array().into_iter().flatten().map(text).collect(), act: text(&a["name"]), does: text(&a["does"]), effects: a["effects"].as_array().cloned().unwrap_or_default(),
                hand: crate::high::held(e)?.into_iter().next().unwrap_or(crate::high::Held { stat: 0, factor: 1.0, add: 0.0, does: String::new() }),
            };
            Ok(Craft { needs, energy: e["energy"].as_f64().unwrap_or(10.0) as f32, seconds: e["seconds"].as_f64().unwrap_or(10.0), ship: e["ship"]["speed"].as_f64().unwrap_or(0.0) as f32, suit: e["suit"] == true, scuba: e["scuba"] == true,
                made: Thing { parts: vec![], name: n.clone(), what: text(&e["what"]), attributes: e["attributes"].clone(), left: 1, custom: Some(Box::new(c)), ..kinds.fresh(0) }, name: n })
        }).collect::<Result<_, String>>().map(Crafts)
    }
    fn of(&self, x: &Thing) -> Option<&Craft> { let c = x.custom.as_ref()?; self.0.iter().find(|k| k.made.custom.as_ref().is_some_and(|m| m.code == c.code)) }
    pub fn speed(&self, x: &Thing) -> f32 { self.of(x).map_or(0.0, |c| c.ship) }
    pub fn suit(&self, x: &Thing) -> bool { self.of(x).is_some_and(|c| c.suit) }
    pub fn scuba(&self, x: &Thing) -> bool { self.of(x).is_some_and(|c| c.scuba) }
    /// What goes into it, in words.
    pub fn recipe(&self, r: &Rules, n: &str) -> String {
        self.0.iter().find(|c| c.name == n).map_or(String::new(), |c| c.needs.iter().map(|x| format!("{} {}", x.1, name(r, &x.0))).collect::<Vec<_>>().join(", "))
    }
    /// Which one a "build" asks for, by its name or by all that goes into it.
    pub fn plan(&self, w: &World, r: &Rules, s: &Value) -> Option<usize> {
        let mut list: Vec<String> = s["parts"].as_array().into_iter().flatten().filter_map(|x| x.as_str().map(str::to_lowercase).or_else(|| w.her.bag.iter().find(|b| Some(b.id as u64) == x.as_u64()).map(|b| b.title(&r.kinds).to_lowercase()))).collect();
        list.sort();
        self.0.iter().position(|c| {
            if s["name"].as_str().is_some_and(|n| n.eq_ignore_ascii_case(&c.name)) { return true }
            let mut want: Vec<String> = c.needs.iter().flat_map(|(n, k)| vec![name(r, n).to_lowercase(); *k as usize]).collect();
            want.sort();
            !list.is_empty() && want == list
        })
    }
}
fn short(w: &mut World, r: &Rules, k: usize) -> Result<(), String> {
    let c = &r.crafts.0[k];
    let no: Vec<String> = c.needs.iter().filter(|x| has(w, r, &x.0) < x.1).map(|x| format!("{} {}", x.1 - has(w, r, &x.0), name(r, &x.0))).collect();
    if !no.is_empty() { return Err(format!("for the {} she still needs {}", c.name, no.join(" and "))) }
    let e = fuel(w, r).0.energy;
    if e <= c.energy { return Err(format!("it costs {:.0} energy, and she has {e:.0}", c.energy)) }
    Ok(())
}
pub fn make(w: &mut World, r: &Rules, k: usize, t: f64) -> Result<Doing, String> {
    short(w, r, k)?;
    Ok(Doing::Craft { k, at: t + r.crafts.0[k].seconds })
}
pub fn made(w: &mut World, r: &Rules, k: usize) -> Result<(String, Value), String> {
    short(w, r, k)?;
    let c = &r.crafts.0[k];
    for (n, many) in &c.needs {
        if let Need::Stuff(m) = n { crate::matter::add(w, *m, -(*many as i32)); continue }
        for _ in 0..*many { if let Some(i) = w.her.bag.iter().position(|x| x.title(&r.kinds).eq_ignore_ascii_case(name(r, n))) { w.her.bag.remove(i); } }
    }
    fuel(w, r).0.energy -= c.energy;
    let b = Thing { id: r.kinds.fresh(0).id, ..c.made.clone() };
    let said = format!("She made a {}. {}", b.name, b.what);
    let card = b.card(r);
    w.her.bag.push(b);
    w.say("daughter", said.clone(), 0);
    Ok((said, card))
}
