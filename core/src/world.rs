//! One place: a body in Space with its own sea, land and air, the orbits above
//! it, and its signals, creatures and clock. A world has one for each body.
use crate::daughter::Daughter;
use crate::energy::{Energy, Fuel, Larder, Remains};
use crate::genetics::*;
use serde_json::{json, Value};
use std::collections::{BTreeMap, VecDeque};

pub const N: usize = 64; // cells in x and in y
pub const TOP: usize = 8; // the map's highest depth level
pub const D: usize = 32; // one past its lowest
pub const TICKS: u64 = 64; // per second

/// Zone numbers used in the grid. Rock is solid.
pub const ZONES: [&str; 12] = ["Space", "Thin air", "Air", "Treetops", "Land", "Shore", "Sea", "Deep dark", "Rock", "Portal", "Block", "Ice"];
pub const ROCK: u8 = 8; // from here on solid
pub const PORTAL: u8 = 9; // a way into a Liminal space for Daughter; to everything else it is Rock
pub const BUILT: u8 = 10; // a block that she placed
pub const ICE: u8 = 11; // the sheet of a frozen pool, on a moon
const KINDS: usize = ZONES.len();
pub const SHORE: u8 = 5;
pub const DROWNED: usize = 5; // a cause of death that takes no iron, so it is not counted with the others
const AIR: u8 = 2;
const SEA: u8 = 6;
const LIMINAL: [u8; 4] = [1, 3, 5, 7];

pub type P = [f32; 3];
pub fn line(a: P, b: P) -> f32 {
    ((a[0] - b[0]).powi(2) + (a[1] - b[1]).powi(2) + (a[2] - b[2]).powi(2)).sqrt()
}
/// A place where creatures live. On the map the numbers are x, y, depth.
/// In Space they are star, body, orbit height.
#[derive(Clone, Copy, PartialEq, Debug)]
#[derive(serde::Serialize, serde::Deserialize)]
pub struct At {
    pub space: bool,
    pub p: P,
}
pub fn dist(a: At, b: At) -> f32 {
    match (a.space, b.space) {
        (false, false) => line(a.p, b.p),
        (true, true) if a.p[0] != b.p[0] => f32::INFINITY, // signals do not cross between stars
        (true, true) if a.p[1] != b.p[1] => 64.0 * (a.p[1] - b.p[1]).abs(),
        (true, true) => (a.p[2] - b.p[2]).abs(),
        _ => f32::INFINITY,
    }
}
pub fn center(c: usize) -> P {
    [(c % N) as f32 + 0.5, (c / N % N) as f32 + 0.5, (c / N / N) as f32 + 0.5]
}
pub fn cell(p: P) -> usize {
    let c = |v: f32, n: usize| (v.max(0.0) as usize).min(n - 1);
    c(p[2], D) * N * N + c(p[1], N) * N + c(p[0], N)
}
pub fn inside(p: P) -> bool {
    p[0] >= 0.0 && p[1] >= 0.0 && p[2] >= TOP as f32 && p[0] < N as f32 && p[1] < N as f32 && p[2] < D as f32
}

/// A Liminal space: no map, only a vector of numbers from 0 to 63. Each star has its own set.
pub struct Liminal {
    pub star: u8,
    pub name: String,
    pub base: f32,
    pub zone: Option<u8>, // the crossing on the map that opens into it
    pub entrance: String,
    pub dims: usize,
    pub doors: Vec<Door>,
}
pub struct Door {
    pub address: Vec<f32>,
    pub to: Beyond,
}
#[derive(Clone, Copy, PartialEq)]
pub enum Beyond {
    World(u32),
    Star(u8),
}
/// The typical difference between two addresses, the same scale at any length.
pub fn apart(a: &[f32], b: &[f32]) -> f32 {
    (a.iter().zip(b).map(|(x, y)| (x - y).powi(2)).sum::<f32>() / a.len() as f32).sqrt()
}

/// Everything read from the data files. Shared by all worlds.
pub struct Rules {
    pub species: Vec<Species>,
    pub verbs: Vec<String>,
    pub senses: Vec<String>,
    pub focus: Vec<String>,
    pub patterns: Vec<Option<String>>, // by pair
    pub home: Vec<u8>,                 // the one zone each species lives in
    pub base: [f32; KINDS],                // attenuation reach by zone
    pub carry: [f32; KINDS],               // signal speed by zone, cells per second
    pub crossing: f32,                 // amplitude let through at each kind of boundary
    pub rock: f32,
    pub surface: f32,
    pub command_letters: f64,
    pub reply_letters: f64,
    pub pause: f64,   // longest random pause before answering a call to many, in reply lengths
    pub give_up: f64, // seconds after hearing it when a creature gives up answering
    pub iron_amp: f32,
    pub bio_factor: f32,
    pub bio_max: f32,
    pub still: (u8, f32),
    pub mutation: f32,
    pub max_per: usize,
    pub start_per: usize,
    pub start_eaten: usize,   // for species that something eats
    pub start_role: [usize; 5], // for each role of a planet's cast
    pub scraps: f32, // the part of its store that an eaten creature leaves behind
    pub casts: std::sync::Mutex<BTreeMap<u32, Vec<[[u8; 6]; 2]>>>, // of each world, once it is asked for
    pub start_apart: [f32; 2], // how far eaters start from their prey, least and most
    pub shore_width: i32,
    pub levels: Value,
    pub eats: Vec<Vec<u8>>,
    pub ways: Vec<crate::gait::Way>, // how each species gets about
    pub flies: Vec<bool>, // which stay up in the air by themselves
    pub liminal: Vec<Liminal>,
    pub waves: Vec<crate::waves::Band>,
    pub portal_sizes: Vec<[i32; 2]>,
    pub hum: (u8, f32),       // channel and amplitude of a portal
    pub mountain: Vec<[i32; 4]>, // blocks of Rock: first and last level, cells across, inset
    pub door: (u8, f32, f32), // channel, amplitude, how near it opens
    pub stars: u8,
    pub bodies: u8,
    pub systems: crate::system::Systems,
    pub crafts: crate::craft::Crafts,
    pub breath: crate::breath::Breath,
    pub energy: Energy,
    pub kinds: crate::things::Kinds,
    pub music: crate::jam::Music,
    pub matter: crate::matter::Matter,
    pub origins: crate::origin::Origins,
    pub planets: crate::planet::Planets,
    pub jobs: Vec<crate::jobs::Can>, // by species
    pub air: crate::sound::Air,
    pub sight: Option<u8>, // the sense that ash dulls
    pub minds: crate::mind::Minds,
    pub g: Value,
}

fn names(v: &Value, n: usize, count: usize) -> Vec<String> {
    (0..count).map(|i| v[letters(i, n)].as_str().unwrap_or("?").to_string()).collect()
}

