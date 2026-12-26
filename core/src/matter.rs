//! Names for places, the Astral Spirit Mother gene, and building materials:
//! grinding, refining and placing blocks.
use crate::daughter::*;
use crate::things::REACH;
use crate::world::*;
use serde_json::{json, Value};

// ---- names ----
pub const SPOT: f32 = 8.0; // a named spot covers its zone this far around

/// A name, and who gave it. It belongs to one world, and the first name stays.
#[derive(Clone)]
#[derive(serde::Serialize, serde::Deserialize)]
pub struct Name {
    pub name: String,
    pub what: String, // "world", "star", "body", "Liminal space", "portal" or "spot"
    pub place: Vec<i64>, // world, star, body and so on, as far as it needs
    pub by: String,   // "Daughter" or "companion"
    pub time: f64,
    pub body: Value,  // the species she was in, if any
}
impl Name {
    pub fn show(&self) -> Value {
        json!({"name": self.name, "what": self.what, "place": self.place, "named_by": self.by, "named_at_world_time": self.time, "body_she_was_in": self.body})
    }
    pub fn read(v: &Value) -> Option<Name> {
        let place: Vec<i64> = v["place"].as_array()?.iter().map(|x| x.as_i64()).collect::<Option<_>>()?;
        let what = v["what"].as_str()?;
        let extra = matches!(what, "portal" | "spot") && place.len() == if what == "spot" { 8 } else { 5 } && (0..18).contains(place.last()?); // the section, unless it is the first
        let long = extra as usize + match what { "world" => 1, "star" => 2, "body" => 3, "Liminal space" => 3, "portal" => 4, "spot" => 7, _ => return None };
        let on_map = what != "spot" || (0..2).all(|k| (0..N as i64).contains(&place[3 + k])) && (TOP as i64..D as i64).contains(&place[5]);
        (place.len() == long && on_map).then(|| Name { name: v["name"].as_str().unwrap_or("").chars().take(40).collect(), what: what.into(), place,
            by: if v["named_by"] == "companion" { "companion" } else { "Daughter" }.into(), time: v["named_at_world_time"].as_f64().unwrap_or(0.0), body: v["body_she_was_in"].clone() })
    }
}
/// In another section than the first, its number comes after the place.
fn there(w: &World, mut v: Vec<i64>) -> Vec<i64> { if w.section != crate::planet::HOME { v.push(w.section as i64) } v }
/// What there is to name where she is: each kind, and its place in numbers.
fn nameable(w: &World, r: &Rules) -> Vec<(&'static str, Vec<i64>)> {
    let (n, s, b) = (w.number as i64, w.star as i64, w.body as i64);
    let mut out = vec![("world", vec![n]), ("star", vec![n, s])];
    if let Realm::Liminal(k) = w.her.realm {
        out.push(("Liminal space", vec![n, s, k as i64]));
        return out;
    }
    out.push(("body", vec![n, s, b]));
    if let Some((i, ..)) = portals(w, r).into_iter().min_by(|a, b| a.2.total_cmp(&b.2)) {
        out.push(("portal", there(w, vec![n, s, b, w.portals[i].zone as i64])));
    }
    if w.her.realm == Realm::Map {
        let p = w.her.p;
        out.push(("spot", there(w, vec![n, s, b, p[0] as i64, p[1] as i64, p[2] as i64, w.zone(w.her.at().unwrap()) as i64])));
    }
    out
}
/// The name of a place, if it has one. For a spot, the oldest that covers it.
fn named<'a>(w: &'a World, what: &str, place: &[i64]) -> Option<&'a Name> {
    w.her.names.iter().find(|x| x.what == what && if what == "spot" {
        x.place[..3] == place[..3] && x.place[6..] == place[6..] && (3..6).map(|k| (x.place[k] - place[k]).pow(2)).sum::<i64>() as f32 <= SPOT * SPOT
    } else { x.place == place })
}
/// Every kind of place she is in now, with its name or null.
pub fn names_here(w: &World, r: &Rules) -> Value {
    nameable(w, r).into_iter().map(|(what, at)| (what.to_string(), named(w, what, &at).map_or(Value::Null, Name::show))).collect::<serde_json::Map<_, _>>().into()
}
pub fn give_name(w: &mut World, r: &Rules, s: &Value) -> Result<(), String> {
    let what = s["what"].as_str().unwrap_or("spot");
    let (what, place) = nameable(w, r).into_iter().find(|x| x.0.eq_ignore_ascii_case(what)).ok_or(format!("there is no {what} to name where she is"))?;
    let name: String = s["name"].as_str().unwrap_or("").split_whitespace().collect::<Vec<_>>().join(" ");
    if name.is_empty() || name.chars().count() > 40 {
        return Err("a name has 1 to 40 characters".into());
    }
    if let Some(x) = named(w, what, &place) {
        return Err(format!("this {what} already has a name: {}, given by {}", x.name, if x.by == "companion" { "her companion" } else { "Daughter" }));
    }
    if w.her.names.iter().any(|x| x.place[0] == place[0] && x.name.to_lowercase() == name.to_lowercase()) {
        return Err(format!("{name} is already the name of another place in this world"));
    }
    let by = if s["by"] == "companion" { "companion" } else { "Daughter" };
    let body = w.her.body.and_then(|b| w.at(b)).map_or(Value::Null, |i| json!(r.species[w.all[i].sp as usize].name));
    let n = Name { name: name.clone(), what: what.into(), place, by: by.into(), time: w.time(), body };
    let text = format!("This {what} is now called {name}. It was named by {}.", if by == "companion" { "her companion" } else { "Daughter" });
    w.say("daughter", text.clone(), 0);
    let card = n.show();
    w.her.names.push(n);
    w.her.done(text, card);
    Ok(())
}

