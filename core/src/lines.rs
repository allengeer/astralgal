//! Lines: programs that are repeated until they are stopped. Where nobody is looking, on another map or while the page is
//! closed, their rounds are counted by real days and not acted out. Only a line that has done a whole round before her
//! eyes is counted, since only then is it certain that it can get to everything it needs.
use super::*;
use std::collections::BTreeMap;

pub const ROUND: f64 = 7200.0; // real seconds of one round: 12 rounds a day
const DAY: i64 = 12; // rounds in it
const LONGEST: f64 = 200.0; // days: no more than this is counted at once
const LIVE: f64 = 180.0; // seconds between two looks at a map that is being acted out
const HEAP: usize = 64; // single things of a kind in one place; more would only be in the way
const BUILT: usize = 300; // the same for what was built from them
const STORE: f32 = 3.0; // cells round a named place that count as its store
const BOOKS: f32 = 8.0;
pub const FIRST: usize = 4; // lines she can have, and one more for each room for a story

#[derive(Default)]
struct Yield { got: BTreeMap<String, u32>, used: BTreeMap<String, u32>, stopped: Option<String>, handed: Option<String>, rounds: u64 }

/// What the lines of one map did on one real day, and how the place of her great work stood at its end.
#[derive(Clone, Default, Serialize, Deserialize)]
#[serde(default)]
pub struct Day {
    pub made: BTreeMap<String, u32>,
    #[serde(skip_serializing_if = "BTreeMap::is_empty")]
    pub rounds: BTreeMap<u32, u16>,
    pub hunger: u16,
    pub over: bool, // the day has ended, and what follows is known
    pub lines: u8,
    pub kinds: u8,
    pub least: u16, // rounds of the line that did fewest
    pub plants: Option<u8>, // of those the workers eat, the scarcest, in hundredths of its room
    #[serde(skip_serializing_if = "BTreeMap::is_empty")]
    pub store: BTreeMap<String, [u32; 2]>, // how many there are, and how many of them lines brought
    pub short: bool, // there was too little for what the day used up
    pub stands: bool,
    pub books: u8,
    pub begun: bool,
}
impl Day {
    pub fn add(&mut self, name: &str) { *self.made.entry(name.into()).or_default() += 1 }
}
/// Where a great work stands, and what the page asks about it.
#[derive(Clone, Default, Deserialize)]
#[serde(default)]
pub struct Site {
    pub place: (u32, u8, u8, u8),
    pub p: P,
    pub begun: bool,
    pub begin: BTreeMap<String, u32>, // brought by lines
    pub uses: BTreeMap<String, u32>, // each day, once it has begun
    pub stands: Option<String>,
    pub books: u8,
}
impl World {
    pub fn today(&mut self) -> &mut Day { let d = (self.real / 86400.0).floor() as i64; self.days.entry(d).or_default() }
}

impl Job {
    pub fn line(&self) -> bool { self.rounds == 0 }
}
pub fn count(w: &World) -> usize { w.all.iter().filter(|c| c.job.as_ref().is_some_and(|j| j.line())).count() }
/// The same for a map that is kept as text.
pub fn count_in(text: &str) -> usize { text.matches("\"rounds\":0,").count() }

/// Another grown one of its kind goes on with the line, if there is one that is free.
pub(super) fn heir(w: &World, i: usize) -> Option<usize> {
    let c = &w.all[i];
    (0..w.all.len()).filter(|&k| { let o = &w.all[k]; k != i && o.sp == c.sp && !o.space && o.iron > 0 && !o.hers && o.job.is_none() && o.errand.is_none() && w.grown(o) })
        .min_by(|&a, &b| line(w.all[a].p, c.p).total_cmp(&line(w.all[b].p, c.p)))
}
/// Hands the line on. Gives back who has it now.
pub(super) fn hand_on(w: &mut World, i: usize, t: f64) -> Option<u32> {
    if !w.all[i].job.as_ref().is_some_and(|j| j.line() && j.proved) { return None }
    let k = heir(w, i)?;
    let mut j = w.all[i].job.take()?;
    (j.at, j.tired, j.worked, j.rest) = (0, false, false, 0.0);
    begin(&mut j, t);
    w.all[k].job = Some(j);
    Some(w.all[k].id)
}

