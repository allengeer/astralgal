//! Where things are, in words she can say: never a number.
use crate::world::*;

const WINDS: [&str; 16] = ["east", "east-southeast", "southeast", "south-southeast", "south", "south-southwest", "southwest", "west-southwest", "west", "west-northwest", "northwest", "north-northwest", "north", "north-northeast", "northeast", "east-northeast"];
/// One of 16 compass points. North is the top of the map.
fn wind(from: P, to: P) -> &'static str {
    let turn = (to[1] - from[1]).atan2(to[0] - from[0]) / std::f32::consts::TAU * 16.0;
    WINDS[turn.round().rem_euclid(16.0) as usize % 16]
}
fn kind(w: &World, a: At) -> &'static str {
    match w.zone(a) { 1 => "up in thin air", 2 => "in the air", 3 => "in the treetops", 4 => "on the ground", 5 => "by the shore", 6 => "in the sea", 7 => "in the deep", 9 => "at a portal", 10 => "at a placed block", _ => "in the rock" }
}
fn orbit(b: f32, h: f32) -> String {
    format!("over body {b:.0}, {}", if h < 4.0 { "near its surface" } else if h < 24.0 { "in low orbit" } else { "in high orbit" })
}
/// How far and which way from one point of the map to another.
fn way(from: P, to: P, of: &str) -> String {
    let d = (to[0] - from[0]).hypot(to[1] - from[1]);
    if d < 4.0 {
        let up = from[2] - to[2];
        return if up >= 1.0 { format!("right above {of}") } else if up <= -1.0 { format!("right below {of}") } else { format!("right by {of}") };
    }
    let far = if d < 12.0 { "close by," } else if d < 24.0 { "a short walk" } else { "far to the" };
    format!("{far} {} of {of}", wind(from, to))
}
/// A place, told from where she started on this map.
pub fn from_start(w: &World, a: At) -> String {
    if a.space { return orbit(a.p[1], a.p[2]) }
    if let Some(far) = crate::planet::lands(w.section) { return format!("{far}; there, {}, {}", way(w.came.unwrap_or(w.shore), a.p, "where we came in"), kind(w, a)) }
    format!("{}, {}", way(w.came.unwrap_or(w.shore), a.p, if w.first { "where we started" } else { "where we came in" }), kind(w, a))
}
/// A place, told from where she stands.
pub fn from_her(w: &World, a: At) -> String {
    match w.her.at() { Some(h) if h.space == a.space && !a.space => format!("{}, {}", way(h.p, a.p, "where I am"), kind(w, a)), _ => from_start(w, a) }
}
/// Where she is herself.
pub fn here(w: &World) -> String {
    match w.her.at() { Some(a) => from_start(w, a), None => "in a Liminal space".into() }
}