impl Rules {
    pub fn load(species: &Value, world: &Value, guesses: &Value, entities: &Value) -> Result<Rules, String> {
        let sp = load(species)?;
        let codes = world["zone_codes"].as_object().ok_or("no zone_codes")?;
        let zone_no = |n: &str| ZONES.iter().position(|z| *z == n).map(|z| z as u8);
        let home = sp.iter().map(|s| {
            let c: String = s.zone_code.iter().map(|&l| letters(l as usize, 1)).collect();
            codes.iter().find(|(_, v)| v.as_str().unwrap_or("").split('/').any(|x| x == c))
                .and_then(|(k, _)| zone_no(k)).ok_or(format!("{}: zone code {c} is not on the map", s.name))
        }).collect::<Result<Vec<_>, _>>()?;
        let by_zone = |v: &Value, what: &str| -> Result<[f32; KINDS], String> {
            let mut out = [0.0; KINDS];
            for (z, n) in ZONES.iter().enumerate() {
                let n = if z >= PORTAL as usize { "Rock" } else { n };
                out[z] = v[n].as_f64().filter(|x| *x > 0.0).ok_or(format!("no {what} for {n}"))? as f32;
            }
            Ok(out)
        };
        let base = by_zone(&world["attenuation"]["base_cells"], "attenuation")?;
        let sig = &world["signals"];
        let carry = by_zone(&sig["speed_cells_per_second"], "signal speed")?;
        let through = &sig["boundary_amplitude_factor"];
        let turns = &sig["replies"]["to_everyone"];
        let part = |k: &str| through[k].as_f64().map(|x| x as f32).ok_or(format!("no boundary factor for {k}"));
        let letters_in = |k: &str| sig["message"][k].as_f64().ok_or(format!("no {k}"));
        let f = |v: &Value, d: f64| v.as_f64().unwrap_or(d) as f32;
        let find = |n: &str| sp.iter().position(|s| s.name == n).map(|i| i as u8);
        let eats = sp.iter().map(|s| species["species"].as_array().and_then(|a| a.iter().find(|v| v["name"] == s.name.as_str()))
            .and_then(|v| v["energy"]["eats_creatures"].as_array()).map(|a| a.iter().filter_map(|n| find(n.as_str()?)).collect()).unwrap_or_default()).collect();
        let bio = &world["biofield"];
        let roles = &world["genetics"]["start_by_role"];
        // Every star has all the Liminal spaces, with doors of its own. They are the same in all worlds.
        let mut rng = Rng::new(0xD00);
        let stars = world["space"]["stars"].as_u64().unwrap_or(8) as u8;
        let door = &world["liminal"]["doors"];
        let spaces = world["liminal"]["spaces"].as_array().ok_or("no liminal spaces")?;
        let liminal = (0..stars).flat_map(|star| spaces.iter().map(move |v| (star, v))).map(|(star, v)| {
            let dims = v["dimensions"].as_u64().unwrap_or(2) as usize;
            let name = v["name"].as_str().unwrap_or("?").to_string();
            Liminal {
                star, zone: zone_no(&name), base: f(&v["base_cells"], 10.0), entrance: v["entrance"].as_str().unwrap_or("").into(), dims, name,
                doors: (0..door["per_space"].as_u64().unwrap_or(8)).map(|k| Door {
                    address: (0..dims).map(|_| rng.below(64) as f32).collect(),
                    to: if k % 2 == 0 { Beyond::World(1 + rng.below(99) as u32) } else { Beyond::Star((star + 1 + rng.below(stars as usize - 1) as u8) % stars) },
                }).collect(),
            }
        }).collect();
        let senses = names(&species["senses"], 2, 16);
        let fuel = Energy::load(species, world, &sp, &senses)?;
        let foods: Vec<String> = fuel.foods.iter().map(|f| f.name.clone()).collect();
        let (kinds, matter) = (crate::things::Kinds::load(entities)?, crate::matter::Matter::load(entities)?);
        let systems = crate::system::Systems::load(&world["space"], find)?;
        let crafts = crate::craft::Crafts::load(entities, &kinds, &matter)?;
        Ok(Rules {
            breath: crate::breath::Breath::load(species, world, guesses, &kinds, &matter)?,
            crafts,
            flies: crate::weight::fliers(&guesses["gravity"], &sp, &names(&species["verbs"], 3, 64)),
            ways: crate::gait::Way::load(&guesses["movement"], &sp, |n| foods.iter().position(|f| f == n).map(|i| i as u8))?,
            minds: crate::mind::Minds::load(&world["psyche"], sp.iter().map(|s| s.name.clone()))?,
            energy: fuel,
            music: crate::jam::Music::load(&world["jam"]["data"], entities, &kinds, &matter, sp.iter().map(|s| s.name.clone()))?,
            kinds,
            waves: crate::waves::load(&world["wavelengths"]),
            jobs: crate::jobs::load(world, &sp, &matter)?,
            matter,
            planets: crate::planet::Planets::load(world, &sp)?, air: crate::sound::Air::load(world),
            origins: crate::origin::Origins::load(entities, |n| sp.iter().position(|s| s.name == n).map(|i| i as u8), |n| foods.iter().position(|f| f == n).map(|i| i as u8))?,
            sight: senses.iter().position(|s| ["Sight", "Light"].contains(&s.as_str())).map(|i| i as u8),
            verbs: names(&species["verbs"], 3, 64),
            senses,
            focus: names(&species["focus"], 1, 4),
            patterns: (0..16).map(|p| species["patterns"][letters(p, 2)].as_str().map(String::from)).collect(),
            home, base, carry, eats, liminal, stars,
            crossing: part("into or out of a crossing")?, rock: part("into or out of Rock")?, surface: part("Air-Sea")?,
            command_letters: letters_in("command_letters")?, reply_letters: letters_in("reply_letters")?,
            pause: turns["random_pause_max_reply_lengths"].as_f64().ok_or("no random pause for replies")?,
            give_up: turns["give_up_seconds_after_hearing_command"].as_f64().ok_or("no limit on waiting to reply")?,
            bodies: systems.bodies(), systems,
            portal_sizes: world["portals"]["sizes"].as_array().ok_or("no portal sizes")?.iter().map(|s| [f(&s[0], 4.0) as i32, f(&s[1], 3.0) as i32]).collect(),
            hum: (f(&world["portals"]["hum"]["channel_hz"], 1.0) as u8, f(&world["portals"]["hum"]["amplitude"], 16.0)),
            mountain: ["foot", "tower"].iter().map(|k| {
                let m = &world["mountains"][*k];
                [f(&m["levels"][0], 16.0) as i32, f(&m["levels"][1], 18.0) as i32, f(&m["cells"][0], 8.0) as i32, f(&m["inset_cells"], 0.0) as i32]
            }).collect(),
            door: (f(&door["signal"]["channel_hz"], 1.0) as u8, f(&door["signal"]["amplitude"], 64.0), f(&door["opens_within"], 2.0)),
            iron_amp: 4.0,
            bio_factor: f(&bio["reach_factor"], 0.5),
            bio_max: f(&bio["max_cells"], 12.0),
            still: (f(&bio["nonliving"]["channel_hz"], 1.0) as u8, f(&bio["nonliving"]["amplitude"], 2.0)),
            mutation: f(&world["genetics"]["mutation_per_letter"], 0.001),
            max_per: f(&world["genetics"]["max_per_species"], 64.0) as usize,
            start_per: f(&world["genetics"]["start_per_species"], 4.0) as usize,
            start_eaten: 16.0 as usize,
            start_role: crate::life::ROLES.map(|k| f(&roles[k], 4.0) as usize),
            scraps: 0.2,
            casts: Default::default(),
            start_apart: [f(&roles["eaters_start_cells_from_prey"][0], 0.0), f(&roles["eaters_start_cells_from_prey"][1], 0.0)],
            shore_width: f(&world["shore_width_cells"], 2.0) as i32,
            levels: world["depth_levels"].clone(),
            species: sp,
            g: guesses.clone(),
        })
    }
    pub fn guess(&self, k: &str) -> f32 {
        self.g[k].as_f64().unwrap_or(0.0) as f32
    }
    pub fn sense_name(&self, d: u8) -> String {
        format!("{}, {}", self.senses[d as usize >> 2], self.focus[d as usize & 3])
    }
    pub fn pattern_name(&self, p: u8) -> &str {
        self.patterns[p as usize].as_deref().unwrap_or("no pattern")
    }
    /// The Liminal space of this kind that belongs to a star.
    pub fn space_of(&self, star: u8, is: impl Fn(&Liminal) -> bool) -> Option<u8> {
        self.liminal.iter().position(|l| l.star == star && is(l)).map(|i| i as u8)
    }
    /// L = R * sqrt(8 / f)
    pub fn fade(&self, zone: u8, hz: u8) -> f32 {
        self.base[zone as usize] * (8.0 / hz as f32).sqrt()
    }
    /// How far a signal is heard if it stays in one zone.
    pub fn reach(&self, amp: f32, zone: u8, hz: u8) -> f32 {
        amp.max(1.0).ln() * self.fade(zone, hz)
    }
    /// The part of a signal that passes from one zone into the next.
    pub fn passes(&self, a: u8, b: u8) -> f32 {
        if a == b || (a >= ROCK && b >= ROCK) {
            1.0
        } else if a >= ROCK || b >= ROCK {
            self.rock
        } else if LIMINAL.contains(&a) || LIMINAL.contains(&b) {
            self.crossing
        } else if (a, b) == (AIR, SEA) || (a, b) == (SEA, AIR) {
            self.surface
        } else {
            1.0
        }
    }
    pub fn bio_reach(&self, iron: u8, zone: u8, hz: u8) -> f32 {
        (self.reach(self.iron_amp * iron as f32, zone, hz) * self.bio_factor).min(self.bio_max)
    }
}

#[derive(Clone)]
#[derive(serde::Serialize, serde::Deserialize)]
pub struct Creature {
    pub id: u32,
    pub sp: u8,
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub male: bool,
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub space: bool,
    pub p: P,
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub v: P,
    #[serde(skip)] // kept apart, since most are the same
    pub g: Genome,
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub marks: Vec<Mark>,
    pub iron: u8,
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub born: f64,
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub generation: u32,
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub parents: Vec<u32>,
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub ready: f64,        // may reproduce after this time
    pub fuel: Fuel,
    pub left: P,           // where it was last in its home zone
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub fall: f32,         // cells a second downward, below 0 in a hop
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub spent: f32,        // seconds it has held its breath
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub trapped: f64,      // immobile until
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub still: f64,        // stands still for her until
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub hunting: bool,
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub held: f64,         // holding fast, so safe from blows and traps, until
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub crystal: f64,      // last write
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub order: Option<(Order, f64)>,
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub calm: f64,         // hunts nothing until
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub dull: f64,         // cannot see until
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub hush: f64,         // she stalks in it, with its biofield held low, until
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub friend: bool,      // follows her for good
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub hers: bool,        // Daughter is in this body
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub job: Option<Box<crate::jobs::Job>>, // what it has been programmed to do
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub psyche: Option<Box<crate::psyche::State>>, // none for a unitary mind
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub errand: Option<Box<crate::jobs::Job>>, // what its mind has it fetch and carry
    #[serde(default, skip_serializing_if = "crate::keep::plain")]
    pub leg: crate::gait::Leg, // what it is doing when it has nowhere to be
}
impl Creature {
    /// Its genome as the segment that leads reads it. What it passes on is always `g`.
    pub fn reads(&self) -> &Genome { self.psyche.as_ref().and_then(|s| s.now.genome.as_ref()).unwrap_or(&self.g) }
    pub fn at(&self) -> At {
        At { space: self.space, p: self.p }
    }
    /// Move every time in it along, for a clock that is `d` seconds ahead.
    pub fn shift(&mut self, d: f64) {
        for x in [&mut self.born, &mut self.ready, &mut self.trapped, &mut self.still, &mut self.held, &mut self.crystal, &mut self.calm, &mut self.dull, &mut self.hush] {
            *x += d;
        }
        if let Some(o) = &mut self.order { o.1 += d }
        if let Some(s) = &mut self.psyche { s.shift(d) }
        for j in [&mut self.job, &mut self.errand].into_iter().flatten() { j.shift(d) }
        self.leg.until += d;
        let last = self.fuel.last;
        self.fuel.carry(d, last);
    }
    /// The amplitude of its biofield where it stands.
    pub fn loud(&self, r: &Rules, t: f64) -> f32 {
        r.iron_amp * self.iron as f32 * self.psyche.as_ref().map_or(1.0, |s| s.now.quiet) * if t < self.hush { 0.25 } else { 1.0 } * if self.fuel.fx.is_empty() { 1.0 } else { self.fuel.factor(r, t, |e| e.glow) }
    }
}
#[derive(Clone, Copy, PartialEq)]
#[derive(serde::Serialize, serde::Deserialize)]
pub enum Order {
    Come,
    Stay,
    Flee,
    To(P),
}

