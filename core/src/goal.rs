//! Goals: tests that say when one is met, counted here and never by her model's word.

use crate::daughter::*;
use crate::things;
use crate::world::*;
use serde_json::{json, Value};
use std::collections::BTreeSet;

#[derive(Clone, Default)]
pub struct Test {
    v: Value,
    n: f64,
    count: f64,
    best: f64,
    seen: BTreeSet<u32>,
}
#[derive(Clone, Default)]
pub struct Goal {
    pub own: bool, // hers, not her companion's
    tests: Vec<Test>, // none if only her companion, or for her own goal she herself, can judge it
    parts: Vec<(String, Option<Test>, bool)>,
    limit: Option<f64>,
    age: f64,
    since: f64, // on this map's clock
    place: (u32, u8, u8, u8),
    needs: BTreeSet<String>, // names it helps to find, in small letters
    found: BTreeSet<String>,
    progress: u32,
}
const KINDS: [&str; 11] = ["has", "is", "at", "sees", "does", "has_gene", "followers", "energy", "placed", "read", "named"];
const DEEDS: [&str; 28] = ["take", "put", "look", "build", "name", "look for", "gather", "refine", "place", "break", "use", "move", "speed", "enter", "leave", "steer", "seek", "open", "eat", "say", "wait", "sense", "act", "command", "become", "write", "put on", "control"];

fn text<'a>(v: &'a Value, k: &str) -> Option<&'a str> { v[k].as_str().filter(|x| !x.is_empty()) }
fn same(a: &str, b: &str) -> bool { a.trim().eq_ignore_ascii_case(b.trim()) }
fn species(r: &Rules, n: &str) -> Option<usize> { r.species.iter().position(|s| same(&s.name, n)) }
fn thing(r: &Rules, n: &str) -> bool { r.kinds.base.iter().chain(&r.kinds.made).any(|k| same(&k.name, n)) }
fn item(r: &Rules, n: &str) -> bool { thing(r, n) || r.matter.all.iter().any(|m| same(&m.name, n)) }
fn zone(n: &str) -> Option<usize> { ZONES.iter().position(|z| same(z, n)) }

