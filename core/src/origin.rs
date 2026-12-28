//! Where level 1 things and ground materials come from. Some are collected at
//! a source, and some turn up at random in certain places.
use crate::daughter::*;
use crate::genetics::Rng;
use crate::matter::place_key;
use crate::things::{Thing, REACH};
use crate::world::*;
use serde_json::{json, Value};

/// One entry's "test" in the data, plus whether it is collected.
#[derive(Default)]
pub struct Origin {
    pub collected: bool,
    pub text: String, // the source, or where it turns up
    pub cells: Vec<u8>,
    pub beside: Option<u8>,
    pub levels: Option<[usize; 2]>,
    pub heights: Option<[f32; 2]>,
    pub species: Option<u8>,
    pub food: Option<u8>,
    pub patch: Option<u8>, // of this material
    pub style: Option<String>, // only in this landscape
    pub airless: bool, // also on the surface of any moon
    pub liminal: Option<(usize, [i32; 2])>, // numbers changed at most, and by how much
}
#[derive(Default)]
pub struct Origins {
    pub base: Vec<Origin>, // for each fundamental
    pub gives: Vec<Vec<(Gift, String)>>, // for each species: what can be gathered from it
    pub stuff: Vec<Origin>, // for each material; the refined ones have none
    pub seconds: f64,
    pub energy: f32,
    pub again: f64,
    pub patches: usize,
    pub portions: u8,
    pub patch_again: f64,
}
/// What a creature can give: a fundamental, or a portion of a material.
#[derive(Clone, Copy, PartialEq)]
pub enum Gift {
    Base(u8),
    Stuff(u8),
}
/// A place in the rock or leaves with some portions of a material.
#[derive(Clone)]
#[derive(serde::Serialize, serde::Deserialize)]
pub struct Patch {
    pub m: u8,
    pub cell: usize,
    pub left: u8,
}

