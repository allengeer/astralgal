# Astral Gal

Astral Gal is the app for creating multi world universes that can be astrally travelled.

One player character, Daughter, explores worlds of DNA life across five zones: Sea, Land, Air, Space and Liminal. Every creature is built from a strand of letters that sets what it can do, sense and pass on. She can take on a creature's body, gather and build things, gain genes, name places and travel between planets, stars and Liminal spaces.

Play it: https://claude.ai/artifact/KoXwmGvm345R78Dmb7kP3f

## What is here

- `core/`: the simulator, in Rust, compiled for the browser and for the command line. `genetics.rs` is the strand, `world.rs` the map, Space, signals and creatures, `daughter.rs` her attributes and actions, `energy.rs` energy and food, `eyes.rs` and `smooth.rs` what she sees, `planet.rs` the globe, `jobs.rs` animals that follow programs, `lib.rs` the interface.
- `page/`: the browser display, and the loop that asks a model for Daughter's plans.
- `data/`: the game's data (species, objects, books, sounds, sprites, weather). `guesses.json` holds values the design does not set.
- `build.sh`: writes `dist/`, which is the finished page.
- `voice/`: fetches Daughter's voice, Everly, for `page/everly.js`: `node voice/get.mjs dist` after building (Node 18 or newer; add `--text` for a claude.ai page, which can't carry binary model files). She is spoken by [Phonon 31M](https://huggingface.co/gradium/phonon-31m-en) by Gradium (Apache 2.0), inside the browser. The page works without her.
- `local-mind/`: a program that runs a copy of the game on your own computer with a local model. See its README.

## Build and run

You need Rust with the `wasm32-unknown-unknown` target, and Python 3.

    rustup target add wasm32-unknown-unknown
    sh build.sh
    python3 -m http.server -d dist

Then open http://localhost:8000. Daughter's own planning uses Claude and works only when the page is open on claude.ai. Elsewhere you can move her and give her steps directly.

## Tests and command line

`cd core && cargo test --release` checks the design's rules.

After building, from the top folder:

    core/target/release/astralgal run 1200 1          # world seconds, seed
    core/target/release/astralgal survey 20 3600       # worlds, seconds each: which species last
    core/target/release/astralgal evolve Wolf 10000 20 # genetics alone
    core/target/release/astralgal read "GG CCCAAG …"
    core/target/release/astralgal bench

Set `ASTRALGAL_DATA` to use data from another folder.

## Saved games

A game is saved in the browser store `earthymartian`, the program's first name. Keep that name: saves are found by it.

## Licence

GPL-3.0, see `LICENSE`.
