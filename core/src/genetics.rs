//! The strand and everything that happens to it: reading, writing, mixing,
//! methylation, integration and mutation. Letters count A=0 C=1 G=2 T=3.
use serde_json::Value;

pub const MAX: usize = 12; // most verbs, senses or rates one strand can hold
const LETTERS: &[u8; 4] = b"ACGT";

#[derive(Clone)]
#[derive(serde::Serialize, serde::Deserialize)]
pub struct Rng(u64);
impl Rng {
    pub fn new(seed: u64) -> Self {
        Rng(seed.wrapping_mul(0x9E37_79B9_7F4A_7C15) ^ 0xA076_1D64_78BD_642F)
    }
    #[inline]
    pub fn next(&mut self) -> u64 {
        // splitmix64
        self.0 = self.0.wrapping_add(0x9E37_79B9_7F4A_7C15);
        let mut z = self.0;
        z = (z ^ (z >> 30)).wrapping_mul(0xBF58_476D_1CE4_E5B9);
        z = (z ^ (z >> 27)).wrapping_mul(0x94D0_49BB_1331_11EB);
        z ^ (z >> 31)
    }
    #[inline]
    pub fn below(&mut self, n: usize) -> usize {
        (((self.next() >> 32) * n as u64) >> 32) as usize
    }
    #[inline]
    pub fn f(&mut self) -> f32 {
        (self.next() >> 40) as f32 / (1u64 << 24) as f32
    }
    pub fn chance(&mut self, p: f32) -> bool {
        self.f() < p
    }
}

/// The heritable part of a strand. A pattern that has joined the genome (a CTC
/// block) is one bit, numbered by its pair, kept beside the block it acts on.
#[derive(Clone, Copy, PartialEq, Debug, Default)]
#[derive(serde::Serialize, serde::Deserialize)]
pub struct Genome {
    pub nv: u8,
    pub ns: u8,
    pub nr: u8,
    #[serde(deserialize_with = "up_to_max")]
    pub verb: [u8; MAX],
    #[serde(deserialize_with = "up_to_max")]
    pub sense: [u8; MAX],
    #[serde(deserialize_with = "up_to_max")]
    pub rate: [u8; MAX],
    #[serde(deserialize_with = "up_to_max")]
    pub verb_p: [u16; MAX],
    #[serde(deserialize_with = "up_to_max")]
    pub sense_p: [u16; MAX],
    #[serde(deserialize_with = "up_to_max")]
    pub rate_p: [u16; MAX],
    pub code_p: u16,
}

/// Reads a list of up to MAX. What was saved when a strand could hold six still opens.
pub fn up_to_max<'de, D: serde::Deserializer<'de>, T: serde::Deserialize<'de> + Default>(d: D) -> Result<[T; MAX], D::Error> {
    let v: Vec<T> = serde::Deserialize::deserialize(d)?;
    if v.len() > MAX { return Err(serde::de::Error::custom("too many blocks of one kind")) }
    let mut v = v.into_iter();
    Ok(std::array::from_fn(|_| v.next().unwrap_or_default()))
}

#[derive(Clone, Copy, PartialEq, Debug)]
#[derive(serde::Serialize, serde::Deserialize)]
pub enum Slot {
    Code,
    Verb(u8),
    Sense(u8),
    Rate(u8),
}

/// A methylated pair on one individual. `at` is the first letter's place in
/// the descriptor (or in the species code).
#[derive(Clone, Copy, PartialEq, Debug)]
#[derive(serde::Serialize, serde::Deserialize)]
pub struct Mark {
    pub slot: Slot,
    pub at: u8,
    pub pair: u8,
}

#[derive(Clone, Copy, PartialEq, Debug)]
pub enum Repro {
    Asexual,
    Sexual,
    Information,
}

