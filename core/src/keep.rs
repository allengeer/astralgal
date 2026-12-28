//! Everything there is, as text that can be kept outside and read again: each map with its creatures, things and
//! food, and Daughter as she is. No time passes while nobody is here.

use crate::things::{Kinds, Thing};
use crate::world::*;
use crate::{coil::Coil, daughter::*, energy::Stock, genetics::{Genome, Rng, MAX}, origin::Patch, things::Spot, Sim};
use serde::{Deserialize, Serialize};
use serde_json::Value;

/// A time that may be never, which JSON has no number for.
pub mod ever {
    use serde::{Deserialize, Deserializer, Serialize, Serializer};
    pub fn serialize<S: Serializer>(t: &f64, s: S) -> Result<S::Ok, S::Error> { t.is_finite().then_some(*t).serialize(s) }
    pub fn deserialize<'a, D: Deserializer<'a>>(d: D) -> Result<f64, D::Error> { Ok(Option::<f64>::deserialize(d)?.unwrap_or(f64::INFINITY)) }
}

pub fn never() -> f64 { f64::INFINITY }
pub fn is_never(t: &f64) -> bool { !t.is_finite() }
/// Whether there is nothing to say about it.
pub fn plain<T: Default + PartialEq>(x: &T) -> bool { *x == T::default() }

