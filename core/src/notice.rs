//! What she might point out: told once a second to the page, which picks the words and the moment.
use crate::daughter::Realm;
use crate::{energy::Kind, speech::from_her, system, world::*};
use serde_json::{json, Value};

const NEAR: f32 = 12.0; // cells

pub fn facts(w: &World, r: &Rules) -> Value {
    let (h, t) = (&w.her, w.time());
    let me = h.body.and_then(|b| w.at(b)).map(|i| &w.all[i]);
    let (fuel, diet) = me.map_or((&h.fuel, &r.energy.her), |c| (&c.fuel, &r.energy.diets[c.sp as usize]));
    let part = if h.worn.is_some() { 1.0 } else { fuel.energy / diet.store };
    let at = h.at().filter(|_| h.worn.is_none());
    let food = at.filter(|_| part < 0.5).and_then(|at| {
        let prey = me.into_iter().flat_map(|m| w.all.iter().filter(move |c| c.id != m.id && r.eats[m.sp as usize].contains(&c.sp) && w.huntable(r, c)).map(|c| (dist(c.at(), at), r.species[c.sp as usize].name.clone(), c.at())));
        let grown = diet.foods.iter().filter(|f| r.energy.foods[**f as usize].kind == Kind::Grows && !at.space)
            .filter_map(|&f| w.ripe_near(f, at, NEAR, t).map(|c| { let p = At { space: false, p: center(c) }; (dist(p, at), r.energy.foods[f as usize].name.clone(), p) }));
        prey.chain(grown).filter(|x| x.0 <= NEAR).min_by(|a, b| a.0.total_cmp(&b.0)).map(|x| json!({"name": x.1, "where": from_her(w, x.2)}))
    });
    let hunter = h.hunter.filter(|x| t - x.1 < 1.5).and_then(|x| w.at(x.0)).map(|i| &w.all[i]).map(|c| json!({"species": r.species[c.sp as usize].name, "where": from_her(w, c.at())}));
    let portals: Vec<Value> = crate::daughter::portals(w, r).into_iter().filter(|x| x.2 <= NEAR).map(|x| json!([format!("{}-{}-{}-{}", w.number, w.star, w.body, x.0), from_her(w, x.1)])).collect();
    // The way she is trying to go that is closed to her: up without a ship, or down where she cannot stand.
    let up = -h.drive[2];
    let stopped = if h.realm == Realm::Map && up > 0.0 && h.p[2] < TOP as f32 + 0.7 && system::can_fly(w, r).is_err() { Some("needs_ship") }
        else if h.realm == Realm::Space && up < 0.0 && h.trip.is_none() && h.p[2] < 4.3 && !w.firm { Some("no_ground") }
        else if h.realm == Realm::Space && up < 0.0 && h.trip.is_none() && h.p[2] < 2.3 && system::can_land(w, r, w.star, w.body).is_err() { Some("needs_suit") }
        else { None };
    json!({"in_orbit": crate::orbits::told(w, r), "breath": crate::breath::show(w, r), "gasped": h.gasped, "stopped": stopped, "time": t, "energy": part, "food": food, "hunter": hunter, "iron": me.map(|c| c.iron), "body": h.body, "portals": portals, "map": [w.number, w.star, w.body], "section": w.section,
        "liminal": matches!(h.realm, Realm::Liminal(_)), "names": h.names.iter().map(|n| json!([n.name, n.what, n.place])).collect::<Vec<_>>(), "p": h.at().map(|a| json!([a.space, a.p]))})
}