pub struct Species {
    pub name: String,
    pub zone_code: [u8; 2],
    pub code: [u8; 6],
    pub channels: [u8; 2],
    pub repro: Repro,
    pub offspring: u32,
    pub iron: u8,
    pub companion: Option<u8>,
    pub base: Genome,
    pub life: Vec<u8>, // how it lives and breeds, as living::Life reads it. These blocks do not mutate
    pub native_pair: u8,
    pub native_slot: Slot,
    pub native_at: u8,
    pub role: u8,  // what it does on a planet, as in life::ROLES
    pub realm: u8, // as in life::REALMS
}

pub fn letter(c: u8) -> Option<u8> {
    LETTERS.iter().position(|&l| l == c).map(|p| p as u8)
}
pub fn letters(v: usize, n: usize) -> String {
    (0..n).rev().map(|i| LETTERS[(v >> (2 * i)) & 3] as char).collect()
}
pub fn value(s: &str) -> Option<usize> {
    s.bytes().try_fold(0usize, |a, c| Some(a * 4 + letter(c)? as usize))
}

impl Genome {
    pub fn max_rate(&self) -> u8 {
        (0..self.ns as usize).map(|i| self.rate_of(i)).max().unwrap_or(0)
    }
    /// Hz of sense `i`. If rates run out, the last one covers the rest.
    pub fn rate_of(&self, i: usize) -> u8 {
        if self.nr == 0 { 1 } else { self.rate[i.min(self.nr as usize - 1)] + 1 }
    }
    /// Takes on the verbs its species has gained since this strand was saved. New ones always stand at the end.
    pub fn catch_up(&mut self, base: &Genome) {
        for i in self.nv as usize..base.nv as usize {
            (self.verb[i], self.verb_p[i]) = (base.verb[i], 0);
        }
        self.nv = self.nv.max(base.nv);
    }
    pub fn has_verb(&self, v: u8) -> bool {
        self.verb[..self.nv as usize].contains(&v)
    }
    /// A form can move if one of its verbs is a Travel verb (first letter T).
    pub fn moves(&self) -> bool {
        self.verb[..self.nv as usize].iter().any(|v| v >> 4 == 3)
    }
    pub fn integrated(&self) -> u32 {
        self.code_p.count_ones()
            + (0..MAX).map(|i| self.verb_p[i].count_ones() + self.sense_p[i].count_ones() + self.rate_p[i].count_ones()).sum::<u32>()
    }
    pub fn has_pattern(&self, pair: u8) -> bool {
        let b = 1 << pair;
        self.code_p & b != 0 || (0..MAX).any(|i| (self.verb_p[i] | self.sense_p[i] | self.rate_p[i]) & b != 0)
    }
    fn bits(&mut self, s: Slot) -> &mut u16 {
        match s {
            Slot::Code => &mut self.code_p,
            Slot::Verb(i) => &mut self.verb_p[i as usize],
            Slot::Sense(i) => &mut self.sense_p[i as usize],
            Slot::Rate(i) => &mut self.rate_p[i as usize],
        }
    }
}

/// The letters a mark could sit on, for one slot.
pub fn slot_letters(sp: &Species, g: &Genome, s: Slot) -> Vec<u8> {
    let d = |v: u8| vec![v >> 4 & 3, v >> 2 & 3, v & 3];
    match s {
        Slot::Code => sp.code.to_vec(),
        Slot::Verb(i) => d(g.verb[i as usize]),
        Slot::Sense(i) => d(g.sense[i as usize]),
        Slot::Rate(i) => d(g.rate[i as usize]),
    }
}

/// Methylate one pair. Refuses anything the design rules out.
pub fn methylate(sp: &Species, g: &Genome, marks: &mut Vec<Mark>, pair: u8, slot: Slot) -> Result<Mark, String> {
    if marks.len() >= 3 {
        return Err("this animal already holds three methylated pairs".into());
    }
    let l = slot_letters(sp, g, slot);
    let mut found = false;
    for at in 0..l.len() - 1 {
        if l[at] * 4 + l[at + 1] != pair {
            continue;
        }
        found = true;
        let clash = marks.iter().any(|m| m.slot == slot && (m.at as i32 - at as i32).abs() < 2);
        if !clash {
            let m = Mark { slot, at: at as u8, pair };
            marks.push(m);
            return Ok(m);
        }
    }
    Err(if found { "those letters are already in a methylated pair" } else { "the pair is not there to methylate" }.into())
}