impl Test {
    fn read(r: &Rules, v: &Value) -> Result<Test, String> {
        let kind = text(v, "kind").ok_or(format!("every test needs a \"kind\": one of {}", KINDS.join(", ")))?;
        if !KINDS.contains(&kind) { return Err(format!("there is no test kind {kind}. The kinds are {}", KINDS.join(", "))) }
        let need = |k: &str| text(v, k).ok_or(format!("a \"{kind}\" test needs \"{k}\""));
        match kind {
            "has" | "is" | "placed" | "read" | "has_gene" => { need("what")?; }
            "energy" => { v["n"].as_f64().ok_or("an \"energy\" test needs a number \"n\"")?; }
            "does" => {
                let a = need("action")?;
                if !DEEDS.contains(&a) && a != "return" && !r.verbs.iter().any(|x| same(x, a)) && !r.kinds.base.iter().any(|b| same(&b.action.name, a)) && !["switch", "press", "fetch", "look up", "listen", "measure", "show"].contains(&a) { return Err(format!("there is no action called {a}. Use the name of a step, of a verb or of an action of a thing")) }
            }
            "sees" => if ["species", "item", "place", "creature"].iter().all(|k| v[*k].is_null()) { return Err("a \"sees\" test needs a \"species\", \"item\", \"creature\" or \"place\"".into()) },
            "at" => if ["zone", "world", "star", "body", "liminal", "place", "portal", "source"].iter().all(|k| v[*k].is_null()) { return Err("an \"at\" test needs a \"zone\", \"world\", \"star\", \"body\", \"liminal\", \"place\", \"portal\" or \"source\"".into()) },
            _ => {}
        }
        Ok(Test { v: v.clone(), n: v["n"].as_f64().unwrap_or(1.0).max(1.0), ..Default::default() })
    }
    fn kind(&self) -> &str { self.v["kind"].as_str().unwrap_or("") }
    fn met(&self) -> bool { self.count >= self.n }
    fn show(&self) -> Value {
        let mut v = self.v.clone();
        for k in ["count", "best", "met", "seen"] { v.as_object_mut().unwrap().remove(k); }
        v["n"] = json!(self.n);
        v["count"] = json!(self.count);
        v["best"] = json!(self.best);
        v["met"] = json!(self.met());
        if !self.seen.is_empty() { v["seen"] = json!(self.seen) }
        v
    }
    /// Why no one could ever meet it, by the rules or because the one it names is gone.
    fn never(&self, w: &World, r: &Rules, here: bool) -> Option<(&'static str, String)> {
        let v = &self.v;
        let rule = |t: String| Some(("rule", t));
        if let Some(n) = text(v, "species") { if species(r, n).is_none() { return rule(format!("there is no species called {n}")) } }
        for k in ["item", "source"] { if let Some(n) = text(v, k) { if !item(r, n) { return rule(format!("there is no thing or material called {n}")) } } }
        if let Some(n) = text(v, "zone") { if zone(n).is_none() && !same(n, "Liminal") { return rule(format!("there is no zone called {n}")) } }
        if let Some(n) = text(v, "liminal") { if !r.liminal.iter().any(|l| same(&l.name, n)) { return rule(format!("there is no Liminal space called {n}")) } }
        if v["star"].as_u64().is_some_and(|s| s >= r.stars as u64) { return rule(format!("a world has only stars 0 to {}", r.stars - 1)) }
        if v["body"].as_u64().is_some_and(|s| s >= r.bodies as u64) { return rule(format!("a star has only bodies 0 to {}", r.bodies - 1)) }
        let what = text(v, "what").unwrap_or("");
        match self.kind() {
            "is" if !same(what, "herself") && species(r, what).is_none() => return rule(format!("there is no species called {what}")),
            "has" if !item(r, what) && !w.her.bag.iter().any(|t| same(t.title(&r.kinds), what)) => return rule(format!("there is no thing or material called {what}. If she is to make it herself, she has to make it first and give it that name")),
            "placed" if r.matter.find(&v["what"]).is_none() => return rule(format!("there is no material called {what}")),
            "has_gene" if !same(what, "Astral Spirit Mother") && !w.her.every_gene.iter().any(|g| same(g, what)) => return rule(format!("there is no gene called {what}")),
            "read" if !what.is_empty() && !same(what, "any") && !w.her.every_book.iter().any(|b| same(b, what)) => return rule(format!("there is no book called {what}")),
            "energy" => {
                let most = if same(text(v, "who").unwrap_or(""), "herself") { r.energy.her.store } else { r.energy.diets.iter().map(|d| d.store).fold(r.energy.her.store, f32::max) };
                if self.n > most as f64 { return rule(format!("no one can hold more than {most:.0} energy")) }
            }
            _ => {}
        }
        if let (Some(id), true) = (v["creature"].as_u64(), here) {
            if w.at(id as u32).map_or(true, |i| w.all[i].iron == 0) { return Some(("gone", format!("creature {id} is no longer alive"))) }
        }
        None
    }
    fn at(&self, w: &World, r: &Rules, after: bool) -> bool {
        let (v, h) = (&self.v, &w.her);
        let num = |k: &str, is: u64| v[k].is_null() || v[k].as_u64() == Some(is);
        if !num("world", w.number as u64) || !num("star", w.star as u64) || !num("body", w.body as u64) { return false }
        let lim = if let Realm::Liminal(k) = h.realm { Some(&r.liminal[k as usize].name) } else { None };
        if !v["body"].is_null() && lim.is_some() { return false }
        if let Some(n) = text(v, "liminal") { if !lim.is_some_and(|l| same(l, n)) { return false } }
        if let Some(n) = text(v, "zone") {
            let z = h.at().map(|a| w.zone(a) as usize);
            if if same(n, "Liminal") { lim.is_none() } else { z.is_none() || z != zone(n) } { return false }
        }
        if v["portal"] == true && !portals(w, r).iter().any(|p| p.2 <= 2.0) { return false }
        if let Some(n) = text(v, "place") {
            let here = |x: &crate::matter::Name| match x.what.as_str() {
                "spot" => h.realm == Realm::Map && x.place[..3] == [w.number as i64, w.star as i64, w.body as i64] && line([0, 1, 2].map(|k| x.place[3 + k] as f32 + 0.5), h.p) <= 2.0,
                "portal" => x.place[..3] == [w.number as i64, w.star as i64, w.body as i64] && portals(w, r).iter().any(|p| w.portals[p.0].zone as i64 == x.place[3] && p.2 <= 2.0),
                "Liminal space" => matches!(h.realm, Realm::Liminal(k) if x.place == [w.number as i64, w.star as i64, k as i64]),
                "body" => lim.is_none() && x.place == [w.number as i64, w.star as i64, w.body as i64],
                "star" => x.place == [w.number as i64, w.star as i64],
                _ => x.place == [w.number as i64],
            };
            if !h.names.iter().any(|x| same(&x.name, n) && here(x)) { return false }
        }
        // Looking for a source reads the whole map, so it is done only when a step has ended.
        if text(v, "source").is_some() {
            if !after { return self.met() }
            let Ok(s) = crate::origin::nearest(w, r, &v["source"]) else { return false };
            let p = [0, 1, 2].map(|k| s["p"][k].as_f64().unwrap_or(-99.0) as f32);
            if !h.at().is_some_and(|a| dist(a, At { space: s["space"] == true, p }) <= 2.0) { return false }
        }
        true
    }
    fn count(&mut self, w: &World, r: &Rules, since: f64, heard: &[u32], after: bool) {
        let (h, v) = (&w.her, &self.v);
        let what = text(v, "what").unwrap_or("");
        let yes = |b: bool| if b { self.n } else { 0.0 };
        self.count = match self.kind() {
            "has" => match r.matter.find(&v["what"]) { Some(m) => crate::matter::has(w, m) as f64, None => h.bag.iter().filter(|t| same(t.title(&r.kinds), what)).count() as f64 },
            "is" => yes(match h.body.and_then(|b| w.at(b)) { Some(i) => same(&r.species[w.all[i].sp as usize].name, what), None => same(what, "herself") }),
            "at" => yes(self.at(w, r, after)),
            "sees" => {
                let (sp, thing, id) = (text(v, "species").and_then(|n| species(r, n)), text(v, "item").map(String::from), v["creature"].as_u64());
                let place = text(v, "place").map(|_| self.at(w, r, after));
                if sp.is_some() || id.is_some() {
                    let new = h.known.iter().filter(|(k, x)| x.1 >= since && id.map_or(true, |id| id == **k as u64) && w.at(**k).is_some_and(|i| sp.map_or(true, |s| w.all[i].sp as usize == s))).map(|x| *x.0);
                    self.seen.extend(new);
                }
                if let Some(n) = thing { self.seen.extend(w.things.iter().filter(|x| heard.contains(&x.0.id) && same(x.0.title(&r.kinds), &n)).map(|x| x.0.id)) }
                if place == Some(true) { self.n } else { self.count.max(self.seen.len() as f64) }
            }
            "has_gene" => yes(same(what, "Astral Spirit Mother") && h.mother.is_some() || h.genes.iter().any(|g| same(g, what))),
            "followers" => {
                let sp = text(v, "species").and_then(|n| species(r, n));
                crate::genes::followers(w).filter(|c| sp.map_or(true, |s| c.sp as usize == s)).count() as f64
            }
            "energy" => match h.body.and_then(|b| w.at(b)) { Some(i) if !same(text(v, "who").unwrap_or(""), "herself") => w.all[i].fuel.energy, _ => h.fuel.energy }.floor() as f64,
            // Finished since the goal was set, or before it.
            "read" => h.shelf.values().filter(|b| b.done && (what.is_empty() || same(what, "any") || same(&b.name, what))).count() as f64,
            "placed" => r.matter.find(&v["what"]).map_or(0.0, |m| w.blocks.values().filter(|b| b.m == m).count() as f64),
            "named" => h.names.iter().filter(|x| x.by == "Daughter" && text(v, "what").map_or(true, |k| same(k, &x.what)) && text(v, "name").map_or(true, |k| same(k, &x.name))).count() as f64,
            _ => self.count,
        };
    }
    /// Whether a step that has just succeeded is the one it counts.
    fn did(&mut self, deed: &Value, result: &Value) {
        if self.kind() != "does" { return }
        let v = &self.v;
        let any = |ks: &[&str], n: &str| ks.iter().any(|k| deed[*k].as_str().is_some_and(|x| same(x, n)));
        let ok = any(&["do", "verb", "action", "command"], text(v, "action").unwrap_or(""))
            && text(v, "species").map_or(true, |n| any(&["species", "creature_is"], n))
            && text(v, "item").map_or(true, |n| any(&["item", "material", "thing_is"], n) || result["data"]["name"].as_str().is_some_and(|x| same(x, n)))
            && text(v, "zone").map_or(true, |n| any(&["zone"], n));
        // A command succeeds when a creature says yes.
        let heeded = deed["do"] != "command" || result["data"].to_string().contains("\"yes");
        if ok && heeded { self.count += 1.0 }
    }
}