/// One map. The ground itself is not in it: the seed makes it again.
#[derive(Serialize, Deserialize)]
struct Map {
    v: u32,
    place: (u32, u8, u8),
    #[serde(default = "crate::planet::home", skip_serializing_if = "crate::planet::is_home")]
    section: u8,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    land: Option<crate::planet::Land>,
    #[serde(default)]
    ahead: f64,
    #[serde(default)]
    laid: bool,
    #[serde(default)]
    spell: crate::planet::Spell,
    #[serde(default)]
    life: u32, // 1 since each planet has its own kinds, 2 since there are landscapes, 3 since plants live on light, heat and chemicals, 4 since there are 117 kinds
    #[serde(default)]
    styled: bool,
    #[serde(default)]
    fading: Vec<(u32, f64)>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    seeds: Vec<crate::living::Seed>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    book: Option<crate::ecology::Book>,
    #[serde(default)]
    seen: f64,
    #[serde(default, skip_serializing_if = "plain")]
    real: f64,
    #[serde(default, skip_serializing_if = "std::collections::BTreeMap::is_empty")]
    days: std::collections::BTreeMap<i64, crate::jobs::lines::Day>,
    seed: u64,
    ticks: u64,
    came: Option<P>,
    first: bool,
    next: u32,
    rng: Rng,
    genes: Vec<Genome>, // each kind once
    all: Vec<(u32, Creature)>, // which of them, and the creature
    things: Vec<(Thing, At)>,
    patches: Vec<Patch>,
    again: Vec<(f64, u8)>,
    patch_again: Vec<(f64, u8)>,
    ready: Vec<(u8, f64)>,
    ground: Vec<(u64, (u8, f64))>,
    blocks: Vec<(usize, u8, u16)>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    piles: Vec<crate::jobs::Pile>,
    coils: Vec<Coil>,
    spots: Vec<(Spot, At, f32, f64)>,
    made: u64,
    joined: u64,
    deaths: u64,
    lost: [u64; 5],
    lost_by: Vec<[u64; 5]>,
    food: Stock,
}
pub fn map(w: &World) -> String {
    let mut genes: Vec<Genome> = vec![];
    let all = w.all.iter().map(|c| (genes.iter().rposition(|g| *g == c.g).unwrap_or_else(|| { genes.push(c.g); genes.len() - 1 }) as u32, c.clone())).collect();
    serde_json::to_string(&Map {
        v: 1, place: (w.number, w.star, w.body), section: w.section, land: w.land.clone(), ahead: w.ahead, life: 4, seeds: w.seeds.clone(), book: w.book.clone(), seen: w.seen, real: w.real, days: w.days.clone(), styled: w.styled, laid: w.laid, spell: w.sky.spell.clone(), seed: w.seed, ticks: w.ticks, came: w.came, first: w.first, next: w.next, rng: w.rng.clone(), genes, all, things: w.things.clone(),
        patches: w.patches.clone(), again: w.again.clone(), patch_again: w.patch_again.clone(), ready: w.ready.iter().map(|x| (*x.0, *x.1)).collect(), ground: w.ground.iter().map(|x| (*x.0, *x.1)).collect(),
        blocks: w.blocks.iter().map(|(c, b)| (*c, b.m, b.blows)).collect(), piles: w.piles.clone(), fading: w.fading.iter().map(|x| (*x.0, *x.1)).collect(), coils: w.coils.clone(), spots: w.spots.clone(), made: w.made, joined: w.joined, deaths: w.deaths, lost: w.lost, lost_by: w.lost_by.clone(),
        food: w.larder.stock(w.time() as f32),
    }).unwrap_or_default()
}
/// The map again, or nothing if the text does not fit this version of the game.
pub fn open(text: &str, r: &Rules) -> Option<World> {
    let m: Map = serde_json::from_str(text).ok()?;
    let genes = m.genes;
    let all: Vec<Creature> = m.all.into_iter().map(|(g, c)| Some(Creature { g: *genes.get(g as usize)?, ..c })).collect::<Option<_>>()?;
    let fits = m.v == 1 && m.place.1 < r.stars && m.place.2 < r.bodies && m.section < 18 && (m.spell.kind as usize) < r.planets.kinds.len() && (m.land.is_none() == (m.section == crate::planet::HOME) || r.systems.airless(m.place.1, m.place.2)) && m.land.as_ref().is_none_or(|l| l.fits()) && m.lost_by.len() <= r.species.len()
        && all.iter().all(|c| (c.sp as usize) < r.species.len() && c.p.iter().all(|x| x.is_finite()) && (c.space || inside(c.p))) && all.windows(2).all(|x| x[0].id < x[1].id)
        && m.things.iter().all(|x| fits(&x.0, &r.kinds) && (x.1.space || inside(x.1.p))) && m.again.iter().all(|x| (x.1 as usize) < r.kinds.base.len())
        && m.patches.iter().all(|p| (p.m as usize) < r.matter.all.len() && p.cell < N * N * D) && m.patch_again.iter().all(|x| (x.1 as usize) < r.matter.all.len())
        && m.blocks.iter().all(|b| b.0 < N * N * D && (b.1 as usize) < r.matter.all.len());
    let sound = genes.iter().all(|g| [g.nv, g.ns, g.nr].iter().all(|n| *n as usize <= MAX) && g.verb.iter().chain(&g.sense).chain(&g.rate).all(|x| *x < 64));
    if !fits || !sound { return None }
    let mut w = World::of(m.place, m.section, m.seed, m.land, m.styled, r);
    (w.ticks, w.came, w.first, w.next, w.rng) = (m.ticks, m.came, m.first, m.next, m.rng);
    // In an older map every kind lived everywhere. Those of other planets have gone; hers stay, and the kinds that were missing arrive.
    let new = if m.life == 0 { std::mem::take(&mut w.all) } else { vec![] };
    let (old, before) = (m.life == 0, m.life < 2);
    (w.all, w.things, w.patches, w.again, w.patch_again) = (all, m.things, m.patches, m.again, m.patch_again);
    (w.ready, w.ground, w.coils, w.spots) = (m.ready.into_iter().collect(), m.ground.into_iter().collect(), m.coils, m.spots);
    if before { crate::origin::since_ships(&mut w, r) }
    w.piles = m.piles.into_iter().filter(|p| (p.m as usize) < r.matter.all.len()).collect();
    w.fading = m.fading.into_iter().collect();
    (w.seen, w.real, w.days) = (m.seen, m.real, m.days);
    w.seeds = m.seeds.into_iter().filter(|s| (s.sp as usize) < r.species.len() && inside_or_space(r, s.sp, s.p)).collect();
    w.book = m.book.filter(|b| b.fits(r));
    (w.made, w.joined, w.deaths, w.lost, w.lost_by) = (m.made, m.joined, m.deaths, m.lost, m.lost_by);
    w.lost_by.resize(r.species.len(), [0; 5]);
    if old {
        w.all.retain(|c| w.cast.contains(&c.sp) || c.hers || c.friend || !c.marks.is_empty());
        w.next = w.all.iter().map(|c| c.id + 1).fold(w.next, u32::max);
        let (t, had) = (w.time(), w.all.iter().map(|c| c.sp).collect::<Vec<_>>());
        for c in new.into_iter().filter(|c| !had.contains(&c.sp)) {
            let id = w.next;
            w.next += 1;
            w.all.push(Creature { id, born: t, ready: c.ready + t, ..c });
        }
        w.say("daughter", "Some of them have moved on. There are new tracks here.".into(), 0);
    }
    if m.life < 4 {
        // Other kinds suit this land now. Those that belong to her, work or are marked stay.
        let (n, cast) = (w.all.len(), w.cast.clone());
        w.all.retain(|c| cast.contains(&c.sp) || c.hers || c.friend || !c.marks.is_empty() || c.job.is_some() || c.errand.is_some());
        if !old && w.all.len() < n { w.say("daughter", "Some of them have moved on. There are new tracks here.".into(), 0) }
    }
    for (c, m, blows) in m.blocks {
        if w.grid[c] >= ROCK { continue }
        w.blocks.insert(c, Block { m, blows, was: w.grid[c] });
        w.grid[c] = BUILT;
    }
    w.count = vec![0; r.species.len()];
    let t = w.time();
    for c in &mut w.all {
        c.g.catch_up(&r.species[c.sp as usize].base);
        // A mind that has changed since, or that an older version did not know, starts anew.
        if c.psyche.as_ref().is_none_or(|s| r.minds.get(&s.mind).is_none_or(|m| !s.fits(m))) { c.psyche = r.minds.fresh(c.sp, t) }
        if let Some((s, m)) = c.psyche.as_mut().and_then(|s| { let m = r.minds.get(&s.mind)?; Some((s, m)) }) { s.now.genome = s.drive(m, &c.g).genome }
        c.hers = false;
        // A program this version cannot read any more is dropped.
        c.job = c.job.take().filter(|j| j.fits(r) && j.load.iter().all(|x| self::fits(x, &r.kinds)));
        c.errand = c.errand.take().filter(|j| j.fits(r) && j.load.iter().all(|x| self::fits(x, &r.kinds)));
        for x in c.job.iter().chain(&c.errand).flat_map(|j| &j.load) { r.kinds.taken(x) }
        w.count[c.sp as usize] += 1;
        w.next = w.next.max(c.id + 1);
    }
    let t = w.time() as f32;
    w.larder.restore(m.food, t, 0.0);
    for x in &w.things { r.kinds.taken(&x.0) }
    w.quiet();
    (w.ahead, w.laid, w.sky) = (m.ahead, m.laid, Default::default());
    w.sky.spell = m.spell;
    crate::planet::turn(&mut w, r);
    if m.life < 4 { w.since_life(r) }
    Some(w)
}
fn inside_or_space(r: &Rules, sp: u8, p: P) -> bool { r.home[sp as usize] == 0 || inside(p) }
/// Whether a thing is one that this version of the game knows.
fn fits(x: &Thing, k: &Kinds) -> bool {
    if x.book > 0 { return x.book <= 100 && x.parts.is_empty() && x.inner.is_empty() && x.made.is_none() }
    if let Some(c) = &x.custom { return x.parts.is_empty() && x.inner.is_empty() && x.made.is_none() && c.hand.stat < crate::high::STATS.len() && (2..=4).contains(&c.level) }
    x.parts.iter().all(|p| (p.f as usize) < k.base.len()) && x.made.is_none_or(|m| (m as usize) < k.made.len()) && x.inner.iter().all(|x| fits(x, k))
        && (x.kind(k).is_some_and(|k| k.level > 2) != x.inner.is_empty()) && x.parts.is_empty() != x.inner.is_empty()
}