/// A command or response on its way. It spreads from where it was sent.
pub struct Signal {
    pub t: f64,    // when its first letter left
    pub send: f64, // seconds from its first letter to its last
    pub from: At,
    pub by: u32, // creature id, or 0 for Daughter
    pub hz: u8,
    pub amp: f32,
    pub says: Message,
    pub whole: bool, // it loses no strength on the way
    pub fading: f32, // how fast it fades, as a part of the usual
    due: Option<Vec<(f64, u32)>>, // when its last letter reaches each listener, once it is all sent
}
impl Signal {
    /// Its amplitude once it has come this way.
    fn at_end(&self, w: &Way) -> f32 {
        if self.whole { self.amp } else { self.amp * w.gain * (-w.loss * self.fading).exp() }
    }
}
pub enum Message {
    Command { verb: u8, to: Option<u32>, only: Option<u8>, any: bool, aim: String },
    Reply { asked: f64, text: Value }, // `asked` is when she sent the command
    Mind(Box<crate::mind::Call>), // to others of the same mind
}
/// A creature waiting for its turn to answer a call to many.
struct Turn {
    who: u32,
    hz: u8,
    heard: f64,
    at: f64,
    hush: bool, // the channel was busy: at `at` it checks again, then picks a new pause
    asked: f64,
    text: Value,
}
/// What a straight line between two points does to a signal.
pub struct Way {
    pub loss: f32,  // sum of d/L
    pub gain: f32,  // amplitude let through at the boundaries
    pub delay: f64, // seconds
}

/// A patch of bare stone that opens into one address of a Liminal space.
#[derive(Clone)]
/// A block she placed: its material, the blows it can still take, and what the cell was.
pub struct Block {
    pub m: u8,
    pub blows: u16,
    pub was: u8,
}
pub struct Portal {
    pub zone: u8, // it opens toward this zone
    pub size: [i32; 2],
    pub cells: Vec<usize>, // none in Space, where the body is bare stone
    pub front: Vec<usize>, // the clear cell in front of each
    pub to: u8,
    pub v: Vec<f32>,
}

pub struct World {
    pub cast: Vec<u8>, // the species that live here
    pub airless: bool, // a moon, where she needs her suit
    pub pull: crate::weight::Pull,
    pub firm: bool,    // it has ground; a gas giant has none
    pub mild: f32,     // how warm its landscape is, from -1 to 1
    pub open: usize,   // without air, the lowest level of the bare surface
    pub styled: bool,  // its first land has the landscape of its planet
    pub portals: Vec<Portal>,
    pub things: Vec<(crate::things::Thing, At)>,
    pub patches: Vec<crate::origin::Patch>,
    pub again: Vec<(f64, u8)>, // fundamentals that will turn up: when, which
    pub patch_again: Vec<(f64, u8)>,
    pub ready: BTreeMap<u8, f64>, // when a fundamental can be collected here again
    pub blocks: BTreeMap<usize, Block>,
    pub piles: Vec<crate::jobs::Pile>, // materials lying about
    pub fading: BTreeMap<u32, f64>, // things that bodies left: which, and until when they lie there
    pub refused: BTreeMap<u32, f64>, // who said no to a program, until when
    pub coils: Vec<crate::coil::Coil>, // companion genomes her companion made
    pub ground: BTreeMap<u64, (u8, f64)>, // sources she has ground: portions taken, and when they are back
    pub spots: Vec<(crate::things::Spot, At, f32, f64)>, // what, where, how wide, until
    pub past: Vec<crate::high::Past>, // the map at a few moments of the last ten minutes
    pub dead: Vec<(f64, Creature)>, // those that died in the last minute
    pub number: u32,
    pub star: u8,
    pub body: u8,
    pub section: u8, // which of the planet's 18
    pub land: Option<crate::planet::Land>, // how it was written, unless it is the first
    pub mark: Option<(u8, P)>, // its landmark
    pub ways: u32, // the sections of this planet that she knows, one bit for each
    pub laid: bool, // its books have been put down
    pub ahead: f64, // how far the planet's clock is ahead of this map's
    pub sky: crate::planet::Sky,
    pub seed: u64,
    pub ticks: u64,
    pub grid: Vec<u8>,
    pub shore: P, // where she arrives
    pub came: Option<P>, // where she first stood on this map
    pub first: bool, // the world began for her here
    pub all: Vec<Creature>,
    pub next: u32,
    pub rng: Rng,
    pub her: Daughter,
    pub signals: Vec<Signal>,
    turns: Vec<Turn>,
    pub events: VecDeque<Value>,
    pub event_no: u64,
    pub made: u64,
    pub joined: u64,
    pub lost: [u64; 5], // iron lost to blows, meals, traps, hunger and prey that strikes back
    pub lost_by: Vec<[u64; 5]>, // the same, by species
    pub larder: Larder,
    pub deaths: u64,
    pub count: Vec<usize>, // living, by species
}

