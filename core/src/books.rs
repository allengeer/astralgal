//! The 100 books: where they lie, and what reading asks of her. Their text stays with the page.

use crate::daughter::*;
use crate::genetics::Rng;
use crate::things::Thing;
use crate::world::*;
use serde_json::{json, Value};

pub const HERS: u8 = 100; // the one she can write in
const PAGE: f64 = 20.0; // seconds for a page

/// How far she is in a book.
#[derive(Clone, Default, serde::Serialize, serde::Deserialize)]
pub struct Shelf {
    pub name: String,
    pub read: u16,
    pub of: u16,
    pub done: bool,
    #[serde(default)]
    pub held: bool, // she took it to heart
    #[serde(default)]
    pub fixed: String, // why she cannot let it go yet, or not take it, or nothing
}

fn volume(r: &Rules, b: &Value) -> Option<Thing> {
    let n = b["n"].as_u64().filter(|n| (1..=100).contains(n))? as u8;
    Some(Thing { parts: vec![], name: b["name"].as_str()?.into(), what: b["what"].as_str().unwrap_or("").into(), attributes: b["attributes"].clone(), book: n, ..r.kinds.fresh(0) })
}
/// Put the books of this map, or of the Liminal space she is in, where they lie. It happens once for each.
/// "roll" (0 to 1) picks the cell among all that fit, so one seed always gives the same places.
pub fn lay(w: &mut World, r: &Rules, q: &Value) -> Result<Value, String> {
    let books = q["books"].as_array().ok_or("no books")?;
    if let Some(name) = q["space"].as_str() {
        let k = r.liminal.iter().position(|l| l.star == w.star && l.name == name).ok_or("there is no such space")?;
        let dims = r.liminal[k].dims;
        if w.her.laid.contains(&(k as u8)) { return Ok(json!(0)) }
        w.her.laid.push(k as u8);
        for b in books {
            let mut d = Rng::new((b["roll"].as_f64().unwrap_or(0.0) * 1e9) as u64);
            if let Some(t) = volume(r, b) { w.her.stash.push((k as u8, (0..dims).map(|_| d.below(64) as f32).collect(), t)) }
        }
        return Ok(json!(books.len()));
    }
    if w.laid { return Ok(json!(0)) }
    w.laid = true;
    let mut n = 0;
    for b in books {
        let (Some(t), roll) = (volume(r, b), b["roll"].as_f64().unwrap_or(0.0).clamp(0.0, 0.999_999)) else { continue };
        let at = match b["where"].as_str().unwrap_or("") {
            "Space" => At { space: true, p: [w.star as f32, w.body as f32, (2.0 + roll * 38.0) as f32] },
            "tower" => { let Some(m) = w.mark else { continue }; At { space: false, p: m.1 } }
            name => {
                let list: Vec<usize> = spots(w, name);
                if list.is_empty() { continue }
                At { space: false, p: center(list[(roll * list.len() as f64) as usize]) }
            }
        };
        w.things.push((t, at));
        n += 1;
    }
    Ok(json!(n))
}
/// The open cells of a kind of place where a book can lie.
fn spots(w: &World, name: &str) -> Vec<usize> {
    let zone = ZONES.iter().position(|z| *z == name).map(|z| z as u8);
    let beside = |c: usize, solid: u8| {
        let (x, y) = (c % N, c / N % N);
        (x > 0 && w.grid[c - 1] == solid) || (x + 1 < N && w.grid[c + 1] == solid) || (y > 0 && w.grid[c - N] == solid) || (y + 1 < N && w.grid[c + N] == solid)
    };
    let mut v: Vec<usize> = (0..w.grid.len()).filter(|&c| w.grid[c] < ROCK && match name {
        "Mountain" => w.grid[c] == 2 && beside(c, ROCK),
        "Portal" => beside(c, PORTAL),
        _ => zone == Some(w.grid[c]),
    }).collect();
    // Without a mountain or a portal here, dry land will do.
    if v.is_empty() && zone.is_none() { v = spots(w, "Land") }
    v
}
pub fn read(w: &mut World, r: &Rules, s: &Value, t: f64) -> Result<Doing, String> {
    let k = if s["item"].is_null() { w.her.bag.iter().position(|x| x.book > 0).ok_or("she carries no book")? } else { crate::things::carried(w, r, &s["item"])? };
    let b = &w.her.bag[k];
    if b.book == 0 { return Err(format!("the {} is not a book", b.title(&r.kinds))) }
    let again = s["again"] == true;
    if !again && w.her.shelf.get(&b.book).is_some_and(|x| x.read >= x.of && x.of > 0) { return Err(format!("she has read {} to its last page. With \"again\": true she starts it over", b.name)) }
    Ok(Doing::Read { book: b.book, aloud: s["aloud"] == true || s["do"] != "read", again, at: t + PAGE })
}
/// She takes a book she has finished to heart, or lets one go. It costs nothing, and she stands still for it.
pub fn heart(w: &World, s: &Value, t: f64, take: bool) -> Result<Doing, String> {
    let name = s["book"].as_str().or(s["item"].as_str()).unwrap_or("").trim();
    let carried = s["book"].as_u64().or(s["item"].as_u64()).and_then(|id| w.her.bag.iter().find(|x| x.id as u64 == id)).map(|x| x.book);
    let (n, b) = w.her.shelf.iter().find(|(n, b)| b.name.eq_ignore_ascii_case(name) || carried == Some(**n)).ok_or("she has not read a book of that name")?;
    if take {
        if b.held { return Err(format!("{} is with her already", b.name)) }
        if !b.done { return Err(format!("she has not read {} to its last page", b.name)) }
        let has = w.her.shelf.values().filter(|b| b.held).count();
        if has >= w.her.room as usize { return Err(format!("she has room for {} stories, and all of it is taken", w.her.room)) }
    } else if !b.held { return Err(format!("{} is not one of her stories", b.name)) }
    if !b.fixed.is_empty() { return Err(b.fixed.clone()) }
    Ok(Doing::Heart { book: *n, take, belief: s["belief"].as_str().unwrap_or("").chars().take(200).collect(), at: t + 10.0 })
}
pub fn hearted(h: &mut Daughter, book: u8, take: bool, belief: &str) -> (String, Value) {
    let b = h.shelf.entry(book).or_default();
    b.held = take;
    if take { (format!("She took {} to heart.", b.name), json!({"heart": book, "belief": belief})) } else { (format!("She let {} go. Its notes stay with her.", b.name), json!({"let_go": book})) }
}
pub fn turned(h: &Daughter, book: u8, aloud: bool, again: bool) -> (String, Value) {
    let name = h.bag.iter().find(|x| x.book == book).map_or("the book", |x| x.name.as_str());
    (format!("She read a page of {name}."), json!({"read": book, "aloud": aloud, "again": again}))
}
pub fn pen(w: &World, s: &Value, t: f64) -> Result<Doing, String> {
    if !w.her.bag.iter().any(|x| x.book == HERS) { return Err("she can write only in The Hundredth Book, and she does not carry it".into()) }
    let text = s["text"].as_str().unwrap_or("").trim();
    let n = text.split_whitespace().count();
    if n == 0 { return Err("it needs the text to write".into()) }
    if n > 150 || text.len() > 2000 { return Err(format!("a page holds 150 words at most, and this has {n}")) }
    if w.her.shelf.get(&HERS).is_some_and(|x| x.of >= 100) { return Err("The Hundredth Book is full".into()) }
    Ok(Doing::Pen { text: text.into(), at: t + PAGE })
}
