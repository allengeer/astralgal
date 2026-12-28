#!/bin/sh
# Builds the command line tool and the web page. Needs Rust with the wasm32-unknown-unknown target.
set -e
cd "$(dirname "$0")"
(cd core && cargo build --release && cargo build --release --lib --target wasm32-unknown-unknown)
mkdir -p dist && cp page/index.html page/hall-art.js page/hall.js page/app.js page/art.js page/sound.js page/link.js page/everly.js page/keep.js data/play.js data/view.js data/companion-genome.js data/notice-icons.js page/notice.js page/ground.js page/globe.js page/curve.js page/flame.js page/orbit.js page/orrery.js data/styles.js page/girl.js page/ship.js data/planet.js data/weather.js data/progress.js data/memory.js page/mind.js data/books.js data/waves.js data/sprites.js data/sprite-kinds.js page/sight.js data/custom.js page/making.js page/lookup.js page/jobs.js page/psyches.js data/agents.js data/jam.js page/jamming.js page/shelf.js page/hearts.js page/lines.js page/works.js data/stories.js page/style.css page/icons.js page/calm.js page/detail.js dist/
python3 page/light.py dist/view.js
{ printf 'const SOUND_DATA = '; cat data/sounds.json; echo '; window.SOUND_DATA = SOUND_DATA;'; } > dist/sounds.js
{ printf 'const BOOKS_DATA = '; cat data/books.json; echo ';'; } > dist/library.js
printf 'const CORE = "%s";\n' "$(base64 < core/target/wasm32-unknown-unknown/release/astralgal.wasm | tr -d '\n')" > dist/core.js
{ for n in species:SPECIES world:WORLD guesses:GUESSES entities:ENTITIES progress:PROGRESS_DATA thoughts:THOUGHT_LINES notes:NOTES notices:NOTICE_LINES weather:WEATHER_DATA liminal:LIMINAL_WORDS stories:STORIES_DATA; do printf 'const %s = ' "${n#*:}"; cat "data/${n%%:*}.json"; echo ';'; done; echo 'window.LIMINAL_WORDS = LIMINAL_WORDS;'; } > dist/data.js
