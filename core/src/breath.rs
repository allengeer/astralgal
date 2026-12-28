//! Breath: who breathes where, for how long one can do without, and what a body leaves when it dies.
use crate::daughter::{Doing, Realm};
use crate::origin::Gift;
use crate::world::*;
use serde_json::{json, Value};

const UP: usize = N * N;
const BACK: f32 = 10.0; // seconds of breath that come back in one second

/// How a kind breathes. One that needs neither never runs out.
#[derive(Clone, Copy, Default)]
pub struct Lungs { pub air: bool, pub water: bool, pub seconds: f32 }
#[derive(Default)]
pub struct Breath {
    pub hers: Lungs,
    pub one: f32, // seconds in one breath
    pub kinds: Vec<Lungs>,
    pub leaves: Vec<Vec<(Gift, u16)>>, // for each species, what its body leaves
    lasts: f64,
    most: usize, // how much of that lies on a map at once
    sinks: f32,  // cells a second, and up again for one who swims
    stroke: f32, // how fast she swims, as a part of her walk
}
impl Lungs {
    fn load(v: &Value) -> Result<Lungs, String> {
        let (air, water) = match v["in"].as_str().unwrap_or("none") { "air" => (true, false), "water" => (false, true), "both" | "none" => (true, true), x => return Err(format!("nothing breathes in {x}")) };
        Ok(Lungs { air, water, seconds: v["seconds"].as_f64().unwrap_or(60.0) as f32 })
    }
    pub fn never(&self) -> bool { self.air && self.water }
}
impl Breath {
    pub fn load(species: &Value, world: &Value, guesses: &Value, kinds: &crate::things::Kinds, matter: &crate::matter::Matter) -> Result<Breath, String> {
        let list = species["species"].as_array().or(species.as_array()).ok_or("no species")?;
        let b = &world["breath"];
        let leaves = list.iter().map(|s| s["leaves"].as_object().into_iter().flatten().map(|(n, k)| {
            let gift = kinds.base.iter().position(|x| x.name.eq_ignore_ascii_case(n)).map(|f| Gift::Base(f as u8)).or(matter.find(&json!(n)).map(Gift::Stuff)).ok_or(format!("{} leaves {n}, which is nothing known", s["name"]))?;
            Ok((gift, k.as_u64().unwrap_or(1) as u16))
        }).collect::<Result<Vec<_>, String>>()).collect::<Result<_, _>>()?;
        Ok(Breath {
            hers: Lungs { air: true, water: false, seconds: b["her_seconds"].as_f64().unwrap_or(60.0) as f32 }, one: b["seconds_per_breath"].as_f64().unwrap_or(5.0) as f32,
            kinds: list.iter().map(|s| Lungs::load(&s["breath"])).collect::<Result<_, _>>()?, leaves,
            lasts: world["remains"]["last_seconds"].as_f64().unwrap_or(600.0), most: guesses["remains_most"].as_u64().unwrap_or(150) as usize, sinks: guesses["sinks_cells_per_second"].as_f64().unwrap_or(0.5) as f32, stroke: guesses["swims_part_of_walk"].as_f64().unwrap_or(0.7) as f32,
        })
    }
}

/// How she breathes now, as herself or in the body she is in.
pub fn hers(w: &World, r: &Rules) -> Lungs { w.her.body.and_then(|b| w.at(b)).map_or(r.breath.hers, |i| r.breath.kinds[w.all[i].sp as usize]) }
/// What gives her air under water: her SCUBA, or her suit where she wears it.
pub fn geared(w: &World, r: &Rules) -> bool { w.her.body.is_none() && (w.her.bag.iter().any(|x| r.crafts.scuba(x)) || (w.airless && crate::system::suited(w, r))) }