/// The first time her companion speaks to her aloud, she gains the gene for good.
pub fn hear_voice(w: &mut World, r: &Rules) -> bool {
    if w.her.mother.is_some() || !w.her.bonded {
        return false;
    }
    let place = match (w.her.realm, w.her.at()) { (Realm::Liminal(k), _) => r.liminal[k as usize].name.clone(), (_, a) => place(a.unwrap()) };
    w.her.mother = Some((w.time(), place));
    w.say("daughter", "She heard her father's voice for the first time. The Astral Spirit Mother gene woke in her strand.".into(), 0);
    true
}

// ---- materials ----
pub struct Stuff {
    pub name: String,
    pub what: String,
    pub source: String,
    pub needs: Vec<(u8, u16)>, // none if it is ground
    pub energy: f32,
    pub seconds: f64,
    pub blows: u16,
    pub hand: Vec<crate::high::Held>,
}
#[derive(Default)]
pub struct Matter {
    pub all: Vec<Stuff>,
    pub grind_seconds: f64,
    pub grind_energy: f32,
    pub per_cell: u8,
    pub rests: f64,
    pub own_energy: f32,
    pub stack: u16,
}
impl Matter {
    pub fn load(v: &Value) -> Result<Matter, String> {
        let list = v["materials"].as_array().ok_or("no materials")?;
        let find = |n: &str| list.iter().position(|m| m["name"] == n).map(|i| i as u8);
        let g = &v["materials_rules"]["grinding"];
        let all = list.iter().map(|m| Ok(Stuff {
            name: m["name"].as_str().unwrap_or("").into(), what: m["what"].as_str().unwrap_or("").into(), source: m["source"].as_str().unwrap_or("").into(),
            needs: m["needs"].as_object().into_iter().flatten().map(|(k, n)| find(k).map(|i| (i, n.as_u64().unwrap_or(1) as u16)).ok_or(format!("no material {k}"))).collect::<Result<_, String>>()?,
            energy: m["energy"].as_f64().unwrap_or(0.0) as f32, seconds: m["seconds"].as_f64().unwrap_or(0.0), blows: m["durability"].as_u64().unwrap_or(1) as u16, hand: crate::high::held(m)?,
        })).collect::<Result<_, String>>()?;
        Ok(Matter { all, grind_seconds: g["seconds"].as_f64().ok_or("no grinding time")?, grind_energy: g["energy"].as_f64().ok_or("no grinding energy")? as f32, per_cell: 4, rests: 300.0, own_energy: 50.0, stack: 64 })
    }
    pub fn find(&self, v: &Value) -> Option<u8> {
        self.all.iter().position(|m| v.as_str().is_some_and(|n| n.eq_ignore_ascii_case(&m.name))).map(|i| i as u8)
    }
}
/// What she could grind right here, and which source gives it.
pub fn sources(w: &World, r: &Rules) -> Vec<(u8, Source)> {
    let mut out = vec![];
    for (i, _) in r.matter.all.iter().enumerate().filter(|(_, m)| m.needs.is_empty()) {
        let o = &r.origins.stuff[i];
        if !o.collected {
            if let Some(p) = crate::origin::patch_near(w, r, i) { out.push((i as u8, Source::Patch(p))) }
        } else if let Some(h) = o.heights {
            if w.her.realm == Realm::Space && w.her.p[2] <= h[1] && left(w, r, 1 << 40) { out.push((i as u8, Source::Cell(1 << 40))) }
        } else if w.her.realm == Realm::Map {
            let p = w.her.p;
            // Each material uses up a cell on its own.
            let near = cube(p).filter(|&c| line(center(c), p) <= REACH && crate::origin::fits(w, o, c) && left(w, r, place_key(c, i))).min_by(|a, b| line(center(*a), p).total_cmp(&line(center(*b), p)));
            if let Some(c) = near { out.push((i as u8, Source::Cell(place_key(c, i)))) }
        }
    }
    out
}
#[derive(Clone, Copy)]
pub enum Source {
    Cell(u64),
    Patch(usize),
    Creature(u32),
}
pub fn gift_key(id: u32, m: u8) -> u64 {
    1 << 41 | (id as u64) << 5 | m as u64
}
pub fn left(w: &World, r: &Rules, k: u64) -> bool {
    w.ground.get(&k).map_or(true, |g| g.0 < r.matter.per_cell || w.time() >= g.1)
}
pub fn place_key(c: usize, material: usize) -> u64 {
    (c * 32 + material) as u64
}
pub fn cube(p: P) -> impl Iterator<Item = usize> {
    (-1..=1).flat_map(move |a| (-1..=1).flat_map(move |b| (-1..=1).map(move |d| [p[0] + a as f32, p[1] + b as f32, p[2] + d as f32]))).filter(|&q| inside(q)).map(cell)
}