/// One offspring. Each block comes from one parent with equal chance; a sense
/// keeps its own rate. A methylated pair joins the genome only if its block was
/// taken and one random letter matches the pair's first letter.
#[inline]
pub fn offspring(parents: &[(Genome, &[Mark])], mutation: f32, rng: &mut Rng) -> Genome {
    offspring_with(parents, mutation, false, rng)
}
/// With `sure`, every written pattern joins.
pub fn offspring_with(parents: &[(Genome, &[Mark])], mutation: f32, sure: bool, rng: &mut Rng) -> Genome {
    let mut c = parents[0].0;
    let pick = |rng: &mut Rng| if parents.len() == 1 { 0 } else { rng.below(parents.len()) };
    let mut from = [[0u8; MAX]; 2];
    let code_from = pick(rng);
    c.code_p = parents[code_from].0.code_p;
    for i in 0..c.nv as usize {
        let p = pick(rng);
        from[0][i] = p as u8;
        c.verb[i] = parents[p].0.verb[i];
        c.verb_p[i] = parents[p].0.verb_p[i];
    }
    for i in 0..(c.ns.max(c.nr)) as usize {
        let p = pick(rng);
        from[1][i] = p as u8;
        let g = &parents[p].0;
        c.sense[i] = g.sense[i];
        c.sense_p[i] = g.sense_p[i];
        c.rate[i] = g.rate[i];
        c.rate_p[i] = g.rate_p[i];
    }
    for (p, (_, marks)) in parents.iter().enumerate() {
        for m in marks.iter() {
            let taken = match m.slot {
                Slot::Code => code_from == p,
                Slot::Verb(i) => from[0][i as usize] as usize == p,
                Slot::Sense(i) | Slot::Rate(i) => from[1][i as usize] as usize == p,
            };
            if sure || (taken && (rng.next() >> 62) as u8 == m.pair >> 2) {
                *c.bits(m.slot) |= 1 << m.pair;
            }
        }
    }
    if mutation > 0.0 {
        let n = (c.nv + c.ns + c.nr) as usize * 3;
        // Jump straight to the next mutated letter instead of testing each one.
        let ln = (1.0 - mutation).ln();
        let mut i = ((1.0 - rng.f()).ln() / ln) as usize;
        while i < n {
            let (b, shift) = (i / 3, 4 - 2 * (i % 3));
            let d = if b < c.nv as usize {
                &mut c.verb[b]
            } else if b < (c.nv + c.ns) as usize {
                &mut c.sense[b - c.nv as usize]
            } else {
                &mut c.rate[b - (c.nv + c.ns) as usize]
            };
            *d ^= (1 + rng.below(3) as u8) << shift; // always a different letter
            i += 1 + ((1.0 - rng.f()).ln() / ln) as usize;
        }
    }
    c
}