/// What a step is about, in names, taken before it starts: the thing may be used up by it.
pub fn deed(w: &World, r: &Rules, s: &Value) -> Value {
    let mut d = s.clone();
    if !d.is_object() { return Value::Null }
    d["do"] = json!(match s["do"].as_str().unwrap_or("") { "collect" | "grind" => "gather", "look_for" => "look for", "put_on" => "put on", x => x });
    if let Some(i) = ["on", "from", "to", "id"].iter().find_map(|k| s[*k].as_u64()).and_then(|id| w.at(id as u32)) { d["creature_is"] = json!(r.species[w.all[i].sp as usize].name) }
    if let Some(id) = s["item"].as_u64() {
        if let Some(t) = w.her.bag.iter().chain(w.things.iter().map(|x| &x.0)).find(|t| t.id as u64 == id) { d["thing_is"] = json!(t.title(&r.kinds)) }
    }
    if d["zone"].is_null() { d["zone"] = w.her.at().map_or(json!("Liminal"), |a| json!(ZONES[w.zone(a) as usize])) }
    d
}
/// Steps that her own goals may not take without asking her companion.
pub fn asks(w: &World, r: &Rules, s: &Value) -> Result<(), String> {
    if !w.her.goal.as_ref().is_some_and(|g| g.own) { return Ok(()) }
    let ask = |what: &str| Err(format!("this is a goal of her own, and {what} is something she asks her companion about first"));
    match s["do"].as_str().unwrap_or("") {
        "name" if ["world", "star"].iter().any(|k| s["what"].as_str().is_some_and(|x| same(x, k))) => ask("giving a world or a star its first name"),
        "open" => match w.her.realm {
            Realm::Liminal(l) => {
                let door = r.liminal[l as usize].doors.iter().min_by(|a, b| apart(&w.her.v, &a.address).total_cmp(&apart(&w.her.v, &b.address)));
                if matches!(door, Some(d) if matches!(d.to, Beyond::World(_)) && apart(&w.her.v, &d.address) <= r.door.2) { ask("going to another world") } else { Ok(()) }
            }
            _ => Ok(()),
        },
        "use" | "travel" if !s["world"].is_null() => ask("going to another world"),
        "use" if crate::things::makes_a_world(w, r, s) => ask("making a new world"),
        "build" if s["parts"].as_array().is_some_and(|l| l.iter().any(|v| w.her.bag.iter().any(|x| x.kind(&r.kinds).is_some_and(|k| !k.lasts) && (Some(x.id as u64) == v.as_u64() || v.as_str().is_some_and(|n| same(n, x.title(&r.kinds))))))) => ask("using up a legendary thing"),
        _ => Ok(()),
    }
}