pub fn room(w: &World, r: &Rules, m: u8) -> bool {
    w.her.stuff.iter().any(|x| x.0 == m && x.1 % r.matter.stack != 0) || carried(w, r) < w.her.places()
}
/// Her places in use: one for each thing, and one for each 64 portions of a material.
pub fn carried(w: &World, r: &Rules) -> usize {
    crate::books::places(&w.her.bag) + w.her.stuff.iter().map(|x| x.1.div_ceil(r.matter.stack) as usize).sum::<usize>()
}
pub fn add(w: &mut World, m: u8, n: i32) {
    match w.her.stuff.iter_mut().find(|x| x.0 == m) { Some(x) => x.1 = (x.1 as i32 + n) as u16, None => w.her.stuff.push((m, n as u16)) }
    w.her.stuff.retain(|x| x.1 > 0);
}
pub fn has(w: &World, m: u8) -> u16 {
    w.her.stuff.iter().find(|x| x.0 == m).map_or(0, |x| x.1)
}

pub fn grind(w: &mut World, r: &Rules, m: u8, from: Option<u32>, s: &Value, t: f64) -> Result<Option<Doing>, String> {
    let k = &r.matter.all[m as usize];
    if !k.needs.is_empty() {
        return Err(format!("{} is not gathered; it is refined", k.name));
    }
    let found = source(w, r, m, from).ok_or(format!("no {} within 1.5 cells of her has any left. Its source is {}", k.name, k.source))?;
    if !room(w, r, m) { return Err("she has no free place".into()) }
    let from = if let Source::Creature(id) = found { Some(id) } else { None };
    crate::origin::agrees(w, r, from)?;
    Ok(Some(Doing::Grind { m, want: s["portions"].as_u64().unwrap_or(1).clamp(1, 64) as u16, got: 0, from, at: t + r.matter.grind_seconds * w.her.gathering() }))
}
/// Where a portion of a material can come from here: the ground first, then a creature. With `from`, only that creature.
pub fn source(w: &World, r: &Rules, m: u8, from: Option<u32>) -> Option<Source> {
    let ground = || sources(w, r).into_iter().find(|x| x.0 == m).map(|x| x.1);
    if from.is_none() { if let Some(x) = ground() { return Some(x) } }
    crate::origin::giver(w, r, crate::origin::Gift::Stuff(m), from).map(Source::Creature)
}
/// One more portion, every five seconds. Some(text) when she is done.
pub fn grinding(w: &mut World, r: &Rules, m: u8, want: u16, got: &mut u16, from: Option<u32>, at: &mut f64, t: f64) -> Option<String> {
    let struck = std::mem::take(&mut w.her.struck);
    if t < *at && !struck { return crate::origin::stand(w, from, t).err().map(|x| format!("She stopped after {got} portion{} of {}: {x}.", if *got == 1 { "" } else { "s" }, r.matter.all[m as usize].name)) }
    let name = &r.matter.all[m as usize].name;
    let why = match source(w, r, m, from) {
        _ if struck => Some("She was struck, so she stopped."),
        None => Some("There is no more here for now."),
        Some(_) if !room(w, r, m) => Some("She has no free place for more."),
        Some(k) => if spend(w, r, r.matter.grind_energy, "gathering").is_err() { Some("She has too little energy to go on.") } else {
            let mut again = false;
            match k {
                Source::Cell(k) => {
                    let g = w.ground.entry(k).or_insert((0, 0.0));
                    if g.0 >= r.matter.per_cell { g.0 = 0; again = true }
                    *g = (g.0 + 1, t + r.matter.rests);
                }
                Source::Creature(id) => {
                    let g = w.ground.entry(gift_key(id, m)).or_insert((0, 0.0));
                    if g.0 >= r.matter.per_cell { g.0 = 0; again = true }
                    *g = (g.0 + 1, t + r.matter.rests);
                }
                Source::Patch(i) => crate::origin::use_patch(w, r, m as usize, i, t),
            }
            if again { crate::genes::event(w, r, "gathers_again_from_source", json!({})) }
            if let Some(i) = from.or(if let Some(Source::Creature(id)) = source(w, r, m, from) { Some(id) } else { None }).and_then(|id| w.at(id)) { let s = r.species[w.all[i].sp as usize].name.clone(); crate::genes::event(w, r, "gathers_from_species", json!({"species": s})) }
            // With a Blade she cuts three portions at once, and the Blade wears.
            let blade = w.her.bag.iter().position(|x| x.parts.len() == 1 && r.kinds.base[x.parts[0].f as usize].name == "Blade").filter(|_| ["Wood", "Fiber", "Resin"].contains(&name.as_str()));
            let n = if blade.is_some() { 3 } else { 1 };
            if let Some(i) = blade {
                w.her.bag[i].parts[0].left = w.her.bag[i].parts[0].left.saturating_sub(1);
                if w.her.bag[i].parts[0].left == 0 { w.her.bag.remove(i); }
            }
            add(w, m, n);
            *got += n as u16;
            *at = t + r.matter.grind_seconds * w.her.gathering();
            None
        },
    };
    (why.is_some() || *got >= want).then(|| format!("She gathered {got} portion{} of {name}.{}", if *got == 1 { "" } else { "s" }, why.map_or(String::new(), |x| format!(" {x}"))))
}