impl World {
    pub fn new(at: (u32, u8, u8), seed: u64, r: &Rules) -> World { World::of(at, crate::planet::HOME, seed, None, true, r) }
    /// `styled` is false only for the first land of a planet from before there were landscapes, which stays as it was.
    pub fn of((number, star, body): (u32, u8, u8), section: u8, seed: u64, land: Option<crate::planet::Land>, styled: bool, r: &Rules) -> World {
        let (rng, grid, mut portals) = ground(star, body, seed, land.as_ref(), styled, r);
        let (airless, firm) = (r.systems.airless(star, body), r.systems.ground(star, body));
        if !firm { portals.clear() }
        let larder = Larder::new(r, &grid, airless);
        let mut w = World {
            cast: vec![], airless, firm, pull: crate::weight::Pull::new(r, star, body), open: r.systems.style(star, body).map_or(18, |s| s.lowest()), styled, mild: r.systems.style(star, body).filter(|_| styled).map_or(0.0, |s| s.warmth), portals, things: vec![], piles: vec![], fading: BTreeMap::new(), refused: BTreeMap::new(), coils: vec![], patches: vec![], again: vec![], patch_again: vec![], ready: BTreeMap::new(), blocks: BTreeMap::new(), ground: BTreeMap::new(), spots: vec![], past: vec![], dead: vec![], section, land, mark: None, ways: 1 << crate::planet::HOME, ahead: 0.0, laid: false, sky: Default::default(), number, star, body, seed, ticks: 0, grid, larder, shore: [0.0; 3], came: None, first: false, all: vec![], next: 1, rng, her: Daughter::new(r), signals: vec![], turns: vec![],
            events: VecDeque::new(), event_no: 0, made: 0, joined: 0, lost: [0; 5], lost_by: vec![[0; 5]; r.species.len()], deaths: 0, count: vec![0; r.species.len()],
        };
        // Each species of this planet starts as one small group, so that partners can meet.
        w.cast = crate::life::cast(r, (number, star, body));
        let cast = w.cast.clone();
        let mut start: Vec<P> = (0..r.species.len()).map(|s| {
            if !cast.contains(&(s as u8)) { return [0.0; 3] }
            if r.home[s] == 0 {
                return [star as f32, body as f32, if r.species[s].base.moves() { 8.0 } else { 0.0 }];
            }
            let cells: Vec<usize> = (0..w.grid.len()).filter(|&c| w.is_home(r, s as u8, c)).collect();
            center(cells[w.rng.below(cells.len())])
        }).collect();
        let mut order = cast.clone();
        order.sort();
        for sp in order {
            let s = sp as usize;
            // One that eats another starts a short way from it.
            if let Some(&e) = r.eats[s].iter().find(|e| cast.contains(e)) {
                let (prey, [least, most]) = (start[e as usize], r.start_apart);
                if r.home[s] != 0 {
                    let cells: Vec<usize> = (0..w.grid.len()).filter(|&c| w.is_home(r, sp, c) && (least..=most).contains(&line(center(c), prey))).collect();
                    if !cells.is_empty() {
                        start[s] = center(cells[w.rng.below(cells.len())]);
                    }
                } else {
                    start[s] = [prey[0], prey[1], prey[2] + least];
                }
            }
            let many = crate::life::many(r, &cast, sp);
            let many = w.land.as_ref().map_or(many, |l| l.many(&r.species[s].name, many));
            w.arrive_some(r, sp, start[s], many);
        }
        // She starts on the shore, where the zones meet.
        // On a moon that is open ground near the middle.
        let on_top = |c: usize| w.grid[c] == 4 && w.grid[c + N * N] == ROCK && (TOP..c / N / N).all(|z| w.grid[z * N * N + c % (N * N)] < ROCK);
        let c: Vec<usize> = (0..w.grid.len() - N * N).filter(|&c| if airless { on_top(c) } else { w.grid[c] == SHORE }).collect();
        // Dry ground, if there is any, so that she does not begin in the water.
        let dry: Vec<usize> = c.iter().copied().filter(|&c| !w.watery(c)).map(|c| w.land(c, true)).filter(|&c| !w.watery(c)).collect();
        let c = if dry.is_empty() { c } else { dry };
        let c = *c.iter().min_by_key(|&&c| (c % N).abs_diff(N / 2) + (c / N % N).abs_diff(N / 2)).unwrap();
        w.shore = center(c);
        crate::origin::seed(&mut w, r, &mut Rng::new(seed ^ 0x7416));
        if !airless { crate::planet::landmark(&mut w, r) }
        for c in w.all.iter_mut().filter(|c| !c.space && !r.flies[c.sp as usize]) { c.fall = 0.001 }
        w.her.p = w.shore;
        crate::planet::turn(&mut w, r);
        w
    }
    /// Whether a creature of this species starts out in this cell. On a moon some live on the surface and some in the caves.
    pub fn is_home(&self, r: &Rules, s: u8, c: usize) -> bool {
        self.grid[c] == r.home[s as usize] && match r.species[s as usize].realm { 4 => c / N / N < 19, 5 => c / N / N >= 19, _ => true }
    }
    pub fn time(&self) -> f64 {
        self.ticks as f64 / TICKS as f64
    }
    pub fn zone(&self, a: At) -> u8 {
        if a.space { 0 } else { self.grid[cell(a.p)] }
    }
    /// The name of the place: on a moon that of its layer.
    pub fn called(&self, r: &Rules, a: At) -> &'static str {
        let z = self.zone(a);
        match r.systems.style(self.star, self.body).filter(|_| self.airless && !a.space) { Some(s) => s.layer(z, a.p[2] as usize), None => ZONES[z as usize] }
    }
    pub fn at(&self, id: u32) -> Option<usize> {
        self.all.binary_search_by_key(&id, |c| c.id).ok() // ids only ever grow
    }
    pub fn get(&mut self, id: u32) -> Option<&mut Creature> {
        self.at(id).map(|i| &mut self.all[i])
    }
    pub fn say(&mut self, kind: &str, text: String, id: u32) {
        self.event_no += 1;
        self.events.push_back(json!({"n": self.event_no, "t": self.time(), "kind": kind, "text": text, "id": id}));
        if self.events.len() > 200 {
            self.events.pop_front();
        }
    }
    pub fn near(&mut self, at: P, zone: u8, within: f32) -> P {
        if zone == 0 {
            // On a body's surface things stay down; in orbit they spread in height.
            let h = if at[2] == 0.0 { 0.0 } else { (at[2] + (self.rng.f() * 2.0 - 1.0) * within).clamp(1.0, 64.0) };
            return [at[0], at[1], h];
        }
        for _ in 0..60 {
            let mut o = || (self.rng.f() * 2.0 - 1.0) * within;
            let p = [at[0] + o(), at[1] + o(), at[2] + o() * 0.5];
            if inside(p) && self.grid[cell(p)] == zone {
                return p;
            }
        }
        at
    }
    pub fn add(&mut self, r: &Rules, sp: u8, p: P, g: Genome, male: bool, generation: u32, parents: Vec<u32>) -> u32 {
        let id = self.next;
        self.next += 1;
        self.count[sp as usize] += 1;
        let t = self.time();
        let gap = r.guess("reproduce_every_seconds") as f64 * (0.75 + 0.5 * self.rng.f() as f64);
        let part = if parents.is_empty() { r.energy.start } else { r.energy.young };
        let fuel = Fuel::new(r.energy.diets[sp as usize].store * part, p);
        self.all.push(Creature {
            id, sp, male, space: r.home[sp as usize] == 0, p, v: [0.0; 3], g, marks: vec![], iron: r.species[sp as usize].iron, born: t, generation, parents,
            ready: t + gap, fuel, left: p, spent: 0.0, fall: 0.0, trapped: 0.0, still: 0.0, hunting: false, held: 0.0, crystal: -1e9, order: None, calm: 0.0, dull: 0.0, hush: 0.0, friend: false, hers: false, job: None, errand: None, psyche: r.minds.fresh(sp, t), leg: Default::default(),
        });
        id
    }

    /// Take a creature out, because Daughter is carrying it to another body. Its program must have ended (jobs::leaves).
    pub fn leave(&mut self, id: u32) -> Option<Creature> {
        let i = self.at(id)?;
        self.count[self.all[i].sp as usize] -= 1;
        Some(self.all.remove(i))
    }
    /// The same creature arrives here, with a new number. This clock is `d` seconds ahead of its last one.
    pub fn arrive(&mut self, mut c: Creature, p: P, d: f64) -> u32 {
        (c.id, c.p, c.left, c.v, c.order, c.leg) = (self.next, p, p, [0.0; 3], None, Default::default());
        c.shift(d);
        c.fuel.last = p;
        self.next += 1;
        self.count[c.sp as usize] += 1;
        self.all.push(c);
        self.next - 1
    }

    /// Follow a signal along the straight line between two points.
    pub fn way(&self, r: &Rules, a: At, b: At, hz: u8) -> Way {
        let d = dist(a, b);
        if a.space || b.space {
            return Way { loss: d / r.fade(0, hz), gain: 1.0, delay: (d / r.carry[0]) as f64 };
        }
        let (a, b) = (a.p, b.p);
        let n = (d * 2.0).ceil().max(1.0) as usize;
        let (mut loss, mut delay, mut gain) = (0.0, 0.0, 1.0);
        let mut last = self.grid[cell(a)];
        for i in 0..n {
            let k = (i as f32 + 0.5) / n as f32;
            let p = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
            let z = self.grid[cell(p)];
            loss += 1.0 / r.base[z as usize];
            delay += 1.0 / r.carry[z as usize];
            gain *= r.passes(last, z);
            last = z;
        }
        gain *= r.passes(last, self.grid[cell(b)]);
        let step = d / n as f32;
        Way { loss: loss * step / (8.0 / hz as f32).sqrt(), gain, delay: (delay * step) as f64 }
    }
    /// Amplitude at `b` of a signal sent from `a`.
    pub fn sent(&self, r: &Rules, a: At, b: At, amp: f32, hz: u8) -> f32 {
        let w = self.told(r, a, b, hz);
        amp * w.gain * (-w.loss).exp()
    }
    /// The way of a message, which the weather and a great arch change.
    fn told(&self, r: &Rules, a: At, b: At, hz: u8) -> Way {
        let mut w = self.way(r, a, b, hz);
        w.loss /= self.carried(r, a, b);
        w
    }
    /// How much farther a message goes because of the weather, or through a great arch.
    fn carried(&self, r: &Rules, a: At, b: At) -> f32 {
        if a.space || b.space { return 1.0 }
        let arch = self.mark.is_some_and(|(_, m)| {
            let (d, to) = (line(a.p, b.p).max(0.01), [b.p[0] - a.p[0], b.p[1] - a.p[1]]);
            let k = (((m[0] - a.p[0]) * to[0] + (m[1] - a.p[1]) * to[1]) / (d * d)).clamp(0.0, 1.0);
            self.near_mark(r, "great arch", [0, 1, 2].map(|i| a.p[i] + (b.p[i] - a.p[i]) * k), 2.0)
        });
        (if self.outside(a.p) && self.outside(b.p) { self.sky.air.message } else { 1.0 }) * if arch { 2.0 } else { 1.0 }
    }
    /// Amplitude at `b` of a creature's biofield on one of its channels.
    pub fn bio(&self, r: &Rules, c: &Creature, b: At, hz: u8) -> f32 {
        self.bio_far(r, c, b, hz, 1.0)
    }
    /// The same for senses that reach `k` times as far.
    pub fn bio_far(&self, r: &Rules, c: &Creature, b: At, hz: u8, k: f32) -> f32 {
        if dist(c.at(), b) > r.bio_max * k {
            return 0.0;
        }
        let w = self.way(r, c.at(), b, hz);
        c.loud(r, self.time()) * w.gain * (-w.loss / r.bio_factor / k).exp()
    }
    /// True if `c`'s biofield reaches `b` on a channel up to `hz`.
    pub fn felt(&self, r: &Rules, c: &Creature, b: At, hz: u8) -> bool {
        r.species[c.sp as usize].channels.iter().any(|&h| h <= hz && self.bio(r, c, b, h) >= 1.0)
    }

    pub fn step(&mut self, r: &Rules) {
        self.ticks += 1;
        if self.ticks % TICKS as u64 == 0 { crate::planet::turn(self, r) }
        let (t, dt) = (self.time(), 1.0 / TICKS as f32);
        if self.her.here && self.ticks % (crate::high::EVERY as u64 * TICKS) == 0 { crate::high::record(self) }
        crate::daughter::step(self, r);
        self.deliver(r, t);
        self.take_turns(r, t);
        // Each creature decides four times a second, spread over the ticks.
        let phase = self.ticks % 16;
        let mut i = 0;
        while i < self.all.len() {
            if self.all[i].id as u64 % 16 == phase {
                self.think(r, i, t);
            }
            i += 1;
        }
        for i in 0..self.all.len() {
            let c = &self.all[i];
            if c.hers || c.iron == 0 { continue }
            let legs = self.legs(r, Some(i));
            let heavy = !c.space && !legs.flies;
            if heavy && inside(c.p) {
                let (p, fall) = self.sink(c.p, c.fall, dt, legs, false);
                if p != c.p || fall != c.fall { (self.all[i].p, self.all[i].fall) = (p, fall) }
            }
            let c = &self.all[i];
            let heavy = heavy && !self.watery(cell(c.p));
            if t < c.trapped || t < c.still || c.v == [0.0; 3] || c.fuel.energy <= 0.0 {
                continue;
            }
            let p = [c.p[0] + c.v[0] * dt, c.p[1] + c.v[1] * dt, c.p[2] + c.v[2] * dt];
            let shut = |s: &(crate::things::Spot, At, f32, f64)| s.0 != crate::things::Spot::Jam && dist(s.1, At { space: c.space, p }) < s.2 && dist(s.1, c.at()) >= s.2;
            if self.spots.iter().any(shut) {
                self.all[i].v = [0.0; 3];
                continue;
            }
            if c.space {
                if (1.0..=64.0).contains(&p[2]) { self.all[i].p = p } else { self.all[i].v = [0.0; 3] }
            } else if heavy {
                // On legs it goes along the ground, and hops up a ledge that is not too high for it.
                let p = [p[0], p[1], c.p[2]];
                let (from, to) = (cell(c.p), cell(p));
                if !inside(p) { self.all[i].v = [0.0; 3] }
                else if self.grid[to] < ROCK && self.may_be_in(r, c, self.grid[self.land(to, legs.trees)]) {
                    if self.grid[to] == r.home[c.sp as usize] { self.all[i].left = p }
                    self.all[i].p = p;
                } else if c.fall == 0.0 {
                    match self.ledge(from, to).filter(|&k| self.may_be_in(r, c, self.grid[self.land(to - k * N * N, legs.trees)])) {
                        Some(k) => self.all[i].fall = -self.pull.push(k as f32 + 0.15),
                        None => self.all[i].v = [0.0; 3],
                    }
                }
            } else if inside(p) && (self.may_be_in(r, c, self.grid[cell(p)]) || (c.spent > 0.0 && self.grid[cell(p)] < ROCK)) {
                if self.grid[cell(p)] == r.home[c.sp as usize] {
                    self.all[i].left = p;
                }
                self.all[i].p = p;
            } else {
                self.all[i].v = [0.0; 3]; // it turns back at the edge
            }
        }
        self.larder.remains.retain(|x| t < x.gone);
        self.spots.retain(|x| t < x.3);
        crate::origin::renew(self, r, t);
        self.newcomers(r);
        if self.ticks % TICKS as u64 == 1 { self.settle(); self.fade(r) }
        self.dead.retain(|x| t - x.0 <= 60.0);
        if self.all.iter().any(|c| c.iron == 0) {
            self.all.retain(|c| c.iron > 0);
        }
    }

    /// Every message on its way is gone.
    pub fn quiet(&mut self) {
        self.signals.clear();
        self.turns.clear();
    }
    /// Start sending a message, one letter for each cycle of its channel.
    pub fn send(&mut self, from: At, by: u32, hz: u8, amp: f32, letters: f64, t: f64, says: Message) {
        self.signals.push(Signal { t, send: letters / hz as f64, from, by, hz, amp, says, whole: false, fading: 1.0, due: None });
    }

    fn reply(&mut self, r: &Rules, who: u32, hz: u8, t: f64, asked: f64, text: Value) {
        let Some(i) = self.at(who) else { return };
        let (from, amp) = (self.all[i].at(), r.iron_amp * self.all[i].iron as f32);
        let fuel = &mut self.all[i].fuel;
        if fuel.energy <= 0.0 {
            return; // it has nothing left to answer with
        }
        fuel.energy = (fuel.energy - r.energy.send(r.reply_letters, amp)).max(0.0);
        self.send(from, who, hz, amp, r.reply_letters, t, Message::Reply { asked, text });
    }
    fn pause(&mut self, r: &Rules, hz: u8) -> f64 {
        self.rng.f() as f64 * r.pause * r.reply_letters / hz as f64
    }

    /// When a call goes to many, each answers after a random pause, and only
    /// if it hears nothing on the channel where it stands.
    fn take_turns(&mut self, r: &Rules, t: f64) {
        let mut k = 0;
        while k < self.turns.len() {
            let (who, hz, at, hush) = (self.turns[k].who, self.turns[k].hz, self.turns[k].at, self.turns[k].hush);
            let ear = self.ear(who);
            if ear.is_none() || t > self.turns[k].heard + r.give_up {
                self.turns.swap_remove(k);
                continue;
            }
            if t < at {
                k += 1;
                continue;
            }
            match self.quiet_at(r, ear.unwrap(), who, hz, t) {
                Some(end) => (self.turns[k].at, self.turns[k].hush) = (end, true),
                None if hush => (self.turns[k].at, self.turns[k].hush) = (t + self.pause(r, hz), false),
                None => {
                    let d = self.turns.swap_remove(k);
                    self.reply(r, who, hz, t, d.asked, d.text);
                    continue;
                }
            }
            k += 1;
        }
    }
    /// If a message on this channel is passing here now, when the last such one ends.
    fn quiet_at(&self, r: &Rules, at: At, who: u32, hz: u8, t: f64) -> Option<f64> {
        self.signals.iter().filter(|s| s.hz == hz && s.by != who).filter_map(|s| {
            let w = self.told(r, s.from, at, hz);
            let first = s.t + w.delay;
            (first < t && t < first + s.send && s.at_end(&w) >= 1.0).then_some(first + s.send)
        }).reduce(f64::max)
    }

    /// Where a listener is now. Daughter in a body listens as herself, so that body does not.
    fn ear(&self, who: u32) -> Option<At> {
        if who == 0 {
            return if self.her.here { self.her.at() } else { None };
        }
        self.at(who).map(|i| &self.all[i]).filter(|c| c.iron > 0 && !c.hers).map(|c| c.at())
    }

    /// Hand over every message whose last letter has arrived.
    fn deliver(&mut self, r: &Rules, t: f64) {
        if self.signals.is_empty() {
            return;
        }
        let mut k = 0;
        while k < self.signals.len() {
            let s = &self.signals[k];
            let end = s.t + s.send;
            if t < end {
                k += 1;
                continue;
            }
            let mut due = match self.signals[k].due.take() {
                Some(d) => d,
                None => {
                    // All sent: work out when it reaches each one it is meant for.
                    let s = &self.signals[k];
                    let farthest = if s.whole { 1e9 } else { 1.0 / s.fading } * s.amp.max(1.0).ln() * r.base.iter().fold(0.0f32, |a, &b| a.max(b)) * (8.0 / s.hz as f32).sqrt();
                    let hears: Vec<u32> = match &s.says {
                        Message::Reply { .. } => vec![0],
                        Message::Mind(x) => self.all.iter().filter(|c| c.sp == x.sp && c.id != s.by && !c.hers && c.psyche.as_ref().is_some_and(|p| p.mind == x.mind) && self.hears(r, c) >= s.hz).map(|c| c.id).collect(),
                        Message::Command { to, only, any, .. } => self.all.iter()
                            .filter(|c| !c.hers && to.map_or(true, |x| x == c.id) && only.map_or(true, |x| x == c.sp) && (*any || self.hears(r, c) >= s.hz))
                            .map(|c| c.id).collect(),
                    };
                    hears.into_iter().filter_map(|who| {
                        let at = self.ear(who)?;
                        // A few cells more than it can carry, for listeners on the move.
                        (dist(s.from, at) <= farthest + 4.0).then(|| (end + self.way(r, s.from, at, s.hz).delay, who))
                    }).collect()
                }
            };
            due.sort_by(|a, b| a.0.total_cmp(&b.0).then(a.1.cmp(&b.1)));
            let now = due.partition_point(|d| d.0 <= t);
            let later = due.split_off(now);
            self.signals[k].due = Some(later);
            for (_, who) in due {
                let Some(at) = self.ear(who) else { continue };
                let s = &self.signals[k];
                let w = self.told(r, s.from, at, s.hz);
                let when = end + w.delay;
                if when > t {
                    // It moved away while the signal was on its way.
                    self.signals[k].due.as_mut().unwrap().push((when, who));
                    continue;
                }
                let amp = s.at_end(&w);
                if amp < 1.0 {
                    continue;
                }
                let clear = self.clear(r, k, who, at, amp, when);
                match &self.signals[k].says {
                    Message::Reply { asked, text } => {
                        let (asked, v) = (*asked, text.clone());
                        let (by, from, hz) = (self.signals[k].by, self.signals[k].from, self.signals[k].hz);
                        crate::daughter::answered(self, r, by, from, hz, asked, v, clear, when);
                    }
                    Message::Command { verb, to, aim, .. } if clear => {
                        let aim = aim.clone();
                        let (verb, hz, alone, asked) = (*verb, self.signals[k].hz, to.is_some(), self.signals[k].t);
                        let Some(text) = crate::daughter::obey(self, r, who, verb, &aim, hz, when) else { continue };
                        if alone {
                            self.reply(r, who, hz, when, asked, text);
                        } else {
                            let at = when + self.pause(r, hz);
                            self.turns.push(Turn { who, hz, heard: when, at, hush: false, asked, text });
                        }
                    }
                    Message::Mind(x) if clear => { let (x, by) = (x.parts(), self.signals[k].by); crate::mind::told(self, r, who, by, x, when) }
                    _ => {} // jammed: it cannot tell what was asked, so it says nothing
                }
            }
            k += 1;
        }
        // One that has passed everywhere is kept while it could still have
        // overlapped a slower message that has not finished arriving.
        let oldest = self.signals.iter().filter(|s| s.due.as_ref().map_or(true, |d| !d.is_empty())).map(|s| s.t).fold(t, f64::min);
        let across = (3.0 * (N * N) as f32).sqrt() as f64 / r.carry.iter().fold(f32::MAX, |a, &b| a.min(b)) as f64;
        self.signals.retain(|s| s.due.as_ref().map_or(true, |d| !d.is_empty()) || s.t + s.send + across >= oldest);
    }

    /// Whether signal `k` can be told apart from every other message that
    /// overlaps it on its channel where `who` is listening.
    fn clear(&self, r: &Rules, k: usize, who: u32, at: At, amp: f32, last: f64) -> bool {
        let s = &self.signals[k];
        if self.spots.iter().any(|x| x.0 == crate::things::Spot::Jam && dist(x.1, at) <= x.2) {
            return false;
        }
        let first = last - s.send;
        self.signals.iter().enumerate().filter(|(j, o)| *j != k && o.hz == s.hz && o.by != who && o.t < last).all(|(_, o)| {
            let w = self.told(r, o.from, at, o.hz);
            let from = o.t + w.delay;
            from >= last || from + o.send <= first || amp >= 2.0 * o.at_end(&w)
        })
    }

    /// Take one iron from each end. False if nothing was lost.
    pub fn hurt(&mut self, r: &Rules, i: usize, cause: usize) -> bool {
        let t = self.time();
        let by_her = self.all[i].hers || self.her.at().is_some_and(|a| dist(a, self.all[i].at()) <= crate::things::REACH);
        let c = &mut self.all[i];
        if c.iron == 0 {
            return false;
        }
        if c.iron == 1 && self.her.here && self.her.law.no_death > 0.0 && self.her.at().is_some_and(|a| dist(a, c.at()) <= self.her.law.no_death) {
            return false; // nothing near her can die
        }
        if cause < 2 && c.hers && { let k = self.her.stat("blows_spared").1; k > 0.0 && self.rng.chance(k) } {
            let id = c.id;
            self.say("daughter", "A blow against her did nothing.".into(), id);
            return false;
        }
        let (id, hers) = (c.id, c.hers);
        if cause < 2 && hers && crate::genes::spares(self, id) {
            self.say("daughter", "The first blow against this body did nothing.".into(), id);
            return false;
        }
        let c = &mut self.all[i];
        if cause < 2 && by_her && self.her.here && self.her.guard > 0 {
            self.her.guard -= 1;
            let id = c.id;
            self.say("daughter", format!("A blow was blocked. {} more will be.", self.her.guard), id);
            return false;
        }
        if c.iron == 1 && c.hers && self.her.has("revive", t) {
            c.iron = self.her.boost("revive", t).1 as u8;
            let id = c.id;
            self.her.boosts.retain(|b| b.what != "revive");
            self.say("daughter", "The body she is in died, and came back.".into(), id);
            return true;
        }
        c.iron -= 1;
        let (space, p) = (c.space, c.p);
        if let Some(s) = &mut c.psyche { s.hurt(matches!(cause, 0 | 1 | 4), space, p, t) }
        self.her.struck |= c.hers;
        if c.hers { self.her.struck_at = Some(self.ticks as f64 / TICKS as f64) }
        let (id, left, hers, sp) = (c.id, c.iron, c.hers, c.sp as usize);
        let name = &r.species[sp].name;
        if cause < DROWNED { self.lost[cause] += 1; self.lost_by[sp][cause] += 1 }
        let how = ["took a blow", "was fed on", "was trapped", "went hungry", "was struck by its food", "ran out of breath"][cause];
        if left == 0 {
            crate::jobs::over(self, r, i);
            self.left_by(r, i);
            self.dead.push((t, self.all[i].clone()));
            self.deaths += 1;
            self.count[sp] -= 1;
            {
                let c = &self.all[i];
                let gone = self.time() + r.energy.remains_last;
                self.larder.remains.push(Remains { at: c.at(), left: r.energy.diets[sp].store * if cause == 1 { r.scraps } else { 0.5 }, gone });
            }
            self.say("death", format!("{name} {id} {how}. No iron left, so it died."), id);
        } else {
            self.say("iron", format!("{name} {id} {how}. {left} Fe left on each end."), id);
        }
        if left == 0 && hers && cause != DROWNED {
            self.her.fell = Some((self.all[i].at(), t));
            // She wakes in the nearest Liminal cell.
            let at = if self.all[i].space { [self.her.over[0], self.her.over[1], TOP as f32 + 0.5] } else { self.all[i].p };
            let c = (0..self.grid.len()).filter(|&c| LIMINAL.contains(&self.grid[c])).map(center)
                .min_by(|a, b| line(*a, at).total_cmp(&line(*b, at)));
            self.her.body = None;
            self.her.realm = crate::daughter::Realm::Map;
            self.her.p = c.unwrap_or(at);
            let (far, from) = (self.her.law.step_out, self.all[i].at());
            if far > 0.0 {
                let near: Vec<(u32, At)> = self.all.iter().filter(|c| c.iron > 0 && dist(c.at(), from) <= far).map(|c| (c.id, c.at())).collect();
                let n = near.len();
                for (id, at) in near { self.her.known.insert(id, (at, t)); }
                self.her.stop(&format!("The body she was in died. For 30 seconds she can step straight into any of the {n} creatures near it, with \"become\"."));
            } else { self.her.stop("The body she was in died. She woke in Liminal."); }
        }
        true
    }

    fn think(&mut self, r: &Rules, i: usize, t: f64) {
        let c = &self.all[i];
        if c.iron == 0 {
            return;
        }
        let (sp, id, at, moves, hers) = (c.sp as usize, c.id, c.at(), c.g.moves(), c.hers);
        let hears = self.hears(r, c);
        let dt = 0.25;
        let able = self.burn(r, i, dt, t);
        if self.all[i].iron == 0 {
            return;
        }
        // Accidents. Forms that never move cannot be made immobile.
        let held = t < self.all[i].held || (hers && self.her.airborne());
        if !held && self.rng.chance(dt / r.guess("blow_every_seconds")) {
            self.hurt(r, i, 0);
        }
        if moves && !held && t >= self.all[i].trapped && self.rng.chance(dt / r.guess("trapped_every_seconds")) {
            self.all[i].trapped = t + r.guess("trapped_for_seconds") as f64;
            self.hurt(r, i, 2);
        }
        if self.all[i].iron == 0 {
            return;
        }
        let working = crate::jobs::ready(self, r, i, able, t);
        let mut goal: Option<At> = None;
        let (mut chase, mut stop) = (1.0, 0.8);
        let asleep = !hers && self.asleep(r, sp as u8, at);
        if !hers && crate::jam::plays(self, id) { return crate::jam::moves(self, r, i, able && t >= self.all[i].trapped) }
        crate::mind::live(self, r, i, working, t);
        let moves = moves && self.all[i].reads().moves();
        let hungry = self.hungry(r, &self.all[i]);
        let was = self.all[i].hunting;
        self.all[i].hunting = false;
        // Eating: when hungry it eats what it touches, goes for prey it
        // notices or senses, or looks for food that grows.
        if hungry {
            let ate = self.mouthful(r, Some(i), t).is_some();
            if ate { let c = &mut self.all[i]; let (space, p) = (c.space, c.p); if let Some(s) = &mut c.psyche { s.fed(space, p, t) } }
            if self.all[i].iron == 0 {
                return; // its food struck back
            }
            if able && moves && !hers && !working {
                // Outside its hours it hunts only when it is under half its store.
                let calm = t < self.all[i].calm || (asleep && self.all[i].fuel.energy >= 0.5 * r.energy.diets[sp].store);
                let pal = crate::jam::pal(self, id, t); // it does not strike who it has played with
                let prey = (0..if calm { 0 } else { self.all.len() })
                    .filter(|&j| r.eats[sp].contains(&self.all[j].sp) && !(pal && self.all[j].hers) && !crate::jobs::spares(self, i, j) && self.huntable(r, &self.all[j]))
                    .map(|j| (j, dist(self.all[j].at(), at)))
                    .map(|(j, d)| (j, if self.all[j].hers { d / if was { self.her.stat("chase_length").0 } else { self.her.stat("noticed_from").0 } } else { d }))
                    .filter(|&(j, _)| !self.too_deep(r, i, self.all[j].at()))
                    .filter(|&(j, d)| d <= r.energy.notice || (d <= r.bio_max && self.felt(r, &self.all[j], at, hears)))
                    .min_by(|a, b| a.1.total_cmp(&b.1));
                goal = match prey {
                    Some((j, _)) => {
                        chase = r.energy.chase * self.all[i].psyche.as_ref().map_or(1.0, |s| s.now.chase);
                        self.all[i].hunting = true;
                        if self.all[j].hers { self.her.hunter = Some((self.all[i].id, t)) }
                        Some(self.all[j].at())
                    }
                    None if ate => Some(at), // it stays while there may be more
                    None => self.forage(r, i, t),
                };
            }
        }
        if !hungry && !at.space && self.zone(at) != r.home[sp] {
            // Fed, so it goes back to where it left its own zone.
            goal = Some(At { space: false, p: crate::jobs::homeward(self, r, i).unwrap_or(self.all[i].left) });
            stop = 0.05;
        }
        if !able {
            self.all[i].v = [0.0; 3];
            return;
        }
        let air = self.breathe(r, i, dt);
        if self.all[i].iron == 0 { return }
        // One with a program does its next bit of work; its own wishes wait.
        let task = if working { crate::jobs::work(self, r, i, t) } else { None };
        if t >= self.all[i].ready {
            if let Some(g) = self.reproduce(r, i, t) {
                goal = goal.or(Some(g));
            }
        }
        if hers || !moves {
            return;
        }
        let speed = r.guess("creature_speed_per_T") * r.species[sp].code.iter().filter(|&&l| l == 3).count().max(1) as f32;
        // Out of breath, it goes up for air before anything else.
        if air.is_some() {
            let speed = speed * 1.5 * self.all[i].fuel.pace(r, &r.energy.diets[sp], t);
            return self.get_about(r, i, t, air, 0.2, speed, hungry, false, true);
        }
        // A move of its mind goes before what the body would do by itself, but it does not lead it out of its zone.
        if self.all[i].psyche.is_some() {
            let out = !at.space && self.zone(at) != r.home[sp];
            let s = &self.all[i].psyche.as_ref().unwrap().now;
            if s.still && self.all[i].order.is_none() { self.all[i].v = [0.0; 3]; return }
            if let Some((space, p)) = s.goal.filter(|_| hungry || !out || s.errand) { (goal, stop) = (Some(At { space, p }), if s.errand { 0.2 } else { 0.8 }); chase = 1.0 }
            chase *= s.pace;
        }
        let speed = speed * chase * self.all[i].fuel.pace(r, &r.energy.diets[sp], t) * self.slowed(r, at, Some(sp as u8)) * if asleep { 0.5 } else { 1.0 };
        let c = &mut self.all[i];
        if let Some((o, until)) = c.order {
            if t > until && !(o == Order::Come && self.her.law.stay) {
                c.order = None;
            } else if o == Order::Stay {
                c.v = [0.0; 3];
                return;
            } else {
                goal = match o {
                    Order::Flee => self.her.at().map(|h| At { space: at.space, p: [0, 1, 2].map(|k| 2.0 * at.p[k] - h.p[k]) }),
                    Order::To(p) => Some(At { space: at.space, p }),
                    _ => self.her.at(),
                };
            }
        } else if let Some(p) = task {
            (goal, stop) = (Some(At { space: at.space, p }), 0.2);
        } else if c.friend && !hungry && c.psyche.as_ref().is_none_or(|s| s.told.is_none()) {
            // A friend stays near her.
            goal = self.her.at().filter(|h| dist(*h, at) > 5.0).or(goal);
        }
        let hunting = self.all[i].hunting;
        self.get_about(r, i, t, goal, stop, speed, hungry, asleep, hunting);
    }

    /// Try to reproduce. Returns where to go if a partner must be reached first.
    fn reproduce(&mut self, r: &Rules, i: usize, t: f64) -> Option<At> {
        let living = self.count[self.all[i].sp as usize];
        if living >= r.max_per {
            return None; // no place for young
        }
        let fit = |c: &Creature| c.fuel.energy >= r.energy.breed_needs * r.energy.diets[c.sp as usize].store;
        if !fit(&self.all[i]) {
            return None;
        }
        let me = &self.all[i];
        let (sp, id, at) = (me.sp, me.id, me.at());
        let s = &r.species[sp as usize];
        let partners: Vec<usize> = match s.repro {
            Repro::Asexual => vec![],
            Repro::Sexual => {
                let m = (0..self.all.len())
                    .filter(|&j| { let c = &self.all[j]; c.sp == sp && c.iron > 0 && c.male != me.male && t >= c.ready && fit(c) })
                    .min_by(|&a, &b| dist(self.all[a].at(), at).total_cmp(&dist(self.all[b].at(), at)))?;
                // They meet when one is inside the other's biofield.
                let other = &self.all[m];
                if !self.felt(r, other, at, 64) && !self.felt(r, me, other.at(), 64) {
                    return Some(other.at());
                }
                vec![m]
            }
            Repro::Information => {
                let mut o: Vec<usize> = (0..self.all.len()).filter(|&j| j != i && self.all[j].sp == sp && self.all[j].iron > 0).collect();
                let k = (1 + self.rng.below(r.guess("information_partners_max") as usize)).min(o.len());
                for a in 0..k {
                    let b = a + self.rng.below(o.len() - a);
                    o.swap(a, b);
                }
                o.truncate(k);
                o
            }
        };
        let mut ids = vec![i];
        ids.extend(&partners);
        let parents: Vec<(Genome, Vec<Mark>)> = ids.iter().map(|&j| (self.all[j].g, self.all[j].marks.clone())).collect();
        let parents: Vec<(Genome, &[Mark])> = parents.iter().map(|(g, m)| (*g, m.as_slice())).collect();
        // Every offspring is made; the ones that find a place are picked at random.
        let room = (r.max_per - living).min(s.offspring as usize);
        let had: u32 = parents.iter().map(|p| p.0.integrated()).max().unwrap_or(0);
        let mut kept: Vec<Genome> = Vec::with_capacity(room);
        let mut joined = 0u64;
        let hers = ids.iter().any(|&j| self.all[j].hers);
        let (sure, stronger) = (self.her.law.pass_on, if hers { self.her.law.children } else { 0 });
        let mutation = r.mutation * if self.all[i].hers { self.her.boost("mutation_chance", t).0 * self.her.stat("mutation").0 } else { 1.0 };
        for n in 0..s.offspring as usize {
            let g = offspring_with(&parents, mutation, sure, &mut self.rng);
            joined += (g.integrated() > had) as u64;
            if kept.len() < room {
                kept.push(g);
            } else {
                let k = self.rng.below(n + 1);
                if k < room {
                    kept[k] = g;
                }
            }
        }
        self.made += s.offspring as u64;
        self.joined += joined;
        let gap = r.guess("reproduce_every_seconds") as f64;
        for &j in &ids {
            if s.repro != Repro::Information || j == i {
                if !(self.all[j].hers && self.her.law.no_loss) { self.all[j].fuel.energy -= r.energy.breed_pays * r.energy.diets[sp as usize].store }
                self.all[j].ready = t + gap * (0.75 + 0.5 * self.rng.f() as f64);
            }
        }
        // Young are born beside the mother, or beside the one that started it.
        let mother = *ids.iter().find(|&&j| s.repro == Repro::Sexual && !self.all[j].male).unwrap_or(&i);
        let (mp, gen) = (self.all[mother].p, ids.iter().map(|&j| self.all[j].generation).max().unwrap() + 1);
        let pids: Vec<u32> = ids.iter().map(|&j| self.all[j].id).collect();
        let n = kept.len();
        for g in kept {
            let p = self.near(mp, r.home[sp as usize], r.guess("born_within_cells"));
            let male = s.repro == Repro::Sexual && self.rng.next() & 1 == 1;
            let id = self.add(r, sp, p, g, male, gen, pids.clone());
            if stronger > 0 { self.get(id).unwrap().iron += stronger }
        }
        let note = if joined > 0 { format!(" A pattern joined the genome of {joined}.") } else { String::new() };
        self.say("birth", format!("{} {id}: {} offspring, {n} found a place.{note}", s.name, s.offspring), id);
        None
    }

    /// Fill `out` with the summed amplitude of one channel across one depth level.
    pub fn field(&self, r: &Rules, hz: u8, depth: usize, out: &mut [f32]) {
        out.fill(if hz == r.still.0 { r.still.1 } else { 0.0 });
        let z = depth as f32 + 0.5;
        for c in self.all.iter().filter(|c| !c.space && r.species[c.sp as usize].channels.contains(&hz)) {
            let m = r.bio_max;
            if (c.p[2] - z).abs() > m {
                continue;
            }
            let lo = |v: f32| (v - m).max(0.0) as usize;
            let hi = |v: f32| ((v + m) as usize).min(N - 1);
            for y in lo(c.p[1])..=hi(c.p[1]) {
                for x in lo(c.p[0])..=hi(c.p[0]) {
                    out[y * N + x] += self.bio(r, c, At { space: false, p: [x as f32 + 0.5, y as f32 + 0.5, z] }, hz);
                }
            }
        }
        if hz == r.hum.0 {
            for p in &self.portals {
                let Some(from) = p.middle() else { continue };
                for y in 0..N {
                    for x in 0..N {
                        out[y * N + x] += self.sent(r, At { space: false, p: from }, At { space: false, p: [x as f32 + 0.5, y as f32 + 0.5, z] }, r.hum.1, hz);
                    }
                }
            }
        }
        // A message shows only where some of its letters are passing now.
        let t = self.time();
        for s in self.signals.iter().filter(|s| s.hz == hz && !s.from.space) {
            for y in 0..N {
                for x in 0..N {
                    let w = self.way(r, s.from, At { space: false, p: [x as f32 + 0.5, y as f32 + 0.5, z] }, hz);
                    let age = t - s.t - w.delay;
                    if age >= 0.0 && age < s.send {
                        out[y * N + x] += s.at_end(&w);
                    }
                }
            }
        }
    }
}