/// Names that bring her closer: what the tests name, and all that goes into it.
fn needed(r: &Rules, tests: &[&Test]) -> BTreeSet<String> {
    let mut out = BTreeSet::new();
    let mut open: Vec<String> = tests.iter().flat_map(|t| ["what", "item", "species", "source"].iter().filter_map(|k| text(&t.v, k)).map(|x| x.to_lowercase()).collect::<Vec<_>>()).collect();
    while let Some(n) = open.pop() {
        if !out.insert(n.clone()) { continue }
        if let Some(k) = r.kinds.made.iter().find(|k| same(&k.name, &n)) { open.extend(k.parts.iter().map(|&f| r.kinds.base[f as usize].name.to_lowercase()).chain(k.made_of.iter().map(|n| n.to_lowercase()))) }
        if let Some(m) = r.matter.all.iter().find(|m| same(&m.name, &n)) { open.extend(m.needs.iter().map(|x| r.matter.all[x.0 as usize].name.to_lowercase())) }
    }
    out
}

pub fn set(w: &mut World, r: &Rules, q: &Value) -> Result<Value, String> {
    let list = |v: &Value| v.as_array().cloned().unwrap_or_default();
    let tests = list(&q["tests"]).iter().take(8).map(|v| Test::read(r, v)).collect::<Result<Vec<_>, _>>()?;
    let parts = list(&q["parts"]).iter().take(8).map(|v| Ok((text(v, "what").unwrap_or("a part").chars().take(120).collect(), if v["test"].is_object() { Some(Test::read(r, &v["test"])?) } else { None }, false))).collect::<Result<Vec<_>, String>>()?;
    let mut g = Goal { own: q["own"] == true, limit: q["time_limit"].as_f64().filter(|x| *x > 0.0), since: w.time(), place: w.at_place(), tests, parts, ..Default::default() };
    // After a pause or another visit the counts go on where they were.
    let was = &q["was"];
    if was.is_object() {
        g.age = was["age"].as_f64().unwrap_or(0.0);
        g.progress = was["progress"].as_u64().unwrap_or(0) as u32;
        g.found = list(&was["found"]).iter().filter_map(|x| x.as_str().map(String::from)).collect();
        let back = |t: &mut Test, v: &Value| {
            t.count = v["count"].as_f64().unwrap_or(0.0);
            t.best = v["best"].as_f64().unwrap_or(0.0);
            t.seen = list(&v["seen"]).iter().filter_map(|x| x.as_u64().map(|x| x as u32)).collect();
        };
        for (t, v) in g.tests.iter_mut().zip(list(&was["tests"])) { back(t, &v) }
        for (p, v) in g.parts.iter_mut().zip(list(&was["parts"])) { p.2 = v["met"] == true; if let Some(t) = &mut p.1 { back(t, &v["test"]) } }
    }
    let fresh = !was.is_object();
    g.needs = needed(r, &g.tests.iter().chain(g.parts.iter().filter_map(|p| p.1.as_ref())).collect::<Vec<_>>());
    w.her.goal = Some(g);
    check(w, r, true);
    if fresh { w.her.goal.as_mut().unwrap().progress = 0 }
    Ok(show(w, r))
}
fn met(g: &Goal) -> bool { !g.tests.is_empty() && g.tests.iter().all(Test::met) }
pub fn show(w: &World, r: &Rules) -> Value {
    let Some(g) = &w.her.goal else { return Value::Null };
    let here = g.place == w.at_place();
    let never: Vec<Value> = g.tests.iter().enumerate().filter_map(|(i, t)| t.never(w, r, here).filter(|x| x.0 == "rule").map(|x| json!({"test": i, "why": x.1}))).collect();
    json!({"tests": g.tests.iter().map(Test::show).collect::<Vec<_>>(), "parts": g.parts.iter().map(|p| json!({"what": p.0, "test": p.1.as_ref().map(Test::show), "met": p.2})).collect::<Vec<_>>(),
        "met": met(g), "judged": g.tests.is_empty(), "age": g.age, "time_limit": g.limit, "progress": g.progress, "found": g.found, "against_the_rules": never})
}
/// Count everything again. Returns true the moment every test is met.
fn check(w: &mut World, r: &Rules, after: bool) -> bool {
    let Some(mut g) = w.her.goal.take() else { return false };
    let place = w.at_place();
    if place != g.place { (g.place, g.since) = (place, -1e18) } // another map has another clock, and she knew nothing here
    let heard = w.her.at().map(|a| things::heard(w, r, a, |_| true)).unwrap_or_default();
    let was = met(&g);
    let mut up = false;
    for t in g.tests.iter_mut().chain(g.parts.iter_mut().filter_map(|p| p.1.as_mut())) {
        t.count(w, r, g.since, &heard, after);
        if t.count.min(t.n) > t.best { t.best = t.count.min(t.n); up = true }
    }
    for p in &mut g.parts { if !p.2 && p.1.as_ref().is_some_and(Test::met) { p.2 = true; up = true } }
    // The first time she senses something it needs.
    let kinds = w.her.known.iter().filter(|x| x.1.1 >= g.since).filter_map(|x| w.at(*x.0)).map(|i| r.species[w.all[i].sp as usize].name.to_lowercase());
    let lying = w.things.iter().filter(|x| heard.contains(&x.0.id)).map(|x| x.0.title(&r.kinds).to_lowercase());
    let near = if after { crate::origin::show(w, r).as_array().into_iter().flatten().filter_map(|x| x["item"].as_str().map(str::to_lowercase)).collect() } else { vec![] };
    for n in kinds.chain(lying).chain(near) { if g.needs.contains(&n) && g.found.insert(n) { up = true } }
    g.progress += up as u32;
    let now = met(&g);
    w.her.goal = Some(g);
    now && !was
}
/// After a tick: `n` is how many results there were before it.
pub fn tick(w: &mut World, r: &Rules, n: usize) {
    let Some(g) = &mut w.her.goal else { return };
    g.age += 1.0 / TICKS as f64;
    let after = w.her.results.len() > n;
    if after {
        let (deed, x) = (&w.her.deed, w.her.results.last().unwrap());
        if x["ok"] == true { for t in g.tests.iter_mut().chain(g.parts.iter_mut().filter_map(|p| p.1.as_mut())) { t.did(deed, x) } }
    }
    if !after && w.ticks % (TICKS as u64 / 4) != 0 { return }
    if check(w, r, after) && w.her.busy() {
        // She stops there: the rest of the plan has no use now.
        w.her.now = None;
        w.her.plan.clear();
        w.her.results.push(json!({"ok": true, "text": "Every test of the goal is met.", "goal": true}));
    }
}
/// Her model says a goal cannot be met. The rules decide if that is so.
pub fn impossible(w: &World, r: &Rules, q: &Value) -> Value {
    let Some(g) = &w.her.goal else { return json!({"agreed": false}) };
    let here = g.place == w.at_place();
    if let Some(l) = g.limit.filter(|l| g.age >= *l) { return json!({"agreed": true, "why": format!("the time limit of {l:.0} seconds has passed")}) }
    if q["proof"] != "time" {
        for t in g.tests.iter().filter(|t| !t.met()) { if let Some((_, why)) = t.never(w, r, here) { return json!({"agreed": true, "why": why}) } }
        let places: f64 = g.tests.iter().filter(|t| t.kind() == "has").map(|t| if r.matter.find(&t.v["what"]).is_some() { (t.n / r.matter.stack as f64).ceil() } else { t.n }).sum();
        if places > w.her.places() as f64 { return json!({"agreed": true, "why": format!("it needs {places:.0} places and she has only {}", w.her.places())}) }
    }
    json!({"agreed": false})
}