/// Write the strand out in the design's notation, block by block.
pub fn write(sp: &Species, g: &Genome, marks: &[Mark], male: bool, iron: u8) -> Vec<String> {
    let mut out = vec![];
    let show = |slot: Slot, head: &str| {
        let l = slot_letters(sp, g, slot);
        let mut s = head.to_string();
        for (i, &x) in l.iter().enumerate() {
            if marks.iter().any(|m| m.slot == slot && m.at as usize == i) {
                s.push('(');
            }
            s.push(LETTERS[x as usize] as char);
            if marks.iter().any(|m| m.slot == slot && m.at as usize + 1 == i) {
                s.push(')');
            }
        }
        s
    };
    fn ctc(out: &mut Vec<String>, bits: u16) {
        for p in 0..16 {
            if bits & (1 << p) != 0 {
                out.push(format!("CTC{}A", letters(p, 2)));
            }
        }
    }
    if iron > 0 {
        out.push("Fe".repeat(iron as usize) + "-");
    }
    out.push(sp.zone_code.iter().map(|&l| LETTERS[l as usize] as char).collect());
    out.push(show(Slot::Code, ""));
    ctc(&mut out, g.code_p);
    for i in 0..g.nv {
        out.push(show(Slot::Verb(i), "GCG"));
        ctc(&mut out, g.verb_p[i as usize]);
    }
    for i in 0..g.ns {
        out.push(show(Slot::Sense(i), "AGA"));
        ctc(&mut out, g.sense_p[i as usize]);
    }
    for i in 0..g.nr {
        out.push(show(Slot::Rate(i), "AAA"));
        ctc(&mut out, g.rate_p[i as usize]);
    }
    for &l in &sp.life { out.push(format!("GTA{}", letters(l as usize, 3))) }
    if let Some(c) = sp.companion {
        out.push(format!("TGT{}", letters(c as usize, 3)));
    }
    if !(male && sp.repro == Repro::Sexual) {
        out.push(letters(sp.offspring as usize - 1, 6));
    }
    out.push(
        match (sp.repro, male) {
            (Repro::Asexual, _) => "AAAAAA",
            (Repro::Information, _) => "GGGGGG",
            (_, true) => "TTTTTT",
            _ => "TTTTTTTTTTTT",
        }
        .into(),
    );
    if iron > 0 {
        out.push("-".to_string() + &"Fe".repeat(iron as usize));
    }
    out
}

pub struct Read {
    pub zone_code: [u8; 2],
    pub code: [u8; 6],
    pub genome: Genome,
    pub marks: Vec<Mark>,
    pub companion: Option<u8>,
    pub life: Vec<u8>,
    pub offspring: u32,
    pub repro: Repro,
    pub male: bool,
    pub iron: u8,
}

/// Read any strand in the design's notation: iron, parentheses and spaces allowed.
pub fn read(text: &str) -> Result<Read, String> {
    let t: String = text.split_whitespace().collect();
    let ends: Vec<&str> = t.split('-').collect();
    let (iron, dna) = match ends.len() {
        1 => (0, ends[0]),
        3 if ends[0] == ends[2] && ends[0].len() % 2 == 0 && ends[0] == "Fe".repeat(ends[0].len() / 2) => ((ends[0].len() / 2) as u8, ends[1]),
        _ => return Err("the iron must be the same on both ends".into()),
    };
    let (mut l, mut opens) = (vec![], vec![]);
    let mut open: Option<usize> = None;
    for c in dna.bytes() {
        match c {
            b'(' if open.is_none() => open = Some(l.len()),
            b')' if open.is_some_and(|o| l.len() == o + 2) => opens.push(open.take().unwrap()),
            _ => l.push(letter(c).ok_or(format!("{} is not a DNA letter here", c as char))?),
        }
    }
    if open.is_some() || l.len() < 20 || (l.len() - 8) % 6 != 0 {
        return Err("the strand does not divide into 2, then 6, then blocks of 6".into());
    }
    let blocks: Vec<&[u8]> = l[8..].chunks(6).collect();
    let n = blocks.len();
    let all = |b: &[u8], x: u8| b.iter().all(|&y| y == x);
    let (repro, male, tail) = if all(blocks[n - 1], 3) && n > 2 && all(blocks[n - 2], 3) {
        (Repro::Sexual, false, 3)
    } else if all(blocks[n - 1], 3) {
        (Repro::Sexual, true, 1)
    } else if all(blocks[n - 1], 0) {
        (Repro::Asexual, false, 2)
    } else if all(blocks[n - 1], 2) {
        (Repro::Information, false, 2)
    } else {
        return Err("the ending is not a form of reproduction".into());
    };
    let num = |b: &[u8]| b.iter().fold(0usize, |a, &x| a * 4 + x as usize);
    let offspring = if male { 0 } else { num(blocks[n - tail]) as u32 + 1 };
    let mut g = Genome::default();
    let (mut marks, mut companion) = (vec![], None);
    let mut life = vec![];
    let mut last = Slot::Code;
    let mut place = vec![(2usize, Slot::Code)]; // where markable letters start
    for (k, b) in blocks[..n - tail].iter().enumerate() {
        let d = num(&b[3..]) as u8;
        let mut add = |n: &mut u8, a: &mut [u8; MAX], f: fn(u8) -> Slot| -> Result<(), String> {
            if *n as usize == MAX {
                return Err(format!("more than {MAX} blocks of one kind"));
            }
            a[*n as usize] = d;
            last = f(*n);
            place.push((8 + k * 6 + 3, last));
            *n += 1;
            Ok(())
        };
        match letters(num(&b[..3]), 3).as_str() {
            "GCG" => add(&mut g.nv, &mut g.verb, Slot::Verb)?,
            "AGA" => add(&mut g.ns, &mut g.sense, Slot::Sense)?,
            "AAA" => add(&mut g.nr, &mut g.rate, Slot::Rate)?,
            "CTC" => *g.bits(last) |= 1 << (d >> 2),
            "TGT" => companion = Some(d),
            "GTA" => life.push(d),
            m => return Err(format!("{m} is not a marker")),
        }
    }
    for o in opens {
        let ok = place.iter().find(|(s, slot)| o >= *s && o + 1 < s + if *slot == Slot::Code { 6 } else { 3 });
        let (s, slot) = ok.ok_or("a methylated pair is outside a species code or descriptor")?;
        marks.push(Mark { slot: *slot, at: (o - s) as u8, pair: l[o] * 4 + l[o + 1] });
    }
    Ok(Read { zone_code: [l[0], l[1]], code: l[2..8].try_into().unwrap(), genome: g, marks, companion, life, offspring, repro, male, iron })
}