#[derive(Serialize)]
struct Her<'a> { v: u32, place: (u32, u8, u8), section: u8, time: f64, her: &'a Daughter }
pub fn her(w: &World) -> String {
    serde_json::to_string(&Her { v: 1, place: (w.number, w.star, w.body), section: w.section, time: w.time(), her: &w.her }).unwrap_or_default()
}

impl Sim {
    /// Keep a map ready until somebody goes there. If the place is open already, it becomes what it was.
    pub fn shelve(&mut self, text: &str) -> bool {
        let Some(w) = open(text, &self.rules) else { return false };
        let at = w.at_place();
        if let Some(l) = &w.land { self.lands.insert(at, l.clone()); }
        match self.worlds.iter().position(|w| w.at_place() == at) {
            Some(i) => {
                let mut old = std::mem::replace(&mut self.worlds[i], w);
                if old.her.here { std::mem::swap(&mut self.worlds[i].her, &mut old.her) }
            }
            None => { self.shelf.insert(at, text.into()); }
        }
        true
    }
    /// Daughter exactly as she was, in the map she was in.
    pub fn wake(&mut self, text: &str) -> Result<Value, String> {
        let v: Value = serde_json::from_str(text).map_err(|_| "it cannot be read")?;
        if v["v"] != 1 { return Err("this was saved by another version".into()) }
        // What an older version did not know yet is as it is for a new Daughter.
        let mut all = serde_json::to_value(Daughter::new(&self.rules)).map_err(|e| e.to_string())?;
        for (k, x) in v["her"].as_object().ok_or("she is not in it")? { all[k] = x.clone() }
        let mut her: Daughter = serde_json::from_value(all).map_err(|e| format!("it does not fit: {e}"))?;
        let k = &self.rules.kinds;
        her.bag.retain(|x| fits(x, k));
        her.stash.retain(|x| fits(&x.2, k));
        her.stuff.retain(|x| (x.0 as usize) < self.rules.matter.all.len());
        for x in her.bag.iter().chain(her.stash.iter().map(|x| &x.2)) { k.taken(x) }
        let part = |k: usize, most: u8| v["place"][k].as_u64().filter(|x| *x < most as u64).map(|x| x as u8).ok_or("there is no such place");
        let to = (v["place"][0].as_u64().ok_or("there is no such place")? as u32, part(1, self.rules.stars)?, part(2, self.rules.bodies)?);
        let was = self.worlds.iter().position(|w| w.her.here).ok_or("she is nowhere")?;
        let k = v["section"].as_u64().map_or(crate::planet::HOME, |x| x as u8);
        let k = if k == crate::planet::HOME || self.lands.contains_key(&(to.0, to.1, to.2, k)) { k } else { crate::planet::HOME };
        let i = self.open_at((to.0, to.1, to.2, k));
        let before = std::mem::replace(&mut self.worlds[was].her, Daughter::new(&self.rules));
        // Names and the gene are kept by themselves too, and may be newer.
        for n in before.names { if !her.names.iter().any(|x| x.what == n.what && x.place == n.place) { her.names.push(n) } }
        her.mother = her.mother.or(before.mother);
        (her.bonded, her.linked, her.here, her.began) = (before.bonded, before.linked, true, true);
        let w = &mut self.worlds[i];
        her.shift(w.time() - v["time"].as_f64().unwrap_or(w.time()));
        // The map is kept a little less often than she is: what she has with her is not on the ground as well.
        let mut ids = vec![];
        for x in &her.bag { x.ids(&mut ids) }
        w.things.retain(|x| !ids.contains(&x.0.id));
        for j in w.all.iter_mut().flat_map(|c| [c.job.as_mut(), c.errand.as_mut()]).flatten() { j.load.retain(|x| !ids.contains(&x.id)) }
        her.body = her.body.filter(|b| w.at(*b).is_some());
        if let Some(c) = her.body.and_then(|b| w.get(b)) { c.hers = true }
        if let Realm::Liminal(l) = her.realm {
            if self.rules.liminal.get(l as usize).is_none_or(|l| l.star != w.star || l.dims != her.v.len()) { (her.realm, her.p, her.orbit) = her.back.unwrap_or((Realm::Map, w.shore, 0.0)) }
        }
        if her.realm == Realm::Map && !(inside(her.p) && w.grid[cell(her.p)] < ROCK) { her.p = w.shore }
        if her.realm == Realm::Space { (her.p[0], her.p[1]) = (w.star as f32, w.body as f32) }
        w.her = her;
        crate::system::settle(w, &self.rules);
        self.settle(i);
        Ok(serde_json::json!(i))
    }
}
