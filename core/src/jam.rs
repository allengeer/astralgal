//! The band: she starts to play, and creatures near her come in and take the open chairs. Which notes are played is the
//! page's business; here is who plays, from where, how long, and what it does to them.
use crate::custom::Custom;
use crate::daughter::*;
use crate::things::Thing;
use crate::world::*;
use serde_json::{json, Value};

pub struct Tool { pub name: String, pub chair: usize, gene: String, thing: bool, needs: Vec<(Need, u16)>, made: Option<Thing> }
/// A material, or a fundamental, which is a thing in her bag.
#[derive(Clone, Copy)]
enum Need { Stuff(u8), Thing(u8) }
impl Need {
    fn name<'a>(&self, r: &'a Rules) -> &'a str { match self { Need::Stuff(m) => &r.matter.all[*m as usize].name, Need::Thing(f) => &r.kinds.base[*f as usize].name } }
    fn has(&self, w: &World) -> u16 { match self { Need::Stuff(m) => crate::matter::has(w, *m), Need::Thing(_) => w.her.bag.iter().filter(|x| self.is(x)).count() as u16 } }
    fn is(&self, x: &Thing) -> bool { matches!(self, Need::Thing(f) if x.parts.len() == 1 && x.parts[0].f == *f) }
}
#[derive(Default)]
pub struct Music {
    pub chairs: Vec<String>,
    pub tools: Vec<Tool>,
    plays: Vec<Vec<usize>>, // the instruments of each species, its first choice first
    with: Vec<String>,
    within: [f32; 5],       // how far she is heard as a call to join, for each level
}
const ANIMAL: u8 = 3;
const NEAR: f32 = 6.0; // players come this close
const LEAVE: f32 = 32.0;
const LONG: f64 = 600.0;
const FRIENDS: f64 = 600.0;
const FEW: u32 = 16; // bars that make a friend
const MAKE_ENERGY: f32 = 10.0;
const MAKE_SECONDS: f64 = 10.0;
const START: &str = "First Downbeat";