impl World {
    /// Whether the head is under water here. What lives in the sea comes up for air a cell deeper than she does.
    pub fn under(&self, p: P, above: usize) -> bool { let c = cell(p); (0..=above).all(|k| c >= k * UP && self.watery(c - k * UP)) }
    /// Whether a creature that has to breathe air, and does not live in the sea, would have to dive for this.
    pub fn too_deep(&self, r: &Rules, i: usize, to: At) -> bool {
        let sp = self.all[i].sp as usize;
        !to.space && !r.breath.kinds[sp].water && !matches!(r.home[sp], 6 | 7) && inside(to.p) && self.under(to.p, 2)
    }
    /// A creature breathes, or holds its breath. Where it must go now for air or water, if it is running out.
    pub fn breathe(&mut self, r: &Rules, i: usize, dt: f32) -> Option<At> {
        let c = &self.all[i];
        let l = r.breath.kinds[c.sp as usize];
        if l.never() || c.hers || c.space || !inside(c.p) { return None }
        let (p, wet) = (c.p, self.watery(cell(c.p)));
        if if wet { l.water || !self.under(p, 2) } else { l.air } { self.all[i].spent = 0.0; return None }
        self.all[i].spent += dt;
        let spent = self.all[i].spent;
        if spent >= l.seconds {
            self.all[i].iron = 1;
            self.hurt(r, i, DROWNED);
            if self.all[i].iron > 0 { self.all[i].spent = 0.0 }
            return None;
        }
        if spent < 0.6 * l.seconds { return None }
        if !wet { return Some(At { space: false, p: self.all[i].left }) }
        let mut c = cell(p);
        while self.under(center(c), 2) { c -= UP }
        Some(At { space: false, p: [p[0], p[1], center(c)[2]] })
    }
    /// A body leaves what it was made of. It fades after a while, and the oldest goes first when there is too much.
    pub fn left_by(&mut self, r: &Rules, i: usize) {
        let (at, sp) = (self.all[i].at(), self.all[i].sp as usize);
        let gone = self.time() + r.breath.lasts;
        for &(g, n) in &r.breath.leaves[sp] {
            match g {
                Gift::Stuff(m) => crate::jobs::fading(self, m, n, at, gone),
                Gift::Base(f) => for _ in 0..n { let x = r.kinds.fresh(f); self.fading.insert(x.id, gone); self.things.push((x, at)) }
            }
        }
    }
    /// Once a second.
    pub fn fade(&mut self, r: &Rules) {
        let (t, most) = (self.time(), r.breath.most);
        let last = |mut v: Vec<f64>| if v.len() > most { v.sort_by(|a, b| b.total_cmp(a)); v[most] } else { t };
        let old = last(self.piles.iter().filter(|p| p.gone > 0.0).map(|p| p.gone).collect()).max(t);
        self.piles.retain(|p| p.gone == 0.0 || p.gone > old);
        let here: std::collections::BTreeSet<u32> = self.things.iter().map(|x| x.0.id).filter(|x| self.fading.contains_key(x)).collect();
        self.fading.retain(|id, _| here.contains(id)); // somebody took it, so it stays
        let old = last(self.fading.values().copied().collect()).max(t);
        let faded = &self.fading;
        self.things.retain(|x| faded.get(&x.0.id).is_none_or(|g| *g > old));
        self.fading.retain(|_, g| *g > old);
    }
}