/// The rock, water and air of a section, before anything lives there.
pub fn ground(star: u8, body: u8, seed: u64, land: Option<&crate::planet::Land>, styled: bool, r: &Rules) -> (Rng, Vec<u8>, Vec<Portal>) {
    let style = r.systems.style(star, body);
    if let Some(s) = style.filter(|s| !s.air) {
        return (0..).find_map(|k| {
            let mut rng = Rng::new(seed.wrapping_add(k));
            let mut grid = s.moon(&mut rng);
            let p = open_portals(&mut grid, &mut Rng::new(seed.wrapping_add(k) ^ 0x90A7), r, star);
            p.iter().any(|p| p.zone == 4).then_some((rng, grid, p))
        }).unwrap()
    }
    let lay = style.filter(|_| styled && land.is_none()).map_or((0.5, 2), |s| s.lay());
    // A map with no room for a mountain is drawn again from the next seed.
    let hills = land.map_or(lay.1, |l| l.num("hills", 2.0) as usize);
    (0..).find_map(|k| {
        let mut rng = Rng::new(seed.wrapping_add(k));
        let mut grid = make_map(&mut rng, r, land, lay.0);
        let mut place = Rng::new(seed.wrapping_add(k) ^ 0x90A7);
        (raise(&mut grid, &mut place, r, hills) || land.is_some()).then(|| {
            let p = open_portals(&mut grid, &mut place, r, star);
            (rng, grid, p)
        })
    }).unwrap()
}

