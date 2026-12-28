//! The books: laid once, taken, read, written in, kept.
use astralgal::Sim;
use serde_json::{json, Value};

fn data(name: &str) -> Value { serde_json::from_str(&std::fs::read_to_string(format!("../data/{name}.json")).unwrap()).unwrap() }
fn sim() -> Sim {
    let mut s = Sim::new(&data("species"), &data("world"), &data("guesses"), &data("entities")).unwrap();
    s.call(&json!({"op": "new_world", "seed": 3})).unwrap();
    s
}
fn here(s: &Sim) -> usize { s.worlds.iter().position(|w| w.her.here).unwrap() }
fn plan(s: &mut Sim, steps: Value, secs: u32) -> Vec<Value> {
    let w = here(s);
    s.call(&json!({"op": "plan", "world": w, "steps": steps})).unwrap();
    s.step(w, secs * 64);
    s.worlds[here(s)].her.results.clone()
}
fn state(s: &mut Sim) -> Value { let w = here(s); s.call(&json!({"op": "state", "world": w})).unwrap() }
fn book(n: u64, place: &str, roll: f64, series: Option<&str>) -> Value {
    json!({"n": n, "name": format!("Book {n}"), "what": "A book.", "where": place, "roll": roll, "attributes": {"series": series}})
}
/// She gets a book as if she had walked to it.
fn give(s: &mut Sim, name: &str) {
    let w = here(s);
    let w = &mut s.worlds[w];
    let k = w.things.iter().position(|x| x.0.name == name).unwrap();
    let t = w.things.remove(k).0;
    w.her.bag.push(t);
}