/// Why she cannot refine this now, if she cannot.
pub fn missing(w: &World, r: &Rules, m: u8) -> Option<String> {
    let k = &r.matter.all[m as usize];
    if k.needs.is_empty() { return Some(format!("{} is gathered, not refined. Its source is {}", k.name, k.source)) }
    if w.her.mother.is_none() { return Some("she does not have the Astral Spirit Mother gene yet; it wakes when she first hears her father's voice".into()) }
    if !w.her.bonded || !w.her.linked { return Some("she and her companion are not linked".into()) }
    let short: Vec<String> = k.needs.iter().filter(|x| has(w, x.0) < x.1).map(|x| format!("{} {}", x.1 - has(w, x.0), r.matter.all[x.0 as usize].name)).collect();
    if !short.is_empty() { return Some(format!("she still needs {}", short.join(" and "))) }
    if w.her.fuel.energy < r.matter.own_energy { return Some(format!("her own energy is {:.0}, and refining needs it at {:.0} or more", w.her.fuel.energy, r.matter.own_energy)) }
    None
}
pub fn refine(w: &mut World, r: &Rules, s: &Value, t: f64) -> Result<Option<Doing>, String> {
    let m = r.matter.find(&s["material"]).ok_or("it needs the name of a material")?;
    if let Some(why) = missing(w, r, m) { return Err(why) }
    let k = &r.matter.all[m as usize];
    w.her.fuel.energy -= k.energy * w.her.thrift(t);
    Ok(Some(Doing::Refine { m, at: t + k.seconds }))
}
pub fn refining(w: &mut World, r: &Rules, m: u8, at: f64, t: f64) -> Result<Option<String>, String> {
    if !w.her.bonded || !w.her.linked {
        return Err("The link with her companion dropped, so the refining stopped. She keeps the portions, but the energy is gone.".into());
    }
    if t < at { return Ok(None) }
    let k = &r.matter.all[m as usize];
    for &(p, n) in &k.needs { add(w, p, -(n as i32)) }
    add(w, m, 1);
    Ok(Some(format!("She refined 1 portion of {}. It took {:.0} of her own energy.", k.name, k.energy)))
}