pub fn load(v: &Value) -> Result<Vec<Species>, String> {
    v["species"].as_array().ok_or("no species list")?.iter().map(|s| {
        let name = s["name"].as_str().unwrap_or("?").to_string();
        let r = read(s["strand"].as_str().unwrap_or("")).map_err(|e| format!("{name}: {e}"))?;
        // The native crystal mark is given as a block, e.g. GCG(CC)A.
        let block = s["time_crystal"]["methylated_block"].as_str().unwrap_or("");
        let plain: String = block.chars().filter(|c| c.is_ascii_alphabetic()).collect();
        let d = value(plain.get(3..).unwrap_or("")).unwrap_or(255) as u8;
        let pos = |a: &[u8; MAX], n: u8| a[..n as usize].iter().position(|&x| x == d).map(|i| i as u8);
        let g = &r.genome;
        let slot = match plain.get(..3) {
            Some("GCG") => pos(&g.verb, g.nv).map(Slot::Verb),
            Some("AGA") => pos(&g.sense, g.ns).map(Slot::Sense),
            _ => None,
        }.ok_or(format!("{name}: crystal block {block} is not in its strand"))?;
        let at = (block.find('(').unwrap_or(3) - 3) as u8;
        let l = [d >> 4, d >> 2 & 3, d & 3];
        let six = r.code.iter().fold(0usize, |a, &x| a * 4 + x as usize);
        Ok(Species {
            channels: [(six >> 6) as u8 + 1, (six & 63) as u8 + 1],
            native_pair: l[at as usize] * 4 + l[at as usize + 1],
            native_slot: slot,
            native_at: at,
            role: crate::life::ROLES.iter().position(|x| s["role"] == *x).ok_or(format!("{name} has no role"))? as u8,
            realm: crate::life::REALMS.iter().position(|x| s["realm"] == *x).ok_or(format!("{name} has no realm"))? as u8,
            iron: s["iron_per_end"].as_u64().unwrap_or(1) as u8,
            name, zone_code: r.zone_code, code: r.code, repro: r.repro, offspring: r.offspring,
            companion: r.companion, base: r.genome, life: r.life,
        })
    }).collect()
}