impl Origins {
    pub fn load(v: &Value, species: impl Fn(&str) -> Option<u8>, food: impl Fn(&str) -> Option<u8>) -> Result<Origins, String> {
        let o = &v["origins"];
        let materials = v["materials"].as_array().ok_or("no materials")?;
        let read = |e: &Value| -> Result<Origin, String> {
            let (g, t) = (&e["origin"], &e["origin"]["test"]);
            if g.is_null() { return Ok(Origin::default()) }
            let bad = |what: &Value| format!("{}: nothing is called {what}", e["name"]);
            let zone = |z: &Value| ZONES.iter().position(|n| z == n).map(|i| i as u8).ok_or(bad(z));
            let pair = |x: &Value| Some([x[0].as_f64()? as f32, x[1].as_f64()? as f32]);
            let one = |x: &Value, f: &dyn Fn(&str) -> Option<u8>| x.as_str().map(|n| f(n).ok_or(bad(x))).transpose();
            Ok(Origin {
                collected: g["way"] == "collected", text: g["source"].as_str().or(g["where"].as_str()).unwrap_or("").into(),
                cells: t["cells"].as_array().into_iter().flatten().map(zone).collect::<Result<_, _>>()?,
                beside: if t["beside"].is_null() { None } else { Some(zone(&t["beside"])?) },
                levels: pair(&t["levels"]).map(|p| p.map(|x| x as usize)), heights: pair(&t["heights"]),
                species: one(&t["species"], &species)?, food: one(&t["food"], &food)?,
                patch: one(&t["material"], &|n| materials.iter().position(|m| m["name"] == n).map(|i| i as u8))?,
                style: t["style"].as_str().map(String::from), airless: !t["airless"].is_null(),
                liminal: t["liminal"]["numbers_changed_at_most"].as_u64().zip(pair(&t["liminal"]["steps"])).map(|(n, p)| (n as usize, p.map(|x| x as i32))),
            })
        };
        let at = |list: &Value, n: &Value| list.as_array().into_iter().flatten().position(|x| x["name"] == *n).map(|i| i as u8);
        let mut gives: Vec<Vec<(Gift, String)>> = vec![];
        for (name, list) in o["from_species"].as_object().into_iter().flatten() {
            let s = species(name).ok_or(format!("no species is called {name}"))? as usize;
            if gives.len() <= s { gives.resize(s + 1, vec![]) }
            for g in list.as_array().into_iter().flatten() {
                let gift = at(&v["fundamentals"], &g["item"]).map(Gift::Base).or(at(&v["materials"], &g["item"]).map(Gift::Stuff)).ok_or(format!("{name}: nothing is called {}", g["item"]))?;
                gives[s].push((gift, g["what"].as_str().unwrap_or("").into()));
            }
        }
        let (c, m) = (&o["fundamentals"]["collected"], &o["materials"]["random"]);
        let num = |v: &Value, d: f64| v.as_f64().unwrap_or(d);
        Ok(Origins {
            gives,
            base: v["fundamentals"].as_array().ok_or("no fundamentals")?.iter().map(read).collect::<Result<_, _>>()?, stuff: materials.iter().map(read).collect::<Result<_, _>>()?,
            seconds: num(&c["seconds"], 10.0), energy: num(&c["energy"], 3.0) as f32, again: 600.0,
            patches: num(&m["patches_per_map"], 6.0) as usize, portions: num(&m["portions_per_patch"], 6.0) as u8, patch_again: 300.0,
        })
    }
}
fn faces(c: usize) -> impl Iterator<Item = usize> {
    let p = center(c);
    [[1.0, 0.0, 0.0], [-1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [0.0, -1.0, 0.0], [0.0, 0.0, 1.0], [0.0, 0.0, -1.0]].into_iter().map(move |d| [p[0] + d[0], p[1] + d[1], p[2] + d[2]]).filter(|&q| inside(q)).map(cell)
}
/// Does this cell of the map pass the test?
pub fn fits(w: &World, o: &Origin, c: usize) -> bool {
    // The ores that planets have by their sea and in their mountains lie in the caves of a moon.
    if w.airless && matches!(o.beside, Some(2 | 6)) { return w.grid[c] == ROCK && c / N / N > 19 && faces(c).any(|n| w.grid[n] == 4) }
    if w.airless && o.airless { return w.grid[c] == ROCK && c / N / N < 20 && faces(c).any(|n| w.grid[n] == 4) }
    o.cells.contains(&w.grid[c]) && o.levels.map_or(true, |l| (l[0]..=l[1]).contains(&(c / N / N)))
        && o.beside.map_or(true, |z| faces(c).any(|n| w.grid[n] == z)) && o.food.map_or(true, |f| w.larder.grows(f, c))
}
fn cells(w: &World, o: &Origin) -> Vec<usize> {
    if !w.firm { return vec![] }
    (0..w.grid.len()).filter(|&c| fits(w, o, c)).collect()
}

/// Put one fundamental at random where it belongs. If its species is gone, that is anywhere in its zone.
pub fn appear(w: &mut World, r: &Rules, f: u8, rng: &mut Rng) {
    let (o, zone) = (&r.origins.base[f as usize], r.kinds.base[f as usize].zone);
    // On a moon only what belongs to Space turns up, in orbit or on the surface; round a gas giant only in orbit.
    let up = o.heights.is_some() || (zone == 0 && o.cells.is_empty());
    if !up && (w.airless || !w.firm) { return }
    let at = if up && w.airless && rng.chance(0.5) {
        let can: Vec<usize> = (0..w.grid.len()).filter(|&c| w.grid[c] == 4 && c / N / N < 19 && w.grid[c + N * N] == ROCK).collect();
        At { space: false, p: center(can[rng.below(can.len())]) }
    } else if up {
        let [lo, hi] = o.heights.filter(|_| !o.collected).unwrap_or([2.0, 48.0]);
        At { space: true, p: [w.star as f32, w.body as f32, lo + rng.f() * (hi - lo)] }
    } else {
        let mut can = if o.collected { vec![] } else { cells(w, o) };
        if can.is_empty() { let zone = o.cells.first().copied().unwrap_or(zone); can = (0..w.grid.len()).filter(|&c| w.grid[c] == zone && (zone != 4 || c / N / N == 18)).collect() }
        At { space: false, p: center(can[rng.below(can.len())]) }
    };
    let t = Thing { wild: true, ..r.kinds.fresh(f) };
    w.things.push((t, at));
}
fn patch(w: &mut World, r: &Rules, m: u8, rng: &mut Rng) {
    let style = r.systems.style(w.star, w.body);
    if r.origins.stuff[m as usize].style.as_ref().is_some_and(|n| style.is_none_or(|s| s.name != *n)) { return }
    let mut can = cells(w, &r.origins.stuff[m as usize]);
    can.retain(|c| !w.patches.iter().any(|p| p.m == m && p.cell == *c));
    if !can.is_empty() { w.patches.push(Patch { m, cell: can[rng.below(can.len())], left: r.origins.portions }) }
}
/// Every map begins with one of each random fundamental, and patches of the random materials.
pub fn seed(w: &mut World, r: &Rules, rng: &mut Rng) {
    for f in 0..r.origins.base.len() {
        if !r.origins.base[f].collected { appear(w, r, f as u8, rng) }
    }
    for m in 0..r.origins.stuff.len() {
        let o = &r.origins.stuff[m];
        // Ore lies closer on a moon, where no rain has washed it down.
        let many = if w.airless && r.matter.all[m].name.ends_with(" ore") { 2 } else { 1 };
        if !o.collected && !o.cells.is_empty() { for _ in 0..many * r.origins.patches { patch(w, r, m as u8, rng) } }
    }
}
/// A map from before there were ships: her Fallen star lies on Land now, and the materials of a space suit are there.
pub fn since_ships(w: &mut World, r: &Rules) {
    let mut rng = Rng::new(w.seed ^ 0x5417);
    for f in (0..r.origins.base.len()).filter(|&f| r.kinds.base[f].zone == 0 && r.origins.base[f].heights.is_none() && !r.origins.base[f].collected) {
        let n = w.things.len();
        w.things.retain(|x| !(x.0.wild && x.1.space && x.0.parts.len() == 1 && x.0.first() == Some(f as u8)));
        if w.things.len() < n || !(w.again.iter().any(|x| x.1 == f as u8) || w.things.iter().any(|x| x.0.wild && x.0.first() == Some(f as u8))) {
            w.again.retain(|x| x.1 != f as u8);
            appear(w, r, f as u8, &mut rng);
        }
    }
    for m in (0..r.origins.stuff.len()).filter(|&m| r.origins.stuff[m].style.is_some()) { for _ in 0..r.origins.patches { patch(w, r, m as u8, &mut rng) } }
}
/// Once a second: what was taken turns up again, and what lost its species starts to turn up.
pub fn renew(w: &mut World, r: &Rules, t: f64) {
    for f in 0..r.origins.base.len() as u8 {
        if (w.airless || !w.firm) && r.kinds.base[f as usize].zone != 0 { continue }
        let gone = r.origins.base[f as usize].species.is_some() && !r.origins.gives.iter().enumerate().any(|(s, g)| w.count[s] > 0 && g.iter().any(|x| x.0 == Gift::Base(f)));
        if gone && !w.again.iter().any(|x| x.1 == f) && !w.things.iter().any(|x| x.0.wild && x.0.first() == Some(f)) { w.again.push((t.max(w.ready.get(&f).copied().unwrap_or(0.0)), f)) }
    }
    let due = |x: &mut Vec<(f64, u8)>| { let (now, later): (Vec<_>, Vec<_>) = x.drain(..).partition(|a| a.0 <= t); *x = later; now };
    let (things, patches) = (due(&mut w.again), due(&mut w.patch_again));
    if things.is_empty() && patches.is_empty() { return }
    let mut rng = Rng::new(w.rng.next());
    for (_, f) in things { appear(w, r, f, &mut rng) }
    for (_, m) in patches { patch(w, r, m, &mut rng) }
}
/// She has taken a thing that turned up by itself, so another will.
pub fn taken(w: &mut World, r: &Rules, t: &mut Thing) {
    if std::mem::replace(&mut t.wild, false) { w.again.push((w.time() + r.origins.again, t.parts[0].f)) }
}
/// Haze gathers around the address where she comes in.
pub fn haze(w: &mut World, r: &Rules) {
    let now = if let Realm::Liminal(k) = w.her.realm { Some(k) } else { None };
    if w.her.inside == now { return }
    w.her.inside = now;
    w.her.haze.clear();
    let Some((most, [lo, hi])) = r.origins.stuff.iter().find_map(|o| o.liminal).filter(|_| now.is_some()) else { return };
    for _ in 0..r.origins.patches {
        let mut v = w.her.v.clone();
        for _ in 0..1 + w.rng.below(most) {
            let (i, by) = (w.rng.below(v.len()), (lo + w.rng.below((hi - lo + 1) as usize) as i32) as f32);
            let up = if w.rng.chance(0.5) { v[i] + by } else { v[i] - by };
            v[i] = if (0.0..=63.0).contains(&up) { up } else { (2.0 * v[i] - up).clamp(0.0, 63.0) };
        }
        w.her.haze.push((v, r.origins.portions));
    }
}

/// The nearest creature within her reach that gives this, and still has some. With `from`, only that one.
pub fn giver(w: &World, r: &Rules, gift: Gift, from: Option<u32>) -> Option<u32> {
    let at = w.her.at()?;
    w.all.iter().filter(|c| c.iron > 0 && from.map_or(true, |id| c.id == id) && w.hop_to(at, c.at()) <= REACH)
        .filter(|c| gives(r, c.sp, gift) && match gift { Gift::Stuff(m) => crate::matter::left(w, r, crate::matter::gift_key(c.id, m)), _ => true })
        .min_by(|a, b| (busy(a), dist(a.at(), at)).partial_cmp(&(busy(b), dist(b.at(), at))).unwrap()).map(|c| c.id)
}
pub fn busy(c: &Creature) -> bool {
    !c.hers && (c.hunting || matches!(c.order, Some((Order::Flee, _))))
}
/// Asked before she begins: one that hunts or flees will not hold still.
pub fn agrees(w: &World, r: &Rules, from: Option<u32>) -> Result<(), String> {
    let Some(c) = from.and_then(|id| w.at(id)).map(|i| &w.all[i]).filter(|c| busy(c)) else { return Ok(()) };
    Err(format!("the {} is {} and will not hold still, so she has to wait", r.species[c.sp as usize].name.to_lowercase(), if c.hunting { "hunting" } else { "fleeing" }))
}
pub fn gives(r: &Rules, sp: u8, gift: Gift) -> bool {
    r.origins.gives.get(sp as usize).is_some_and(|g| g.iter().any(|x| x.0 == gift))
}
/// A creature she gathers from holds still until she is done.
pub fn stand(w: &mut World, from: Option<u32>, t: f64) -> Result<(), String> {
    let Some(id) = from else { return Ok(()) };
    let at = w.her.at().ok_or("she is not there any more")?;
    let c = w.at(id).map(|i| &w.all[i]).filter(|c| c.iron > 0).ok_or("the creature is gone")?;
    let c_at = c.at();
    if w.hop_to(at, c_at) > REACH { return Err("the creature is out of her reach".into()) }
    w.get(id).unwrap().still = t + 0.1;
    Ok(())
}
/// Is a source of this fundamental on the map itself within her reach?
fn by_source(w: &World, o: &Origin) -> bool {
    let Some(at) = w.her.at().filter(|_| o.collected && o.species.is_none()) else { return false };
    if at.space { return w.firm && o.heights.is_some_and(|h| (h[0]..=h[1]).contains(&at.p[2])) }
    // A jump brings her to what is over her.
    (0..=w.over(cell(at.p))).any(|k| { let p = [at.p[0], at.p[1], at.p[2] - k as f32]; crate::matter::cube(p).any(|c| line(center(c), p) <= REACH && match o.patch { Some(m) => w.patches.iter().any(|p| p.m == m && p.cell == c), None => fits(w, o, c) }) })
}
/// Her own sense of where the nearest of something is.
pub fn look_for(w: &mut World, r: &Rules, s: &Value, t: f64) -> Result<Option<Doing>, String> {
    let what = s["item"].as_str().ok_or("it needs the name of an item")?;
    if let Err(why) = nearest(w, r, &s["item"]) { if why.contains("has no source") { return Err(why) } }
    if t < w.her.looked + 10.0 { return Err(format!("she can look again in {:.0} seconds", (w.her.looked + 10.0 - t).ceil())) }
    if w.her.at().is_none() { return Err("she can look only on the map or in Space".into()) }
    Ok(Some(Doing::LookFor { what: what.into(), at: if w.her.bred.look { t } else { t + 5.0 } }))
}
pub fn looking(w: &mut World, r: &Rules, what: &str, at: f64, t: f64) -> Result<Option<(String, Value)>, String> {
    if t < at { return Ok(None) }
    if w.her.worn.is_none() && !w.her.bred.look { spend(w, r, 2.0, "looking")? }
    w.her.looked = t;
    Ok(Some(match nearest(w, r, &json!(what)) {
        Ok(q) => {
            let a = At { space: q["space"] == true, p: [0, 1, 2].map(|k| q["p"][k].as_f64().unwrap_or(0.0) as f32) };
            let how = if q["thing"].is_null() { format!("It comes from {}", q["source"].as_str().unwrap_or("there")) } else { "It lies there to be taken".into() };
            if let Some(id) = q["thing"].as_u64() { w.her.found.insert(id as u32); }
            (format!("The nearest {what} is {}. {how}.", crate::speech::from_her(w, a)), json!({"stand_at": place(a), "creature": q["creature"], "thing": q["thing"], "say_where": crate::speech::from_start(w, a)}))
        }
        Err(why) => (format!("There is no {what} to be found from here: {why}."), Value::Null),
    }))
}
/// The one action she has of her own in any body: it gathers fundamentals and materials alike.
pub fn gather(w: &mut World, r: &Rules, s: &Value, t: f64) -> Result<Option<Doing>, String> {
    let from = s["from"].as_u64().map(|x| x as u32);
    let want = if s["item"].is_string() { s["item"].clone() } else if s["material"].is_string() { s["material"].clone() } else {
        let of = from.and_then(|id| w.at(id)).and_then(|i| r.origins.gives.get(w.all[i].sp as usize));
        let gift = of.into_iter().flatten().find(|g| match g.0 { Gift::Base(f) => why_not(w, r, f, from, t).is_ok(), g => giver(w, r, g, from).is_some() });
        match gift {
            Some((Gift::Base(f), _)) => json!(r.kinds.base[*f as usize].name),
            Some((Gift::Stuff(m), _)) => json!(r.matter.all[*m as usize].name),
            None if from.is_some() => return Err("that creature is out of reach, or has nothing more to give for now".into()),
            None => show(w, r)[0]["item"].as_str().map(|x| json!(x)).ok_or("nothing within 1.5 cells of her can be gathered")?,
        }
    };
    w.her.struck = false;
    if let Some(m) = r.matter.find(&want) { return crate::matter::grind(w, r, m, from, s, t) }
    let f = find(r, &want).ok_or(format!("nothing that can be gathered is called {want}"))?;
    let from = why_not(w, r, f, from, t)?;
    agrees(w, r, from)?;
    Ok(Some(Doing::Collect { f, from, at: t + r.origins.seconds * w.her.gathering() }))
}
fn find(r: &Rules, v: &Value) -> Option<u8> {
    r.kinds.base.iter().position(|k| v.as_str().is_some_and(|n| n.eq_ignore_ascii_case(&k.name))).map(|i| i as u8)
}
/// The whale bones of this map, if it has them and this is the Bone they give.
fn bones(w: &World, r: &Rules, f: u8) -> Option<At> {
    w.mark.filter(|m| r.planets.marks[m.0 as usize] == "whale bones" && r.kinds.base[f as usize].name == "Bone").map(|m| At { space: false, p: m.1 })
}
/// Whether she can gather a fundamental here, and from which creature if it takes one.
fn why_not(w: &World, r: &Rules, f: u8, from: Option<u32>, t: f64) -> Result<Option<u32>, String> {
    let (o, name) = (&r.origins.base[f as usize], &r.kinds.base[f as usize].name);
    if let Some(x) = w.ready.get(&f).filter(|x| t < **x) { return Err(format!("this map gives no {name} for another {:.0} seconds", x - t)) }
    if from.is_none() && (by_source(w, o) || w.her.at().is_some_and(|a| bones(w, r, f).is_some_and(|p| dist(a, p) <= REACH))) { return Ok(None) }
    if let Some(id) = giver(w, r, Gift::Base(f), from) { return Ok(Some(id)) }
    if !o.collected && !r.origins.gives.iter().flatten().any(|g| g.0 == Gift::Base(f)) { return Err(format!("{name} is not gathered. It turns up at random {}", o.text)) }
    Err(format!("its source is not within 1.5 cells of her. {name} {} {}", if o.collected { "comes from" } else { "turns up" }, o.text))
}
pub fn collecting(w: &mut World, r: &Rules, f: u8, from: Option<u32>, at: f64, t: f64) -> Result<Option<(String, Value)>, String> {
    let struck = std::mem::take(&mut w.her.struck);
    let fine = if struck { Err("she was struck".to_string()) } else { stand(w, from, t).and_then(|_| why_not(w, r, f, from, t).map(|_| ())) };
    if let Err(why) = fine {
        // Only the part of the work she did is paid for.
        let _ = spend(w, r, r.origins.energy * (1.0 - (at - t) / (r.origins.seconds * w.her.gathering())).clamp(0.0, 1.0) as f32, "gathering");
        return Err(why);
    }
    if t < at { return Ok(None) }
    spend(w, r, r.origins.energy, "gathering")?;
    if w.ready.insert(f, t + r.origins.again).is_some() { crate::genes::event(w, r, "gathers_again_from_source", json!({})) }
    if let Some(i) = from.and_then(|id| w.at(id)) { let s = r.species[w.all[i].sp as usize].name.clone(); crate::genes::event(w, r, "gathers_from_species", json!({"species": s})) }
    let x = r.kinds.fresh(f);
    let of = match from.and_then(|id| w.at(id)) {
        Some(i) => { let c = &w.all[i]; format!("{} {}: {}", r.species[c.sp as usize].name.to_lowercase(), c.id, r.origins.gives[c.sp as usize].iter().find(|g| g.0 == Gift::Base(f)).map_or("", |g| &g.1)) }
        None => r.origins.base[f as usize].text.clone(),
    };
    let (mut text, card) = (format!("She gathered one {} from {of}.", r.kinds.base[f as usize].name), x.card(r));
    text += &crate::things::task_done(w, &x);
    w.her.bag.push(x);
    Ok(Some((text, card)))
}
/// Where to stand for the nearest source of a fundamental or a material, or the nearest one lying.
pub fn nearest(w: &World, r: &Rules, name: &Value) -> Result<Value, String> {
    let stuff = r.matter.all.iter().position(|m| name.as_str().is_some_and(|n| n.eq_ignore_ascii_case(&m.name)));
    let (o, f) = match (find(r, name), stuff) { (Some(f), _) => (&r.origins.base[f as usize], Some(f)), (_, Some(m)) if r.matter.all[m].needs.is_empty() => (&r.origins.stuff[m], None), _ => return Err(format!("{name} has no source")) };
    let from = w.her.at();
    let far = |a: At| from.map_or(0.0, |b| dist(a, b));
    if let Some(x) = f.and_then(|f| w.things.iter().filter(|x| x.0.parts.len() == 1 && x.0.parts[0].f == f).min_by(|a, b| far(a.1).total_cmp(&far(b.1)))) {
        return Ok(json!({"thing": x.0.id, "space": x.1.space, "p": x.1.p}));
    }
    if let Some(a) = f.filter(|f| w.ready.get(f).is_none_or(|x| w.time() >= *x)).and_then(|f| bones(w, r, f)) { return Ok(json!({"space": false, "p": a.p, "source": "the whale bones"})) }
    let none = || if o.collected { format!("no source of it is on this map. It comes from {}", o.text) } else { format!("none is on this map now. It turns up {}", o.text) };
    // A creature that gives it.
    let gift = f.map(Gift::Base).or(stuff.map(|m| Gift::Stuff(m as u8))).unwrap();
    let c = w.all.iter().filter(|c| c.iron > 0 && gives(r, c.sp, gift)).min_by(|a, b| far(a.at()).total_cmp(&far(b.at())));
    let living = |why: String| c.map(|c| json!({"creature": c.id, "space": c.space, "p": c.p, "source": format!("the {}", r.species[c.sp as usize].name.to_lowercase())})).ok_or(why);
    if o.species.is_some() || (f.is_some() && !o.collected) { return living(none()) }
    if o.liminal.is_some() { return Err(format!("it is found {}", o.text)) }
    if let Some(h) = o.heights.filter(|_| !(w.airless && o.airless && from.is_some_and(|a| !a.space))) { return Ok(json!({"space": true, "p": [w.star as f32, w.body as f32, h[0].max(1.0)], "source": o.text})) }
    let m = o.patch.or(stuff.filter(|_| !o.collected).map(|m| m as u8));
    let list: Vec<usize> = match m { Some(m) => w.patches.iter().filter(|p| p.m == m).map(|p| p.cell).collect(), None => cells(w, o).into_iter().filter(|&c| stuff.map_or(true, |m| crate::matter::left(w, r, place_key(c, m)))).collect() };
    // She must stand in a clear cell, so rock is reached from the cell in front of it.
    let p = from.filter(|a| !a.space).map_or(w.shore, |a| a.p);
    let mut spots: Vec<(f32, usize)> = list.into_iter().map(|c| (line(center(c), p), c)).collect();
    spots.sort_by(|a, b| a.0.total_cmp(&b.0));
    // Not into a hollow that no way leads to.
    let look = |seen: Option<Vec<bool>>| { let fits = |c: usize| w.jumpable(c) && seen.as_ref().is_none_or(|s| s[w.land(c, true)]);
        spots.iter().find_map(|x| if w.grid[x.1] < ROCK { Some(x.1).filter(|&c| fits(c)) } else { faces(x.1).filter(|&n| w.grid[n] < ROCK && fits(n)).min_by(|a, b| line(center(*a), p).total_cmp(&line(center(*b), p))) })
    };
    let on_map = from.filter(|a| w.firm && !a.space && !spots.is_empty());
    let mut wet = "";
    let mut stand = look(on_map.map(|_| crate::daughter::reached(w, r, false)));
    if stand.is_none() && on_map.is_some() && w.legs(r, None).sinks {
        stand = look(Some(crate::daughter::reached(w, r, true)));
        wet = ", under water, where she can only sink and climb until she has learned to swim";
    }
    let Some(stand) = stand else { return living(if wet.is_empty() { none() } else { format!("it comes from {}, and there she cannot get to it before she has learned to swim", o.text) }) };
    Ok(json!({"space": false, "p": center(w.land(stand, true)), "source": format!("{}{wet}", o.text)}))
}
/// Everything she could gather right here, now: the item, and the creature it would come from.
pub fn show(w: &World, r: &Rules) -> Value {
    let from = |id: Option<u32>| id.and_then(|id| w.at(id)).map_or(Value::Null, |i| json!(r.species[w.all[i].sp as usize].name));
    let mut out = vec![];
    for f in 0..r.origins.base.len() as u8 {
        if (w.airless || !w.firm) && r.kinds.base[f as usize].zone != 0 { continue }
        if let Ok(id) = why_not(w, r, f, None, w.time()) { out.push(json!({"item": r.kinds.base[f as usize].name, "id": id, "from": from(id)})) }
    }
    for m in 0..r.matter.all.len() as u8 {
        if !r.matter.all[m as usize].needs.is_empty() { continue }
        if let Some(x) = crate::matter::source(w, r, m, None) {
            let id = if let crate::matter::Source::Creature(id) = x { Some(id) } else { None };
            out.push(json!({"item": r.matter.all[m as usize].name, "id": id, "from": from(id), "material": true}));
        }
    }
    out.into()
}
/// Patches of a material within reach, for grinding.
pub fn patch_near(w: &World, r: &Rules, m: usize) -> Option<usize> {
    if r.origins.stuff[m].liminal.is_some() {
        return w.her.haze.iter().position(|h| apart(&h.0, &w.her.v) <= REACH);
    }
    let at = w.her.at().filter(|a| !a.space)?;
    w.patches.iter().position(|p| p.m == m as u8 && line(center(p.cell), at.p) <= REACH)
}
pub fn use_patch(w: &mut World, r: &Rules, m: usize, i: usize, t: f64) {
    if r.origins.stuff[m].liminal.is_some() {
        w.her.haze[i].1 -= 1;
        if w.her.haze[i].1 == 0 { w.her.haze.remove(i); }
        return;
    }
    w.patches[i].left -= 1;
    if w.patches[i].left == 0 {
        w.patches.remove(i);
        w.patch_again.push((t + r.origins.patch_again, m as u8));
    }
}