impl Music {
    pub fn load(v: &Value, entities: &Value, kinds: &crate::things::Kinds, matter: &crate::matter::Matter, species: impl Iterator<Item = String>) -> Result<Music, String> {
        let text = |x: &Value| x.as_str().unwrap_or("").to_string();
        let list = |x: &Value| x.as_array().cloned().unwrap_or_default();
        let chairs: Vec<String> = list(&v["chairs"]).iter().map(text).collect();
        let mut tools = vec![];
        for i in list(&v["instruments"]) {
            let name = text(&i["name"]);
            let chair = chairs.iter().position(|c| i["chair"] == c.as_str()).ok_or(format!("{name}: no such chair"))?;
            let needs = i["needs"].as_object().into_iter().flatten().map(|(n, k)| matter.find(&json!(n)).map(Need::Stuff).or(kinds.base.iter().position(|b| b.name == *n).map(|f| Need::Thing(f as u8))).map(|m| (m, k.as_u64().unwrap_or(1) as u16)).ok_or(format!("{name}: there is no {n}"))).collect::<Result<Vec<_>, _>>()?;
            // The two voices are no things. The others are kept as things with their own picture and one action.
            let made = match entities["instruments"].as_array().into_iter().flatten().find(|e| e["name"] == i["name"]) {
                None => None,
                Some(e) => {
                    let a = &e["actions"][0];
                    let c = Custom { code: text(&e["code"]), level: 2, image: text(&e["image"]), made_of: list(&e["blueprint"]).iter().map(text).collect(), act: text(&a["name"]), does: text(&a["does"]), effects: list(&a["effects"]),
                        hand: crate::high::held(e)?.into_iter().next().ok_or(format!("{name}: it does nothing in her hand"))? };
                    Some(Thing { parts: vec![], name: name.clone(), what: text(&e["what"]), attributes: e["attributes"].clone(), left: 1, custom: Some(Box::new(c)), ..kinds.fresh(0) })
                }
            };
            tools.push(Tool { name, chair, gene: text(&i["gene"]), thing: !i["needs"].is_null(), needs, made });
        }
        let (mut plays, mut with) = (vec![], vec![]);
        for s in species {
            plays.push(list(&v["band"][&s]["plays"]).iter().filter_map(|n| tools.iter().position(|t| *n == t.name.as_str())).collect());
            with.push(text(&v["band"][&s]["with"]));
        }
        let mut within = [16.0; 5];
        for (k, l) in list(&v["levels"]).iter().enumerate().take(5) { within[k] = l["calls_within"].as_f64().unwrap_or(16.0) as f32 }
        Ok(Music { chairs, tools, plays, with, within })
    }
}
pub struct Player { pub id: u32, tool: usize, bars: u32 }
pub struct Jam {
    tool: usize,
    body: Option<u32>,
    at: Option<At>, // where it began; none in a Liminal space
    since: f64,
    bar: u32,       // bars played so far
    next: f64,      // when the next begins
    long: f64,      // seconds of one
    hers: [bool; 4], // whether she plays in each bar of the page
    options: Vec<String>,
    pub players: Vec<Player>,
    full: bool,
    number: String,
}
fn level(w: &World, name: &str) -> u8 { w.her.levels.get(name).copied().unwrap_or(1).clamp(1, 5) }
/// Whether she can play it now, and if not, why.
fn can(w: &World, r: &Rules, k: usize) -> Result<(), String> {
    let (t, has) = (&r.music.tools[k], |g: &str| w.her.genes.iter().any(|x| x == g));
    if !has(START) { return Err(format!("it takes the gene {START}")) }
    if !has(&t.gene) { return Err(format!("it takes the gene {}", t.gene)) }
    if w.her.worn.is_some() { return Err("she cannot play while she wears a companion genome".into()) }
    match w.her.body.and_then(|b| w.at(b)) {
        Some(i) if !r.music.plays[w.all[i].sp as usize].contains(&k) => Err(format!("this body plays only {}", r.music.plays[w.all[i].sp as usize].iter().map(|k| r.music.tools[*k].name.as_str()).collect::<Vec<_>>().join(" and "))),
        None if t.thing && !w.her.bag.iter().any(|b| b.title(&r.kinds) == t.name) => Err(format!("she carries no {}", t.name)),
        _ => Ok(()),
    }
}
pub fn start(w: &mut World, r: &Rules, s: &Value, t: f64) -> Result<(String, Value), String> {
    let n = s["instrument"].as_str().unwrap_or("").trim();
    let k = r.music.tools.iter().position(|x| x.name.eq_ignore_ascii_case(n)).ok_or(format!("the instruments are: {}", r.music.tools.iter().map(|x| x.name.as_str()).collect::<Vec<_>>().join(", ")))?;
    can(w, r, k)?;
    if w.her.jam.is_some() { return Err("she is in a jam already. \"stop the jam\" ends it".into()) }
    if fuel(w, r).0.energy < 10.0 { return Err("she has too little energy to play".into()) }
    let name = r.music.tools[k].name.clone();
    w.her.jam = Some(Jam { tool: k, body: w.her.body, at: w.her.at(), since: t, bar: 0, next: t, long: 2.4, hers: [true; 4], options: vec![], players: vec![], full: false, number: format!("{}-{:.0}", w.number, t) });
    let company = if w.her.at().is_some() { "Creatures near her that play may come in, one every second bar." } else { "There is nobody here to join her." };
    Ok((format!("She starts to play the {name}. {company}"), json!({"jam": "start", "instrument": name})))
}
/// A button or an option of the page that is playing. The page changes the music when it sees this.
pub fn change(w: &mut World, s: &Value) -> Result<(), String> {
    let to = s["to"].as_str().unwrap_or("").trim().to_string();
    let j = w.her.jam.as_ref().ok_or("no jam is going")?;
    if !j.options.iter().any(|o| *o == to) { return Err(format!("she can choose: {}", j.options.join(", "))) }
    w.her.done(format!("She asks the band for \"{to}\". It comes at the top of a round."), json!({"jam": to}));
    Ok(())
}
pub fn stop(w: &mut World) -> Result<(), String> {
    if w.her.jam.is_none() { return Err("no jam is going".into()) }
    let text = end(w, "She let the music end.");
    w.say("daughter", text.clone(), 0);
    w.her.done(text, json!({"jam": "stop"}));
    Ok(())
}
/// The same from a button, whatever else she is doing.
pub fn cease(w: &mut World, r: &Rules) -> Value {
    let text = end(w, "The music ended.");
    if !text.is_empty() { says(w, r, text) }
    Value::Null
}
/// What the page plays: the length of a bar, in which of the four she plays, and what can be asked for.
pub fn page(w: &mut World, q: &Value) -> Result<Value, String> {
    let t = w.time();
    let j = w.her.jam.as_mut().ok_or("no jam is going")?;
    j.long = 240.0 / q["bpm"].as_f64().filter(|b| (60.0..=180.0).contains(b)).ok_or("no such speed")?;
    j.next = j.next.min(t + j.long);
    for k in 0..4 { j.hers[k] = q["hers"][k] == true }
    j.options = q["options"].as_array().into_iter().flatten().filter_map(|x| x.as_str().map(String::from)).collect();
    Ok(Value::Null)
}
/// For the list of what has happened, and for the page to show at once.
fn says(w: &mut World, r: &Rules, text: String) {
    w.say("daughter", text.clone(), 0);
    crate::genes::event(w, r, "jam_says", json!({"text": text}));
}
fn friends(w: &mut World, id: u32, bars: u32) {
    let t = w.time();
    if bars >= FEW { w.her.pals.insert(id, t + FRIENDS); }
}
fn end(w: &mut World, why: &str) -> String {
    let Some(j) = w.her.jam.take() else { return String::new() };
    for p in &j.players { friends(w, p.id, p.bars) }
    let kin = j.players.iter().filter(|p| p.bars >= FEW).count();
    let text = format!("{why} It went on for {} bars{}.", j.bar, if kin > 0 { format!(", and {kin} who played {} her friends for ten minutes", if kin == 1 { "is one of" } else { "are" }) } else { String::new() });
    text
}
pub fn plays(w: &World, id: u32) -> bool { w.her.jam.as_ref().is_some_and(|j| j.players.iter().any(|p| p.id == id)) }
/// Somebody who played with her not long ago, or plays now.
pub fn pal(w: &World, id: u32, t: f64) -> bool { plays(w, id) || w.her.pals.get(&id).is_some_and(|x| t < *x) }

