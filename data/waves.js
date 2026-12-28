/* How every thing in the game looks in each of the ten wavelength bands. One drawing, any band, no picture files and no dependencies.

   const w = WAVES.make(world.wavelengths, entities)
   w.entity(e, bands)          the SVG of a fundamental, object, material or book in those bands. e is its entry in entities.json or books.json.
   w.art(name, svg, bands)     the same for a drawing of art.js: name is its name there, svg what ART[name]() gives. Returns the inside of the SVG, 200 x 200.
   w.sprite(spec, bands)       colors for a moving animal of ../sprites; spec is SPRITES.specs[name]
   w.learn(name, SPRITES.stuff(name))   lets w.art draw an animal that has no line below
   w.uri(svg)                  a data: address, for an <img> or a canvas
   w.made_of(e)                the names of what an entity's drawing is made of, such as ['metal', 'wood']; w.art_made_of(name, svg) for art.js
   w.bands                     world.wavelengths.bands
   w.color(substance, bands)   the color of one kind of stuff, such as the ground of a map: w.color('water', ['near_infrared'])
   bands is one id, such as 'x_ray', or a list of 2 or 3, shown as red, green and blue in the order of the list. ['red', 'green', 'blue'] is true color.
   Keep what you get: the same thing in the same bands is always the same picture.

   Each part of a drawing has one letter for what it is made of; its shade is that stuff's number in wavelengths.brightness.
   Drawings in art.js have real colors, so there red, green and blue are the drawing's own, and light and dark parts stay apart in the other bands.
   0 is drawn as a faint shape, not as pure black, so that a thing can still be found. What a band passes through is drawn half clear.
   X-ray adds bones, ultraviolet adds the marks on flowers and feathers. */