#[test]
fn every_place_has_a_cell_and_books_are_laid_once() {
    let mut s = sim();
    let w = here(&s);
    let all: Vec<Value> = ["Shore", "Land", "Treetops", "Space", "Sea", "Air", "Mountain", "Deep dark", "Thin air", "Portal"].iter().enumerate().map(|(i, z)| book(i as u64 + 1, z, 0.37, None)).collect();
    assert_eq!(s.call(&json!({"op": "lay", "world": w, "books": all})).unwrap(), 10);
    assert_eq!(s.call(&json!({"op": "lay", "world": w, "books": all})).unwrap(), 0);
    assert_eq!(s.worlds[w].things.iter().filter(|x| x.0.book > 0).count(), 10);
    // Kept with the map, and still not laid again.
    let text = s.call(&json!({"op": "keep_map", "world": w})).unwrap();
    let back = astralgal::keep::open(text.as_str().unwrap(), &s.rules).unwrap();
    assert!(back.laid && back.things.iter().filter(|x| x.0.book > 0).count() == 10);
    s.step(w, 640);
    s.call(&json!({"op": "look", "world": w})).unwrap();
    s.call(&json!({"op": "lay", "world": w, "space": "Sleep", "books": [book(50, "Sleep", 0.2, None)]})).unwrap();
    assert_eq!(s.worlds[w].her.stash.len(), 1);
}
#[test]
fn books_never_join() {
    let mut s = sim();
    let w = here(&s);
    s.call(&json!({"op": "lay", "world": w, "books": [book(1, "Shore", 0.1, Some("S")), book(2, "Shore", 0.2, Some("S")), book(3, "Shore", 0.3, None)]})).unwrap();
    for n in ["Book 1", "Book 2", "Book 3"] { give(&mut s, n) }
    let r = plan(&mut s, json!([{"do": "build", "parts": ["Book 1", "Book 3"]}]), 1);
    assert_eq!(r[0]["ok"], false, "{r:?}");
    assert_eq!(s.worlds[here(&s)].her.bag.iter().filter(|x| x.book > 0).count(), 3);
    let r = plan(&mut s, json!([{"do": "hold", "item": "Book 1"}, {"do": "look", "item": "Book 1"}, {"do": "put", "item": "Book 1"}, {"do": "take", "item": "Book 1"}]), 2);
    assert!(r.iter().all(|x| x["ok"] == true), "{r:?}");
}
#[test]
fn a_page_takes_twenty_seconds_and_a_finished_book_meets_a_goal() {
    let mut s = sim();
    let w = here(&s);
    s.call(&json!({"op": "lay", "world": w, "books": [book(7, "Shore", 0.1, None), book(100, "Shore", 0.5, None)]})).unwrap();
    let r = plan(&mut s, json!([{"do": "read", "item": "Book 7"}]), 1);
    assert_eq!(r[0]["ok"], false);
    give(&mut s, "Book 7");
    s.call(&json!({"op": "goal", "world": w, "goal": {"text": "read it", "tests": [{"kind": "read", "what": "Book 7"}]}})).ok();
    assert!(plan(&mut s, json!([{"do": "read", "item": "Book 7"}]), 19).is_empty());
    s.step(w, 128);
    let r = s.worlds[here(&s)].her.results.clone();
    assert_eq!(r[0]["data"]["read"], 7, "{r:?}");
    s.call(&json!({"op": "shelf", "world": w, "shelf": {"7": {"name": "Book 7", "read": 1, "of": 1, "done": true}}})).unwrap();
    assert_eq!(plan(&mut s, json!([{"do": "read", "item": "Book 7"}]), 1)[0]["ok"], false);
    assert_eq!(plan(&mut s, json!([{"do": "read aloud", "item": "Book 7", "again": true}]), 21)[0]["data"]["aloud"], true);
    assert_eq!(plan(&mut s, json!([{"do": "write in book", "text": "Hello."}]), 1)[0]["ok"], false);
    give(&mut s, "Book 100");
    assert_eq!(plan(&mut s, json!([{"do": "write in book", "text": "Hello."}]), 21)[0]["data"]["wrote"], "Hello.");
    assert_eq!(plan(&mut s, json!([{"do": "write in book", "text": "word ".repeat(151)}]), 1)[0]["ok"], false);
    // What she has read is kept with her.
    let her = s.call(&json!({"op": "keep_her", "world": w})).unwrap();
    s.wake(her.as_str().unwrap()).unwrap();
    assert!(s.worlds[here(&s)].her.shelf[&7].done);
}
#[test]
fn landmarks_hold_a_book_and_bone() {
    let mut s = sim();
    let w = here(&s);
    s.step(w, 64);
    let mark = |s: &Sim, n: &str| s.rules.planets.marks.iter().position(|m| m == n).unwrap() as u8;
    let p = s.worlds[w].her.p;
    s.worlds[w].mark = Some((mark(&s, "broken tower"), p));
    assert_eq!(s.call(&json!({"op": "tower", "world": w})).unwrap(), true);
    s.call(&json!({"op": "lay", "world": w, "books": [book(9, "tower", 0.4, None)]})).unwrap();
    s.worlds[w].things.retain(|x| x.0.book > 0);
    let r = plan(&mut s, json!([{"do": "take", "item": "Book 9"}]), 1);
    assert_eq!(r[0]["ok"], true, "{r:?}");
    assert_eq!(plan(&mut s, json!([{"do": "gather", "item": "Bone"}]), 1)[0]["ok"], false);
    s.worlds[w].mark = Some((mark(&s, "whale bones"), p));
    let r = plan(&mut s, json!([{"do": "gather", "item": "Bone"}]), 12);
    assert_eq!(r[0]["ok"], true, "{r:?}");
    assert!(s.worlds[w].her.bag.iter().any(|x| x.title(&s.rules.kinds) == "Bone"));
}
#[test]
fn she_takes_finished_books_to_heart_and_has_room_for_two() {
    let mut s = sim();
    let w = here(&s);
    let b = |name: &str, done: bool, held: bool, fixed: &str| json!({"name": name, "read": 3, "of": 3, "done": done, "held": held, "fixed": fixed});
    let shelf = json!({"11": b("The Third Strand", true, false, ""), "12": b("One Letter Wrong", true, false, ""), "13": b("Iron", true, false, ""), "14": b("Again", false, false, "")});
    s.call(&json!({"op": "shelf", "world": w, "shelf": shelf, "room": 2})).unwrap();
    let r = plan(&mut s, json!([{"do": "take to heart", "book": "the third strand"}]), 9);
    assert!(r.is_empty(), "it takes ten seconds");
    let r = plan(&mut s, json!([{"do": "take to heart", "book": "The Third Strand"}, {"do": "take to heart", "book": "One Letter Wrong"}]), 22);
    assert_eq!((r[0]["data"]["heart"].clone(), r[1]["data"]["heart"].clone()), (json!(11), json!(12)), "{r:?}");
    for (book, why) in [("Iron", "all of it is taken"), ("The Third Strand", "already"), ("Again", "last page"), ("Nothing", "no")] {
        let r = plan(&mut s, json!([{"do": "take to heart", "book": book}]), 1);
        assert!(r[0]["ok"] == false && r[0]["text"].as_str().unwrap().contains(why), "{r:?}");
    }
    let r = plan(&mut s, json!([{"do": "let go of story", "book": "One Letter Wrong"}, {"do": "take to heart", "book": "Iron"}]), 22);
    assert!(r[0]["data"]["let_go"] == 12 && r[1]["data"]["heart"] == 13, "{r:?}");
    let shelf = json!({"11": b("The Third Strand", true, true, "it has been with her for less than 30 days")});
    s.call(&json!({"op": "shelf", "world": w, "shelf": shelf, "room": 2})).unwrap();
    let r = plan(&mut s, json!([{"do": "let go of story", "book": "The Third Strand"}]), 1);
    assert!(r[0]["text"].as_str().unwrap().contains("30 days"), "{r:?}");
}