/// Whether a thing is one of the instruments, which are made, but never wear out.
pub fn is(x: &Thing) -> bool { x.custom.as_ref().is_some_and(|c| c.code.starts_with("I-")) }
/// Which instrument a "build" asks for, by its name or by the materials it is made of.
pub fn plan(w: &World, r: &Rules, s: &Value) -> Option<usize> {
    let list: Vec<&str> = s["parts"].as_array().into_iter().flatten().filter_map(|x| x.as_str().or_else(|| w.her.bag.iter().find(|b| Some(b.id as u64) == x.as_u64()).map(|b| b.title(&r.kinds)))).collect();
    let same = |t: &Tool| {
        let mut want: Vec<String> = t.needs.iter().flat_map(|(m, n)| vec![m.name(r).to_lowercase(); *n as usize]).collect();
        let mut has: Vec<String> = list.iter().map(|x| x.to_lowercase()).collect();
        want.sort();
        has.sort();
        want == has
    };
    r.music.tools.iter().position(|t| t.made.is_some() && if list.is_empty() { s["name"].as_str().is_some_and(|n| n.eq_ignore_ascii_case(&t.name)) } else { same(t) })
}
fn short(w: &mut World, r: &Rules, k: usize) -> Result<(), String> {
    let t = &r.music.tools[k];
    let no: Vec<String> = t.needs.iter().filter(|x| x.0.has(w) < x.1).map(|x| format!("{} {}", x.1 - x.0.has(w), x.0.name(r))).collect();
    if !no.is_empty() { return Err(format!("for the {} she still needs {}", t.name, no.join(" and "))) }
    let e = fuel(w, r).0.energy;
    if e < MAKE_ENERGY { return Err(format!("it costs {MAKE_ENERGY:.0} energy, and she has {e:.0}")) }
    let frees = t.needs.iter().any(|x| matches!(x.0, Need::Thing(_)) || x.0.has(w) == x.1);
    if !frees && crate::matter::carried(w, r) >= w.her.places() { return Err("she has no free place for it".into()) }
    Ok(())
}
pub fn make(w: &mut World, r: &Rules, k: usize, t: f64) -> Result<Doing, String> {
    short(w, r, k)?;
    Ok(Doing::Luthier { tool: k, at: t + MAKE_SECONDS })
}
pub fn made(w: &mut World, r: &Rules, k: usize) -> Result<(String, Value), String> {
    short(w, r, k)?;
    let t = &r.music.tools[k];
    for (m, n) in &t.needs {
        if let Need::Stuff(m) = m { crate::matter::add(w, *m, -(*n as i32)); continue }
        for _ in 0..*n { if let Some(k) = w.her.bag.iter().position(|x| m.is(x)) { w.her.bag.remove(k); } }
    }
    fuel(w, r).0.energy -= MAKE_ENERGY;
    let b = Thing { id: r.kinds.fresh(0).id, ..t.made.clone().ok_or("it is no thing")? };
    let card = b.card(r);
    let said = format!("She made an instrument: {}. {}", b.name, b.what);
    w.her.bag.push(b);
    w.say("daughter", said.clone(), 0);
    Ok((said, card))
}
/// The nearest creature that can take an open chair, and who has to change instrument for it.
fn joins(w: &World, r: &Rules, j: &Jam) -> Option<(u32, usize, Option<(usize, usize)>)> {
    let (at, m) = (w.her.at()?, &r.music);
    let far = if at.space { crate::things::REACH } else { m.within[level(w, &m.tools[j.tool].name) as usize - 1] };
    let taken = |c: usize| m.tools[j.tool].chair == c || j.players.iter().any(|p| m.tools[p.tool].chair == c);
    let mut near: Vec<(f32, usize)> = (0..w.all.len()).filter(|&i| {
        let c = &w.all[i];
        c.iron > 0 && !c.hers && !j.players.iter().any(|p| p.id == c.id) && c.fuel.energy >= 0.3 * r.energy.diets[c.sp as usize].store && !w.asleep(r, c.sp, c.at())
    }).map(|i| (dist(w.all[i].at(), at), i)).filter(|x| x.0 <= far).collect();
    near.sort_by(|a, b| a.0.total_cmp(&b.0));
    for (_, i) in near {
        let mine = &m.plays[w.all[i].sp as usize];
        if let Some(&k) = mine.iter().find(|k| !taken(m.tools[**k].chair)) { return Some((w.all[i].id, k, None)) }
        for &k in mine {
            // Whoever sits there moves over, if it can.
            let Some(n) = j.players.iter().position(|p| m.tools[p.tool].chair == m.tools[k].chair) else { continue };
            let Some(c) = w.at(j.players[n].id) else { continue };
            if let Some(&other) = m.plays[w.all[c].sp as usize].iter().find(|o| !taken(m.tools[**o].chair)) { return Some((w.all[i].id, k, Some((n, other)))) }
        }
    }
    None
}
/// Once a tick, after her own step.
pub fn tick(w: &mut World, r: &Rules, t: f64) {
    let Some(mut j) = w.her.jam.take() else { return };
    // Whether it can go on.
    let here = w.her.at();
    let why = if t - j.since > LONG { "Ten minutes of music is a whole jam, so it ends." }
        else if w.her.body != j.body { "She is in another body, so the music ends." }
        else if here.is_some() != j.at.is_some() || matches!((here, j.at), (Some(a), Some(b)) if a.space != b.space || dist(a, b) > LEAVE) { "She went too far from where the music began, so it ends." }
        else if can(w, r, j.tool).is_err() { "She cannot play it any more, so the music ends." }
        else if fuel(w, r).0.energy < 5.0 { "She is too tired to play on, so the music ends." } else { "" };
    if !why.is_empty() {
        w.her.jam = Some(j);
        let text = end(w, why);
        says(w, r, text);
        return;
    }
    let gone: Vec<(u32, &str)> = j.players.iter().filter_map(|p| match w.at(p.id) {
        None => Some((p.id, "is gone")),
        Some(i) => { let c = &w.all[i]; if c.fuel.energy < 0.2 * r.energy.diets[c.sp as usize].store { Some((p.id, "is too hungry to play on")) } else if here.is_none_or(|h| dist(h, c.at()) > LEAVE) { Some((p.id, "is too far away now")) } else { None } }
    }).collect();
    for (id, how) in gone {
        let k = j.players.iter().position(|p| p.id == id).unwrap();
        let p = j.players.remove(k);
        friends(w, id, p.bars);
        let (n, tool) = (w.at(id).map_or("A player".into(), |i| format!("{} {id}", r.species[w.all[i].sp as usize].name)), &r.music.tools[p.tool]);
        says(w, r, format!("{n} {how}. The {} is open again.", tool.name));
        j.full = false;
    }
    if t >= j.next {
        if j.bar > 0 {
            // The bar that has just ended counts.
            let last = (j.bar as usize - 1) % 4;
            for p in &mut j.players { p.bars += 1 }
            if j.hers[last] {
                let zone = here.map_or("Liminal".to_string(), |a| ZONES[w.zone(a) as usize].into());
                crate::genes::event(w, r, "jam_bar", json!({"instrument": r.music.tools[j.tool].name, "jam": j.number, "zone": zone, "full": j.full}));
            }
        }
        if j.bar >= 2 && j.bar % 2 == 0 && !j.full {
            if let Some((id, tool, moved)) = joins(w, r, &j) {
                let name = |w: &World, id: u32| w.at(id).map_or(String::new(), |i| format!("{} {id}", r.species[w.all[i].sp as usize].name));
                if let Some((n, other)) = moved {
                    j.players[n].tool = other;
                    let who = name(w, j.players[n].id);
                    says(w, r, format!("{who} moves over to the {}.", r.music.tools[other].name));
                }
                j.players.push(Player { id, tool, bars: 0 });
                let sp = w.at(id).map_or(0, |i| w.all[i].sp as usize);
                let (who, with) = (name(w, id), &r.music.with[sp]);
                says(w, r, format!("{who} comes in on the {}, with {with}.", r.music.tools[tool].name));
                j.full = j.players.len() + 1 == r.music.chairs.len();
                if j.full {
                    says(w, r, "Every chair is taken. The band is full.".into());
                    crate::genes::event(w, r, "full_band", json!({}));
                }
            }
        }
        j.bar += 1;
        j.next = (j.next + j.long).max(t);
    }
    w.her.jam = Some(j);
}
/// A player's quarter of a second: it comes close, stays in its own zone, and does nothing else.
pub fn moves(w: &mut World, r: &Rules, i: usize, able: bool) {
    let (sp, at) = (w.all[i].sp as usize, w.all[i].at());
    let speed = r.guess("creature_speed_per_T") * r.species[sp].code.iter().filter(|&&l| l == 3).count().max(1) as f32;
    let mut v = [0.0; 3];
    if let Some(h) = w.her.at().filter(|_| able && w.all[i].g.moves() && !at.space) {
        let d = dist(h, at);
        if d > NEAR && d < 100.0 {
            let step = [0, 1, 2].map(|k| (h.p[k] - at.p[k]) / d * speed);
            // Straight there, or along whichever way its own zone goes on.
            for try_ in [step, [step[0], step[1], 0.0], [step[0], 0.0, 0.0], [0.0, step[1], 0.0], [0.0, 0.0, step[2]]] {
                let p = [0, 1, 2].map(|k| at.p[k] + try_[k] * 0.3);
                if inside(p) && w.grid[cell(p)] == r.home[sp] && try_ != [0.0; 3] { v = try_; break }
            }
        }
    }
    w.all[i].hunting = false;
    w.all[i].v = v;
}
pub fn show(w: &World, r: &Rules, t: f64) -> Value {
    let Some(j) = &w.her.jam else { return Value::Null };
    let tool = |k: usize| (r.music.tools[k].name.clone(), r.music.chairs[r.music.tools[k].chair].clone());
    let (name, chair) = tool(j.tool);
    json!({"instrument": name, "chair": chair, "level": level(w, &name), "bars": j.bar, "seconds": (t - j.since).floor(), "full": j.full, "number": j.number, "p": w.her.at().map(|a| a.p), "players": j.players.iter().filter_map(|p| {
        let (c, (name, chair)) = (&w.all[w.at(p.id)?], tool(p.tool));
        Some(json!({"id": p.id, "who": r.species[c.sp as usize].name, "instrument": name, "chair": chair, "level": ANIMAL, "bars": p.bars, "p": c.p}))
    }).collect::<Vec<_>>()})
}
/// The instruments whose gene she has, and whether she can play them now. Nothing before she can start a jam.
pub fn ready(w: &World, r: &Rules) -> Value {
    if !w.her.genes.iter().any(|g| g == START) { return Value::Null }
    json!(r.music.tools.iter().enumerate().filter(|x| w.her.genes.iter().any(|g| *g == x.1.gene)).map(|(k, x)| json!({"instrument": x.name, "chair": r.music.chairs[x.chair], "level": level(w, &x.name), "why_not": can(w, r, k).err()})).collect::<Vec<_>>())
}