/// Coastline from two octaves of smooth noise, cut so that this share of the map is sea.
fn make_map(rng: &mut Rng, r: &Rules, land: Option<&crate::planet::Land>, share: f32) -> Vec<u8> {
    let h = crate::system::smooth(rng, &[(5, 1.0), (11, 0.35)]);
    let mut sorted = h.clone();
    sorted.sort_by(f32::total_cmp);
    let cut = sorted[(N as f32 * N as f32 * share) as usize];
    let sea = |x: usize, y: usize| land.map_or_else(|| h[y * N + x] < cut, |l| l.wet(x, y));
    let range = |n: &str| (r.levels[n][0].as_u64().unwrap_or(99) as usize, r.levels[n][1].as_u64().unwrap_or(0) as usize);
    let mut g = vec![ROCK; N * N * D];
    let w = r.shore_width;
    for y in 0..N {
        for x in 0..N {
            let wet = sea(x, y);
            let coast = (-w..=w).any(|a| (-w..=w).any(|b| {
                let (i, j) = (x as i32 + a, y as i32 + b);
                a.abs() + b.abs() <= w && i >= 0 && j >= 0 && i < N as i32 && j < N as i32 && sea(i as usize, j as usize) != wet
            }));
            let mut put = |n: &str, z: u8| {
                let (a, b) = range(n);
                for d in a..(b + 1).min(D) {
                    g[d * N * N + y * N + x] = z;
                }
            };
            put("Thin air", 1);
            put("Air", 2);
            if wet {
                put("Air over sea", 2);
                put("Sea", 6);
                put("Deep dark", 7);
            } else {
                put("Treetops over land", 3);
                put("Land", 4);
            }
            if coast {
                put("Shore", SHORE);
            }
        }
    }
    g
}