fn spot(w: &World, s: &Value) -> Result<usize, String> {
    if w.her.realm != Realm::Map { return Err("blocks can be placed and broken only in the sea, on land and in the air".into()) }
    let mut p = [0.0; 3];
    for (k, n) in ["x", "y", "depth"].iter().enumerate() { p[k] = s[n].as_f64().ok_or(format!("it needs a number for {n}"))?.floor() as f32 + 0.5 }
    if !inside(p) { return Err("that is outside the world".into()) }
    if line(p, w.her.p) > REACH + 0.25 { return Err("that cell is more than 1.5 cells away".into()) }
    Ok(cell(p))
}
pub fn place_block(w: &mut World, r: &Rules, s: &Value) -> Result<(), String> {
    let m = r.matter.find(&s["material"]).ok_or("it needs the name of a material")?;
    let name = &r.matter.all[m as usize].name;
    if has(w, m) == 0 { return Err(format!("she carries no {name}")) }
    let taken = |w: &World, c: usize| w.grid[c] >= ROCK || cell(w.her.p) == c || w.all.iter().any(|x| !x.space && cell(x.p) == c) || w.things.iter().any(|x| !x.1.space && cell(x.1.p) == c) || w.portals.iter().any(|p| p.front.contains(&c));
    // Without a cell of its own choosing, the block goes beside her, on her own level if it can.
    let c = if s["x"].is_null() && w.her.realm == Realm::Map {
        let p = w.her.p;
        cube(p).filter(|&c| line(center(c), p) <= REACH && !taken(w, c)).min_by(|a, b| { let k = |c: usize| (center(c)[2] - p[2]).abs() * 4.0 + line(center(c), p); k(*a).total_cmp(&k(*b)) }).ok_or("there is no empty cell beside her")?
    } else { spot(w, s)? };
    if taken(w, c) {
        return Err("that cell is not empty".into());
    }
    w.blocks.insert(c, Block { m, blows: r.matter.all[m as usize].blows, was: w.grid[c] });
    w.grid[c] = BUILT;
    add(w, m, -1);
    w.her.done(format!("She placed a block of {name} at {}.", place(At { space: false, p: center(c) })), Value::Null);
    Ok(())
}
/// She strikes a block once a second until it breaks.
pub fn strike(w: &mut World, s: &Value, t: f64) -> Result<Option<Doing>, String> {
    let c = spot(w, s)?;
    if !w.blocks.contains_key(&c) { return Err("there is no placed block there".into()) }
    Ok(Some(Doing::Break { c, at: t + 1.0 }))
}
pub fn striking(w: &mut World, r: &Rules, c: usize, at: &mut f64, t: f64) -> Option<String> {
    if t < *at { return None }
    *at = t + 1.0;
    let b = w.blocks.get_mut(&c)?;
    b.blows = b.blows.saturating_sub(1);
    if b.blows > 0 { return None }
    let b = w.blocks.remove(&c).unwrap();
    w.grid[c] = b.was;
    Some(format!("The block of {} broke. Nothing is left of it.", r.matter.all[b.m as usize].name))
}
pub fn card(r: &Rules, m: u8) -> Value {
    let k = &r.matter.all[m as usize];
    json!({"name": k.name, "what": k.what, "source": k.source, "made_of": k.needs.iter().map(|x| json!([r.matter.all[x.0 as usize].name, x.1])).collect::<Vec<_>>(), "energy": k.energy, "seconds": k.seconds, "blows_a_block_takes": k.blows, "on_her_in_hand": k.hand.iter().map(|h| &h.does).collect::<Vec<_>>()})
}
pub fn look_up(r: &Rules, v: &Value) -> Option<Value> {
    r.matter.find(v).map(|m| card(r, m))
}
/// Her materials, what she can grind here and what stops each refinement.
pub fn show(w: &World, r: &Rules) -> Value {
    json!({"carried": w.her.stuff.iter().map(|x| json!([r.matter.all[x.0 as usize].name, x.1])).collect::<Vec<_>>(),
        "can_refine_now": (0..r.matter.all.len() as u8).filter(|&m| !r.matter.all[m as usize].needs.is_empty() && missing(w, r, m).is_none()).map(|m| &r.matter.all[m as usize].name).collect::<Vec<_>>()})
}