fn feeds(w: &World, r: &Rules, sp: u8) -> bool {
    let d = &r.energy.diets[sp as usize];
    d.light > 0.0 || d.foods.iter().any(|&f| r.energy.foods[f as usize].kind != crate::energy::Kind::Remains) || r.eats[sp as usize].iter().any(|&e| w.count[e as usize] > 0)
}
/// Where a job's loads go. What moves about is not followed: a line that serves another one brings things to where that one works.
fn end(w: &World, a: &Aim, j: &Job, i: usize) -> P {
    if let Some(k) = whom(w, a, i) { if let Some(o) = &w.all[k].job { return o.start } }
    if *a == Aim::Daughter && !w.her.here { return j.start }
    where_is(w, a, j, i).unwrap_or(j.start)
}
fn single(x: &Thing, f: u8) -> bool { x.parts.len() == 1 && x.parts[0].f == f && x.made.is_none() && x.book == 0 && x.custom.is_none() }
fn lay(w: &mut World, j: &mut Job, p: P) {
    let at = At { space: false, p };
    for (m, n) in std::mem::take(&mut j.stuff) { pile_by(w, m, n, at, true) }
    for mut x in std::mem::take(&mut j.load) {
        let near = |w: &World, f: &dyn Fn(&Thing) -> bool| w.things.iter().filter(|o| f(&o.0) && dist(o.1, at) <= REACH).count();
        let many = if x.made.is_some() { near(w, &|o| o.made == x.made) >= BUILT } else { x.parts.len() == 1 && near(w, &|o| single(o, x.parts[0].f)) >= HEAP };
        x.by_line = true;
        if !many { w.things.push((x, at)) }
    }
}
/// What the map can give in one round, in portions.
fn supply(w: &World, r: &Rules, item: Item) -> u32 {
    let from = sources(w, r, item, f64::INFINITY, u32::MAX).iter().filter(|s| !matches!(s.1, Source::Lying(_))).count() as u32;
    match item {
        Item::Base(_) => if from > 0 { (ROUND / r.origins.again) as u32 } else { 1 },
        Item::Stuff(_) => (from * r.matter.per_cell as u32).saturating_mul((ROUND / r.matter.rests) as u32),
    }
}
fn key(i: Item) -> (bool, u8) { match i { Item::Base(f) => (false, f), Item::Stuff(m) => (true, m) } }

/// One round of one line.
fn round(w: &mut World, r: &Rules, i: usize, j: &mut Job, left: &mut BTreeMap<(bool, u8), u32>, y: &mut Yield) {
    let most = load_of(w, r, i).max(1);
    let add = |y: &mut Yield, name: &str, n: u32| if n > 0 { *y.got.entry(name.into()).or_default() += n };
    for k in 0..j.steps.len() {
        j.at = k;
        let here = { let h = j.home(); end(w, &h, j, i) };
        let at = At { space: false, p: here };
        match j.steps[k].clone() {
            Step::Collect { item, n } => {
                if j.weight() >= most { lay(w, j, here) }
                let have = left.entry(key(item)).or_insert(0);
                let n = (n.min(most - j.weight()) as u32).min(*have);
                *have -= n;
                match item { Item::Stuff(m) => if n > 0 { j.add(m, n as u16) }, Item::Base(f) => for _ in 0..n { j.load.push(r.kinds.fresh(f)) } }
                add(y, &named(r, &What::Item(item)), n);
            }
            Step::Refine { m, n } => {
                let k = &r.matter.all[m as usize];
                let mut made = 0;
                while made < n && k.needs.iter().all(|x| at_hand(w, j, x.0, at) >= x.1) {
                    for &(x, c) in &k.needs { use_up(w, j, x, c, at); *y.used.entry(r.matter.all[x as usize].name.clone()).or_default() += c as u32 }
                    keep(w, r, i, j, m, at);
                    made += 1;
                }
                add(y, &k.name, made as u32);
            }
            Step::Join { made } => {
                let k = &r.kinds.made[made as usize];
                let mut ids: Vec<u32> = vec![];
                for &f in &k.parts {
                    let one = |x: &Thing| single(x, f) && !ids.contains(&x.id);
                    match j.load.iter().find(|x| one(x)).or(w.things.iter().filter(|x| dist(at, x.1) <= SPREAD).map(|x| &x.0).find(|x| one(x))) { Some(x) => ids.push(x.id), None => break }
                }
                if ids.len() < k.parts.len() || w.things.iter().filter(|x| x.0.made == Some(made) && dist(at, x.1) <= REACH).count() >= BUILT { continue }
                let mut parts = vec![];
                for id in ids {
                    let x = match j.load.iter().position(|x| x.id == id) { Some(k) => j.load.remove(k), None => { let k = w.things.iter().position(|x| x.0.id == id).unwrap(); let mut x = w.things.remove(k).0; crate::origin::taken(w, r, &mut x); x } };
                    parts.extend(x.parts);
                }
                j.load.push(Thing { parts, made: Some(made), by_line: true, ..r.kinds.fresh(0) });
                add(y, &k.name, 1);
            }
            Step::Transfer { item, n, from, to } => {
                let there = end(w, &to, j, i);
                let Some(from) = from else { lay(w, j, there); continue };
                if from == Aim::Daughter { continue }
                let start = At { space: false, p: end(w, &from, j, i) };
                if line(start.p, there) <= 2.0 * REACH { continue }
                if j.weight() >= most { lay(w, j, there) }
                let most = if n == 0 { most } else { most.min(j.weight() + n) };
                while j.weight() < most {
                    let base = |x: &Thing| match item { None => true, Some(Item::Base(f)) => single(x, f), Some(Item::Stuff(_)) => false };
                    let stuff = |m: u8| match item { None => true, Some(Item::Stuff(x)) => x == m, Some(Item::Base(_)) => false };
                    if let Some(k) = w.things.iter().position(|x| !x.0.wild && dist(start, x.1) <= SPREAD && base(&x.0)) { j.load.push(w.things.remove(k).0); continue }
                    let Some(k) = w.piles.iter().position(|x| x.gone == 0.0 && dist(start, x.at) <= SPREAD && stuff(x.m)) else { break };
                    j.add(w.piles[k].m, 1);
                    w.piles[k].n -= 1;
                    if w.piles[k].n == 0 { w.piles.remove(k); }
                }
                lay(w, j, there);
            }
            Step::Return { to } => { let p = end(w, &to, j, i); lay(w, j, p) }
            // A wall is built once and while she looks on; to scout, follow and look for something brings nothing.
            Step::Scout { .. } | Step::Build { .. } | Step::Follow { .. } | Step::Look { .. } => {}
        }
    }
    if j.weight() > 0 { let p = j.start; lay(w, j, p) }
    j.at = 0;
}