fn index([x, y, z]: [i32; 3]) -> Option<usize> {
    let n = N as i32;
    ((0..n).contains(&x) && (0..n).contains(&y) && (TOP as i32..D as i32).contains(&z)).then(|| ((z * n + y) * n + x) as usize)
}

/// Put up to `most` mountains on the land. False if there is no room for one.
fn raise(g: &mut [u8], rng: &mut Rng, r: &Rules, most: usize) -> bool {
    const APART: i32 = 12;
    let foot = r.mountain[0];
    let land = |x: i32, y: i32| index([x, y, foot[1]]).is_some_and(|c| g[c] == 4);
    let mut spots: Vec<(i32, i32)> = (0..N as i32).flat_map(|y| (0..N as i32).map(move |x| (x, y)))
        .filter(|&(x, y)| (-1..=foot[2]).all(|b| (-1..=foot[2]).all(|a| land(x + a, y + b)))).collect();
    let mut n = 0;
    while n < most && !spots.is_empty() {
        let (x, y) = spots[rng.below(spots.len())];
        for &[top, bottom, wide, inset] in &r.mountain {
            for z in top..=bottom {
                for b in 0..wide {
                    for a in 0..wide {
                        g[index([x + inset + a, y + inset + b, z]).unwrap()] = ROCK;
                    }
                }
            }
        }
        spots.retain(|s| (s.0 - x).abs().max((s.1 - y).abs()) >= APART);
        n += 1;
    }
    n > 0
}