const WAVES = (() => {
  const STUFF = { l: 'leaf', w: 'wood', W: 'flesh_warm', C: 'flesh_cold', b: 'bone_shell', m: 'microbe_fungus', a: 'water', i: 'ice', h: 'haze', r: 'rock_earth', M: 'metal', g: 'glass_crystal', c: 'cloth_paper', f: 'fire_light', s: 'star_stuff', p: 'spirit' };
  const LETTER = Object.fromEntries(Object.entries(STUFF).map(([k, v]) => [v, k]));
  // One letter for each part of the drawing, in order; the last one holds for the rest.
  const THINGS = {
    // fundamentals
    Cell: 'mC', Enzyme: 'mC', Data: 'gf', Gradient: 'rMf', Noise: 'h', Latent: 'apappp', Potion: 'gwa', Treasure: 'wMMf', Mana: 'ap', 'Scrying glass': 'gfw', Trident: 'M', 'Siren song': 'p', Pearl: 'bfb', 'Living water': 'gh', 'Ferry coin': 'MMw', Abyss: 'arr', Seed: 'wl', Bone: 'b', Neuron: 'C', Weight: 'M', Token: 'MMf', Context: 'Mf', Blade: 'Mw', Shield: 'Mf', Rune: 'rf', Crystal: 'ggf', 'Golden apple': 'Mwl', Thread: 'wcc', Manna: 'ccf', 'Olive branch': 'wl', Brimstone: 'rf', Chain: 'M', Breath: 'h', Pollen: 'l', Goal: 'cccM', Reward: 'Mfc', Prompt: 'gf', Temperature: 'gMMf', Quest: 'cw', Die: 'bw', Spell: 'wfs', Ward: 'rrpp', 'Phoenix feather': 'fW', Thunderbolt: 'f', Halo: 'fcf', Wing: 'Wb', Ash: 'rh', Whisper: 'h', 'Amino acid': 'mC', Spore: 'mCm', Search: 'gwf', Model: 'ggf', Embedding: 'Mf', Attention: 'CCpp', Experience: 'rss', 'Save point': 'gff', Stardust: 's', Void: 'pf', Constellation: 'hs', 'World egg': 'bfC', Light: 'f', Grace: 'WWf', 'Fallen star': 'sf', Shadow: 'pph',
    // instruments
    'Drum kit': 'wMwMwM', 'Hand drum': 'cwc', 'Upright bass': 'www', 'Electric bass': 'wwM', 'Acoustic guitar': 'www', 'Electric guitar': 'wwM', Flute: 'bw', Saxophone: 'MM', Trumpet: 'MMM', Trombone: 'MMM', 'Lead voice': 'WW', 'Harmony voice': 'WW',
    // level 3
    Observatory: 'MrM', 'Weather station': 'M', "Tailor's workshop": 'ccw', Smithy: 'Mw', 'Fishing fleet': 'wcc', Farm: 'wlw', Bakery: 'rf', Harbor: 'M', Library: 'c', Hospital: 'rf', Apothecary: 'rwr', "Explorer's pack": 'c', "Thief's kit": 'cg', "Knight's armor": 'MMW', 'Royal regalia': 'MMg', Watchtower: 'w', Minefield: 'MMf', Fortress: 'rw', 'Siege engine': 'wwwM', Storyteller: 'cw', Marketplace: 'cwb', Robot: 'MffMf', Factory: 'rf', School: 'cwc', Casino: 'wMM', 'Dream temple': 'psr', Laboratory: 'gga', Museum: 'r', Cathedral: 'rrrgw', Monastery: 'rMw', 'Haunted house': 'wpp', 'Purifying rite': 'Mf', 'Deep station': 'MgfMhh', Airship: 'cwc', 'Space station': 'MggMf', 'Listening array': 'M', Meadow: 'lflllfllllf', Orchard: 'llwl', Hatchery: 'bbbw', Menagerie: 'W', 'Hive mind': 'wwwC', 'Oracle temple': 'rrCp', 'Time capsule': 'MMfg', 'Underworld gate': 'rp', "Immortal's coat": 'cccM', 'Captive star': 'gsM', Courier: 'cc', 'Signal jammer': 'MfM',
    // level 4
    Village: 'wlwlrl', 'Port city': 'rrra', University: 'rrc', 'Healing house': 'rwW', Castle: 'rwc', 'Royal court': 'cMw', 'Power armor': 'Mff', Planetarium: 'rsssr', 'Holy city': 'rrMf', 'Sunken garden': 'grlllla', 'Living city': 'wwwwwwC', 'Genesis lab': 'ggC', 'Cloud harbor': 'hwc', 'Climate engine': 'MMf', 'Cloak of night': 'cs', Expedition: 'rc', 'Master key': 'Mf M', 'Signal tower': 'Mfh', "No man's land": 'wMh', 'Dragon engine': 'MfM', Ballad: 'cwp', 'Printing press': 'wMw', 'Fate machine': 'MgMMfM', Dreamcatcher: 'wcccb', 'Ancestral hall': 'rbbbbbbw', Hermitage: 'rwf', Nightmare: 'pff', 'Generation ship': 'MlffM', 'Great menagerie': 'rW', 'Voice of fate': 'Cpa', 'Time machine': 'MfMM', Underworld: 'arb', 'Fountain of youth': 'raa', 'Star core': 'sff', 'Silk road': 'rwM', 'Dead zone': 'Mhh',
    // level 5
    Kingdom: 'Mf', 'Trade empire': 'aMr', Metropolis: 'rgrgf', 'Academy of stars': 'ccs', Titan: 'Mfs', 'World tree': 'lllw', 'Promised land': 'lffr', 'Realm of dreams': 'hpspp', 'Hall of heroes': 'wrMf', 'Loom of fate': 'wcf', Blackout: 'r', Frontier: 'rlc', 'Floating island': 'rwll', Terraformer: 'all', Phantom: 'pff', 'Key of worlds': 'gfM', Replicator: 'MMMfC', 'Tree of life': 'wlllllr', 'Peaceable kingdom': 'WWWWlf', 'Nine circles': 'rrrrf', 'Eternal flame': 'ffM', 'Star colony': 'ggMsrr', 'Clock of ages': 'MMfs', 'Dyson sphere': 'sMM',
    // level 6
    Civilization: 'r', Utopia: 'grrs', Superintelligence: 'CCff', 'World engine': 'rM', Gaia: 'al', Heaven: 'hpf', Hell: 'rfr', 'Collective unconscious': 'pCCCrp', Destiny: 'Mss', 'Multiverse gate': 'Mpps', 'Galactic federation': 's', 'Big bang': 's',
    // materials
    Stone: 'r', Clay: 'r', Sand: 'r', Wood: 'w', Fiber: 'l', Resin: 'gf', 'Iron ore': 'rM', 'Copper ore': 'rM', Shell: 'b', Basalt: 'r', Regolith: 'r', Haze: 'h', Charcoal: 'w', Timber: 'w', Canvas: 'c', Brick: 'r', Mortar: 'r', Glass: 'gf', Concrete: 'r', Copper: 'M', 'Wrought iron': 'M', Steel: 'M', 'Moon brick': 'rrrs', 'Dream glass': 'ggps',
    // the space suit, what it is made of, and the ships after the first
    'Living rubber': 'wwl', 'Sun glass': 'ggf', 'Air moss': 'wllll', 'Frost wool': 'c', 'Space suit': 'cgccMM', SCUBA: 'MMcMchh', 'Sun sailer': 'wgcw', 'Iron comet': 'MgMM', Moonrunner: 'MgrfM', 'Dream clipper': 'Mgpf',
  };
  // art.js: what most of a drawing is made of, then the colors that are something else.
  const ART_OF = {
    Octopus: ['C'], Coral: ['b', { a: '0a5264', r: 'e9c98e' }], 'Humpback whale': ['W'], 'Mantis shrimp': ['C', { b: '2aa36b 37b87b 5bc78a 8fd06b e7c447 f08a3c 1f8f8a 36b3a8 e23b52' }], 'Giant kelp': ['l', { a: '0a5264' }], Elephant: ['W', { r: '8d3c1b', b: 'fff6df' }], Wolf: ['W'], Oak: ['l', { r: '8d3c1b', w: '6b3f22 4f2c16' }], Caribou: ['W', { b: 'f3dfb8' }],
    'Fungal network': ['m', { r: '5c2c17 7d4424' }], Honeybee: ['C', { g: 'ffffff eaf6fd' }], 'Dandelion seed': ['l', { w: '7b4a22 5a3315' }], 'Arctic tern': ['W', { b: 'd92b2b' }], Bat: ['W'], Crow: ['W', { w: '6b4a35', b: '4a4a50' }], Lichen: ['m', { r: '6f6a86 524c69 8f8aa6' }], Tardigrade: ['C'], 'Sail-ray': ['C', { s: 'fff' }], 'Star lily': ['l', { r: '6f6a86 524c69', f: 'ffd23f' }],
    Deinococcus: ['m', { a: '43305f' }], Moth: ['W'], Axolotl: ['C'], Mudskipper: ['C', { r: '7d5a45' }], 'Bar-headed goose': ['W', { r: '7a6a94', b: 'f59a2e' }], Siphonophore: ['C', { a: '1b2350' }], Daughter: ['W', { r: 'd49a12', c: 'e3262e b8161f', p: '7b2fd0' }], Person: ['W', { c: '2f7f7a' }], Animal: ['W'], Plant: ['l', { r: 'c8552b a03f1c dc6a3e' }], Microbe: ['m', { g: 'cfe5e4 8fb1b0' }], 'DNA antenna': ['M', { C: 'e08a1a 7b2fd0', f: 'ff5b4a' }],
    Rime: ['i', { r: '8a8f9e' }], 'Ore crumbs': ['r', { M: 'e0a35a c8ccd6' }], 'Warm ooze': ['r', { m: 'e8a06a f7d2a4 c9764a', h: 'd9b7a6' }], Scrap: ['M', { r: '6b5a52' }],
    'Green shores': ['l', { h: 'bfe3f2', f: 'ffe08a', r: 'd9c88f', a: '4f8fa8 e9efe6', w: '6b4a2f' }], 'Amber dunes': ['r', { h: 'f3e2b3', f: 'fff6dc', a: '5fb0b0', w: '7a5430', l: '5c8a3a' }], 'Drowned forest': ['l', { h: 'a9c47a', a: '4d7a78 7fa8a2 dcebd8', w: '6b5a3a' }], 'White taiga': ['i', { h: 'b9c4cc', w: '4a3a30', l: '54705f', a: '7ea3bf' }],
    'Grey craters': ['r', { p: '0b0a10', s: 'ffffff', a: '5aa0c8', l: '7fae6a', i: 'dcecf5' }], 'Rust canyons': ['r', { h: 'e9bf9c', f: 'fff3de' }], 'Sulfur fires': ['r', { p: '1c1418', f: 'ff5a1f ffd24a ff8a3d', h: 'd9a06a b5744a' }], 'Iron shards': ['M', { p: '121318', s: 'ffffff', r: 'c4a27a 8a7258 5a5148' }],
    'Cracked ice': ['i', { p: '0d1420', h: 'd9b38c a87a58', r: 'b98a72 8a5a46', a: '1f4a63' }], 'Ice geysers': ['i', { p: '0a1020', a: 'c8dbe6' }], 'Methane haze': ['r', { h: 'd08a3a e6b06a f0c27a e0a35a', i: '5a4a3a 8a745c' }], 'Nitrogen plains': ['i', { p: '101624', h: '4f74c4 7d9fe0 2a2f3c' }],
    'Star systems': ['r', { p: '0b0a18 6a6396', s: 'ffffff', f: 'ffd76a', h: 'd9b38c b98762 4f74c4 7d9fe0', i: 'e6eef2' }], Moons: ['r', { p: '0b0a18', h: 'd9b38c b98762', i: 'e6eef2', f: 'ff5a1f' }],
    Plankton: ['m', { a: '0e6f86' }], 'Grass and leaves': ['l', { r: '335a1c' }], Nectar: ['l', { a: 'f59a1f' }], Litter: ['w'], Dust: ['s', { h: '2c1d4a' }], Remains: ['b', { r: '335a1c' }],
    Sea: ['a', { f: 'ffe9a8', C: 'ff8a5c' }], Land: ['r', { f: 'ffd98a', w: '4f2c16', l: '4e9447' }], Air: ['h', { W: '234a63' }], Space: ['r', { s: 'fff', h: 'ffd98a' }], Shore: ['a', { r: 'f3cd88', h: 'fff' }], Treetops: ['l', { w: '5a3a2a', f: 'fff' }], 'Thin air': ['h', { r: '6b4b70', i: 'fff' }], 'Deep dark': ['a', { C: '9fe6ff fff ff8fd0 4a7fb0' }], Sleep: ['p', { f: 'ffe9a8 b08a3a' }], Dreams: ['p', { f: 'ffe9a8 ff9a6b' }],
    Lava: ['f', { r: '1c1216 33262b 4a363c' }], 'Chemical spring': ['r', { a: '0d1a2b', h: 'c8d86a e6efae' }], 'Life and death': ['l', { r: '6b4426', w: 'e8b26a' }],
    'Stone circle': ['r', { l: '5c8a3a 4a7030' }], 'Giant tree': ['l', { w: '6b3f22 4f2c16', W: '1b0d0a' }], 'Hot spring': ['r', { a: '59c3c9 a9ecec', h: 'eaf6fd' }], 'Old wreck': ['w', { r: 'f3cd88 e2b56a', c: 'e9dcc0' }], 'Great arch': ['r', { f: 'ffd98a' }], Crater: ['r', { i: '3a3a44 8a8a9c', f: 'ffd23f ff9d4d' }],
    'Whale bones': ['b', { r: 'f3cd88 e2b56a' }], 'Sleeping giant': ['l', { h: 'eaf6fd' }], 'Broken tower': ['r', { l: '5c8a3a 3d7a35', f: 'ffd23f' }], 'Field of flowers': ['l', { f: 'ffd98a' }], 'Black pool': ['r', { l: '5c8a3a', a: '0a0714', f: 'ff9d4d ffd98a fff' }],
    Portal: ['p', { r: '6f6a86 7d7894 625d79 2a2440 8d3c1b' }], Mountain: ['r', { i: 'fff', p: 'a24fe0' }], 'Place names': ['w', { l: '5c8a3a' }], Sound: ['h', { M: 'f0c987' }], 'Companion genomes': ['c', { C: '7b2fd0 ff9d4d', l: '4d7a2e', f: 'ffcf3d', h: '7cc0f5' }],
  };
  // What only X-rays show, on the 200 x 200 field of art.js.
  const spine = (d, w = 5, gap = 5) => `<path d="${d}" stroke-width="${w}" stroke-dasharray="${w} ${gap}" stroke-linecap="butt"/>`, line = (d, w = 4) => `<path d="${d}" stroke-width="${w}"/>`, dot = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor" stroke="none"/>`;
  const skull = (x, y, s, jaw = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path fill="currentColor" stroke="none" fill-rule="evenodd" d="M0-30C22-30 32-16 30 2C30 12 22 14 20 22L-20 22C-22 14-30 12-30 2C-32-16-22-30 0-30ZM-12-6a8 8 0 1 0 .1 0ZM12-6a8 8 0 1 0 .1 0ZM0 6l-4 8h8Z"/>${jaw ? '<path d="M-17 29C-14 42 14 42 17 29" stroke-width="7"/>' : ''}</g>`;
  const BONES = {
    'Humpback whale': line('M14 104C24 88 48 84 66 92C54 104 32 112 14 104Z', 5) + spine('M66 90C96 84 130 92 156 92C172 90 180 78 186 60') + line('M82 90C78 104 84 116 90 122M96 88C93 102 99 114 105 120M110 88C108 102 114 112 119 118M124 90C122 102 126 108 130 112') + line('M70 122L58 144L50 172M58 144L62 164M58 144L46 158', 4),
    Elephant: `<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M34 62C44 44 72 44 78 62C82 82 70 96 60 96L46 98C34 90 28 78 34 62ZM46 71a6 6 0 1 0 .1 0Z"/>` + spine('M78 60C104 48 150 48 170 78') + line('M96 58C90 78 92 96 98 106M110 56C104 78 106 98 112 110M124 56C120 76 122 96 126 106M138 58C136 74 138 88 140 96') + line('M84 72L78 110L88 142L86 176M166 76L158 112L168 142L166 176M96 106L94 140M136 110L138 172', 6),
    Wolf: skull(100, 92, 1.25, 0) + line('M82 122L88 158C94 166 106 166 112 158L118 122', 6) + line('M90 148v6M96 152v6M104 152v6M110 148v6', 3),
    Caribou: skull(100, 94, .78, 0) + line('M88 110L86 158C92 168 108 168 114 158L112 110M100 116V150', 5) + spine('M100 174V200', 9, 4),
    'Arctic tern': dot(58, 106, 9) + spine('M68 108C96 100 128 116 150 136', 4, 3) + line('M100 104L72 60L10 32M112 102L134 58L178 14', 3.5) + line('M94 110C92 126 106 134 118 134', 3),
    Bat: skull(100, 66, .55) + spine('M100 88V140', 5, 4) + line('M88 92C84 104 90 112 98 114M112 92C116 104 110 112 102 114M86 104C84 116 92 120 98 122M114 104C116 116 108 120 102 122', 3) + line('M88 90L72 38L8 80M72 38L32 100M72 38L60 112M112 90L128 38L192 80M128 38L168 100M128 38L140 112M94 142L92 162M106 142L110 162', 3),
    Crow: dot(56, 56, 15) + line('M44 62L8 66', 5) + spine('M66 64C84 74 104 112 160 140', 5, 4) + line('M78 82C70 100 74 120 88 132M90 96C84 112 90 126 104 136M102 108C98 122 106 132 118 138', 3) + line('M88 92L112 116L156 142M96 138L90 166M112 142V166', 4),
    Axolotl: skull(100, 84, 1.25) + spine('M108 134C140 158 172 142 184 96', 6, 5) + line('M84 146L60 168M118 150L136 174', 5),
    Mudskipper: line('M24 118C28 96 46 88 62 92C64 106 52 120 34 126Z', 5) + spine('M64 100C96 96 126 112 156 122', 5, 4) + line('M78 98L74 122M92 98L90 126M106 102L104 126M120 106L120 124M134 112L134 122M156 122L192 108M156 122L194 122M156 122L192 140M84 80L98 50M100 82L116 52M118 86L128 54', 3),
    'Bar-headed goose': dot(24, 57, 9) + spine('M32 60C52 66 62 88 90 90C116 92 140 94 160 92', 5, 4) + line('M100 92L116 56L124 10M116 56L138 74M86 92C88 104 104 108 118 106', 3.5),
    Daughter: skull(100, 62, .86) + spine('M100 94V138', 6, 4) + line('M82 104H118M84 112C84 122 94 126 100 124M116 112C116 122 106 126 100 124M84 104L62 118L49 140M118 104L140 92L153 68M90 140H110M91 142L88 184M109 142L112 184', 4),
    Person: skull(100, 82, 1.2) + spine('M100 134V200', 9, 5) + line('M44 162C60 150 78 154 94 156M156 162C140 150 122 154 106 156M92 174C72 168 64 182 64 200M108 174C128 168 136 182 136 200', 5),
    Animal: skull(100, 82, 1.1, 0) + line('M84 104L88 134C94 142 106 142 112 134L116 104', 7) + spine('M100 152V200', 9, 5) + line('M92 172C76 168 68 184 68 200M108 172C124 168 132 184 132 200', 5),
  };
  const MARKS = { // what only ultraviolet shows
    'Dandelion seed': [0, 1, 2, 3, 4, 5, 6].map(i => dot(28 + i * 24, 70 - Math.sin(i / 6 * Math.PI) * 50, 5)).join(''), 'Star lily': line('M100 88L66 52M100 88L84 42M100 88L116 42M100 88L134 52', 5) + dot(100, 84, 9), Nectar: [0, 1, 2, 3, 4, 5].map(i => `<path d="M100 82V40" stroke-width="7" stroke-dasharray="7 6" transform="rotate(${i * 60} 100 92)"/>`).join(''),
    'Arctic tern': line('M24 40L74 84M36 36L82 78M172 26L122 78M176 34L130 88', 4) + dot(76, 104, 6), Crow: line('M90 96L150 138M96 92L156 134M104 94L150 122', 4) + dot(52, 54, 5), 'Bar-headed goose': line('M112 24L116 78M124 18L128 78M136 34L138 74', 4), Moth: dot(50, 68, 7) + dot(150, 68, 7) + line('M20 48L64 92M180 48L136 92', 5),
  };
  const hex = c => { c = c.length === 4 ? [...c.slice(1)].map(x => x + x).join('') : c.slice(1, 7); return [0, 2, 4].map(i => parseInt(c.slice(i, i + 2), 16) / 255) };
  const to = v => '#' + v.map(x => Math.round(Math.max(0, Math.min(1, x)) * 255).toString(16).padStart(2, '0')).join('');
  const lum = c => c[0] * .3 + c[1] * .59 + c[2] * .11;
  const SHAPE = /<(path|circle|ellipse|rect|line|polygon|polyline)\b([^>]*?)(\/?)>/g, VISIBLE = ['red', 'green', 'blue'];

  function make(waves, entities) {
    const order = waves.brightness.order_of_bands, table = waves.brightness.substances, band = Object.fromEntries(waves.bands.map(b => [b.id, b]));
    const tint = Object.fromEntries(waves.bands.map(b => [b.id, hex(b.tint)])), base = Object.fromEntries((entities?.fundamentals || []).map(f => [f.code, f])), kept = new Map();
    const count = svg => (svg.match(SHAPE) || []).length, list = bands => (Array.isArray(bands) ? bands : [bands]).filter(b => band[b]).slice(0, 3);
    const spread = (s, n) => { s = s.replace(/ /g, ''); return Array.from({ length: n }, (_, i) => s[Math.min(i, s.length - 1)]) };
    // The brightness of a part in one band, 0 to 1. own: the drawing's real color there; light: how much lighter it is than the rest.
    const level = (k, b, own, light) => own && VISIBLE.includes(b) ? own[VISIBLE.indexOf(b)] : Math.max(0, Math.min(1, table[STUFF[k]][order.indexOf(b)] / 9 + (light || 0) * .22));
    const paint = (k, bands, own, light) => {
      if (bands.length === 1) { const v = .15 + .85 * level(k, bands[0], own, light), t = tint[bands[0]], w = Math.max(0, v - .8) * 1.6; return to(t.map(x => x * v + (1 - x * v) * w)) }
      return to([0, 1, 2].map(i => bands[i] ? .07 + .93 * level(k, bands[i], own, light) : .07));
    };
    const clear = (k, bands) => bands.every(b => band[b].passes_through.includes(STUFF[k]));
    const extra = (name, bands) => { const g = (k, s) => s ? `<g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor" color="${k}">${s}</g>` : ''; return bands.length > 1 && !bands.includes('x_ray') && !bands.includes('ultraviolet') ? '' : (bands.includes('x_ray') ? g(paint('b', bands), BONES[name]) : '') + (bands.includes('ultraviolet') ? g(paint('i', bands.length === 1 ? bands : ['ultraviolet']), MARKS[name]) : '') };
    const letters = e => {
      const n = count(e.image); if (e.kind === 'book') return spread('cw', n);
      const own = THINGS[e.name]; if (own) return spread(own, n);
      const parts = (e.blueprint || []).map(c => base[c]).filter(Boolean).flatMap(f => letters(f)); return parts.length === n ? parts : spread('p', n);
    };
    function entity(e, bands) {
      bands = list(bands); const key = e.name + '|' + bands; if (kept.has(key)) return kept.get(key); const l = letters(e); let i = 0;
      const out = e.image.replace(SHAPE, (all, tag, a, end) => {
        const k = l[i++], c = paint(k, bands), soft = clear(k, bands); let f = /\bfill="([^"]*)"/.exec(a)?.[1], s = /\bstroke="([^"]*)"/.exec(a)?.[1];
        a = a.replace(/\s(fill|stroke)="[^"]*"/g, '').replace(/\sfill-opacity="([^"]*)"/, soft ? ' fill-opacity=".22"' : ' fill-opacity=".62"');
        if (soft && f && f !== 'none' && !/fill-opacity/.test(a)) a += ' fill-opacity=".5"';
        return `<${tag}${a}${f ? ` fill="${f === 'none' ? f : c}"` : ''} stroke="${s === 'none' ? s : c}"${end}>`;
      });
      kept.set(key, out); return out;
    }
    const letterOf = Object.fromEntries(Object.entries(STUFF).map(([k, v]) => [v, k]));
    const map = {}; for (const [n, [d, more = {}]] of Object.entries(ART_OF)) { map[n] = { d }; for (const [k, cs] of Object.entries(more)) for (const c of cs.split(' ')) map[n]['#' + c] = k }
    function art(name, svg, bands) {
      bands = list(bands); if (VISIBLE.every((b, i) => bands[i] === b)) return svg;
      const key = 'art|' + name + '|' + bands; if (kept.has(key)) return kept.get(key); const m = map[name] || { d: 'p' };
      const colors = [...svg.matchAll(/(?:fill|stroke)="(#\w+)"/g)].map(x => x[1]), mean = {}; for (const c of new Set(colors)) { const k = m[c] || m.d; (mean[k] ||= []).push(lum(hex(c))) } for (const k in mean) mean[k] = mean[k].reduce((a, b) => a + b, 0) / mean[k].length;
      const out = svg.replace(SHAPE, (all, tag, a, end) => {
        const c = (/\bfill="(#\w+)"/.exec(a) || /\bstroke="(#\w+)"/.exec(a))?.[1]; if (!c) return all;
        const k = m[c] || m.d; a = a.replace(/(fill|stroke)="(#\w+)"/g, (_, p, c) => `${p}="${paint(m[c] || m.d, bands, hex(c), lum(hex(c)) - mean[m[c] || m.d])}"`);
        return `<${tag}${a}${clear(k, bands) && !/\sopacity=/.test(a) ? ` opacity="${bands.includes('x_ray') ? .45 : .6}"` : ''}${end}>`;
      }) + extra(name, bands);
      kept.set(key, out); return out;
    }
    // A color function for a moving animal: SPRITES.make({ color: w.sprite(SPRITES.specs[name], bands) }).
    function sprite(spec, bands) {
      bands = list(bands); if (!bands.length || VISIBLE.every((b, i) => bands[i] === b)) return undefined; const body = letterOf[spec.made_of || 'flesh_warm'], of = spec.of || {}, sums = {}, done = new Map();
      for (const [k, c] of Object.entries(spec.colors)) { const l = letterOf[of[k]] || body; (sums[l] ||= []).push(lum(hex(c))) } const mean = l => sums[l] ? sums[l].reduce((a, b) => a + b, 0) / sums[l].length : .5;
      return (c, stuff) => { const key = c + stuff; if (!done.has(key)) { const l = letterOf[stuff] || body; done.set(key, paint(l, bands, hex(c), lum(hex(c)) - mean(l)) + (clear(l, bands) ? bands.includes('x_ray') ? '73' : '99' : '')) } return done.get(key) };
    }
    // Lets art() know a drawing that has no line in ART_OF: its main substance, and { '#hex': another }.
    const learn = (name, [d, more = {}]) => { map[name] ||= { d: letterOf[d], ...Object.fromEntries(Object.entries(more).map(([c, v]) => [c, letterOf[v]])) } };
    const names = l => [...new Set(l)].map(k => STUFF[k]);
    return {
      bands: waves.bands, entity, art, sprite, learn, color: (s, bands) => paint(LETTER[s], list(bands)), uri: svg => 'data:image/svg+xml,' + encodeURIComponent(svg),
      made_of: e => names(letters(e)), art_made_of: (name, svg) => { const m = map[name]; return m ? names([...svg.matchAll(/(?:fill|stroke)="(#\w+)"/g)].map(x => m[x[1]] || m.d)) : [] },
      known: e => e.kind === 'book' || !!THINGS[e.name] || (e.blueprint || []).length > 0 && e.blueprint.every(c => THINGS[base[c]?.name]), has: name => !!map[name],
    };
  }
  return { make, THINGS, ART_OF };
})();