/// Her breath and her weight in water, once a tick.
pub fn tick(w: &mut World, r: &Rules, dt: f32) {
    if w.her.realm != Realm::Map || w.her.worn.is_some() || !inside(w.her.p) { w.her.spent = 0.0; return }
    let (l, p) = (hers(w, r), w.her.p);
    let c = cell(p);
    let wet = w.watery(c);
    let short = if wet { !l.water && w.under(p, 1) } else { !l.air };
    let me = w.her.body.and_then(|b| w.at(b));
    // Where she can breathe and stand is where she comes back to.
    if !short && w.ticks % 16 == 0 && w.her.fall == 0.0 && (l.water || (!wet && w.rests(c, true))) { w.her.dry = Some(crate::things::stand(w)) }
    if !short || geared(w, r) { w.her.spent = (w.her.spent - BACK * dt).max(0.0) } else {
        w.her.spent += dt;
        if w.her.spent >= l.seconds { return out(w, r) }
    }
    swim(w, r, dt);
    if w.her.body.is_none() { return }
    let idle = w.her.drive == [0.0; 3] && matches!(w.her.now, None | Some(Doing::Until(..))) && w.her.fall == 0.0;
    if wet && idle && !l.water && !w.legs(r, me).flies && !(w.her.law.rock && w.grid[c] >= ROCK) {
        let floor = c + UP >= w.grid.len() || !w.watery(c + UP);
        let z = p[2] + r.breath.sinks * dt;
        w.her.p[2] = if floor { z.min(center(c)[2]).max(p[2]) } else { z };
        if let Some(i) = me { w.all[i].p = w.her.p }
    }
}
/// Whether there is nothing but water under her, and she cannot swim.
pub fn sinking(w: &World, legs: crate::weight::Legs) -> bool { let c = cell(w.her.p); legs.sinks && w.watery(c) && w.bottom(c, legs) != c }
/// How fast she goes here, as a part of her walk.
pub fn stroke(w: &World, r: &Rules) -> f32 {
    let legs = w.legs(r, None);
    if w.her.body.is_none() && !legs.sinks && !legs.flies && w.deep(cell(w.her.p)) { r.breath.stroke } else { 1.0 }
}
/// With one breath she cannot go everywhere: down there, and up again.
pub fn reach(w: &World, r: &Rules, path: &[usize]) -> Result<(), String> {
    if w.her.body.is_some() || !w.her.bred.swims || geared(w, r) { return Ok(()) }
    let (mut run, mut most, mut low) = (0.0f32, 0.0f32, 0);
    for &c in path.iter().rev() {
        if w.watery(c) && w.watery(c - UP) { run += 1.0; low = c } else { run = 0.0 }
        // A way that ends down there has to leave her enough to come up.
        most = most.max(run);
    }
    let mut up = 0.0;
    if run > 0.0 { while w.watery(low - UP) { low -= UP; up += 1.0 } }
    let speed = w.her.going(w.time()) * r.guess("her_cells_per_speed") * r.breath.stroke;
    if most.max(run + up) / speed.max(0.1) > r.breath.hers.seconds - r.breath.one - w.her.spent { Err("it is too far under water for one breath; with SCUBA she could go there".into()) } else { Ok(()) }
}
/// In water as herself: she sinks to the floor until she has learned to swim, and then she floats.
fn swim(w: &mut World, r: &Rules, dt: f32) {
    let (p, legs) = (w.her.p, w.legs(r, None));
    let c = cell(p);
    if w.her.body.is_some() || !w.watery(c) || legs.flies || w.her.fall != 0.0 || (w.her.law.rock && w.grid[c] >= ROCK) { w.her.for_air = false; return }
    if legs.sinks {
        // At work she holds on to the rock.
        let works = !matches!(w.her.now, None | Some(Doing::Move { .. } | Doing::Until(..)));
        if w.her.holds || (works && w.holdable(c)) || matches!(w.her.now, Some(Doing::Jump { .. })) { return }
        let floor = w.bottom(c, legs) == c;
        let z = p[2] + r.breath.sinks * dt;
        w.her.p[2] = if floor { z.min(center(c)[2]).max(p[2]) } else { z };
        return;
    }
    let (under, gear) = (w.under(p, 1), geared(w, r));
    // Seconds from here to the surface, with a little to spare.
    let speed = w.her.going(w.time()) * r.guess("her_cells_per_speed") * r.breath.stroke;
    let (mut top, mut n) = (c, 0.0);
    while w.watery(top - UP) { top -= UP; n += 1.0 }
    let left = r.breath.hers.seconds - w.her.spent;
    if under && !gear && !w.her.for_air && w.her.drive[2] <= 0.0 && left <= (3.0 * r.breath.one).max(n / speed.max(0.1) + r.breath.one) {
        w.her.for_air = true;
        if !matches!(w.her.now, None | Some(Doing::Move { .. } | Doing::Until(..))) { w.her.fail("She had to go up to breathe.") }
    }
    if w.her.for_air && (gear || w.her.drive[2] > 0.0 || (!under && w.her.spent == 0.0)) {
        w.her.for_air = false;
        // On with what she was doing, from here.
        if let Some(Doing::Move { end, .. }) = w.her.now {
            match crate::daughter::route(w, r, end) {
                Some(new) => if let Some(Doing::Move { path, .. }) = &mut w.her.now { *path = new },
                None => w.her.fail("There is no way on from here."),
            }
        }
    }
    let idle = w.her.drive == [0.0; 3] && matches!(w.her.now, None | Some(Doing::Until(..)));
    // Just under the surface she comes up while the keys move her along too, as when she wades in from the shore.
    let near = w.her.now.is_none() && w.her.drive[2] == 0.0 && p[2] < center(top)[2] + 1.2;
    let rise = if w.her.for_air { speed } else if (idle || near) && !gear { r.breath.sinks } else { return };
    // Up until her head is out, and there she floats.
    let mid = center(top)[2];
    if p[2] > mid { w.her.p[2] = (p[2] - rise * dt).max(mid) }
}
/// Her breath is gone: she is back where she could last breathe and stand, with all she carries.
fn out(w: &mut World, r: &Rules) {
    let body = w.her.body;
    if let Some(i) = body.and_then(|b| w.at(b)) {
        w.all[i].iron = 1;
        w.her.boosts.retain(|b| b.what != "revive");
        w.hurt(r, i, DROWNED);
        w.her.body = None;
    }
    let here = (w.number, w.star, w.body);
    match w.her.dry.take().filter(|s| s.place == here && s.realm == Realm::Map) { Some(s) => crate::things::go(w, s), None => w.her.p = w.shore }
    (w.her.spent, w.her.fall, w.her.drive, w.her.gasped) = (0.0, 0.0, [0.0; 3], w.time());
    let text = if body.is_some() { "The body she was in ran out of breath and died. She is herself again, back where it went in." } else { "She ran out of breath, and is back where she went into the water. She still has everything she carried." };
    w.her.results.push(json!({"ok": false, "text": text}));
    w.her.plan.clear();
    w.her.now = None;
    w.say("daughter", text.into(), 0);
}
/// For the page and for LOOK.
pub fn show(w: &World, r: &Rules) -> Value {
    if w.her.realm != Realm::Map || w.her.worn.is_some() || !inside(w.her.p) { return Value::Null }
    let (l, one) = (hers(w, r), r.breath.one);
    let under = w.under(w.her.p, 1);
    if l.never() { return json!({"under_water": under, "needs_none": true}) }
    let gear = geared(w, r);
    json!({"under_water": under, "breaths": ((l.seconds - w.her.spent) / one).ceil().max(0.0), "of": (l.seconds / one).round(), "floating": !under && w.deep(cell(w.her.p)), "can_swim": w.her.bred.swims || w.her.body.is_some(), "going_up_for_air": w.her.for_air, "breathes": if l.air { "air" } else { "water" }, "scuba": gear, "counting_down": !gear && w.her.spent > 0.0 && if w.watery(cell(w.her.p)) { !l.water && under } else { !l.air }})
}