/// So many rounds of every line on this map, one after the other, so that what one brings the next can use.
pub fn count_up(w: &mut World, r: &Rules, (from, to): (i64, i64), site: &mut Option<Site>) -> Vec<Value> {
    let t = w.time();
    let mut at_work: Vec<(u32, Yield)> = w.all.iter().filter(|c| !c.hers && c.job.as_ref().is_some_and(|j| j.line())).map(|c| (c.id, Yield::default())).collect();
    let mut full: BTreeMap<(bool, u8), u32> = BTreeMap::new();
    for c in &w.all { if let Some(j) = &c.job { for s in &j.steps { if let Step::Collect { item, .. } = s { full.entry(key(*item)).or_insert(0); } } } }
    for (k, n) in full.iter_mut() { *n = supply(w, r, if k.0 { Item::Stuff(k.1) } else { Item::Base(k.1) }) }
    for (id, _) in &at_work {
        let i = w.at(*id).unwrap();
        let mut j = w.all[i].job.take().unwrap();
        // What it was carrying when she left gets to where it belongs.
        if j.proved { let h = { let h = j.home(); end(w, &h, &j, i) }; lay(w, &mut j, h); j.at = 0; (j.tired, j.rest) = (false, 0.0); begin(&mut j, t) }
        w.all[i].job = Some(j);
    }
    for n in from + 1..=to {
        let day = (n - 1).div_euclid(DAY);
        let mut left = full.clone();
        for (id, y) in &mut at_work {
            let Some(i) = w.at(*id).filter(|&i| w.all[i].job.as_ref().is_some_and(|j| j.proved)) else { continue };
            let mut j = w.all[i].job.take().unwrap();
            let had = y.got.clone();
            round(w, r, i, &mut j, &mut left, y);
            let d = w.days.entry(day).or_default();
            for (k, n) in &y.got { let more = n - had.get(k).unwrap_or(&0); if more > 0 { *d.made.entry(k.clone()).or_default() += more } }
            *d.rounds.entry(*id).or_default() += 1;
            (y.rounds, j.round) = (y.rounds + 1, j.round.saturating_add(1));
            w.all[i].job = Some(j);
            if n.rem_euclid(DAY) > 0 || feeds(w, r, w.all[i].sp) { continue }
            // Nothing it eats lives here any more.
            w.days.entry(day).or_default().hunger += 1;
            w.all[i].iron = w.all[i].iron.saturating_sub(1);
            if w.all[i].iron > 0 { continue }
            let name = title(w, r, i);
            let next = hand_on(w, i, t);
            w.leave(*id);
            match next { Some(k) => { y.handed = Some(name); *id = k } None => y.stopped = Some(format!("{name} died of hunger, and no other of its kind could go on")) }
        }
        if n.rem_euclid(DAY) == 0 { close(w, r, day, site) }
    }
    at_work.into_iter().map(|(id, y)| {
        let i = w.at(id);
        json!({"id": id, "species": i.map(|i| &r.species[w.all[i].sp as usize].name), "rounds": y.rounds, "made": y.got, "used": y.used, "stopped": y.stopped, "took_over_from": y.handed,
            "waits": i.is_some_and(|i| w.all[i].job.as_ref().is_some_and(|j| !j.proved)), "steps": i.and_then(|i| w.all[i].job.as_ref()).map(|j| j.steps.iter().map(|s| words(w, r, s)).collect::<Vec<_>>())})
    }).collect()
}
/// A real day ends: the work takes what it uses up, and how things stand is written down.
pub fn close(w: &mut World, r: &Rules, day: i64, site: &mut Option<Site>) {
    let at_work: Vec<(u32, u8)> = w.all.iter().filter(|c| c.job.as_ref().is_some_and(|j| j.line())).map(|c| (c.id, c.sp)).collect();
    let mut d = w.days.remove(&day).unwrap_or_default();
    d.over = true;
    d.lines = at_work.len() as u8;
    d.kinds = at_work.iter().map(|x| x.1).collect::<std::collections::BTreeSet<_>>().len() as u8;
    d.least = at_work.iter().map(|x| d.rounds.get(&x.0).copied().unwrap_or(0)).min().unwrap_or(0);
    let eaten = at_work.iter().flat_map(|x| &r.eats[x.1 as usize]).filter(|&&e| r.living.lives[e as usize].plant && w.cast.contains(&e));
    d.plants = eaten.map(|&e| (w.count[e as usize] * 100 / r.living.lives[e as usize].room.max(1)).min(100) as u8).min();
    if let Some(s) = site.as_mut().filter(|s| s.place == w.at_place()) {
        if s.begun { for (name, &n) in &s.uses { if use_from(w, r, s.p, name, n) < n { d.short = true } } }
        for name in s.begin.keys().chain(s.uses.keys()) { d.store.insert(name.clone(), stock(w, r, s.p, name)); }
        d.stands = s.stands.as_ref().is_none_or(|n| w.things.iter().any(|x| near(s.p, x.1, STORE) && x.0.title(&r.kinds) == n && honest(&x.0)));
        d.books = w.things.iter().filter(|x| x.0.book > 0 && near(s.p, x.1, BOOKS)).map(|x| x.0.book).collect::<std::collections::BTreeSet<_>>().len() as u8;
        s.begun |= d.stands && d.books >= s.books && s.begin.iter().all(|(k, n)| d.store[k][1] >= *n);
        d.begun = s.begun;
    }
    w.days.insert(day, d);
    while w.days.len() > LONGEST as usize + 10 { w.days.pop_first(); }
}
fn near(p: P, at: At, far: f32) -> bool { !at.space && line(p, at.p) <= far }
/// Whether all that is of the second level in it was built by lines.
fn honest(x: &Thing) -> bool { if x.inner.is_empty() { x.by_line } else { x.inner.iter().all(honest) } }
fn stock(w: &World, r: &Rules, p: P, name: &str) -> [u32; 2] {
    if let Some(m) = r.matter.find(&json!(name)) {
        return w.piles.iter().filter(|x| x.m == m && x.gone == 0.0 && near(p, x.at, STORE)).fold([0, 0], |a, x| [a[0] + x.n as u32, a[1] + x.l.min(x.n) as u32]);
    }
    w.things.iter().filter(|x| near(p, x.1, STORE) && x.0.title(&r.kinds) == name).fold([0, 0], |a, x| [a[0] + 1, a[1] + x.0.by_line as u32])
}
fn use_from(w: &mut World, r: &Rules, p: P, name: &str, n: u32) -> u32 {
    let mut left = n;
    if let Some(m) = r.matter.find(&json!(name)) {
        for x in w.piles.iter_mut().filter(|x| x.m == m && x.gone == 0.0 && near(p, x.at, STORE)) { let k = left.min(x.n as u32); x.n -= k as u16; x.l = x.l.min(x.n); left -= k }
        w.piles.retain(|x| x.n > 0);
    } else {
        w.things.retain(|x| { let one = left > 0 && near(p, x.1, STORE) && x.0.title(&r.kinds) == name; if one { left -= 1 } !one });
    }
    n - left
}
/// Which rounds are due on this map at this real time, in seconds: the last one done, and the last one due. Rounds begin at
/// the same moments everywhere. `live`: it has been acted out since the last look.
pub fn due(w: &mut World, r: &Rules, now: f64, live: bool, site: &mut Option<Site>) -> (i64, i64) {
    let nth = |t: f64| (t / ROUND).floor() as i64;
    let to = nth(now);
    if w.real <= 0.0 || w.real > now { w.real = now; return (to, to) }
    let (was, day) = (w.real, |t: f64| (t / 86400.0).floor() as i64);
    if live && now - was < LIVE {
        if day(now) > day(was) && (count(w) > 0 || site.as_ref().is_some_and(|s| s.place == w.at_place())) { close(w, r, day(was), site) }
        w.real = now;
        return (to, to);
    }
    let from = nth(was).max(to - LONGEST as i64 * DAY);
    if live || from < to { w.real = if live { now } else { to as f64 * ROUND } }
    (from, to)
}