/// One portal in a mountain wall, one under the ground and one on the body
/// itself, each to a fixed address in a Liminal space of this star.
fn open_portals(g: &mut [u8], rng: &mut Rng, r: &Rules, star: u8) -> Vec<Portal> {
    let (x, y, z) = ([1, 0, 0], [0, 1, 0], [0, 0, 1]);
    let faces = [(2u8, [1, 0, 0], y, z), (2, [-1, 0, 0], y, z), (2, [0, 1, 0], x, z), (2, [0, -1, 0], x, z), (4, [0, 0, -1], x, y), (4, [0, 0, -1], y, x)];
    let go = |p: [i32; 3], a: [i32; 3], i: i32, b: [i32; 3], j: i32| [0, 1, 2].map(|k| p[k] + a[k] * i + b[k] * j);
    let spaces: Vec<u8> = (0..r.liminal.len()).filter(|&i| r.liminal[i].star == star).map(|i| i as u8).collect();
    let mut out = vec![];
    for zone in [2u8, 4, 0] {
        let mut can = vec![];
        for &(_, front, a, b) in faces.iter().filter(|f| f.0 == zone) {
            let bare = |p: [i32; 3]| index(p).is_some_and(|c| g[c] == ROCK) && index(go(p, front, 1, a, 0)).is_some_and(|c| g[c] == zone);
            for c in TOP * N * N..g.len() {
                let p = [(c % N) as i32, (c / N % N) as i32, (c / N / N) as i32];
                if bare(p) {
                    can.extend(r.portal_sizes.iter().filter(|s| (0..s[0]).all(|i| (0..s[1]).all(|j| bare(go(p, a, i, b, j))))).map(|&s| (p, front, a, b, s)));
                }
            }
        }
        let to = spaces[rng.below(spaces.len())];
        let v = (0..r.liminal[to as usize].dims).map(|_| rng.below(64) as f32).collect();
        let (mut cells, mut ahead, mut size) = (vec![], vec![], r.portal_sizes[rng.below(r.portal_sizes.len())]);
        if zone != 0 {
            if can.is_empty() {
                continue;
            }
            let (p, front, a, b, s) = can[rng.below(can.len())];
            size = s;
            for j in 0..s[1] {
                for i in 0..s[0] {
                    let q = go(p, a, i, b, j);
                    cells.push(index(q).unwrap());
                    ahead.push(index(go(q, front, 1, a, 0)).unwrap());
                }
            }
            for &c in &cells {
                g[c] = PORTAL;
            }
        }
        out.push(Portal { zone, size, cells, front: ahead, to, v });
    }
    out
}
impl Portal {
    /// The clear cell in front of its middle.
    pub fn middle(&self) -> Option<P> {
        let [w, h] = self.size.map(|x| x as usize);
        self.front.get(h / 2 * w + w / 2).map(|&c| center(c))
    }
}

/// The speed that holds an orbit: 64 / sqrt(height).
pub fn steady(height: f32) -> f32 {
    64.0 / height.max(1.0).sqrt()
}
