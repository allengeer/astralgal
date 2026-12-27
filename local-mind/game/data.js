const SPECIES = {
 "version": "2026-12-26, 75 species, nine commands",
 "letters": "A=0 C=1 G=2 T=3",
 "verbs": {
  "AAA": "Match",
  "AAC": "Mimic",
  "AAG": "Probe",
  "AAT": "Time",
  "ACA": "Track",
  "ACC": "Recall",
  "ACG": "Stalk",
  "ACT": "Trace",
  "AGA": "Scout",
  "AGC": "Aim",
  "AGG": "Dodge",
  "AGT": "Blend",
  "ATA": "Align",
  "ATC": "Seek",
  "ATG": "Gauge",
  "ATT": "Trap",
  "CAA": "Sing",
  "CAC": "School",
  "CAG": "Shelter",
  "CAT": "Collect",
  "CCA": "Call",
  "CCC": "Share",
  "CCG": "Guard",
  "CCT": "Take",
  "CGA": "Dance",
  "CGC": "Flock",
  "CGG": "Pollinate",
  "CGT": "Relay",
  "CTA": "Cling",
  "CTC": "Signal",
  "CTG": "Merge",
  "CTT": "Echo",
  "GAA": "Build",
  "GAC": "Filter",
  "GAG": "Anchor",
  "GAT": "Regrow",
  "GCA": "Root",
  "GCC": "Store",
  "GCG": "Dig",
  "GCT": "Shed",
  "GGA": "Nest",
  "GGC": "Seed",
  "GGG": "Bloom",
  "GGT": "Cocoon",
  "GTA": "Endure",
  "GTC": "Sleep",
  "GTG": "Weather",
  "GTT": "Attack",
  "TAA": "Swim",
  "TAC": "Dive",
  "TAG": "Drift",
  "TAT": "Wade",
  "TCA": "Run",
  "TCC": "Climb",
  "TCG": "Carry",
  "TCT": "Leap",
  "TGA": "Fly",
  "TGC": "Glide",
  "TGG": "Hover",
  "TGT": "Rise",
  "TTA": "Sail",
  "TTC": "Orbit",
  "TTG": "Charge",
  "TTT": "Put"
 },
 "senses": {
  "AA": "Color",
  "AC": "Ultraviolet",
  "AG": "Polarized light",
  "AT": "Dim light",
  "CA": "Taste",
  "CC": "Scent",
  "CG": "Moisture",
  "CT": "Minerals",
  "GA": "Sound",
  "GC": "Vibration",
  "GG": "Touch",
  "GT": "Flow",
  "TA": "Warmth",
  "TC": "Electric",
  "TG": "Magnetic",
  "TT": "Gravity"
 },
 "focus": {
  "A": "wide",
  "C": "close",
  "G": "far",
  "T": "change"
 },
 "patterns": {
  "AA": "Rhythm",
  "AC": "Ring",
  "CC": "Branch",
  "CG": "Flock",
  "CA": "Edge",
  "GA": "Spiral",
  "GT": "Rest",
  "TG": "Drift",
  "TT": "Orbit",
  "AT": "Change"
 },
 "species": [
  {
   "name": "Octopus",
   "invented": false,
   "zone": "Sea",
   "zone_code": "AA",
   "crossing": null,
   "species_code": "AAATTG",
   "klass": "Seer",
   "skill": "Match: take on the color and texture of anything she touches",
   "blind_letter": "C",
   "blind_spot": "lives alone",
   "verbs": [
    "Match",
    "Probe",
    "Swim",
    "Seek",
    "Stalk",
    "Trap",
    "Collect",
    "Take",
    "Attack",
    "Put"
   ],
   "senses": [
    {
     "sense": "Polarized light",
     "focus": "wide",
     "hz": 24
    },
    {
     "sense": "Taste",
     "focus": "close",
     "hz": 8
    }
   ],
   "reproduction": "sexual",
   "offspring": 4096,
   "iron_per_end": 2,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Ring",
    "pair": "AC",
    "acts_on": "Taste",
    "kind": "sense",
    "methylated_block": "AGAC(AC)",
    "seconds_between_writes": 2.6666666666666665
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Edge",
    "Spiral",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "AA",
    "AAATTG",
    "GCGAAA",
    "GCGAAG",
    "GCGTAA",
    "GCGATC",
    "GCGACG",
    "GCGATT",
    "GCGCAT",
    "GCGCCT",
    "GCGGTT",
    "GCGTTT",
    "AGAAGA",
    "AGACAC",
    "AAACCT",
    "AAAACT",
    "TTTTTT",
    "TTTTTTTTTTTT"
   ],
   "strand": "AAAAATTGGCGAAAGCGAAGGCGTAAGCGATCGCGACGGCGATTGCGCATGCGCCTGCGGTTGCGTTTAGAAGAAGACACAAACCTAAAACTTTTTTTTTTTTTTTTTTT",
   "strand_male": "AAAAATTGGCGAAAGCGAAGGCGTAAGCGATCGCGACGGCGATTGCGCATGCGCCTGCGGTTGCGTTTAGAAGAAGACACAAACCTAAAACTTTTTTT",
   "with_iron": "FeFe-AAAAATTGGCGAAAGCGAAGGCGTAAGCGATCGCGACGGCGATTGCGCATGCGCCTGCGGTTGCGTTTAGAAGAAGACACAAACCTAAAACTTTTTTTTTTTTTTTTTTT-FeFe",
   "biofield_channels_hz": [
    1,
    63
   ],
   "biofield_amplitude": 8,
   "biofield_radius_cells": [
    12,
    4.4
   ],
   "energy": {
    "size": "Medium",
    "store": 100,
    "rest_per_second": 0.1,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [],
    "eats_creatures": [
     "Mantis shrimp",
     "Axolotl",
     "Mudskipper",
     "Siphonophore",
     "Green sea turtle",
     "Sea urchin",
     "Parrotfish",
     "Marine iguana"
    ],
    "bite_energy_if_eaten": 40.0,
    "dormant_when_empty": false
   },
   "role": "beta",
   "realm": "sea",
   "commands": [
    "Search",
    "Stalk",
    "Trap",
    "Collect",
    "Take",
    "Attack",
    "Put"
   ],
   "commands_why": "Creeps up, throws its web over prey, and carries shells home."
  },
  {
   "name": "Coral",
   "invented": false,
   "zone": "Sea",
   "zone_code": "AA",
   "crossing": null,
   "species_code": "CCCGGA",
   "klass": "Weaver",
   "skill": "Reef: build a home that others move into",
   "blind_letter": "T",
   "blind_spot": "cannot move",
   "verbs": [
    "Build",
    "Filter",
    "Shelter",
    "Trap"
   ],
   "senses": [
    {
     "sense": "Flow",
     "focus": "wide",
     "hz": 1
    },
    {
     "sense": "Minerals",
     "focus": "close",
     "hz": 1
    }
   ],
   "reproduction": "information",
   "offspring": 2048,
   "iron_per_end": 2,
   "accepts_companion": true,
   "companion_permissions": "GCT",
   "time_crystal": {
    "status": "proposal",
    "pattern": "Spiral",
    "pair": "GA",
    "acts_on": "Build",
    "kind": "verb",
    "methylated_block": "GCG(GA)A",
    "seconds_between_writes": 64.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Edge",
    "Spiral",
    "Rest",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "AA",
    "CCCGGA",
    "GCGGAA",
    "GCGGAC",
    "GCGCAG",
    "GCGATT",
    "AGAGTA",
    "AGACTC",
    "AAAAAA",
    "AAAAAA",
    "TGTGCT",
    "CTTTTT",
    "GGGGGG"
   ],
   "strand": "AACCCGGAGCGGAAGCGGACGCGCAGGCGATTAGAGTAAGACTCAAAAAAAAAAAATGTGCTCTTTTTGGGGGG",
   "strand_male": null,
   "with_iron": "FeFe-AACCCGGAGCGGAAGCGGACGCGCAGGCGATTAGAGTAAGACTCAAAAAAAAAAAATGTGCTCTTTTTGGGGGG-FeFe",
   "biofield_channels_hz": [
    22,
    41
   ],
   "biofield_amplitude": 8,
   "biofield_radius_cells": [
    7.5,
    5.5
   ],
   "energy": {
    "size": "Medium",
    "store": 100,
    "rest_per_second": 0.1,
    "makes_from_light": true,
    "light_per_second": 0.3,
    "eats_food": [
     "Plankton"
    ],
    "eats_creatures": [],
    "bite_energy_if_eaten": 40.0,
    "dormant_when_empty": false
   },
   "role": "foundation",
   "realm": "sea",
   "commands": [
    "Trap"
   ],
   "commands_why": "Catches what drifts into its stinging arms."
  },
  {
   "name": "Humpback whale",
   "invented": false,
   "zone": "Sea",
   "zone_code": "AA",
   "crossing": null,
   "species_code": "TTTCCA",
   "klass": "Wanderer",
   "skill": "Long song: send a message across an ocean",
   "blind_letter": "G",
   "blind_spot": "slow to heal",
   "verbs": [
    "Sing",
    "Dive",
    "Collect",
    "Track",
    "Trap",
    "Take",
    "Charge",
    "Put"
   ],
   "senses": [
    {
     "sense": "Sound",
     "focus": "far",
     "hz": 16
    },
    {
     "sense": "Flow",
     "focus": "change",
     "hz": 4
    }
   ],
   "reproduction": "sexual",
   "offspring": 1,
   "iron_per_end": 5,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Rhythm",
    "pair": "AA",
    "acts_on": "Sing",
    "kind": "verb",
    "methylated_block": "GCGC(AA)",
    "seconds_between_writes": 4.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Edge",
    "Spiral",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "AA",
    "TTTCCA",
    "GCGCAA",
    "GCGTAC",
    "GCGCAT",
    "GCGACA",
    "GCGATT",
    "GCGCCT",
    "GCGTTG",
    "GCGTTT",
    "AGAGAG",
    "AGAGTT",
    "AAAATT",
    "AAAAAT",
    "AAAAAA",
    "TTTTTTTTTTTT"
   ],
   "strand": "AATTTCCAGCGCAAGCGTACGCGCATGCGACAGCGATTGCGCCTGCGTTGGCGTTTAGAGAGAGAGTTAAAATTAAAAATAAAAAATTTTTTTTTTTT",
   "strand_male": "AATTTCCAGCGCAAGCGTACGCGCATGCGACAGCGATTGCGCCTGCGTTGGCGTTTAGAGAGAGAGTTAAAATTAAAAATTTTTTT",
   "with_iron": "FeFeFeFeFe-AATTTCCAGCGCAAGCGTACGCGCATGCGACAGCGATTGCGCCTGCGTTGGCGTTTAGAGAGAGAGTTAAAATTAAAAATAAAAAATTTTTTTTTTTT-FeFeFeFeFe",
   "biofield_channels_hz": [
    64,
    21
   ],
   "biofield_amplitude": 20,
   "biofield_radius_cells": [
    6.4,
    11.1
   ],
   "energy": {
    "size": "Giant",
    "store": 400,
    "rest_per_second": 0.2828,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Plankton"
    ],
    "eats_creatures": [],
    "bite_energy_if_eaten": 64.0,
    "dormant_when_empty": false
   },
   "role": "herbivore",
   "realm": "sea",
   "commands": [
    "Follow",
    "Trap",
    "Collect",
    "Take",
    "Charge",
    "Put"
   ],
   "commands_why": "Pens fish in a ring of bubbles. Males charge each other."
  },
  {
   "name": "Elephant",
   "invented": false,
   "zone": "Land",
   "zone_code": "CC",
   "crossing": null,
   "species_code": "AAACCT",
   "klass": "Seer",
   "skill": "Old paths: recall a place the herd once knew",
   "blind_letter": "G",
   "blind_spot": "needs a lot to live on",
   "verbs": [
    "Recall",
    "Call",
    "Carry",
    "Seek",
    "Track",
    "Collect",
    "Take",
    "Attack",
    "Charge",
    "Put"
   ],
   "senses": [
    {
     "sense": "Vibration",
     "focus": "far",
     "hz": 8
    },
    {
     "sense": "Scent",
     "focus": "far",
     "hz": 4
    }
   ],
   "reproduction": "sexual",
   "offspring": 1,
   "iron_per_end": 5,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Ring",
    "pair": "AC",
    "acts_on": "Recall",
    "kind": "verb",
    "methylated_block": "GCG(AC)C",
    "seconds_between_writes": 8.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Edge",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "CC",
    "AAACCT",
    "GCGACC",
    "GCGCCA",
    "GCGTCG",
    "GCGATC",
    "GCGACA",
    "GCGCAT",
    "GCGCCT",
    "GCGGTT",
    "GCGTTG",
    "GCGTTT",
    "AGAGCG",
    "AGACCG",
    "AAAACT",
    "AAAAAT",
    "AAAAAA",
    "TTTTTTTTTTTT"
   ],
   "strand": "CCAAACCTGCGACCGCGCCAGCGTCGGCGATCGCGACAGCGCATGCGCCTGCGGTTGCGTTGGCGTTTAGAGCGAGACCGAAAACTAAAAATAAAAAATTTTTTTTTTTT",
   "strand_male": "CCAAACCTGCGACCGCGCCAGCGTCGGCGATCGCGACAGCGCATGCGCCTGCGGTTGCGTTGGCGTTTAGAGCGAGACCGAAAACTAAAAATTTTTTT",
   "with_iron": "FeFeFeFeFe-CCAAACCTGCGACCGCGCCAGCGTCGGCGATCGCGACAGCGCATGCGCCTGCGGTTGCGTTGGCGTTTAGAGCGAGACCGAAAACTAAAAATAAAAAATTTTTTTTTTTT-FeFeFeFeFe",
   "biofield_channels_hz": [
    1,
    24
   ],
   "biofield_amplitude": 20,
   "biofield_radius_cells": [
    12,
    3.5
   ],
   "energy": {
    "size": "Giant",
    "store": 400,
    "rest_per_second": 0.2828,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Grass and leaves"
    ],
    "eats_creatures": [
     "Oak"
    ],
    "bite_energy_if_eaten": 64.0,
    "dormant_when_empty": false
   },
   "role": "herbivore",
   "realm": "land",
   "commands": [
    "Search",
    "Follow",
    "Collect",
    "Take",
    "Attack",
    "Charge",
    "Put"
   ],
   "commands_why": "Finds water, picks things up with its trunk, and charges what threatens the calves."
  },
  {
   "name": "Wolf",
   "invented": false,
   "zone": "Land",
   "zone_code": "CC",
   "crossing": null,
   "species_code": "CCCTTA",
   "klass": "Weaver",
   "skill": "Pack call: act as many bodies with one plan",
   "blind_letter": "G",
   "blind_spot": "cannot wait long",
   "verbs": [
    "Call",
    "Track",
    "Run",
    "Seek",
    "Stalk",
    "Take",
    "Attack",
    "Charge",
    "Put"
   ],
   "senses": [
    {
     "sense": "Scent",
     "focus": "far",
     "hz": 16
    },
    {
     "sense": "Sound",
     "focus": "far",
     "hz": 16
    }
   ],
   "reproduction": "sexual",
   "offspring": 5,
   "iron_per_end": 4,
   "accepts_companion": true,
   "companion_permissions": "GCT",
   "time_crystal": {
    "status": "proposal",
    "pattern": "Branch",
    "pair": "CC",
    "acts_on": "Call",
    "kind": "verb",
    "methylated_block": "GCG(CC)A",
    "seconds_between_writes": 4.0
   },
   "can_host": [
    "Ring",
    "Branch",
    "Flock",
    "Edge",
    "Spiral",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "CC",
    "CCCTTA",
    "GCGCCA",
    "GCGACA",
    "GCGTCA",
    "GCGATC",
    "GCGACG",
    "GCGCCT",
    "GCGGTT",
    "GCGTTG",
    "GCGTTT",
    "AGACCG",
    "AGAGAG",
    "AAAATT",
    "AAAATT",
    "TGTGCT",
    "AAAACA",
    "TTTTTTTTTTTT"
   ],
   "strand": "CCCCCTTAGCGCCAGCGACAGCGTCAGCGATCGCGACGGCGCCTGCGGTTGCGTTGGCGTTTAGACCGAGAGAGAAAATTAAAATTTGTGCTAAAACATTTTTTTTTTTT",
   "strand_male": "CCCCCTTAGCGCCAGCGACAGCGTCAGCGATCGCGACGGCGCCTGCGGTTGCGTTGGCGTTTAGACCGAGAGAGAAAATTAAAATTTGTGCTTTTTTT",
   "with_iron": "FeFeFeFe-CCCCCTTAGCGCCAGCGACAGCGTCAGCGATCGCGACGGCGCCTGCGGTTGCGTTGGCGTTTAGACCGAGAGAGAAAATTAAAATTTGTGCTAAAACATTTTTTTTTTTT-FeFeFeFe",
   "biofield_channels_hz": [
    22,
    61
   ],
   "biofield_amplitude": 16,
   "biofield_radius_cells": [
    3.3,
    2.0
   ],
   "energy": {
    "size": "Medium",
    "store": 100,
    "rest_per_second": 0.1,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Remains"
    ],
    "eats_creatures": [
     "Caribou",
     "Red fox",
     "Stoat",
     "Hare",
     "Giant tortoise",
     "Bison",
     "Kangaroo",
     "Clouded leopard",
     "Sloth",
     "Flying squirrel"
    ],
    "bite_energy_if_eaten": 20.0,
    "dormant_when_empty": false
   },
   "role": "alpha",
   "realm": "land",
   "commands": [
    "Search",
    "Stalk",
    "Follow",
    "Take",
    "Attack",
    "Charge",
    "Put"
   ],
   "commands_why": "Searches, follows, charges in a pack, and brings food back to the pups."
  },
  {
   "name": "Oak",
   "invented": false,
   "zone": "Land",
   "zone_code": "CC",
   "crossing": null,
   "species_code": "GGGCCA",
   "klass": "Grower",
   "skill": "Deep root: hold firm and share with its neighbors",
   "blind_letter": "T",
   "blind_spot": "cannot move",
   "verbs": [
    "Root",
    "Share",
    "Store"
   ],
   "senses": [
    {
     "sense": "Moisture",
     "focus": "close",
     "hz": 1
    },
    {
     "sense": "Warmth",
     "focus": "change",
     "hz": 1
    }
   ],
   "reproduction": "information",
   "offspring": 1024,
   "iron_per_end": 2,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Edge",
    "pair": "CA",
    "acts_on": "Root",
    "kind": "verb",
    "methylated_block": "GCGG(CA)",
    "seconds_between_writes": 64.0
   },
   "can_host": [
    "Rhythm",
    "Branch",
    "Flock",
    "Edge",
    "Change"
   ],
   "blocks": [
    "CC",
    "GGGCCA",
    "GCGGCA",
    "GCGCCC",
    "GCGGCC",
    "AGACGC",
    "AGATAT",
    "AAAAAA",
    "AAAAAA",
    "ATTTTT",
    "GGGGGG"
   ],
   "strand": "CCGGGCCAGCGGCAGCGCCCGCGGCCAGACGCAGATATAAAAAAAAAAAAATTTTTGGGGGG",
   "strand_male": null,
   "with_iron": "FeFe-CCGGGCCAGCGGCAGCGCCCGCGGCCAGACGCAGATATAAAAAAAAAAAAATTTTTGGGGGG-FeFe",
   "biofield_channels_hz": [
    43,
    21
   ],
   "biofield_amplitude": 8,
   "biofield_radius_cells": [
    1.8,
    2.6
   ],
   "energy": {
    "size": "Giant",
    "store": 400,
    "rest_per_second": 0.2828,
    "makes_from_light": true,
    "light_per_second": 0.8485,
    "eats_food": [],
    "eats_creatures": [],
    "bite_energy_if_eaten": 80.0,
    "dormant_when_empty": false
   },
   "role": "foundation",
   "realm": "land",
   "commands": [],
   "commands_why": "A tree."
  },
  {
   "name": "Honeybee",
   "invented": false,
   "zone": "Air",
   "zone_code": "GG",
   "crossing": null,
   "species_code": "CCCAAT",
   "klass": "Weaver",
   "skill": "Waggle dance: tell others exactly where to go",
   "blind_letter": "G",
   "blind_spot": "a short life",
   "verbs": [
    "Dance",
    "Pollinate",
    "Fly",
    "Seek",
    "Collect",
    "Take",
    "Attack",
    "Put"
   ],
   "senses": [
    {
     "sense": "Ultraviolet",
     "focus": "close",
     "hz": 64
    },
    {
     "sense": "Polarized light",
     "focus": "wide",
     "hz": 16
    }
   ],
   "reproduction": "sexual",
   "offspring": 1024,
   "iron_per_end": 2,
   "accepts_companion": true,
   "companion_permissions": "GCT",
   "time_crystal": {
    "status": "proposal",
    "pattern": "Flock",
    "pair": "CG",
    "acts_on": "Dance",
    "kind": "verb",
    "methylated_block": "GCG(CG)A",
    "seconds_between_writes": 1.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Edge",
    "Spiral",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "GG",
    "CCCAAT",
    "GCGCGA",
    "GCGCGG",
    "GCGTGA",
    "GCGATC",
    "GCGCAT",
    "GCGCCT",
    "GCGGTT",
    "GCGTTT",
    "AGAACC",
    "AGAAGA",
    "AAATTT",
    "AAAATT",
    "TGTGCT",
    "ATTTTT",
    "TTTTTTTTTTTT"
   ],
   "strand": "GGCCCAATGCGCGAGCGCGGGCGTGAGCGATCGCGCATGCGCCTGCGGTTGCGTTTAGAACCAGAAGAAAATTTAAAATTTGTGCTATTTTTTTTTTTTTTTTT",
   "strand_male": "GGCCCAATGCGCGAGCGCGGGCGTGAGCGATCGCGCATGCGCCTGCGGTTGCGTTTAGAACCAGAAGAAAATTTAAAATTTGTGCTTTTTTT",
   "with_iron": "FeFe-GGCCCAATGCGCGAGCGCGGGCGTGAGCGATCGCGCATGCGCCTGCGGTTGCGTTTAGAACCAGAAGAAAATTTAAAATTTGTGCTATTTTTTTTTTTTTTTTT-FeFe",
   "biofield_channels_hz": [
    22,
    4
   ],
   "biofield_amplitude": 8,
   "biofield_radius_cells": [
    5.0,
    11.8
   ],
   "energy": {
    "size": "Tiny",
    "store": 25,
    "rest_per_second": 0.0354,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Nectar"
    ],
    "eats_creatures": [],
    "bite_energy_if_eaten": 10.0,
    "dormant_when_empty": false
   },
   "role": "herbivore",
   "realm": "air",
   "commands": [
    "Search",
    "Collect",
    "Take",
    "Attack",
    "Put"
   ],
   "commands_why": "Searches for flowers, brings pollen home, and stings."
  },
  {
   "name": "Dandelion seed",
   "invented": false,
   "zone": "Air",
   "zone_code": "GG",
   "crossing": null,
   "species_code": "GGGTTC",
   "klass": "Grower",
   "skill": "Let go: ride any wind and start again where it lands",
   "blind_letter": "A",
   "blind_spot": "cannot see ahead",
   "verbs": [
    "Seed",
    "Drift",
    "Glide"
   ],
   "senses": [
    {
     "sense": "Moisture",
     "focus": "change",
     "hz": 2
    },
    {
     "sense": "Flow",
     "focus": "wide",
     "hz": 8
    }
   ],
   "reproduction": "asexual",
   "offspring": 150,
   "iron_per_end": 3,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Drift",
    "pair": "TG",
    "acts_on": "Glide",
    "kind": "verb",
    "methylated_block": "GCG(TG)C",
    "seconds_between_writes": 32.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Flock",
    "Rest",
    "Drift",
    "Orbit"
   ],
   "blocks": [
    "GG",
    "GGGTTC",
    "GCGGGC",
    "GCGTAG",
    "GCGTGC",
    "AGACGT",
    "AGAGTA",
    "AAAAAC",
    "AAAACT",
    "AAGCCC",
    "AAAAAA"
   ],
   "strand": "GGGGGTTCGCGGGCGCGTAGGCGTGCAGACGTAGAGTAAAAAACAAAACTAAGCCCAAAAAA",
   "strand_male": null,
   "with_iron": "FeFeFe-GGGGGTTCGCGGGCGCGTAGGCGTGCAGACGTAGAGTAAAAAACAAAACTAAGCCCAAAAAA-FeFeFe",
   "biofield_channels_hz": [
    43,
    62
   ],
   "biofield_amplitude": 12,
   "biofield_radius_cells": [
    4.3,
    3.6
   ],
   "energy": {
    "size": "Tiny",
    "store": 25,
    "rest_per_second": 0.0354,
    "makes_from_light": true,
    "light_per_second": 0.1061,
    "eats_food": [],
    "eats_creatures": [],
    "bite_energy_if_eaten": 6.7,
    "dormant_when_empty": false
   },
   "role": "foundation",
   "realm": "air",
   "commands": [],
   "commands_why": "A seed."
  },
  {
   "name": "Arctic tern",
   "invented": false,
   "zone": "Air",
   "zone_code": "GG",
   "crossing": null,
   "species_code": "TTTAAC",
   "klass": "Wanderer",
   "skill": "Two summers: cross the whole world without getting lost",
   "blind_letter": "G",
   "blind_spot": "cannot stay put",
   "verbs": [
    "Fly",
    "Dive",
    "Flock",
    "Seek",
    "Track",
    "Take",
    "Attack",
    "Put"
   ],
   "senses": [
    {
     "sense": "Magnetic",
     "focus": "far",
     "hz": 4
    },
    {
     "sense": "Color",
     "focus": "far",
     "hz": 48
    }
   ],
   "reproduction": "sexual",
   "offspring": 2,
   "iron_per_end": 5,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Drift",
    "pair": "TG",
    "acts_on": "Magnetic",
    "kind": "sense",
    "methylated_block": "AGA(TG)G",
    "seconds_between_writes": 16.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Edge",
    "Spiral",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "GG",
    "TTTAAC",
    "GCGTGA",
    "GCGTAC",
    "GCGCGC",
    "GCGATC",
    "GCGACA",
    "GCGCCT",
    "GCGGTT",
    "GCGTTT",
    "AGATGG",
    "AGAAAG",
    "AAAAAT",
    "AAAGTT",
    "AAAAAC",
    "TTTTTTTTTTTT"
   ],
   "strand": "GGTTTAACGCGTGAGCGTACGCGCGCGCGATCGCGACAGCGCCTGCGGTTGCGTTTAGATGGAGAAAGAAAAATAAAGTTAAAAACTTTTTTTTTTTT",
   "strand_male": "GGTTTAACGCGTGAGCGTACGCGCGCGCGATCGCGACAGCGCCTGCGGTTGCGTTTAGATGGAGAAAGAAAAATAAAGTTTTTTTT",
   "with_iron": "FeFeFeFeFe-GGTTTAACGCGTGAGCGTACGCGCGCGCGATCGCGACAGCGCCTGCGGTTGCGTTTAGATGGAGAAAGAAAAATAAAGTTAAAAACTTTTTTTTTTTT-FeFeFeFeFe",
   "biofield_channels_hz": [
    64,
    2
   ],
   "biofield_amplitude": 20,
   "biofield_radius_cells": [
    4.2,
    12
   ],
   "energy": {
    "size": "Small",
    "store": 50,
    "rest_per_second": 0.0595,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Plankton"
    ],
    "eats_creatures": [
     "Mudskipper",
     "Honeybee",
     "Moth",
     "Axolotl",
     "Bar-headed goose",
     "Sea urchin",
     "Parrotfish",
     "Hummingbird",
     "Monarch butterfly",
     "Flying fox",
     "Macaw",
     "Marine iguana",
     "Alpine bumblebee"
    ],
    "bite_energy_if_eaten": 8.0,
    "dormant_when_empty": false
   },
   "role": "beta",
   "realm": "air",
   "commands": [
    "Search",
    "Follow",
    "Take",
    "Attack",
    "Put"
   ],
   "commands_why": "Snatches fish, gives them to its mate, and strikes at anyone near the nest."
  },
  {
   "name": "Lichen",
   "invented": false,
   "zone": "Space",
   "zone_code": "TT",
   "crossing": null,
   "species_code": "CCCGGT",
   "klass": "Weaver",
   "skill": "First soil: live on bare rock and make it livable",
   "blind_letter": "A",
   "blind_spot": "senses little",
   "verbs": [
    "Weather",
    "Cling",
    "Merge"
   ],
   "senses": [
    {
     "sense": "Moisture",
     "focus": "change",
     "hz": 1
    },
    {
     "sense": "Minerals",
     "focus": "close",
     "hz": 1
    }
   ],
   "reproduction": "asexual",
   "offspring": 8,
   "iron_per_end": 4,
   "accepts_companion": true,
   "companion_permissions": "GCT",
   "time_crystal": {
    "status": "proposal",
    "pattern": "Rest",
    "pair": "GT",
    "acts_on": "Weather",
    "kind": "verb",
    "methylated_block": "GCG(GT)G",
    "seconds_between_writes": 64.0
   },
   "can_host": [
    "Rhythm",
    "Branch",
    "Flock",
    "Rest",
    "Drift"
   ],
   "blocks": [
    "TT",
    "CCCGGT",
    "GCGGTG",
    "GCGCTA",
    "GCGCTG",
    "AGACGT",
    "AGACTC",
    "AAAAAA",
    "AAAAAA",
    "TGTGCT",
    "AAAACT",
    "AAAAAA"
   ],
   "strand": "TTCCCGGTGCGGTGGCGCTAGCGCTGAGACGTAGACTCAAAAAAAAAAAATGTGCTAAAACTAAAAAA",
   "strand_male": null,
   "with_iron": "FeFeFeFe-TTCCCGGTGCGGTGGCGCTAGCGCTGAGACGTAGACTCAAAAAAAAAAAATGTGCTAAAACTAAAAAA-FeFeFeFe",
   "biofield_channels_hz": [
    22,
    44
   ],
   "biofield_amplitude": 16,
   "biofield_radius_cells": [
    12,
    9.5
   ],
   "energy": {
    "size": "Tiny",
    "store": 25,
    "rest_per_second": 0.0354,
    "makes_from_light": true,
    "light_per_second": 0.1061,
    "eats_food": [],
    "eats_creatures": [],
    "bite_energy_if_eaten": 5.0,
    "dormant_when_empty": false
   },
   "role": "foundation",
   "realm": "space",
   "commands": [],
   "commands_why": "It only grows."
  },
  {
   "name": "Tardigrade",
   "invented": false,
   "zone": "Space",
   "zone_code": "TT",
   "crossing": null,
   "species_code": "GGGAAT",
   "klass": "Grower",
   "skill": "Tun: curl up, dry out and outlast almost anything",
   "blind_letter": "C",
   "blind_spot": "too small to be noticed",
   "verbs": [
    "Sleep",
    "Endure",
    "Cling"
   ],
   "senses": [
    {
     "sense": "Touch",
     "focus": "close",
     "hz": 4
    },
    {
     "sense": "Moisture",
     "focus": "change",
     "hz": 1
    }
   ],
   "reproduction": "asexual",
   "offspring": 10,
   "iron_per_end": 4,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Rest",
    "pair": "GT",
    "acts_on": "Sleep",
    "kind": "verb",
    "methylated_block": "GCG(GT)C",
    "seconds_between_writes": 16.0
   },
   "can_host": [
    "Rhythm",
    "Flock",
    "Spiral",
    "Rest",
    "Change"
   ],
   "blocks": [
    "TT",
    "GGGAAT",
    "GCGGTC",
    "GCGGTA",
    "GCGCTA",
    "AGAGGC",
    "AGACGT",
    "AAAAAT",
    "AAAAAA",
    "AAAAGC",
    "AAAAAA"
   ],
   "strand": "TTGGGAATGCGGTCGCGGTAGCGCTAAGAGGCAGACGTAAAAATAAAAAAAAAAGCAAAAAA",
   "strand_male": null,
   "with_iron": "FeFeFeFe-TTGGGAATGCGGTCGCGGTAGCGCTAAGAGGCAGACGTAAAAATAAAAAAAAAAGCAAAAAA-FeFeFeFe",
   "biofield_channels_hz": [
    43,
    4
   ],
   "biofield_amplitude": 16,
   "biofield_radius_cells": [
    9.6,
    12
   ],
   "energy": {
    "size": "Tiny",
    "store": 25,
    "rest_per_second": 0.0354,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [],
    "eats_creatures": [
     "Lichen",
     "Deinococcus"
    ],
    "bite_energy_if_eaten": 5.0,
    "dormant_when_empty": true
   },
   "role": "herbivore",
   "realm": "space",
   "commands": [],
   "commands_why": "Too small and too slow."
  },
  {
   "name": "Sail-ray",
   "invented": true,
   "zone": "Space",
   "zone_code": "TT",
   "crossing": null,
   "species_code": "TTTAAG",
   "klass": "Wanderer",
   "skill": "Ride light: cross the dark on wide living sails",
   "blind_letter": "C",
   "blind_spot": "long years alone",
   "verbs": [
    "Sail",
    "Align",
    "Orbit",
    "Collect",
    "Take",
    "Put"
   ],
   "senses": [
    {
     "sense": "Gravity",
     "focus": "wide",
     "hz": 2
    },
    {
     "sense": "Dim light",
     "focus": "far",
     "hz": 8
    }
   ],
   "reproduction": "information",
   "offspring": 3,
   "iron_per_end": 5,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Orbit",
    "pair": "TT",
    "acts_on": "Orbit",
    "kind": "verb",
    "methylated_block": "GCG(TT)C",
    "seconds_between_writes": 32.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Edge",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "TT",
    "TTTAAG",
    "GCGTTA",
    "GCGATA",
    "GCGTTC",
    "GCGCAT",
    "GCGCCT",
    "GCGTTT",
    "AGATTA",
    "AGAATG",
    "AAAAAC",
    "AAAACT",
    "AAAAAG",
    "GGGGGG"
   ],
   "strand": "TTTTTAAGGCGTTAGCGATAGCGTTCGCGCATGCGCCTGCGTTTAGATTAAGAATGAAAAACAAAACTAAAAAGGGGGGG",
   "strand_male": null,
   "with_iron": "FeFeFeFeFe-TTTTTAAGGCGTTAGCGATAGCGTTCGCGCATGCGCCTGCGTTTAGATTAAGAATGAAAAACAAAACTAAAAAGGGGGGG-FeFeFeFeFe",
   "biofield_channels_hz": [
    64,
    3
   ],
   "biofield_amplitude": 20,
   "biofield_radius_cells": [
    8.5,
    12
   ],
   "energy": {
    "size": "Large",
    "store": 200,
    "rest_per_second": 0.1682,
    "makes_from_light": true,
    "light_per_second": 0.5045,
    "eats_food": [],
    "eats_creatures": [],
    "bite_energy_if_eaten": 32.0,
    "dormant_when_empty": false
   },
   "role": "herbivore",
   "realm": "space",
   "commands": [
    "Collect",
    "Take",
    "Put"
   ],
   "commands_why": "The long hauler between orbits."
  },
  {
   "name": "Moth",
   "invented": false,
   "zone": "Liminal",
   "zone_code": "CG",
   "crossing": "treetops",
   "species_code": "AAAGGT",
   "klass": "Seer",
   "skill": "Remake: rearrange into any species code for one challenge, once per zone",
   "blind_letter": "C",
   "blind_spot": "few companions",
   "verbs": [
    "Cocoon",
    "Fly",
    "Blend",
    "Seek",
    "Track",
    "Take",
    "Put"
   ],
   "senses": [
    {
     "sense": "Scent",
     "focus": "far",
     "hz": 32
    },
    {
     "sense": "Dim light",
     "focus": "wide",
     "hz": 32
    }
   ],
   "reproduction": "sexual",
   "offspring": 200,
   "iron_per_end": 3,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Change",
    "pair": "AT",
    "acts_on": "Dim light",
    "kind": "sense",
    "methylated_block": "AGA(AT)A",
    "seconds_between_writes": 2.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Edge",
    "Spiral",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "CG",
    "AAAGGT",
    "GCGGGT",
    "GCGTGA",
    "GCGAGT",
    "GCGATC",
    "GCGACA",
    "GCGCCT",
    "GCGTTT",
    "AGACCG",
    "AGAATA",
    "AAACTT",
    "AAACTT",
    "AATACT",
    "TTTTTTTTTTTT"
   ],
   "strand": "CGAAAGGTGCGGGTGCGTGAGCGAGTGCGATCGCGACAGCGCCTGCGTTTAGACCGAGAATAAAACTTAAACTTAATACTTTTTTTTTTTTT",
   "strand_male": "CGAAAGGTGCGGGTGCGTGAGCGAGTGCGATCGCGACAGCGCCTGCGTTTAGACCGAGAATAAAACTTAAACTTTTTTTT",
   "with_iron": "FeFeFe-CGAAAGGTGCGGGTGCGTGAGCGAGTGCGATCGCGACAGCGCCTGCGTTTAGACCGAGAATAAAACTTAAACTTAATACTTTTTTTTTTTTT-FeFeFe",
   "biofield_channels_hz": [
    1,
    44
   ],
   "biofield_amplitude": 12,
   "biofield_radius_cells": [
    12,
    3.2
   ],
   "energy": {
    "size": "Tiny",
    "store": 25,
    "rest_per_second": 0.0354,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Nectar"
    ],
    "eats_creatures": [],
    "bite_energy_if_eaten": 6.7,
    "dormant_when_empty": false
   },
   "role": "herbivore",
   "realm": "air",
   "commands": [
    "Search",
    "Follow",
    "Take",
    "Put"
   ],
   "commands_why": "Follows a scent upwind for miles."
  },
  {
   "name": "Axolotl",
   "invented": false,
   "zone": "Liminal",
   "zone_code": "CA",
   "crossing": "shore, from Land",
   "species_code": "GGGAAC",
   "klass": "Grower",
   "skill": "Regrow: restore a lost part, in itself or a friend",
   "blind_letter": "T",
   "blind_spot": "stays in its pool",
   "verbs": [
    "Regrow",
    "Swim",
    "Wade",
    "Seek",
    "Attack"
   ],
   "senses": [
    {
     "sense": "Electric",
     "focus": "close",
     "hz": 8
    },
    {
     "sense": "Flow",
     "focus": "change",
     "hz": 8
    }
   ],
   "reproduction": "sexual",
   "offspring": 300,
   "iron_per_end": 3,
   "accepts_companion": true,
   "companion_permissions": "GCT",
   "time_crystal": {
    "status": "proposal",
    "pattern": "Change",
    "pair": "AT",
    "acts_on": "Regrow",
    "kind": "verb",
    "methylated_block": "GCGG(AT)",
    "seconds_between_writes": 8.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Spiral",
    "Rest",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "CA",
    "GGGAAC",
    "GCGGAT",
    "GCGTAA",
    "GCGTAT",
    "GCGATC",
    "GCGGTT",
    "AGATCC",
    "AGAGTT",
    "AAAACT",
    "AAAACT",
    "TGTGCT",
    "ACAGGT",
    "TTTTTTTTTTTT"
   ],
   "strand": "CAGGGAACGCGGATGCGTAAGCGTATGCGATCGCGGTTAGATCCAGAGTTAAAACTAAAACTTGTGCTACAGGTTTTTTTTTTTTT",
   "strand_male": "CAGGGAACGCGGATGCGTAAGCGTATGCGATCGCGGTTAGATCCAGAGTTAAAACTAAAACTTGTGCTTTTTTT",
   "with_iron": "FeFeFe-CAGGGAACGCGGATGCGTAAGCGTATGCGATCGCGGTTAGATCCAGAGTTAAAACTAAAACTTGTGCTACAGGTTTTTTTTTTTTT-FeFeFe",
   "biofield_channels_hz": [
    43,
    2
   ],
   "biofield_amplitude": 12,
   "biofield_radius_cells": [
    4.3,
    12
   ],
   "energy": {
    "size": "Small",
    "store": 50,
    "rest_per_second": 0.0595,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Plankton"
    ],
    "eats_creatures": [],
    "bite_energy_if_eaten": 13.3,
    "dormant_when_empty": false
   },
   "role": "herbivore",
   "realm": "sea",
   "commands": [
    "Search",
    "Attack"
   ],
   "commands_why": "Searches the bottom by smell and snaps."
  },
  {
   "name": "Mudskipper",
   "invented": false,
   "zone": "Liminal",
   "zone_code": "AC",
   "crossing": "shore, from Sea",
   "species_code": "TTTGGA",
   "klass": "Wanderer",
   "skill": "Two worlds: breathe and move on both sides of a border",
   "blind_letter": "C",
   "blind_spot": "guards its own burrow",
   "verbs": [
    "Wade",
    "Leap",
    "Dig",
    "Collect",
    "Take",
    "Put"
   ],
   "senses": [
    {
     "sense": "Color",
     "focus": "wide",
     "hz": 32
    },
    {
     "sense": "Touch",
     "focus": "close",
     "hz": 8
    }
   ],
   "reproduction": "sexual",
   "offspring": 1000,
   "iron_per_end": 2,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Rhythm",
    "pair": "AA",
    "acts_on": "Color",
    "kind": "sense",
    "methylated_block": "AGA(AA)A",
    "seconds_between_writes": 2.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Edge",
    "Spiral",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "AC",
    "TTTGGA",
    "GCGTAT",
    "GCGTCT",
    "GCGGCG",
    "GCGCAT",
    "GCGCCT",
    "GCGTTT",
    "AGAAAA",
    "AGAGGC",
    "AAACTT",
    "AAAACT",
    "ATTGCT",
    "TTTTTTTTTTTT"
   ],
   "strand": "ACTTTGGAGCGTATGCGTCTGCGGCGGCGCATGCGCCTGCGTTTAGAAAAAGAGGCAAACTTAAAACTATTGCTTTTTTTTTTTTT",
   "strand_male": "ACTTTGGAGCGTATGCGTCTGCGGCGGCGCATGCGCCTGCGTTTAGAAAAAGAGGCAAACTTAAAACTTTTTTT",
   "with_iron": "FeFe-ACTTTGGAGCGTATGCGTCTGCGGCGGCGCATGCGCCTGCGTTTAGAAAAAGAGGCAAACTTAAAACTATTGCTTTTTTTTTTTTT-FeFe",
   "biofield_channels_hz": [
    64,
    41
   ],
   "biofield_amplitude": 8,
   "biofield_radius_cells": [
    2.9,
    3.7
   ],
   "energy": {
    "size": "Small",
    "store": 50,
    "rest_per_second": 0.0595,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Plankton"
    ],
    "eats_creatures": [],
    "bite_energy_if_eaten": 20.0,
    "dormant_when_empty": false
   },
   "role": "herbivore",
   "realm": "sea",
   "commands": [
    "Collect",
    "Take",
    "Put"
   ],
   "commands_why": "Carries mud in its mouth."
  },
  {
   "name": "Mantis shrimp",
   "invented": false,
   "zone": "Sea",
   "zone_code": "AA",
   "crossing": null,
   "species_code": "AAAGGC",
   "klass": "Seer",
   "skill": "Hidden colors: see light that no other form can",
   "blind_letter": "T",
   "blind_spot": "keeps to its burrow",
   "verbs": [
    "Aim",
    "Dig",
    "Guard",
    "Attack"
   ],
   "senses": [
    {
     "sense": "Color",
     "focus": "close",
     "hz": 32
    },
    {
     "sense": "Polarized light",
     "focus": "wide",
     "hz": 32
    }
   ],
   "reproduction": "sexual",
   "offspring": 2000,
   "iron_per_end": 2,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Rhythm",
    "pair": "AA",
    "acts_on": "Color",
    "kind": "sense",
    "methylated_block": "AGA(AA)C",
    "seconds_between_writes": 2.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Spiral",
    "Rest",
    "Orbit"
   ],
   "blocks": [
    "AA",
    "AAAGGC",
    "GCGAGC",
    "GCGGCG",
    "GCGCCG",
    "GCGGTT",
    "AGAAAC",
    "AGAAGA",
    "AAACTT",
    "AAACTT",
    "CTTATT",
    "TTTTTTTTTTTT"
   ],
   "strand": "AAAAAGGCGCGAGCGCGGCGGCGCCGGCGGTTAGAAACAGAAGAAAACTTAAACTTCTTATTTTTTTTTTTTTT",
   "strand_male": "AAAAAGGCGCGAGCGCGGCGGCGCCGGCGGTTAGAAACAGAAGAAAACTTAAACTTTTTTTT",
   "with_iron": "FeFe-AAAAAGGCGCGAGCGCGGCGGCGCCGGCGGTTAGAAACAGAAGAAAACTTAAACTTCTTATTTTTTTTTTTTTT-FeFe",
   "biofield_channels_hz": [
    1,
    42
   ],
   "biofield_amplitude": 8,
   "biofield_radius_cells": [
    12,
    5.4
   ],
   "energy": {
    "size": "Small",
    "store": 50,
    "rest_per_second": 0.0595,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Plankton",
     "Remains"
    ],
    "eats_creatures": [],
    "bite_energy_if_eaten": 20.0,
    "dormant_when_empty": false
   },
   "role": "scavenger",
   "realm": "sea",
   "commands": [
    "Attack"
   ],
   "commands_why": "Strikes from its burrow, the fastest blow in the sea. It never leaves it."
  },
  {
   "name": "Giant kelp",
   "invented": false,
   "zone": "Sea",
   "zone_code": "AA",
   "crossing": null,
   "species_code": "GGGCCT",
   "klass": "Grower",
   "skill": "Tall forest: rise from the seabed and shelter a crowd",
   "blind_letter": "A",
   "blind_spot": "cannot see what is coming",
   "verbs": [
    "Anchor",
    "Shelter",
    "Drift"
   ],
   "senses": [
    {
     "sense": "Flow",
     "focus": "wide",
     "hz": 1
    },
    {
     "sense": "Dim light",
     "focus": "change",
     "hz": 1
    }
   ],
   "reproduction": "information",
   "offspring": 4096,
   "iron_per_end": 2,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Orbit",
    "pair": "TT",
    "acts_on": "Dim light",
    "kind": "sense",
    "methylated_block": "AGAA(TT)",
    "seconds_between_writes": 64.0
   },
   "can_host": [
    "Rhythm",
    "Branch",
    "Edge",
    "Spiral",
    "Rest",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "AA",
    "GGGCCT",
    "GCGGAG",
    "GCGCAG",
    "GCGTAG",
    "AGAGTA",
    "AGAATT",
    "AAAAAA",
    "AAAAAA",
    "TTTTTT",
    "GGGGGG"
   ],
   "strand": "AAGGGCCTGCGGAGGCGCAGGCGTAGAGAGTAAGAATTAAAAAAAAAAAATTTTTTGGGGGG",
   "strand_male": null,
   "with_iron": "FeFe-AAGGGCCTGCGGAGGCGCAGGCGTAGAGAGTAAGAATTAAAAAAAAAAAATTTTTTGGGGGG-FeFe",
   "biofield_channels_hz": [
    43,
    24
   ],
   "biofield_amplitude": 8,
   "biofield_radius_cells": [
    5.4,
    7.2
   ],
   "energy": {
    "size": "Giant",
    "store": 400,
    "rest_per_second": 0.2828,
    "makes_from_light": true,
    "light_per_second": 0.8485,
    "eats_food": [],
    "eats_creatures": [],
    "bite_energy_if_eaten": 80.0,
    "dormant_when_empty": false
   },
   "role": "foundation",
   "realm": "sea",
   "commands": [],
   "commands_why": "A plant."
  },
  {
   "name": "Caribou",
   "invented": false,
   "zone": "Land",
   "zone_code": "CC",
   "crossing": null,
   "species_code": "TTTCCG",
   "klass": "Wanderer",
   "skill": "Great migration: move a whole herd over any ground",
   "blind_letter": "A",
   "blind_spot": "follows the herd, right or wrong",
   "verbs": [
    "Run",
    "Flock",
    "Swim",
    "Seek",
    "Track",
    "Collect",
    "Take",
    "Charge",
    "Put"
   ],
   "senses": [
    {
     "sense": "Ultraviolet",
     "focus": "wide",
     "hz": 16
    },
    {
     "sense": "Scent",
     "focus": "far",
     "hz": 4
    }
   ],
   "reproduction": "sexual",
   "offspring": 1,
   "iron_per_end": 5,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Flock",
    "pair": "CG",
    "acts_on": "Flock",
    "kind": "verb",
    "methylated_block": "GCG(CG)C",
    "seconds_between_writes": 4.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Edge",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "CC",
    "TTTCCG",
    "GCGTCA",
    "GCGCGC",
    "GCGTAA",
    "GCGATC",
    "GCGACA",
    "GCGCAT",
    "GCGCCT",
    "GCGTTG",
    "GCGTTT",
    "AGAACA",
    "AGACCG",
    "AAAATT",
    "AAAAAT",
    "AAAAAA",
    "TTTTTTTTTTTT"
   ],
   "strand": "CCTTTCCGGCGTCAGCGCGCGCGTAAGCGATCGCGACAGCGCATGCGCCTGCGTTGGCGTTTAGAACAAGACCGAAAATTAAAAATAAAAAATTTTTTTTTTTT",
   "strand_male": "CCTTTCCGGCGTCAGCGCGCGCGTAAGCGATCGCGACAGCGCATGCGCCTGCGTTGGCGTTTAGAACAAGACCGAAAATTAAAAATTTTTTT",
   "with_iron": "FeFeFeFeFe-CCTTTCCGGCGTCAGCGCGCGCGTAAGCGATCGCGACAGCGCATGCGCCTGCGTTGGCGTTTAGAACAAGACCGAAAATTAAAAATAAAAAATTTTTTTTTTTT-FeFeFeFeFe",
   "biofield_channels_hz": [
    64,
    23
   ],
   "biofield_amplitude": 20,
   "biofield_radius_cells": [
    2.1,
    3.5
   ],
   "energy": {
    "size": "Large",
    "store": 200,
    "rest_per_second": 0.1682,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Grass and leaves"
    ],
    "eats_creatures": [
     "Fungal network"
    ],
    "bite_energy_if_eaten": 32.0,
    "dormant_when_empty": false
   },
   "role": "herbivore",
   "realm": "land",
   "commands": [
    "Search",
    "Follow",
    "Collect",
    "Take",
    "Charge",
    "Put"
   ],
   "commands_why": "Smells food under the snow and follows the herd."
  },
  {
   "name": "Fungal network",
   "invented": false,
   "zone": "Land",
   "zone_code": "CC",
   "crossing": null,
   "species_code": "CCCTTG",
   "klass": "Weaver",
   "skill": "Under-web: carry food and news between roots",
   "blind_letter": "A",
   "blind_spot": "cannot see or hear",
   "verbs": [
    "Share",
    "Merge",
    "Relay",
    "Trap"
   ],
   "senses": [
    {
     "sense": "Moisture",
     "focus": "close",
     "hz": 1
    },
    {
     "sense": "Minerals",
     "focus": "far",
     "hz": 1
    }
   ],
   "reproduction": "information",
   "offspring": 4096,
   "iron_per_end": 2,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Branch",
    "pair": "CC",
    "acts_on": "Share",
    "kind": "verb",
    "methylated_block": "GCG(CC)C",
    "seconds_between_writes": 64.0
   },
   "can_host": [
    "Rhythm",
    "Branch",
    "Flock",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "CC",
    "CCCTTG",
    "GCGCCC",
    "GCGCTG",
    "GCGCGT",
    "GCGATT",
    "AGACGC",
    "AGACTG",
    "AAAAAA",
    "AAAAAA",
    "TTTTTT",
    "GGGGGG"
   ],
   "strand": "CCCCCTTGGCGCCCGCGCTGGCGCGTGCGATTAGACGCAGACTGAAAAAAAAAAAATTTTTTGGGGGG",
   "strand_male": null,
   "with_iron": "FeFe-CCCCCTTGGCGCCCGCGCTGGCGCGTGCGATTAGACGCAGACTGAAAAAAAAAAAATTTTTTGGGGGG-FeFe",
   "biofield_channels_hz": [
    22,
    63
   ],
   "biofield_amplitude": 8,
   "biofield_radius_cells": [
    2.5,
    1.5
   ],
   "energy": {
    "size": "Giant",
    "store": 400,
    "rest_per_second": 0.2828,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Litter",
     "Remains"
    ],
    "eats_creatures": [],
    "bite_energy_if_eaten": 80.0,
    "dormant_when_empty": false
   },
   "role": "foundation",
   "realm": "land",
   "commands": [
    "Trap"
   ],
   "commands_why": "Some fungi catch tiny worms in loops."
  },
  {
   "name": "Bat",
   "invented": false,
   "zone": "Air",
   "zone_code": "GG",
   "crossing": null,
   "species_code": "AAATTC",
   "klass": "Seer",
   "skill": "Echo map: see a dark place by sound",
   "blind_letter": "G",
   "blind_spot": "must feed every night",
   "verbs": [
    "Echo",
    "Fly",
    "Dodge",
    "Seek",
    "Track",
    "Take",
    "Attack"
   ],
   "senses": [
    {
     "sense": "Sound",
     "focus": "close",
     "hz": 64
    },
    {
     "sense": "Touch",
     "focus": "close",
     "hz": 32
    }
   ],
   "reproduction": "sexual",
   "offspring": 1,
   "iron_per_end": 5,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Orbit",
    "pair": "TT",
    "acts_on": "Echo",
    "kind": "verb",
    "methylated_block": "GCGC(TT)",
    "seconds_between_writes": 1.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Edge",
    "Spiral",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "GG",
    "AAATTC",
    "GCGCTT",
    "GCGTGA",
    "GCGAGG",
    "GCGATC",
    "GCGACA",
    "GCGCCT",
    "GCGGTT",
    "AGAGAC",
    "AGAGGC",
    "AAATTT",
    "AAACTT",
    "AAAAAA",
    "TTTTTTTTTTTT"
   ],
   "strand": "GGAAATTCGCGCTTGCGTGAGCGAGGGCGATCGCGACAGCGCCTGCGGTTAGAGACAGAGGCAAATTTAAACTTAAAAAATTTTTTTTTTTT",
   "strand_male": "GGAAATTCGCGCTTGCGTGAGCGAGGGCGATCGCGACAGCGCCTGCGGTTAGAGACAGAGGCAAATTTAAACTTTTTTTT",
   "with_iron": "FeFeFeFeFe-GGAAATTCGCGCTTGCGTGAGCGAGGGCGATCGCGACAGCGCCTGCGGTTAGAGACAGAGGCAAATTTAAACTTAAAAAATTTTTTTTTTTT-FeFeFeFeFe",
   "biofield_channels_hz": [
    1,
    62
   ],
   "biofield_amplitude": 20,
   "biofield_radius_cells": [
    12,
    4.3
   ],
   "energy": {
    "size": "Small",
    "store": 50,
    "rest_per_second": 0.0595,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [],
    "eats_creatures": [
     "Moth",
     "Honeybee",
     "Bar-headed goose",
     "Hummingbird",
     "Monarch butterfly",
     "Flying fox",
     "Macaw",
     "Alpine bumblebee"
    ],
    "bite_energy_if_eaten": 8.0,
    "dormant_when_empty": false
   },
   "role": "beta",
   "realm": "air",
   "commands": [
    "Search",
    "Follow",
    "Take",
    "Attack"
   ],
   "commands_why": "Searches by echo, follows a moth's every turn and takes it from the air."
  },
  {
   "name": "Crow",
   "invented": false,
   "zone": "Air",
   "zone_code": "GG",
   "crossing": null,
   "species_code": "CCCAAG",
   "klass": "Weaver",
   "skill": "Never forget a face: know who helped and who harmed",
   "blind_letter": "T",
   "blind_spot": "stays close to home",
   "verbs": [
    "Recall",
    "Signal",
    "Fly",
    "Seek",
    "Track",
    "Collect",
    "Take",
    "Attack",
    "Put"
   ],
   "senses": [
    {
     "sense": "Color",
     "focus": "far",
     "hz": 32
    },
    {
     "sense": "Sound",
     "focus": "wide",
     "hz": 16
    }
   ],
   "reproduction": "sexual",
   "offspring": 4,
   "iron_per_end": 4,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Ring",
    "pair": "AC",
    "acts_on": "Recall",
    "kind": "verb",
    "methylated_block": "GCG(AC)C",
    "seconds_between_writes": 2.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Edge",
    "Spiral",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "GG",
    "CCCAAG",
    "GCGACC",
    "GCGCTC",
    "GCGTGA",
    "GCGATC",
    "GCGACA",
    "GCGCAT",
    "GCGCCT",
    "GCGGTT",
    "GCGTTT",
    "AGAAAG",
    "AGAGAA",
    "AAACTT",
    "AAAATT",
    "AAAAAT",
    "TTTTTTTTTTTT"
   ],
   "strand": "GGCCCAAGGCGACCGCGCTCGCGTGAGCGATCGCGACAGCGCATGCGCCTGCGGTTGCGTTTAGAAAGAGAGAAAAACTTAAAATTAAAAATTTTTTTTTTTTT",
   "strand_male": "GGCCCAAGGCGACCGCGCTCGCGTGAGCGATCGCGACAGCGCATGCGCCTGCGGTTGCGTTTAGAAAGAGAGAAAAACTTAAAATTTTTTTT",
   "with_iron": "FeFeFeFe-GGCCCAAGGCGACCGCGCTCGCGTGAGCGATCGCGACAGCGCATGCGCCTGCGGTTGCGTTTAGAAAGAGAGAAAAACTTAAAATTAAAAATTTTTTTTTTTTT-FeFeFeFe",
   "biofield_channels_hz": [
    22,
    3
   ],
   "biofield_amplitude": 16,
   "biofield_radius_cells": [
    6.7,
    12
   ],
   "energy": {
    "size": "Small",
    "store": 50,
    "rest_per_second": 0.0595,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Remains"
    ],
    "eats_creatures": [
     "Moth",
     "Mudskipper"
    ],
    "bite_energy_if_eaten": 10.0,
    "dormant_when_empty": false
   },
   "role": "scavenger",
   "realm": "air",
   "commands": [
    "Search",
    "Follow",
    "Collect",
    "Take",
    "Attack",
    "Put"
   ],
   "commands_why": "Collects, hides and gives things, and mobs what it dislikes."
  },
  {
   "name": "Star lily",
   "invented": true,
   "zone": "Space",
   "zone_code": "TT",
   "crossing": null,
   "species_code": "AAACCG",
   "klass": "Seer",
   "skill": "Listening flower: turn toward the faintest signal",
   "blind_letter": "T",
   "blind_spot": "rooted in one rock",
   "verbs": [
    "Align",
    "Signal",
    "Bloom"
   ],
   "senses": [
    {
     "sense": "Dim light",
     "focus": "far",
     "hz": 1
    },
    {
     "sense": "Gravity",
     "focus": "change",
     "hz": 2
    }
   ],
   "reproduction": "information",
   "offspring": 12,
   "iron_per_end": 4,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Change",
    "pair": "AT",
    "acts_on": "Align",
    "kind": "verb",
    "methylated_block": "GCG(AT)A",
    "seconds_between_writes": 64.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "TT",
    "AAACCG",
    "GCGATA",
    "GCGCTC",
    "GCGGGG",
    "AGAATG",
    "AGATTT",
    "AAAAAA",
    "AAAAAC",
    "AAAAGT",
    "GGGGGG"
   ],
   "strand": "TTAAACCGGCGATAGCGCTCGCGGGGAGAATGAGATTTAAAAAAAAAAACAAAAGTGGGGGG",
   "strand_male": null,
   "with_iron": "FeFeFeFe-TTAAACCGGCGATAGCGCTCGCGGGGAGAATGAGATTTAAAAAAAAAAACAAAAGTGGGGGG-FeFeFeFe",
   "biofield_channels_hz": [
    1,
    23
   ],
   "biofield_amplitude": 16,
   "biofield_radius_cells": [
    12,
    12
   ],
   "energy": {
    "size": "Medium",
    "store": 100,
    "rest_per_second": 0.1,
    "makes_from_light": true,
    "light_per_second": 0.3,
    "eats_food": [],
    "eats_creatures": [],
    "bite_energy_if_eaten": 20.0,
    "dormant_when_empty": false
   },
   "role": "foundation",
   "realm": "space",
   "commands": [],
   "commands_why": "Rooted in one rock."
  },
  {
   "name": "Deinococcus",
   "invented": false,
   "zone": "Space",
   "zone_code": "TT",
   "crossing": null,
   "species_code": "GGGTTA",
   "klass": "Grower",
   "skill": "Mend: piece its own broken strand back together",
   "blind_letter": "C",
   "blind_spot": "cannot signal for help",
   "verbs": [
    "Regrow",
    "Endure",
    "Drift"
   ],
   "senses": [
    {
     "sense": "Minerals",
     "focus": "close",
     "hz": 1
    },
    {
     "sense": "Warmth",
     "focus": "change",
     "hz": 1
    }
   ],
   "reproduction": "asexual",
   "offspring": 2,
   "iron_per_end": 5,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Spiral",
    "pair": "GA",
    "acts_on": "Regrow",
    "kind": "verb",
    "methylated_block": "GCG(GA)T",
    "seconds_between_writes": 64.0
   },
   "can_host": [
    "Rhythm",
    "Spiral",
    "Rest",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "TT",
    "GGGTTA",
    "GCGGAT",
    "GCGGTA",
    "GCGTAG",
    "AGACTC",
    "AGATAT",
    "AAAAAA",
    "AAAAAA",
    "AAAAAC",
    "AAAAAA"
   ],
   "strand": "TTGGGTTAGCGGATGCGGTAGCGTAGAGACTCAGATATAAAAAAAAAAAAAAAAACAAAAAA",
   "strand_male": null,
   "with_iron": "FeFeFeFeFe-TTGGGTTAGCGGATGCGGTAGCGTAGAGACTCAGATATAAAAAAAAAAAAAAAAACAAAAAA-FeFeFeFeFe",
   "biofield_channels_hz": [
    43,
    61
   ],
   "biofield_amplitude": 20,
   "biofield_radius_cells": [
    10.3,
    8.7
   ],
   "energy": {
    "size": "Tiny",
    "store": 25,
    "rest_per_second": 0.0354,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Dust",
     "Remains"
    ],
    "eats_creatures": [],
    "bite_energy_if_eaten": 4.0,
    "dormant_when_empty": true
   },
   "role": "foundation",
   "realm": "space",
   "commands": [],
   "commands_why": "A microbe."
  },
  {
   "name": "Bar-headed goose",
   "invented": false,
   "zone": "Liminal",
   "zone_code": "GT",
   "crossing": "thin air",
   "species_code": "TTTGGC",
   "klass": "Wanderer",
   "skill": "Over the top: cross the highest mountains",
   "blind_letter": "A",
   "blind_spot": "trusts the old route",
   "verbs": [
    "Rise",
    "Flock",
    "Glide",
    "Track",
    "Attack",
    "Charge"
   ],
   "senses": [
    {
     "sense": "Flow",
     "focus": "far",
     "hz": 8
    },
    {
     "sense": "Magnetic",
     "focus": "wide",
     "hz": 4
    }
   ],
   "reproduction": "sexual",
   "offspring": 5,
   "iron_per_end": 4,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Drift",
    "pair": "TG",
    "acts_on": "Rise",
    "kind": "verb",
    "methylated_block": "GCG(TG)T",
    "seconds_between_writes": 8.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Flock",
    "Edge",
    "Spiral",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "GT",
    "TTTGGC",
    "GCGTGT",
    "GCGCGC",
    "GCGTGC",
    "GCGACA",
    "GCGGTT",
    "GCGTTG",
    "AGAGTG",
    "AGATGA",
    "AAAACT",
    "AAAAAT",
    "AAAACA",
    "TTTTTTTTTTTT"
   ],
   "strand": "GTTTTGGCGCGTGTGCGCGCGCGTGCGCGACAGCGGTTGCGTTGAGAGTGAGATGAAAAACTAAAAATAAAACATTTTTTTTTTTT",
   "strand_male": "GTTTTGGCGCGTGTGCGCGCGCGTGCGCGACAGCGGTTGCGTTGAGAGTGAGATGAAAAACTAAAAATTTTTTT",
   "with_iron": "FeFeFeFe-GTTTTGGCGCGTGTGCGCGCGCGTGCGCGACAGCGGTTGCGTTGAGAGTGAGATGAAAAACTAAAAATAAAACATTTTTTTTTTTT-FeFeFeFe",
   "biofield_channels_hz": [
    64,
    42
   ],
   "biofield_amplitude": 16,
   "biofield_radius_cells": [
    5.9,
    7.3
   ],
   "energy": {
    "size": "Small",
    "store": 50,
    "rest_per_second": 0.0595,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [],
    "eats_creatures": [
     "Dandelion seed"
    ],
    "bite_energy_if_eaten": 10.0,
    "dormant_when_empty": false
   },
   "role": "herbivore",
   "realm": "air",
   "commands": [
    "Follow",
    "Attack",
    "Charge"
   ],
   "commands_why": "Follows the bird in front, and charges at a nest robber."
  },
  {
   "name": "Siphonophore",
   "invented": false,
   "zone": "Liminal",
   "zone_code": "AT",
   "crossing": "deep dark",
   "species_code": "CCCATT",
   "klass": "Weaver",
   "skill": "Many as one: a colony of small bodies that acts as a single animal",
   "blind_letter": "G",
   "blind_spot": "easily torn",
   "verbs": [
    "Merge",
    "Drift",
    "Signal",
    "Trap",
    "Attack"
   ],
   "senses": [
    {
     "sense": "Touch",
     "focus": "change",
     "hz": 8
    },
    {
     "sense": "Dim light",
     "focus": "wide",
     "hz": 4
    }
   ],
   "reproduction": "asexual",
   "offspring": 64,
   "iron_per_end": 4,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Rest",
    "pair": "GT",
    "acts_on": "Touch",
    "kind": "sense",
    "methylated_block": "AGAG(GT)",
    "seconds_between_writes": 8.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Edge",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "AT",
    "CCCATT",
    "GCGCTG",
    "GCGTAG",
    "GCGCTC",
    "GCGATT",
    "GCGGTT",
    "AGAGGT",
    "AGAATA",
    "AAAACT",
    "AAAAAT",
    "AAATTT",
    "AAAAAA"
   ],
   "strand": "ATCCCATTGCGCTGGCGTAGGCGCTCGCGATTGCGGTTAGAGGTAGAATAAAAACTAAAAATAAATTTAAAAAA",
   "strand_male": null,
   "with_iron": "FeFeFeFe-ATCCCATTGCGCTGGCGTAGGCGCTCGCGATTGCGGTTAGAGGTAGAATAAAAACTAAAAATAAATTTAAAAAA-FeFeFeFe",
   "biofield_channels_hz": [
    22,
    16
   ],
   "biofield_amplitude": 16,
   "biofield_radius_cells": [
    11.7,
    12
   ],
   "energy": {
    "size": "Medium",
    "store": 100,
    "rest_per_second": 0.1,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Plankton"
    ],
    "eats_creatures": [],
    "bite_energy_if_eaten": 20.0,
    "dormant_when_empty": false
   },
   "role": "herbivore",
   "realm": "sea",
   "commands": [
    "Trap",
    "Attack"
   ],
   "commands_why": "A curtain of stinging threads."
  },
  {
   "name": "Orca",
   "invented": false,
   "zone": "Sea",
   "zone_code": "AA",
   "crossing": null,
   "species_code": "CCCTAA",
   "klass": "Weaver",
   "skill": "Family plan: hunt as one family, with its own words",
   "blind_letter": "G",
   "blind_spot": "will not leave its family",
   "verbs": [
    "Call",
    "Track",
    "Swim",
    "Seek",
    "Stalk",
    "Trap",
    "Take",
    "Attack",
    "Charge",
    "Put"
   ],
   "senses": [
    {
     "sense": "Sound",
     "focus": "far",
     "hz": 64
    },
    {
     "sense": "Flow",
     "focus": "far",
     "hz": 8
    }
   ],
   "reproduction": "sexual",
   "offspring": 1,
   "iron_per_end": 5,
   "accepts_companion": true,
   "companion_permissions": "GCT",
   "time_crystal": {
    "status": "proposal",
    "pattern": "Branch",
    "pair": "CC",
    "acts_on": "Call",
    "kind": "verb",
    "methylated_block": "GCG(CC)A",
    "seconds_between_writes": 1.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Edge",
    "Spiral",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "AA",
    "CCCTAA",
    "GCGCCA",
    "GCGACA",
    "GCGTAA",
    "GCGATC",
    "GCGACG",
    "GCGATT",
    "GCGCCT",
    "GCGGTT",
    "GCGTTG",
    "GCGTTT",
    "AGAGAG",
    "AGAGTG",
    "AAATTT",
    "AAAACT",
    "TGTGCT",
    "AAAAAA",
    "TTTTTTTTTTTT"
   ],
   "strand": "AACCCTAAGCGCCAGCGACAGCGTAAGCGATCGCGACGGCGATTGCGCCTGCGGTTGCGTTGGCGTTTAGAGAGAGAGTGAAATTTAAAACTTGTGCTAAAAAATTTTTTTTTTTT",
   "strand_male": "AACCCTAAGCGCCAGCGACAGCGTAAGCGATCGCGACGGCGATTGCGCCTGCGGTTGCGTTGGCGTTTAGAGAGAGAGTGAAATTTAAAACTTGTGCTTTTTTT",
   "with_iron": "FeFeFeFeFe-AACCCTAAGCGCCAGCGACAGCGTAAGCGATCGCGACGGCGATTGCGCCTGCGGTTGCGTTGGCGTTTAGAGAGAGAGTGAAATTTAAAACTTGTGCTAAAAAATTTTTTTTTTTT-FeFeFeFeFe",
   "biofield_channels_hz": [
    22,
    49
   ],
   "biofield_amplitude": 20,
   "biofield_radius_cells": [
    10.8,
    7.3
   ],
   "energy": {
    "size": "Giant",
    "store": 400,
    "rest_per_second": 0.2828,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [],
    "eats_creatures": [
     "Octopus",
     "Humpback whale",
     "Axolotl",
     "Mudskipper",
     "Siphonophore",
     "Moray eel",
     "Barracuda",
     "Green sea turtle",
     "Manatee",
     "Parrotfish",
     "Anglerfish",
     "Marine iguana"
    ],
    "bite_energy_if_eaten": 64.0,
    "dormant_when_empty": false
   },
   "role": "alpha",
   "realm": "sea",
   "commands": [
    "Search",
    "Stalk",
    "Follow",
    "Trap",
    "Take",
    "Attack",
    "Charge",
    "Put"
   ],
   "commands_why": "Hunts as a family, rings its prey in, and shares it."
  },
  {
   "name": "Great white shark",
   "invented": false,
   "zone": "Sea",
   "zone_code": "AA",
   "crossing": null,
   "species_code": "TTTAGG",
   "klass": "Wanderer",
   "skill": "Spark sense: feel a heartbeat in dark water",
   "blind_letter": "C",
   "blind_spot": "has no friends to ask",
   "verbs": [
    "Swim",
    "Seek",
    "Dive",
    "Stalk",
    "Attack",
    "Charge"
   ],
   "senses": [
    {
     "sense": "Electric",
     "focus": "close",
     "hz": 32
    },
    {
     "sense": "Scent",
     "focus": "far",
     "hz": 8
    }
   ],
   "reproduction": "sexual",
   "offspring": 8,
   "iron_per_end": 5,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Change",
    "pair": "AT",
    "acts_on": "Seek",
    "kind": "verb",
    "methylated_block": "GCG(AT)C",
    "seconds_between_writes": 2.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "AA",
    "TTTAGG",
    "GCGTAA",
    "GCGATC",
    "GCGTAC",
    "GCGACG",
    "GCGGTT",
    "GCGTTG",
    "AGATCC",
    "AGACCG",
    "AAACTT",
    "AAAACT",
    "AAAACT",
    "TTTTTTTTTTTT"
   ],
   "strand": "AATTTAGGGCGTAAGCGATCGCGTACGCGACGGCGGTTGCGTTGAGATCCAGACCGAAACTTAAAACTAAAACTTTTTTTTTTTTT",
   "strand_male": "AATTTAGGGCGTAAGCGATCGCGTACGCGACGGCGGTTGCGTTGAGATCCAGACCGAAACTTAAAACTTTTTTT",
   "with_iron": "FeFeFeFeFe-AATTTAGGGCGTAAGCGATCGCGTACGCGACGGCGGTTGCGTTGAGATCCAGACCGAAACTTAAAACTAAAACTTTTTTTTTTTTT-FeFeFeFeFe",
   "biofield_channels_hz": [
    64,
    11
   ],
   "biofield_amplitude": 20,
   "biofield_radius_cells": [
    6.4,
    12
   ],
   "energy": {
    "size": "Large",
    "store": 200,
    "rest_per_second": 0.1682,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [],
    "eats_creatures": [
     "Octopus",
     "Axolotl",
     "Mudskipper",
     "Siphonophore",
     "Moray eel",
     "Barracuda",
     "Green sea turtle",
     "Manatee",
     "Sea urchin",
     "Parrotfish",
     "Anglerfish",
     "Marine iguana"
    ],
    "bite_energy_if_eaten": 32.0,
    "dormant_when_empty": false
   },
   "role": "alpha",
   "realm": "sea",
   "commands": [
    "Search",
    "Stalk",
    "Attack",
    "Charge"
   ],
   "commands_why": "Finds it by scent, comes from below, and rushes."
  },
  {
   "name": "Moray eel",
   "invented": false,
   "zone": "Sea",
   "zone_code": "AA",
   "crossing": null,
   "species_code": "AAACTT",
   "klass": "Seer",
   "skill": "Wait in the wall: strike from a hole nobody noticed",
   "blind_letter": "G",
   "blind_spot": "poor eyes",
   "verbs": [
    "Stalk",
    "Shelter",
    "Swim",
    "Seek",
    "Attack"
   ],
   "senses": [
    {
     "sense": "Scent",
     "focus": "close",
     "hz": 16
    },
    {
     "sense": "Touch",
     "focus": "close",
     "hz": 8
    }
   ],
   "reproduction": "sexual",
   "offspring": 1000,
   "iron_per_end": 4,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Edge",
    "pair": "CA",
    "acts_on": "Shelter",
    "kind": "verb",
    "methylated_block": "GCG(CA)G",
    "seconds_between_writes": 4.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Edge",
    "Rest",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "AA",
    "AAACTT",
    "GCGACG",
    "GCGCAG",
    "GCGTAA",
    "GCGATC",
    "GCGGTT",
    "AGACCC",
    "AGAGGC",
    "AAAATT",
    "AAAACT",
    "ATTGCT",
    "TTTTTTTTTTTT"
   ],
   "strand": "AAAAACTTGCGACGGCGCAGGCGTAAGCGATCGCGGTTAGACCCAGAGGCAAAATTAAAACTATTGCTTTTTTTTTTTTT",
   "strand_male": "AAAAACTTGCGACGGCGCAGGCGTAAGCGATCGCGGTTAGACCCAGAGGCAAAATTAAAACTTTTTTT",
   "with_iron": "FeFeFeFe-AAAAACTTGCGACGGCGCAGGCGTAAGCGATCGCGGTTAGACCCAGAGGCAAAATTAAAACTATTGCTTTTTTTTTTTTT-FeFeFeFe",
   "biofield_channels_hz": [
    1,
    32
   ],
   "biofield_amplitude": 16,
   "biofield_radius_cells": [
    12,
    8.3
   ],
   "energy": {
    "size": "Medium",
    "store": 100,
    "rest_per_second": 0.1,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Remains"
    ],
    "eats_creatures": [
     "Axolotl",
     "Mudskipper",
     "Siphonophore",
     "Green sea turtle",
     "Sea urchin",
     "Parrotfish",
     "Marine iguana"
    ],
    "bite_energy_if_eaten": 20.0,
    "dormant_when_empty": false
   },
   "role": "beta",
   "realm": "sea",
   "commands": [
    "Search",
    "Stalk",
    "Attack"
   ],
   "commands_why": "Waits in a hole and strikes."
  },
  {
   "name": "Barracuda",
   "invented": false,
   "zone": "Sea",
   "zone_code": "AA",
   "crossing": null,
   "species_code": "TTTACC",
   "klass": "Wanderer",
   "skill": "Burst: cross open water before anyone turns round",
   "blind_letter": "G",
   "blind_spot": "tires quickly",
   "verbs": [
    "Swim",
    "Aim",
    "School",
    "Stalk",
    "Attack",
    "Charge"
   ],
   "senses": [
    {
     "sense": "Color",
     "focus": "far",
     "hz": 48
    },
    {
     "sense": "Flow",
     "focus": "change",
     "hz": 16
    }
   ],
   "reproduction": "sexual",
   "offspring": 2000,
   "iron_per_end": 3,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Edge",
    "pair": "CA",
    "acts_on": "School",
    "kind": "verb",
    "methylated_block": "GCG(CA)C",
    "seconds_between_writes": 1.3333333333333333
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Edge",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "AA",
    "TTTACC",
    "GCGTAA",
    "GCGAGC",
    "GCGCAC",
    "GCGACG",
    "GCGGTT",
    "GCGTTG",
    "AGAAAG",
    "AGAGTT",
    "AAAGTT",
    "AAAATT",
    "CTTATT",
    "TTTTTTTTTTTT"
   ],
   "strand": "AATTTACCGCGTAAGCGAGCGCGCACGCGACGGCGGTTGCGTTGAGAAAGAGAGTTAAAGTTAAAATTCTTATTTTTTTTTTTTTT",
   "strand_male": "AATTTACCGCGTAAGCGAGCGCGCACGCGACGGCGGTTGCGTTGAGAAAGAGAGTTAAAGTTAAAATTTTTTTT",
   "with_iron": "FeFeFe-AATTTACCGCGTAAGCGAGCGCGCACGCGACGGCGGTTGCGTTGAGAAAGAGAGTTAAAGTTAAAATTCTTATTTTTTTTTTTTTT-FeFeFe",
   "biofield_channels_hz": [
    64,
    6
   ],
   "biofield_amplitude": 12,
   "biofield_radius_cells": [
    5.3,
    12
   ],
   "energy": {
    "size": "Medium",
    "store": 100,
    "rest_per_second": 0.1,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [],
    "eats_creatures": [
     "Axolotl",
     "Mudskipper",
     "Siphonophore",
     "Green sea turtle",
     "Sea urchin",
     "Parrotfish",
     "Marine iguana"
    ],
    "bite_energy_if_eaten": 26.7,
    "dormant_when_empty": false
   },
   "role": "beta",
   "realm": "sea",
   "commands": [
    "Stalk",
    "Attack",
    "Charge"
   ],
   "commands_why": "One burst."
  },
  {
   "name": "Hagfish",
   "invented": false,
   "zone": "Sea",
   "zone_code": "AA",
   "crossing": null,
   "species_code": "GGGATT",
   "klass": "Grower",
   "skill": "Slime: slip out of any grip",
   "blind_letter": "C",
   "blind_spot": "nearly blind",
   "verbs": [
    "Shed",
    "Probe",
    "Swim",
    "Seek",
    "Collect",
    "Take",
    "Put"
   ],
   "senses": [
    {
     "sense": "Scent",
     "focus": "far",
     "hz": 4
    },
    {
     "sense": "Touch",
     "focus": "close",
     "hz": 8
    }
   ],
   "reproduction": "sexual",
   "offspring": 25,
   "iron_per_end": 3,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Rhythm",
    "pair": "AA",
    "acts_on": "Probe",
    "kind": "verb",
    "methylated_block": "GCG(AA)G",
    "seconds_between_writes": 16.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Edge",
    "Spiral",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "AA",
    "GGGATT",
    "GCGGCT",
    "GCGAAG",
    "GCGTAA",
    "GCGATC",
    "GCGCAT",
    "GCGCCT",
    "GCGTTT",
    "AGACCG",
    "AGAGGC",
    "AAAAAT",
    "AAAACT",
    "AAACGA",
    "TTTTTTTTTTTT"
   ],
   "strand": "AAGGGATTGCGGCTGCGAAGGCGTAAGCGATCGCGCATGCGCCTGCGTTTAGACCGAGAGGCAAAAATAAAACTAAACGATTTTTTTTTTTT",
   "strand_male": "AAGGGATTGCGGCTGCGAAGGCGTAAGCGATCGCGCATGCGCCTGCGTTTAGACCGAGAGGCAAAAATAAAACTTTTTTT",
   "with_iron": "FeFeFe-AAGGGATTGCGGCTGCGAAGGCGTAAGCGATCGCGCATGCGCCTGCGTTTAGACCGAGAGGCAAAAATAAAACTAAACGATTTTTTTTTTTT-FeFeFe",
   "biofield_channels_hz": [
    43,
    16
   ],
   "biofield_amplitude": 12,
   "biofield_radius_cells": [
    6.4,
    10.5
   ],
   "energy": {
    "size": "Small",
    "store": 50,
    "rest_per_second": 0.0595,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Remains",
     "Litter"
    ],
    "eats_creatures": [],
    "bite_energy_if_eaten": 13.3,
    "dormant_when_empty": false
   },
   "role": "scavenger",
   "realm": "sea",
   "commands": [
    "Search",
    "Collect",
    "Take",
    "Put"
   ],
   "commands_why": "Finds the dead by smell."
  },
  {
   "name": "Spider crab",
   "invented": false,
   "zone": "Sea",
   "zone_code": "AA",
   "crossing": null,
   "species_code": "GGGACC",
   "klass": "Grower",
   "skill": "Borrowed coat: wear the seabed on its back",
   "blind_letter": "T",
   "blind_spot": "slow, and stays on the bottom",
   "verbs": [
    "Shed",
    "Blend",
    "Wade",
    "Seek",
    "Collect",
    "Take",
    "Put"
   ],
   "senses": [
    {
     "sense": "Taste",
     "focus": "close",
     "hz": 4
    },
    {
     "sense": "Vibration",
     "focus": "wide",
     "hz": 4
    }
   ],
   "reproduction": "sexual",
   "offspring": 2000,
   "iron_per_end": 4,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Rest",
    "pair": "GT",
    "acts_on": "Blend",
    "kind": "verb",
    "methylated_block": "GCGA(GT)",
    "seconds_between_writes": 16.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Edge",
    "Spiral",
    "Rest",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "AA",
    "GGGACC",
    "GCGGCT",
    "GCGAGT",
    "GCGTAT",
    "GCGATC",
    "GCGCAT",
    "GCGCCT",
    "GCGTTT",
    "AGACAC",
    "AGAGCA",
    "AAAAAT",
    "AAAAAT",
    "CTTATT",
    "TTTTTTTTTTTT"
   ],
   "strand": "AAGGGACCGCGGCTGCGAGTGCGTATGCGATCGCGCATGCGCCTGCGTTTAGACACAGAGCAAAAAATAAAAATCTTATTTTTTTTTTTTTT",
   "strand_male": "AAGGGACCGCGGCTGCGAGTGCGTATGCGATCGCGCATGCGCCTGCGTTTAGACACAGAGCAAAAAATAAAAATTTTTTT",
   "with_iron": "FeFeFeFe-AAGGGACCGCGGCTGCGAGTGCGTATGCGATCGCGCATGCGCCTGCGTTTAGACACAGAGCAAAAAATAAAAATCTTATTTTTTTTTTTTTT-FeFeFeFe",
   "biofield_channels_hz": [
    43,
    6
   ],
   "biofield_amplitude": 16,
   "biofield_radius_cells": [
    7.2,
    12
   ],
   "energy": {
    "size": "Medium",
    "store": 100,
    "rest_per_second": 0.1,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Remains",
     "Plankton"
    ],
    "eats_creatures": [],
    "bite_energy_if_eaten": 20.0,
    "dormant_when_empty": false
   },
   "role": "scavenger",
   "realm": "sea",
   "commands": [
    "Search",
    "Collect",
    "Take",
    "Put"
   ],
   "commands_why": "Collects what it wears on its back."
  },
  {
   "name": "Green sea turtle",
   "invented": false,
   "zone": "Sea",
   "zone_code": "AA",
   "crossing": null,
   "species_code": "TTTGAA",
   "klass": "Wanderer",
   "skill": "Home beach: find the sand it was born on",
   "blind_letter": "C",
   "blind_spot": "leaves its young to luck",
   "verbs": [
    "Swim",
    "Nest",
    "Align",
    "Collect",
    "Take",
    "Put"
   ],
   "senses": [
    {
     "sense": "Magnetic",
     "focus": "far",
     "hz": 2
    },
    {
     "sense": "Color",
     "focus": "wide",
     "hz": 16
    }
   ],
   "reproduction": "sexual",
   "offspring": 100,
   "iron_per_end": 5,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Drift",
    "pair": "TG",
    "acts_on": "Magnetic",
    "kind": "sense",
    "methylated_block": "AGA(TG)G",
    "seconds_between_writes": 32.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Edge",
    "Spiral",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "AA",
    "TTTGAA",
    "GCGTAA",
    "GCGGGA",
    "GCGATA",
    "GCGCAT",
    "GCGCCT",
    "GCGTTT",
    "AGATGG",
    "AGAAAA",
    "AAAAAC",
    "AAAATT",
    "AACGAT",
    "TTTTTTTTTTTT"
   ],
   "strand": "AATTTGAAGCGTAAGCGGGAGCGATAGCGCATGCGCCTGCGTTTAGATGGAGAAAAAAAAACAAAATTAACGATTTTTTTTTTTTT",
   "strand_male": "AATTTGAAGCGTAAGCGGGAGCGATAGCGCATGCGCCTGCGTTTAGATGGAGAAAAAAAAACAAAATTTTTTTT",
   "with_iron": "FeFeFeFeFe-AATTTGAAGCGTAAGCGGGAGCGATAGCGCATGCGCCTGCGTTTAGATGGAGAAAAAAAAACAAAATTAACGATTTTTTTTTTTTT-FeFeFeFeFe",
   "biofield_channels_hz": [
    64,
    33
   ],
   "biofield_amplitude": 20,
   "biofield_radius_cells": [
    6.4,
    8.8
   ],
   "energy": {
    "size": "Medium",
    "store": 100,
    "rest_per_second": 0.1,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Plankton"
    ],
    "eats_creatures": [],
    "bite_energy_if_eaten": 16.0,
    "dormant_when_empty": false
   },
   "role": "herbivore",
   "realm": "sea",
   "commands": [
    "Collect",
    "Take",
    "Put"
   ],
   "commands_why": "Bites off seagrass and carries shells and weed along."
  },
  {
   "name": "Manatee",
   "invented": false,
   "zone": "Sea",
   "zone_code": "AA",
   "crossing": null,
   "species_code": "GGGCTT",
   "klass": "Grower",
   "skill": "Gentle bulk: nothing hurries it, and little troubles it",
   "blind_letter": "A",
   "blind_spot": "does not see trouble coming",
   "verbs": [
    "Endure",
    "Drift",
    "Call",
    "Track",
    "Collect",
    "Take",
    "Put"
   ],
   "senses": [
    {
     "sense": "Touch",
     "focus": "close",
     "hz": 8
    },
    {
     "sense": "Sound",
     "focus": "wide",
     "hz": 8
    }
   ],
   "reproduction": "sexual",
   "offspring": 1,
   "iron_per_end": 5,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Rest",
    "pair": "GT",
    "acts_on": "Endure",
    "kind": "verb",
    "methylated_block": "GCG(GT)A",
    "seconds_between_writes": 8.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Edge",
    "Spiral",
    "Rest",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "AA",
    "GGGCTT",
    "GCGGTA",
    "GCGTAG",
    "GCGCCA",
    "GCGACA",
    "GCGCAT",
    "GCGCCT",
    "GCGTTT",
    "AGAGGC",
    "AGAGAA",
    "AAAACT",
    "AAAACT",
    "AAAAAA",
    "TTTTTTTTTTTT"
   ],
   "strand": "AAGGGCTTGCGGTAGCGTAGGCGCCAGCGACAGCGCATGCGCCTGCGTTTAGAGGCAGAGAAAAAACTAAAACTAAAAAATTTTTTTTTTTT",
   "strand_male": "AAGGGCTTGCGGTAGCGTAGGCGCCAGCGACAGCGCATGCGCCTGCGTTTAGAGGCAGAGAAAAAACTAAAACTTTTTTT",
   "with_iron": "FeFeFeFeFe-AAGGGCTTGCGGTAGCGTAGGCGCCAGCGACAGCGCATGCGCCTGCGTTTAGAGGCAGAGAAAAAACTAAAACTAAAAAATTTTTTTTTTTT-FeFeFeFeFe",
   "biofield_channels_hz": [
    43,
    32
   ],
   "biofield_amplitude": 20,
   "biofield_radius_cells": [
    7.8,
    9.0
   ],
   "energy": {
    "size": "Large",
    "store": 200,
    "rest_per_second": 0.1682,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Plankton"
    ],
    "eats_creatures": [
     "Giant kelp"
    ],
    "bite_energy_if_eaten": 32.0,
    "dormant_when_empty": false
   },
   "role": "herbivore",
   "realm": "sea",
   "commands": [
    "Follow",
    "Collect",
    "Take",
    "Put"
   ],
   "commands_why": "Goes where the others go and carries weed. It harms no one."
  },
  {
   "name": "Sea urchin",
   "invented": false,
   "zone": "Sea",
   "zone_code": "AA",
   "crossing": null,
   "species_code": "GGGCAA",
   "klass": "Grower",
   "skill": "Spines: too much trouble to eat twice",
   "blind_letter": "T",
   "blind_spot": "very slow",
   "verbs": [
    "Cling",
    "Probe",
    "Wade",
    "Collect",
    "Take",
    "Put"
   ],
   "senses": [
    {
     "sense": "Dim light",
     "focus": "wide",
     "hz": 2
    },
    {
     "sense": "Touch",
     "focus": "close",
     "hz": 4
    }
   ],
   "reproduction": "sexual",
   "offspring": 4096,
   "iron_per_end": 2,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Rhythm",
    "pair": "AA",
    "acts_on": "Probe",
    "kind": "verb",
    "methylated_block": "GCG(AA)G",
    "seconds_between_writes": 32.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Edge",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "AA",
    "GGGCAA",
    "GCGCTA",
    "GCGAAG",
    "GCGTAT",
    "GCGCAT",
    "GCGCCT",
    "GCGTTT",
    "AGAATA",
    "AGAGGC",
    "AAAAAC",
    "AAAAAT",
    "TTTTTT",
    "TTTTTTTTTTTT"
   ],
   "strand": "AAGGGCAAGCGCTAGCGAAGGCGTATGCGCATGCGCCTGCGTTTAGAATAAGAGGCAAAAACAAAAATTTTTTTTTTTTTTTTTTT",
   "strand_male": "AAGGGCAAGCGCTAGCGAAGGCGTATGCGCATGCGCCTGCGTTTAGAATAAGAGGCAAAAACAAAAATTTTTTT",
   "with_iron": "FeFe-AAGGGCAAGCGCTAGCGAAGGCGTATGCGCATGCGCCTGCGTTTAGAATAAGAGGCAAAAACAAAAATTTTTTTTTTTTTTTTTTT-FeFe",
   "biofield_channels_hz": [
    43,
    17
   ],
   "biofield_amplitude": 8,
   "biofield_radius_cells": [
    5.4,
    8.6
   ],
   "energy": {
    "size": "Tiny",
    "store": 25,
    "rest_per_second": 0.0354,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Plankton"
    ],
    "eats_creatures": [
     "Giant kelp"
    ],
    "bite_energy_if_eaten": 10.0,
    "dormant_when_empty": false
   },
   "role": "herbivore",
   "realm": "sea",
   "commands": [
    "Collect",
    "Take",
    "Put"
   ],
   "commands_why": "Covers itself with shells and stones."
  },
  {
   "name": "Parrotfish",
   "invented": false,
   "zone": "Sea",
   "zone_code": "AA",
   "crossing": null,
   "species_code": "CCCGTT",
   "klass": "Weaver",
   "skill": "Night bag: sleep in a bubble nobody can smell through",
   "blind_letter": "A",
   "blind_spot": "sleeps very deeply",
   "verbs": [
    "School",
    "Cocoon",
    "Swim",
    "Collect",
    "Take",
    "Put"
   ],
   "senses": [
    {
     "sense": "Color",
     "focus": "close",
     "hz": 32
    },
    {
     "sense": "Taste",
     "focus": "close",
     "hz": 8
    }
   ],
   "reproduction": "sexual",
   "offspring": 2000,
   "iron_per_end": 2,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Rest",
    "pair": "GT",
    "acts_on": "Cocoon",
    "kind": "verb",
    "methylated_block": "GCGG(GT)",
    "seconds_between_writes": 2.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Edge",
    "Rest",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "AA",
    "CCCGTT",
    "GCGCAC",
    "GCGGGT",
    "GCGTAA",
    "GCGCAT",
    "GCGCCT",
    "GCGTTT",
    "AGAAAC",
    "AGACAC",
    "AAACTT",
    "AAAACT",
    "CTTATT",
    "TTTTTTTTTTTT"
   ],
   "strand": "AACCCGTTGCGCACGCGGGTGCGTAAGCGCATGCGCCTGCGTTTAGAAACAGACACAAACTTAAAACTCTTATTTTTTTTTTTTTT",
   "strand_male": "AACCCGTTGCGCACGCGGGTGCGTAAGCGCATGCGCCTGCGTTTAGAAACAGACACAAACTTAAAACTTTTTTT",
   "with_iron": "FeFe-AACCCGTTGCGCACGCGGGTGCGTAAGCGCATGCGCCTGCGTTTAGAAACAGACACAAACTTAAAACTCTTATTTTTTTTTTTTTT-FeFe",
   "biofield_channels_hz": [
    22,
    48
   ],
   "biofield_amplitude": 8,
   "biofield_radius_cells": [
    7.5,
    5.1
   ],
   "energy": {
    "size": "Small",
    "store": 50,
    "rest_per_second": 0.0595,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Plankton"
    ],
    "eats_creatures": [
     "Coral"
    ],
    "bite_energy_if_eaten": 20.0,
    "dormant_when_empty": false
   },
   "role": "herbivore",
   "realm": "sea",
   "commands": [
    "Collect",
    "Take",
    "Put"
   ],
   "commands_why": "Bites off coral and leaves sand."
  },
  {
   "name": "Tiger",
   "invented": false,
   "zone": "Land",
   "zone_code": "CC",
   "crossing": null,
   "species_code": "AAAGTT",
   "klass": "Seer",
   "skill": "Stripes: be tall grass until the last step",
   "blind_letter": "C",
   "blind_spot": "hunts alone",
   "verbs": [
    "Stalk",
    "Leap",
    "Swim",
    "Seek",
    "Track",
    "Take",
    "Attack",
    "Charge"
   ],
   "senses": [
    {
     "sense": "Dim light",
     "focus": "far",
     "hz": 32
    },
    {
     "sense": "Sound",
     "focus": "far",
     "hz": 16
    }
   ],
   "reproduction": "sexual",
   "offspring": 3,
   "iron_per_end": 5,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Ring",
    "pair": "AC",
    "acts_on": "Stalk",
    "kind": "verb",
    "methylated_block": "GCG(AC)G",
    "seconds_between_writes": 2.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Edge",
    "Spiral",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "CC",
    "AAAGTT",
    "GCGACG",
    "GCGTCT",
    "GCGTAA",
    "GCGATC",
    "GCGACA",
    "GCGCCT",
    "GCGGTT",
    "GCGTTG",
    "AGAATG",
    "AGAGAG",
    "AAACTT",
    "AAAATT",
    "AAAAAG",
    "TTTTTTTTTTTT"
   ],
   "strand": "CCAAAGTTGCGACGGCGTCTGCGTAAGCGATCGCGACAGCGCCTGCGGTTGCGTTGAGAATGAGAGAGAAACTTAAAATTAAAAAGTTTTTTTTTTTT",
   "strand_male": "CCAAAGTTGCGACGGCGTCTGCGTAAGCGATCGCGACAGCGCCTGCGGTTGCGTTGAGAATGAGAGAGAAACTTAAAATTTTTTTT",
   "with_iron": "FeFeFeFeFe-CCAAAGTTGCGACGGCGTCTGCGTAAGCGATCGCGACAGCGCCTGCGGTTGCGTTGAGAATGAGAGAGAAACTTAAAATTAAAAAGTTTTTTTTTTTT-FeFeFeFeFe",
   "biofield_channels_hz": [
    1,
    48
   ],
   "biofield_amplitude": 20,
   "biofield_radius_cells": [
    12,
    2.4
   ],
   "energy": {
    "size": "Large",
    "store": 200,
    "rest_per_second": 0.1682,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [],
    "eats_creatures": [
     "Caribou",
     "Red fox",
     "Stoat",
     "Hare",
     "Giant tortoise",
     "Bison",
     "Kangaroo",
     "Clouded leopard",
     "Sloth",
     "Flying squirrel"
    ],
    "bite_energy_if_eaten": 32.0,
    "dormant_when_empty": false
   },
   "role": "alpha",
   "realm": "land",
   "commands": [
    "Search",
    "Stalk",
    "Follow",
    "Take",
    "Attack",
    "Charge"
   ],
   "commands_why": "Stalks, rushes, and drags its kill away."
  },
  {
   "name": "Brown bear",
   "invented": false,
   "zone": "Land",
   "zone_code": "CC",
   "crossing": null,
   "species_code": "GGGTAA",
   "klass": "Grower",
   "skill": "Long sleep: wait out a hungry season",
   "blind_letter": "C",
   "blind_spot": "will not share",
   "verbs": [
    "Sleep",
    "Dig",
    "Climb",
    "Seek",
    "Track",
    "Collect",
    "Take",
    "Attack",
    "Charge",
    "Put"
   ],
   "senses": [
    {
     "sense": "Scent",
     "focus": "far",
     "hz": 16
    },
    {
     "sense": "Touch",
     "focus": "close",
     "hz": 8
    }
   ],
   "reproduction": "sexual",
   "offspring": 2,
   "iron_per_end": 5,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Rest",
    "pair": "GT",
    "acts_on": "Sleep",
    "kind": "verb",
    "methylated_block": "GCG(GT)C",
    "seconds_between_writes": 4.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Edge",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "CC",
    "GGGTAA",
    "GCGGTC",
    "GCGGCG",
    "GCGTCC",
    "GCGATC",
    "GCGACA",
    "GCGCAT",
    "GCGCCT",
    "GCGGTT",
    "GCGTTG",
    "GCGTTT",
    "AGACCG",
    "AGAGGC",
    "AAAATT",
    "AAAACT",
    "AAAAAC",
    "TTTTTTTTTTTT"
   ],
   "strand": "CCGGGTAAGCGGTCGCGGCGGCGTCCGCGATCGCGACAGCGCATGCGCCTGCGGTTGCGTTGGCGTTTAGACCGAGAGGCAAAATTAAAACTAAAAACTTTTTTTTTTTT",
   "strand_male": "CCGGGTAAGCGGTCGCGGCGGCGTCCGCGATCGCGACAGCGCATGCGCCTGCGGTTGCGTTGGCGTTTAGACCGAGAGGCAAAATTAAAACTTTTTTT",
   "with_iron": "FeFeFeFeFe-CCGGGTAAGCGGTCGCGGCGGCGTCCGCGATCGCGACAGCGCATGCGCCTGCGGTTGCGTTGGCGTTTAGACCGAGAGGCAAAATTAAAACTAAAAACTTTTTTTTTTTT-FeFeFeFeFe",
   "biofield_channels_hz": [
    43,
    49
   ],
   "biofield_amplitude": 20,
   "biofield_radius_cells": [
    2.6,
    2.4
   ],
   "energy": {
    "size": "Large",
    "store": 200,
    "rest_per_second": 0.1682,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Grass and leaves"
    ],
    "eats_creatures": [
     "Caribou",
     "Red fox",
     "Stoat",
     "Hare",
     "Giant tortoise",
     "Bison",
     "Kangaroo",
     "Clouded leopard",
     "Sloth",
     "Flying squirrel"
    ],
    "bite_energy_if_eaten": 32.0,
    "dormant_when_empty": false
   },
   "role": "alpha",
   "realm": "land",
   "commands": [
    "Search",
    "Follow",
    "Collect",
    "Take",
    "Attack",
    "Charge",
    "Put"
   ],
   "commands_why": "Smells food from miles away, gathers berries, buries what is left, and charges."
  },
  {
   "name": "Red fox",
   "invented": false,
   "zone": "Land",
   "zone_code": "CC",
   "crossing": null,
   "species_code": "AAATGG",
   "klass": "Seer",
   "skill": "Snow pounce: hear a small thing under deep snow",
   "blind_letter": "C",
   "blind_spot": "trusts nobody",
   "verbs": [
    "Trace",
    "Store",
    "Run",
    "Seek",
    "Stalk",
    "Track",
    "Collect",
    "Take",
    "Attack",
    "Put"
   ],
   "senses": [
    {
     "sense": "Sound",
     "focus": "close",
     "hz": 32
    },
    {
     "sense": "Magnetic",
     "focus": "far",
     "hz": 4
    }
   ],
   "reproduction": "sexual",
   "offspring": 5,
   "iron_per_end": 3,
   "accepts_companion": true,
   "companion_permissions": "GCT",
   "time_crystal": {
    "status": "proposal",
    "pattern": "Ring",
    "pair": "AC",
    "acts_on": "Trace",
    "kind": "verb",
    "methylated_block": "GCG(AC)T",
    "seconds_between_writes": 2.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Edge",
    "Spiral",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "CC",
    "AAATGG",
    "GCGACT",
    "GCGGCC",
    "GCGTCA",
    "GCGATC",
    "GCGACG",
    "GCGACA",
    "GCGCAT",
    "GCGCCT",
    "GCGGTT",
    "GCGTTT",
    "AGAGAC",
    "AGATGG",
    "AAACTT",
    "AAAAAT",
    "TGTGCT",
    "AAAACA",
    "TTTTTTTTTTTT"
   ],
   "strand": "CCAAATGGGCGACTGCGGCCGCGTCAGCGATCGCGACGGCGACAGCGCATGCGCCTGCGGTTGCGTTTAGAGACAGATGGAAACTTAAAAATTGTGCTAAAACATTTTTTTTTTTT",
   "strand_male": "CCAAATGGGCGACTGCGGCCGCGTCAGCGATCGCGACGGCGACAGCGCATGCGCCTGCGGTTGCGTTTAGAGACAGATGGAAACTTAAAAATTGTGCTTTTTTT",
   "with_iron": "FeFeFe-CCAAATGGGCGACTGCGGCCGCGTCAGCGATCGCGACGGCGACAGCGCATGCGCCTGCGGTTGCGTTTAGAGACAGATGGAAACTTAAAAATTGTGCTAAAACATTTTTTTTTTTT-FeFeFe",
   "biofield_channels_hz": [
    1,
    59
   ],
   "biofield_amplitude": 12,
   "biofield_radius_cells": [
    12,
    1.8
   ],
   "energy": {
    "size": "Small",
    "store": 50,
    "rest_per_second": 0.0595,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Remains"
    ],
    "eats_creatures": [
     "Hare",
     "Flying squirrel"
    ],
    "bite_energy_if_eaten": 13.3,
    "dormant_when_empty": false
   },
   "role": "beta",
   "realm": "land",
   "commands": [
    "Search",
    "Stalk",
    "Follow",
    "Collect",
    "Take",
    "Attack",
    "Put"
   ],
   "commands_why": "Stalks mice under snow and buries what it does not eat."
  },
  {
   "name": "Stoat",
   "invented": false,
   "zone": "Land",
   "zone_code": "CC",
   "crossing": null,
   "species_code": "TTTCAA",
   "klass": "Wanderer",
   "skill": "Strange dance: hold a creature still by puzzling it",
   "blind_letter": "G",
   "blind_spot": "always hungry",
   "verbs": [
    "Run",
    "Dodge",
    "Dance",
    "Seek",
    "Stalk",
    "Track",
    "Take",
    "Attack",
    "Put"
   ],
   "senses": [
    {
     "sense": "Scent",
     "focus": "close",
     "hz": 32
    },
    {
     "sense": "Sound",
     "focus": "close",
     "hz": 32
    }
   ],
   "reproduction": "sexual",
   "offspring": 8,
   "iron_per_end": 3,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Flock",
    "pair": "CG",
    "acts_on": "Dance",
    "kind": "verb",
    "methylated_block": "GCG(CG)A",
    "seconds_between_writes": 2.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Edge",
    "Spiral",
    "Rest",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "CC",
    "TTTCAA",
    "GCGTCA",
    "GCGAGG",
    "GCGCGA",
    "GCGATC",
    "GCGACG",
    "GCGACA",
    "GCGCCT",
    "GCGGTT",
    "GCGTTT",
    "AGACCC",
    "AGAGAC",
    "AAACTT",
    "AAACTT",
    "AAAACT",
    "TTTTTTTTTTTT"
   ],
   "strand": "CCTTTCAAGCGTCAGCGAGGGCGCGAGCGATCGCGACGGCGACAGCGCCTGCGGTTGCGTTTAGACCCAGAGACAAACTTAAACTTAAAACTTTTTTTTTTTTT",
   "strand_male": "CCTTTCAAGCGTCAGCGAGGGCGCGAGCGATCGCGACGGCGACAGCGCCTGCGGTTGCGTTTAGACCCAGAGACAAACTTAAACTTTTTTTT",
   "with_iron": "FeFeFe-CCTTTCAAGCGTCAGCGAGGGCGCGAGCGATCGCGACGGCGACAGCGCCTGCGGTTGCGTTTAGACCCAGAGACAAACTTAAACTTAAAACTTTTTTTTTTTTT-FeFeFe",
   "biofield_channels_hz": [
    64,
    17
   ],
   "biofield_amplitude": 12,
   "biofield_radius_cells": [
    1.8,
    3.4
   ],
   "energy": {
    "size": "Small",
    "store": 50,
    "rest_per_second": 0.0595,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [],
    "eats_creatures": [
     "Hare",
     "Flying squirrel"
    ],
    "bite_energy_if_eaten": 13.3,
    "dormant_when_empty": false
   },
   "role": "beta",
   "realm": "land",
   "commands": [
    "Search",
    "Stalk",
    "Follow",
    "Take",
    "Attack",
    "Put"
   ],
   "commands_why": "Follows prey into its hole and stores it."
  },
  {
   "name": "Spotted hyena",
   "invented": false,
   "zone": "Land",
   "zone_code": "CC",
   "crossing": null,
   "species_code": "CCCATA",
   "klass": "Weaver",
   "skill": "Laugh: tell the whole clan who it is and what it found",
   "blind_letter": "G",
   "blind_spot": "nobody believes it is kind",
   "verbs": [
    "Call",
    "Track",
    "Run",
    "Seek",
    "Collect",
    "Take",
    "Attack",
    "Charge",
    "Put"
   ],
   "senses": [
    {
     "sense": "Scent",
     "focus": "far",
     "hz": 8
    },
    {
     "sense": "Sound",
     "focus": "far",
     "hz": 16
    }
   ],
   "reproduction": "sexual",
   "offspring": 2,
   "iron_per_end": 4,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Branch",
    "pair": "CC",
    "acts_on": "Call",
    "kind": "verb",
    "methylated_block": "GCG(CC)A",
    "seconds_between_writes": 8.0
   },
   "can_host": [
    "Ring",
    "Branch",
    "Flock",
    "Edge",
    "Spiral",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "CC",
    "CCCATA",
    "GCGCCA",
    "GCGACA",
    "GCGTCA",
    "GCGATC",
    "GCGCAT",
    "GCGCCT",
    "GCGGTT",
    "GCGTTG",
    "GCGTTT",
    "AGACCG",
    "AGAGAG",
    "AAAACT",
    "AAAATT",
    "AAAAAC",
    "TTTTTTTTTTTT"
   ],
   "strand": "CCCCCATAGCGCCAGCGACAGCGTCAGCGATCGCGCATGCGCCTGCGGTTGCGTTGGCGTTTAGACCGAGAGAGAAAACTAAAATTAAAAACTTTTTTTTTTTT",
   "strand_male": "CCCCCATAGCGCCAGCGACAGCGTCAGCGATCGCGCATGCGCCTGCGGTTGCGTTGGCGTTTAGACCGAGAGAGAAAACTAAAATTTTTTTT",
   "with_iron": "FeFeFeFe-CCCCCATAGCGCCAGCGACAGCGTCAGCGATCGCGCATGCGCCTGCGGTTGCGTTGGCGTTTAGACCGAGAGAGAAAACTAAAATTAAAAACTTTTTTTTTTTT-FeFeFeFe",
   "biofield_channels_hz": [
    22,
    13
   ],
   "biofield_amplitude": 16,
   "biofield_radius_cells": [
    3.3,
    4.3
   ],
   "energy": {
    "size": "Medium",
    "store": 100,
    "rest_per_second": 0.1,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Remains",
     "Litter"
    ],
    "eats_creatures": [],
    "bite_energy_if_eaten": 20.0,
    "dormant_when_empty": false
   },
   "role": "scavenger",
   "realm": "land",
   "commands": [
    "Search",
    "Follow",
    "Collect",
    "Take",
    "Attack",
    "Charge",
    "Put"
   ],
   "commands_why": "Follows for miles, charges and carries bones to the den."
  },
  {
   "name": "Burying beetle",
   "invented": false,
   "zone": "Land",
   "zone_code": "CC",
   "crossing": null,
   "species_code": "GGGTCC",
   "klass": "Grower",
   "skill": "Undertaker: put the dead back into the ground",
   "blind_letter": "A",
   "blind_spot": "looks at nothing else",
   "verbs": [
    "Dig",
    "Share",
    "Fly",
    "Seek",
    "Collect",
    "Take",
    "Put"
   ],
   "senses": [
    {
     "sense": "Scent",
     "focus": "far",
     "hz": 32
    },
    {
     "sense": "Vibration",
     "focus": "close",
     "hz": 16
    }
   ],
   "reproduction": "sexual",
   "offspring": 30,
   "iron_per_end": 2,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Branch",
    "pair": "CC",
    "acts_on": "Share",
    "kind": "verb",
    "methylated_block": "GCG(CC)C",
    "seconds_between_writes": 2.0
   },
   "can_host": [
    "Branch",
    "Flock",
    "Edge",
    "Spiral",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "CC",
    "GGGTCC",
    "GCGGCG",
    "GCGCCC",
    "GCGTGA",
    "GCGATC",
    "GCGCAT",
    "GCGCCT",
    "GCGTTT",
    "AGACCG",
    "AGAGCC",
    "AAACTT",
    "AAAATT",
    "AAACTC",
    "TTTTTTTTTTTT"
   ],
   "strand": "CCGGGTCCGCGGCGGCGCCCGCGTGAGCGATCGCGCATGCGCCTGCGTTTAGACCGAGAGCCAAACTTAAAATTAAACTCTTTTTTTTTTTT",
   "strand_male": "CCGGGTCCGCGGCGGCGCCCGCGTGAGCGATCGCGCATGCGCCTGCGTTTAGACCGAGAGCCAAACTTAAAATTTTTTTT",
   "with_iron": "FeFe-CCGGGTCCGCGGCGGCGCCCGCGTGAGCGATCGCGCATGCGCCTGCGTTTAGACCGAGAGCCAAACTTAAAATTAAACTCTTTTTTTTTTTT-FeFe",
   "biofield_channels_hz": [
    43,
    54
   ],
   "biofield_amplitude": 8,
   "biofield_radius_cells": [
    1.8,
    1.6
   ],
   "energy": {
    "size": "Tiny",
    "store": 25,
    "rest_per_second": 0.0354,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Remains",
     "Litter"
    ],
    "eats_creatures": [],
    "bite_energy_if_eaten": 10.0,
    "dormant_when_empty": false
   },
   "role": "scavenger",
   "realm": "land",
   "commands": [
    "Search",
    "Collect",
    "Take",
    "Put"
   ],
   "commands_why": "Finds the dead by smell and buries them."
  },
  {
   "name": "Hare",
   "invented": false,
   "zone": "Land",
   "zone_code": "CC",
   "crossing": null,
   "species_code": "TTTAGA",
   "klass": "Wanderer",
   "skill": "Zigzag: be somewhere else already",
   "blind_letter": "C",
   "blind_spot": "startles easily",
   "verbs": [
    "Run",
    "Leap",
    "Dodge",
    "Collect",
    "Take",
    "Put"
   ],
   "senses": [
    {
     "sense": "Sound",
     "focus": "wide",
     "hz": 32
    },
    {
     "sense": "Vibration",
     "focus": "wide",
     "hz": 16
    }
   ],
   "reproduction": "sexual",
   "offspring": 4,
   "iron_per_end": 2,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Edge",
    "pair": "CA",
    "acts_on": "Run",
    "kind": "verb",
    "methylated_block": "GCGT(CA)",
    "seconds_between_writes": 2.0
   },
   "can_host": [
    "Rhythm",
    "Branch",
    "Edge",
    "Spiral",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "CC",
    "TTTAGA",
    "GCGTCA",
    "GCGTCT",
    "GCGAGG",
    "GCGCAT",
    "GCGCCT",
    "GCGTTT",
    "AGAGAA",
    "AGAGCA",
    "AAACTT",
    "AAAATT",
    "AAAAAT",
    "TTTTTTTTTTTT"
   ],
   "strand": "CCTTTAGAGCGTCAGCGTCTGCGAGGGCGCATGCGCCTGCGTTTAGAGAAAGAGCAAAACTTAAAATTAAAAATTTTTTTTTTTTT",
   "strand_male": "CCTTTAGAGCGTCAGCGTCTGCGAGGGCGCATGCGCCTGCGTTTAGAGAAAGAGCAAAACTTAAAATTTTTTTT",
   "with_iron": "FeFe-CCTTTAGAGCGTCAGCGTCTGCGAGGGCGCATGCGCCTGCGTTTAGAGAAAGAGCAAAACTTAAAATTAAAAATTTTTTTTTTTTT-FeFe",
   "biofield_channels_hz": [
    64,
    9
   ],
   "biofield_amplitude": 8,
   "biofield_radius_cells": [
    1.5,
    3.9
   ],
   "energy": {
    "size": "Small",
    "store": 50,
    "rest_per_second": 0.0595,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Grass and leaves"
    ],
    "eats_creatures": [],
    "bite_energy_if_eaten": 20.0,
    "dormant_when_empty": false
   },
   "role": "herbivore",
   "realm": "land",
   "commands": [
    "Collect",
    "Take",
    "Put"
   ],
   "commands_why": "Carries a little, as the pack animal of its planet."
  },
  {
   "name": "Giant tortoise",
   "invented": false,
   "zone": "Land",
   "zone_code": "CC",
   "crossing": null,
   "species_code": "GGGATA",
   "klass": "Grower",
   "skill": "Hundred years: outlast the problem",
   "blind_letter": "C",
   "blind_spot": "very slow",
   "verbs": [
    "Endure",
    "Store",
    "Climb",
    "Collect",
    "Take",
    "Put"
   ],
   "senses": [
    {
     "sense": "Color",
     "focus": "wide",
     "hz": 4
    },
    {
     "sense": "Warmth",
     "focus": "change",
     "hz": 1
    }
   ],
   "reproduction": "sexual",
   "offspring": 10,
   "iron_per_end": 5,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Rest",
    "pair": "GT",
    "acts_on": "Endure",
    "kind": "verb",
    "methylated_block": "GCG(GT)A",
    "seconds_between_writes": 16.0
   },
   "can_host": [
    "Rhythm",
    "Branch",
    "Edge",
    "Spiral",
    "Rest",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "CC",
    "GGGATA",
    "GCGGTA",
    "GCGGCC",
    "GCGTCC",
    "GCGCAT",
    "GCGCCT",
    "GCGTTT",
    "AGAAAA",
    "AGATAT",
    "AAAAAT",
    "AAAAAA",
    "AAAAGC",
    "TTTTTTTTTTTT"
   ],
   "strand": "CCGGGATAGCGGTAGCGGCCGCGTCCGCGCATGCGCCTGCGTTTAGAAAAAGATATAAAAATAAAAAAAAAAGCTTTTTTTTTTTT",
   "strand_male": "CCGGGATAGCGGTAGCGGCCGCGTCCGCGCATGCGCCTGCGTTTAGAAAAAGATATAAAAATAAAAAATTTTTT",
   "with_iron": "FeFeFeFeFe-CCGGGATAGCGGTAGCGGCCGCGTCCGCGCATGCGCCTGCGTTTAGAAAAAGATATAAAAATAAAAAAAAAAGCTTTTTTTTTTTT-FeFeFeFeFe",
   "biofield_channels_hz": [
    43,
    13
   ],
   "biofield_amplitude": 20,
   "biofield_radius_cells": [
    2.6,
    4.7
   ],
   "energy": {
    "size": "Medium",
    "store": 100,
    "rest_per_second": 0.1,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Grass and leaves"
    ],
    "eats_creatures": [
     "Oak"
    ],
    "bite_energy_if_eaten": 16.0,
    "dormant_when_empty": false
   },
   "role": "herbivore",
   "realm": "land",
   "commands": [
    "Collect",
    "Take",
    "Put"
   ],
   "commands_why": "Slow, but it carries much."
  },
  {
   "name": "Bison",
   "invented": false,
   "zone": "Land",
   "zone_code": "CC",
   "crossing": null,
   "species_code": "CCCTGG",
   "klass": "Weaver",
   "skill": "Ring of horns: stand round the young ones",
   "blind_letter": "A",
   "blind_spot": "poor eyes",
   "verbs": [
    "Guard",
    "Weather",
    "Run",
    "Track",
    "Collect",
    "Take",
    "Attack",
    "Charge",
    "Put"
   ],
   "senses": [
    {
     "sense": "Scent",
     "focus": "far",
     "hz": 8
    },
    {
     "sense": "Vibration",
     "focus": "far",
     "hz": 4
    }
   ],
   "reproduction": "sexual",
   "offspring": 1,
   "iron_per_end": 5,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Flock",
    "pair": "CG",
    "acts_on": "Guard",
    "kind": "verb",
    "methylated_block": "GCGC(CG)",
    "seconds_between_writes": 8.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Edge",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "CC",
    "CCCTGG",
    "GCGCCG",
    "GCGGTG",
    "GCGTCA",
    "GCGACA",
    "GCGCAT",
    "GCGCCT",
    "GCGGTT",
    "GCGTTG",
    "GCGTTT",
    "AGACCG",
    "AGAGCG",
    "AAAACT",
    "AAAAAT",
    "AAAAAA",
    "TTTTTTTTTTTT"
   ],
   "strand": "CCCCCTGGGCGCCGGCGGTGGCGTCAGCGACAGCGCATGCGCCTGCGGTTGCGTTGGCGTTTAGACCGAGAGCGAAAACTAAAAATAAAAAATTTTTTTTTTTT",
   "strand_male": "CCCCCTGGGCGCCGGCGGTGGCGTCAGCGACAGCGCATGCGCCTGCGGTTGCGTTGGCGTTTAGACCGAGAGCGAAAACTAAAAATTTTTTT",
   "with_iron": "FeFeFeFeFe-CCCCCTGGGCGCCGGCGGTGGCGTCAGCGACAGCGCATGCGCCTGCGGTTGCGTTGGCGTTTAGACCGAGAGCGAAAACTAAAAATAAAAAATTTTTTTTTTTT-FeFeFeFeFe",
   "biofield_channels_hz": [
    22,
    59
   ],
   "biofield_amplitude": 20,
   "biofield_radius_cells": [
    3.6,
    2.2
   ],
   "energy": {
    "size": "Large",
    "store": 200,
    "rest_per_second": 0.1682,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Grass and leaves"
    ],
    "eats_creatures": [],
    "bite_energy_if_eaten": 32.0,
    "dormant_when_empty": false
   },
   "role": "herbivore",
   "realm": "land",
   "commands": [
    "Follow",
    "Collect",
    "Take",
    "Attack",
    "Charge",
    "Put"
   ],
   "commands_why": "Moves with the herd, and charges."
  },
  {
   "name": "Kangaroo",
   "invented": false,
   "zone": "Land",
   "zone_code": "CC",
   "crossing": null,
   "species_code": "TTTCGG",
   "klass": "Wanderer",
   "skill": "Pocket: carry a small one anywhere",
   "blind_letter": "A",
   "blind_spot": "cannot go backwards",
   "verbs": [
    "Leap",
    "Carry",
    "Shelter",
    "Track",
    "Collect",
    "Take",
    "Attack",
    "Put"
   ],
   "senses": [
    {
     "sense": "Sound",
     "focus": "wide",
     "hz": 16
    },
    {
     "sense": "Color",
     "focus": "wide",
     "hz": 16
    }
   ],
   "reproduction": "sexual",
   "offspring": 1,
   "iron_per_end": 4,
   "accepts_companion": true,
   "companion_permissions": "GCT",
   "time_crystal": {
    "status": "proposal",
    "pattern": "Flock",
    "pair": "CG",
    "acts_on": "Carry",
    "kind": "verb",
    "methylated_block": "GCGT(CG)",
    "seconds_between_writes": 4.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Edge",
    "Spiral",
    "Rest",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "CC",
    "TTTCGG",
    "GCGTCT",
    "GCGTCG",
    "GCGCAG",
    "GCGACA",
    "GCGCAT",
    "GCGCCT",
    "GCGGTT",
    "GCGTTT",
    "AGAGAA",
    "AGAAAA",
    "AAAATT",
    "AAAATT",
    "TGTGCT",
    "AAAAAA",
    "TTTTTTTTTTTT"
   ],
   "strand": "CCTTTCGGGCGTCTGCGTCGGCGCAGGCGACAGCGCATGCGCCTGCGGTTGCGTTTAGAGAAAGAAAAAAAATTAAAATTTGTGCTAAAAAATTTTTTTTTTTT",
   "strand_male": "CCTTTCGGGCGTCTGCGTCGGCGCAGGCGACAGCGCATGCGCCTGCGGTTGCGTTTAGAGAAAGAAAAAAAATTAAAATTTGTGCTTTTTTT",
   "with_iron": "FeFeFeFe-CCTTTCGGGCGTCTGCGTCGGCGCAGGCGACAGCGCATGCGCCTGCGGTTGCGTTTAGAGAAAGAAAAAAAATTAAAATTTGTGCTAAAAAATTTTTTTTTTTT-FeFeFeFe",
   "biofield_channels_hz": [
    64,
    27
   ],
   "biofield_amplitude": 16,
   "biofield_radius_cells": [
    2.0,
    3.0
   ],
   "energy": {
    "size": "Medium",
    "store": 100,
    "rest_per_second": 0.1,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Grass and leaves"
    ],
    "eats_creatures": [],
    "bite_energy_if_eaten": 20.0,
    "dormant_when_empty": false
   },
   "role": "herbivore",
   "realm": "land",
   "commands": [
    "Follow",
    "Collect",
    "Take",
    "Attack",
    "Put"
   ],
   "commands_why": "Has a pocket, and kicks."
  },
  {
   "name": "Golden eagle",
   "invented": false,
   "zone": "Air",
   "zone_code": "GG",
   "crossing": null,
   "species_code": "AAAGTG",
   "klass": "Seer",
   "skill": "Far eye: pick out one hare from a mountain away",
   "blind_letter": "C",
   "blind_spot": "cannot see at night",
   "verbs": [
    "Scout",
    "Dive",
    "Nest",
    "Seek",
    "Stalk",
    "Collect",
    "Take",
    "Attack",
    "Charge",
    "Put"
   ],
   "senses": [
    {
     "sense": "Color",
     "focus": "far",
     "hz": 64
    },
    {
     "sense": "Ultraviolet",
     "focus": "far",
     "hz": 32
    }
   ],
   "reproduction": "sexual",
   "offspring": 2,
   "iron_per_end": 5,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Spiral",
    "pair": "GA",
    "acts_on": "Scout",
    "kind": "verb",
    "methylated_block": "GCGA(GA)",
    "seconds_between_writes": 1.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Edge",
    "Spiral",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "GG",
    "AAAGTG",
    "GCGAGA",
    "GCGTAC",
    "GCGGGA",
    "GCGATC",
    "GCGACG",
    "GCGCAT",
    "GCGCCT",
    "GCGGTT",
    "GCGTTG",
    "GCGTTT",
    "AGAAAG",
    "AGAACG",
    "AAATTT",
    "AAACTT",
    "AAAAAC",
    "TTTTTTTTTTTT"
   ],
   "strand": "GGAAAGTGGCGAGAGCGTACGCGGGAGCGATCGCGACGGCGCATGCGCCTGCGGTTGCGTTGGCGTTTAGAAAGAGAACGAAATTTAAACTTAAAAACTTTTTTTTTTTT",
   "strand_male": "GGAAAGTGGCGAGAGCGTACGCGGGAGCGATCGCGACGGCGCATGCGCCTGCGGTTGCGTTGGCGTTTAGAAAGAGAACGAAATTTAAACTTTTTTTT",
   "with_iron": "FeFeFeFeFe-GGAAAGTGGCGAGAGCGTACGCGGGAGCGATCGCGACGGCGCATGCGCCTGCGGTTGCGTTGGCGTTTAGAAAGAGAACGAAATTTAAACTTAAAAACTTTTTTTTTTTT-FeFeFeFeFe",
   "biofield_channels_hz": [
    1,
    47
   ],
   "biofield_amplitude": 20,
   "biofield_radius_cells": [
    12,
    4.9
   ],
   "energy": {
    "size": "Medium",
    "store": 100,
    "rest_per_second": 0.1,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [],
    "eats_creatures": [
     "Honeybee",
     "Arctic tern",
     "Moth",
     "Bat",
     "Bar-headed goose",
     "Red fox",
     "Stoat",
     "Hare",
     "Giant tortoise",
     "Kangaroo",
     "Peregrine falcon",
     "Dragonfly",
     "Hummingbird",
     "Monarch butterfly",
     "Flying fox",
     "Macaw",
     "Clouded leopard",
     "Sloth",
     "Flying squirrel",
     "Alpine bumblebee"
    ],
    "bite_energy_if_eaten": 16.0,
    "dormant_when_empty": false
   },
   "role": "alpha",
   "realm": "air",
   "commands": [
    "Search",
    "Stalk",
    "Collect",
    "Take",
    "Attack",
    "Charge",
    "Put"
   ],
   "commands_why": "Searches from high up, dives at prey, and brings sticks and food to its nest."
  },
  {
   "name": "Great horned owl",
   "invented": false,
   "zone": "Air",
   "zone_code": "GG",
   "crossing": null,
   "species_code": "AAATGT",
   "klass": "Seer",
   "skill": "Silent wing: arrive without a sound",
   "blind_letter": "C",
   "blind_spot": "keeps to itself",
   "verbs": [
    "Seek",
    "Blend",
    "Glide",
    "Stalk",
    "Take",
    "Attack",
    "Put"
   ],
   "senses": [
    {
     "sense": "Sound",
     "focus": "close",
     "hz": 64
    },
    {
     "sense": "Dim light",
     "focus": "far",
     "hz": 32
    }
   ],
   "reproduction": "sexual",
   "offspring": 3,
   "iron_per_end": 4,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Drift",
    "pair": "TG",
    "acts_on": "Glide",
    "kind": "verb",
    "methylated_block": "GCG(TG)C",
    "seconds_between_writes": 1.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Spiral",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "GG",
    "AAATGT",
    "GCGATC",
    "GCGAGT",
    "GCGTGC",
    "GCGACG",
    "GCGCCT",
    "GCGGTT",
    "GCGTTT",
    "AGAGAC",
    "AGAATG",
    "AAATTT",
    "AAACTT",
    "AAAAAG",
    "TTTTTTTTTTTT"
   ],
   "strand": "GGAAATGTGCGATCGCGAGTGCGTGCGCGACGGCGCCTGCGGTTGCGTTTAGAGACAGAATGAAATTTAAACTTAAAAAGTTTTTTTTTTTT",
   "strand_male": "GGAAATGTGCGATCGCGAGTGCGTGCGCGACGGCGCCTGCGGTTGCGTTTAGAGACAGAATGAAATTTAAACTTTTTTTT",
   "with_iron": "FeFeFeFe-GGAAATGTGCGATCGCGAGTGCGTGCGCGACGGCGCCTGCGGTTGCGTTTAGAGACAGAATGAAATTTAAACTTAAAAAGTTTTTTTTTTTT-FeFeFeFe",
   "biofield_channels_hz": [
    1,
    60
   ],
   "biofield_amplitude": 16,
   "biofield_radius_cells": [
    12,
    4.0
   ],
   "energy": {
    "size": "Medium",
    "store": 100,
    "rest_per_second": 0.1,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [],
    "eats_creatures": [
     "Honeybee",
     "Arctic tern",
     "Moth",
     "Bat",
     "Bar-headed goose",
     "Red fox",
     "Stoat",
     "Hare",
     "Giant tortoise",
     "Kangaroo",
     "Peregrine falcon",
     "Dragonfly",
     "Hummingbird",
     "Monarch butterfly",
     "Flying fox",
     "Macaw",
     "Clouded leopard",
     "Sloth",
     "Flying squirrel",
     "Alpine bumblebee"
    ],
    "bite_energy_if_eaten": 20.0,
    "dormant_when_empty": false
   },
   "role": "alpha",
   "realm": "air",
   "commands": [
    "Search",
    "Stalk",
    "Take",
    "Attack",
    "Put"
   ],
   "commands_why": "Comes without a sound."
  },
  {
   "name": "Peregrine falcon",
   "invented": false,
   "zone": "Air",
   "zone_code": "GG",
   "crossing": null,
   "species_code": "TTTGAG",
   "klass": "Wanderer",
   "skill": "Stoop: fold up and fall faster than anything alive",
   "blind_letter": "C",
   "blind_spot": "has one plan",
   "verbs": [
    "Dive",
    "Aim",
    "Fly",
    "Seek",
    "Track",
    "Take",
    "Attack",
    "Charge"
   ],
   "senses": [
    {
     "sense": "Color",
     "focus": "far",
     "hz": 64
    },
    {
     "sense": "Flow",
     "focus": "change",
     "hz": 32
    }
   ],
   "reproduction": "sexual",
   "offspring": 4,
   "iron_per_end": 4,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Ring",
    "pair": "AC",
    "acts_on": "Dive",
    "kind": "verb",
    "methylated_block": "GCGT(AC)",
    "seconds_between_writes": 1.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Edge",
    "Spiral",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "GG",
    "TTTGAG",
    "GCGTAC",
    "GCGAGC",
    "GCGTGA",
    "GCGATC",
    "GCGACA",
    "GCGCCT",
    "GCGGTT",
    "GCGTTG",
    "AGAAAG",
    "AGAGTT",
    "AAATTT",
    "AAACTT",
    "AAAAAT",
    "TTTTTTTTTTTT"
   ],
   "strand": "GGTTTGAGGCGTACGCGAGCGCGTGAGCGATCGCGACAGCGCCTGCGGTTGCGTTGAGAAAGAGAGTTAAATTTAAACTTAAAAATTTTTTTTTTTTT",
   "strand_male": "GGTTTGAGGCGTACGCGAGCGCGTGAGCGATCGCGACAGCGCCTGCGGTTGCGTTGAGAAAGAGAGTTAAATTTAAACTTTTTTTT",
   "with_iron": "FeFeFeFe-GGTTTGAGGCGTACGCGAGCGCGTGAGCGATCGCGACAGCGCCTGCGGTTGCGTTGAGAAAGAGAGTTAAATTTAAACTTAAAAATTTTTTTTTTTTT-FeFeFeFe",
   "biofield_channels_hz": [
    64,
    35
   ],
   "biofield_amplitude": 16,
   "biofield_radius_cells": [
    3.9,
    5.3
   ],
   "energy": {
    "size": "Small",
    "store": 50,
    "rest_per_second": 0.0595,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [],
    "eats_creatures": [
     "Honeybee",
     "Moth",
     "Bar-headed goose",
     "Hare",
     "Hummingbird",
     "Monarch butterfly",
     "Flying fox",
     "Macaw",
     "Flying squirrel",
     "Alpine bumblebee"
    ],
    "bite_energy_if_eaten": 10.0,
    "dormant_when_empty": false
   },
   "role": "beta",
   "realm": "air",
   "commands": [
    "Search",
    "Follow",
    "Take",
    "Attack",
    "Charge"
   ],
   "commands_why": "The fastest dive there is."
  },
  {
   "name": "Dragonfly",
   "invented": false,
   "zone": "Air",
   "zone_code": "GG",
   "crossing": null,
   "species_code": "AAATCC",
   "klass": "Seer",
   "skill": "Meeting point: fly to where the other will be",
   "blind_letter": "G",
   "blind_spot": "a short life in the air",
   "verbs": [
    "Aim",
    "Hover",
    "Fly",
    "Seek",
    "Track",
    "Trap",
    "Take",
    "Attack"
   ],
   "senses": [
    {
     "sense": "Color",
     "focus": "wide",
     "hz": 64
    },
    {
     "sense": "Polarized light",
     "focus": "wide",
     "hz": 32
    }
   ],
   "reproduction": "sexual",
   "offspring": 500,
   "iron_per_end": 2,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Drift",
    "pair": "TG",
    "acts_on": "Hover",
    "kind": "verb",
    "methylated_block": "GCG(TG)G",
    "seconds_between_writes": 1.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Edge",
    "Spiral",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "GG",
    "AAATCC",
    "GCGAGC",
    "GCGTGG",
    "GCGTGA",
    "GCGATC",
    "GCGACA",
    "GCGATT",
    "GCGCCT",
    "GCGGTT",
    "AGAAAA",
    "AGAAGA",
    "AAATTT",
    "AAACTT",
    "ACTTAT",
    "TTTTTTTTTTTT"
   ],
   "strand": "GGAAATCCGCGAGCGCGTGGGCGTGAGCGATCGCGACAGCGATTGCGCCTGCGGTTAGAAAAAGAAGAAAATTTAAACTTACTTATTTTTTTTTTTTT",
   "strand_male": "GGAAATCCGCGAGCGCGTGGGCGTGAGCGATCGCGACAGCGATTGCGCCTGCGGTTAGAAAAAGAAGAAAATTTAAACTTTTTTTT",
   "with_iron": "FeFe-GGAAATCCGCGAGCGCGTGGGCGTGAGCGATCGCGACAGCGATTGCGCCTGCGGTTAGAAAAAGAAGAAAATTTAAACTTACTTATTTTTTTTTTTTT-FeFe",
   "biofield_channels_hz": [
    1,
    54
   ],
   "biofield_amplitude": 8,
   "biofield_radius_cells": [
    12,
    3.2
   ],
   "energy": {
    "size": "Tiny",
    "store": 25,
    "rest_per_second": 0.0354,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [],
    "eats_creatures": [
     "Honeybee",
     "Moth",
     "Hummingbird",
     "Monarch butterfly",
     "Alpine bumblebee"
    ],
    "bite_energy_if_eaten": 10.0,
    "dormant_when_empty": false
   },
   "role": "beta",
   "realm": "air",
   "commands": [
    "Search",
    "Follow",
    "Trap",
    "Take",
    "Attack"
   ],
   "commands_why": "Follows a fly and catches it in a basket of its legs."
  },
  {
   "name": "Griffon vulture",
   "invented": false,
   "zone": "Air",
   "zone_code": "GG",
   "crossing": null,
   "species_code": "TTTACA",
   "klass": "Wanderer",
   "skill": "Patient circle: turn a whole day on warm air",
   "blind_letter": "G",
   "blind_spot": "cannot lift off without wind",
   "verbs": [
    "Glide",
    "Scout",
    "Share",
    "Seek",
    "Track",
    "Collect",
    "Take",
    "Put"
   ],
   "senses": [
    {
     "sense": "Color",
     "focus": "far",
     "hz": 32
    },
    {
     "sense": "Flow",
     "focus": "far",
     "hz": 8
    }
   ],
   "reproduction": "sexual",
   "offspring": 1,
   "iron_per_end": 4,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Drift",
    "pair": "TG",
    "acts_on": "Glide",
    "kind": "verb",
    "methylated_block": "GCG(TG)C",
    "seconds_between_writes": 2.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Edge",
    "Spiral",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "GG",
    "TTTACA",
    "GCGTGC",
    "GCGAGA",
    "GCGCCC",
    "GCGATC",
    "GCGACA",
    "GCGCAT",
    "GCGCCT",
    "GCGTTT",
    "AGAAAG",
    "AGAGTG",
    "AAACTT",
    "AAAACT",
    "AAAAAA",
    "TTTTTTTTTTTT"
   ],
   "strand": "GGTTTACAGCGTGCGCGAGAGCGCCCGCGATCGCGACAGCGCATGCGCCTGCGTTTAGAAAGAGAGTGAAACTTAAAACTAAAAAATTTTTTTTTTTT",
   "strand_male": "GGTTTACAGCGTGCGCGAGAGCGCCCGCGATCGCGACAGCGCATGCGCCTGCGTTTAGAAAGAGAGTGAAACTTAAAACTTTTTTT",
   "with_iron": "FeFeFeFe-GGTTTACAGCGTGCGCGAGAGCGCCCGCGATCGCGACAGCGCATGCGCCTGCGTTTAGAAAGAGAGTGAAACTTAAAACTAAAAAATTTTTTTTTTTT-FeFeFeFe",
   "biofield_channels_hz": [
    64,
    5
   ],
   "biofield_amplitude": 16,
   "biofield_radius_cells": [
    3.9,
    12
   ],
   "energy": {
    "size": "Medium",
    "store": 100,
    "rest_per_second": 0.1,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Remains",
     "Litter"
    ],
    "eats_creatures": [],
    "bite_energy_if_eaten": 20.0,
    "dormant_when_empty": false
   },
   "role": "scavenger",
   "realm": "air",
   "commands": [
    "Search",
    "Follow",
    "Collect",
    "Take",
    "Put"
   ],
   "commands_why": "Watches the other vultures and follows them down."
  },
  {
   "name": "Marabou stork",
   "invented": false,
   "zone": "Air",
   "zone_code": "GG",
   "crossing": null,
   "species_code": "GGGTAT",
   "klass": "Grower",
   "skill": "Grass fire: turn up exactly when it matters",
   "blind_letter": "C",
   "blind_spot": "nobody invites it",
   "verbs": [
    "Nest",
    "Wade",
    "Time",
    "Seek",
    "Stalk",
    "Collect",
    "Take",
    "Put"
   ],
   "senses": [
    {
     "sense": "Color",
     "focus": "wide",
     "hz": 16
    },
    {
     "sense": "Warmth",
     "focus": "wide",
     "hz": 4
    }
   ],
   "reproduction": "sexual",
   "offspring": 3,
   "iron_per_end": 4,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Rhythm",
    "pair": "AA",
    "acts_on": "Time",
    "kind": "verb",
    "methylated_block": "GCG(AA)T",
    "seconds_between_writes": 4.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Edge",
    "Spiral",
    "Rest",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "GG",
    "GGGTAT",
    "GCGGGA",
    "GCGTAT",
    "GCGAAT",
    "GCGATC",
    "GCGACG",
    "GCGCAT",
    "GCGCCT",
    "GCGTTT",
    "AGAAAA",
    "AGATAA",
    "AAAATT",
    "AAAAAT",
    "AAAAAG",
    "TTTTTTTTTTTT"
   ],
   "strand": "GGGGGTATGCGGGAGCGTATGCGAATGCGATCGCGACGGCGCATGCGCCTGCGTTTAGAAAAAGATAAAAAATTAAAAATAAAAAGTTTTTTTTTTTT",
   "strand_male": "GGGGGTATGCGGGAGCGTATGCGAATGCGATCGCGACGGCGCATGCGCCTGCGTTTAGAAAAAGATAAAAAATTAAAAATTTTTTT",
   "with_iron": "FeFeFeFe-GGGGGTATGCGGGAGCGTATGCGAATGCGATCGCGACGGCGCATGCGCCTGCGTTTAGAAAAAGATAAAAAATTAAAAATAAAAAGTTTTTTTTTTTT-FeFeFeFe",
   "biofield_channels_hz": [
    43,
    52
   ],
   "biofield_amplitude": 16,
   "biofield_radius_cells": [
    4.8,
    4.3
   ],
   "energy": {
    "size": "Medium",
    "store": 100,
    "rest_per_second": 0.1,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Remains",
     "Litter"
    ],
    "eats_creatures": [],
    "bite_energy_if_eaten": 20.0,
    "dormant_when_empty": false
   },
   "role": "scavenger",
   "realm": "air",
   "commands": [
    "Search",
    "Stalk",
    "Collect",
    "Take",
    "Put"
   ],
   "commands_why": "Walks up slowly and picks things out."
  },
  {
   "name": "Hummingbird",
   "invented": false,
   "zone": "Air",
   "zone_code": "GG",
   "crossing": null,
   "species_code": "TTTGCC",
   "klass": "Wanderer",
   "skill": "Stand still in the air",
   "blind_letter": "A",
   "blind_spot": "must eat all day",
   "verbs": [
    "Hover",
    "Pollinate",
    "Sleep",
    "Collect",
    "Take",
    "Attack",
    "Charge",
    "Put"
   ],
   "senses": [
    {
     "sense": "Ultraviolet",
     "focus": "close",
     "hz": 64
    },
    {
     "sense": "Color",
     "focus": "close",
     "hz": 64
    }
   ],
   "reproduction": "sexual",
   "offspring": 2,
   "iron_per_end": 2,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Drift",
    "pair": "TG",
    "acts_on": "Hover",
    "kind": "verb",
    "methylated_block": "GCG(TG)G",
    "seconds_between_writes": 1.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Edge",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "GG",
    "TTTGCC",
    "GCGTGG",
    "GCGCGG",
    "GCGGTC",
    "GCGCAT",
    "GCGCCT",
    "GCGGTT",
    "GCGTTG",
    "GCGTTT",
    "AGAACC",
    "AGAAAC",
    "AAATTT",
    "AAATTT",
    "AAAAAC",
    "TTTTTTTTTTTT"
   ],
   "strand": "GGTTTGCCGCGTGGGCGCGGGCGGTCGCGCATGCGCCTGCGGTTGCGTTGGCGTTTAGAACCAGAAACAAATTTAAATTTAAAAACTTTTTTTTTTTT",
   "strand_male": "GGTTTGCCGCGTGGGCGCGGGCGGTCGCGCATGCGCCTGCGGTTGCGTTGGCGTTTAGAACCAGAAACAAATTTAAATTTTTTTTT",
   "with_iron": "FeFe-GGTTTGCCGCGTGGGCGCGGGCGGTCGCGCATGCGCCTGCGGTTGCGTTGGCGTTTAGAACCAGAAACAAATTTAAATTTAAAAACTTTTTTTTTTTT-FeFe",
   "biofield_channels_hz": [
    64,
    38
   ],
   "biofield_amplitude": 8,
   "biofield_radius_cells": [
    2.9,
    3.8
   ],
   "energy": {
    "size": "Tiny",
    "store": 25,
    "rest_per_second": 0.0354,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Nectar"
    ],
    "eats_creatures": [],
    "bite_energy_if_eaten": 10.0,
    "dormant_when_empty": false
   },
   "role": "herbivore",
   "realm": "air",
   "commands": [
    "Collect",
    "Take",
    "Attack",
    "Charge",
    "Put"
   ],
   "commands_why": "Collects nectar, and dives at rivals."
  },
  {
   "name": "Monarch butterfly",
   "invented": false,
   "zone": "Air",
   "zone_code": "GG",
   "crossing": null,
   "species_code": "TTTCAC",
   "klass": "Wanderer",
   "skill": "Relay of lives: finish a trip its great-grandparents began",
   "blind_letter": "G",
   "blind_spot": "nobody makes the whole trip",
   "verbs": [
    "Fly",
    "Align",
    "Flock",
    "Seek"
   ],
   "senses": [
    {
     "sense": "Magnetic",
     "focus": "far",
     "hz": 2
    },
    {
     "sense": "Taste",
     "focus": "close",
     "hz": 8
    }
   ],
   "reproduction": "sexual",
   "offspring": 400,
   "iron_per_end": 2,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Change",
    "pair": "AT",
    "acts_on": "Align",
    "kind": "verb",
    "methylated_block": "GCG(AT)A",
    "seconds_between_writes": 32.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Flock",
    "Edge",
    "Spiral",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "GG",
    "TTTCAC",
    "GCGTGA",
    "GCGATA",
    "GCGCGC",
    "GCGATC",
    "AGATGG",
    "AGACAC",
    "AAAAAC",
    "AAAACT",
    "ACGATT",
    "TTTTTTTTTTTT"
   ],
   "strand": "GGTTTCACGCGTGAGCGATAGCGCGCGCGATCAGATGGAGACACAAAAACAAAACTACGATTTTTTTTTTTTTT",
   "strand_male": "GGTTTCACGCGTGAGCGATAGCGCGCGCGATCAGATGGAGACACAAAAACAAAACTTTTTTT",
   "with_iron": "FeFe-GGTTTCACGCGTGAGCGATAGCGCGCGCGATCAGATGGAGACACAAAAACAAAACTACGATTTTTTTTTTTTTT-FeFe",
   "biofield_channels_hz": [
    64,
    18
   ],
   "biofield_amplitude": 8,
   "biofield_radius_cells": [
    2.9,
    5.5
   ],
   "energy": {
    "size": "Tiny",
    "store": 25,
    "rest_per_second": 0.0354,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Nectar"
    ],
    "eats_creatures": [],
    "bite_energy_if_eaten": 10.0,
    "dormant_when_empty": false
   },
   "role": "herbivore",
   "realm": "air",
   "commands": [
    "Search"
   ],
   "commands_why": "Finds one kind of plant across a continent."
  },
  {
   "name": "Flying fox",
   "invented": false,
   "zone": "Air",
   "zone_code": "GG",
   "crossing": null,
   "species_code": "CCCGTG",
   "klass": "Weaver",
   "skill": "Night gardener: plant a forest on the way home",
   "blind_letter": "A",
   "blind_spot": "easily overheats",
   "verbs": [
    "Pollinate",
    "Seed",
    "Fly",
    "Seek",
    "Collect",
    "Take",
    "Put"
   ],
   "senses": [
    {
     "sense": "Dim light",
     "focus": "far",
     "hz": 32
    },
    {
     "sense": "Scent",
     "focus": "far",
     "hz": 16
    }
   ],
   "reproduction": "sexual",
   "offspring": 1,
   "iron_per_end": 3,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Flock",
    "pair": "CG",
    "acts_on": "Pollinate",
    "kind": "verb",
    "methylated_block": "GCG(CG)G",
    "seconds_between_writes": 2.0
   },
   "can_host": [
    "Branch",
    "Flock",
    "Edge",
    "Spiral",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "GG",
    "CCCGTG",
    "GCGCGG",
    "GCGGGC",
    "GCGTGA",
    "GCGATC",
    "GCGCAT",
    "GCGCCT",
    "GCGTTT",
    "AGAATG",
    "AGACCG",
    "AAACTT",
    "AAAATT",
    "AAAAAA",
    "TTTTTTTTTTTT"
   ],
   "strand": "GGCCCGTGGCGCGGGCGGGCGCGTGAGCGATCGCGCATGCGCCTGCGTTTAGAATGAGACCGAAACTTAAAATTAAAAAATTTTTTTTTTTT",
   "strand_male": "GGCCCGTGGCGCGGGCGGGCGCGTGAGCGATCGCGCATGCGCCTGCGTTTAGAATGAGACCGAAACTTAAAATTTTTTTT",
   "with_iron": "FeFeFe-GGCCCGTGGCGCGGGCGGGCGCGTGAGCGATCGCGCATGCGCCTGCGTTTAGAATGAGACCGAAACTTAAAATTAAAAAATTTTTTTTTTTT-FeFeFe",
   "biofield_channels_hz": [
    22,
    47
   ],
   "biofield_amplitude": 12,
   "biofield_radius_cells": [
    6.0,
    4.1
   ],
   "energy": {
    "size": "Small",
    "store": 50,
    "rest_per_second": 0.0595,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Nectar"
    ],
    "eats_creatures": [],
    "bite_energy_if_eaten": 13.3,
    "dormant_when_empty": false
   },
   "role": "herbivore",
   "realm": "air",
   "commands": [
    "Search",
    "Collect",
    "Take",
    "Put"
   ],
   "commands_why": "Finds fruit, and drops the seeds elsewhere."
  },
  {
   "name": "Macaw",
   "invented": false,
   "zone": "Air",
   "zone_code": "GG",
   "crossing": null,
   "species_code": "CCCTAT",
   "klass": "Weaver",
   "skill": "Borrowed voice: say back anything it has heard",
   "blind_letter": "G",
   "blind_spot": "grieves for a long time",
   "verbs": [
    "Call",
    "Mimic",
    "Fly",
    "Seek",
    "Track",
    "Collect",
    "Take",
    "Put"
   ],
   "senses": [
    {
     "sense": "Color",
     "focus": "far",
     "hz": 32
    },
    {
     "sense": "Sound",
     "focus": "wide",
     "hz": 32
    }
   ],
   "reproduction": "sexual",
   "offspring": 3,
   "iron_per_end": 4,
   "accepts_companion": true,
   "companion_permissions": "GCT",
   "time_crystal": {
    "status": "proposal",
    "pattern": "Rhythm",
    "pair": "AA",
    "acts_on": "Mimic",
    "kind": "verb",
    "methylated_block": "GCG(AA)C",
    "seconds_between_writes": 2.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Edge",
    "Spiral",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "GG",
    "CCCTAT",
    "GCGCCA",
    "GCGAAC",
    "GCGTGA",
    "GCGATC",
    "GCGACA",
    "GCGCAT",
    "GCGCCT",
    "GCGTTT",
    "AGAAAG",
    "AGAGAA",
    "AAACTT",
    "AAACTT",
    "TGTGCT",
    "AAAAAG",
    "TTTTTTTTTTTT"
   ],
   "strand": "GGCCCTATGCGCCAGCGAACGCGTGAGCGATCGCGACAGCGCATGCGCCTGCGTTTAGAAAGAGAGAAAAACTTAAACTTTGTGCTAAAAAGTTTTTTTTTTTT",
   "strand_male": "GGCCCTATGCGCCAGCGAACGCGTGAGCGATCGCGACAGCGCATGCGCCTGCGTTTAGAAAGAGAGAAAAACTTAAACTTTGTGCTTTTTTT",
   "with_iron": "FeFeFeFe-GGCCCTATGCGCCAGCGAACGCGTGAGCGATCGCGACAGCGCATGCGCCTGCGTTTAGAAAGAGAGAAAAACTTAAACTTTGTGCTAAAAAGTTTTTTTTTTTT-FeFeFeFe",
   "biofield_channels_hz": [
    22,
    52
   ],
   "biofield_amplitude": 16,
   "biofield_radius_cells": [
    6.7,
    4.3
   ],
   "energy": {
    "size": "Small",
    "store": 50,
    "rest_per_second": 0.0595,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Nectar"
    ],
    "eats_creatures": [
     "Dandelion seed"
    ],
    "bite_energy_if_eaten": 10.0,
    "dormant_when_empty": false
   },
   "role": "herbivore",
   "realm": "air",
   "commands": [
    "Search",
    "Follow",
    "Collect",
    "Take",
    "Put"
   ],
   "commands_why": "Picks up anything it can hold in a foot."
  },
  {
   "name": "Comet hound",
   "invented": true,
   "zone": "Space",
   "zone_code": "TT",
   "crossing": null,
   "species_code": "TTTCGC",
   "klass": "Wanderer",
   "skill": "Long chase: follow a trail of ice between worlds",
   "blind_letter": "A",
   "blind_spot": "does not look where it runs",
   "verbs": [
    "Orbit",
    "Call",
    "Weather",
    "Seek",
    "Stalk",
    "Track",
    "Take",
    "Attack",
    "Charge",
    "Put"
   ],
   "senses": [
    {
     "sense": "Scent",
     "focus": "far",
     "hz": 4
    },
    {
     "sense": "Gravity",
     "focus": "far",
     "hz": 8
    }
   ],
   "reproduction": "sexual",
   "offspring": 3,
   "iron_per_end": 5,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Orbit",
    "pair": "TT",
    "acts_on": "Orbit",
    "kind": "verb",
    "methylated_block": "GCG(TT)C",
    "seconds_between_writes": 16.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Edge",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "TT",
    "TTTCGC",
    "GCGTTC",
    "GCGCCA",
    "GCGGTG",
    "GCGATC",
    "GCGACG",
    "GCGACA",
    "GCGCCT",
    "GCGGTT",
    "GCGTTG",
    "GCGTTT",
    "AGACCG",
    "AGATTG",
    "AAAAAT",
    "AAAACT",
    "AAAAAG",
    "TTTTTTTTTTTT"
   ],
   "strand": "TTTTTCGCGCGTTCGCGCCAGCGGTGGCGATCGCGACGGCGACAGCGCCTGCGGTTGCGTTGGCGTTTAGACCGAGATTGAAAAATAAAACTAAAAAGTTTTTTTTTTTT",
   "strand_male": "TTTTTCGCGCGTTCGCGCCAGCGGTGGCGATCGCGACGGCGACAGCGCCTGCGGTTGCGTTGGCGTTTAGACCGAGATTGAAAAATAAAACTTTTTTT",
   "with_iron": "FeFeFeFeFe-TTTTTCGCGCGTTCGCGCCAGCGGTGGCGATCGCGACGGCGACAGCGCCTGCGGTTGCGTTGGCGTTTAGACCGAGATTGAAAAATAAAACTAAAAAGTTTTTTTTTTTT-FeFeFeFeFe",
   "biofield_channels_hz": [
    64,
    26
   ],
   "biofield_amplitude": 20,
   "biofield_radius_cells": [
    8.5,
    12
   ],
   "energy": {
    "size": "Large",
    "store": 200,
    "rest_per_second": 0.1682,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [],
    "eats_creatures": [
     "Tardigrade",
     "Sail-ray",
     "Ring eel",
     "Spark spider",
     "Crater hopper",
     "Regolith snail",
     "Glass beetle",
     "Halo jelly"
    ],
    "bite_energy_if_eaten": 32.0,
    "dormant_when_empty": false
   },
   "role": "alpha",
   "realm": "space",
   "commands": [
    "Search",
    "Stalk",
    "Follow",
    "Take",
    "Attack",
    "Charge",
    "Put"
   ],
   "commands_why": "The wolf of the orbits."
  },
  {
   "name": "Shade leviathan",
   "invented": true,
   "zone": "Space",
   "zone_code": "TT",
   "crossing": null,
   "species_code": "AAACTC",
   "klass": "Seer",
   "skill": "Eclipse: be the dark between two stars",
   "blind_letter": "G",
   "blind_spot": "starves slowly and often",
   "verbs": [
    "Stalk",
    "Signal",
    "Sail",
    "Seek",
    "Trap",
    "Attack",
    "Charge"
   ],
   "senses": [
    {
     "sense": "Dim light",
     "focus": "far",
     "hz": 16
    },
    {
     "sense": "Gravity",
     "focus": "wide",
     "hz": 2
    }
   ],
   "reproduction": "asexual",
   "offspring": 1,
   "iron_per_end": 5,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Orbit",
    "pair": "TT",
    "acts_on": "Sail",
    "kind": "verb",
    "methylated_block": "GCG(TT)A",
    "seconds_between_writes": 4.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Flock",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "TT",
    "AAACTC",
    "GCGACG",
    "GCGCTC",
    "GCGTTA",
    "GCGATC",
    "GCGATT",
    "GCGGTT",
    "GCGTTG",
    "AGAATG",
    "AGATTA",
    "AAAATT",
    "AAAAAC",
    "AAAAAA",
    "AAAAAA"
   ],
   "strand": "TTAAACTCGCGACGGCGCTCGCGTTAGCGATCGCGATTGCGGTTGCGTTGAGAATGAGATTAAAAATTAAAAACAAAAAAAAAAAA",
   "with_iron": "FeFeFeFeFe-TTAAACTCGCGACGGCGCTCGCGTTAGCGATCGCGATTGCGGTTGCGTTGAGAATGAGATTAAAAATTAAAAACAAAAAAAAAAAA-FeFeFeFeFe",
   "biofield_channels_hz": [
    1,
    30
   ],
   "biofield_amplitude": 20,
   "biofield_radius_cells": [
    12,
    12
   ],
   "energy": {
    "size": "Giant",
    "store": 400,
    "rest_per_second": 0.2828,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [],
    "eats_creatures": [
     "Sail-ray",
     "Ring eel",
     "Spark spider",
     "Crater hopper",
     "Halo jelly"
    ],
    "bite_energy_if_eaten": 64.0,
    "dormant_when_empty": false
   },
   "role": "alpha",
   "realm": "space",
   "commands": [
    "Search",
    "Stalk",
    "Trap",
    "Attack",
    "Charge"
   ],
   "commands_why": "Dark, patient, and then very fast."
  },
  {
   "name": "Ring eel",
   "invented": true,
   "zone": "Space",
   "zone_code": "TT",
   "crossing": null,
   "species_code": "AAATCT",
   "klass": "Seer",
   "skill": "Thread the ring: hide among ten thousand stones",
   "blind_letter": "G",
   "blind_spot": "lost outside a ring",
   "verbs": [
    "Trace",
    "Signal",
    "Orbit",
    "Seek",
    "Stalk",
    "Track",
    "Attack"
   ],
   "senses": [
    {
     "sense": "Electric",
     "focus": "close",
     "hz": 16
    },
    {
     "sense": "Gravity",
     "focus": "change",
     "hz": 8
    }
   ],
   "reproduction": "sexual",
   "offspring": 40,
   "iron_per_end": 4,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Orbit",
    "pair": "TT",
    "acts_on": "Orbit",
    "kind": "verb",
    "methylated_block": "GCG(TT)C",
    "seconds_between_writes": 4.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Edge",
    "Rest",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "TT",
    "AAATCT",
    "GCGACT",
    "GCGCTC",
    "GCGTTC",
    "GCGATC",
    "GCGACG",
    "GCGACA",
    "GCGGTT",
    "AGATCC",
    "AGATTT",
    "AAAATT",
    "AAAACT",
    "AAAGCT",
    "TTTTTTTTTTTT"
   ],
   "strand": "TTAAATCTGCGACTGCGCTCGCGTTCGCGATCGCGACGGCGACAGCGGTTAGATCCAGATTTAAAATTAAAACTAAAGCTTTTTTTTTTTTT",
   "strand_male": "TTAAATCTGCGACTGCGCTCGCGTTCGCGATCGCGACGGCGACAGCGGTTAGATCCAGATTTAAAATTAAAACTTTTTTT",
   "with_iron": "FeFeFeFe-TTAAATCTGCGACTGCGCTCGCGTTCGCGATCGCGACGGCGACAGCGGTTAGATCCAGATTTAAAATTAAAACTAAAGCTTTTTTTTTTTTT-FeFeFeFe",
   "biofield_channels_hz": [
    1,
    56
   ],
   "biofield_amplitude": 16,
   "biofield_radius_cells": [
    12,
    8.4
   ],
   "energy": {
    "size": "Medium",
    "store": 100,
    "rest_per_second": 0.1,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [],
    "eats_creatures": [
     "Tardigrade",
     "Crater hopper",
     "Regolith snail",
     "Glass beetle",
     "Halo jelly"
    ],
    "bite_energy_if_eaten": 20.0,
    "dormant_when_empty": false
   },
   "role": "beta",
   "realm": "space",
   "commands": [
    "Search",
    "Stalk",
    "Follow",
    "Attack"
   ],
   "commands_why": "Follows one trail among ten thousand stones."
  },
  {
   "name": "Spark spider",
   "invented": true,
   "zone": "Space",
   "zone_code": "TT",
   "crossing": null,
   "species_code": "GGGACA",
   "klass": "Grower",
   "skill": "Star web: hang a net on nothing and wait",
   "blind_letter": "T",
   "blind_spot": "goes only where its web goes",
   "verbs": [
    "Build",
    "Time",
    "Drift",
    "Trap",
    "Collect",
    "Take",
    "Attack",
    "Put"
   ],
   "senses": [
    {
     "sense": "Vibration",
     "focus": "far",
     "hz": 16
    },
    {
     "sense": "Electric",
     "focus": "close",
     "hz": 32
    }
   ],
   "reproduction": "asexual",
   "offspring": 60,
   "iron_per_end": 3,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Spiral",
    "pair": "GA",
    "acts_on": "Build",
    "kind": "verb",
    "methylated_block": "GCG(GA)A",
    "seconds_between_writes": 4.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Edge",
    "Spiral",
    "Rest",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "TT",
    "GGGACA",
    "GCGGAA",
    "GCGAAT",
    "GCGTAG",
    "GCGATT",
    "GCGCAT",
    "GCGCCT",
    "GCGGTT",
    "GCGTTT",
    "AGAGCG",
    "AGATCC",
    "AAAATT",
    "AAACTT",
    "AAATGT",
    "AAAAAA"
   ],
   "strand": "TTGGGACAGCGGAAGCGAATGCGTAGGCGATTGCGCATGCGCCTGCGGTTGCGTTTAGAGCGAGATCCAAAATTAAACTTAAATGTAAAAAA",
   "with_iron": "FeFeFe-TTGGGACAGCGGAAGCGAATGCGTAGGCGATTGCGCATGCGCCTGCGGTTGCGTTTAGAGCGAGATCCAAAATTAAACTTAAATGTAAAAAA-FeFeFe",
   "biofield_channels_hz": [
    43,
    5
   ],
   "biofield_amplitude": 12,
   "biofield_radius_cells": [
    8.6,
    12
   ],
   "energy": {
    "size": "Small",
    "store": 50,
    "rest_per_second": 0.0595,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [],
    "eats_creatures": [
     "Tardigrade",
     "Crater hopper",
     "Regolith snail",
     "Glass beetle"
    ],
    "bite_energy_if_eaten": 13.3,
    "dormant_when_empty": false
   },
   "role": "beta",
   "realm": "space",
   "commands": [
    "Trap",
    "Collect",
    "Take",
    "Attack",
    "Put"
   ],
   "commands_why": "Its web hangs on nothing."
  },
  {
   "name": "Dust crab",
   "invented": true,
   "zone": "Space",
   "zone_code": "TT",
   "crossing": null,
   "species_code": "GGGCTC",
   "klass": "Grower",
   "skill": "Sweep: leave an orbit cleaner than it was",
   "blind_letter": "A",
   "blind_spot": "cannot tell food from treasure",
   "verbs": [
    "Filter",
    "Cling",
    "Drift",
    "Seek",
    "Collect",
    "Take",
    "Put"
   ],
   "senses": [
    {
     "sense": "Minerals",
     "focus": "close",
     "hz": 4
    },
    {
     "sense": "Touch",
     "focus": "close",
     "hz": 8
    }
   ],
   "reproduction": "asexual",
   "offspring": 20,
   "iron_per_end": 3,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Spiral",
    "pair": "GA",
    "acts_on": "Filter",
    "kind": "verb",
    "methylated_block": "GCG(GA)C",
    "seconds_between_writes": 16.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Edge",
    "Spiral",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "TT",
    "GGGCTC",
    "GCGGAC",
    "GCGCTA",
    "GCGTAG",
    "GCGATC",
    "GCGCAT",
    "GCGCCT",
    "GCGTTT",
    "AGACTC",
    "AGAGGC",
    "AAAAAT",
    "AAAACT",
    "AAACAT",
    "AAAAAA"
   ],
   "strand": "TTGGGCTCGCGGACGCGCTAGCGTAGGCGATCGCGCATGCGCCTGCGTTTAGACTCAGAGGCAAAAATAAAACTAAACATAAAAAA",
   "with_iron": "FeFeFe-TTGGGCTCGCGGACGCGCTAGCGTAGGCGATCGCGCATGCGCCTGCGTTTAGACTCAGAGGCAAAAATAAAACTAAACATAAAAAA-FeFeFe",
   "biofield_channels_hz": [
    43,
    30
   ],
   "biofield_amplitude": 12,
   "biofield_radius_cells": [
    8.6,
    10.3
   ],
   "energy": {
    "size": "Small",
    "store": 50,
    "rest_per_second": 0.0595,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Dust",
     "Remains"
    ],
    "eats_creatures": [],
    "bite_energy_if_eaten": 13.3,
    "dormant_when_empty": false
   },
   "role": "scavenger",
   "realm": "space",
   "commands": [
    "Search",
    "Collect",
    "Take",
    "Put"
   ],
   "commands_why": "Sweeps up dust."
  },
  {
   "name": "Wreck worm",
   "invented": true,
   "zone": "Space",
   "zone_code": "TT",
   "crossing": null,
   "species_code": "CCCAGG",
   "klass": "Weaver",
   "skill": "Slow teeth: eat what nothing else can",
   "blind_letter": "T",
   "blind_spot": "never lets go in time",
   "verbs": [
    "Cling",
    "Filter",
    "Drift",
    "Seek",
    "Collect",
    "Take",
    "Put"
   ],
   "senses": [
    {
     "sense": "Minerals",
     "focus": "close",
     "hz": 2
    },
    {
     "sense": "Warmth",
     "focus": "close",
     "hz": 4
    }
   ],
   "reproduction": "asexual",
   "offspring": 30,
   "iron_per_end": 4,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Ring",
    "pair": "AC",
    "acts_on": "Filter",
    "kind": "verb",
    "methylated_block": "GCGG(AC)",
    "seconds_between_writes": 32.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Edge",
    "Spiral",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "TT",
    "CCCAGG",
    "GCGCTA",
    "GCGGAC",
    "GCGTAG",
    "GCGATC",
    "GCGCAT",
    "GCGCCT",
    "GCGTTT",
    "AGACTC",
    "AGATAC",
    "AAAAAC",
    "AAAAAT",
    "AAACTC",
    "AAAAAA"
   ],
   "strand": "TTCCCAGGGCGCTAGCGGACGCGTAGGCGATCGCGCATGCGCCTGCGTTTAGACTCAGATACAAAAACAAAAATAAACTCAAAAAA",
   "with_iron": "FeFeFeFe-TTCCCAGGGCGCTAGCGGACGCGTAGGCGATCGCGCATGCGCCTGCGTTTAGACTCAGATACAAAAACAAAAATAAACTCAAAAAA-FeFeFeFe",
   "biofield_channels_hz": [
    22,
    11
   ],
   "biofield_amplitude": 16,
   "biofield_radius_cells": [
    12,
    12
   ],
   "energy": {
    "size": "Small",
    "store": 50,
    "rest_per_second": 0.0595,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Remains",
     "Dust"
    ],
    "eats_creatures": [],
    "bite_energy_if_eaten": 10.0,
    "dormant_when_empty": false
   },
   "role": "scavenger",
   "realm": "space",
   "commands": [
    "Search",
    "Collect",
    "Take",
    "Put"
   ],
   "commands_why": "Finds old hulls and takes them apart."
  },
  {
   "name": "Crater hopper",
   "invented": true,
   "zone": "Space",
   "zone_code": "TT",
   "crossing": null,
   "species_code": "TTTGCG",
   "klass": "Wanderer",
   "skill": "Moon jump: one kick, and an hour of quiet",
   "blind_letter": "A",
   "blind_spot": "cannot change its mind halfway",
   "verbs": [
    "Leap",
    "Flock",
    "Endure",
    "Seek"
   ],
   "senses": [
    {
     "sense": "Vibration",
     "focus": "wide",
     "hz": 8
    },
    {
     "sense": "Gravity",
     "focus": "wide",
     "hz": 8
    }
   ],
   "reproduction": "sexual",
   "offspring": 6,
   "iron_per_end": 3,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Flock",
    "pair": "CG",
    "acts_on": "Flock",
    "kind": "verb",
    "methylated_block": "GCG(CG)C",
    "seconds_between_writes": 8.0
   },
   "can_host": [
    "Ring",
    "Flock",
    "Edge",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "TT",
    "TTTGCG",
    "GCGTCT",
    "GCGCGC",
    "GCGGTA",
    "GCGATC",
    "AGAGCA",
    "AGATTA",
    "AAAACT",
    "AAAACT",
    "AAAACC",
    "TTTTTTTTTTTT"
   ],
   "strand": "TTTTTGCGGCGTCTGCGCGCGCGGTAGCGATCAGAGCAAGATTAAAAACTAAAACTAAAACCTTTTTTTTTTTT",
   "strand_male": "TTTTTGCGGCGTCTGCGCGCGCGGTAGCGATCAGAGCAAGATTAAAAACTAAAACTTTTTTT",
   "with_iron": "FeFeFe-TTTTTGCGGCGTCTGCGCGCGCGGTAGCGATCAGAGCAAGATTAAAAACTAAAACTAAAACCTTTTTTTTTTTT-FeFeFe",
   "biofield_channels_hz": [
    64,
    39
   ],
   "biofield_amplitude": 12,
   "biofield_radius_cells": [
    7.0,
    9.0
   ],
   "energy": {
    "size": "Small",
    "store": 50,
    "rest_per_second": 0.0595,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Dust"
    ],
    "eats_creatures": [
     "Lichen"
    ],
    "bite_energy_if_eaten": 13.3,
    "dormant_when_empty": false
   },
   "role": "herbivore",
   "realm": "space",
   "commands": [
    "Search"
   ],
   "commands_why": "One long jump shows a lot of ground."
  },
  {
   "name": "Regolith snail",
   "invented": true,
   "zone": "Space",
   "zone_code": "TT",
   "crossing": null,
   "species_code": "GGGCAC",
   "klass": "Grower",
   "skill": "Shell of dust: wear the ground it lives on",
   "blind_letter": "T",
   "blind_spot": "slower than the moon turns",
   "verbs": [
    "Weather",
    "Gauge",
    "Drift"
   ],
   "senses": [
    {
     "sense": "Minerals",
     "focus": "close",
     "hz": 1
    },
    {
     "sense": "Touch",
     "focus": "close",
     "hz": 2
    }
   ],
   "reproduction": "asexual",
   "offspring": 12,
   "iron_per_end": 4,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Rest",
    "pair": "GT",
    "acts_on": "Weather",
    "kind": "verb",
    "methylated_block": "GCG(GT)G",
    "seconds_between_writes": 64.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Edge",
    "Rest",
    "Drift",
    "Change"
   ],
   "blocks": [
    "TT",
    "GGGCAC",
    "GCGGTG",
    "GCGATG",
    "GCGTAG",
    "AGACTC",
    "AGAGGC",
    "AAAAAA",
    "AAAAAC",
    "AAAAGT",
    "AAAAAA"
   ],
   "strand": "TTGGGCACGCGGTGGCGATGGCGTAGAGACTCAGAGGCAAAAAAAAAAACAAAAGTAAAAAA",
   "with_iron": "FeFeFeFe-TTGGGCACGCGGTGGCGATGGCGTAGAGACTCAGAGGCAAAAAAAAAAACAAAAGTAAAAAA-FeFeFeFe",
   "biofield_channels_hz": [
    43,
    18
   ],
   "biofield_amplitude": 16,
   "biofield_radius_cells": [
    9.6,
    12
   ],
   "energy": {
    "size": "Tiny",
    "store": 25,
    "rest_per_second": 0.0354,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Dust"
    ],
    "eats_creatures": [
     "Lichen"
    ],
    "bite_energy_if_eaten": 5.0,
    "dormant_when_empty": false
   },
   "role": "herbivore",
   "realm": "space",
   "commands": [],
   "commands_why": "Slower than the moon turns."
  },
  {
   "name": "Glass beetle",
   "invented": true,
   "zone": "Space",
   "zone_code": "TT",
   "crossing": null,
   "species_code": "AAACGG",
   "klass": "Seer",
   "skill": "See-through: let the starlight pass",
   "blind_letter": "T",
   "blind_spot": "breaks if it is dropped",
   "verbs": [
    "Match",
    "Shed",
    "Drift",
    "Collect",
    "Take",
    "Put"
   ],
   "senses": [
    {
     "sense": "Ultraviolet",
     "focus": "wide",
     "hz": 16
    },
    {
     "sense": "Warmth",
     "focus": "change",
     "hz": 4
    }
   ],
   "reproduction": "asexual",
   "offspring": 40,
   "iron_per_end": 3,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Change",
    "pair": "AT",
    "acts_on": "Warmth",
    "kind": "sense",
    "methylated_block": "AGAT(AT)",
    "seconds_between_writes": 4.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Edge",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "TT",
    "AAACGG",
    "GCGAAA",
    "GCGGCT",
    "GCGTAG",
    "GCGCAT",
    "GCGCCT",
    "GCGTTT",
    "AGAACA",
    "AGATAT",
    "AAAATT",
    "AAAAAT",
    "AAAGCT",
    "AAAAAA"
   ],
   "strand": "TTAAACGGGCGAAAGCGGCTGCGTAGGCGCATGCGCCTGCGTTTAGAACAAGATATAAAATTAAAAATAAAGCTAAAAAA",
   "with_iron": "FeFeFe-TTAAACGGGCGAAAGCGGCTGCGTAGGCGCATGCGCCTGCGTTTAGAACAAGATATAAAATTAAAAATAAAGCTAAAAAA-FeFeFe",
   "biofield_channels_hz": [
    1,
    27
   ],
   "biofield_amplitude": 12,
   "biofield_radius_cells": [
    12,
    10.8
   ],
   "energy": {
    "size": "Tiny",
    "store": 25,
    "rest_per_second": 0.0354,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Dust"
    ],
    "eats_creatures": [
     "Star lily"
    ],
    "bite_energy_if_eaten": 6.7,
    "dormant_when_empty": false
   },
   "role": "herbivore",
   "realm": "space",
   "commands": [
    "Collect",
    "Take",
    "Put"
   ],
   "commands_why": "Picks grains of glass out of the dust."
  },
  {
   "name": "Halo jelly",
   "invented": true,
   "zone": "Space",
   "zone_code": "TT",
   "crossing": null,
   "species_code": "CCCTGT",
   "klass": "Weaver",
   "skill": "Join hands: make one ring out of many",
   "blind_letter": "A",
   "blind_spot": "goes where it is pushed",
   "verbs": [
    "Merge",
    "Bloom",
    "Drift",
    "Trap"
   ],
   "senses": [
    {
     "sense": "Dim light",
     "focus": "wide",
     "hz": 4
    },
    {
     "sense": "Magnetic",
     "focus": "wide",
     "hz": 2
    }
   ],
   "reproduction": "asexual",
   "offspring": 100,
   "iron_per_end": 3,
   "accepts_companion": true,
   "companion_permissions": "GCT",
   "time_crystal": {
    "status": "proposal",
    "pattern": "Drift",
    "pair": "TG",
    "acts_on": "Merge",
    "kind": "verb",
    "methylated_block": "GCGC(TG)",
    "seconds_between_writes": 16.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Spiral",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "TT",
    "CCCTGT",
    "GCGCTG",
    "GCGGGG",
    "GCGTAG",
    "GCGATT",
    "AGAATA",
    "AGATGA",
    "AAAAAT",
    "AAAAAC",
    "TGTGCT",
    "AACGAT",
    "AAAAAA"
   ],
   "strand": "TTCCCTGTGCGCTGGCGGGGGCGTAGGCGATTAGAATAAGATGAAAAAATAAAAACTGTGCTAACGATAAAAAA",
   "with_iron": "FeFeFe-TTCCCTGTGCGCTGGCGGGGGCGTAGGCGATTAGAATAAGATGAAAAAATAAAAACTGTGCTAACGATAAAAAA-FeFeFe",
   "biofield_channels_hz": [
    22,
    60
   ],
   "biofield_amplitude": 12,
   "biofield_radius_cells": [
    12.0,
    7.3
   ],
   "energy": {
    "size": "Medium",
    "store": 100,
    "rest_per_second": 0.1,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Dust"
    ],
    "eats_creatures": [
     "Deinococcus"
    ],
    "bite_energy_if_eaten": 26.7,
    "dormant_when_empty": false
   },
   "role": "herbivore",
   "realm": "space",
   "commands": [
    "Trap"
   ],
   "commands_why": "A drifting net."
  },
  {
   "name": "Saltwater crocodile",
   "invented": false,
   "zone": "Liminal",
   "zone_code": "AC",
   "crossing": "shore, from Sea",
   "species_code": "GGGTCT",
   "klass": "Grower",
   "skill": "Two lids: wait under the surface for a month",
   "blind_letter": "A",
   "blind_spot": "cannot be bothered to chase",
   "verbs": [
    "Endure",
    "Guard",
    "Wade",
    "Stalk",
    "Take",
    "Attack",
    "Charge"
   ],
   "senses": [
    {
     "sense": "Vibration",
     "focus": "close",
     "hz": 16
    },
    {
     "sense": "Flow",
     "focus": "change",
     "hz": 8
    }
   ],
   "reproduction": "sexual",
   "offspring": 50,
   "iron_per_end": 5,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Rest",
    "pair": "GT",
    "acts_on": "Endure",
    "kind": "verb",
    "methylated_block": "GCG(GT)A",
    "seconds_between_writes": 4.0
   },
   "can_host": [
    "Ring",
    "Branch",
    "Flock",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "AC",
    "GGGTCT",
    "GCGGTA",
    "GCGCCG",
    "GCGTAT",
    "GCGACG",
    "GCGCCT",
    "GCGGTT",
    "GCGTTG",
    "AGAGCC",
    "AGAGTT",
    "AAAATT",
    "AAAACT",
    "AAATAC",
    "TTTTTTTTTTTT"
   ],
   "strand": "ACGGGTCTGCGGTAGCGCCGGCGTATGCGACGGCGCCTGCGGTTGCGTTGAGAGCCAGAGTTAAAATTAAAACTAAATACTTTTTTTTTTTT",
   "strand_male": "ACGGGTCTGCGGTAGCGCCGGCGTATGCGACGGCGCCTGCGGTTGCGTTGAGAGCCAGAGTTAAAATTAAAACTTTTTTT",
   "with_iron": "FeFeFeFeFe-ACGGGTCTGCGGTAGCGCCGGCGTATGCGACGGCGCCTGCGGTTGCGTTGAGAGCCAGAGTTAAAATTAAAACTAAATACTTTTTTTTTTTT-FeFeFeFeFe",
   "biofield_channels_hz": [
    43,
    56
   ],
   "biofield_amplitude": 20,
   "biofield_radius_cells": [
    5.2,
    4.5
   ],
   "energy": {
    "size": "Large",
    "store": 200,
    "rest_per_second": 0.1682,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [],
    "eats_creatures": [
     "Octopus",
     "Axolotl",
     "Mudskipper",
     "Caribou",
     "Siphonophore",
     "Moray eel",
     "Barracuda",
     "Green sea turtle",
     "Manatee",
     "Sea urchin",
     "Parrotfish",
     "Red fox",
     "Stoat",
     "Hare",
     "Giant tortoise",
     "Bison",
     "Kangaroo",
     "Clouded leopard",
     "Anglerfish",
     "Marine iguana",
     "Sloth",
     "Flying squirrel"
    ],
    "bite_energy_if_eaten": 32.0,
    "dormant_when_empty": false
   },
   "role": "alpha",
   "realm": "sea",
   "commands": [
    "Stalk",
    "Take",
    "Attack",
    "Charge"
   ],
   "commands_why": "Lies still, then rushes."
  },
  {
   "name": "Giant squid",
   "invented": false,
   "zone": "Liminal",
   "zone_code": "AT",
   "crossing": "deep dark, from Sea",
   "species_code": "AAATTT",
   "klass": "Seer",
   "skill": "Dinner-plate eye: see a whale's shadow in no light at all",
   "blind_letter": "CG",
   "blind_spot": "nobody has met one, and it has met nobody",
   "verbs": [
    "Seek",
    "Probe",
    "Swim",
    "Stalk",
    "Take",
    "Attack"
   ],
   "senses": [
    {
     "sense": "Dim light",
     "focus": "far",
     "hz": 16
    },
    {
     "sense": "Touch",
     "focus": "close",
     "hz": 32
    }
   ],
   "reproduction": "sexual",
   "offspring": 4096,
   "iron_per_end": 4,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Change",
    "pair": "AT",
    "acts_on": "Dim light",
    "kind": "sense",
    "methylated_block": "AGA(AT)G",
    "seconds_between_writes": 4.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "AT",
    "AAATTT",
    "GCGATC",
    "GCGAAG",
    "GCGTAA",
    "GCGACG",
    "GCGCCT",
    "GCGGTT",
    "AGAATG",
    "AGAGGC",
    "AAAATT",
    "AAACTT",
    "TTTTTT",
    "TTTTTTTTTTTT"
   ],
   "strand": "ATAAATTTGCGATCGCGAAGGCGTAAGCGACGGCGCCTGCGGTTAGAATGAGAGGCAAAATTAAACTTTTTTTTTTTTTTTTTTTT",
   "strand_male": "ATAAATTTGCGATCGCGAAGGCGTAAGCGACGGCGCCTGCGGTTAGAATGAGAGGCAAAATTAAACTTTTTTTT",
   "with_iron": "FeFeFeFe-ATAAATTTGCGATCGCGAAGGCGTAAGCGACGGCGCCTGCGGTTAGAATGAGAGGCAAAATTAAACTTTTTTTTTTTTTTTTTTTT-FeFeFeFe",
   "biofield_channels_hz": [
    1,
    64
   ],
   "biofield_amplitude": 16,
   "biofield_radius_cells": [
    12,
    6.9
   ],
   "energy": {
    "size": "Large",
    "store": 200,
    "rest_per_second": 0.1682,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [],
    "eats_creatures": [
     "Octopus",
     "Axolotl",
     "Mudskipper",
     "Siphonophore",
     "Moray eel",
     "Barracuda",
     "Green sea turtle",
     "Manatee",
     "Sea urchin",
     "Parrotfish",
     "Anglerfish",
     "Marine iguana"
    ],
    "bite_energy_if_eaten": 40.0,
    "dormant_when_empty": false
   },
   "role": "alpha",
   "realm": "sea",
   "commands": [
    "Search",
    "Stalk",
    "Take",
    "Attack"
   ],
   "commands_why": "Two long arms that seize."
  },
  {
   "name": "Clouded leopard",
   "invented": false,
   "zone": "Liminal",
   "zone_code": "CG",
   "crossing": "treetops, from Land",
   "species_code": "AAAGCC",
   "klass": "Seer",
   "skill": "Head first: come down a tree the wrong way",
   "blind_letter": "T",
   "blind_spot": "never leaves its trees",
   "verbs": [
    "Blend",
    "Climb",
    "Leap",
    "Seek",
    "Stalk",
    "Take",
    "Attack"
   ],
   "senses": [
    {
     "sense": "Dim light",
     "focus": "close",
     "hz": 32
    },
    {
     "sense": "Sound",
     "focus": "far",
     "hz": 16
    }
   ],
   "reproduction": "sexual",
   "offspring": 3,
   "iron_per_end": 4,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Branch",
    "pair": "CC",
    "acts_on": "Climb",
    "kind": "verb",
    "methylated_block": "GCGT(CC)",
    "seconds_between_writes": 2.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Spiral",
    "Rest",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "CG",
    "AAAGCC",
    "GCGAGT",
    "GCGTCC",
    "GCGTCT",
    "GCGATC",
    "GCGACG",
    "GCGCCT",
    "GCGGTT",
    "AGAATC",
    "AGAGAG",
    "AAACTT",
    "AAAATT",
    "AAAAAG",
    "TTTTTTTTTTTT"
   ],
   "strand": "CGAAAGCCGCGAGTGCGTCCGCGTCTGCGATCGCGACGGCGCCTGCGGTTAGAATCAGAGAGAAACTTAAAATTAAAAAGTTTTTTTTTTTT",
   "strand_male": "CGAAAGCCGCGAGTGCGTCCGCGTCTGCGATCGCGACGGCGCCTGCGGTTAGAATCAGAGAGAAACTTAAAATTTTTTTT",
   "with_iron": "FeFeFeFe-CGAAAGCCGCGAGTGCGTCCGCGTCTGCGATCGCGACGGCGCCTGCGGTTAGAATCAGAGAGAAACTTAAAATTAAAAAGTTTTTTTTTTTT-FeFeFeFe",
   "biofield_channels_hz": [
    1,
    38
   ],
   "biofield_amplitude": 16,
   "biofield_radius_cells": [
    12,
    3.8
   ],
   "energy": {
    "size": "Small",
    "store": 50,
    "rest_per_second": 0.0595,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [],
    "eats_creatures": [
     "Honeybee",
     "Moth",
     "Bar-headed goose",
     "Hare",
     "Hummingbird",
     "Monarch butterfly",
     "Flying fox",
     "Macaw",
     "Flying squirrel",
     "Alpine bumblebee"
    ],
    "bite_energy_if_eaten": 10.0,
    "dormant_when_empty": false
   },
   "role": "beta",
   "realm": "land",
   "commands": [
    "Search",
    "Stalk",
    "Take",
    "Attack"
   ],
   "commands_why": "Hunts along the branches and hauls its prey up."
  },
  {
   "name": "Anglerfish",
   "invented": false,
   "zone": "Liminal",
   "zone_code": "AT",
   "crossing": "deep dark, from Sea",
   "species_code": "AAACGC",
   "klass": "Seer",
   "skill": "Small lamp: let dinner come to it",
   "blind_letter": "T",
   "blind_spot": "barely swims",
   "verbs": [
    "Aim",
    "Signal",
    "Drift",
    "Trap",
    "Attack"
   ],
   "senses": [
    {
     "sense": "Flow",
     "focus": "close",
     "hz": 8
    },
    {
     "sense": "Dim light",
     "focus": "close",
     "hz": 8
    }
   ],
   "reproduction": "sexual",
   "offspring": 1000,
   "iron_per_end": 3,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Change",
    "pair": "AT",
    "acts_on": "Dim light",
    "kind": "sense",
    "methylated_block": "AGA(AT)C",
    "seconds_between_writes": 8.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Flock",
    "Rest",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "AT",
    "AAACGC",
    "GCGAGC",
    "GCGCTC",
    "GCGTAG",
    "GCGATT",
    "GCGGTT",
    "AGAGTC",
    "AGAATC",
    "AAAACT",
    "AAAACT",
    "ATTGCT",
    "TTTTTTTTTTTT"
   ],
   "strand": "ATAAACGCGCGAGCGCGCTCGCGTAGGCGATTGCGGTTAGAGTCAGAATCAAAACTAAAACTATTGCTTTTTTTTTTTTT",
   "strand_male": "ATAAACGCGCGAGCGCGCTCGCGTAGGCGATTGCGGTTAGAGTCAGAATCAAAACTAAAACTTTTTTT",
   "with_iron": "FeFeFe-ATAAACGCGCGAGCGCGCTCGCGTAGGCGATTGCGGTTAGAGTCAGAATCAAAACTAAAACTATTGCTTTTTTTTTTTTT-FeFeFe",
   "biofield_channels_hz": [
    1,
    26
   ],
   "biofield_amplitude": 12,
   "biofield_radius_cells": [
    12,
    9.6
   ],
   "energy": {
    "size": "Medium",
    "store": 100,
    "rest_per_second": 0.1,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [],
    "eats_creatures": [
     "Axolotl",
     "Mudskipper",
     "Siphonophore",
     "Green sea turtle",
     "Sea urchin",
     "Parrotfish",
     "Marine iguana"
    ],
    "bite_energy_if_eaten": 26.7,
    "dormant_when_empty": false
   },
   "role": "beta",
   "realm": "sea",
   "commands": [
    "Trap",
    "Attack"
   ],
   "commands_why": "A light, and then teeth."
  },
  {
   "name": "Ghost crab",
   "invented": false,
   "zone": "Liminal",
   "zone_code": "CA",
   "crossing": "shore, from Land",
   "species_code": "AAAGCG",
   "klass": "Seer",
   "skill": "Gone: be a hole in the sand before you look twice",
   "blind_letter": "T",
   "blind_spot": "stays near its hole",
   "verbs": [
    "Dodge",
    "Dig",
    "Run",
    "Seek",
    "Collect",
    "Take",
    "Put"
   ],
   "senses": [
    {
     "sense": "Vibration",
     "focus": "wide",
     "hz": 16
    },
    {
     "sense": "Color",
     "focus": "wide",
     "hz": 32
    }
   ],
   "reproduction": "sexual",
   "offspring": 1000,
   "iron_per_end": 2,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Edge",
    "pair": "CA",
    "acts_on": "Vibration",
    "kind": "sense",
    "methylated_block": "AGAG(CA)",
    "seconds_between_writes": 4.0
   },
   "can_host": [
    "Rhythm",
    "Branch",
    "Flock",
    "Edge",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "CA",
    "AAAGCG",
    "GCGAGG",
    "GCGGCG",
    "GCGTCA",
    "GCGATC",
    "GCGCAT",
    "GCGCCT",
    "GCGTTT",
    "AGAGCA",
    "AGAAAA",
    "AAAATT",
    "AAACTT",
    "ATTGCT",
    "TTTTTTTTTTTT"
   ],
   "strand": "CAAAAGCGGCGAGGGCGGCGGCGTCAGCGATCGCGCATGCGCCTGCGTTTAGAGCAAGAAAAAAAATTAAACTTATTGCTTTTTTTTTTTTT",
   "strand_male": "CAAAAGCGGCGAGGGCGGCGGCGTCAGCGATCGCGCATGCGCCTGCGTTTAGAGCAAGAAAAAAAATTAAACTTTTTTTT",
   "with_iron": "FeFe-CAAAAGCGGCGAGGGCGGCGGCGTCAGCGATCGCGCATGCGCCTGCGTTTAGAGCAAGAAAAAAAATTAAACTTATTGCTTTTTTTTTTTTT-FeFe",
   "biofield_channels_hz": [
    1,
    39
   ],
   "biofield_amplitude": 8,
   "biofield_radius_cells": [
    12,
    3.8
   ],
   "energy": {
    "size": "Tiny",
    "store": 25,
    "rest_per_second": 0.0354,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Remains",
     "Plankton"
    ],
    "eats_creatures": [],
    "bite_energy_if_eaten": 10.0,
    "dormant_when_empty": false
   },
   "role": "scavenger",
   "realm": "land",
   "commands": [
    "Search",
    "Collect",
    "Take",
    "Put"
   ],
   "commands_why": "Sifts sand and carries it out of its hole."
  },
  {
   "name": "Andean condor",
   "invented": false,
   "zone": "Liminal",
   "zone_code": "GT",
   "crossing": "thin air, from Air",
   "species_code": "TTTAAA",
   "klass": "Wanderer",
   "skill": "No wingbeat: cross a mountain range without one",
   "blind_letter": "CG",
   "blind_spot": "raises one young in two years",
   "verbs": [
    "Rise",
    "Scout",
    "Glide",
    "Seek",
    "Track",
    "Collect",
    "Take",
    "Put"
   ],
   "senses": [
    {
     "sense": "Color",
     "focus": "far",
     "hz": 32
    },
    {
     "sense": "Flow",
     "focus": "far",
     "hz": 16
    }
   ],
   "reproduction": "sexual",
   "offspring": 1,
   "iron_per_end": 5,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Drift",
    "pair": "TG",
    "acts_on": "Glide",
    "kind": "verb",
    "methylated_block": "GCG(TG)C",
    "seconds_between_writes": 2.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Edge",
    "Spiral",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "GT",
    "TTTAAA",
    "GCGTGT",
    "GCGAGA",
    "GCGTGC",
    "GCGATC",
    "GCGACA",
    "GCGCAT",
    "GCGCCT",
    "GCGTTT",
    "AGAAAG",
    "AGAGTG",
    "AAACTT",
    "AAAATT",
    "AAAAAA",
    "TTTTTTTTTTTT"
   ],
   "strand": "GTTTTAAAGCGTGTGCGAGAGCGTGCGCGATCGCGACAGCGCATGCGCCTGCGTTTAGAAAGAGAGTGAAACTTAAAATTAAAAAATTTTTTTTTTTT",
   "strand_male": "GTTTTAAAGCGTGTGCGAGAGCGTGCGCGATCGCGACAGCGCATGCGCCTGCGTTTAGAAAGAGAGTGAAACTTAAAATTTTTTTT",
   "with_iron": "FeFeFeFeFe-GTTTTAAAGCGTGTGCGAGAGCGTGCGCGATCGCGACAGCGCATGCGCCTGCGTTTAGAAAGAGAGTGAAACTTAAAATTAAAAAATTTTTTTTTTTT-FeFeFeFeFe",
   "biofield_channels_hz": [
    64,
    1
   ],
   "biofield_amplitude": 20,
   "biofield_radius_cells": [
    6.4,
    12
   ],
   "energy": {
    "size": "Medium",
    "store": 100,
    "rest_per_second": 0.1,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Remains",
     "Litter"
    ],
    "eats_creatures": [],
    "bite_energy_if_eaten": 16.0,
    "dormant_when_empty": false
   },
   "role": "scavenger",
   "realm": "air",
   "commands": [
    "Search",
    "Follow",
    "Collect",
    "Take",
    "Put"
   ],
   "commands_why": "Searches a whole mountain range, and follows other birds to food."
  },
  {
   "name": "Marine iguana",
   "invented": false,
   "zone": "Liminal",
   "zone_code": "CA",
   "crossing": "shore, from Land",
   "species_code": "CCCGAA",
   "klass": "Weaver",
   "skill": "Shrink: grow smaller when food is short, bones and all",
   "blind_letter": "T",
   "blind_spot": "useless when cold",
   "verbs": [
    "Flock",
    "Shed",
    "Dive",
    "Collect",
    "Take",
    "Put"
   ],
   "senses": [
    {
     "sense": "Warmth",
     "focus": "change",
     "hz": 2
    },
    {
     "sense": "Taste",
     "focus": "close",
     "hz": 4
    }
   ],
   "reproduction": "sexual",
   "offspring": 3,
   "iron_per_end": 4,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Flock",
    "pair": "CG",
    "acts_on": "Flock",
    "kind": "verb",
    "methylated_block": "GCG(CG)C",
    "seconds_between_writes": 32.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Flock",
    "Edge",
    "Spiral",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "CA",
    "CCCGAA",
    "GCGCGC",
    "GCGGCT",
    "GCGTAC",
    "GCGCAT",
    "GCGCCT",
    "GCGTTT",
    "AGATAT",
    "AGACAC",
    "AAAAAC",
    "AAAAAT",
    "AAAAAG",
    "TTTTTTTTTTTT"
   ],
   "strand": "CACCCGAAGCGCGCGCGGCTGCGTACGCGCATGCGCCTGCGTTTAGATATAGACACAAAAACAAAAATAAAAAGTTTTTTTTTTTT",
   "strand_male": "CACCCGAAGCGCGCGCGGCTGCGTACGCGCATGCGCCTGCGTTTAGATATAGACACAAAAACAAAAATTTTTTT",
   "with_iron": "FeFeFeFe-CACCCGAAGCGCGCGCGGCTGCGTACGCGCATGCGCCTGCGTTTAGATATAGACACAAAAACAAAAATAAAAAGTTTTTTTTTTTT-FeFeFeFe",
   "biofield_channels_hz": [
    22,
    33
   ],
   "biofield_amplitude": 16,
   "biofield_radius_cells": [
    6.7,
    5.5
   ],
   "energy": {
    "size": "Small",
    "store": 50,
    "rest_per_second": 0.0595,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Plankton"
    ],
    "eats_creatures": [],
    "bite_energy_if_eaten": 10.0,
    "dormant_when_empty": false
   },
   "role": "herbivore",
   "realm": "sea",
   "commands": [
    "Collect",
    "Take",
    "Put"
   ],
   "commands_why": "Dives for weed."
  },
  {
   "name": "Sloth",
   "invented": false,
   "zone": "Liminal",
   "zone_code": "CG",
   "crossing": "treetops, from Land",
   "species_code": "CCCAGA",
   "klass": "Weaver",
   "skill": "Small forest: carry moths and moss in its coat",
   "blind_letter": "T",
   "blind_spot": "very, very slow",
   "verbs": [
    "Cling",
    "Shelter",
    "Climb",
    "Collect",
    "Take",
    "Put"
   ],
   "senses": [
    {
     "sense": "Touch",
     "focus": "close",
     "hz": 2
    },
    {
     "sense": "Scent",
     "focus": "close",
     "hz": 2
    }
   ],
   "reproduction": "sexual",
   "offspring": 1,
   "iron_per_end": 4,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Edge",
    "pair": "CA",
    "acts_on": "Shelter",
    "kind": "verb",
    "methylated_block": "GCG(CA)G",
    "seconds_between_writes": 32.0
   },
   "can_host": [
    "Rhythm",
    "Ring",
    "Branch",
    "Edge",
    "Spiral",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "CG",
    "CCCAGA",
    "GCGCTA",
    "GCGCAG",
    "GCGTCC",
    "GCGCAT",
    "GCGCCT",
    "GCGTTT",
    "AGAGGC",
    "AGACCC",
    "AAAAAC",
    "AAAAAC",
    "AAAAAA",
    "TTTTTTTTTTTT"
   ],
   "strand": "CGCCCAGAGCGCTAGCGCAGGCGTCCGCGCATGCGCCTGCGTTTAGAGGCAGACCCAAAAACAAAAACAAAAAATTTTTTTTTTTT",
   "strand_male": "CGCCCAGAGCGCTAGCGCAGGCGTCCGCGCATGCGCCTGCGTTTAGAGGCAGACCCAAAAACAAAAACTTTTTT",
   "with_iron": "FeFeFeFe-CGCCCAGAGCGCTAGCGCAGGCGTCCGCGCATGCGCCTGCGTTTAGAGGCAGACCCAAAAACAAAAACAAAAAATTTTTTTTTTTT-FeFeFeFe",
   "biofield_channels_hz": [
    22,
    9
   ],
   "biofield_amplitude": 16,
   "biofield_radius_cells": [
    5.0,
    7.8
   ],
   "energy": {
    "size": "Medium",
    "store": 100,
    "rest_per_second": 0.1,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Grass and leaves",
     "Nectar"
    ],
    "eats_creatures": [],
    "bite_energy_if_eaten": 20.0,
    "dormant_when_empty": false
   },
   "role": "herbivore",
   "realm": "land",
   "commands": [
    "Collect",
    "Take",
    "Put"
   ],
   "commands_why": "Very slow, but it drops nothing."
  },
  {
   "name": "Flying squirrel",
   "invented": false,
   "zone": "Liminal",
   "zone_code": "CG",
   "crossing": "treetops, from Land",
   "species_code": "TTTCCC",
   "klass": "Wanderer",
   "skill": "Square of sky: turn a fall into a trip",
   "blind_letter": "AG",
   "blind_spot": "cannot fly up",
   "verbs": [
    "Glide",
    "Shelter",
    "Leap",
    "Seek",
    "Collect",
    "Take",
    "Put"
   ],
   "senses": [
    {
     "sense": "Dim light",
     "focus": "wide",
     "hz": 32
    },
    {
     "sense": "Touch",
     "focus": "close",
     "hz": 16
    }
   ],
   "reproduction": "sexual",
   "offspring": 3,
   "iron_per_end": 2,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Drift",
    "pair": "TG",
    "acts_on": "Glide",
    "kind": "verb",
    "methylated_block": "GCG(TG)C",
    "seconds_between_writes": 2.0
   },
   "can_host": [
    "Branch",
    "Edge",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "CG",
    "TTTCCC",
    "GCGTGC",
    "GCGCAG",
    "GCGTCT",
    "GCGATC",
    "GCGCAT",
    "GCGCCT",
    "GCGTTT",
    "AGAATA",
    "AGAGGC",
    "AAACTT",
    "AAAATT",
    "AAAAAG",
    "TTTTTTTTTTTT"
   ],
   "strand": "CGTTTCCCGCGTGCGCGCAGGCGTCTGCGATCGCGCATGCGCCTGCGTTTAGAATAAGAGGCAAACTTAAAATTAAAAAGTTTTTTTTTTTT",
   "strand_male": "CGTTTCCCGCGTGCGCGCAGGCGTCTGCGATCGCGCATGCGCCTGCGTTTAGAATAAGAGGCAAACTTAAAATTTTTTTT",
   "with_iron": "FeFe-CGTTTCCCGCGTGCGCGCAGGCGTCTGCGATCGCGCATGCGCCTGCGTTTAGAATAAGAGGCAAACTTAAAATTAAAAAGTTTTTTTTTTTT-FeFe",
   "biofield_channels_hz": [
    64,
    22
   ],
   "biofield_amplitude": 8,
   "biofield_radius_cells": [
    2.2,
    3.8
   ],
   "energy": {
    "size": "Small",
    "store": 50,
    "rest_per_second": 0.0595,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Nectar"
    ],
    "eats_creatures": [],
    "bite_energy_if_eaten": 20.0,
    "dormant_when_empty": false
   },
   "role": "herbivore",
   "realm": "land",
   "commands": [
    "Search",
    "Collect",
    "Take",
    "Put"
   ],
   "commands_why": "Collects nuts for the winter and finds them again."
  },
  {
   "name": "Alpine bumblebee",
   "invented": false,
   "zone": "Liminal",
   "zone_code": "GT",
   "crossing": "thin air, from Air",
   "species_code": "CCCGAG",
   "klass": "Weaver",
   "skill": "Thin air: fly where the air can hardly hold it",
   "blind_letter": "T",
   "blind_spot": "never far from its nest",
   "verbs": [
    "Pollinate",
    "Gauge",
    "Fly",
    "Seek",
    "Collect",
    "Take",
    "Attack",
    "Put"
   ],
   "senses": [
    {
     "sense": "Electric",
     "focus": "close",
     "hz": 32
    },
    {
     "sense": "Ultraviolet",
     "focus": "close",
     "hz": 32
    }
   ],
   "reproduction": "sexual",
   "offspring": 300,
   "iron_per_end": 2,
   "accepts_companion": false,
   "companion_permissions": null,
   "time_crystal": {
    "status": "proposal",
    "pattern": "Flock",
    "pair": "CG",
    "acts_on": "Pollinate",
    "kind": "verb",
    "methylated_block": "GCG(CG)G",
    "seconds_between_writes": 2.0
   },
   "can_host": [
    "Ring",
    "Branch",
    "Flock",
    "Edge",
    "Spiral",
    "Rest",
    "Drift",
    "Orbit",
    "Change"
   ],
   "blocks": [
    "GT",
    "CCCGAG",
    "GCGCGG",
    "GCGATG",
    "GCGTGA",
    "GCGATC",
    "GCGCAT",
    "GCGCCT",
    "GCGGTT",
    "GCGTTT",
    "AGATCC",
    "AGAACC",
    "AAACTT",
    "AAACTT",
    "ACAGGT",
    "TTTTTTTTTTTT"
   ],
   "strand": "GTCCCGAGGCGCGGGCGATGGCGTGAGCGATCGCGCATGCGCCTGCGGTTGCGTTTAGATCCAGAACCAAACTTAAACTTACAGGTTTTTTTTTTTTT",
   "strand_male": "GTCCCGAGGCGCGGGCGATGGCGTGAGCGATCGCGCATGCGCCTGCGGTTGCGTTTAGATCCAGAACCAAACTTAAACTTTTTTTT",
   "with_iron": "FeFe-GTCCCGAGGCGCGGGCGATGGCGTGAGCGATCGCGCATGCGCCTGCGGTTGCGTTTAGATCCAGAACCAAACTTAAACTTACAGGTTTTTTTTTTTTT-FeFe",
   "biofield_channels_hz": [
    22,
    35
   ],
   "biofield_amplitude": 8,
   "biofield_radius_cells": [
    7.5,
    6.0
   ],
   "energy": {
    "size": "Tiny",
    "store": 25,
    "rest_per_second": 0.0354,
    "makes_from_light": false,
    "light_per_second": 0,
    "eats_food": [
     "Nectar"
    ],
    "eats_creatures": [
     "Dandelion seed"
    ],
    "bite_energy_if_eaten": 10.0,
    "dormant_when_empty": false
   },
   "role": "herbivore",
   "realm": "air",
   "commands": [
    "Search",
    "Collect",
    "Take",
    "Attack",
    "Put"
   ],
   "commands_why": "Collects pollen from high places, and stings."
  }
 ],
 "companion_types": [
  {
   "type": "Person",
   "code": "AA",
   "status": "now",
   "blocks": "UU AACAGC GCGAAU AGAAAU AAAAAA GUGAAC"
  },
  {
   "type": "Animal",
   "code": "CC",
   "status": "now",
   "blocks": "UU CCACAG GCGAAU AGAAAC AAAAUU GUGAAG"
  },
  {
   "type": "Plant",
   "code": "GG",
   "status": "now",
   "blocks": "UU GGACAC AGAAAG AAAAAA GUGAAA"
  },
  {
   "type": "Microbe",
   "code": "UU",
   "status": "now",
   "blocks": "UU UUACGA AGAAAG AAAAAA GUGAAU"
  },
  {
   "type": "DNA antenna",
   "code": "AC",
   "status": "imagined",
   "blocks": "UU ACGACA GCGAAA GCGAAC AGAAAC AAAUUU GUGAAU"
  }
 ],
 "most_verbs": 12,
 "commands": [
  {
   "command": "Search",
   "gene": "GCGATC",
   "verb": "Seek",
   "does": "Looks for one kind of creature, item, material or place with its own senses, and remembers where it was.",
   "species": [
    "Octopus",
    "Elephant",
    "Wolf",
    "Honeybee",
    "Arctic tern",
    "Moth",
    "Axolotl",
    "Caribou",
    "Bat",
    "Crow",
    "Orca",
    "Great white shark",
    "Moray eel",
    "Hagfish",
    "Spider crab",
    "Tiger",
    "Brown bear",
    "Red fox",
    "Stoat",
    "Spotted hyena",
    "Burying beetle",
    "Golden eagle",
    "Great horned owl",
    "Peregrine falcon",
    "Dragonfly",
    "Griffon vulture",
    "Marabou stork",
    "Monarch butterfly",
    "Flying fox",
    "Macaw",
    "Comet hound",
    "Shade leviathan",
    "Ring eel",
    "Dust crab",
    "Wreck worm",
    "Crater hopper",
    "Giant squid",
    "Clouded leopard",
    "Ghost crab",
    "Andean condor",
    "Flying squirrel",
    "Alpine bumblebee"
   ]
  },
  {
   "command": "Stalk",
   "gene": "GCGACG",
   "verb": "Stalk",
   "does": "Creeps up on one creature with its biofield held low.",
   "species": [
    "Octopus",
    "Wolf",
    "Orca",
    "Great white shark",
    "Moray eel",
    "Barracuda",
    "Tiger",
    "Red fox",
    "Stoat",
    "Golden eagle",
    "Great horned owl",
    "Marabou stork",
    "Comet hound",
    "Shade leviathan",
    "Ring eel",
    "Saltwater crocodile",
    "Giant squid",
    "Clouded leopard"
   ]
  },
  {
   "command": "Follow",
   "gene": "GCGACA",
   "verb": "Track",
   "does": "Stays on the trail of one creature, a species or Daughter, without striking.",
   "species": [
    "Humpback whale",
    "Elephant",
    "Wolf",
    "Arctic tern",
    "Moth",
    "Caribou",
    "Bat",
    "Crow",
    "Bar-headed goose",
    "Orca",
    "Manatee",
    "Tiger",
    "Brown bear",
    "Red fox",
    "Stoat",
    "Spotted hyena",
    "Bison",
    "Kangaroo",
    "Peregrine falcon",
    "Dragonfly",
    "Griffon vulture",
    "Macaw",
    "Comet hound",
    "Ring eel",
    "Andean condor"
   ]
  },
  {
   "command": "Trap",
   "gene": "GCGATT",
   "verb": "Trap",
   "does": "Holds fast whatever comes close: a web, a net, a lure or a ring of its own kind.",
   "species": [
    "Octopus",
    "Coral",
    "Humpback whale",
    "Fungal network",
    "Siphonophore",
    "Orca",
    "Dragonfly",
    "Shade leviathan",
    "Spark spider",
    "Halo jelly",
    "Anglerfish"
   ]
  },
  {
   "command": "Collect",
   "gene": "GCGCAT",
   "verb": "Collect",
   "does": "Gathers a material or an item from its source, as much as it can carry.",
   "species": [
    "Octopus",
    "Humpback whale",
    "Elephant",
    "Honeybee",
    "Sail-ray",
    "Mudskipper",
    "Caribou",
    "Crow",
    "Hagfish",
    "Spider crab",
    "Green sea turtle",
    "Manatee",
    "Sea urchin",
    "Parrotfish",
    "Brown bear",
    "Red fox",
    "Spotted hyena",
    "Burying beetle",
    "Hare",
    "Giant tortoise",
    "Bison",
    "Kangaroo",
    "Golden eagle",
    "Griffon vulture",
    "Marabou stork",
    "Hummingbird",
    "Flying fox",
    "Macaw",
    "Spark spider",
    "Dust crab",
    "Wreck worm",
    "Glass beetle",
    "Ghost crab",
    "Andean condor",
    "Marine iguana",
    "Sloth",
    "Flying squirrel",
    "Alpine bumblebee"
   ]
  },
  {
   "command": "Take",
   "gene": "GCGCCT",
   "verb": "Take",
   "does": "Picks up one thing that lies there, or takes it from another that lets it.",
   "species": [
    "Octopus",
    "Humpback whale",
    "Elephant",
    "Wolf",
    "Honeybee",
    "Arctic tern",
    "Sail-ray",
    "Moth",
    "Mudskipper",
    "Caribou",
    "Bat",
    "Crow",
    "Orca",
    "Hagfish",
    "Spider crab",
    "Green sea turtle",
    "Manatee",
    "Sea urchin",
    "Parrotfish",
    "Tiger",
    "Brown bear",
    "Red fox",
    "Stoat",
    "Spotted hyena",
    "Burying beetle",
    "Hare",
    "Giant tortoise",
    "Bison",
    "Kangaroo",
    "Golden eagle",
    "Great horned owl",
    "Peregrine falcon",
    "Dragonfly",
    "Griffon vulture",
    "Marabou stork",
    "Hummingbird",
    "Flying fox",
    "Macaw",
    "Comet hound",
    "Spark spider",
    "Dust crab",
    "Wreck worm",
    "Glass beetle",
    "Saltwater crocodile",
    "Giant squid",
    "Clouded leopard",
    "Ghost crab",
    "Andean condor",
    "Marine iguana",
    "Sloth",
    "Flying squirrel",
    "Alpine bumblebee"
   ]
  },
  {
   "command": "Attack",
   "gene": "GCGGTT",
   "verb": "Attack",
   "does": "Strikes a creature that is within reach. It does not travel for it.",
   "species": [
    "Octopus",
    "Elephant",
    "Wolf",
    "Honeybee",
    "Arctic tern",
    "Axolotl",
    "Mantis shrimp",
    "Bat",
    "Crow",
    "Bar-headed goose",
    "Siphonophore",
    "Orca",
    "Great white shark",
    "Moray eel",
    "Barracuda",
    "Tiger",
    "Brown bear",
    "Red fox",
    "Stoat",
    "Spotted hyena",
    "Bison",
    "Kangaroo",
    "Golden eagle",
    "Great horned owl",
    "Peregrine falcon",
    "Dragonfly",
    "Hummingbird",
    "Comet hound",
    "Shade leviathan",
    "Ring eel",
    "Spark spider",
    "Saltwater crocodile",
    "Giant squid",
    "Clouded leopard",
    "Anglerfish",
    "Alpine bumblebee"
   ]
  },
  {
   "command": "Charge",
   "gene": "GCGTTG",
   "verb": "Charge",
   "does": "Runs, dives or swims straight at a creature, faster than it can go for long.",
   "species": [
    "Humpback whale",
    "Elephant",
    "Wolf",
    "Caribou",
    "Bar-headed goose",
    "Orca",
    "Great white shark",
    "Barracuda",
    "Tiger",
    "Brown bear",
    "Spotted hyena",
    "Bison",
    "Golden eagle",
    "Peregrine falcon",
    "Hummingbird",
    "Comet hound",
    "Shade leviathan",
    "Saltwater crocodile"
   ]
  },
  {
   "command": "Put",
   "gene": "GCGTTT",
   "verb": "Put",
   "does": "Lays down what it carries, at a place or before another creature.",
   "species": [
    "Octopus",
    "Humpback whale",
    "Elephant",
    "Wolf",
    "Honeybee",
    "Arctic tern",
    "Sail-ray",
    "Moth",
    "Mudskipper",
    "Caribou",
    "Crow",
    "Orca",
    "Hagfish",
    "Spider crab",
    "Green sea turtle",
    "Manatee",
    "Sea urchin",
    "Parrotfish",
    "Brown bear",
    "Red fox",
    "Stoat",
    "Spotted hyena",
    "Burying beetle",
    "Hare",
    "Giant tortoise",
    "Bison",
    "Kangaroo",
    "Golden eagle",
    "Great horned owl",
    "Griffon vulture",
    "Marabou stork",
    "Hummingbird",
    "Flying fox",
    "Macaw",
    "Comet hound",
    "Spark spider",
    "Dust crab",
    "Wreck worm",
    "Glass beetle",
    "Ghost crab",
    "Andean condor",
    "Marine iguana",
    "Sloth",
    "Flying squirrel",
    "Alpine bumblebee"
   ]
  }
 ],
 "roles": {
  "alpha": [
   "Wolf",
   "Orca",
   "Great white shark",
   "Tiger",
   "Brown bear",
   "Golden eagle",
   "Great horned owl",
   "Comet hound",
   "Shade leviathan",
   "Saltwater crocodile",
   "Giant squid"
  ],
  "beta": [
   "Octopus",
   "Arctic tern",
   "Bat",
   "Moray eel",
   "Barracuda",
   "Red fox",
   "Stoat",
   "Peregrine falcon",
   "Dragonfly",
   "Ring eel",
   "Spark spider",
   "Clouded leopard",
   "Anglerfish"
  ],
  "scavenger": [
   "Mantis shrimp",
   "Crow",
   "Hagfish",
   "Spider crab",
   "Spotted hyena",
   "Burying beetle",
   "Griffon vulture",
   "Marabou stork",
   "Dust crab",
   "Wreck worm",
   "Ghost crab",
   "Andean condor"
  ],
  "herbivore": [
   "Humpback whale",
   "Elephant",
   "Honeybee",
   "Tardigrade",
   "Sail-ray",
   "Moth",
   "Axolotl",
   "Mudskipper",
   "Caribou",
   "Bar-headed goose",
   "Siphonophore",
   "Green sea turtle",
   "Manatee",
   "Sea urchin",
   "Parrotfish",
   "Hare",
   "Giant tortoise",
   "Bison",
   "Kangaroo",
   "Hummingbird",
   "Monarch butterfly",
   "Flying fox",
   "Macaw",
   "Crater hopper",
   "Regolith snail",
   "Glass beetle",
   "Halo jelly",
   "Marine iguana",
   "Sloth",
   "Flying squirrel",
   "Alpine bumblebee"
  ],
  "foundation": [
   "Coral",
   "Oak",
   "Dandelion seed",
   "Lichen",
   "Giant kelp",
   "Fungal network",
   "Star lily",
   "Deinococcus"
  ]
 }
};
const WORLD = {
 "status": "proposal: AG set the concepts, these numbers are first values",
 "name": "Astral Gal",
 "grid": {
  "x": 64,
  "y": 64,
  "depth_levels": 24,
  "depth_direction": "8 is the top of the map, 31 is the bottom",
  "depth_level_range": [
   8,
   31
  ],
  "applies_to": "Sea, Land, Air and the four crossings on the map"
 },
 "depth_levels": {
  "Thin air": [
   8,
   9
  ],
  "Air": [
   10,
   15
  ],
  "Air over sea": [
   16,
   16
  ],
  "Treetops over land": [
   16,
   16
  ],
  "Land": [
   17,
   18
  ],
  "Shore": [
   17,
   18
  ],
  "Sea": [
   17,
   29
  ],
  "Deep dark": [
   30,
   31
  ]
 },
 "zone_codes": {
  "Space": "TT",
  "Thin air": "GT/TG",
  "Air": "GG",
  "Treetops": "CG/GC",
  "Land": "CC",
  "Shore": "AC/CA",
  "Sea": "AA",
  "Deep dark": "AT/TA"
 },
 "shore_width_cells": 2,
 "rock": "levels 19-31 under land, solid",
 "tick_seconds": 0.015625,
 "channels_hz": [
  1,
  64
 ],
 "attenuation": {
  "formula": "A(d)=A0*exp(-sum(d_i/L_i)); L=base*sqrt(8/f)",
  "base_cells": {
   "Space": 16,
   "Thin air": 12,
   "Air": 8,
   "Treetops": 6,
   "Land": 4,
   "Shore": 8,
   "Sea": 12,
   "Deep dark": 14,
   "Sleep": 10,
   "Dreams": 10,
   "Rock": 2
  },
  "heard_at_or_above": 1
 },
 "biofield": {
  "channels": "species code read as two 3-letter values, plus one each",
  "amplitude": "4 * iron per end",
  "reach_factor": 0.5,
  "max_cells": 12,
  "nonliving": {
   "channel_hz": 1,
   "amplitude": 2
  }
 },
 "receive_rule": "a sense hears channels from 1 Hz up to its own sampling rate",
 "daughter": {
  "projection": {
   "min": 1,
   "max": 64,
   "start": 12,
   "unit": "cells at 8 Hz in Air",
   "amplitude": "exp(projection/8)"
  },
  "speed": {
   "min": 1,
   "max": 8,
   "start": 2,
   "unit": "cells per second"
  },
  "channels": {
   "min": 1,
   "max": 64,
   "start": 4,
   "unit": "channels at once"
  },
  "skill": {
   "min": 1,
   "max": 10,
   "start": 1
  },
  "follow_chance": "skill/(skill + iron per end)",
  "companion": {
   "accepts": "TGTGCT",
   "held_by": "Daughter herself, not the body she is in; the bond stays through every body, zone, place and world, and through a body's death",
   "at_start": {
    "type": "Person",
    "who": "the person at the simulator",
    "strand": "UU AACUAU GCGAAU AGAAAC AGAAAU AAACUU AAAAAA GUGAAG GUGAAC"
   },
   "max_companions": 1,
   "voice": {
    "both_ways": true,
    "when": "at any time, also while she is asleep, in a Liminal space, or in the middle of a plan",
    "delay_seconds": 0,
    "is_a_signal": false,
    "note": "passes along the third strand: uses no channel, loses no strength, cannot collide, costs no energy, and creatures cannot hear it",
    "companion_to_her": "speech becomes text and is added to her prompt, marked as from her companion; typing does the same",
    "mid_plan": "she finishes the step she is on, reads it, then keeps, changes or drops the rest of her plan",
    "her_to_companion": "a step called say, open to her at any time; played on the speakers and shown as text"
   },
   "her_requests": {
    "get_information": "allowed, the companion reports back",
    "control_physical": "she asks first",
    "show_information": "free",
    "may_refuse": true
   },
   "private": "the page and her prompt hold only the game part, never the measured letters"
  },
  "retina": {
   "min": 1,
   "max": 64,
   "start": 28,
   "unit": "8 dots across, and as many down; so 8 to 512, and 224 at the start"
  },
  "vision": {
   "min": 1,
   "max": 64,
   "start": 16,
   "unit": "cells she sees in full detail",
   "beyond": "dots merge into square blocks, block side = 2^floor(log2(distance/vision)) dots, each block one average brightness; so 2 dots from twice the distance, 4 from four times"
  },
  "attributes_order": [
   "projection",
   "speed",
   "channels",
   "skill",
   "retina",
   "vision"
  ],
  "genome": {
   "strand": "GACAGT GACAAC GACAAT GACAAA GACCGT GACATT TGTGCT",
   "rule": "GAC + 3 letters for each attribute in attributes_order, value = the three letters read in base 4, plus 1; then one block for each gene she has, in the order of their codes; then her companion section",
   "no_zone_or_species": "she takes those from the body she is in",
   "retina_and_vision": "stay hers in every body, and do not mutate",
   "addendum": {
    "asked_for": "update the genome addendum with all the new genes",
    "genes": [
     {
      "number": 1,
      "gene": "Astral Spirit Mother",
      "block": "ATGAAA",
      "changes_attribute": null
     },
     {
      "number": 2,
      "gene": "Whale Song",
      "block": "ATGAAC",
      "changes_attribute": {
       "attribute": "projection",
       "block_from": "GACAGT",
       "block_to": "GACCAC",
       "value_from": 12,
       "value_to": 18
      }
     },
     {
      "number": 3,
      "gene": "Octopus Hands",
      "block": "ATGAAG",
      "changes_attribute": null
     },
     {
      "number": 4,
      "gene": "Kelp Light",
      "block": "ATGAAT",
      "changes_attribute": null
     },
     {
      "number": 5,
      "gene": "Mantis Eye",
      "block": "ATGACA",
      "changes_attribute": {
       "attribute": "retina",
       "block_from": "GACCGT",
       "block_to": "GACGAT",
       "value_from": 28,
       "value_to": 36
      }
     },
     {
      "number": 6,
      "gene": "Elephant Memory",
      "block": "ATGACC",
      "changes_attribute": null
     },
     {
      "number": 7,
      "gene": "Wolf Pack",
      "block": "ATGACG",
      "changes_attribute": null
     },
     {
      "number": 8,
      "gene": "Oak Patience",
      "block": "ATGACT",
      "changes_attribute": null
     },
     {
      "number": 9,
      "gene": "Root Network",
      "block": "ATGAGA",
      "changes_attribute": null
     },
     {
      "number": 10,
      "gene": "Bee Hands",
      "block": "ATGAGC",
      "changes_attribute": null
     },
     {
      "number": 11,
      "gene": "Tern Compass",
      "block": "ATGAGG",
      "changes_attribute": null
     },
     {
      "number": 12,
      "gene": "Bat Echo",
      "block": "ATGAGT",
      "changes_attribute": {
       "attribute": "vision",
       "block_from": "GACATT",
       "block_to": "GACCCT",
       "value_from": 16,
       "value_to": 24
      }
     },
     {
      "number": 13,
      "gene": "Crow Words",
      "block": "ATGATA",
      "changes_attribute": {
       "attribute": "channels",
       "block_from": "GACAAT",
       "block_to": "GACACT",
       "value_from": 4,
       "value_to": 8
      }
     },
     {
      "number": 14,
      "gene": "Goose Height",
      "block": "ATGATC",
      "changes_attribute": {
       "attribute": "speed",
       "block_from": "GACAAC",
       "block_to": "GACAAG",
       "value_from": 2,
       "value_to": 3
      }
     },
     {
      "number": 15,
      "gene": "Sail-ray Wind",
      "block": "ATGATG",
      "changes_attribute": null
     },
     {
      "number": 16,
      "gene": "Tardigrade Sleep",
      "block": "ATGATT",
      "changes_attribute": null
     },
     {
      "number": 17,
      "gene": "Star Lily Turn",
      "block": "ATGCAA",
      "changes_attribute": null
     },
     {
      "number": 18,
      "gene": "Axolotl Mend",
      "block": "ATGCAC",
      "changes_attribute": null
     },
     {
      "number": 19,
      "gene": "Siphonophore Thread",
      "block": "ATGCAG",
      "changes_attribute": null
     },
     {
      "number": 20,
      "gene": "Reader's Bone",
      "block": "ATGCAT",
      "changes_attribute": {
       "attribute": "skill",
       "block_from": "GACAAA",
       "block_to": "GACAAC",
       "value_from": 1,
       "value_to": 2
      }
     },
     {
      "number": 21,
      "gene": "Crow Count",
      "block": "ATGCCA",
      "changes_attribute": null
     },
     {
      "number": 22,
      "gene": "Bee Hour",
      "block": "ATGCCC",
      "changes_attribute": null
     },
     {
      "number": 23,
      "gene": "Octopus Second Thought",
      "block": "ATGCCG",
      "changes_attribute": null
     },
     {
      "number": 24,
      "gene": "Whale Years",
      "block": "ATGCCT",
      "changes_attribute": null
     },
     {
      "number": 25,
      "gene": "Wolf Faces",
      "block": "ATGCGA",
      "changes_attribute": null
     },
     {
      "number": 26,
      "gene": "Oak Rings",
      "block": "ATGCGC",
      "changes_attribute": null
     },
     {
      "number": 27,
      "gene": "Root Threads",
      "block": "ATGCGG",
      "changes_attribute": null
     },
     {
      "number": 28,
      "gene": "Moth Dream",
      "block": "ATGCGT",
      "changes_attribute": null
     },
     {
      "number": 29,
      "gene": "Ember Eye",
      "block": "ATGCTA",
      "changes_attribute": null
     },
     {
      "number": 30,
      "gene": "Leaf Eye",
      "block": "ATGCTC",
      "changes_attribute": null
     },
     {
      "number": 31,
      "gene": "Tide Eye",
      "block": "ATGCTG",
      "changes_attribute": null
     },
     {
      "number": 32,
      "gene": "Haze Eye",
      "block": "ATGCTT",
      "changes_attribute": null
     },
     {
      "number": 33,
      "gene": "Warmth Eye",
      "block": "ATGGAA",
      "changes_attribute": null
     },
     {
      "number": 34,
      "gene": "Petal Eye",
      "block": "ATGGAC",
      "changes_attribute": null
     },
     {
      "number": 35,
      "gene": "Bone Eye",
      "block": "ATGGAG",
      "changes_attribute": null
     },
     {
      "number": 36,
      "gene": "First Light Eye",
      "block": "ATGGAT",
      "changes_attribute": null
     },
     {
      "number": 37,
      "gene": "Long Eye",
      "block": "ATGGCA",
      "changes_attribute": null
     },
     {
      "number": 38,
      "gene": "Star Heart Eye",
      "block": "ATGGCC",
      "changes_attribute": null
     },
     {
      "number": 39,
      "gene": "Bear's Nose",
      "block": "ATGGCG",
      "changes_attribute": null
     },
     {
      "number": 40,
      "gene": "Wish Tongue",
      "block": "ATGGCT",
      "changes_attribute": null
     },
     {
      "number": 41,
      "gene": "Making Hand",
      "block": "ATGGGA",
      "changes_attribute": null
     },
     {
      "number": 42,
      "gene": "Answering World",
      "block": "ATGGGC",
      "changes_attribute": null
     },
     {
      "number": 43,
      "gene": "First Spark",
      "block": "ATGGGG",
      "changes_attribute": null
     },
     {
      "number": 44,
      "gene": "Shaping Hand",
      "block": "ATGGGT",
      "changes_attribute": null
     },
     {
      "number": 45,
      "gene": "Matter Sense",
      "block": "ATGGTA",
      "changes_attribute": null
     },
     {
      "number": 46,
      "gene": "Living Verb",
      "block": "ATGGTC",
      "changes_attribute": null
     },
     {
      "number": 47,
      "gene": "True Name",
      "block": "ATGGTG",
      "changes_attribute": null
     },
     {
      "number": 48,
      "gene": "First Downbeat",
      "block": "ATGGTT",
      "changes_attribute": null
     },
     {
      "number": 49,
      "gene": "Thunder Hands",
      "block": "ATGTAA",
      "changes_attribute": null,
      "copies": 5
     },
     {
      "number": 50,
      "gene": "Heartbeat Palm",
      "block": "ATGTAC",
      "changes_attribute": null,
      "copies": 5
     },
     {
      "number": 51,
      "gene": "Deep Walker",
      "block": "ATGTAG",
      "changes_attribute": null,
      "copies": 5
     },
     {
      "number": 52,
      "gene": "Low Current",
      "block": "ATGTAT",
      "changes_attribute": null,
      "copies": 5
     },
     {
      "number": 53,
      "gene": "Front Song",
      "block": "ATGTCA",
      "changes_attribute": null,
      "copies": 5
     },
     {
      "number": 54,
      "gene": "Second Song",
      "block": "ATGTCC",
      "changes_attribute": null,
      "copies": 5
     },
     {
      "number": 55,
      "gene": "Six Small Roads",
      "block": "ATGTCG",
      "changes_attribute": null,
      "copies": 5
     },
     {
      "number": 56,
      "gene": "Lightning String",
      "block": "ATGTCT",
      "changes_attribute": null,
      "copies": 5
     },
     {
      "number": 57,
      "gene": "Bird Breath",
      "block": "ATGTGA",
      "changes_attribute": null,
      "copies": 5
     },
     {
      "number": 58,
      "gene": "Night Reed",
      "block": "ATGTGC",
      "changes_attribute": null,
      "copies": 5
     },
     {
      "number": 59,
      "gene": "Morning Brass",
      "block": "ATGTGG",
      "changes_attribute": null,
      "copies": 5
     },
     {
      "number": 60,
      "gene": "Long Slide",
      "block": "ATGTGT",
      "changes_attribute": null,
      "copies": 5
     }
    ],
    "strand_with_all": "GACCAC GACAAG GACACT GACAAC GACGAT GACCCT ATGAAA ATGAAC ATGAAG ATGAAT ATGACA ATGACC ATGACG ATGACT ATGAGA ATGAGC ATGAGG ATGAGT ATGATA ATGATC ATGATG ATGATT ATGCAA ATGCAC ATGCAG ATGCAT ATGCCA ATGCCC ATGCCG ATGCCT ATGCGA ATGCGC ATGCGG ATGCGT ATGCTA ATGCTC ATGCTG ATGCTT ATGGAA ATGGAC ATGGAG ATGGAT ATGGCA ATGGCC ATGGCG ATGGCT ATGGGA ATGGGC ATGGGG ATGGGT ATGGTA ATGGTC ATGGTG ATGGTT ATGTAA ATGTAC ATGTAG ATGTAT ATGTCA ATGTCC ATGTCG ATGTCT ATGTGA ATGTGC ATGTGG ATGTGT TGTGCT",
    "letters_at_start": 42,
    "letters_with_all": 402,
    "codes_left": 4,
    "live": "her genome is written with the blocks of the genes she has now; a new gene goes in the moment she gets it",
    "strand_with_every_copy": "GACCAC GACAAG GACACT GACAAC GACGAT GACCCT ATGAAA ATGAAC ATGAAG ATGAAT ATGACA ATGACC ATGACG ATGACT ATGAGA ATGAGC ATGAGG ATGAGT ATGATA ATGATC ATGATG ATGATT ATGCAA ATGCAC ATGCAG ATGCAT ATGCCA ATGCCC ATGCCG ATGCCT ATGCGA ATGCGC ATGCGG ATGCGT ATGCTA ATGCTC ATGCTG ATGCTT ATGGAA ATGGAC ATGGAG ATGGAT ATGGCA ATGGCC ATGGCG ATGGCT ATGGGA ATGGGC ATGGGG ATGGGT ATGGTA ATGGTC ATGGTG ATGGTT ATGTAA ATGTAA ATGTAA ATGTAA ATGTAA ATGTAC ATGTAC ATGTAC ATGTAC ATGTAC ATGTAG ATGTAG ATGTAG ATGTAG ATGTAG ATGTAT ATGTAT ATGTAT ATGTAT ATGTAT ATGTCA ATGTCA ATGTCA ATGTCA ATGTCA ATGTCC ATGTCC ATGTCC ATGTCC ATGTCC ATGTCG ATGTCG ATGTCG ATGTCG ATGTCG ATGTCT ATGTCT ATGTCT ATGTCT ATGTCT ATGTGA ATGTGA ATGTGA ATGTGA ATGTGA ATGTGC ATGTGC ATGTGC ATGTGC ATGTGC ATGTGG ATGTGG ATGTGG ATGTGG ATGTGG ATGTGT ATGTGT ATGTGT ATGTGT ATGTGT TGTGCT",
    "letters_with_every_copy": 690,
    "copies": "a music gene can be there 1 to 5 times side by side; the number of copies is her level on that instrument"
   }
  },
  "astral_spirit_mother": {
   "name": "Astral Spirit Mother",
   "block": "ATGAAA",
   "rule": "marker ATG + 3 letters that name the gene; AAA is this one. See progress.json for all 20",
   "gained_when": "she first hears her father's voice: the first time her companion speaks to her aloud over the voice link; typing does not count, except in a browser that has no microphone",
   "place": "after her attributes, before her companion section",
   "strand_after": "GACAGT GACAAC GACAAT GACAAA GACCGT GACATT ATGAAA TGTGCT",
   "permanent": true,
   "cannot": "mutate, be methylated, or pass to the offspring of a body she is in",
   "lets_her": "refine building materials",
   "record": [
    "world time",
    "place"
   ]
  },
  "own_actions": {
   "Gather": {
    "asked_for": "a way to collect items from the animals and trees; she had no native action for it",
    "hers": "she always has it, as herself and in any body; it is not a verb in a strand and needs no letters",
    "works_on": [
     "any of the 75 species: entities.json, origins.from_species",
     "trees and other plants on the map: Treetops cells, grass, nectar, plankton",
     "every other source in entities.json: 'origin' with way 'collected', and the patches of random materials"
    ],
    "not_for": "things that already lie on the map; she takes those with Take",
    "reach_cells": 1.5,
    "free_place": "not needed: her inventory has no limit",
    "choose": "if a source gives more than one item she names the one she wants",
    "fundamental": {
     "seconds": 10,
     "energy": 3,
     "gives": 1,
     "then": "that map gives no more of that fundamental by gathering for 600 seconds, whichever source she uses"
    },
    "material": {
     "seconds": 5,
     "energy": 2,
     "gives": 1,
     "from_a_cell": "4 portions, then none for 300 seconds",
     "from_a_patch": "6 portions, then it is gone",
     "from_a_creature": "4 portions, then none from that creature for 300 seconds"
    },
    "energy_from": "the body she is in, or her own store as herself",
    "the_creature": "holds still until she is done and loses nothing: no iron, no energy; a creature that is fleeing or hunting will not hold still, and she has to wait",
    "stops_if": "she moves, is struck, or the creature dies; nothing is gained and only the energy used so far is spent",
    "own_body": "in a body she can gather from the body she is in",
    "button": "shown only when something in reach can be gathered, naming the item, such as 'Gather Pollen'; key F",
    "replaces": "'grind' and 'work at the source' in the earlier rules; same numbers",
    "tools": {
     "needed": "none, for anything",
     "Blade": "while she carries one, gathering Wood, Fiber or Resin gives 3 portions each time instead of 1, and wears the Blade by 1 use"
    }
   },
   "Look for": {
    "why": "AG and Daughter were struggling to find a Blade; its hum reaches about 5 cells on Land",
    "does": "she names one item; after 5 seconds of standing still she knows the general direction and how far the nearest one is, lying on the map or in a source, or that there is none on this map",
    "seconds": 5,
    "energy": 2,
    "again_after_seconds": 10,
    "says": "by speaking_of_places, from where she stands",
    "hers": "always, as herself and in any body",
    "compass_is_better": "it keeps pointing for 120 seconds while she walks"
   },
   "Turn": {
    "asked_for": "let her turn left and right, with keys",
    "keys": {
     "left": [
      "ArrowLeft",
      "J"
     ],
     "right": [
      "ArrowRight",
      "L"
     ]
    },
    "does": "turns the way she faces, standing or moving; the arrow on the map and her view turn with it",
    "energy": 0,
    "seconds": 0
   },
   "Jump": {
    "asked_for": "let her jump, with a key",
    "key": "Space",
    "step": {
     "do": "jump",
     "toward": [
      "dx",
      "dy"
     ]
    },
    "hers": "always, as herself and in any body",
    "where": "decided by the cell she is in: on Land, Shore and Treetops she always comes down again; in water and air it is one stroke up",
    "rise_levels": 1,
    "seconds": 0.8,
    "forward_cells": {
     "standing": 0,
     "moving": 2,
     "if_no_room": [
      1.5,
      1
     ]
    },
    "direction": "the way she is moving when it starts",
    "clears": "one placed block, one step of rock one level high, or a trap",
    "lands": "on the far side, or on top if that is where the two cells end; if there is no free cell to land in she goes straight up and down",
    "in_the_air": "traps cannot catch her and strikes from the ground miss; the wind and flying hunters still reach her",
    "energy": "1 as herself, 1% of the store in a body",
    "again_after_seconds": "1, counted from landing",
    "needs": "more energy than it costs; under a quarter of the store she cannot jump",
    "in_water_or_air": "one stroke up, 1 level, at the same cost",
    "orbit": "none",
    "liminal": "none",
    "not": "the verb Leap, which stays a dash of the bodies that have it",
    "while_gathering": "stops the gathering, as any move does"
   },
   "Use or collect": {
    "asked_for": "use the item in her hand, or collect, with a key",
    "key": "F",
    "order": [
     "use the item in her hand; a book is read",
     "collect, if her hand is empty or the item has no use"
    ],
    "two_actions": "an item with several actions uses its first; the others stay on its card",
    "asks_first": "an action that takes her to another place or world, or uses the item's last use, asks once: press F again within 3 seconds",
    "material_in_hand": "is placed as a block in the cell in front of her",
    "nothing": "with an empty hand and nothing in reach she says so",
    "button": "one button that names what F will do now, such as 'Gather Wood' or 'Use Lantern'",
    "always_collect": "Shift+F",
    "why": "water, rock or air is nearly always in reach, so collecting first would leave the item unused"
   },
   "Walk": {
    "keys": {
     "forward": [
      "W",
      "ArrowUp"
     ],
     "back": [
      "S",
      "ArrowDown"
     ]
    },
    "map_cell_by_keyboard": "Shift with the arrows"
   },
   "as_built": "live since 2026-12-26, 20:05 UTC",
   "Look up": {
    "asked_for": "let her reference the documentation of the app to figure out recipes and genes",
    "step": {
     "do": "look up",
     "about": "a name or a few words"
    },
    "hers": "always, as herself, in any body and in every place, for her own plans, her companion's requests and goals",
    "searches": "the game's own catalog",
    "finds": {
     "thing": "what it does, and how to get or make it, down to the parts that cannot be made; for a material also what refining needs",
     "gene": "what it does, how to get it, and how far she is",
     "species": "where it lives, what it eats, its commands and what it gives when she gathers from it",
     "food": "where it is found and what it does to the eater",
     "place": "what kind of place it is and how to get there"
    },
    "seconds": 0,
    "energy": 0,
    "does_not_tell": "where anything lies on this map, or what she has forgotten: it is a book of rules, not a map, so she still has to search with her senses or Look for",
    "unknown": "if nothing fits, it gives the nearest names",
    "limits": "none on how often within a plan's steps; it uses no Claude usage of its own"
   }
  },
  "speaking_of_places": {
   "asked_for": "her voice gives no coordinate values, only the general location from the start, such as SSW",
   "applies_to": "everything she says, aloud and in text; never cell numbers, levels, heights or address numbers",
   "form": "[how far] [direction] of where we started, and the kind of place; for example 'a short walk south-southwest of where we started, by the trees'",
   "start": "where she was when the world began; on any other map, the cell where she first arrived, called 'where we came in'",
   "direction": "16 compass points from start to the thing, north is the top of the map; said in full aloud (south-southwest), short in text (SSW)",
   "how_far_cells": {
    "right here": [
     0,
     4
    ],
    "close by": [
     4,
     12
    ],
    "a short walk": [
     12,
     24
    ],
    "far": [
     24,
     91
    ]
   },
   "directly_under_or_over": "when it is within 4 cells across but not at the same depth, say above or below",
   "depth": "by place, not number: in the treetops, on the ground, near the surface, in the deep",
   "from_her": "she may use the same words from where she stands ('close by, to the west') when giving directions to walk now",
   "space": "which body, and near the surface, in low orbit, in high orbit",
   "liminal": "near where we came in, or a long way in",
   "names": "a named place is said by its name first",
   "her_model": "still gets the numbers for planning, with an instruction never to say them; the page also replaces any it says by mistake"
  },
  "genes": {
   "file": "/mnt/project-files/game/progress/progress.json",
   "count": 47,
   "at_start": 0,
   "strand_with_all_genes": "GACCAC GACAAG GACACT GACAAC GACGAT GACCCT ATGAAA ATGAAC ATGAAG ATGAAT ATGACA ATGACC ATGACG ATGACT ATGAGA ATGAGC ATGAGG ATGAGT ATGATA ATGATC ATGATG ATGATT ATGCAA ATGCAC ATGCAG ATGCAT ATGCCA ATGCCC ATGCCG ATGCCT ATGCGA ATGCGC ATGCGG ATGCGT ATGCTA ATGCTC ATGCTG ATGCTT ATGGAA ATGGAC ATGGAG ATGGAT ATGGCA ATGGCC ATGGCG ATGGCT ATGGGA ATGGGC ATGGGG ATGGGT ATGGTA ATGGTC ATGGTG TGTGCT"
  },
  "memory": {
   "asked_for": "a memory file with basic info on things she has seen and where they are; 8 short-term items that stay 10 minutes and then move to a long-term memory of 32; when that is full she may delete one to add one; genes that upgrade it",
   "file": "one JSON record, 'memory', kept with her other saved state in the page; {short: [items], long: [items], forgotten: count}; the companion can open it as a panel, and nobody else sees it",
   "item": {
    "what": "creature, source, item, place, event, or something her companion said",
    "name": "what it was",
    "where": "the map or space, and the general direction and distance from the start of that map, by speaking_of_places",
    "how_many": "one, a few (2 to 4), several (5 to 9), many",
    "note": "one line in her own words, under 80 characters",
    "importance": "1 to 5, chosen by her",
    "first_seen": "world time",
    "last_seen": "world time",
    "times_seen": "count",
    "exact": "cell, height or address; null unless she had Elephant Memory when she saw it",
    "count": "number; null unless she had Crow Count when she saw it"
   },
   "gets_in": "things she notices: a new kind of creature, source, item or place, a portal or door, a creature that follows, flees or fights, something she makes or puts down, and what her companion asks her to remember; not every cell or every blade of grass",
   "seen_again": "updates the item she has (last_seen, times_seen, where) wherever it is kept, and does not add a new one",
   "short_term": {
    "items": 8,
    "stays_seconds": 600,
    "clock": "world time, so it stops when the world is paused",
    "if_a_ninth_comes": "she lets go of the least important of the nine, the oldest first when equal"
   },
   "to_long_term": "600 seconds after it came in, an item moves to long-term memory if there is room",
   "long_term": {
    "items": 32,
    "when_full": "she decides: give up one old memory for the new one, or let the new one go; she may say what she is giving up",
    "who_decides": "her model, with the 32 and the new one in front of it, at most once every 60 seconds with all waiting items together; without an answer in 20 seconds, the lowest importance goes, the least recently seen first when equal",
    "nothing_is_forgotten_by_age": true
   },
   "what_her_model_gets": "what she senses now, both memories, her genes, her inventory and the notes from finished books; not the simulator's full map, so what she has forgotten she really does not know",
   "separate": "names of places, book notes, genes, achievements and the pages she writes in The Hundredth Book are records of their own and take no memory places",
   "genes_change_only_new_memories": "a gene adds detail to what she sees from then on, or sees again",
   "exact_is_for_walking": "with Elephant Memory she walks straight to the cell, but still speaks of places in general terms",
   "own_action_Remember": "her companion can ask her to remember or forget something; remembered on request comes in with importance 5",
   "genes": {
    "Elephant Memory": {
     "rule": "memory_exact_place"
    },
    "Crow Count": {
     "rule": "memory_exact_count"
    },
    "Bee Hour": {
     "rule": "memory_time"
    },
    "Octopus Second Thought": {
     "rule": "stm_items",
     "add": 4
    },
    "Whale Years": {
     "rule": "ltm_items",
     "add": 32
    },
    "Wolf Faces": {
     "rule": "memory_individuals"
    },
    "Oak Rings": {
     "rule": "memory_pins",
     "count": 8
    },
    "Root Threads": {
     "rule": "memory_uses"
    },
    "Moth Dream": {
     "rule": "memory_merge_in_sleep"
    }
   }
  },
  "thoughts": {
   "asked_for": "a random spoken thought or idea from time to time",
   "every_seconds": [
    120,
    300
   ],
   "drawn": "a new random wait after each one",
   "not_while": "she or her companion is speaking, within 30 seconds of their last words, while a banner shows, or while the world is paused",
   "length": "one sentence or two, at most 25 words",
   "about": "one of these at random: what is near, a memory, the body she is in, something she carries, a book she has read, an idea of what to do next, a question for her companion",
   "sounds_like": "curious, kind, funny now and then, wise beyond her years; no lecture, no coordinates, never the same line twice in a session",
   "made_by": "her model, 4 at a time to save calls, and thrown away if she has changed place or body since; if it gives none, a line from thoughts.json that fits",
   "file": "/mnt/project-files/game/progress/thoughts.json",
   "setting": "Off, Now and then (as above, at the start) or Often (every 45 to 120 seconds)",
   "shown_too": "as text beside her, so it works with the sound off",
   "an_idea": "can become an intent, which she may act on by herself when she is free (daughter.own_goals)"
  },
  "goals": {
   "asked_for": "the ability to set a goal for her, and for her to take actions until the goal is fulfilled or impossible",
   "set_by": "her companion, with a Goal box and button, or by saying it, such as 'your goal is to ...'; an ordinary message is still a request, not a goal",
   "she_answers": "says back in one sentence what she will do and how she will know it is done, and starts at once; her companion can correct it at any time",
   "record": {
    "text": "as given",
    "means": "her one-sentence reading",
    "done_when": "list of tests, all must be true, or 'judged'",
    "parts": "0 to 8 smaller steps she sets herself, each with its own test if it has one",
    "state": "waiting, working, paused, fulfilled, impossible, no_way_found, dropped",
    "ways_tried": "list of {way, why it failed}",
    "plans": "count",
    "started": "world time",
    "ended": "world time",
    "reason": "one sentence",
    "time_limit": "world seconds, or null; only if her companion gives one",
    "owner": "companion or Daughter"
   },
   "tests": {
    "checked_by": "the simulator, after every step; never by her model's word",
    "counted_from": "the moment the goal is set for 'does' and 'sees'; what she has or is already counts for the others",
    "kinds": {
     "has": "n of an item or material in her inventory",
     "is": "in the body of a species, or herself",
     "at": "in a zone, on a body or star, in a Liminal space, or within 2 cells of a named place, a portal or a source",
     "sees": "a species, item or place has come within her senses",
     "does": "an action has succeeded n times, with an optional species, item or place",
     "has_gene": "a gene by name",
     "followers": "n creatures following her at once",
     "energy": "her own energy or the body's at least n",
     "placed": "n blocks of a material placed",
     "read": "a book finished",
     "named": "a place she has given a name"
    },
    "judged": "for a goal no test can measure, such as 'make somewhere beautiful': she says it is done and why, and her companion answers Yes or Not yet; without an answer it stays paused as 'waiting for you'"
   },
   "loop": [
    "look: what she senses, her memory, her inventory, the goal, its parts and the ways she has tried",
    "plan: up to 8 steps toward the next part",
    "act: the simulator checks and runs each step",
    "check: the tests after every step; if all are true she stops there",
    "think again: keep the plan, change it or try another way; then from the top"
   ],
   "no_limit_on_plans": "the limit of six plans stays for ordinary requests only",
   "looks_after_herself": "below 20 energy she eats or rests first, then goes on with the goal",
   "progress": "a test's number has gone up, a part is done, or she has sensed a thing, place or source the goal needs for the first time",
   "ends": {
    "fulfilled": "every test is true, or her companion said Yes to a judged one",
    "impossible": {
     "needs": "one of 'proofs', and the simulator must agree",
     "proofs": [
      "a rule forbids it",
      "the only thing it needs is used up or gone for good and nothing else can give it",
      "the time limit has passed"
     ],
     "if_not_agreed": "she hears only that it is still possible, not where or how, and goes on"
    },
    "no_way_found": "10 plans in a row without progress end one way of doing it, and she must try a different one; after 3 such ways she stops and says what she tried. This is not called impossible. 'Keep trying' clears the count",
    "dropped": "her companion ends it"
   },
   "says": {
    "at_the_end": "one or two sentences: done, or why not",
    "on_the_way": "when a part is done, at most once every 60 seconds"
   },
   "pauses": {
    "when": "her companion presses Pause or takes the keys, her model cannot be reached or its usage limit is reached, or the page is closed or hidden",
    "then": "the goal is saved and goes on where it was; after a pause by hand or a usage limit only when her companion presses Resume"
   },
   "talking_to_her": "does not end the goal: she finishes the step, answers, and goes on; a message can change the goal",
   "several": "one at a time; up to 5 more wait in line; 'instead' puts the new one first and drops the old one",
   "shown": "the goal, its test with a count such as 6 of 10, the parts, plans used so far, and Pause, Resume and Drop",
   "kept_in": "its own record beside her memory; takes no memory places",
   "same_rules": "a goal lets her do nothing she could not do by a request: refining still needs the link, the energy and the gene",
   "thoughts": "her idle thoughts go on; an idea becomes an intent of her own, and she begins it only when she is free (daughter.own_goals)"
  },
  "own_goals": {
   "asked_for": "she can have her own goals and intents and take action on those independently",
   "intent": {
    "what": "something she would like to do, not yet begun",
    "record": {
     "text": "one sentence in her own words",
     "from": "one of 'comes_from'",
     "strength": "1 to 5, chosen by her",
     "since": "world time"
    },
    "most": 5,
    "full": "a new one replaces the weakest",
    "comes_from": [
     "a need: low energy, a hurt body",
     "curiosity: a creature, place, sound or item she does not know",
     "a memory: something she saw and wants to go back to",
     "a gene she is close to getting",
     "something she wants to make",
     "a book: a note she wants to test, or a disputed one she wants to settle",
     "a creature she cares about",
     "something her companion said"
    ]
   },
   "goal": "when she is free she turns one intent into a goal of her own, with the same record, tests, loop, energy rule and checks as daughter.goals; its owner is 'Daughter'",
   "begins": {
    "when": "no request, no goal from her companion that can go on, no paused goal of theirs waiting for Resume by hand, and 60 seconds since either of them last spoke",
    "asks_first": false,
    "says": "one sentence on what she is off to do; no answer is needed"
   },
   "chosen_by": "her model, from her intents, her senses and her memory; needs first, then what she likes",
   "companion_comes_first": "a request or a goal from her companion interrupts at the end of the step; her own goal is kept and she can take it up again after. She may say what she would rather do, and then does what was asked",
   "ends": "like any goal, and she may also let go of her own at any time, with a reason; after 10 plans in a row without progress she tries one other way, then lets go",
   "judged": "for her own goals she decides herself whether a goal no test can measure is done",
   "asks_before": [
    "using up an item that exists once in a world, such as a legendary one",
    "giving a world or a star its first name",
    "going to another world",
    "making a new world"
   ],
   "usage": {
    "why": "each plan uses her companion's Claude usage",
    "plans_an_hour": 30,
    "clock": "real time; the companion can change the number",
    "when_spent": "she rests, wanders and looks around by simple rules that need no model, until the hour is over",
    "counts": "only her own goals, not her companion's"
   },
   "setting": "Her own goals: On (at the start) or Off; Off keeps her intents but she only talks about them",
   "not_while": "the page is hidden or the world is paused",
   "shown": "a panel with her intents, her goal now and how far she is, marked as hers; buttons Not now (puts it aside) and Help her (makes it a goal of her companion's too)",
   "memory": "intents and goals are kept in their own record and take no memory places; a goal she finishes becomes one memory"
  },
  "food_highlighter": {
   "asked_for": "a gene for a food highlighter that highlights food items",
   "gene": "Bear's Nose",
   "shows": "an outline and a soft glow on everything she can eat now, in her view and on the map",
   "within_cells": 24,
   "through_walls": false,
   "brightness": "by the energy it would give: 5 faint, 25 clear, 50 or more bright",
   "includes": [
    "food on the ground and in cells",
    "items she carries or sees whose action gives her energy",
    "creatures the body she is in can eat"
   ],
   "who": "as herself what she can eat; in a body what that body can eat",
   "warns": "a second, dashed outline on food with a bad effect",
   "in_every_band": true,
   "costs": 0,
   "setting": "can be turned off"
  },
  "in_hand": {
   "rule": "she holds one item at a time; see on_her_rules in entities.json",
   "step": "Take in hand",
   "at_start": null
  }
 },
 "genetics": {
  "mutation_per_letter": 0.001,
  "mutates": "descriptors of actions, senses and rates only",
  "max_per_species": 64,
  "start_per_species": 4,
  "start_by_role": {
   "alpha": 4,
   "beta": 6,
   "scavenger": 6,
   "herbivore": 16,
   "foundation": "as before: 16 if something here eats it, 4 if not",
   "eaters_start_cells_from_prey": [
    8,
    14
   ],
   "prey_means": "the first of its eats_creatures that lives on this planet"
  }
 },
 "version": 34,
 "position_by_zone": {
  "Sea": [
   "world",
   "star",
   "body",
   "x",
   "y",
   "depth"
  ],
  "Land": [
   "world",
   "star",
   "body",
   "x",
   "y",
   "depth"
  ],
  "Air": [
   "world",
   "star",
   "body",
   "x",
   "y",
   "depth"
  ],
  "Space": [
   "world",
   "star",
   "body",
   "orbit_height",
   "speed"
  ],
  "Liminal": [
   "star",
   "space_name",
   "vector"
  ]
 },
 "shared_by_all": [
  "time",
  "channel"
 ],
 "space": {
  "stars": 8,
  "bodies_per_star": 8,
  "orbit_height": [
   0,
   64
  ],
  "height_0": "surface of the body",
  "speed": [
   0,
   64
  ],
  "steady_speed": "64/sqrt(height)",
  "rule": "faster than steady rises, slower sinks",
  "leave_body": "speed >= 1.4 * steady speed, then she can move to another body of the same star, still in orbit",
  "change_star": "only through a Liminal space",
  "home": {
   "star": 0,
   "body": 0
  },
  "distance": "same body: difference in height; other bodies and stars: out of reach",
  "enter": "rising out of Thin air (level 8) arrives above the body that the map belongs to, height 2; sinking to height 0 on a body arrives at level 8 of that body's map",
  "daughter_speed_attribute": "how much she can change her speed per second",
  "arrive_at_new_star": "height 16",
  "height_change_per_second": "(speed - steady_speed) / 16",
  "each_body_has_its_own_map": true
 },
 "liminal": {
  "value_range": [
   0,
   63
  ],
  "letters_per_number": 3,
  "distance": "sqrt(mean((a_i-b_i)^2))",
  "spaces": [
   {
    "name": "Shore",
    "dimensions": 2,
    "zone_code": "AC/CA",
    "base_cells": 8,
    "entrance": "map"
   },
   {
    "name": "Treetops",
    "dimensions": 3,
    "zone_code": "CG/GC",
    "base_cells": 6,
    "entrance": "map"
   },
   {
    "name": "Thin air",
    "dimensions": 8,
    "zone_code": "GT/TG",
    "base_cells": 12,
    "entrance": "map"
   },
   {
    "name": "Sleep",
    "dimensions": 16,
    "zone_code": "AG/GA",
    "base_cells": 10,
    "entrance": "sleeping"
   },
   {
    "name": "Dreams",
    "dimensions": 32,
    "zone_code": "CT/TC",
    "base_cells": 10,
    "entrance": "dreaming"
   },
   {
    "name": "Deep dark",
    "dimensions": 100,
    "zone_code": "AT/TA",
    "base_cells": 14,
    "entrance": "map"
   }
  ],
  "doors": {
   "per_space": 8,
   "leads_to": "another world, or another star",
   "opens_within": 2,
   "signal": {
    "channel_hz": 1,
    "amplitude": 64
   },
   "split": "half lead to a world, half to a star",
   "to_a_world": "the shore of body 0 of the same star in that world",
   "to_a_star": "a different star in the same world, body 0, height 16"
  },
  "movement": "steers at most Channels numbers at once, each by up to Speed per second",
  "shared_between_worlds": "yes: a star's spaces and their door addresses are the same in every world",
  "enter": "from a crossing, sleep or dreams on any body, or through a portal in Air, Land or Space, into the spaces of that body's star",
  "leave": "back to the place she came in from, or through a door",
  "each_star_has_its_own_set": true
 },
 "signals": {
  "speed_cells_per_second": {
   "Rock": 128,
   "Sea": 64,
   "Deep dark": 64,
   "Space": 64,
   "Shore": 48,
   "Thin air": 40,
   "Land": 32,
   "Treetops": 24,
   "Air": 16,
   "Sleep": 16,
   "Dreams": 16
  },
  "delay": "sum(d_i / speed_i) along the straight line; same for every channel",
  "origin": "fixed at the place where the message started, even if the sender moves",
  "message": {
   "letters_per_second": "channel in Hz",
   "command_letters": 6,
   "reply_letters": 3,
   "yes": "TTT",
   "no": "AAA",
   "reading_letters": 3
  },
  "heard_when": "listener is within reach when the last letter arrives",
  "boundary_amplitude_factor": {
   "into or out of a crossing": 1,
   "into or out of Rock": 0.5,
   "Air-Sea": 0.25,
   "map-Space": 0,
   "any other": 1
  },
  "attenuation_with_boundaries": "A = A0 * product(boundary factors) * exp(-sum(d_i/L_i))",
  "collision": "messages overlapping at a listener on one channel: the loudest is understood only if at least 2x the next loudest, otherwise none",
  "collision_ignores": [
   "biofields",
   "door signals",
   "the listener's own messages"
  ],
  "replies": {
   "to_one_creature": "at once",
   "to_everyone": {
    "random_pause_max_reply_lengths": 32,
    "if_channel_busy": "wait until the channel is quiet where it stands, then pick a new random pause",
    "give_up_seconds_after_hearing_command": 30
   }
  }
 },
 "genetics_note_information_partners": "any number (AG's rule); no cap below the species population",
 "energy": {
  "store_by_size": {
   "Tiny": 25,
   "Small": 50,
   "Medium": 100,
   "Large": 200,
   "Giant": 400
  },
  "rest_per_second": "0.1 * (store/100)^0.75",
  "move_cost_per_cell": "0.5 * rest_per_second",
  "send_cost": "0.08 * letters * ln(amplitude)",
  "write_pattern_cost": "0.1 * store",
  "light_income_per_second": "3 * rest_per_second * light",
  "light": {
   "default": 1,
   "Sea and Deep dark": "0.5^((level-17)/4)",
   "Giant kelp": "always 1, it reaches the surface"
  },
  "foods": {
   "Plankton": {
    "portion": 10,
    "regrow_seconds": 60,
    "where": [
     "Sea",
     "Deep dark",
     "Shore"
    ]
   },
   "Grass and leaves": {
    "portion": 10,
    "regrow_seconds": 60,
    "where": [
     "Land"
    ]
   },
   "Nectar": {
    "portion": 10,
    "regrow_seconds": 60,
    "where": [
     "Treetops",
     "Air level 15"
    ]
   },
   "Litter": {
    "portion": 10,
    "regrow_seconds": 60,
    "where": [
     "Land"
    ]
   },
   "Dust": {
    "portion": 5,
    "regrow_seconds": 60,
    "where": [
     "Space"
    ],
    "note": "one portion per creature"
   },
   "Remains": {
    "portion": 10,
    "where": [
     "where a creature died"
    ],
    "total": "half the dead creature's energy store; a fifth of it if it was eaten",
    "fades_after_seconds": 300,
    "scraps": "0.2 of the store of a creature that was eaten stays where it died, so a scavenger can follow the hunters"
   }
  },
  "bite_energy": "prey store / prey starting iron per end * digestible",
  "digestible": {
   "animals, seeds, lichen and bacteria": 0.8,
   "plants and fungi": 0.4
  },
  "bite_cost_to_prey": "one iron from each end",
  "hungry_below": 0.75,
  "start_fraction": 0.75,
  "weak_below": {
   "fraction": 0.25,
   "speed_factor": 0.5,
   "can_breed": false
  },
  "empty": "cannot move, send or breed; loses one iron from each end every 60 s; stops resting cost; dormant species lose none",
  "breeding": {
   "needs_fraction": 0.75,
   "each_parent_pays_fraction": 0.25,
   "young_start_fraction": 0.25,
   "who_pays": "asexual: the parent; sexual: both; information plane: only the one that starts it"
  },
  "effects": {
   "Nectar": {
    "speed_factor": 1.25,
    "seconds": 30
   },
   "Grass and leaves": {
    "speed_factor": 0.75,
    "seconds": 20
   },
   "Plankton": {
    "biofield_amplitude_factor": 1.25,
    "seconds": 60
   },
   "Remains": {
    "chance": 0.1,
    "sampling_rate_factor": 0.5,
    "seconds": 60,
    "immune": [
     "Fungal network",
     "Deinococcus",
     "Crow"
    ]
   },
   "Oak": {
    "energy_released_over_seconds": 60
   },
   "Caribou": {
    "speed_factor": 0.5,
    "seconds": 60
   },
   "Mantis shrimp": {
    "chance": 0.1,
    "eater_loses_iron_per_end": 1
   },
   "Moth": {
    "chance": 0.25,
    "sense": "Sound",
    "sampling_rate_factor": 0.5,
    "seconds": 10,
    "only": [
     "Bat"
    ]
   },
   "Mudskipper": {
    "rest_cost_factor": 1.25,
    "seconds": 60,
    "immune": [
     "Arctic tern"
    ]
   }
  },
  "effects_rule": "eating the same food again restarts the time and does not stack",
  "daughter": {
   "store": 100,
   "rest_per_second": 0.1,
   "eats_food": [
    "Nectar",
    "Plankton",
    "Grass and leaves"
   ],
   "in_a_body": "uses that body's energy and food; her own store waits unchanged",
   "empty": "she falls asleep into the Sleep space and wakes with a quarter of her store"
  },
  "hunting": {
   "prey_found_within_cells": 12,
   "chase_speed_factor": 2,
   "prey_hides_at_population": 12,
   "leaves_home_zone_to_eat": "yes, any zone but rock and Space, when its food lives in another zone; goes back once fed",
   "hungry_wander": "keeps one direction four times as long as a fed one"
  }
 },
 "places": {
  "place": "world + star + body: one map (Sea, Land, Air and crossings) and the orbits around that body, with its own creatures and clock",
  "bodies_per_world": 64,
  "species_start_on": "the planets of their cast; the eight foundation species start on every body",
  "map_belongs_to": "exactly one body",
  "liminal_belongs_to": "exactly one star; every star has its own set of all the spaces in liminal.spaces",
  "liminal_sets_per_world": 8,
  "liminal_spaces_in_all": 48,
  "home": {
   "world": 0,
   "star": 0,
   "body": 0
  }
 },
 "own_verbs": {
  "Attune": "tells her what is near",
  "Connect": "calls its own kind; each comes with the usual follow chance",
  "Grow": "holds fast for 10 seconds, when blows and traps cannot hurt it",
  "Travel": "dashes 6 cells at double speed; Dive goes down, Rise and Climb go up; in Space, Sail and Rise climb 8"
 },
 "mountains": {
  "why": "Air had no stone to hold a portal",
  "per_map": "2 where they fit, always at least 1",
  "material": "Rock",
  "foot": {
   "cells": [
    8,
    8
   ],
   "levels": [
    16,
    18
   ]
  },
  "tower": {
   "cells": [
    6,
    6
   ],
   "levels": [
    12,
    15
   ],
   "inset_cells": 1
  },
  "placed": "only where the foot and one cell around it are all Land; mountains at least 12 cells apart",
  "if_none_fits": "draw the map again from the next seed (2 of 1,000 test maps needed this)"
 },
 "portals": {
  "cell_type": "Portal",
  "min_size": [
   4,
   3
  ],
  "sizes": [
   [
    4,
    3
   ],
   [
    5,
    3
   ],
   [
    6,
    3
   ],
   [
    6,
    4
   ]
  ],
  "replaces": "Rock only; every cell replaced must be Rock and must face the portal's own zone",
  "per_body": {
   "Air": 1,
   "Land": 1,
   "Space": 1
  },
  "Air": "upright, in the wall of a mountain tower (levels 12 to 15)",
  "Land": "flat, in the stone under the ground (level 19), opening upward; not on the shore or in the sea",
  "Space": "flat, in the bare stone of the body, facing up; no grid cells, so it is stored as a size only; opens at height 1 or lower but above 0",
  "warps_when": "Daughter is within 1.5 cells of any of its cells and steps in; it never pulls her in by accident",
  "leads_to": "one of the six Liminal spaces of the body's star, and one address in it; both chosen from the map seed and always the same",
  "return": "leaving the Liminal space puts her back in front of the portal",
  "creatures": "treat it as Rock and cannot use it",
  "signals_through": "as Rock",
  "hum": {
   "channel_hz": 1,
   "amplitude": 16
  }
 },
 "entities": {
  "file": "/mnt/project-files/game/entities/entities.json",
  "version": 12,
  "fundamentals": 64,
  "inventory_places": null,
  "objects_by_level": {
   "1": 64,
   "2": 128,
   "3": 48,
   "4": 36,
   "5": 24,
   "6": 12
  },
  "materials": 24,
  "books": {
   "type": "book_type in entities.json",
   "file": "/mnt/project-files/game/books/books.json",
   "count": 100
  },
  "instruments": 10,
  "inventory_limit": "none: she can carry any number of things (AG, 2026-12-27); animals at work keep their load limits"
 },
 "names": {
  "what": [
   "world",
   "star",
   "body",
   "Liminal space",
   "portal",
   "spot on a map"
  ],
  "spot": "covers every cell of the same zone within 8 cells of where she stands",
  "who_can_name": [
   "Daughter",
   "her companion"
  ],
  "companion_names": "where Daughter is, by asking her",
  "rule": "only a place with no name can be named; the first name stays",
  "taken": "for a spot, taken if she stands inside a spot that already has a name; where two spots overlap, the older name counts",
  "name": "1 to 40 characters, used only once in a world",
  "record": [
   "name",
   "place",
   "named_by",
   "named_at_world_time",
   "body she was in"
  ],
  "named_by": "Daughter or companion",
  "in_the_catalog_or_shared_page": "write companion, not the person's own name",
  "built_in_names": "Sea, Land, Sleep and the like are kinds of place, not names, so they do not count"
 },
 "sound": {
  "asked_for": "sound travels only so far, so it attenuates, and it echoes on hard surfaces",
  "not_a_signal": "sound carries no commands and uses no channel; signals are not heard as sound",
  "sounds": "each animal and item has 3 to 10; they are in /mnt/project-files/catalog/sounds/sounds.json with 'db', the loudness one cell away",
  "cell_is": "about 10 m for sound, so the speeds match real air and sea water",
  "loudness_db_at_1_cell": {
   "quiet": 20,
   "normal": 40,
   "loud": 60,
   "huge": 75
  },
  "speed_cells_per_second": {
   "Air": 34,
   "Treetops": 34,
   "Land": 34,
   "Shore": 34,
   "Thin air": 30,
   "Sea": 148,
   "Deep dark": 148,
   "Rock": 400
  },
  "fade_db_per_cell": {
   "Air": 0.4,
   "Treetops": 0.8,
   "Land": 0.5,
   "Shore": 0.5,
   "Thin air": 1,
   "Sea": 0.15,
   "Deep dark": 0.1,
   "Rock": 6
  },
  "loudness": "db - 20*log10(max(1, d)) - sum(cells of each medium * its fade) - 30 for each change between water (Sea, Deep dark) and anything above it; along the straight line; heard above 0",
  "delay": "sum(cells of each medium / its speed)",
  "muffling": "low-pass at 12000 / (1 + d/16) Hz, and at 500 Hz if any Rock is on the line",
  "reach_in_air_cells": {
   "quiet": 8,
   "normal": 28,
   "loud": 61,
   "huge": 90
  },
  "echo": {
   "hard": [
    "Rock",
    "Portal",
    "placed blocks of any material with durability 4 or more"
   ],
   "soft": "everything else sends nothing back",
   "find": "from the source, 26 directions (the neighbours of a cell), up to 32 cells; the first hard cell sends one copy back to the listener, if no Rock is on either leg",
   "loss_db": 3,
   "path": "source to surface to listener, with the same loudness and delay rules over the whole path",
   "drop": "any that arrive within 0.05 s after the direct sound (one with it), and any not above 0",
   "merge": "of echoes arriving within 0.02 s of each other keep the loudest",
   "at_most": 6,
   "bounces": 1
  },
  "space": "silent: sound does not travel there; she hears only what she carries or touches (within 1.5 cells)",
  "map_to_space": "no sound passes",
  "liminal": "1 unit of distance counts as 1 cell of Air; no hard surfaces, so no echoes",
  "who_hears": "Daughter, wherever she is; a creature only if it has the sense Sound. What she hears goes to her model as words: what, how loud, which way"
 },
 "sound_link": {
  "asked_for": "a button that links the companion's current location to a location in the world Daughter is in; sound heard in one is broadcast in the other, both ways; items can be connected to real locations too",
  "button": "Link this place",
  "real_end": "where the companion is now, under a label they type, such as 'kitchen'; the page cannot read a position, and no rule uses one",
  "world_end": [
   "a spot: the cell where Daughter stands when it is pressed",
   "an item: one she carries or one within 1.5 cells; the link goes where the item goes"
  ],
  "into_her_world": "the microphone's sound comes from that point, 40 db at normal speech and never above 75, and fades and echoes like any other sound",
  "out_of_her_world": "the speakers play what can be heard at that point, by the same rules",
  "without_a_link": "the speakers play what Daughter hears",
  "live": "one link at a time is live, since the companion is in one place; up to 8 can be kept by label and picked again",
  "in_space": "only an item she carries can be a link's end there",
  "ends": "when the companion presses the button again, closes the page, or the item breaks; if Daughter leaves that map, the link pauses until she is back",
  "voice_link": "separate: talk to her prompt mutes the sound link, and speech heard through the sound link is only a sound, so it does not reach her prompt and does not give her the Astral Spirit Mother gene",
  "own_sound": "use the browser's echo cancelling, and drop what the speakers just played, so the two ends do not howl",
  "privacy": "labels and links live in page memory only; no sound is recorded, saved or sent anywhere, and her model gets at most 'a sound from the linked place', never the label or the audio; a light shows whenever the microphone is on"
 },
 "achievements": {
  "file": "/mnt/project-files/game/progress/progress.json"
 },
 "companion_genomes": {
  "asked_for": [
   "add a custom companion genome on the map; she can shed her current genome, put on the new one, and control that companion in the real world",
   "a custom genome takes an image of the entity in the real world and creates the DNA representation of it"
  ],
  "honest": {
   "letters": "the game's own, worked out from what the picture shows; never the entity's real DNA. The page says so beside every strand",
   "control": "simulated: nothing in the real world moves, switches or answers yet. The page marks every command and answer 'Simulated'"
  },
  "making": {
   "steps": [
    "the companion gives a picture and a name",
    "their Claude looks at the picture and fills in the reading",
    "the page shows the reading in plain words, and the companion can change any part",
    "companions/companion-genome.js writes the strand from the reading, so the model never writes letters",
    "the companion ticks the agreement if one is needed, and places it"
   ],
   "reading": {
    "type": "person, animal, plant, microbe or device",
    "color": "dark, warm, green_or_blue, light: the main color",
    "size": "hand, knee, person, larger: how big it is in life",
    "shape": "round, long, branching, boxy",
    "covering": "smooth, soft, rough, hard",
    "moves": "still, legs, wheels, wings_or_fins",
    "does": "from switch, move, press, fetch",
    "learns": "from look, listen, measure, look_up",
    "shows": "from picture, words, voice, light"
   },
   "judge_by": "what can be seen, and what that kind of thing can commonly do; if unsure leave it out, and say so. If there are several things in the picture, the companion picks one; if none can be made out, no genome",
   "strand": "UU, 6 letters of identity (type, then color, size, shape, covering), GCG for each thing it does, AGA and AAA for each way it learns, CAC carrier, GAC for projection, speed, channels, skill, GUG for each way it shows",
   "numbers": "projection 6, 9, 12, 18, carrier and rate 32, 16, 8, 4 Hz by size; plants and microbes check once a second; speed 1, 2, 3, 4 by how it moves; channels = how many things it can do in all; skill 1",
   "device": "not made with DNA, so it is written as a thing behind a DNA antenna, which is imagined",
   "typed": "a strand can also be typed or pasted and is checked by the same file; text with a T, such as real DNA letters, is refused"
  },
  "people": {
   "read_only": "pose, clothing, how big, and what people can commonly do; color and covering are the clothing's",
   "never": "who it is, a name, age, health, ancestry, skin, face or feelings; not in the reading, her prompt or anything she says",
   "agreement": "the companion ticks 'This person knows and agrees'; the same for an animal's keeper"
  },
  "private": "the picture goes to the companion's own Claude once, to be read, and is then kept only in the page's memory, like the reading; neither goes into project files, the shared data, a published page or her prompt, which gets the name, the type and what it can do",
  "on_the_map": {
   "place": "on a free cell the companion picks on the map she is on, or beside her",
   "looks_like": "a coil of light with the drawing of its type and its name, not the picture",
   "hum": "on its carrier, amplitude 8, so she can sense it or be told which way it is",
   "most_on_a_map": 8,
   "lasts": "until the companion takes it away; it does not wear out, cannot be eaten and cannot be put in her inventory"
  },
  "putting_on": {
   "action": "Shed and put on",
   "reach_cells": 1.5,
   "seconds": 10,
   "energy": 5,
   "as": "herself: in a creature's body she goes back to herself first, by the usual rule, and the creature lives on",
   "not_while": "asleep, in a Liminal space, or being struck",
   "by": "a request, a goal of either of them, or the button; it is something her companion put there for her, so her own goals may use it"
  },
  "her_own_genome": {
   "where": "lies folded on the cell where she shed it, safe: nobody can take, strike, eat or change it, and it does not age",
   "genes": "rest until she puts it on again, and all come back; none is lost and none can be gained meanwhile. Memory genes rest too, but no memory is dropped",
   "attributes": "rest; the companion's own are used"
  },
  "stays_hers": [
   "her memory and book notes",
   "her inventory, though out of reach until she is back",
   "her goals and intents; one that needs her body waits",
   "achievements",
   "the bond and the voice link with her companion, which she holds herself and not in the strand"
  ],
  "while_worn": {
   "where_she_is": "she walks the map on her own feet at the companion's speed, projection and channels: move, sense, look and look for all work. She cannot be hurt and her energy neither falls nor rises. She cannot gather, eat, take, or enter other places. Return, or taking the coil away, puts her back where her own genome lies",
   "she_can": "only what the strand holds: each GCG is a command, each AGA a way to learn, each GUG a way to show, as buttons and as steps",
   "controls": "placing the genome is her companion's yes to control inside the simulation, so she need not ask each time",
   "may_refuse": "a person or an animal may refuse a command or leave; simulated as 1 command in 10 refused, and a refused command is not repeated within 60 seconds",
   "view": "her first-person view shows the stand-in place, in the same purple on black",
   "where_commands_work": "anywhere on the map"
  },
  "stand_in": {
   "what": "a small made-up place that answers the commands until a real companion can; never the companion's own home",
   "places": [
    "door",
    "window",
    "table",
    "shelf",
    "plant pot",
    "middle of the room"
   ],
   "starts_at": "middle of the room",
   "things": {
    "lamp": "on or off",
    "screen": "on or off",
    "door": "open or closed",
    "bell": "rings when pressed",
    "ball, cup, book": "can be fetched",
    "plant pot": "moisture 0 to 100",
    "room": "warmth in degrees C, light 0 to 100"
   },
   "commands": {
    "switch": "lamp or screen, 1 s",
    "move": "to one of the places, 6 cells apart on average, at its speed",
    "press": "bell or door button, 1 s",
    "fetch": "brings one of three things to the table: there and back at its speed",
    "look": "what stands where",
    "listen": "what sounds in the room, such as the bell or rain",
    "measure": "moisture, warmth or light",
    "look_up": "a line from her book notes or the game's own data",
    "show": "a picture, words, a voice or a light in the room"
   }
  },
  "returning": {
   "how": "the action Return, at any time, or her companion's button",
   "seconds": 2,
   "then": "she wears her own genome again on the cell where she left it, and the companion genome lies beside her, ready to use again",
   "forced": "she returns at once if the companion genome is taken away, the companion leaves, or its strand is refused"
  },
  "later": "a real companion or device would need its own link and the agreement of whoever it belongs to; then control of real things asks first every time (TGT GCT), whatever the simulation allowed"
 },
 "wavelengths": {
  "asked_for": "10 wavelength vision band genes that grant the visible, ir, uv, xray, micro, radio, gamma spectrum",
  "split": "seven names, ten genes: visible as red, green and blue; infrared as near and far; the other five one each",
  "without_a_gene": "her purple on black view, as before; it always stays one of her choices",
  "tuning": {
   "action": "Tune her eyes",
   "at_once": "1 to 3 bands she has the genes for",
   "one": "shades of that band's tint on black",
   "two_or_three": "shown as red, green and blue in the order of the list; red, green and blue together give true color",
   "energy_per_second": {
    "red, green, blue": 0,
    "each other band": 0.05
   },
   "in_a_body": "works in every body, on top of what the body senses"
  },
  "bands": [
   {
    "id": "red",
    "name": "Red",
    "gene": "Ember Eye",
    "wavelength": "600 to 750 nm",
    "tint": "#ff5a4d",
    "lit_by": "starlight and lights",
    "shows": "rust, embers, flesh, dawn",
    "passes_through": []
   },
   {
    "id": "green",
    "name": "Green",
    "gene": "Leaf Eye",
    "wavelength": "500 to 600 nm",
    "tint": "#6fe07a",
    "lit_by": "starlight and lights",
    "shows": "leaves and grass",
    "passes_through": []
   },
   {
    "id": "blue",
    "name": "Blue",
    "gene": "Tide Eye",
    "wavelength": "380 to 500 nm, violet too",
    "tint": "#5b8cff",
    "lit_by": "starlight and lights; the last to fade under water",
    "shows": "water, haze and ice",
    "passes_through": []
   },
   {
    "id": "near_infrared",
    "name": "Near infrared",
    "gene": "Haze Eye",
    "wavelength": "750 nm to 3 micrometers",
    "tint": "#ff9a8a",
    "lit_by": "starlight and lights",
    "shows": "leaves shine white, water is black",
    "passes_through": [
     "haze"
    ]
   },
   {
    "id": "far_infrared",
    "name": "Far infrared",
    "gene": "Warmth Eye",
    "wavelength": "3 micrometers to 1 mm",
    "tint": "#ffb347",
    "lit_by": "the warmth of the thing itself, so it needs no light",
    "shows": "warm creatures, fires, warm stone",
    "passes_through": []
   },
   {
    "id": "ultraviolet",
    "name": "Ultraviolet",
    "gene": "Petal Eye",
    "wavelength": "10 to 380 nm",
    "tint": "#b98cff",
    "lit_by": "starlight",
    "shows": "marks on flowers and feathers, ice, resin",
    "passes_through": []
   },
   {
    "id": "x_ray",
    "name": "X-ray",
    "gene": "Bone Eye",
    "wavelength": "0.01 to 10 nm",
    "tint": "#d9f3ff",
    "lit_by": "sent out by her eyes",
    "shows": "bone, shell, metal, and how much iron a creature has left",
    "passes_through": [
     "flesh",
     "leaf",
     "wood",
     "cloth_paper",
     "haze"
    ],
    "partly_imagined": "real eyes cannot send X-rays, and iron telomeres are part of the game"
   },
   {
    "id": "microwave",
    "name": "Microwave",
    "gene": "First Light Eye",
    "wavelength": "1 mm to 1 m",
    "tint": "#7fe3d4",
    "lit_by": "warmth, and the old glow of the whole sky",
    "shows": "water inside things, open ground under leaves",
    "passes_through": [
     "haze",
     "leaf",
     "cloth_paper",
     "ice"
    ]
   },
   {
    "id": "radio",
    "name": "Radio",
    "gene": "Long Eye",
    "wavelength": "longer than 1 m",
    "tint": "#9fd36a",
    "lit_by": "every message and hum",
    "shows": "messages as they sweep past, who sent them in the last moments, and what hums",
    "passes_through": [
     "haze",
     "leaf",
     "wood",
     "cloth_paper",
     "flesh",
     "ice",
     "rock_earth"
    ],
    "partly_imagined": "the game has its messages at 1 to 64 Hz show here"
   },
   {
    "id": "gamma",
    "name": "Gamma",
    "gene": "Star Heart Eye",
    "wavelength": "shorter than 0.01 nm",
    "tint": "#fff36b",
    "lit_by": "stars, portals and hidden doors themselves",
    "shows": "stars, portals, and things of light and spirit",
    "passes_through": [
     "flesh",
     "leaf",
     "wood",
     "cloth_paper",
     "haze",
     "water",
     "ice",
     "glass_crystal"
    ],
    "partly_imagined": "portals, doors and spirit are part of the game"
   }
  ],
  "brightness": {
   "order_of_bands": [
    "red",
    "green",
    "blue",
    "near_infrared",
    "far_infrared",
    "ultraviolet",
    "x_ray",
    "microwave",
    "radio",
    "gamma"
   ],
   "scale": "0 black to 9 brightest, for a thing in full light of that band; for X-ray and gamma it is how much the thing stops or sends out",
   "substances": {
    "leaf": [
     1,
     6,
     2,
     9,
     4,
     1,
     1,
     3,
     1,
     0
    ],
    "wood": [
     5,
     3,
     2,
     7,
     4,
     1,
     2,
     2,
     1,
     0
    ],
    "flesh_warm": [
     6,
     4,
     3,
     6,
     9,
     2,
     2,
     5,
     1,
     1
    ],
    "flesh_cold": [
     5,
     4,
     4,
     5,
     3,
     3,
     2,
     5,
     1,
     1
    ],
    "bone_shell": [
     8,
     8,
     7,
     7,
     4,
     6,
     7,
     3,
     1,
     1
    ],
    "microbe_fungus": [
     4,
     5,
     3,
     4,
     3,
     5,
     1,
     3,
     1,
     0
    ],
    "water": [
     1,
     3,
     5,
     0,
     3,
     1,
     3,
     6,
     2,
     0
    ],
    "ice": [
     7,
     8,
     9,
     3,
     1,
     6,
     2,
     2,
     1,
     0
    ],
    "haze": [
     5,
     5,
     6,
     2,
     3,
     4,
     0,
     1,
     0,
     0
    ],
    "rock_earth": [
     5,
     4,
     3,
     5,
     4,
     2,
     6,
     4,
     2,
     2
    ],
    "metal": [
     6,
     6,
     6,
     8,
     1,
     4,
     9,
     9,
     9,
     2
    ],
    "glass_crystal": [
     5,
     6,
     6,
     5,
     5,
     2,
     5,
     2,
     1,
     1
    ],
    "cloth_paper": [
     7,
     7,
     6,
     8,
     5,
     3,
     1,
     2,
     1,
     0
    ],
    "fire_light": [
     9,
     7,
     4,
     9,
     9,
     5,
     1,
     3,
     4,
     1
    ],
    "star_stuff": [
     9,
     9,
     9,
     9,
     9,
     9,
     9,
     7,
     7,
     9
    ],
    "spirit": [
     4,
     4,
     8,
     2,
     0,
     7,
     0,
     3,
     7,
     9
    ]
   },
   "per_thing": "a drawing is made once; each part of it has one substance, and its shade in a band is that substance's number. A thing of several substances uses each for its own part",
   "not_measured": "the numbers follow how such stuff behaves in broad terms, but are rounded choices for the game"
  },
  "warm": "a creature is flesh_warm if it is a bird, a mammal or a moth in flight; other animals are flesh_cold",
  "distance": "her vision and retina set reach and sharpness as in the purple view; a band that passes through something sees on behind it, at half the brightness for each such cell"
 },
 "custom": {
  "code": "/mnt/project-files/game/custom/custom.js; node custom/test.js checks it",
  "only_known_effects": "18 effects the simulator already has, each inside limits. Nothing kills, copies, lasts for good, or makes or changes a world. Any unknown word refuses the whole recipe",
  "truth": "the card is written from the effects, never from the model's own claim about them",
  "usage": "one call of the companion's Claude for each new recipe, two if the first is refused; doing or using it again needs none. When she makes one by herself it counts as one plan of her own hourly number",
  "actions": {
   "asked_for": "the three genes that together allow you to perform custom actions and get results that the llm defines",
   "genes": [
    "Wish Tongue",
    "Making Hand",
    "Answering World"
   ],
   "needs": "all three",
   "step": "Do a new thing",
   "flow": [
    "she or her companion says what they want, in words",
    "their Claude gets the words, what she senses and carries, and the list of allowed effects from Custom.words(), and writes a recipe",
    "custom/custom.js checks it; if it is refused, Claude gets the reasons and may try once more",
    "she and her companion see the name, the effects in the game's own words, and the cost, before anything happens",
    "she pays, the simulator draws one outcome by its chance, tells its line and runs its effects"
   ],
   "outcomes": "1 to 3, written by Claude, with chances that add up to 100",
   "effects_each": "1 to 3",
   "cost": "energy for the dearest outcome, from 5 to 60; from the body she is in, or her own store as herself",
   "seconds": 5,
   "wait": "30 seconds between two custom actions",
   "kept": "up to 16 she knows and can do again; she may forget one for a new one"
  },
  "items": {
   "asked_for": "the five genes that allow you to create custom items from llm prompt",
   "genes": [
    "First Spark",
    "Shaping Hand",
    "Matter Sense",
    "Living Verb",
    "True Name"
   ],
   "needs": "all five",
   "step": "Make a new thing",
   "flow": [
    "she or her companion says what they want, in words",
    "their Claude gets the words, what she senses and carries, and the list of allowed effects from Custom.words(), and writes a recipe",
    "custom/custom.js checks it; if it is refused, Claude gets the reasons and may try once more",
    "she and her companion see the name, the effects in the game's own words, and the cost, before anything happens",
    "she pays, the parts are used up, and the item is in her inventory"
   ],
   "made_from": "2 to 4 things she carries; one portion of a material counts as one thing; legendary things, books and custom items cannot be used",
   "level": "one above its highest part, 2 to 4",
   "action": "one, with 1 to 3 effects worth at most 20, 30 or 40 for level 2, 3 or 4",
   "uses": "4, 6 or 8; then it is gone",
   "in_hand": "one effect on her, 5% for each level",
   "drawing": "1 to 12 plain shapes, checked, in one color",
   "energy": 30,
   "seconds": 10,
   "most_in_a_world": 64,
   "name": "kept for good in that world, and never the same as another item",
   "not": "a part of any recipe, a legendary, or a copy"
  }
 },
 "planet": {
  "asked_for": "random weather; a night and day cycle; rotation dynamics in each planet's definition; her location as an azimuth and altitude that map cleanly to 60 x 60 degree sections of the sphere; a fog of unknown over air, land and sea; a new section written by an LLM at the edge; all worlds and her stats saved in real time",
  "code": "/mnt/project-files/game/planet/planet.js; node planet/test.js checks it",
  "globe": {
   "sections": 18,
   "columns": 6,
   "rows": 3,
   "section_degrees": [
    60,
    60
   ],
   "section_is": "one map of 64 x 64 cells, with all 24 levels",
   "cell_degrees": 0.9375,
   "azimuth": "60 * column + 0.9375 * x, 0 to 360, growing to the east",
   "altitude": "90 - 60 * row - 0.9375 * y: 90 is the north pole, 0 the equator, -90 the south pole",
   "home": "column 0, row 1: the map that exists today, unchanged; every other planet's first map is the same section of it",
   "flat": "maps stay square, so land near a pole looks wider than it is",
   "edges": "east and west go round; between rows, north meets south",
   "poles": "stepping over the top or bottom edge brings her to the section halfway round the globe, 180 degrees on, at the same edge and x, and turns the way she faces by 180 degrees. Going straight on, she goes south again",
   "position_by_zone": {
    "Sea, Land, Air": [
     "world",
     "star",
     "body",
     "section",
     "x",
     "y",
     "depth"
    ]
   },
   "from_space": "from an orbit at height 4 or less she can come down on any section she knows",
   "corners": "where four sections meet, she crosses one edge at a time"
  },
  "speaking": "she never says azimuth, altitude or a section's number; from another section she says how many lands away: 'two lands east of where we began, and one north'. The page may show the two numbers",
  "rotation": {
   "in_each_planet": [
    "day_seconds",
    "tilt_degrees",
    "direction",
    "year_days",
    "start_hour"
   ],
   "home": {
    "day_seconds": 1200,
    "tilt_degrees": 23,
    "direction": 1,
    "year_days": 24,
    "start_hour": 9
   },
   "others": "from the world's seed: a day of 600 to 3,600 seconds, a tilt of 0 to 45 degrees, a year of 12 to 48 days; 1 in 8 turns the other way, so its sun rises in the west",
   "clock": "the world's time, which stands still while the world is paused",
   "seasons": "the tilt moves the sun north and south over the year, so the poles have days and nights that last for many turns",
   "parts": "day from 10 degrees up, night from 6 degrees under the horizon, dawn and dusk between",
   "computed": "for a cell's own azimuth and altitude; once a second for patches of 8 x 8 cells is close enough",
   "space": "no day or night in orbit",
   "liminal": "none"
  },
  "night": {
   "light": "0.05 to 1 from Planet.daylight(), times the weather's; what she sees in visible, near infrared and ultraviolet light is multiplied by it; far infrared, X-ray, radio, microwave and gamma are not",
   "lights": "Lantern, Torch and other lights work at full strength at night",
   "light_eaters": "light income is multiplied by Planet.growth(), which averages 1 over each day, so a day feeds a plant as much as before; when it is under 0.1 they rest at a quarter of the cost. Weather does not change it",
   "awake": {
    "night": [
     "Bat",
     "Moth",
     "Octopus",
     "Axolotl",
     "Wolf",
     "Moray eel",
     "Hagfish",
     "Brown bear",
     "Red fox",
     "Spotted hyena",
     "Burying beetle",
     "Great horned owl",
     "Flying fox",
     "Clouded leopard",
     "Ghost crab",
     "Flying squirrel",
     "Tiger",
     "Sea urchin"
    ],
    "dawn_and_dusk": [
     "Wolf",
     "Great white shark",
     "Red fox",
     "Hare",
     "Kangaroo",
     "Tiger",
     "Brown bear",
     "Spotted hyena",
     "Bison",
     "Saltwater crocodile"
    ],
    "day": [
     "Honeybee",
     "Arctic tern",
     "Crow",
     "Bar-headed goose",
     "Mudskipper",
     "Mantis shrimp",
     "Barracuda",
     "Green sea turtle",
     "Parrotfish",
     "Giant tortoise",
     "Golden eagle",
     "Peregrine falcon",
     "Dragonfly",
     "Griffon vulture",
     "Marabou stork",
     "Hummingbird",
     "Monarch butterfly",
     "Macaw",
     "Marine iguana",
     "Andean condor",
     "Alpine bumblebee"
    ],
    "any": "all others"
   },
   "asleep": "outside its hours a creature moves at half speed and hunts only when it is under half its store",
   "her": "she is never made to sleep",
   "her_view": "dims at night but never to black: the light to the power 0.45"
  },
  "weather": {
   "kinds": "WEATHER in planet.js: 10 kinds, each with how often it comes in cold, mild and warm places, how long it lasts, and what it does",
   "where": "one weather for each section, over Air, Treetops, Land, Shore and the top level of the Sea; none in deeper water, in Space or in Liminal spaces",
   "drawn": "at random from the section's seed and a count, so it is the same after a reload; the same kind never comes twice in a row, except clear",
   "change": "20 seconds from one to the next",
   "lightning": "in a storm, every 20 seconds or so, on the highest thing in a random cell; a creature there loses 1 iron from each end. Never on her, and never on the body she is in",
   "shown": "on the map, in her view and by sound",
   "weather_machine": "carrying a Weather machine or Weather station lets her set the weather of her section for 300 seconds; it costs no use",
   "table": [
    {
     "name": "clear",
     "often": [
      5,
      6,
      7
     ],
     "seconds": [
      180,
      600
     ],
     "does": {}
    },
    {
     "name": "cloudy",
     "often": [
      5,
      5,
      3
     ],
     "seconds": [
      180,
      480
     ],
     "does": {
      "light": 0.7
     }
    },
    {
     "name": "wind",
     "often": [
      3,
      3,
      2
     ],
     "seconds": [
      120,
      360
     ],
     "does": {
      "fliers_speed": 0.8,
      "carries_drifters": 2,
      "scent_reach": 0.7
     }
    },
    {
     "name": "rain",
     "often": [
      1,
      4,
      4
     ],
     "seconds": [
      120,
      420
     ],
     "does": {
      "light": 0.6,
      "vision": 0.8,
      "sound_db": -5,
      "plants_regrow": 2
     }
    },
    {
     "name": "storm",
     "often": [
      0,
      1,
      2
     ],
     "seconds": [
      60,
      180
     ],
     "does": {
      "light": 0.4,
      "vision": 0.6,
      "sound_db": -10,
      "fliers_speed": 0.6,
      "plants_regrow": 2,
      "message_reach": 0.7,
      "lightning_every_seconds": 20
     }
    },
    {
     "name": "fog",
     "often": [
      2,
      2,
      1
     ],
     "seconds": [
      120,
      360
     ],
     "does": {
      "light": 0.8,
      "vision": 0.5,
      "message_reach": 0.9
     }
    },
    {
     "name": "snow",
     "often": [
      5,
      1,
      0
     ],
     "seconds": [
      180,
      480
     ],
     "does": {
      "light": 0.8,
      "vision": 0.7,
      "sound_db": -8,
      "walkers_speed": 0.8,
      "plants_regrow": 0.5
     }
    },
    {
     "name": "hail",
     "often": [
      1,
      1,
      0
     ],
     "seconds": [
      30,
      90
     ],
     "does": {
      "vision": 0.7,
      "fliers_speed": 0.7,
      "rest_cost": 1.25
     }
    },
    {
     "name": "heat wave",
     "often": [
      0,
      1,
      3
     ],
     "seconds": [
      180,
      420
     ],
     "does": {
      "rest_cost": 1.25,
      "walkers_speed": 0.9
     }
    },
    {
     "name": "aurora",
     "often": [
      3,
      0,
      0
     ],
     "seconds": [
      120,
      300
     ],
     "only": "night",
     "does": {
      "light_at_least": 0.35,
      "channels": 1
     }
    }
   ]
  },
  "fog": {
   "sheets": [
    "Air",
    "Land",
    "Sea"
   ],
   "air": "levels 8 to 16",
   "land": "Land and Shore, levels 17 and 18",
   "sea": "Sea and Deep dark",
   "cell": "one bit for each cell across in each sheet, 1,536 bytes for a section",
   "lifts": "in the sheet she is in, within half of her Vision of where she is or where a scout she sent is, 8 cells at the start; over land or sea in the Air, the sheet below as well, within a quarter of her Vision",
   "stays": "for good",
   "hides": "on the map: the ground, creatures, food, items and portals, drawn as mist. Her own view is not changed",
   "she": "is not told what is under it; 'Look for' still gives a direction through it",
   "items": "what an item shows, it shows through the fog for its time; an Atlas also lifts the fog of the whole section",
   "start": "8 cells round the place where she is when this first runs, and round every place she has named",
   "space": "orbits and Liminal spaces have no fog",
   "shore": "on the Shore she uncovers both the Land and the Sea sheet"
  },
  "new_sections": {
   "when": "she comes within 12 cells of an edge with nothing known behind it: her companion's Claude is asked then, so the land is ready when she gets there",
   "asks": "one call for each new section, two if the first is refused; it gets Planet.words(), what the sections beside it are like, and how warm that part of the globe is",
   "checked": "Planet.check(); it can choose only the shape, the share of water, hills, warmth, wetness, food, which species are common, one landmark of eleven, or none, and two lines of text",
   "otherwise": "no answer in 20 seconds, no usage left, or refused twice: Planet.byRule() makes one, at no cost",
   "made": "the simulator draws the map from the recipe and a seed, and the coast goes on over every edge already known; then mountains, one portal each in Air and Land, creatures, food and items by the same rules as the first map",
   "stays": "for good: the recipe, the seed and what has happened there; no edge is written twice",
   "mist": "if it is not ready she waits at the edge in mist, at most 20 seconds",
   "own_goals": "when she goes exploring by herself, each call counts as one plan of her hourly number",
   "limits": {
    "at_most_an_hour": 20,
    "many": "twice as many at the start",
    "few": "half as many, at least 2",
    "food_total": "the portions a cell holds stay; only how often it grows back changes"
   },
   "all_18": "the planet is whole: no more edges and no more calls on it. She sees it as a turning globe, can come down anywhere on it from orbit, and earns 'The whole globe'. New land is then on the other 63 planets of the world, and in other worlds"
  },
  "landmarks": {
   "stone circle": "sounds made inside it come back twice as loud",
   "giant tree": "light-eaters within 6 cells grow twice as fast",
   "hot spring": "rest costs nothing within 3 cells",
   "old wreck": "one item of level 2 lies in it",
   "great arch": "messages sent through it go twice as far",
   "crater": "one Fallen star lies in it",
   "whale bones": "Bone can be collected here",
   "sleeping giant": "one of the hills breathes; it does nothing else",
   "broken tower": "one book lies in it",
   "field of flowers": "Nectar grows on the ground here",
   "black pool": "it shows the sky of another body"
  },
  "only_near": "only the section she is in runs. The others stand still and are kept as she left them",
  "saved": {
   "asked_for": "save all worlds and her stats in real time",
   "proposal": "to be agreed with the simulator",
   "at_once": [
    "a new section",
    "a name",
    "a gene",
    "an achievement",
    "an item made or used up",
    "a block placed or broken"
   ],
   "every_5_seconds_if_changed": [
    "where she is and what she is in",
    "her energy, attributes, skill, inventory and hand",
    "the world's time",
    "the fog of her section",
    "her memory and goals"
   ],
   "every_30_seconds_and_on_leaving": [
    "the creatures of her section: species, place, energy, iron, sex, strand if changed",
    "food, sources and items on the ground",
    "the weather's count"
   ],
   "one_record_each": "Daughter, each world, each planet, each section",
   "on_close": "saved again when the page is hidden or closed",
   "back": "everything is as it was; no time has passed",
   "never_saved": [
    "microphone sound",
    "a real location or its label",
    "pictures given for companion genomes"
   ],
   "failure": "she says so after 60 seconds without a save",
   "as_built": "Daughter every 5 seconds, maps every 30 seconds, a planet's sections and fog at once or within 5 seconds"
  },
  "landmarks_not_working_yet": [
   "whale bones",
   "broken tower",
   "black pool",
   "sleeping giant"
  ],
  "tested": "simulator thread, 2026-12-26: 20 worlds of one hour with day, night and weather: wolf gone in 7, octopus in 2, caribou in 1. With wolves awake at every hour the wolf was still gone in 7, so their hours are not the cause; 4 without day and night is within chance of 7. If wolves should be safer, try their food or the weather",
  "landmark_kinds": [
   "stone circle",
   "giant tree",
   "hot spring",
   "old wreck",
   "great arch",
   "crater",
   "whale bones",
   "sleeping giant",
   "broken tower",
   "field of flowers",
   "black pool",
   "none"
  ]
 },
 "notices": {
  "file": "/mnt/project-files/game/planet/notices.json",
  "count": 24
 },
 "jam": {
  "file": "/mnt/project-files/game/jam/jam.json",
  "code": "/mnt/project-files/game/jam/jam.js",
  "steps": [
   "Start a jam",
   "Change the jam"
  ],
  "data": {
   "chairs": [
    "Percussion",
    "Bass",
    "Vocals",
    "Guitar",
    "Winds",
    "Brass"
   ],
   "levels": [
    {
     "level": 1,
     "needs": "the gene",
     "degrees": 5,
     "notes_in_a_bar": 4,
     "at_once": 1,
     "options_of_her_own": 2,
     "calls_within": 16
    },
    {
     "level": 2,
     "needs": "32 bars played on it",
     "bars": 32,
     "degrees": 8,
     "notes_in_a_bar": 6,
     "at_once": 1,
     "options_of_her_own": 3,
     "calls_within": 20
    },
    {
     "level": 3,
     "needs": "128 bars played on it, in at least 3 jams",
     "bars": 128,
     "jams": 3,
     "degrees": 12,
     "notes_in_a_bar": 8,
     "at_once": 2,
     "options_of_her_own": 3,
     "calls_within": 24,
     "solo": true
    },
    {
     "level": 4,
     "needs": "320 bars played on it, 64 of them with a full band",
     "bars": 320,
     "bars_full_band": 64,
     "degrees": 15,
     "notes_in_a_bar": 12,
     "at_once": 3,
     "options_of_her_own": 4,
     "calls_within": 28,
     "solo": true
    },
    {
     "level": 5,
     "needs": "640 bars played on it, in at least 3 zones",
     "bars": 640,
     "zones": 3,
     "degrees": 21,
     "notes_in_a_bar": 16,
     "at_once": 4,
     "options_of_her_own": 4,
     "calls_within": 32,
     "solo": true
    }
   ],
   "instruments": [
    {
     "name": "Drum kit",
     "chair": "Percussion",
     "needs": {
      "Wood": 1,
      "Fiber": 1,
      "Copper ore": 1
     },
     "gene": "Thunder Hands"
    },
    {
     "name": "Hand drum",
     "chair": "Percussion",
     "needs": {
      "Clay": 1,
      "Fiber": 1
     },
     "gene": "Heartbeat Palm"
    },
    {
     "name": "Upright bass",
     "chair": "Bass",
     "needs": {
      "Wood": 2,
      "Fiber": 1,
      "Resin": 1
     },
     "gene": "Deep Walker"
    },
    {
     "name": "Electric bass",
     "chair": "Bass",
     "needs": {
      "Wood": 1,
      "Copper": 1
     },
     "gene": "Low Current"
    },
    {
     "name": "Lead voice",
     "chair": "Vocals",
     "needs": null,
     "gene": "Front Song"
    },
    {
     "name": "Harmony voice",
     "chair": "Vocals",
     "needs": null,
     "gene": "Second Song"
    },
    {
     "name": "Acoustic guitar",
     "chair": "Guitar",
     "needs": {
      "Wood": 1,
      "Fiber": 1,
      "Resin": 1
     },
     "gene": "Six Small Roads"
    },
    {
     "name": "Electric guitar",
     "chair": "Guitar",
     "needs": {
      "Wood": 1,
      "Copper": 1,
      "Iron ore": 1
     },
     "gene": "Lightning String"
    },
    {
     "name": "Flute",
     "chair": "Winds",
     "needs": {
      "Bone": 1,
      "Resin": 1
     },
     "gene": "Bird Breath"
    },
    {
     "name": "Saxophone",
     "chair": "Winds",
     "needs": {
      "Copper": 1,
      "Fiber": 1
     },
     "gene": "Night Reed"
    },
    {
     "name": "Trumpet",
     "chair": "Brass",
     "needs": {
      "Shell": 1,
      "Copper ore": 1
     },
     "gene": "Morning Brass"
    },
    {
     "name": "Trombone",
     "chair": "Brass",
     "needs": {
      "Copper": 2,
      "Resin": 1
     },
     "gene": "Long Slide"
    }
   ],
   "band": {
    "Octopus": {
     "plays": [
      "Hand drum",
      "Acoustic guitar"
     ],
     "with": "eight arms"
    },
    "Coral": {
     "plays": [
      "Trombone",
      "Hand drum"
     ],
     "with": "ten thousand small mouths"
    },
    "Humpback whale": {
     "plays": [
      "Lead voice",
      "Upright bass"
     ],
     "with": "its own song"
    },
    "Mantis shrimp": {
     "plays": [
      "Drum kit",
      "Electric bass"
     ],
     "with": "the snap of its clubs"
    },
    "Giant kelp": {
     "plays": [
      "Flute",
      "Upright bass"
     ],
     "with": "water moving through its stalks"
    },
    "Elephant": {
     "plays": [
      "Trombone",
      "Upright bass"
     ],
     "with": "its trunk, and a rumble under it"
    },
    "Wolf": {
     "plays": [
      "Lead voice",
      "Saxophone"
     ],
     "with": "its howl"
    },
    "Oak": {
     "plays": [
      "Flute",
      "Hand drum"
     ],
     "with": "wind in its leaves and knocks on its trunk"
    },
    "Caribou": {
     "plays": [
      "Drum kit",
      "Trumpet"
     ],
     "with": "clicking feet, and a call"
    },
    "Fungal network": {
     "plays": [
      "Acoustic guitar",
      "Electric bass"
     ],
     "with": "threads pulled tight between roots"
    },
    "Honeybee": {
     "plays": [
      "Trumpet",
      "Electric bass"
     ],
     "with": "a buzz with an edge"
    },
    "Dandelion seed": {
     "plays": [
      "Flute",
      "Hand drum"
     ],
     "with": "its small parachute"
    },
    "Arctic tern": {
     "plays": [
      "Harmony voice",
      "Trumpet"
     ],
     "with": "a call made for long distances"
    },
    "Bat": {
     "plays": [
      "Drum kit",
      "Electric guitar"
     ],
     "with": "clicks, slowed until she can hear them"
    },
    "Crow": {
     "plays": [
      "Electric guitar",
      "Lead voice"
     ],
     "with": "a stick, and an opinion"
    },
    "Lichen": {
     "plays": [
      "Hand drum",
      "Flute"
     ],
     "with": "a crust that taps as it dries"
    },
    "Tardigrade": {
     "plays": [
      "Upright bass",
      "Drum kit"
     ],
     "with": "eight slow feet"
    },
    "Sail-ray": {
     "plays": [
      "Electric guitar",
      "Saxophone"
     ],
     "with": "the edge of its sail"
    },
    "Star lily": {
     "plays": [
      "Trumpet",
      "Harmony voice"
     ],
     "with": "its open flower"
    },
    "Deinococcus": {
     "plays": [
      "Harmony voice",
      "Electric bass"
     ],
     "with": "four cells, four notes"
    },
    "Moth": {
     "plays": [
      "Hand drum",
      "Flute"
     ],
     "with": "the beat of its wings"
    },
    "Axolotl": {
     "plays": [
      "Lead voice",
      "Electric bass"
     ],
     "with": "a small round song, and bubbles"
    },
    "Mudskipper": {
     "plays": [
      "Upright bass",
      "Drum kit"
     ],
     "with": "its tail on wet mud"
    },
    "Bar-headed goose": {
     "plays": [
      "Trumpet",
      "Saxophone"
     ],
     "with": "its honk"
    },
    "Siphonophore": {
     "plays": [
      "Acoustic guitar",
      "Saxophone"
     ],
     "with": "forty meters of string"
    },
    "Orca": {
     "plays": [
      "Harmony voice",
      "Trombone"
     ],
     "with": "the calls of her family"
    },
    "Great white shark": {
     "plays": [
      "Electric bass",
      "Drum kit"
     ],
     "with": "a heartbeat that is not its own"
    },
    "Moray eel": {
     "plays": [
      "Saxophone",
      "Upright bass"
     ],
     "with": "a mouth that opens and closes in time"
    },
    "Barracuda": {
     "plays": [
      "Electric guitar",
      "Trumpet"
     ],
     "with": "a very straight line"
    },
    "Hagfish": {
     "plays": [
      "Trombone",
      "Acoustic guitar"
     ],
     "with": "it slides from note to note"
    },
    "Spider crab": {
     "plays": [
      "Acoustic guitar",
      "Hand drum"
     ],
     "with": "ten long legs"
    },
    "Green sea turtle": {
     "plays": [
      "Hand drum",
      "Flute"
     ],
     "with": "its shell, and one long breath"
    },
    "Manatee": {
     "plays": [
      "Harmony voice",
      "Upright bass"
     ],
     "with": "small squeaks from a large friend"
    },
    "Sea urchin": {
     "plays": [
      "Hand drum",
      "Acoustic guitar"
     ],
     "with": "all its spines, one after another"
    },
    "Parrotfish": {
     "plays": [
      "Drum kit",
      "Trumpet"
     ],
     "with": "a beak on coral"
    },
    "Tiger": {
     "plays": [
      "Lead voice",
      "Electric bass"
     ],
     "with": "a roar you feel before you hear"
    },
    "Brown bear": {
     "plays": [
      "Upright bass",
      "Trombone"
     ],
     "with": "a scratch on a big tree"
    },
    "Red fox": {
     "plays": [
      "Harmony voice",
      "Acoustic guitar"
     ],
     "with": "a bark at the edge of the light"
    },
    "Stoat": {
     "plays": [
      "Drum kit",
      "Flute"
     ],
     "with": "a dance too fast to follow"
    },
    "Spotted hyena": {
     "plays": [
      "Lead voice",
      "Saxophone"
     ],
     "with": "a laugh that climbs"
    },
    "Burying beetle": {
     "plays": [
      "Hand drum",
      "Electric guitar"
     ],
     "with": "wing cases rubbed together"
    },
    "Hare": {
     "plays": [
      "Drum kit",
      "Flute"
     ],
     "with": "one back foot"
    },
    "Giant tortoise": {
     "plays": [
      "Upright bass",
      "Hand drum"
     ],
     "with": "one note, held for a verse"
    },
    "Bison": {
     "plays": [
      "Drum kit",
      "Trombone"
     ],
     "with": "hooves"
    },
    "Kangaroo": {
     "plays": [
      "Electric bass",
      "Hand drum"
     ],
     "with": "its tail on hard ground"
    },
    "Golden eagle": {
     "plays": [
      "Flute",
      "Trumpet"
     ],
     "with": "a thin whistle from very high"
    },
    "Great horned owl": {
     "plays": [
      "Upright bass",
      "Harmony voice"
     ],
     "with": "four soft hoots"
    },
    "Peregrine falcon": {
     "plays": [
      "Electric guitar",
      "Trumpet"
     ],
     "with": "the air it cuts"
    },
    "Dragonfly": {
     "plays": [
      "Electric guitar",
      "Drum kit"
     ],
     "with": "four wings that keep their own time"
    },
    "Griffon vulture": {
     "plays": [
      "Saxophone",
      "Hand drum"
     ],
     "with": "a hiss with feeling"
    },
    "Marabou stork": {
     "plays": [
      "Hand drum",
      "Trombone"
     ],
     "with": "a clap of its beak"
    },
    "Hummingbird": {
     "plays": [
      "Flute",
      "Electric bass"
     ],
     "with": "a hum, and that is its name"
    },
    "Monarch butterfly": {
     "plays": [
      "Acoustic guitar",
      "Flute"
     ],
     "with": "wings opened and closed"
    },
    "Flying fox": {
     "plays": [
      "Harmony voice",
      "Acoustic guitar"
     ],
     "with": "an argument in a tree"
    },
    "Macaw": {
     "plays": [
      "Lead voice",
      "Saxophone"
     ],
     "with": "whatever it heard last"
    },
    "Comet hound": {
     "plays": [
      "Lead voice",
      "Saxophone"
     ],
     "with": "a howl in its own field"
    },
    "Shade leviathan": {
     "plays": [
      "Electric bass",
      "Trombone"
     ],
     "with": "a note too low for anyone"
    },
    "Ring eel": {
     "plays": [
      "Electric guitar",
      "Flute"
     ],
     "with": "a spark run along its side"
    },
    "Spark spider": {
     "plays": [
      "Acoustic guitar",
      "Electric guitar"
     ],
     "with": "its web, plucked"
    },
    "Dust crab": {
     "plays": [
      "Hand drum",
      "Drum kit"
     ],
     "with": "claws and a small stone"
    },
    "Wreck worm": {
     "plays": [
      "Trombone",
      "Electric bass"
     ],
     "with": "an old hull that rings"
    },
    "Crater hopper": {
     "plays": [
      "Drum kit",
      "Trumpet"
     ],
     "with": "landings"
    },
    "Regolith snail": {
     "plays": [
      "Upright bass",
      "Flute"
     ],
     "with": "a slow scrape"
    },
    "Glass beetle": {
     "plays": [
      "Trumpet",
      "Harmony voice"
     ],
     "with": "a wing case that rings like a glass"
    },
    "Halo jelly": {
     "plays": [
      "Harmony voice",
      "Flute"
     ],
     "with": "many of them on one chord"
    },
    "Saltwater crocodile": {
     "plays": [
      "Electric bass",
      "Drum kit"
     ],
     "with": "a rumble that makes the water dance"
    },
    "Giant squid": {
     "plays": [
      "Acoustic guitar",
      "Upright bass"
     ],
     "with": "ten arms, two of them very long"
    },
    "Clouded leopard": {
     "plays": [
      "Harmony voice",
      "Electric guitar"
     ],
     "with": "a call from the next tree"
    },
    "Anglerfish": {
     "plays": [
      "Trumpet",
      "Harmony voice"
     ],
     "with": "a large mouth"
    },
    "Ghost crab": {
     "plays": [
      "Drum kit",
      "Acoustic guitar"
     ],
     "with": "one claw on the other"
    },
    "Andean condor": {
     "plays": [
      "Saxophone",
      "Flute"
     ],
     "with": "wind through its longest feathers"
    },
    "Marine iguana": {
     "plays": [
      "Trumpet",
      "Hand drum"
     ],
     "with": "a sneeze, on the beat"
    },
    "Sloth": {
     "plays": [
      "Lead voice",
      "Upright bass"
     ],
     "with": "one long high note, when it gets to it"
    },
    "Flying squirrel": {
     "plays": [
      "Flute",
      "Harmony voice"
     ],
     "with": "chirps nobody else can hear"
    },
    "Alpine bumblebee": {
     "plays": [
      "Electric bass",
      "Trumpet"
     ],
     "with": "a buzz in thin air"
    }
   }
  }
 },
 "as_built": {
  "note": "choices the simulator made where the rules left room, 2026-12-26",
  "list": [
   "in her hand, a thing she joined herself works as all its parts do in hand",
   "Destiny turns the first failed chance in each 60 seconds",
   "going back in time uses the nearest record, one every 20 seconds; the clock keeps running",
   "new worlds are numbered from 100",
   "'pushed' has no effect until something pushes her",
   "a legendary inside a bigger object still counts as existing",
   "a creature refuses Gather only at the start, if it is hunting or fleeing",
   "not built: the Scrying glass's view of another body",
   "with Tern Compass, Look for is instant and free",
   "meeting the same creature again counts after a minute without it"
  ]
 },
 "life": {
  "asked_for": "10 more animals in each zone; on each planet one alpha predator, one beta predator, one scavenger and three herbivores",
  "read_as": "species, not single creatures: each of the six is a population that breeds. Unconfirmed",
  "species": 75,
  "animals_by_zone": {
   "Sea": 13,
   "Land": 13,
   "Air": 14,
   "Space": 12,
   "Liminal": 15
  },
  "data": "species.json: role and realm of each; species/new50.py and species/build.py make it",
  "roles": {
   "alpha": "eats the beta and herbivores",
   "beta": "eats herbivores",
   "scavenger": "lives on what is left, and on litter or dust",
   "herbivore": "eats what grows",
   "foundation": "what the others live on. Not counted among the six, and on every planet or orbit"
  },
  "foundation": [
   "Oak",
   "Giant kelp",
   "Coral",
   "Dandelion seed",
   "Fungal network",
   "Lichen",
   "Star lily",
   "Deinococcus"
  ],
  "cast": {
   "code": "planet/cast.js, Cast.world(species, seed); node planet/cast.test.js checks it",
   "planet": "6 species: alpha, beta and scavenger from the Sea, Land, Air or a border, and one herbivore each for Sea, Land and Air. The two hunters come from different realms, and each has a herbivore to eat",
   "orbit": "space round a planet has six of its own, all from Space",
   "liminal": "a Liminal space has no cast, because no creatures are simulated there; the Liminal zone's animals live on the borders of planets: shore, treetops, thin air and deep dark",
   "all_sections": "one cast for the whole planet, on all 18 sections",
   "home": {
    "alpha": "Wolf",
    "beta": "Bat",
    "scavenger": "Crow",
    "herbivore": [
     "Humpback whale",
     "Caribou",
     "Honeybee"
    ],
    "why": "the same in every world, so the first genes and items are within reach"
   },
   "every_species_somewhere": "each of the 67 lives on at least 5 of the 64 planets or orbits of every world"
  },
  "newcomers": {
   "every_seconds": 600,
   "when": "a species of the cast or a foundation species has fewer than 2 left on the map",
   "then": "4 arrive together, somewhere in its own zone, at three quarters of a full store",
   "why": "a planet never stays without one of its six"
  },
  "eats": "by rule from role, realm and size: species/build.py. On a planet a hunter meets only the prey in its cast",
  "sections_with_more_or_fewer": "'many' and 'few' of a new section choose from this planet's cast and its foundation: Planet.check(recipe, here), Planet.words(here), Planet.byRule(seed, id, here). A name in an old section that does not live here is ignored",
  "saved_worlds": {
   "when": "once, the first time an older save is opened",
   "stay": "species in the cast and the foundation, as they were saved; the body she is in, her followers, and any creature she wrote a pattern into, until they die",
   "leave": "all others: they have gone to the planets where their kind lives",
   "arrive": "species of the cast that were not there, in the starting numbers",
   "she_says": "Some of them have moved on. There are new tracks here.",
   "kept": "names, places, items, genes, memory, sections and fog do not change"
  },
  "tested": "in a copy of the simulator with these start numbers, scraps and newcomers: 10 planets with their orbits, 4 worlds each, one hour. Every species was alive at the end. Newcomers were needed most by Andean condor, Griffon vulture, Marabou stork, Stoat, Hagfish and Peregrine falcon",
  "band": "all 75 can play (jam/jam.json). On about 1 planet in 9 no animal sings, so there she is the singer or the band plays without one"
 },
 "automata": {
  "version": 2,
  "status": "AG approved the list on 2026-12-26, if each planet has a pack animal and one that refines and collects",
  "asked_for": "program the appropriate animals to collect a type of item, scout, refine into an item, build something, follow something, look for something, and return to a location after; then: add transfer too",
  "jobs": {
   "collect": {
    "told": [
     "one item or material",
     "how many"
    ],
    "does": "goes to the nearest source it can reach and gathers with Gather's times and limits, paid from its own energy; also picks up things that turned up by themselves, never what somebody put down",
    "full": "brings a full load to the return place, then goes again until the number is reached",
    "ends": "number reached, or no source left on this map"
   },
   "scout": {
    "told": [
     "a direction, or all around",
     "how long, 10 minutes at most"
    ],
    "does": "goes out, lifts the fog where it passes, and notes creatures, sources and unnamed places",
    "ends": "time is up; it reports on its return"
   },
   "refine": {
    "told": [
     "a material it can make",
     "how many"
    ],
    "does": "uses the needs, seconds and energy in materials_rules.refining",
    "starts_only_if": "Daughter and her companion are linked and she has the Astral Spirit Mother gene, when the job is given",
    "energy": "its own, not hers; paid in parts if the cost is over half its store, resting and eating between them",
    "parts_from": "what it carries, and what lies within 1.5 cells; it fetches from up to 12 cells away",
    "ends": "number reached, or parts still missing after 10 minutes"
   },
   "build": {
    "told": [
     "blocks: wall, ring, floor or tower, its size and material; or one level 2 object"
    ],
    "does": "places one block at a time, or joins the object's parts",
    "parts_from": "what it carries, and what lies within 1.5 cells; it fetches from up to 12 cells away",
    "ends": "finished, or parts still missing after 10 minutes"
   },
   "follow": {
    "told": [
     "one creature, a species, or Daughter",
     "how long"
    ],
    "does": "stays within 3 cells and does not strike what it follows",
    "ends": "time is up, or it has lost the trail for 60 seconds; it reports where, as a general direction"
   },
   "look_for": {
    "told": [
     "one item, material, species or kind of place"
    ],
    "does": "searches with its own senses until it finds one, touches nothing, and remembers the place",
    "ends": "found, or the reachable map has been searched; the find can be the target of the next job"
   },
   "transfer": {
    "told": [
     "what and how many, or all there is",
     "from an animal or a place, or what it carries now",
     "to an animal, Daughter or a place"
    ],
    "does": "takes from the load of an animal at work or from what lies there, brings it over in as many trips as its load needs, and hands it over; what the other has no room for is laid beside it",
    "ends": "the number is over, or there is no more, or nothing came for 10 minutes"
   },
   "return": {
    "told": [
     "a place: where it started, a named place, or Daughter"
    ],
    "does": "goes there, puts down its load and reports",
    "ends": "it is there"
   },
   "program": {
    "steps": "1 to 6 jobs in order",
    "always_last": "return; not for a workshop, which stays where it is",
    "repeat": "once, a number of times, or until stopped",
    "a_job_that_cannot_finish": "is skipped, and said in the report",
    "one_program_per_animal": true,
    "running_at_once": 6,
    "a_round_that_came_to_nothing": "is tried again after 60 seconds"
   },
   "giving_a_program": {
    "who": "her companion or Daughter",
    "from": "within 1.5 cells, or by a call it can hear",
    "agrees": "daughter.follow_chance, as for any command; ask again after 60 seconds"
   },
   "goes_first": [
    "staying alive",
    "eating when hungry",
    "a spoken command from Daughter",
    "a jam",
    "its program",
    "its own wandering"
   ],
   "manners": "while it has a program it does not hunt Daughter or others with a program",
   "if_it_dies": "the program ends and its load lies where it fell",
   "range": "its own planet section, in its own zone; one that flies also comes down to the Treetops, Land and Shore, one of the Land to the Shore, and one of the Shore to the Land",
   "load": {
    "Tiny": 1,
    "Small": 2,
    "Medium": 4,
    "Large": 8,
    "Giant": 16,
    "counts": "items or portions"
   },
   "report": "Daughter says it, with general directions and never coordinates",
   "pack_animal": "the land herbivore of every planet: it collects, transfers, and carries at least 4"
  },
  "animals": [
   {
    "name": "Octopus",
    "zone": "Sea",
    "realm": "sea",
    "role": "beta",
    "kind": "automaton",
    "jobs": [
     "collect",
     "build",
     "look_for",
     "transfer",
     "return"
    ],
    "refines": [],
    "load": 4,
    "pack": false,
    "cells_per_second": 1.0,
    "why": "Eight arms that open, carry and join. It works alone."
   },
   {
    "name": "Coral",
    "zone": "Sea",
    "realm": "sea",
    "role": "foundation",
    "kind": "workshop",
    "jobs": [
     "refine",
     "build"
    ],
    "refines": [
     {
      "material": "Mortar",
      "needs": {
       "Shell": 2,
       "Sand": 1
      },
      "energy": 10,
      "payments": 1.0
     },
     {
      "material": "Concrete",
      "needs": {
       "Stone": 2,
       "Mortar": 1,
       "Sand": 1
      },
      "energy": 20,
      "payments": 1.0
     }
    ],
    "load": 0,
    "pack": false,
    "cells_per_second": 0,
    "why": "A workshop on the seabed. It lays blocks around itself."
   },
   {
    "name": "Humpback whale",
    "zone": "Sea",
    "realm": "sea",
    "role": "herbivore",
    "kind": "automaton",
    "jobs": [
     "collect",
     "scout",
     "follow",
     "transfer",
     "return"
    ],
    "refines": [],
    "load": 16,
    "pack": false,
    "cells_per_second": 1.5,
    "why": "The biggest load in the sea, and its hearing reaches far."
   },
   {
    "name": "Mantis shrimp",
    "zone": "Sea",
    "realm": "sea",
    "role": "scavenger",
    "kind": "workshop",
    "jobs": [
     "refine"
    ],
    "refines": [
     {
      "material": "Mortar",
      "needs": {
       "Shell": 2,
       "Sand": 1
      },
      "energy": 10,
      "payments": 1.0
     }
    ],
    "load": 0,
    "pack": false,
    "cells_per_second": 0,
    "why": "Cracks shells at its burrow. It never travels."
   },
   {
    "name": "Giant kelp",
    "zone": "Sea",
    "realm": "sea",
    "role": "foundation",
    "kind": "none",
    "jobs": [],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 0.5,
    "why": "A place to shelter, not a worker."
   },
   {
    "name": "Orca",
    "zone": "Sea",
    "realm": "sea",
    "role": "alpha",
    "kind": "automaton",
    "jobs": [
     "scout",
     "follow",
     "look_for",
     "return"
    ],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 0.5,
    "why": "Tracks, calls and hunts for things as a family."
   },
   {
    "name": "Great white shark",
    "zone": "Sea",
    "realm": "sea",
    "role": "alpha",
    "kind": "automaton",
    "jobs": [
     "look_for",
     "return"
    ],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 1.5,
    "why": "Finds one thing by scent and spark, and is no use for much else."
   },
   {
    "name": "Moray eel",
    "zone": "Sea",
    "realm": "sea",
    "role": "beta",
    "kind": "none",
    "jobs": [],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 1.0,
    "why": "Waits in a hole. It will not run errands."
   },
   {
    "name": "Barracuda",
    "zone": "Sea",
    "realm": "sea",
    "role": "beta",
    "kind": "none",
    "jobs": [],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 1.5,
    "why": "One burst, then it is tired."
   },
   {
    "name": "Hagfish",
    "zone": "Sea",
    "realm": "sea",
    "role": "scavenger",
    "kind": "automaton",
    "jobs": [
     "collect",
     "refine",
     "look_for",
     "transfer",
     "return"
    ],
    "refines": [
     {
      "material": "Mortar",
      "needs": {
       "Shell": 2,
       "Sand": 1
      },
      "energy": 10,
      "payments": 1.0
     },
     {
      "material": "Canvas",
      "needs": {
       "Fiber": 3,
       "Resin": 1
      },
      "energy": 10,
      "payments": 1.0
     }
    ],
    "load": 2,
    "pack": false,
    "cells_per_second": 1.0,
    "why": "Its slime is a thread, so it weaves. Its nose finds what lies on the bottom."
   },
   {
    "name": "Spider crab",
    "zone": "Sea",
    "realm": "sea",
    "role": "scavenger",
    "kind": "automaton",
    "jobs": [
     "collect",
     "refine",
     "build",
     "transfer",
     "return"
    ],
    "refines": [
     {
      "material": "Mortar",
      "needs": {
       "Shell": 2,
       "Sand": 1
      },
      "energy": 10,
      "payments": 1.0
     }
    ],
    "load": 4,
    "pack": false,
    "cells_per_second": 0.5,
    "why": "Already carries the seabed on its back. Slow."
   },
   {
    "name": "Green sea turtle",
    "zone": "Sea",
    "realm": "sea",
    "role": "herbivore",
    "kind": "automaton",
    "jobs": [
     "collect",
     "scout",
     "transfer",
     "return"
    ],
    "refines": [],
    "load": 4,
    "pack": false,
    "cells_per_second": 1.5,
    "why": "Always finds its way back to one beach."
   },
   {
    "name": "Manatee",
    "zone": "Sea",
    "realm": "sea",
    "role": "herbivore",
    "kind": "automaton",
    "jobs": [
     "collect",
     "follow",
     "transfer",
     "return"
    ],
    "refines": [],
    "load": 8,
    "pack": false,
    "cells_per_second": 1.0,
    "why": "A calm carrier for shallow water."
   },
   {
    "name": "Sea urchin",
    "zone": "Sea",
    "realm": "sea",
    "role": "herbivore",
    "kind": "none",
    "jobs": [],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 0.5,
    "why": "Too slow to send anywhere."
   },
   {
    "name": "Parrotfish",
    "zone": "Sea",
    "realm": "sea",
    "role": "herbivore",
    "kind": "automaton",
    "jobs": [
     "collect",
     "refine",
     "transfer",
     "return"
    ],
    "refines": [
     {
      "material": "Mortar",
      "needs": {
       "Shell": 2,
       "Sand": 1
      },
      "energy": 10,
      "payments": 1.0
     }
    ],
    "load": 2,
    "pack": false,
    "cells_per_second": 1.0,
    "why": "Makes sand, and grinds shell into mortar."
   },
   {
    "name": "Elephant",
    "zone": "Land",
    "realm": "land",
    "role": "herbivore",
    "kind": "automaton",
    "jobs": [
     "collect",
     "build",
     "follow",
     "look_for",
     "transfer",
     "return"
    ],
    "refines": [],
    "load": 16,
    "pack": true,
    "cells_per_second": 0.5,
    "why": "The strongest worker on land, and it remembers places."
   },
   {
    "name": "Wolf",
    "zone": "Land",
    "realm": "land",
    "role": "alpha",
    "kind": "automaton",
    "jobs": [
     "scout",
     "follow",
     "look_for",
     "return"
    ],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 1.0,
    "why": "The best tracker on land. Give it no loads."
   },
   {
    "name": "Oak",
    "zone": "Land",
    "realm": "land",
    "role": "foundation",
    "kind": "none",
    "jobs": [],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 0.5,
    "why": "Rooted. It gives wood and is worth more as a source."
   },
   {
    "name": "Caribou",
    "zone": "Land",
    "realm": "land",
    "role": "herbivore",
    "kind": "automaton",
    "jobs": [
     "collect",
     "follow",
     "transfer",
     "return"
    ],
    "refines": [],
    "load": 8,
    "pack": true,
    "cells_per_second": 1.5,
    "why": "A pack animal that keeps up with anyone."
   },
   {
    "name": "Fungal network",
    "zone": "Land",
    "realm": "land",
    "role": "foundation",
    "kind": "workshop",
    "jobs": [
     "refine"
    ],
    "refines": [
     {
      "material": "Timber",
      "needs": {
       "Wood": 3
      },
      "energy": 10,
      "payments": 1.0
     }
    ],
    "load": 0,
    "pack": false,
    "cells_per_second": 0,
    "why": "A workshop under the ground. Seasons wood where it lies."
   },
   {
    "name": "Tiger",
    "zone": "Land",
    "realm": "land",
    "role": "alpha",
    "kind": "none",
    "jobs": [],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 1.0,
    "why": "Hunts alone, and would hunt the other workers."
   },
   {
    "name": "Brown bear",
    "zone": "Land",
    "realm": "land",
    "role": "alpha",
    "kind": "none",
    "jobs": [],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 0.5,
    "why": "Will not share, and sleeps through the season."
   },
   {
    "name": "Red fox",
    "zone": "Land",
    "realm": "land",
    "role": "beta",
    "kind": "automaton",
    "jobs": [
     "collect",
     "look_for",
     "transfer",
     "return"
    ],
    "refines": [],
    "load": 2,
    "pack": false,
    "cells_per_second": 0.5,
    "why": "Traces small things and stores them."
   },
   {
    "name": "Stoat",
    "zone": "Land",
    "realm": "land",
    "role": "beta",
    "kind": "none",
    "jobs": [],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 1.5,
    "why": "Always hungry, so it would never finish."
   },
   {
    "name": "Spotted hyena",
    "zone": "Land",
    "realm": "land",
    "role": "scavenger",
    "kind": "automaton",
    "jobs": [
     "collect",
     "refine",
     "follow",
     "look_for",
     "transfer",
     "return"
    ],
    "refines": [
     {
      "material": "Mortar",
      "needs": {
       "Shell": 2,
       "Sand": 1
      },
      "energy": 10,
      "payments": 1.0
     }
    ],
    "load": 4,
    "pack": false,
    "cells_per_second": 0.5,
    "why": "Jaws that grind bone and shell. It follows a scent for hours."
   },
   {
    "name": "Burying beetle",
    "zone": "Land",
    "realm": "land",
    "role": "scavenger",
    "kind": "automaton",
    "jobs": [
     "collect",
     "refine",
     "build",
     "transfer",
     "return"
    ],
    "refines": [
     {
      "material": "Brick",
      "needs": {
       "Clay": 2,
       "Sand": 1
      },
      "energy": 15,
      "payments": 2.0
     }
    ],
    "load": 1,
    "pack": false,
    "cells_per_second": 0.5,
    "why": "Digs, packs clay and covers things over."
   },
   {
    "name": "Hare",
    "zone": "Land",
    "realm": "land",
    "role": "herbivore",
    "kind": "automaton",
    "jobs": [
     "collect",
     "transfer",
     "return"
    ],
    "refines": [],
    "load": 4,
    "pack": true,
    "cells_per_second": 1.5,
    "why": "The fast one for small loads. It startles at everything, but it comes back."
   },
   {
    "name": "Giant tortoise",
    "zone": "Land",
    "realm": "land",
    "role": "herbivore",
    "kind": "automaton",
    "jobs": [
     "collect",
     "transfer",
     "return"
    ],
    "refines": [],
    "load": 4,
    "pack": true,
    "cells_per_second": 0.5,
    "why": "Very slow, but it never gives up a load."
   },
   {
    "name": "Bison",
    "zone": "Land",
    "realm": "land",
    "role": "herbivore",
    "kind": "automaton",
    "jobs": [
     "collect",
     "follow",
     "transfer",
     "return"
    ],
    "refines": [],
    "load": 8,
    "pack": true,
    "cells_per_second": 0.5,
    "why": "Broad enough for a big load, and walks beside someone as a guard."
   },
   {
    "name": "Kangaroo",
    "zone": "Land",
    "realm": "land",
    "role": "herbivore",
    "kind": "automaton",
    "jobs": [
     "collect",
     "follow",
     "transfer",
     "return"
    ],
    "refines": [],
    "load": 4,
    "pack": true,
    "cells_per_second": 1.5,
    "why": "Has a pocket."
   },
   {
    "name": "Honeybee",
    "zone": "Air",
    "realm": "air",
    "role": "herbivore",
    "kind": "automaton",
    "jobs": [
     "collect",
     "scout",
     "refine",
     "build",
     "transfer",
     "return"
    ],
    "refines": [
     {
      "material": "Canvas",
      "needs": {
       "Fiber": 3,
       "Resin": 1
      },
      "energy": 10,
      "payments": 1.0
     }
    ],
    "load": 1,
    "pack": false,
    "cells_per_second": 0.5,
    "why": "Collects, dances the way to a find, waxes cloth and builds."
   },
   {
    "name": "Dandelion seed",
    "zone": "Air",
    "realm": "air",
    "role": "foundation",
    "kind": "none",
    "jobs": [],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 1.0,
    "why": "Goes where the wind goes."
   },
   {
    "name": "Arctic tern",
    "zone": "Air",
    "realm": "air",
    "role": "beta",
    "kind": "automaton",
    "jobs": [
     "scout",
     "follow",
     "return"
    ],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 1.5,
    "why": "Crosses the whole map without getting lost."
   },
   {
    "name": "Bat",
    "zone": "Air",
    "realm": "air",
    "role": "beta",
    "kind": "automaton",
    "jobs": [
     "scout",
     "look_for",
     "return"
    ],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 1.0,
    "why": "Scouts the dark by sound."
   },
   {
    "name": "Crow",
    "zone": "Air",
    "realm": "air",
    "role": "scavenger",
    "kind": "automaton",
    "jobs": [
     "collect",
     "refine",
     "build",
     "look_for",
     "transfer",
     "return"
    ],
    "refines": [
     {
      "material": "Timber",
      "needs": {
       "Wood": 3
      },
      "energy": 10,
      "payments": 1.0
     }
    ],
    "load": 2,
    "pack": false,
    "cells_per_second": 0.5,
    "why": "Clever feet, good eyes, and it remembers who asked."
   },
   {
    "name": "Golden eagle",
    "zone": "Air",
    "realm": "air",
    "role": "alpha",
    "kind": "automaton",
    "jobs": [
     "scout",
     "build",
     "look_for",
     "transfer",
     "return"
    ],
    "refines": [],
    "load": 4,
    "pack": false,
    "cells_per_second": 0.5,
    "why": "Sees furthest of all by day, and builds with branches."
   },
   {
    "name": "Great horned owl",
    "zone": "Air",
    "realm": "air",
    "role": "alpha",
    "kind": "automaton",
    "jobs": [
     "look_for",
     "return"
    ],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 1.0,
    "why": "Finds small things at night."
   },
   {
    "name": "Peregrine falcon",
    "zone": "Air",
    "realm": "air",
    "role": "beta",
    "kind": "automaton",
    "jobs": [
     "scout",
     "return"
    ],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 1.5,
    "why": "The quick look: out and back."
   },
   {
    "name": "Dragonfly",
    "zone": "Air",
    "realm": "air",
    "role": "beta",
    "kind": "automaton",
    "jobs": [
     "follow",
     "return"
    ],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 0.5,
    "why": "Flies to where the other one will be."
   },
   {
    "name": "Griffon vulture",
    "zone": "Air",
    "realm": "air",
    "role": "scavenger",
    "kind": "automaton",
    "jobs": [
     "collect",
     "refine",
     "scout",
     "look_for",
     "transfer",
     "return"
    ],
    "refines": [
     {
      "material": "Brick",
      "needs": {
       "Clay": 2,
       "Sand": 1
      },
      "energy": 15,
      "payments": 1.0
     }
    ],
    "load": 4,
    "pack": false,
    "cells_per_second": 1.5,
    "why": "Circles high, spots what lies on the ground, and bakes clay on hot cliffs."
   },
   {
    "name": "Marabou stork",
    "zone": "Air",
    "realm": "air",
    "role": "scavenger",
    "kind": "automaton",
    "jobs": [
     "collect",
     "refine",
     "build",
     "transfer",
     "return"
    ],
    "refines": [
     {
      "material": "Charcoal",
      "needs": {
       "Wood": 3
      },
      "energy": 10,
      "payments": 1.0
     }
    ],
    "load": 4,
    "pack": false,
    "cells_per_second": 1.0,
    "why": "Follows fires, so it brings back charcoal."
   },
   {
    "name": "Hummingbird",
    "zone": "Air",
    "realm": "air",
    "role": "herbivore",
    "kind": "automaton",
    "jobs": [
     "collect",
     "transfer",
     "return"
    ],
    "refines": [],
    "load": 1,
    "pack": false,
    "cells_per_second": 1.5,
    "why": "Tiny loads, from flowers only."
   },
   {
    "name": "Monarch butterfly",
    "zone": "Air",
    "realm": "air",
    "role": "herbivore",
    "kind": "none",
    "jobs": [],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 1.5,
    "why": "No single one finishes the trip."
   },
   {
    "name": "Flying fox",
    "zone": "Air",
    "realm": "air",
    "role": "herbivore",
    "kind": "automaton",
    "jobs": [
     "collect",
     "scout",
     "transfer",
     "return"
    ],
    "refines": [],
    "load": 2,
    "pack": false,
    "cells_per_second": 0.5,
    "why": "Collects and scouts by night."
   },
   {
    "name": "Macaw",
    "zone": "Air",
    "realm": "air",
    "role": "herbivore",
    "kind": "automaton",
    "jobs": [
     "collect",
     "follow",
     "transfer",
     "return"
    ],
    "refines": [],
    "load": 2,
    "pack": false,
    "cells_per_second": 1.0,
    "why": "Carries in its beak and repeats what it heard on the way."
   },
   {
    "name": "Lichen",
    "zone": "Space",
    "realm": "space",
    "role": "foundation",
    "kind": "workshop",
    "jobs": [
     "refine"
    ],
    "refines": [
     {
      "material": "Moon brick",
      "needs": {
       "Regolith": 3,
       "Basalt": 1
      },
      "energy": 35,
      "payments": 3.0
     }
    ],
    "load": 0,
    "pack": false,
    "cells_per_second": 0,
    "why": "A slow workshop on bare rock."
   },
   {
    "name": "Tardigrade",
    "zone": "Space",
    "realm": "space",
    "role": "herbivore",
    "kind": "none",
    "jobs": [],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 0.5,
    "why": "Too small to be noticed, and mostly asleep."
   },
   {
    "name": "Sail-ray",
    "zone": "Space",
    "realm": "space",
    "role": "herbivore",
    "kind": "automaton",
    "jobs": [
     "collect",
     "scout",
     "transfer",
     "return"
    ],
    "refines": [],
    "load": 8,
    "pack": false,
    "cells_per_second": 1.5,
    "why": "The long hauler between orbits."
   },
   {
    "name": "Star lily",
    "zone": "Space",
    "realm": "space",
    "role": "foundation",
    "kind": "none",
    "jobs": [],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 0.5,
    "why": "Rooted in one rock."
   },
   {
    "name": "Deinococcus",
    "zone": "Space",
    "realm": "space",
    "role": "foundation",
    "kind": "workshop",
    "jobs": [
     "refine"
    ],
    "refines": [
     {
      "material": "Copper",
      "needs": {
       "Copper ore": 3,
       "Charcoal": 1
      },
      "energy": 25,
      "payments": 2.0
     }
    ],
    "load": 0,
    "pack": false,
    "cells_per_second": 0,
    "why": "A microbe that works metal out of ore."
   },
   {
    "name": "Comet hound",
    "zone": "Space",
    "realm": "space",
    "role": "alpha",
    "kind": "automaton",
    "jobs": [
     "scout",
     "follow",
     "look_for",
     "return"
    ],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 1.5,
    "why": "The wolf of the orbits."
   },
   {
    "name": "Shade leviathan",
    "zone": "Space",
    "realm": "space",
    "role": "alpha",
    "kind": "none",
    "jobs": [],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 0.5,
    "why": "A starving giant is not safe near a crew."
   },
   {
    "name": "Ring eel",
    "zone": "Space",
    "realm": "space",
    "role": "beta",
    "kind": "automaton",
    "jobs": [
     "look_for",
     "return"
    ],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 1.0,
    "why": "Finds one thing among ten thousand stones."
   },
   {
    "name": "Spark spider",
    "zone": "Space",
    "realm": "space",
    "role": "beta",
    "kind": "automaton",
    "jobs": [
     "refine",
     "build",
     "transfer",
     "return"
    ],
    "refines": [
     {
      "material": "Canvas",
      "needs": {
       "Fiber": 3,
       "Resin": 1
      },
      "energy": 10,
      "payments": 1.0
     },
     {
      "material": "Steel",
      "needs": {
       "Wrought iron": 2,
       "Charcoal": 1
      },
      "energy": 40,
      "payments": 2.0
     }
    ],
    "load": 2,
    "pack": false,
    "cells_per_second": 0.5,
    "why": "Weaves, welds and hangs structures on nothing."
   },
   {
    "name": "Dust crab",
    "zone": "Space",
    "realm": "space",
    "role": "scavenger",
    "kind": "automaton",
    "jobs": [
     "collect",
     "refine",
     "transfer",
     "return"
    ],
    "refines": [
     {
      "material": "Moon brick",
      "needs": {
       "Regolith": 3,
       "Basalt": 1
      },
      "energy": 35,
      "payments": 2.0
     }
    ],
    "load": 2,
    "pack": false,
    "cells_per_second": 0.5,
    "why": "Sweeps up dust and presses it into brick."
   },
   {
    "name": "Wreck worm",
    "zone": "Space",
    "realm": "space",
    "role": "scavenger",
    "kind": "automaton",
    "jobs": [
     "collect",
     "refine",
     "transfer",
     "return"
    ],
    "refines": [
     {
      "material": "Wrought iron",
      "needs": {
       "Iron ore": 3,
       "Charcoal": 1
      },
      "energy": 30,
      "payments": 2.0
     }
    ],
    "load": 2,
    "pack": false,
    "cells_per_second": 0.5,
    "why": "Eats old hulls and leaves clean iron."
   },
   {
    "name": "Crater hopper",
    "zone": "Space",
    "realm": "space",
    "role": "herbivore",
    "kind": "automaton",
    "jobs": [
     "scout",
     "return"
    ],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 1.5,
    "why": "One long jump shows a lot of ground."
   },
   {
    "name": "Regolith snail",
    "zone": "Space",
    "realm": "space",
    "role": "herbivore",
    "kind": "none",
    "jobs": [],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 0.5,
    "why": "Slower than the moon turns."
   },
   {
    "name": "Glass beetle",
    "zone": "Space",
    "realm": "space",
    "role": "herbivore",
    "kind": "automaton",
    "jobs": [
     "refine",
     "transfer",
     "return"
    ],
    "refines": [
     {
      "material": "Glass",
      "needs": {
       "Sand": 3,
       "Shell": 1
      },
      "energy": 25,
      "payments": 2.0
     }
    ],
    "load": 1,
    "pack": false,
    "cells_per_second": 0.5,
    "why": "Made of the stuff."
   },
   {
    "name": "Halo jelly",
    "zone": "Space",
    "realm": "space",
    "role": "herbivore",
    "kind": "none",
    "jobs": [],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 1.0,
    "why": "Goes where it is pushed."
   },
   {
    "name": "Moth",
    "zone": "Liminal",
    "realm": "air",
    "role": "herbivore",
    "kind": "automaton",
    "jobs": [
     "refine",
     "transfer",
     "return"
    ],
    "refines": [
     {
      "material": "Dream glass",
      "needs": {
       "Haze": 2,
       "Glass": 1,
       "Copper": 1
      },
      "energy": 40,
      "payments": 4.0
     }
    ],
    "load": 1,
    "pack": false,
    "cells_per_second": 0.5,
    "why": "The only one that can remake something from Liminal haze."
   },
   {
    "name": "Axolotl",
    "zone": "Liminal",
    "realm": "sea",
    "role": "herbivore",
    "kind": "none",
    "jobs": [],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 0.5,
    "why": "Does not leave its pool."
   },
   {
    "name": "Mudskipper",
    "zone": "Liminal",
    "realm": "sea",
    "role": "herbivore",
    "kind": "automaton",
    "jobs": [
     "collect",
     "refine",
     "build",
     "transfer",
     "return"
    ],
    "refines": [
     {
      "material": "Brick",
      "needs": {
       "Clay": 2,
       "Sand": 1
      },
      "energy": 15,
      "payments": 1.0
     }
    ],
    "load": 2,
    "pack": false,
    "cells_per_second": 1.5,
    "why": "Carries clay across the shore, dries it and stacks it."
   },
   {
    "name": "Bar-headed goose",
    "zone": "Liminal",
    "realm": "air",
    "role": "herbivore",
    "kind": "automaton",
    "jobs": [
     "scout",
     "follow",
     "return"
    ],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 1.5,
    "why": "Scouts over the mountains."
   },
   {
    "name": "Siphonophore",
    "zone": "Liminal",
    "realm": "sea",
    "role": "herbivore",
    "kind": "none",
    "jobs": [],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 1.0,
    "why": "Tears too easily."
   },
   {
    "name": "Saltwater crocodile",
    "zone": "Liminal",
    "realm": "sea",
    "role": "alpha",
    "kind": "none",
    "jobs": [],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 1.0,
    "why": "Cannot be bothered to move."
   },
   {
    "name": "Giant squid",
    "zone": "Liminal",
    "realm": "sea",
    "role": "alpha",
    "kind": "none",
    "jobs": [],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 1.5,
    "why": "Nobody has met one, so nobody can ask it."
   },
   {
    "name": "Clouded leopard",
    "zone": "Liminal",
    "realm": "land",
    "role": "beta",
    "kind": "none",
    "jobs": [],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 0.5,
    "why": "Never leaves its trees."
   },
   {
    "name": "Anglerfish",
    "zone": "Liminal",
    "realm": "sea",
    "role": "beta",
    "kind": "none",
    "jobs": [],
    "refines": [],
    "load": 0,
    "pack": false,
    "cells_per_second": 0.5,
    "why": "Barely swims."
   },
   {
    "name": "Ghost crab",
    "zone": "Liminal",
    "realm": "land",
    "role": "scavenger",
    "kind": "automaton",
    "jobs": [
     "collect",
     "refine",
     "build",
     "transfer",
     "return"
    ],
    "refines": [
     {
      "material": "Glass",
      "needs": {
       "Sand": 3,
       "Shell": 1
      },
      "energy": 25,
      "payments": 2.0
     }
    ],
    "load": 1,
    "pack": false,
    "cells_per_second": 0.5,
    "why": "Sifts sand for a living, close to its hole."
   },
   {
    "name": "Andean condor",
    "zone": "Liminal",
    "realm": "air",
    "role": "scavenger",
    "kind": "automaton",
    "jobs": [
     "collect",
     "refine",
     "scout",
     "look_for",
     "transfer",
     "return"
    ],
    "refines": [
     {
      "material": "Timber",
      "needs": {
       "Wood": 3
      },
      "energy": 10,
      "payments": 1.0
     }
    ],
    "load": 4,
    "pack": false,
    "cells_per_second": 1.5,
    "why": "Crosses a mountain range, and dries wood in the high wind."
   },
   {
    "name": "Marine iguana",
    "zone": "Liminal",
    "realm": "sea",
    "role": "herbivore",
    "kind": "automaton",
    "jobs": [
     "collect",
     "transfer",
     "return"
    ],
    "refines": [],
    "load": 2,
    "pack": false,
    "cells_per_second": 0.5,
    "why": "Dives for things on the rocks. Useless when cold."
   },
   {
    "name": "Sloth",
    "zone": "Liminal",
    "realm": "land",
    "role": "herbivore",
    "kind": "automaton",
    "jobs": [
     "collect",
     "transfer",
     "return"
    ],
    "refines": [],
    "load": 4,
    "pack": true,
    "cells_per_second": 0.5,
    "why": "Very, very slow, but nothing it hangs on to is ever dropped."
   },
   {
    "name": "Flying squirrel",
    "zone": "Liminal",
    "realm": "land",
    "role": "herbivore",
    "kind": "automaton",
    "jobs": [
     "collect",
     "transfer",
     "return"
    ],
    "refines": [],
    "load": 4,
    "pack": true,
    "cells_per_second": 1.5,
    "why": "Fills a winter store in the treetops."
   },
   {
    "name": "Alpine bumblebee",
    "zone": "Liminal",
    "realm": "air",
    "role": "herbivore",
    "kind": "automaton",
    "jobs": [
     "collect",
     "transfer",
     "return"
    ],
    "refines": [],
    "load": 1,
    "pack": false,
    "cells_per_second": 0.5,
    "why": "Pollen from high places, tiny loads."
   }
  ]
 },
 "psyche": {
  "version": 2,
  "status": "AG asked for the structure, the five minds and the triggers. Which species has which mind, and every number, are Claude's choices.",
  "rules": [
   "A segment reads a part of the genome that its animal has at that moment, or all of it, and never more.",
   "Every action comes from a gene. It can be done only while that gene is read, and going anywhere also takes a verb of travel."
  ],
  "limits": {
   "segments": [
    1,
    21
   ],
   "saved_moves": 8,
   "memories_per_segment": 8,
   "channels_hz": [
    1,
    64
   ]
  },
  "psyches": [
   {
    "id": "unitary",
    "name": "Unitary mind",
    "what": "One awareness that never splits. An animal with it lives exactly as it did before there were psyches.",
    "broadcast_hz": 8,
    "segments": [
     {
      "name": "Self",
      "what": "All of it.",
      "hz": 4
     }
    ],
    "stages": [
     {
      "name": "Whole",
      "awake": [
       "Self"
      ]
     }
    ]
   },
   {
    "id": "good-evil",
    "name": "Good/Evil mind",
    "what": "It is born whole. After 20 minutes, or after it has been killed once and got up again, it splits in two. Good does not know that Evil is there. Evil knows about Good.",
    "broadcast_hz": 8,
    "segments": [
     {
      "name": "Good",
      "what": "Eats only when it must, and stays by its own kind. It does not read the genes that attune, such as Stalk.",
      "hz": 4,
      "actions": [
       "Stand guard",
       "Sit it out",
       "Come to help"
      ],
      "genome": "GCGCNN GCGGAN GCGGCN GCGGGN GCGGTA GCGGTC GCGGTG GCGTNN AGANNN",
      "attributes": {
       "retain_genome": false,
       "retain_memories": false,
       "pack": true,
       "eats_below": 0.4
      }
     },
     {
      "name": "Evil",
      "what": "Hunts when it is not hungry, and does not listen to Daughter. It does not read the genes that connect, such as Guard.",
      "hz": 6,
      "actions": [
       "Pounce",
       "Stalk",
       "Lie in wait"
      ],
      "genome": "GCGANN GCGGNN GCGTNN AGANNN",
      "attributes": {
       "retain_genome": false,
       "pack": true,
       "obeys": false,
       "hidden_from": [
        "Good"
       ],
       "chase": 1.2
      }
     }
    ],
    "stages": [
     {
      "name": "Whole"
     },
     {
      "name": "Split",
      "awake": [
       "Good",
       "Evil"
      ]
     }
    ],
    "links": [
     {
      "from": "Good",
      "to": "Evil",
      "kind": "falls to"
     },
     {
      "from": "Evil",
      "to": "Good",
      "kind": "gives way to"
     }
    ],
    "triggers": [
     {
      "name": "The split",
      "in": [
       "Whole"
      ],
      "when": {
       "any": [
        {
         "age": 1200
        },
        {
         "deaths": 1
        }
       ]
      },
      "go": {
       "stage": "Split"
      },
      "says": "Something in here has come apart."
     },
     {
      "name": "Evil wakes",
      "from": [
       "Good"
      ],
      "when": {
       "lead_for": 10,
       "any": [
        {
         "hurt_within": 3
        },
        {
         "energy_below": 0.3
        },
        {
         "night": true,
         "chance_per_minute": 0.5
        }
       ]
      },
      "go": {
       "lead": "Evil"
      },
      "says": "My turn."
     },
     {
      "name": "Good is called",
      "from": [
       "Evil"
      ],
      "when": {
       "called": "Good"
      },
      "go": {
       "lead": "Good"
      },
      "says": "I am here."
     },
     {
      "name": "Good returns",
      "from": [
       "Evil"
      ],
      "when": {
       "lead_for": 60,
       "any": [
        {
         "fed_within": 5
        },
        {
         "energy_above": 0.8
        },
        {
         "her_within": 4
        },
        {
         "lead_for": 240
        }
       ]
      },
      "go": {
       "lead": "Good"
      },
      "says": "Where was I?"
     }
    ],
    "moves": [
     {
      "name": "Stalk",
      "what": "Creeps up on prey with its biofield held low, then strikes.",
      "gene": "GCGACG",
      "when": {
       "prey_within": 12,
       "energy_below": 0.9
      },
      "steps": [
       {
        "go": "prey",
        "until": 4,
        "pace": 0.6,
        "quiet": 0.25,
        "for": 20
       },
       {
        "strike": "prey",
        "pace": 1.3,
        "for": 10
       }
      ],
      "rest": 30,
      "most": 35,
      "together": true
     },
     {
      "name": "Pounce",
      "what": "Jumps on prey that is close.",
      "gene": "GCGTCT",
      "when": {
       "prey_within": 5,
       "energy_below": 0.9
      },
      "steps": [
       {
        "strike": "prey",
        "pace": 1.5,
        "for": 4
       }
      ],
      "rest": 20,
      "most": 6
     },
     {
      "name": "Lie in wait",
      "what": "Lies still where it last ate, with its biofield held low, and strikes whatever comes by.",
      "gene": "GCGAAA GCGAGT GCGGTA",
      "when": {
       "knows": "fed_place",
       "energy_below": 0.8
      },
      "steps": [
       {
        "go": "fed_place",
        "until": 2,
        "for": 20
       },
       {
        "wait": 25,
        "quiet": 0.2,
        "until": 2.5
       },
       {
        "strike": "prey",
        "for": 8
       }
      ],
      "rest": 90,
      "most": 60
     },
     {
      "name": "Stand guard",
      "what": "Stays beside one of its kind that was hurt.",
      "gene": "GCGCCG GCGCAG",
      "when": {
       "hurt_kin_within": 16
      },
      "steps": [
       {
        "go": "hurt_kin",
        "until": 2,
        "pace": 1.3
       },
       {
        "wait": 6
       }
      ],
      "rest": 20
     },
     {
      "name": "Sit it out",
      "what": "Keeps still after a blow, with its biofield held low.",
      "gene": "GCGGTG GCGGTA GCGGGT GCGGTC",
      "when": {
       "hurt_within": 20
      },
      "steps": [
       {
        "wait": 10,
        "quiet": 0.3
       }
      ],
      "rest": 60
     },
     {
      "name": "Come to help",
      "what": "Goes to one of its kind that was hurt.",
      "gene": "GCGTNN",
      "when": {
       "hurt_kin_within": 16
      },
      "steps": [
       {
        "go": "hurt_kin",
        "until": 2,
        "pace": 1.2
       }
      ],
      "rest": 15
     }
    ],
    "pair": {
     "within": 16,
     "most": 1
    }
   },
   {
    "id": "drama-triangle",
    "name": "Drama Triangle mind",
    "what": "Victim, Rescuer and Persecutor. Trouble splits it: a loss of iron, or ten minutes in company. Each corner turns into another as things go on. Fifteen quiet minutes make it whole again.",
    "broadcast_hz": 8,
    "segments": [
     {
      "name": "Victim",
      "what": "Gets away and calls for a rescuer.",
      "hz": 3,
      "actions": [
       "Call for help",
       "Get away"
      ],
      "genome": "GCGCNN GCGTNN AGANNN",
      "attributes": {
       "retain_genome": false,
       "eats_below": 0.4
      }
     },
     {
      "name": "Rescuer",
      "what": "Goes to whoever is trapped or hurt, until it has nothing left.",
      "hz": 5,
      "actions": [
       "Carry free",
       "Come to help"
      ],
      "genome": "GCGCNN GCGTNN AGANNN",
      "attributes": {
       "retain_genome": false
      }
     },
     {
      "name": "Persecutor",
      "what": "Blames, and takes what it remembers. It retains the whole genome.",
      "hz": 7,
      "actions": [
       "Blame",
       "Go back for more"
      ],
      "attributes": {
       "obeys": false,
       "chase": 1.1
      }
     }
    ],
    "stages": [
     {
      "name": "Whole"
     },
     {
      "name": "Triangle",
      "awake": [
       "Victim",
       "Rescuer",
       "Persecutor"
      ]
     }
    ],
    "links": [
     {
      "from": "Persecutor",
      "to": "Victim",
      "kind": "blames"
     },
     {
      "from": "Victim",
      "to": "Rescuer",
      "kind": "calls"
     },
     {
      "from": "Rescuer",
      "to": "Victim",
      "kind": "saves"
     },
     {
      "from": "Victim",
      "to": "Persecutor",
      "kind": "turns into"
     },
     {
      "from": "Rescuer",
      "to": "Persecutor",
      "kind": "turns into"
     }
    ],
    "triggers": [
     {
      "name": "The triangle forms",
      "in": [
       "Whole"
      ],
      "when": {
       "any": [
        {
         "hurt_within": 5
        },
        {
         "stage_for": 600,
         "kin": {
          "count": 1,
          "within": 12
         }
        }
       ]
      },
      "go": {
       "stage": "Triangle"
      },
      "says": "Why does this happen to me?"
     },
     {
      "name": "The triangle dissolves",
      "in": [
       "Triangle"
      ],
      "when": {
       "stage_for": 900,
       "safe_for": 300,
       "energy_above": 0.6
      },
      "go": {
       "stage": "Whole"
      }
     },
     {
      "name": "Struck down",
      "from": [
       "Rescuer",
       "Persecutor"
      ],
      "when": {
       "hurt_within": 3
      },
      "go": {
       "lead": "Victim"
      },
      "says": "After all I did!"
     },
     {
      "name": "Fights back",
      "from": [
       "Victim"
      ],
      "when": {
       "lead_for": 10,
       "hurt_within": 3
      },
      "go": {
       "lead": "Persecutor"
      },
      "says": "Now it is their turn."
     },
     {
      "name": "Answers a call",
      "from": [
       "Victim",
       "Persecutor"
      ],
      "when": {
       "lead_for": 10,
       "called": "Rescuer"
      },
      "go": {
       "lead": "Rescuer"
      },
      "says": "I will save you."
     },
     {
      "name": "Sees another in trouble",
      "from": [
       "Victim",
       "Persecutor"
      ],
      "when": {
       "lead_for": 20,
       "any": [
        {
         "hurt_kin_within": 12
        },
        {
         "trapped_kin_within": 12
        }
       ]
      },
      "go": {
       "lead": "Rescuer"
      },
      "says": "They need me."
     },
     {
      "name": "Has given too much",
      "from": [
       "Rescuer"
      ],
      "when": {
       "lead_for": 10,
       "energy_below": 0.35
      },
      "go": {
       "lead": "Victim"
      },
      "says": "Nobody helps me."
     },
     {
      "name": "Nobody was grateful",
      "from": [
       "Rescuer"
      ],
      "when": {
       "lead_for": 120
      },
      "go": {
       "lead": "Persecutor"
      },
      "says": "They should thank me."
     },
     {
      "name": "Nobody came",
      "from": [
       "Victim"
      ],
      "when": {
       "lead_for": 90
      },
      "go": {
       "lead": "Persecutor"
      },
      "says": "Whose fault is this?"
     },
     {
      "name": "Takes the open corner",
      "when": {
       "lead_for": 15,
       "lead_shared": true
      },
      "go": "open",
      "rest": 30
     }
    ],
    "moves": [
     {
      "name": "Call for help",
      "what": "Calls the Rescuer in every one of its kind that hears.",
      "gene": "GCGCCA GCGCTC GCGCAA GCGCGT GCGCTT GCGCGA",
      "when": {
       "kin": {
        "count": 1,
        "within": 24
       },
       "any": [
        {
         "hurt_within": 20
        },
        {
         "trapped": true
        },
        {
         "energy_below": 0.35
        }
       ]
      },
      "steps": [
       {
        "call": "Rescuer",
        "say": "Help me!"
       }
      ],
      "rest": 30
     },
     {
      "name": "Blame",
      "what": "Calls the Victim in others.",
      "gene": "GCGCCA GCGCTC GCGCAA GCGCGT GCGCTT GCGCGA GCGAAC",
      "when": {
       "kin": {
        "count": 1,
        "within": 12
       }
      },
      "steps": [
       {
        "call": "Victim",
        "say": "This is because of you."
       }
      ],
      "rest": 90
     },
     {
      "name": "Get away",
      "what": "Leaves the place where it was hurt.",
      "gene": "GCGTNN",
      "when": {
       "knows": "hurt_place",
       "hurt_within": 8
      },
      "steps": [
       {
        "away": "hurt_place",
        "for": 6,
        "pace": 1.3
       }
      ],
      "rest": 10
     },
     {
      "name": "Carry free",
      "what": "Goes to one of its kind that is trapped, and frees it.",
      "gene": "GCGTCG",
      "when": {
       "trapped_kin_within": 16
      },
      "steps": [
       {
        "go": "trapped_kin",
        "until": 2,
        "pace": 1.3
       },
       {
        "free": "trapped_kin"
       }
      ],
      "rest": 10
     },
     {
      "name": "Come to help",
      "what": "Goes to one of its kind that was hurt.",
      "gene": "GCGTNN",
      "when": {
       "hurt_kin_within": 16
      },
      "steps": [
       {
        "go": "hurt_kin",
        "until": 2,
        "pace": 1.2
       }
      ],
      "rest": 15
     },
     {
      "name": "Go back for more",
      "what": "Goes back to where it last ate.",
      "gene": "GCGACC GCGCGG GCGGCC",
      "when": {
       "knows": "fed_place",
       "energy_below": 0.6
      },
      "steps": [
       {
        "go": "fed_place",
        "until": 1.5,
        "for": 25
       }
      ],
      "rest": 45,
      "most": 30
     }
    ],
    "pair": {
     "within": 16,
     "most": 2
    }
   },
   {
    "id": "pentagon",
    "name": "Pentagon mind",
    "what": "Five segments, with two ways of moving. Defending, the lead goes around the five sides. Attacking, it goes along the five lines of the star inside them. Animals of this mind that are near each other take a corner each.",
    "broadcast_hz": 8,
    "segments": [
     {
      "name": "Watch",
      "what": "Looks out, and warns.",
      "hz": 3,
      "actions": [
       "Raise the alarm",
       "Range out"
      ],
      "genome": "GCGCNN GCGTNN AGANNN",
      "attributes": {
       "retain_genome": false,
       "pack": true
      }
     },
     {
      "name": "Shield",
      "what": "Stays by those who were hurt.",
      "hz": 4,
      "actions": [
       "Stand guard",
       "Sit it out",
       "Close ranks"
      ],
      "genome": "GCGCNN GCGGNN GCGTNN AGANNN",
      "attributes": {
       "retain_genome": false,
       "pack": true
      }
     },
     {
      "name": "Snare",
      "what": "Comes from the other side.",
      "hz": 5,
      "actions": [
       "Cut off",
       "Range out"
      ],
      "genome": "GCGANN GCGTNN AGANNN",
      "attributes": {
       "retain_genome": false,
       "pack": true,
       "chase": 1.1
      }
     },
     {
      "name": "Mender",
      "what": "Goes to those in trouble and keeps the others together.",
      "hz": 6,
      "actions": [
       "Come to help",
       "Close ranks"
      ],
      "genome": "GCGCNN GCGTNN AGANNN",
      "attributes": {
       "retain_genome": false,
       "pack": true,
       "eats_below": 0.5
      }
     },
     {
      "name": "Spear",
      "what": "Strikes.",
      "hz": 7,
      "actions": [
       "Hunt",
       "Range out"
      ],
      "genome": "GCGANN GCGTNN AGANNN",
      "attributes": {
       "retain_genome": false,
       "pack": true,
       "chase": 1.15
      }
     }
    ],
    "stages": [
     {
      "name": "Whole"
     },
     {
      "name": "Defend",
      "awake": [
       "Watch",
       "Shield",
       "Snare",
       "Mender",
       "Spear"
      ]
     },
     {
      "name": "Attack",
      "awake": [
       "Spear",
       "Watch",
       "Snare",
       "Shield",
       "Mender"
      ]
     }
    ],
    "links": [
     {
      "from": "Watch",
      "to": "Shield",
      "kind": "side"
     },
     {
      "from": "Shield",
      "to": "Snare",
      "kind": "side"
     },
     {
      "from": "Snare",
      "to": "Mender",
      "kind": "side"
     },
     {
      "from": "Mender",
      "to": "Spear",
      "kind": "side"
     },
     {
      "from": "Spear",
      "to": "Watch",
      "kind": "side"
     },
     {
      "from": "Watch",
      "to": "Snare",
      "kind": "star"
     },
     {
      "from": "Shield",
      "to": "Mender",
      "kind": "star"
     },
     {
      "from": "Snare",
      "to": "Spear",
      "kind": "star"
     },
     {
      "from": "Mender",
      "to": "Watch",
      "kind": "star"
     },
     {
      "from": "Spear",
      "to": "Shield",
      "kind": "star"
     }
    ],
    "triggers": [
     {
      "name": "The five form",
      "in": [
       "Whole"
      ],
      "when": {
       "any": [
        {
         "age": 300,
         "kin": {
          "count": 1,
          "within": 16
         }
        },
        {
         "age": 1200
        },
        {
         "deaths": 1
        }
       ]
      },
      "go": {
       "stage": "Defend"
      },
      "says": "Take your corners."
     },
     {
      "name": "Under attack",
      "in": [
       "Attack"
      ],
      "when": {
       "any": [
        {
         "died_within": 5
        },
        {
         "called": "Shield"
        }
       ]
      },
      "go": {
       "stage": "Defend"
      },
      "says": "Close up."
     },
     {
      "name": "To the attack",
      "in": [
       "Defend"
      ],
      "when": {
       "stage_for": 15,
       "energy_below": 0.5,
       "prey_within": 12,
       "safe_for": 10
      },
      "go": {
       "stage": "Attack"
      },
      "says": "Now."
     },
     {
      "name": "The attack is over",
      "in": [
       "Attack"
      ],
      "when": {
       "stage_for": 20,
       "any": [
        {
         "energy_above": 0.8
        },
        {
         "stage_for": 180
        }
       ]
      },
      "go": {
       "stage": "Defend"
      },
      "says": "Back to the sides."
     },
     {
      "name": "Takes the open corner",
      "when": {
       "lead_for": 5,
       "lead_shared": true
      },
      "go": "open",
      "rest": 15
     },
     {
      "name": "Around the sides",
      "in": [
       "Defend"
      ],
      "when": {
       "group": 0,
       "any": [
        {
         "lead_for": 3,
         "hurt_within": 3
        },
        {
         "lead_for": 60
        }
       ]
      },
      "go": {
       "along": "side"
      }
     },
     {
      "name": "Along the star",
      "in": [
       "Attack"
      ],
      "when": {
       "any": [
        {
         "lead_for": 5,
         "fed_within": 3
        },
        {
         "lead_for": 20
        }
       ]
      },
      "go": {
       "along": "star"
      }
     }
    ],
    "moves": [
     {
      "name": "Raise the alarm",
      "what": "Calls all of its mind when it has been hurt.",
      "gene": "GCGCCA GCGCTC GCGCAA GCGCGT GCGCTT GCGCGA",
      "when": {
       "hurt_within": 5,
       "group": 1
      },
      "steps": [
       {
        "call": "Shield",
        "say": "We are under attack!"
       }
      ],
      "rest": 30
     },
     {
      "name": "Range out",
      "what": "Goes far in one direction.",
      "gene": "GCGTNN",
      "when": {
       "energy_above": 0.4
      },
      "steps": [
       {
        "roam": 12
       }
      ],
      "rest": 20
     },
     {
      "name": "Stand guard",
      "what": "Stays beside one of its kind that was hurt.",
      "gene": "GCGCCG GCGCAG",
      "when": {
       "hurt_kin_within": 16
      },
      "steps": [
       {
        "go": "hurt_kin",
        "until": 2,
        "pace": 1.3
       },
       {
        "wait": 6
       }
      ],
      "rest": 20
     },
     {
      "name": "Sit it out",
      "what": "Keeps still after a blow, with its biofield held low.",
      "gene": "GCGGTG GCGGTA GCGGGT GCGGTC",
      "when": {
       "hurt_within": 20
      },
      "steps": [
       {
        "wait": 10,
        "quiet": 0.3
       }
      ],
      "rest": 60
     },
     {
      "name": "Close ranks",
      "what": "Goes to the nearest of its kind.",
      "gene": "GCGTNN",
      "when": {
       "kin": {
        "count": 1,
        "within": 24
       }
      },
      "steps": [
       {
        "go": "kin",
        "until": 3
       }
      ],
      "rest": 30
     },
     {
      "name": "Cut off",
      "what": "Circles to the far side of the prey and strikes from there.",
      "gene": "GCGACA GCGATC GCGACT",
      "when": {
       "prey_within": 12,
       "energy_below": 0.6
      },
      "steps": [
       {
        "circle": "prey",
        "until": 4,
        "for": 6,
        "pace": 1.2
       },
       {
        "strike": "prey",
        "for": 8
       }
      ],
      "rest": 60
     },
     {
      "name": "Come to help",
      "what": "Goes to one of its kind that was hurt.",
      "gene": "GCGTNN",
      "when": {
       "hurt_kin_within": 16
      },
      "steps": [
       {
        "go": "hurt_kin",
        "until": 2,
        "pace": 1.2
       }
      ],
      "rest": 15
     },
     {
      "name": "Hunt",
      "what": "Runs prey down.",
      "gene": "GCGACA GCGATC GCGAGC",
      "when": {
       "prey_within": 12,
       "energy_below": 0.6
      },
      "steps": [
       {
        "strike": "prey",
        "for": 15
       }
      ],
      "rest": 30,
      "most": 20,
      "together": true
     }
    ],
    "pair": {
     "within": 16,
     "most": 4
    }
   },
   {
    "id": "bee",
    "name": "Bee mind",
    "what": "Six segments, one for each job in a hive. A bee grows from one job into the next, as real bees do, and changes jobs early when the others need it. A scout that can dance calls the foragers to the food it found.",
    "broadcast_hz": 8,
    "segments": [
     {
      "name": "Cleaner",
      "what": "The first job. Stays with the others.",
      "hz": 2,
      "actions": [
       "Close ranks"
      ],
      "genome": "GCGTNN AGANNN",
      "attributes": {
       "retain_genome": false,
       "pack": true
      }
     },
     {
      "name": "Nurse",
      "what": "Goes to those in trouble.",
      "hz": 3,
      "actions": [
       "Share",
       "Come to help",
       "Close ranks"
      ],
      "genome": "GCGCNN GCGTNN AGANNN",
      "attributes": {
       "retain_genome": false,
       "pack": true
      }
     },
     {
      "name": "Builder",
      "what": "Gathers with the others and holds still, as wax makers do.",
      "hz": 4,
      "actions": [
       "Hang together"
      ],
      "genome": "GCGGNN GCGTNN AGANNN",
      "attributes": {
       "retain_genome": false,
       "pack": true
      }
     },
     {
      "name": "Guard",
      "what": "Stays by those who were hurt, and warns.",
      "hz": 5,
      "actions": [
       "Raise the alarm",
       "Come to help",
       "Close ranks"
      ],
      "genome": "GCGCNN GCGTNN AGANNN",
      "attributes": {
       "retain_genome": false,
       "pack": true
      }
     },
     {
      "name": "Forager",
      "what": "Goes to food that a scout has told of, or that it knows.",
      "hz": 6,
      "actions": [
       "Follow the dance",
       "Go back for more"
      ],
      "genome": "GCGCGG GCGTNN AGANNN",
      "attributes": {
       "retain_genome": false,
       "pack": true,
       "eats_below": 0.8
      }
     },
     {
      "name": "Scout",
      "what": "Looks for food where nobody has been, and tells the foragers. It retains the whole genome.",
      "hz": 7,
      "actions": [
       "Waggle dance",
       "Look around",
       "Range out"
      ],
      "attributes": {
       "pack": true,
       "eats_below": 0.7
      }
     }
    ],
    "stages": [
     {
      "name": "Brood"
     },
     {
      "name": "Hive",
      "awake": [
       "Cleaner",
       "Nurse",
       "Builder",
       "Guard",
       "Forager",
       "Scout"
      ]
     }
    ],
    "links": [
     {
      "from": "Cleaner",
      "to": "Nurse",
      "kind": "grows into"
     },
     {
      "from": "Nurse",
      "to": "Builder",
      "kind": "grows into"
     },
     {
      "from": "Builder",
      "to": "Guard",
      "kind": "grows into"
     },
     {
      "from": "Guard",
      "to": "Forager",
      "kind": "grows into"
     },
     {
      "from": "Forager",
      "to": "Scout",
      "kind": "grows into"
     },
     {
      "from": "Scout",
      "to": "Forager",
      "kind": "calls"
     },
     {
      "from": "Guard",
      "to": "Nurse",
      "kind": "protects"
     },
     {
      "from": "Nurse",
      "to": "Builder",
      "kind": "feeds"
     },
     {
      "from": "Scout",
      "to": "Forager",
      "kind": "goes back to"
     }
    ],
    "triggers": [
     {
      "name": "Comes out of the cell",
      "in": [
       "Brood"
      ],
      "when": {
       "age": 30
      },
      "go": {
       "stage": "Hive"
      },
      "says": "Six of us, one bee."
     },
     {
      "name": "A guard is needed",
      "from": [
       "Cleaner",
       "Nurse",
       "Builder",
       "Forager",
       "Scout"
      ],
      "when": {
       "nobody_leads": "Guard",
       "any": [
        {
         "hurt_within": 3
        },
        {
         "hurt_kin_within": 10
        },
        {
         "called": "Guard"
        }
       ]
      },
      "go": {
       "lead": "Guard"
      },
      "says": "To the door!"
     },
     {
      "name": "The stores are low",
      "from": [
       "Cleaner",
       "Nurse",
       "Builder",
       "Guard"
      ],
      "when": {
       "lead_for": 10,
       "energy_below": 0.35
      },
      "go": {
       "lead": "Forager"
      },
      "says": "Out for food."
     },
     {
      "name": "Hears the dance",
      "from": [
       "Builder",
       "Guard",
       "Scout"
      ],
      "when": {
       "lead_for": 20,
       "called": "Forager",
       "energy_below": 0.7
      },
      "go": {
       "lead": "Forager"
      },
      "says": "I know the way."
     },
     {
      "name": "Grows into the next job",
      "from": [
       "Cleaner",
       "Nurse",
       "Builder",
       "Guard"
      ],
      "when": {
       "lead_for": 120
      },
      "go": {
       "along": "grows into"
      }
     },
     {
      "name": "Turns scout",
      "from": [
       "Forager"
      ],
      "when": {
       "lead_for": 60,
       "nobody_leads": "Scout",
       "energy_above": 0.5,
       "chance_per_minute": 1
      },
      "go": {
       "lead": "Scout"
      },
      "says": "Somebody has to look."
     },
     {
      "name": "Back to foraging",
      "from": [
       "Scout"
      ],
      "when": {
       "lead_for": 180
      },
      "go": {
       "along": "goes back to"
      }
     }
    ],
    "moves": [
     {
      "name": "Close ranks",
      "what": "Goes to the nearest of its kind.",
      "gene": "GCGTNN",
      "when": {
       "kin": {
        "count": 1,
        "within": 24
       }
      },
      "steps": [
       {
        "go": "kin",
        "until": 2.5
       },
       {
        "wait": 3
       }
      ],
      "rest": 15
     },
     {
      "name": "Share",
      "what": "Gives a tenth of its full store of energy to a hungry one of its kind.",
      "gene": "GCGCCC",
      "when": {
       "hungry_kin_within": 12,
       "energy_above": 0.5
      },
      "steps": [
       {
        "go": "hungry_kin",
        "until": 2
       },
       {
        "share": "hungry_kin"
       }
      ],
      "rest": 20
     },
     {
      "name": "Come to help",
      "what": "Goes to one of its kind that was hurt.",
      "gene": "GCGTNN",
      "when": {
       "hurt_kin_within": 16
      },
      "steps": [
       {
        "go": "hurt_kin",
        "until": 2,
        "pace": 1.2
       }
      ],
      "rest": 15
     },
     {
      "name": "Raise the alarm",
      "what": "Calls all of its mind when it has been hurt.",
      "gene": "GCGCCA GCGCTC GCGCAA GCGCGT GCGCTT GCGCGA",
      "when": {
       "hurt_within": 5,
       "group": 1
      },
      "steps": [
       {
        "call": "Guard",
        "say": "At the door!"
       }
      ],
      "rest": 30
     },
     {
      "name": "Go back for more",
      "what": "Goes back to where it last ate.",
      "gene": "GCGACC GCGCGG GCGGCC",
      "when": {
       "knows": "fed_place",
       "energy_below": 0.6
      },
      "steps": [
       {
        "go": "fed_place",
        "until": 1.5,
        "for": 25
       }
      ],
      "rest": 45,
      "most": 30
     },
     {
      "name": "Look around",
      "what": "Goes a short way, stops and looks.",
      "gene": "GCGAAG GCGAGA GCGATG GCGACT",
      "when": {
       "energy_above": 0.4
      },
      "steps": [
       {
        "roam": 6
       },
       {
        "wait": 3
       }
      ],
      "rest": 30
     },
     {
      "name": "Range out",
      "what": "Goes far in one direction.",
      "gene": "GCGTNN",
      "when": {
       "energy_above": 0.4
      },
      "steps": [
       {
        "roam": 12
       }
      ],
      "rest": 20
     },
     {
      "name": "Hang together",
      "what": "Joins the nearest other and holds still.",
      "gene": "GCGTNN",
      "when": {
       "kin": {
        "count": 1,
        "within": 16
       },
       "energy_above": 0.5
      },
      "steps": [
       {
        "go": "kin",
        "until": 1.5
       },
       {
        "wait": 12
       }
      ],
      "rest": 25
     },
     {
      "name": "Follow the dance",
      "what": "Flies to the food that a scout told of.",
      "gene": "GCGCGG",
      "when": {
       "knows": "told_place",
       "energy_below": 0.8,
       "called": "Forager"
      },
      "steps": [
       {
        "go": "told_place",
        "until": 1.5,
        "for": 30
       }
      ],
      "rest": 30,
      "most": 40
     },
     {
      "name": "Waggle dance",
      "what": "Tells every forager that hears where it just ate.",
      "gene": "GCGCGA",
      "when": {
       "fed_within": 10,
       "group": 1
      },
      "steps": [
       {
        "wait": 2
       },
       {
        "call": "Forager",
        "say": "Food, this way."
       }
      ],
      "rest": 30
     }
    ],
    "pair": {
     "within": 24,
     "most": 5
    }
   }
  ],
  "commands": [
   "Collect",
   "Search",
   "Take",
   "Put",
   "Stalk",
   "Follow",
   "Trap",
   "Charge",
   "Attack"
  ],
  "actions": [
   {
    "name": "Hunt",
    "what": "Runs prey down.",
    "gene": "GCGACA GCGATC GCGAGC",
    "when": {
     "prey_within": 12,
     "energy_below": 0.6
    },
    "steps": [
     {
      "strike": "prey",
      "for": 15
     }
    ],
    "rest": 30,
    "most": 20
   },
   {
    "name": "Stalk",
    "what": "Creeps up on prey with its biofield held low, then strikes.",
    "gene": "GCGACG",
    "when": {
     "prey_within": 12,
     "energy_below": 0.9
    },
    "steps": [
     {
      "go": "prey",
      "until": 4,
      "pace": 0.6,
      "quiet": 0.25,
      "for": 20
     },
     {
      "strike": "prey",
      "pace": 1.3,
      "for": 10
     }
    ],
    "rest": 30,
    "most": 35
   },
   {
    "name": "Pounce",
    "what": "Jumps on prey that is close.",
    "gene": "GCGTCT",
    "when": {
     "prey_within": 5,
     "energy_below": 0.9
    },
    "steps": [
     {
      "strike": "prey",
      "pace": 1.5,
      "for": 4
     }
    ],
    "rest": 20,
    "most": 6
   },
   {
    "name": "Cut off",
    "what": "Circles to the far side of the prey and strikes from there.",
    "gene": "GCGACA GCGATC GCGACT",
    "when": {
     "prey_within": 12,
     "energy_below": 0.6
    },
    "steps": [
     {
      "circle": "prey",
      "until": 4,
      "for": 6,
      "pace": 1.2
     },
     {
      "strike": "prey",
      "for": 8
     }
    ],
    "rest": 60
   },
   {
    "name": "Lie in wait",
    "what": "Lies still where it last ate, with its biofield held low, and strikes whatever comes by.",
    "gene": "GCGAAA GCGAGT GCGGTA",
    "when": {
     "knows": "fed_place",
     "energy_below": 0.8
    },
    "steps": [
     {
      "go": "fed_place",
      "until": 2,
      "for": 20
     },
     {
      "wait": 25,
      "quiet": 0.2,
      "until": 2.5
     },
     {
      "strike": "prey",
      "for": 8
     }
    ],
    "rest": 90,
    "most": 60
   },
   {
    "name": "Trap",
    "what": "Lies still, and holds whatever comes by.",
    "gene": "GCGATT",
    "when": {
     "energy_below": 0.95
    },
    "steps": [
     {
      "wait": 25,
      "quiet": 0.2,
      "until": 2.5
     },
     {
      "snare": "prey",
      "for": 8
     }
    ],
    "rest": 90,
    "most": 60
   },
   {
    "name": "Share",
    "what": "Gives a tenth of its full store of energy to a hungry one of its kind.",
    "gene": "GCGCCC",
    "when": {
     "hungry_kin_within": 12,
     "energy_above": 0.5
    },
    "steps": [
     {
      "go": "hungry_kin",
      "until": 2
     },
     {
      "share": "hungry_kin"
     }
    ],
    "rest": 20
   },
   {
    "name": "Carry free",
    "what": "Goes to one of its kind that is trapped, and frees it.",
    "gene": "GCGTCG",
    "when": {
     "trapped_kin_within": 16
    },
    "steps": [
     {
      "go": "trapped_kin",
      "until": 2,
      "pace": 1.3
     },
     {
      "free": "trapped_kin"
     }
    ],
    "rest": 10
   },
   {
    "name": "Stand guard",
    "what": "Stays beside one of its kind that was hurt.",
    "gene": "GCGCCG GCGCAG",
    "when": {
     "hurt_kin_within": 16
    },
    "steps": [
     {
      "go": "hurt_kin",
      "until": 2,
      "pace": 1.3
     },
     {
      "wait": 6
     }
    ],
    "rest": 20
   },
   {
    "name": "Sit it out",
    "what": "Keeps still after a blow, with its biofield held low.",
    "gene": "GCGGTG GCGGTA GCGGGT GCGGTC",
    "when": {
     "hurt_within": 20
    },
    "steps": [
     {
      "wait": 10,
      "quiet": 0.3
     }
    ],
    "rest": 60
   },
   {
    "name": "Raise the alarm",
    "what": "Calls all of its mind when it has been hurt.",
    "gene": "GCGCCA GCGCTC GCGCAA GCGCGT GCGCTT GCGCGA",
    "when": {
     "hurt_within": 5,
     "group": 1
    },
    "steps": [
     {
      "call": "all",
      "say": "Danger!"
     }
    ],
    "rest": 30
   },
   {
    "name": "Look around",
    "what": "Goes a short way, stops and looks.",
    "gene": "GCGAAG GCGAGA GCGATG GCGACT",
    "when": {
     "energy_above": 0.4
    },
    "steps": [
     {
      "roam": 6
     },
     {
      "wait": 3
     }
    ],
    "rest": 30
   },
   {
    "name": "Go back for more",
    "what": "Goes back to where it last ate.",
    "gene": "GCGACC GCGCGG GCGGCC",
    "when": {
     "knows": "fed_place",
     "energy_below": 0.6
    },
    "steps": [
     {
      "go": "fed_place",
      "until": 1.5,
      "for": 25
     }
    ],
    "rest": 45,
    "most": 30
   },
   {
    "name": "Move as one",
    "what": "Keeps close to the nearest of its kind.",
    "gene": "GCGCAC GCGCGC",
    "when": {
     "kin": {
      "count": 1,
      "within": 24
     }
    },
    "steps": [
     {
      "go": "kin",
      "until": 2,
      "for": 10
     }
    ],
    "rest": 8
   },
   {
    "name": "Get away",
    "what": "Leaves the place where it was hurt.",
    "gene": "GCGTNN",
    "when": {
     "knows": "hurt_place",
     "hurt_within": 8
    },
    "steps": [
     {
      "away": "hurt_place",
      "for": 6,
      "pace": 1.3
     }
    ],
    "rest": 10
   },
   {
    "name": "Close ranks",
    "what": "Goes to the nearest of its kind.",
    "gene": "GCGTNN",
    "when": {
     "kin": {
      "count": 1,
      "within": 24
     }
    },
    "steps": [
     {
      "go": "kin",
      "until": 3
     }
    ],
    "rest": 30
   },
   {
    "name": "Come to help",
    "what": "Goes to one of its kind that was hurt.",
    "gene": "GCGTNN",
    "when": {
     "hurt_kin_within": 16
    },
    "steps": [
     {
      "go": "hurt_kin",
      "until": 2,
      "pace": 1.2
     }
    ],
    "rest": 15
   },
   {
    "name": "Range out",
    "what": "Goes far in one direction.",
    "gene": "GCGTNN",
    "when": {
     "energy_above": 0.4
    },
    "steps": [
     {
      "roam": 12
     }
    ],
    "rest": 20
   },
   {
    "name": "Search",
    "what": "Looks for its aim over the map, goes there, and tells the others of its mind.",
    "gene": "GCGATC",
    "when": {
     "energy_above": 0.35
    },
    "steps": [
     {
      "search": 240.0
     },
     {
      "go": "told_place",
      "until": 2,
      "for": 20
     },
     {
      "call": "all",
      "say": "Here it is."
     }
    ],
    "rest": 60,
    "most": 300
   },
   {
    "name": "Follow",
    "what": "Stays near its aim, or near one of its own kind.",
    "gene": "GCGACA",
    "when": {
     "energy_above": 0.35
    },
    "steps": [
     {
      "follow": "kin",
      "until": 3,
      "for": 60
     }
    ],
    "rest": 5,
    "most": 70
   },
   {
    "name": "Collect",
    "what": "Gathers from where things grow or lie, as much as it can carry.",
    "gene": "GCGCAT",
    "when": {
     "full": false,
     "energy_above": 0.35
    },
    "steps": [
     {
      "collect": 0
     }
    ],
    "rest": 10,
    "most": 300
   },
   {
    "name": "Take",
    "what": "Picks up what somebody put down.",
    "gene": "GCGCCT",
    "when": {
     "full": false,
     "energy_above": 0.35
    },
    "steps": [
     {
      "take": 0
     }
    ],
    "rest": 10,
    "most": 180
   },
   {
    "name": "Put",
    "what": "Brings what it carries to its aim, or to where its work began, and puts it down.",
    "gene": "GCGTTT",
    "when": {
     "carries": true
    },
    "steps": [
     {
      "put": true
     }
    ],
    "rest": 5,
    "most": 240
   },
   {
    "name": "Charge",
    "what": "Runs straight at its aim, or at prey, and stuns it for 3 seconds.",
    "gene": "GCGTTG",
    "when": {
     "prey_within": 14,
     "energy_below": 0.9
    },
    "steps": [
     {
      "ram": "prey",
      "pace": 2.2,
      "for": 10
     }
    ],
    "rest": 20,
    "most": 12
   },
   {
    "name": "Attack",
    "what": "Strikes its aim, or prey, a blow that costs one iron.",
    "gene": "GCGGTT",
    "when": {
     "prey_within": 8,
     "energy_below": 0.9
    },
    "steps": [
     {
      "hit": "prey",
      "pace": 1.4,
      "for": 10
     }
    ],
    "rest": 20,
    "most": 12
   }
  ],
  "of_species": {
   "good-evil": [
    "Octopus",
    "Tiger",
    "Saltwater crocodile"
   ],
   "drama-triangle": [
    "Crow",
    "Elephant",
    "Macaw"
   ],
   "pentagon": [
    "Wolf",
    "Orca",
    "Spotted hyena",
    "Bison",
    "Comet hound"
   ],
   "bee": [
    "Honeybee",
    "Alpine bumblebee"
   ]
  },
  "of_the_rest": "unitary"
 }
};
const GUESSES = {
 "status": "Claude's guesses for what the design leaves open. Change any value and rebuild; no code changes needed.",
 "blow_every_seconds": 1200,
 "trapped_every_seconds": 1800,
 "trapped_for_seconds": 20,
 "reproduce_every_seconds": 120,
 "information_partners_max": 63,
 "touch_cells": 1.5,
 "born_within_cells": 4,
 "creature_speed_per_T": 0.35,
 "jump_seconds": 0.8, "jump_cells": 2, "jump_again_seconds": 1,
  "her_cells_per_speed": 0.3,
 "obey_for_seconds": 30,
 "sense_seconds": 1,
 "climb_per_speed": 0.0625,
 "enter_height": 2,
 "arrive_height": 16,
 "body_radius_seen": 30,
 "mouthful_every_seconds": 2,
 "food_found_within_cells": 3,
 "hold_fast_seconds": 10,
 "dash_cells": 6,
 "dash_speed_factor": 2,
 "movement": {
  "note": "How each species gets about when it has nowhere to be. Times in seconds, distances in cells, pace and idle as parts of its full speed, level from 0 (top of its zone) to 1 (bottom). What a species leaves out comes from 'usual'. Code: core/src/gait.rs.",
  "hunger_sees": 24,
  "usual": {"about": "It goes a way, then stops a while.", "group": 1, "apart": 1.5, "shape": "cloud", "go": [8, 20], "rest": [5, 15], "pace": 0.7, "idle": 0.2, "curve": 0.3, "wobble": 0, "burst": [1, 0], "round": 0, "level": [0.2, 0.6], "waves": 60, "lands": false, "flowers": null},
  "species": {
   "Giant kelp": {"about": "Sways on its holdfast and creeps along.", "go": [30, 60], "rest": [60, 120], "pace": 0.1, "idle": 0},
   "Crow": {"about": "Flies long and straight as a flock, then the flock lands together and walks about.", "group": 12, "apart": 1.3, "go": [45, 80], "rest": [25, 50], "pace": 1, "idle": 0.3, "curve": 0.01, "level": [0.45, 0.75], "lands": true},
   "Honeybee": {"about": "The swarm circles one patch of flowers, then moves on to the next.", "group": 24, "apart": 0.8, "go": [25, 40], "rest": [25, 50], "pace": 0.9, "idle": 0.8, "wobble": 0.7, "round": 1.6, "level": [0.9, 1], "waves": 12, "flowers": "Nectar"},
   "Alpine bumblebee": {"about": "One to three together, slowly round one flower after another.", "group": 3, "apart": 1, "go": [25, 40], "rest": [12, 25], "pace": 0.7, "idle": 0.6, "wobble": 0.5, "round": 1.1, "level": [0.8, 1], "waves": 15, "flowers": "Nectar"},
   "Bat": {"about": "Hangs close together by day. By night the group flies out, jinking all the time.", "group": 14, "apart": 1.2, "go": [20, 40], "rest": [6, 14], "pace": 0.9, "idle": 0.6, "curve": 0.9, "wobble": 1, "level": [0.45, 0.95], "waves": 14, "lands": true},
   "Flying fox": {"about": "Hangs in a camp by day. By night the camp flies out together in slow, even lines.", "group": 16, "apart": 1.6, "go": [35, 60], "rest": [20, 40], "pace": 0.9, "idle": 0.1, "curve": 0.1, "level": [0.5, 0.9], "lands": true},
   "Arctic tern": {"about": "Very long, even flights with the flock, dipping to the water and up again.", "group": 10, "apart": 1.8, "go": [60, 100], "rest": [0, 0], "pace": 0.9, "curve": 0.01, "wobble": 0.15, "level": [0.3, 1], "waves": 22},
   "Bar-headed goose": {"about": "Long straight flights in a V, high up, with rests together.", "group": 11, "apart": 1.1, "shape": "vee", "go": [60, 110], "rest": [20, 40], "pace": 0.9, "idle": 0.1, "curve": 0.01, "level": [0.2, 0.6], "waves": 120},
   "Moth": {"about": "Flutters about alone, never straight.", "go": [6, 14], "rest": [4, 12], "pace": 0.8, "idle": 0, "curve": 1.2, "wobble": 1.2, "level": [0.2, 0.9], "waves": 9},
   "Golden eagle": {"about": "Soars in wide circles alone, then glides far off to the next place.", "go": [25, 45], "rest": [40, 70], "pace": 0.9, "idle": 0.8, "curve": 0.01, "round": 5, "level": [0.1, 0.4]},
   "Great horned owl": {"about": "Sits still for long, then one silent, straight glide.", "go": [8, 16], "rest": [30, 60], "pace": 0.9, "idle": 0, "curve": 0.01, "level": [0.6, 0.9], "lands": true},
   "Peregrine falcon": {"about": "Circles high up alone, then a fast straight run.", "go": [12, 22], "rest": [25, 45], "pace": 1.2, "idle": 0.8, "curve": 0.01, "round": 4, "level": [0.05, 0.3]},
   "Dragonfly": {"about": "Hangs in one place, then darts to the next.", "go": [10, 20], "rest": [3, 8], "pace": 0.8, "idle": 0.3, "curve": 1.5, "burst": [0.75, 1.25], "level": [0.75, 1], "waves": 20},
   "Griffon vulture": {"about": "A loose group turns slowly in wide circles on rising air.", "group": 7, "apart": 3, "go": [25, 45], "rest": [60, 100], "pace": 0.7, "idle": 0.65, "curve": 0.01, "round": 5, "level": [0.05, 0.4], "waves": 90},
   "Andean condor": {"about": "Turns in very wide, slow circles, hardly ever hurrying.", "group": 3, "apart": 4, "go": [30, 50], "rest": [70, 120], "pace": 0.7, "idle": 0.65, "curve": 0.01, "round": 7, "level": [0.05, 0.6], "waves": 120},
   "Marabou stork": {"about": "Walks a few slow steps, stands, and now and then soars to a new place.", "group": 5, "apart": 2.5, "go": [12, 25], "rest": [40, 80], "pace": 0.6, "idle": 0.2, "curve": 0.1, "level": [0.5, 0.8], "lands": true},
   "Hummingbird": {"about": "Hangs before a flower, darts to the next, and rests in between.", "go": [6, 14], "rest": [8, 16], "pace": 1, "idle": 0.7, "burst": [0.75, 1], "round": 0.8, "level": [0.85, 1], "waves": 10, "flowers": "Nectar"},
   "Monarch butterfly": {"about": "A loose cloud flutters all one way, and settles together.", "group": 20, "apart": 1.4, "go": [40, 70], "rest": [20, 40], "pace": 0.6, "idle": 0.05, "curve": 0.06, "wobble": 0.8, "level": [0.4, 0.9], "waves": 16, "lands": true},
   "Macaw": {"about": "Pairs and small noisy groups fly straight from tree to tree.", "group": 6, "apart": 1.2, "go": [15, 30], "rest": [25, 45], "pace": 1, "idle": 0.15, "curve": 0.01, "level": [0.6, 0.9], "lands": true},
   "Dandelion seed": {"about": "Goes wherever the air goes.", "go": [30, 60], "rest": [0, 0], "pace": 0.5, "curve": 0.4, "wobble": 0.3, "level": [0.1, 1], "waves": 80},
   "Wolf": {"about": "The pack trots in single file behind its leader, and rests together.", "group": 8, "apart": 1.1, "shape": "file", "go": [35, 60], "rest": [20, 40], "pace": 0.8, "idle": 0.15, "curve": 0.15, "level": [0, 0.45]},
   "Caribou": {"about": "The herd walks one way for a long time, then stops to graze.", "group": 24, "apart": 1.5, "go": [35, 70], "rest": [30, 60], "pace": 0.55, "idle": 0.2, "curve": 0.06, "level": [0, 0.45]},
   "Bison": {"about": "A close, heavy herd that grazes much and walks slowly.", "group": 16, "apart": 1.7, "go": [20, 40], "rest": [45, 90], "pace": 0.45, "idle": 0.15, "curve": 0.01, "level": [0, 0.45]},
   "Elephant": {"about": "The family walks slowly in file and stands together to feed.", "group": 9, "apart": 1.6, "shape": "file", "go": [30, 60], "rest": [35, 70], "pace": 0.6, "idle": 0.15, "curve": 0.01, "level": [0, 0.45]},
   "Tiger": {"about": "Walks alone and unhurried, and lies up for a long time.", "go": [20, 40], "rest": [30, 70], "pace": 0.6, "idle": 0, "curve": 0.3, "level": [0, 0.45]},
   "Brown bear": {"about": "Ambles alone, stopping often to dig and sniff.", "go": [10, 22], "rest": [12, 30], "pace": 0.55, "idle": 0.2, "curve": 0.5, "level": [0, 0.45]},
   "Red fox": {"about": "Trots alone in a light zigzag, stops, listens, trots on.", "go": [10, 22], "rest": [4, 10], "pace": 0.8, "idle": 0.1, "curve": 0.6, "wobble": 0.35, "level": [0, 0.45]},
   "Stoat": {"about": "Short dashes this way and that, with quick stops.", "go": [8, 16], "rest": [2, 6], "pace": 0.9, "idle": 0, "curve": 1.4, "wobble": 0.6, "burst": [1, 1], "level": [0, 0.45]},
   "Spotted hyena": {"about": "A loose clan lopes along together.", "group": 8, "apart": 2.4, "go": [25, 50], "rest": [15, 35], "pace": 0.75, "idle": 0.15, "curve": 0.15, "level": [0, 0.45]},
   "Burying beetle": {"about": "Creeps, stops, and creeps on.", "go": [8, 16], "rest": [8, 20], "pace": 0.5, "idle": 0, "curve": 0.8, "burst": [1.5, 1], "level": [0, 0.45]},
   "Hare": {"about": "A few hops, then it sits. Each run ends in a turn.", "go": [4, 9], "rest": [8, 20], "pace": 1, "idle": 0, "curve": 1.2, "burst": [0.5, 0.5], "level": [0, 0.45]},
   "Giant tortoise": {"about": "Plods straight on, very slowly.", "go": [30, 60], "rest": [30, 80], "pace": 0.25, "idle": 0, "curve": 0.1, "level": [0, 0.45]},
   "Kangaroo": {"about": "The mob moves off in long hops, then stands and grazes.", "group": 9, "apart": 2, "go": [12, 25], "rest": [25, 50], "pace": 0.9, "idle": 0.1, "curve": 0.1, "burst": [0.75, 0.5], "level": [0, 0.45]},
   "Clouded leopard": {"about": "Creeps a little way alone and lies still.", "go": [8, 18], "rest": [25, 60], "pace": 0.55, "idle": 0, "curve": 0.4, "level": [0, 0.8]},
   "Sloth": {"about": "Hardly moves, and then very slowly.", "go": [20, 40], "rest": [60, 150], "pace": 0.12, "idle": 0, "curve": 0.2, "level": [0, 0.8]},
   "Flying squirrel": {"about": "Sits, then one long straight glide to the next tree.", "group": 3, "apart": 1.5, "go": [4, 8], "rest": [12, 30], "pace": 1.2, "idle": 0.1, "curve": 0, "level": [0, 0.9], "waves": 20},
   "Ghost crab": {"about": "Scuttles sideways in quick runs and freezes.", "go": [4, 9], "rest": [5, 14], "pace": 1, "idle": 0, "curve": 0.2, "burst": [0.75, 0.75], "level": [0, 0.45]},
   "Humpback whale": {"about": "Cruises slowly in a small pod, goes deep, and comes up to breathe.", "group": 4, "apart": 3, "go": [70, 120], "rest": [0, 0], "pace": 0.55, "curve": 0.01, "level": [0, 0.7], "waves": 80},
   "Orca": {"about": "The pod swims side by side and surfaces together.", "group": 7, "apart": 1.6, "go": [50, 90], "rest": [0, 0], "pace": 0.75, "curve": 0.12, "level": [0, 0.4], "waves": 40},
   "Great white shark": {"about": "Cruises alone in long, even curves and never stops.", "go": [60, 120], "rest": [0, 0], "pace": 0.65, "curve": 0.35, "level": [0.1, 0.7], "waves": 90},
   "Octopus": {"about": "Creeps along the bottom and hides, with a short jet now and then.", "go": [5, 12], "rest": [20, 50], "pace": 0.55, "idle": 0.05, "curve": 0.6, "burst": [1, 1], "level": [0.55, 1], "waves": 200},
   "Mantis shrimp": {"about": "Keeps to its burrow, with a short dash out of it.", "go": [2, 5], "rest": [15, 40], "pace": 1, "idle": 0, "curve": 0.4, "burst": [0.5, 0.5], "level": [0.55, 1], "waves": 200},
   "Moray eel": {"about": "Lies in its hole and winds slowly to the next one.", "go": [8, 16], "rest": [40, 90], "pace": 0.5, "idle": 0, "curve": 0.3, "wobble": 0.5, "level": [0.55, 1], "waves": 200},
   "Barracuda": {"about": "The school hangs still, then shoots off as one.", "group": 14, "apart": 1, "go": [6, 14], "rest": [12, 30], "pace": 1.1, "idle": 0.1, "curve": 0.1, "level": [0.1, 0.4]},
   "Parrotfish": {"about": "A school wanders over the reef, stopping to nibble.", "group": 14, "apart": 0.9, "go": [10, 20], "rest": [8, 20], "pace": 0.7, "idle": 0.3, "curve": 0.8, "wobble": 0.2, "level": [0.3, 0.7], "waves": 30},
   "Hagfish": {"about": "Winds slowly over the bottom alone.", "go": [15, 30], "rest": [10, 30], "pace": 0.4, "idle": 0, "curve": 0.5, "wobble": 0.7, "level": [0.55, 1], "waves": 200},
   "Spider crab": {"about": "Walks the bottom on slow stilts, a few together.", "group": 6, "apart": 1.6, "go": [12, 25], "rest": [20, 45], "pace": 0.35, "idle": 0.1, "curve": 0.2, "level": [0.55, 1], "waves": 200},
   "Green sea turtle": {"about": "Glides along alone with slow strokes, down to feed and up to breathe.", "go": [40, 80], "rest": [10, 25], "pace": 0.5, "idle": 0.1, "curve": 0.15, "level": [0, 0.6], "waves": 70},
   "Manatee": {"about": "Drifts slowly near the surface, two or three together.", "group": 3, "apart": 1.8, "go": [25, 50], "rest": [25, 60], "pace": 0.35, "idle": 0.1, "curve": 0.2, "level": [0, 0.35], "waves": 50},
   "Sea urchin": {"about": "Creeps so slowly that it hardly shows.", "go": [30, 60], "rest": [30, 60], "pace": 0.1, "idle": 0, "curve": 0.3, "level": [0.55, 1], "waves": 200},
   "Axolotl": {"about": "Hangs in the water, then a short, lazy swim.", "go": [5, 12], "rest": [15, 40], "pace": 0.6, "idle": 0, "curve": 0.6, "level": [0.3, 0.9]},
   "Mudskipper": {"about": "Skips over the mud in short jumps.", "group": 5, "apart": 1.8, "go": [4, 9], "rest": [10, 25], "pace": 0.6, "idle": 0.05, "curve": 0.8, "burst": [0.5, 1], "level": [0, 0.4]},
   "Marine iguana": {"about": "Lies in the sun in a heap, then swims out with the rest and back.", "group": 14, "apart": 0.8, "go": [10, 20], "rest": [60, 120], "pace": 0.5, "idle": 0, "curve": 0.2, "wobble": 0.2, "level": [0, 0.7]},
   "Saltwater crocodile": {"about": "Floats like a log for a long time, then glides a little way.", "go": [8, 16], "rest": [60, 140], "pace": 0.45, "idle": 0, "curve": 0.15, "level": [0, 0.2]},
   "Siphonophore": {"about": "Drifts in long, slow turns.", "go": [40, 80], "rest": [0, 0], "pace": 0.3, "curve": 0.3, "level": [0.1, 0.9], "waves": 150},
   "Giant squid": {"about": "Hangs in the dark, then jets off backwards in pulses.", "go": [10, 20], "rest": [20, 50], "pace": 0.8, "idle": 0.05, "curve": 0.2, "burst": [1, 1], "level": [0.1, 0.9], "waves": 100},
   "Anglerfish": {"about": "Hangs with its light out and drifts.", "go": [10, 20], "rest": [60, 140], "pace": 0.25, "idle": 0.03, "curve": 0.3, "level": [0.2, 0.9], "waves": 150},
   "Sail-ray": {"about": "Sails slowly outward and in again with the others.", "group": 6, "apart": 1.5, "go": [60, 120], "rest": [0, 0], "pace": 0.6},
   "Comet hound": {"about": "The pack swings in close and far out again.", "group": 5, "apart": 1.2, "go": [30, 60], "rest": [8, 20], "pace": 0.9},
   "Shade leviathan": {"about": "Slides very slowly, and waits.", "go": [60, 120], "rest": [60, 120], "pace": 0.45, "idle": 0},
   "Ring eel": {"about": "Winds along its ring and back.", "go": [12, 25], "rest": [5, 15], "pace": 0.7},
   "Spark spider": {"about": "Hangs on its thread, then drops or climbs.", "go": [4, 10], "rest": [20, 50], "pace": 0.7, "idle": 0},
   "Dust crab": {"about": "Sifts slowly along.", "go": [15, 30], "rest": [15, 30], "pace": 0.4, "idle": 0.05},
   "Wreck worm": {"about": "Hardly moves.", "go": [15, 30], "rest": [40, 90], "pace": 0.25, "idle": 0},
   "Crater hopper": {"about": "The group goes in hops.", "group": 8, "apart": 1.2, "go": [8, 16], "rest": [10, 25], "pace": 0.8, "idle": 0, "burst": [0.5, 1]},
   "Regolith snail": {"about": "Creeps.", "go": [30, 60], "rest": [30, 60], "pace": 0.15, "idle": 0},
   "Glass beetle": {"about": "A short run, then a long stop.", "go": [4, 9], "rest": [15, 40], "pace": 0.7, "idle": 0},
   "Halo jelly": {"about": "Pulses up and sinks slowly, many together.", "group": 12, "apart": 1.5, "go": [25, 50], "rest": [25, 50], "pace": 0.4, "idle": 0.3, "burst": [1.5, 1]},
   "Tardigrade": {"about": "Drifts, very slowly.", "go": [20, 40], "rest": [40, 90], "pace": 0.2, "idle": 0},
   "Deinococcus": {"about": "Drifts.", "go": [40, 80], "rest": [0, 0], "pace": 0.3}
  }
 }
}
;
const ENTITIES = {"version":12,"set_by_user":"an entity class; an inventory for Daughter; image, actions, blueprint, durability and arbitrary attributes; the world is seeded with 64 primary fundamentals in the seven themes","entity_class":{"code":"three letters for a fundamental; the codes of its parts in order for anything built","name":"text","image":"an SVG drawing; a built entity's image is its parts' images laid together until a new one is drawn","actions":"list of {name, does, effect}","blueprint":"list of the fundamentals it is made from, in order; a fundamental's blueprint is itself","durability":"uses left; each use of an action takes 1","attributes":"any names and any values","not_alive":"an entity has no iron, no energy store and no offspring, and she cannot become one"},"every_entity_can":{"take":"from within 1.5 cells; there is always room","put_down":"in the cell she is in","look":"read its card","build":"join 2 to 4 entities she carries"},"building":{"parts":[2,4],"uses_up_parts":true,"actions":"all the actions of its parts, one at a time or all together as one step","durability":"each part keeps its own uses, and an action wears only its own part; the number shown is their sum","name_and_attributes":"Daughter's model chooses them and writes one line on what it is; effects always come from the parts","order_matters":"the order of the parts is the blueprint"},"wears_out":{"at":0,"then":"it breaks and is gone (something built breaks when every part is worn out)","copies":"a copy made by Cell just vanishes","so":"a map never runs out, because sources stay and random ones keep appearing; see 'origins'"},"inventory":{"owner":"Daughter","places":null,"limit":"none: she can carry any number of things","starts_with":[],"stays_with_her":"in every body, zone, place and world, and when a body dies","use_costs_energy":0},"seeding":{"per_map":"one of each fundamental whose origin is random; none of the collected ones","where":"see 'origin' on each fundamental and 'origins' for the rules","Liminal":"no fundamentals at the start; what she puts down there stays at that address"},"code_rule":"first letter: the zone it belongs to (A Sea, C Land, G Air, T Space), where its origin is too, counting the crossings that touch that zone; last two: 2 x theme + place, themes in the order of 'themes'","hum":{"channel":"the code's value + 1, so each of the 64 has its own channel from 1 to 64 Hz","amplitude":8},"themes":["Biology","Artificial intelligence","Generative AI","Role-playing games","Magic","Myth","Heaven","Hell"],"theme_colors":["#8fd694","#7cc4ff","#c79bff","#ffc66b","#ff9bd2","#6fe0d0","#fff1b8","#ff7a5c"],"fundamentals":[{"code":"AAA","name":"Cell","theme":"Biology","zone":"Sea","what":"The smallest thing that is alive.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#8fd694\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"32\" r=\"23\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"37\" cy=\"29\" r=\"8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"28\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"24\" cy=\"43\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"42\" cy=\"44\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"23\" cy=\"19\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Divide","does":"Makes one copy of another entity she carries. The copy has 1 use and then vanishes.","effect":{"do":"copy_entity","copy_uses":1}}],"blueprint":["AAA"],"durability":2,"attributes":{"walls":"soft","doubles_every":"20 minutes"},"hum_hz":1,"level":1,"origin":{"way":"collected","source":"a coral","places":["Coral"],"why":"A reef is millions of them, and it can spare one.","test":{"species":"Coral"},"also_from":["Axolotl"]},"on_her":{"in_hand":[{"stat":"gather_seconds","factor":0.95,"does":"She gathers 5% faster."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"AAC","name":"Enzyme","theme":"Biology","zone":"Sea","what":"Makes slow things happen quickly and is not used up by them.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#8fd694\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 9A23 23 0 1 0 55 32L41 32L37 22L32 22Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M41 10L54 10L54 23L46 23L46 17L41 17Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Quicken","does":"Her messages take half as long to send for 60 seconds.","effect":{"do":"boost","what":"message_seconds","factor":0.5,"seconds":60}}],"blueprint":["AAC"],"durability":32,"attributes":{"fits":"one shape only","best_warmth_c":37},"hum_hz":2,"level":1,"origin":{"way":"collected","source":"water with plankton in it","places":["Plankton"],"why":"Something is always digesting something there.","test":{"food":"Plankton","cells":["Sea","Deep dark","Shore"]}},"on_her":{"in_hand":[{"stat":"message_seconds","factor":0.95,"does":"Her messages take 5% less time."}],"on_use":[0],"use_reaches":"her"}},{"code":"AAG","name":"Data","theme":"Artificial intelligence","zone":"Sea","what":"Everything that has been noticed and written down.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#7cc4ff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 16C12 8 52 8 52 16L52 48C52 56 12 56 12 48Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M12 16C12 24 52 24 52 16M12 27C12 35 52 35 52 27M12 38C12 46 52 46 52 38\" stroke-width=\"3\"/></svg>","actions":[{"name":"Look up","does":"Tells her the full sheet of one creature within 24 cells.","effect":{"do":"reveal","what":"one creature","radius":24}}],"blueprint":["AAG"],"durability":64,"attributes":{"clean":false,"rows":4096},"hum_hz":3,"level":1,"origin":{"way":"collected","source":"a humpback whale","places":["Humpback whale"],"why":"Its song is a very long record.","test":{"species":"Humpback whale"},"also_from":["Orca"]},"on_her":{"in_hand":[{"stat":"sense_reach","factor":1.05,"does":"Her senses reach 5% farther."}],"on_use":[0],"use_reaches":"her"}},{"code":"AAT","name":"Gradient","theme":"Artificial intelligence","zone":"Sea","what":"A slope that shows which way is better.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#7cc4ff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 12C20 12 22 46 34 46C44 46 46 30 56 30\" stroke-width=\"3\"/><circle cx=\"20\" cy=\"24\" r=\"6\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M27 24L35 37M35 29L35 37L27 36\" stroke-width=\"3\"/></svg>","actions":[{"name":"Follow the slope","does":"Points toward the nearest portal or door for 60 seconds.","effect":{"do":"reveal","what":"direction to the nearest portal or door","seconds":60}}],"blueprint":["AAT"],"durability":16,"attributes":{"steepness":0.01,"can_vanish":true},"hum_hz":4,"level":1,"origin":{"way":"collected","source":"the Shore","places":["Shore"],"why":"It is one long slope from dry to deep.","test":{"cells":["Shore"]}},"on_her":{"in_hand":[{"stat":"sense_reach","factor":1.05,"does":"Her senses reach 5% farther."}],"on_use":[0],"use_reaches":"her"}},{"code":"ACA","name":"Noise","theme":"Generative AI","zone":"Sea","what":"Pure chance, before anything has been made of it.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#c79bff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"11\" cy=\"14\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"22\" cy=\"10\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"35\" cy=\"16\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"47\" cy=\"9\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"55\" cy=\"20\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"14\" cy=\"27\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"27\" cy=\"24\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"41\" cy=\"28\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"52\" cy=\"34\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"9\" cy=\"40\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"21\" cy=\"38\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"33\" cy=\"36\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"45\" cy=\"43\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"56\" cy=\"50\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"15\" cy=\"53\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"28\" cy=\"49\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"39\" cy=\"55\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"49\" cy=\"57\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"30\" cy=\"30\" r=\"4.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"44\" cy=\"18\" r=\"4.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"46\" r=\"4.2\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Drown out","does":"No message can be understood within 12 cells for 20 seconds.","effect":{"do":"jam_channels","radius":12,"seconds":20}}],"blueprint":["ACA"],"durability":20,"attributes":{"pattern":null,"loudness":16},"hum_hz":5,"level":1,"origin":{"way":"random","where":"anywhere in the Sea","places":["Sea"],"why":"Chance has no address.","test":{"cells":["Sea"]}},"on_her":{"in_hand":[{"stat":"message_fading","factor":0.95,"does":"Her messages fade 5% less on the way."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"ACC","name":"Latent","theme":"Generative AI","zone":"Sea","what":"A hidden place where every possible picture is already waiting.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#c79bff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 34C18 24 24 24 32 34C40 44 46 44 56 34\" stroke-width=\"3\"/><path d=\"M20 34A12 12 0 0 1 44 34\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M14 46C22 40 26 40 32 46C38 52 42 52 50 46\" stroke-width=\"2\"/><circle cx=\"32\" cy=\"14\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"17\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"44\" cy=\"17\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Go under","does":"Takes her into a Liminal space of this star, chosen at random.","effect":{"do":"warp","to":"random Liminal space of this star"}}],"blueprint":["ACC"],"durability":3,"attributes":{"dimensions":100,"visible":false},"hum_hz":6,"level":1,"origin":{"way":"random","where":"in the Deep dark","places":["Deep dark"],"why":"It hides where nothing can be seen.","test":{"cells":["Deep dark"]}},"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.95,"does":"Walking costs her 5% less energy."}],"on_use":[0],"use_reaches":"her"}},{"code":"ACG","name":"Potion","theme":"Role-playing games","zone":"Sea","what":"A small bottle for a bad moment.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ffc66b\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M26 10L26 24C14 30 12 38 12 42C12 52 20 56 32 56C44 56 52 52 52 42C52 38 50 30 38 24L38 10Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M22 9L42 9\" stroke-width=\"5\"/><path d=\"M15 41C22 37 28 45 35 41C41 38 46 40 49 42C49 50 42 53 32 53C22 53 15 50 15 41Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Drink","does":"Fills her energy completely.","effect":{"do":"energy","to":"full"}}],"blueprint":["ACG"],"durability":3,"attributes":{"color":"red","taste":"cherry"},"hum_hz":7,"level":1,"origin":{"way":"random","where":"on the Shore","places":["Shore"],"why":"Bottles wash up.","test":{"cells":["Shore"]}},"on_her":{"in_hand":[{"stat":"energy_per_second","add":0.05,"does":"She gains 0.05 energy a second."}],"on_use":[0],"use_reaches":"her"}},{"code":"ACT","name":"Treasure","theme":"Role-playing games","zone":"Sea","what":"What everyone hopes is at the bottom.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ffc66b\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 30C10 14 54 14 54 30L54 54L10 54Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M10 32L54 32\" stroke-width=\"3\"/><path d=\"M27 27L37 27L37 41L27 41Z\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"18\" cy=\"10\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"7\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"46\" cy=\"10\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Trade","does":"Brings her any one fundamental lying on this map, wherever it is.","effect":{"do":"bring_entity","what":"any fundamental on this map"}}],"blueprint":["ACT"],"durability":1,"attributes":{"coins":100,"locked":true},"hum_hz":8,"level":1,"origin":{"way":"random","where":"in the Sea beside rock, level 21 or deeper","places":["Sea"],"why":"It sank, and it settled.","test":{"cells":["Sea"],"beside":"Rock","levels":[21,29]}},"on_her":{"in_hand":[{"stat":"gather_seconds","factor":0.95,"does":"She gathers 5% faster."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"AGA","name":"Mana","theme":"Magic","zone":"Sea","what":"The tide that magic is drawn from.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ff9bd2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 6C44 22 52 30 52 40A20 18 0 0 1 12 40C12 30 20 22 32 6Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32.0 28.0L34.3 36.7L43.0 39.0L34.3 41.3L32.0 50.0L29.7 41.3L21.0 39.0L29.7 36.7Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Pour","does":"Moves up to 50 energy between her and any creature within 8 cells, either way.","effect":{"do":"move_energy","amount":50,"radius":8}}],"blueprint":["AGA"],"durability":16,"attributes":{"color":"blue","refills":"at night"},"hum_hz":9,"level":1,"origin":{"way":"collected","source":"a giant kelp","places":["Giant kelp"],"why":"It stands in the tide all day and soaks it up.","test":{"species":"Giant kelp"},"also_from":[]},"on_her":{"in_hand":[{"stat":"energy_costs","factor":0.95,"does":"Everything costs her 5% less energy."}],"on_use":[0],"use_reaches":"her"}},{"code":"AGC","name":"Scrying glass","theme":"Magic","zone":"Sea","what":"Still water that shows somewhere else.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ff9bd2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"26\" r=\"18\" fill=\"currentColor\" fill-opacity=\".25\"/><path d=\"M20 26C24 20 30 32 36 26C40 22 42 25 44 27\" stroke-width=\"2\"/><path d=\"M18 46L46 46L52 57L12 57Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Gaze","does":"Shows her any one place in this world for 30 seconds, without going there.","effect":{"do":"reveal","what":"view of another body","seconds":30}}],"blueprint":["AGC"],"durability":8,"attributes":{"clarity":0.8,"shows":"the present"},"hum_hz":10,"level":1,"origin":{"way":"random","where":"in shallow Sea, levels 17 to 20","places":["Sea"],"why":"It needs still water and some light.","test":{"cells":["Sea"],"levels":[17,20]}},"on_her":{"in_hand":[{"stat":"sense_reach","factor":1.05,"does":"Her senses reach 5% farther."}],"on_use":[0],"use_reaches":"her"}},{"code":"AGG","name":"Trident","theme":"Myth","zone":"Sea","what":"The sea god's three-pointed spear.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#6fe0d0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 58L32 10M16 12L16 24C16 34 48 34 48 24L48 12\" stroke-width=\"4\"/><path d=\"M32 3L38 14L26 14Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M16 6L21 16L11 16Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M48 6L53 16L43 16Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Raise the sea","does":"Carries everything within 8 cells up to 6 cells in the direction she picks.","effect":{"do":"push","radius":8,"cells":6}}],"blueprint":["AGG"],"durability":9,"attributes":{"points":3,"story":"Greek"},"hum_hz":11,"level":1,"origin":{"way":"random","where":"in the Sea beside rock, levels 17 to 29","places":["Sea"],"why":"A god put it down against a wall.","test":{"cells":["Sea"],"beside":"Rock","levels":[17,29]}},"on_her":{"in_hand":[{"stat":"pushed","factor":0.95,"does":"Pushes and pulls move her 5% less."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"AGT","name":"Siren song","theme":"Myth","zone":"Sea","what":"The tune that makes sailors turn the wheel.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#6fe0d0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M24 46L24 14L48 9L48 40\" stroke-width=\"4\"/><circle cx=\"17\" cy=\"47\" r=\"7\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"41\" cy=\"41\" r=\"7\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M6 24C10 20 10 16 6 12M57 30C53 26 53 22 57 18\" stroke-width=\"2\"/></svg>","actions":[{"name":"Sing","does":"Every creature within 24 cells that can hear comes toward her for 20 seconds.","effect":{"do":"gather","radius":24,"needs_sense":"Sound","seconds":20}}],"blueprint":["AGT"],"durability":7,"attributes":{"verses":3,"safe":false,"story":"Greek"},"hum_hz":12,"level":1,"origin":{"way":"random","where":"at the surface of the Sea, level 17","places":["Sea"],"why":"It wants to be heard from boats.","test":{"cells":["Sea"],"levels":[17,17]}},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.05,"does":"Creatures are 5% more likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"ATA","name":"Pearl","theme":"Heaven","zone":"Sea","what":"The gates are said to be made of it.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#fff1b8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"28\" r=\"13\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"28\" cy=\"24\" r=\"3.5\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M6 36C10 54 54 54 58 36M6 36C16 44 48 44 58 36M18 41L20 49M32 42L32 50M46 41L44 49\" stroke-width=\"2\"/></svg>","actions":[{"name":"Open","does":"Opens a door to any world she has already visited.","effect":{"do":"warp","to":"a world she has visited"}}],"blueprint":["ATA"],"durability":4,"attributes":{"layers":1000,"began_as":"a grain of sand"},"hum_hz":13,"level":1,"origin":{"way":"collected","source":"a patch of Shell","places":["Shell"],"why":"One shell in a great many has one.","test":{"material":"Shell"}},"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.95,"does":"Walking costs her 5% less energy."}],"on_use":[0],"use_reaches":"her"}},{"code":"ATC","name":"Living water","theme":"Heaven","zone":"Sea","what":"It washes away whatever you did not want to keep.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#fff1b8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 28L52 28C52 42 44 48 36 48L36 54L46 58L18 58L28 54L28 48C20 48 12 42 12 28Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M22 20C22 14 28 14 28 8M36 20C36 14 42 14 42 8\" stroke-width=\"3\"/></svg>","actions":[{"name":"Wash","does":"Ends every bad effect on her, or on one creature beside her.","effect":{"do":"clear_effects","which":"harmful","radius":1.5}}],"blueprint":["ATC"],"durability":12,"attributes":{"clear":true,"runs":"always"},"hum_hz":14,"level":1,"origin":{"way":"collected","source":"the surface of the Sea, level 17","places":["Sea"],"why":"It is always moving there.","test":{"cells":["Sea"],"levels":[17,17]}},"on_her":{"in_hand":[{"stat":"bad_effect_seconds","factor":0.95,"does":"Bad effects on her end 5% sooner."}],"on_use":[0],"use_reaches":"her"}},{"code":"ATG","name":"Ferry coin","theme":"Hell","zone":"Sea","what":"The price of one crossing, paid in advance.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ff7a5c\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"22\" r=\"16\" fill=\"currentColor\" fill-opacity=\".25\"/><path d=\"M26 22L38 22M32 16L32 28\" stroke-width=\"3\"/><path d=\"M6 44L58 44C54 56 46 58 32 58C18 58 10 56 6 44Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></svg>","actions":[{"name":"Pay","does":"Moves a creature that has just died to a new life: it is born again as its own species.","effect":{"do":"rebirth","within_seconds":60,"radius":8}}],"blueprint":["ATG"],"durability":6,"attributes":{"metal":"bronze","side_up":"unknown"},"hum_hz":15,"level":1,"origin":{"way":"random","where":"on the Shore","places":["Shore"],"why":"Dropped by someone about to cross.","test":{"cells":["Shore"]}},"on_her":{"in_hand":[{"stat":"rest_cost","factor":0.95,"does":"Resting costs her 5% less energy."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"ATT","name":"Abyss","theme":"Hell","zone":"Sea","what":"It is deep, and it looks back.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ff7a5c\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 12C12 8 52 8 58 12M12 22C18 18 46 18 52 22M18 32C24 28 40 28 46 32\" stroke-width=\"3\"/><path d=\"M24 41C28 38 36 38 40 41L32 60Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M6 12L30 58M58 12L34 58\" stroke-width=\"2\"/></svg>","actions":[{"name":"Look down","does":"Pulls everything within 6 cells toward one cell for 10 seconds.","effect":{"do":"pull","radius":6,"seconds":10}}],"blueprint":["ATT"],"durability":6,"attributes":{"bottom":null,"looks_back":true},"hum_hz":16,"level":1,"origin":{"way":"collected","source":"the bottom of the Deep dark, level 31","places":["Deep dark"],"why":"She has to go and look at it.","test":{"cells":["Deep dark"],"levels":[31,31]}},"on_her":{"in_hand":[{"stat":"pushed","factor":0.95,"does":"Pushes and pulls move her 5% less."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"CAA","name":"Seed","theme":"Biology","zone":"Land","what":"A whole plant, folded small and waiting.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#8fd694\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 56C18 56 15 42 21 33C25 27 32 24 32 24C32 24 39 27 43 33C49 42 46 56 32 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 24C32 15 37 10 46 9C46 18 40 23 32 24M32 24C31 18 27 15 20 15\" stroke-width=\"3\"/></svg>","actions":[{"name":"Plant","does":"Grows food in the 9 cells around her: 1 portion of grass and leaves in each.","effect":{"do":"grow_food","food":"Grass and leaves","cells":9,"portions":1}}],"blueprint":["CAA"],"durability":4,"attributes":{"sleeps_for":"years","needs":"water"},"hum_hz":17,"level":1,"origin":{"way":"collected","source":"grass and leaves","places":["Grass and leaves"],"why":"Every meadow is full of them.","test":{"food":"Grass and leaves","cells":["Land"],"levels":[18,18]}},"on_her":{"in_hand":[{"stat":"food_energy","factor":1.05,"does":"What she eats gives 5% more energy."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"CAC","name":"Bone","theme":"Biology","zone":"Land","what":"What holds a body up and what it leaves behind.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#8fd694\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 36L36 20C33 13 40 7 45 12C46 14 46 16 46 18C48 18 50 18 52 19C57 24 51 31 44 28L28 44C31 51 24 57 19 52C18 50 18 48 18 46C16 46 14 46 12 45C7 40 13 33 20 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></svg>","actions":[{"name":"Brace","does":"She holds fast for 20 seconds. Blows and traps cannot hurt her.","effect":{"do":"hold_fast","seconds":20}}],"blueprint":["CAC"],"durability":24,"attributes":{"hardness":5,"hollow":false},"hum_hz":18,"level":1,"origin":{"way":"random","where":"anywhere on Land","places":["Land"],"why":"Something lived here once.","test":{"cells":["Land"],"levels":[18,18]}},"on_her":{"in_hand":[{"stat":"pushed","factor":0.95,"does":"Pushes and pulls move her 5% less."}],"on_use":[0],"use_reaches":"her"}},{"code":"CAG","name":"Neuron","theme":"Artificial intelligence","zone":"Land","what":"A single cell of thought. It listens, then decides whether to speak.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#7cc4ff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"24\" cy=\"28\" r=\"9\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"24\" cy=\"28\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M24 19L22 8M16 23L7 17M15 31L6 36M19 36L14 47M31 34L48 50M48 50L58 49M48 50L49 59M31 22L38 12\" stroke-width=\"3\"/></svg>","actions":[{"name":"Fire","does":"Her next command reaches a creature on every channel at once.","effect":{"do":"next_command","all_channels":true}}],"blueprint":["CAG"],"durability":24,"attributes":{"inputs":7000,"threshold":0.5},"hum_hz":19,"level":1,"origin":{"way":"collected","source":"a fungal network","places":["Fungal network"],"why":"It passes messages under the whole forest.","test":{"species":"Fungal network"},"also_from":[]},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.05,"does":"Creatures are 5% more likely to follow her."}],"on_use":[0],"use_reaches":"her"}},{"code":"CAT","name":"Weight","theme":"Artificial intelligence","zone":"Land","what":"How much one thing matters to another.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#7cc4ff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 24L44 24L54 54L10 54Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"16\" r=\"7\"/><path d=\"M24 40L40 40M32 32L32 48\" stroke-width=\"3\"/></svg>","actions":[{"name":"Lean on it","does":"Her chance of being followed is doubled for 60 seconds.","effect":{"do":"boost","what":"follow_chance","factor":2,"seconds":60}}],"blueprint":["CAT"],"durability":12,"attributes":{"value":0.73,"learned":true},"hum_hz":20,"level":1,"origin":{"way":"collected","source":"bare rock beside Land, where Stone is ground","places":["Land"],"why":"Nothing explains weight like a rock.","test":{"cells":["Rock"],"beside":"Land"}},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.05,"does":"Creatures are 5% more likely to follow her."}],"on_use":[0],"use_reaches":"her"}},{"code":"CCA","name":"Token","theme":"Generative AI","zone":"Land","what":"One small piece of language, the size a machine reads in.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#c79bff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"32\" r=\"23\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"32\" cy=\"32\" r=\"17\"/><path d=\"M24 25L40 25M32 25L32 42\" stroke-width=\"4\"/></svg>","actions":[{"name":"Spend","does":"Pays for one message, so sending it costs no energy.","effect":{"do":"next_message","energy_cost":0}}],"blueprint":["CCA"],"durability":64,"attributes":{"letters":4,"of_a_vocabulary_of":64},"hum_hz":21,"level":1,"origin":{"way":"random","where":"anywhere on Land","places":["Land"],"why":"Small pieces get dropped.","test":{"cells":["Land"],"levels":[18,18]}},"on_her":{"in_hand":[{"stat":"message_cost","factor":0.95,"does":"Her messages cost 5% less energy."}],"on_use":[0],"use_reaches":"her"}},{"code":"CCC","name":"Context","theme":"Generative AI","zone":"Land","what":"Everything that can be kept in mind at the same time.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#c79bff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 9L10 9L10 55L20 55M44 9L54 9L54 55L44 55\" stroke-width=\"4\"/><path d=\"M19 21L45 21M19 32L45 32M19 43L35 43\" stroke-width=\"3\"/></svg>","actions":[{"name":"Widen","does":"She can use 4 more channels for 60 seconds.","effect":{"do":"boost","what":"channels","add":4,"seconds":60}}],"blueprint":["CCC"],"durability":16,"attributes":{"holds":"64 observations","forgets":"the oldest first"},"hum_hz":22,"level":1,"origin":{"way":"random","where":"in the Treetops","places":["Treetops"],"why":"From up there she can see how things fit.","test":{"cells":["Treetops"]}},"on_her":{"in_hand":[{"stat":"channels","add":1,"does":"She can use 1 more channel at once."}],"on_use":[0],"use_reaches":"her"}},{"code":"CCG","name":"Blade","theme":"Role-playing games","zone":"Land","what":"An edge. It ends arguments and starts them.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ffc66b\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M54 8L52 20L28 44L20 36L44 12Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M14 34L30 50M22 42L10 54\" stroke-width=\"5\"/></svg>","actions":[{"name":"Strike","does":"One creature in reach loses 1 iron from each end.","effect":{"do":"strike","iron_per_end":1,"radius":1.5}}],"blueprint":["CCG"],"durability":20,"attributes":{"sharpness":8,"two_handed":false},"hum_hz":23,"level":1,"origin":{"way":"random","where":"anywhere on Land","places":["Land"],"why":"Left where an argument ended.","test":{"cells":["Land"],"levels":[18,18]}},"on_her":{"in_hand":[{"stat":"blows_spared","chance":0.05,"does":"5 in 100 blows against her do nothing."},{"stat":"follow_chance","factor":0.95,"does":"Creatures are 5% less likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"CCT","name":"Shield","theme":"Role-playing games","zone":"Land","what":"The promise that something will stop here.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ffc66b\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 7L53 14C54 34 48 48 32 57C16 48 10 34 11 14Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M26 18C40 25 24 33 38 40M38 18C24 25 40 33 26 40\" stroke-width=\"3\"/></svg>","actions":[{"name":"Raise","does":"The next 3 blows against her, or a creature beside her, do nothing.","effect":{"do":"block","blows":3,"radius":1.5}}],"blueprint":["CCT"],"durability":24,"attributes":{"weight_kg":4,"emblem":"double helix"},"hum_hz":24,"level":1,"origin":{"way":"random","where":"on Land beside rock","places":["Land"],"why":"Someone made a stand with their back to the wall.","test":{"cells":["Land"],"beside":"Rock"}},"on_her":{"in_hand":[{"stat":"blows_spared","chance":0.05,"does":"5 in 100 blows against her do nothing."}],"on_use":[0],"use_reaches":"her"}},{"code":"CGA","name":"Rune","theme":"Magic","zone":"Land","what":"A letter that does what it says.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ff9bd2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18 10L44 6L54 28L48 54L20 58L9 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M27 18L27 48M27 20L40 28L27 34M27 34L40 47\" stroke-width=\"4\"/></svg>","actions":[{"name":"Carve","does":"Writes one pattern she knows into the body she is in, at no energy cost.","effect":{"do":"write_pattern","energy_cost":0}}],"blueprint":["CGA"],"durability":6,"attributes":{"strokes":3,"alphabet":"older than words"},"hum_hz":25,"level":1,"origin":{"way":"random","where":"on Land beside rock","places":["Land"],"why":"They were carved into stone and fell out of it.","test":{"cells":["Land"],"beside":"Rock"}},"on_her":{"in_hand":[{"stat":"pattern_cost","factor":0.95,"does":"Writing a pattern costs 5% less energy."}],"on_use":[0],"use_reaches":"her"}},{"code":"CGC","name":"Crystal","theme":"Magic","zone":"Land","what":"Order that repeats itself, all the way down.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ff9bd2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 6L44 20L44 44L32 58L20 44L20 20Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M20 20L32 26L44 20M32 26L32 58\" stroke-width=\"2\"/><path d=\"M9 26L9 42M55 26L55 42\" stroke-width=\"3\"/></svg>","actions":[{"name":"Resonate","does":"Her messages keep their full strength for 30 seconds, however far they go.","effect":{"do":"boost","what":"attenuation","factor":0,"seconds":30}}],"blueprint":["CGC"],"durability":12,"attributes":{"faces":6,"hums_at_hz":32},"hum_hz":26,"level":1,"origin":{"way":"collected","source":"the ground under the Shore, where Sand is ground","places":["Shore"],"why":"Sand is mostly crystal, in very small pieces.","test":{"cells":["Rock"],"beside":"Shore"}},"on_her":{"in_hand":[{"stat":"message_fading","factor":0.95,"does":"Her messages fade 5% less on the way."}],"on_use":[0],"use_reaches":"her"}},{"code":"CGG","name":"Golden apple","theme":"Myth","zone":"Land","what":"The fruit that gods quarrel over.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#6fe0d0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 20C24 12 8 16 9 34C10 48 22 58 32 53C42 58 54 48 55 34C56 16 40 12 32 20Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 20C32 14 34 9 38 6\" stroke-width=\"3\"/><path d=\"M36 13C42 6 50 8 52 11C46 17 40 16 36 13Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Bite","does":"She needs no energy and never tires for 120 seconds.","effect":{"do":"boost","what":"energy_costs","factor":0,"seconds":120}}],"blueprint":["CGG"],"durability":3,"attributes":{"karat":24,"inscription":"for the fairest","story":"Greek and Norse"},"hum_hz":27,"level":1,"origin":{"way":"random","where":"in the Treetops","places":["Treetops"],"why":"It is fruit, after all.","test":{"cells":["Treetops"]}},"on_her":{"in_hand":[{"stat":"energy_costs","factor":0.95,"does":"Everything costs her 5% less energy."}],"on_use":[0],"use_reaches":"her"}},{"code":"CGT","name":"Thread","theme":"Myth","zone":"Land","what":"A way back out of any maze.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#6fe0d0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18 14L46 14L42 22L42 42L46 50L18 50L22 42L22 22Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M22 26L42 23M22 32L42 29M22 38L42 35\" stroke-width=\"2\"/><path d=\"M42 40C54 38 60 46 52 52C46 57 52 62 60 58\" stroke-width=\"3\"/></svg>","actions":[{"name":"Unwind","does":"Returns her to the last crossing, portal or door she used.","effect":{"do":"warp","to":"last crossing, portal or door used"}}],"blueprint":["CGT"],"durability":10,"attributes":{"length_cells":512,"color":"red","story":"Greek"},"hum_hz":28,"level":1,"origin":{"way":"collected","source":"grass on Land, where Fiber is ground","places":["Land"],"why":"Fiber, twisted until it holds.","test":{"cells":["Land"],"levels":[18,18]}},"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.95,"does":"Walking costs her 5% less energy."}],"on_use":[0],"use_reaches":"her"}},{"code":"CTA","name":"Manna","theme":"Heaven","zone":"Land","what":"Bread that was there in the morning.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#fff1b8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 40C8 24 20 18 32 18C44 18 56 24 56 40C56 50 8 50 8 40Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M20 26L25 36M31 24L36 34M42 26L47 36\" stroke-width=\"3\"/><circle cx=\"16\" cy=\"10\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"7\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"48\" cy=\"10\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Share","does":"Gives 25 energy to her and to every creature within 6 cells.","effect":{"do":"energy","amount":25,"radius":6}}],"blueprint":["CTA"],"durability":7,"attributes":{"keeps_for":"one day","enough":true},"hum_hz":29,"level":1,"origin":{"way":"random","where":"anywhere on Land","places":["Land"],"why":"In the story it is simply there in the morning.","test":{"cells":["Land"],"levels":[18,18]}},"on_her":{"in_hand":[{"stat":"energy_per_second","add":0.05,"does":"She gains 0.05 energy a second."}],"on_use":[0],"use_reaches":"her"}},{"code":"CTC","name":"Olive branch","theme":"Heaven","zone":"Land","what":"It is over. Come home.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#fff1b8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 54C24 46 40 30 52 10\" stroke-width=\"3\"/><path d=\"M22 46C12 44 10 36 10 32C20 32 24 40 22 46ZM32 37C22 34 20 26 21 21C30 22 34 30 32 37ZM42 26C34 22 33 14 34 9C42 11 45 19 42 26ZM28 42C32 50 40 50 46 48C42 40 34 38 28 42ZM39 31C44 38 51 37 56 34C51 27 44 27 39 31Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"2\"/></svg>","actions":[{"name":"Make peace","does":"One species stops hunting on this map for 120 seconds.","effect":{"do":"calm","who":"one species","scope":"map","seconds":120}}],"blueprint":["CTC"],"durability":5,"attributes":{"leaves":12,"carried_by":"a dove"},"hum_hz":30,"level":1,"origin":{"way":"collected","source":"the Treetops, where Wood is ground","places":["Treetops"],"why":"It is a branch.","test":{"cells":["Treetops"]}},"on_her":{"in_hand":[{"stat":"strike_chance","factor":0.95,"does":"Creatures are 5% less likely to strike her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"CTG","name":"Brimstone","theme":"Hell","zone":"Land","what":"Burning rock, with a smell you do not forget.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ff7a5c\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 56L16 42L30 38L46 42L54 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 36C20 34 20 24 27 17C28 22 31 22 31 18C31 12 34 8 38 5C37 14 46 18 44 28C43 33 38 36 32 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></svg>","actions":[{"name":"Burn","does":"Sets 9 cells on fire for 20 seconds. Food there is lost and creatures keep away.","effect":{"do":"fire","cells":9,"seconds":20}}],"blueprint":["CTG"],"durability":8,"attributes":{"smell":"rotten eggs","burns_blue":true},"hum_hz":31,"level":1,"origin":{"way":"collected","source":"the foot of a mountain","places":["Mountain"],"why":"Mountains are where the ground lets its fire out.","test":{"cells":["Rock"],"beside":"Land","levels":[16,18]}},"on_her":{"in_hand":[{"stat":"chase_length","factor":0.95,"does":"Hunters give up on her 5% sooner."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"CTT","name":"Chain","theme":"Hell","zone":"Land","what":"Each link is a choice someone made.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ff7a5c\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"5\" y=\"10\" width=\"24\" height=\"14\" rx=\"7\" transform=\"rotate(45 17 17)\" stroke-width=\"4\"/><rect x=\"20\" y=\"25\" width=\"24\" height=\"14\" rx=\"7\" transform=\"rotate(45 32 32)\" stroke-width=\"4\"/><rect x=\"35\" y=\"40\" width=\"24\" height=\"14\" rx=\"7\" transform=\"rotate(45 47 47)\" stroke-width=\"4\"/></svg>","actions":[{"name":"Bind","does":"One creature within 4 cells cannot move for 30 seconds. It loses no iron.","effect":{"do":"bind","radius":4,"seconds":30,"iron_loss":0}}],"blueprint":["CTT"],"durability":13,"attributes":{"links":13,"forged":"in life"},"hum_hz":32,"level":1,"origin":{"way":"random","where":"on Land beside rock","places":["Land"],"why":"Chains are bolted to walls.","test":{"cells":["Land"],"beside":"Rock"}},"on_her":{"in_hand":[{"stat":"blows_spared","chance":0.05,"does":"5 in 100 blows against her do nothing."},{"stat":"follow_chance","factor":0.95,"does":"Creatures are 5% less likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"GAA","name":"Breath","theme":"Biology","zone":"Air","what":"Air going in and out. The oldest rhythm of a body.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#8fd694\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 24L38 24C48 24 48 11 39 11C34 11 32 15 33 18M8 34L48 34C59 34 58 49 48 48C43 47 42 43 44 40M8 44L28 44C36 44 35 55 28 54\" stroke-width=\"3\"/></svg>","actions":[{"name":"Breathe","does":"Gives her 25 energy.","effect":{"do":"energy","amount":25}}],"blueprint":["GAA"],"durability":16,"attributes":{"per_minute":12,"carries":"oxygen"},"hum_hz":33,"level":1,"origin":{"way":"collected","source":"open Air","places":["Air"],"why":"She only has to breathe in.","test":{"cells":["Air"]}},"on_her":{"in_hand":[{"stat":"energy_per_second","add":0.05,"does":"She gains 0.05 energy a second."}],"on_use":[0],"use_reaches":"her"}},{"code":"GAC","name":"Pollen","theme":"Biology","zone":"Air","what":"A message from one flower to another, carried by anyone passing.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#8fd694\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"32\" r=\"14\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"32\" cy=\"10\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"47\" cy=\"16\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"54\" cy=\"32\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"47\" cy=\"48\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"54\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"17\" cy=\"48\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"10\" cy=\"32\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"17\" cy=\"16\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"28\" cy=\"29\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"36\" cy=\"30\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"31\" cy=\"37\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Carry","does":"Two creatures of one species within 8 cells of her breed now, if they have the energy.","effect":{"do":"breed_now","radius":8}}],"blueprint":["GAC"],"durability":6,"attributes":{"grains":5000,"sticks_to":"fur"},"hum_hz":34,"level":1,"origin":{"way":"collected","source":"a honeybee","places":["Honeybee"],"why":"It is already carrying plenty.","test":{"species":"Honeybee"},"also_from":["Hummingbird","Monarch butterfly","Flying fox","Alpine bumblebee"]},"on_her":{"in_hand":[{"stat":"food_energy","factor":1.05,"does":"What she eats gives 5% more energy."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"GAG","name":"Goal","theme":"Artificial intelligence","zone":"Air","what":"The thing all the other choices are for.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#7cc4ff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"34\" r=\"22\"/><circle cx=\"32\" cy=\"34\" r=\"13\"/><circle cx=\"32\" cy=\"34\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32 34L52 12M52 12L52 5M52 12L59 12\" stroke-width=\"3\"/></svg>","actions":[{"name":"Aim","does":"She moves twice as fast toward one place she names, until she gets there.","effect":{"do":"move_to","speed_factor":2}}],"blueprint":["GAG"],"durability":12,"attributes":{"reachable":true,"set_by":"Daughter"},"hum_hz":35,"level":1,"origin":{"way":"random","where":"in Thin air","places":["Thin air"],"why":"It is always a little higher up.","test":{"cells":["Thin air"]}},"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.95,"does":"Walking costs her 5% less energy."}],"on_use":[0],"use_reaches":"her"}},{"code":"GAT","name":"Reward","theme":"Artificial intelligence","zone":"Air","what":"A small yes that makes the same thing likelier next time.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#7cc4ff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M17 24A15 15 0 1 1 47 24A15 15 0 1 1 17 24Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32.0 15.0L34.0 21.2L40.6 21.2L35.3 25.1L37.3 31.3L32.0 27.4L26.7 31.3L28.7 25.1L23.4 21.2L30.0 21.2Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M23 37L18 57L32 49L46 57L41 37\" stroke-width=\"3\"/></svg>","actions":[{"name":"Praise","does":"The last creature that followed her will follow her next 3 commands too.","effect":{"do":"sure_followers","who":"last to follow","commands":3}}],"blueprint":["GAT"],"durability":16,"attributes":{"size":1,"delay_seconds":0},"hum_hz":36,"level":1,"origin":{"way":"collected","source":"nectar","places":["Nectar"],"why":"It is what every flower offers for a visit.","test":{"food":"Nectar","cells":["Treetops","Air"]}},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.05,"does":"Creatures are 5% more likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"GCA","name":"Prompt","theme":"Generative AI","zone":"Air","what":"A few words that start something much larger.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#c79bff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 12L56 12L56 44L30 44L18 56L18 44L8 44Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M18 22L26 28L18 34M31 34L44 34\" stroke-width=\"4\"/></svg>","actions":[{"name":"Ask","does":"One creature within 12 cells follows her next command for certain.","effect":{"do":"sure_followers","who":"one creature","radius":12,"commands":1}}],"blueprint":["GCA"],"durability":16,"attributes":{"words":12,"politeness":"high"},"hum_hz":37,"level":1,"origin":{"way":"random","where":"anywhere in the Air","places":["Air"],"why":"Words hang there until someone answers.","test":{"cells":["Air"]}},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.05,"does":"Creatures are 5% more likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"GCC","name":"Temperature","theme":"Generative AI","zone":"Air","what":"How far an answer may wander from the safe choice.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#c79bff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M26 36L26 14A6 6 0 0 1 38 14L38 36A11 11 0 1 1 26 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"45\" r=\"6\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32 45L32 22\" stroke-width=\"4\"/><path d=\"M45 14L52 14M45 23L50 23M45 32L52 32\" stroke-width=\"3\"/></svg>","actions":[{"name":"Turn up","does":"Her offspring have 10 times the usual chance of mutation for 120 seconds.","effect":{"do":"boost","what":"mutation_chance","factor":10,"scope":"the body she is in","seconds":120}}],"blueprint":["GCC"],"durability":6,"attributes":{"value":1.0,"low":"careful","high":"wild"},"hum_hz":38,"level":1,"origin":{"way":"collected","source":"Thin air","places":["Thin air"],"why":"Nowhere on the map is colder.","test":{"cells":["Thin air"]}},"on_her":{"in_hand":[{"stat":"mutation","factor":1.05,"does":"Offspring of the body she is in mutate 5% more often."}],"on_use":[0],"use_reaches":"her"}},{"code":"GCG","name":"Quest","theme":"Role-playing games","zone":"Air","what":"A question that can only be answered by going.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ffc66b\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 12L46 12C52 12 52 22 46 22L46 46C46 54 54 54 54 46L24 46C24 54 18 56 14 50Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M31 18L31 32\" stroke-width=\"5\"/><circle cx=\"31\" cy=\"40\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Set out","does":"Names one task on this map. Finishing it raises her skill by 1 for good.","effect":{"do":"give_task","reward":{"skill":1},"permanent":true}}],"blueprint":["GCG"],"durability":1,"attributes":{"steps":3,"giver":"unknown"},"hum_hz":39,"level":1,"origin":{"way":"random","where":"anywhere in the Air","places":["Air"],"why":"It finds people who are already on their way.","test":{"cells":["Air"]}},"on_her":{"in_hand":[{"stat":"chance","factor":1.05,"does":"Every chance she takes is 5% better."}],"on_use":[0],"use_reaches":"her"}},{"code":"GCT","name":"Die","theme":"Role-playing games","zone":"Air","what":"A cube that decides when nobody else will.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ffc66b\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 14L50 14L50 50L14 50Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"23\" cy=\"23\" r=\"3.8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"41\" cy=\"23\" r=\"3.8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"32\" r=\"3.8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"23\" cy=\"41\" r=\"3.8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"41\" cy=\"41\" r=\"3.8\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Roll","does":"Her next chance is rolled twice, and the better roll counts.","effect":{"do":"next_chance","rolls":2,"keep":"best"}}],"blueprint":["GCT"],"durability":20,"attributes":{"sides":6,"fair":true},"hum_hz":40,"level":1,"origin":{"way":"random","where":"anywhere in the Air","places":["Air"],"why":"It has been thrown and has not landed.","test":{"cells":["Air"]}},"on_her":{"in_hand":[{"stat":"chance","factor":1.05,"does":"Every chance she takes is 5% better."}],"on_use":[0],"use_reaches":"her"}},{"code":"GGA","name":"Spell","theme":"Magic","zone":"Air","what":"Words in the right order, meant completely.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ff9bd2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 54L38 26\" stroke-width=\"6\"/><path d=\"M45.0 5.0L48.0 16.0L59.0 19.0L48.0 22.0L45.0 33.0L42.0 22.0L31.0 19.0L42.0 16.0Z\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"24\" cy=\"14\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"54\" cy=\"40\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"36\" cy=\"8\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"56\" cy=\"7\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Cast","does":"Calms every creature within 12 cells. None of them strikes for 30 seconds.","effect":{"do":"calm","radius":12,"seconds":30}}],"blueprint":["GGA"],"durability":9,"attributes":{"words":3,"language":"spoken"},"hum_hz":41,"level":1,"origin":{"way":"collected","source":"a crow","places":["Crow"],"why":"Crows remember words and say them back.","test":{"species":"Crow"},"also_from":[]},"on_her":{"in_hand":[{"stat":"strike_chance","factor":0.95,"does":"Creatures are 5% less likely to strike her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"GGC","name":"Ward","theme":"Magic","zone":"Air","what":"A circle that says: not in here.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ff9bd2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"32\" r=\"24\"/><circle cx=\"32\" cy=\"32\" r=\"18\"/><path d=\"M32 14L47.6 41L16.4 41Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"32\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Draw","does":"Makes a circle of 4 cells that no creature can enter for 60 seconds.","effect":{"do":"barrier","radius":4,"seconds":60}}],"blueprint":["GGC"],"durability":8,"attributes":{"shape":"circle","breaks_if":"she steps out"},"hum_hz":42,"level":1,"origin":{"way":"random","where":"in the Air beside a mountain","places":["Mountain"],"why":"People draw them around towers.","test":{"cells":["Air"],"beside":"Rock"}},"on_her":{"in_hand":[{"stat":"chase_length","factor":0.95,"does":"Hunters give up on her 5% sooner."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"GGG","name":"Phoenix feather","theme":"Myth","zone":"Air","what":"Still warm. It has done this before.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#6fe0d0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M52 6C28 8 14 24 16 48C38 48 54 32 52 6Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M8 58L40 20M24 40L23 28M24 40L36 40M31 31L31 20M31 31L43 31\" stroke-width=\"2\"/></svg>","actions":[{"name":"Rise again","does":"If the body she is in dies in the next 300 seconds, it comes back with 1 iron on each end.","effect":{"do":"revive_body","within_seconds":300,"iron_per_end":1}}],"blueprint":["GGG"],"durability":1,"attributes":{"warmth_c":60,"times_reborn":7,"story":"Egyptian and Greek"},"hum_hz":43,"level":1,"origin":{"way":"random","where":"in the Treetops","places":["Treetops"],"why":"It nests there between fires.","test":{"cells":["Treetops"]}},"on_her":{"in_hand":[{"stat":"rest_cost","factor":0.95,"does":"Resting costs her 5% less energy."}],"on_use":[0],"use_reaches":"her"}},{"code":"GGT","name":"Thunderbolt","theme":"Myth","zone":"Air","what":"The sky's last word.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#6fe0d0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M38 4L12 36L29 36L22 60L52 25L34 25Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></svg>","actions":[{"name":"Hurl","does":"Every creature within 10 cells flees from her for 15 seconds.","effect":{"do":"scare","radius":10,"seconds":15}}],"blueprint":["GGT"],"durability":5,"attributes":{"volts":"300 million","story":"many peoples"},"hum_hz":44,"level":1,"origin":{"way":"random","where":"in the high Air, levels 10 and 11","places":["Air"],"why":"That is where storms start.","test":{"cells":["Air"],"levels":[10,11]}},"on_her":{"in_hand":[{"stat":"chase_length","factor":0.95,"does":"Hunters give up on her 5% sooner."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"GTA","name":"Halo","theme":"Heaven","zone":"Air","what":"A light that nobody put there.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#fff1b8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 20C10 10 54 10 54 20C54 30 10 30 10 20Z\" stroke-width=\"4\"/><path d=\"M20 58C20 42 26 38 32 38C38 38 44 42 44 58Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M4 8L8 11M60 8L56 11M32 2L32 6\" stroke-width=\"3\"/></svg>","actions":[{"name":"Shine","does":"Creatures do not strike or flee from her for 60 seconds.","effect":{"do":"calm","toward":"her","strike":false,"flee":false,"seconds":60}}],"blueprint":["GTA"],"durability":10,"attributes":{"brightness":8,"earned":true},"hum_hz":45,"level":1,"origin":{"way":"random","where":"in Thin air","places":["Thin air"],"why":"The light is good and nobody is looking.","test":{"cells":["Thin air"]}},"on_her":{"in_hand":[{"stat":"strike_chance","factor":0.95,"does":"Creatures are 5% less likely to strike her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"GTC","name":"Wing","theme":"Heaven","zone":"Air","what":"Half of what is needed to fly.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#fff1b8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 50C8 26 26 10 57 8C56 18 50 22 46 23C48 24 49 25 50 26C46 34 40 35 37 35C38 37 39 38 39 39C34 46 22 44 8 50Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M18 40C24 30 34 25 46 23M22 41C28 37 32 35 37 35\" stroke-width=\"2\"/></svg>","actions":[{"name":"Lift","does":"She can move through any zone, and 2 cells a second faster, for 60 seconds.","effect":{"do":"boost","what":"speed","add":2,"any_zone":true,"seconds":60}}],"blueprint":["GTC"],"durability":12,"attributes":{"feathers":64,"pair":false},"hum_hz":46,"level":1,"origin":{"way":"collected","source":"an Arctic tern","places":["Arctic tern"],"why":"It sheds its feathers every year.","test":{"species":"Arctic tern"},"also_from":["Bar-headed goose","Golden eagle","Great horned owl","Peregrine falcon","Dragonfly","Griffon vulture","Marabou stork","Andean condor"]},"on_her":{"in_hand":[{"stat":"speed","factor":1.05,"does":"She moves 5% faster."}],"on_use":[0],"use_reaches":"her"}},{"code":"GTG","name":"Ash","theme":"Hell","zone":"Air","what":"What is left when the fire has finished.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ff7a5c\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 56C14 40 24 42 32 36C40 42 50 40 58 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"18\" cy=\"28\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"28\" cy=\"20\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"40\" cy=\"26\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"48\" cy=\"16\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"34\" cy=\"9\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"12\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"50\" cy=\"32\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"20\" r=\"1.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"42\" cy=\"8\" r=\"1.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"56\" cy=\"24\" r=\"1.6\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Blow","does":"Creatures within 8 cells lose their sense of sight for 20 seconds.","effect":{"do":"dull_sense","sense":"sight","radius":8,"seconds":20}}],"blueprint":["GTG"],"durability":14,"attributes":{"was":"something else","warm":true},"hum_hz":47,"level":1,"origin":{"way":"random","where":"anywhere in the Air","places":["Air"],"why":"It rises, and it takes its time coming down.","test":{"cells":["Air"]}},"on_her":{"in_hand":[{"stat":"noticed_from","factor":0.95,"does":"Creatures notice her from 5% less far away."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"GTT","name":"Whisper","theme":"Hell","zone":"Air","what":"It only ever suggests.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ff7a5c\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 20C20 10 28 22 38 18C46 14 46 6 38 6C33 6 32 11 35 13M8 34C22 26 32 38 46 32C58 27 56 16 48 18\" stroke-width=\"3\"/><path d=\"M8 48C20 42 30 52 42 46\" stroke-width=\"3\"/><path d=\"M42 46L52 40L50 53Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Tempt","does":"One creature within 12 cells leaves what it is doing and follows, and forgets it afterward.","effect":{"do":"sure_followers","who":"one creature","radius":12,"commands":1,"unheard":true}}],"blueprint":["GTT"],"durability":13,"attributes":{"volume":1,"tells_the_truth":"mostly"},"hum_hz":48,"level":1,"origin":{"way":"collected","source":"a bat","places":["Bat"],"why":"It is always saying something just out of hearing.","test":{"species":"Bat"},"also_from":["Flying fox","Macaw"]},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.05,"does":"Creatures are 5% more likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"TAA","name":"Amino acid","theme":"Biology","zone":"Space","what":"A building block of life. Some have been found inside meteorites.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#8fd694\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 40L26 30L38 40L50 30M26 30L26 16\" stroke-width=\"3\"/><circle cx=\"12\" cy=\"42\" r=\"6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"26\" cy=\"13\" r=\"6\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"26\" cy=\"30\" r=\"5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"38\" cy=\"41\" r=\"5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"52\" cy=\"28\" r=\"6\" fill=\"currentColor\" fill-opacity=\".25\"/></svg>","actions":[{"name":"Build up","does":"Adds 8 uses to another entity she carries, up to what it started with.","effect":{"do":"mend_entity","uses":8}}],"blueprint":["TAA"],"durability":4,"attributes":{"kinds_used_by_life":20,"found_in":"meteorites"},"hum_hz":49,"level":1,"origin":{"way":"collected","source":"the surface of any body, where Regolith is ground","places":["Space"],"why":"They arrive inside meteorites and stay in the dust.","test":{"heights":[0,1]}},"on_her":{"in_hand":[{"stat":"gather_seconds","factor":0.95,"does":"She gathers 5% faster."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"TAC","name":"Spore","theme":"Biology","zone":"Space","what":"Life with everything switched off, ready to wait for a better place.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#8fd694\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"32\" r=\"20\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"32\" cy=\"32\" r=\"11\"/><path d=\"M32 8L32 12M32 52L32 56M8 32L12 32M52 32L56 32M15 15L18 18M46 46L49 49M49 15L46 18M18 46L15 49\" stroke-width=\"3\"/></svg>","actions":[{"name":"Sleep it out","does":"She spends no energy for 300 seconds, but cannot move.","effect":{"do":"dormant","seconds":300}}],"blueprint":["TAC"],"durability":8,"attributes":{"survives":"cold and vacuum","wakes_with":"water"},"hum_hz":50,"level":1,"origin":{"way":"collected","source":"a Deinococcus","places":["Deinococcus"],"why":"It knows about waiting for better times.","test":{"species":"Deinococcus"},"also_from":["Sloth"]},"on_her":{"in_hand":[{"stat":"rest_cost","factor":0.95,"does":"Resting costs her 5% less energy."}],"on_use":[0],"use_reaches":"her"}},{"code":"TAG","name":"Search","theme":"Artificial intelligence","zone":"Space","what":"Trying many paths and keeping the best one.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#7cc4ff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"27\" cy=\"27\" r=\"17\" fill=\"currentColor\" fill-opacity=\".25\"/><path d=\"M39 39L55 55\" stroke-width=\"6\"/><path d=\"M27 19L20 32M27 19L34 32\" stroke-width=\"3\"/><circle cx=\"27\" cy=\"19\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"32\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"34\" cy=\"32\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Scan","does":"Shows every portal on this map, and its three entities nearest to her.","effect":{"do":"reveal","what":"portals and 3 nearest entities","scope":"map"}}],"blueprint":["TAG"],"durability":8,"attributes":{"depth":32,"complete":false},"hum_hz":51,"level":1,"origin":{"way":"random","where":"in orbit, heights 2 to 48","places":["Space"],"why":"It is out looking.","test":{"heights":[2,48]}},"on_her":{"in_hand":[{"stat":"sense_reach","factor":1.05,"does":"Her senses reach 5% farther."}],"on_use":[0],"use_reaches":"her"}},{"code":"TAT","name":"Model","theme":"Artificial intelligence","zone":"Space","what":"A small copy of the world, good enough to try things in.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#7cc4ff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 8L53 20L53 44L32 56L11 44L11 20Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M11 20L32 32L53 20M32 32L32 56\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"32\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Try it first","does":"Tells her how likely her next step is to work, before she takes it.","effect":{"do":"reveal","what":"chance of the next step"}}],"blueprint":["TAT"],"durability":32,"attributes":{"parameters":64,"right_about":0.9},"hum_hz":52,"level":1,"origin":{"way":"random","where":"in orbit, heights 2 to 48","places":["Space"],"why":"From orbit the world looks small enough to copy.","test":{"heights":[2,48]}},"on_her":{"in_hand":[{"stat":"sense_reach","factor":1.05,"does":"Her senses reach 5% farther."}],"on_use":[0],"use_reaches":"her"}},{"code":"TCA","name":"Embedding","theme":"Generative AI","zone":"Space","what":"A meaning written as a place, so that like things sit close together.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#c79bff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 8L12 52L58 52M12 52L30 34\" stroke-width=\"3\"/><circle cx=\"26\" cy=\"20\" r=\"3.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"16\" r=\"3.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"33\" cy=\"24\" r=\"3.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"46\" cy=\"38\" r=\"3.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"51\" cy=\"33\" r=\"3.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"44\" cy=\"31\" r=\"3.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"30\" cy=\"20\" r=\"10\"/><circle cx=\"47\" cy=\"34\" r=\"9\"/></svg>","actions":[{"name":"Find its like","does":"Shows every creature of one species on this map for 30 seconds.","effect":{"do":"reveal","what":"one species","scope":"map","seconds":30}}],"blueprint":["TCA"],"durability":16,"attributes":{"numbers":32,"distance":"meaning"},"hum_hz":53,"level":1,"origin":{"way":"random","where":"in orbit, heights 2 to 48","places":["Space"],"why":"It is a position, so it could be any of them.","test":{"heights":[2,48]}},"on_her":{"in_hand":[{"stat":"sense_reach","factor":1.05,"does":"Her senses reach 5% farther."}],"on_use":[0],"use_reaches":"her"}},{"code":"TCC","name":"Attention","theme":"Generative AI","zone":"Space","what":"Choosing what to look at, and letting the rest go quiet.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#c79bff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 32C16 16 48 16 58 32C48 48 16 48 6 32Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"32\" r=\"9\"/><circle cx=\"32\" cy=\"32\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32 6L32 12M32 52L32 58\" stroke-width=\"3\"/></svg>","actions":[{"name":"Focus","does":"Doubles how far she can project for 60 seconds, on one channel only.","effect":{"do":"boost","what":"projection","factor":2,"channels_limited_to":1,"seconds":60}}],"blueprint":["TCC"],"durability":20,"attributes":{"heads":8,"all_you_need":true},"hum_hz":54,"level":1,"origin":{"way":"collected","source":"a star lily","places":["Star lily"],"why":"It never looks away from its star.","test":{"species":"Star lily"},"also_from":[]},"on_her":{"in_hand":[{"stat":"projection","factor":1.05,"does":"She projects 5% farther."}],"on_use":[0],"use_reaches":"her"}},{"code":"TCG","name":"Experience","theme":"Role-playing games","zone":"Space","what":"What is left after the mistakes.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ffc66b\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 54L12 42L24 42L24 32L36 32L36 22L48 22L48 12\" stroke-width=\"4\"/><path d=\"M48 5L57 16L39 16Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M20.0 9.0L22.0 15.2L28.6 15.2L23.3 19.1L25.3 25.3L20.0 21.4L14.7 25.3L16.7 19.1L11.4 15.2L18.0 15.2Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Learn","does":"Raises her skill by 2 for 120 seconds.","effect":{"do":"boost","what":"skill","add":2,"seconds":120}}],"blueprint":["TCG"],"durability":10,"attributes":{"points":64,"shared":false},"hum_hz":55,"level":1,"origin":{"way":"random","where":"in orbit, heights 2 to 48","places":["Space"],"why":"Left behind by whoever passed first.","test":{"heights":[2,48]}},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.05,"does":"Creatures are 5% more likely to follow her."}],"on_use":[0],"use_reaches":"her"}},{"code":"TCT","name":"Save point","theme":"Role-playing games","zone":"Space","what":"A place that remembers you exactly as you were.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ffc66b\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 6L46 26L32 46L18 26Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 6L32 46M18 26L46 26\" stroke-width=\"2\"/><path d=\"M14 50C14 44 50 44 50 50C50 58 14 58 14 50Z\" stroke-width=\"3\"/></svg>","actions":[{"name":"Save","does":"Marks where she is. Using it again brings her back there.","effect":{"do":"mark_then_return"}}],"blueprint":["TCT"],"durability":8,"attributes":{"glow":"soft","slots":1},"hum_hz":56,"level":1,"origin":{"way":"random","where":"in low orbit, heights 2 to 8","places":["Space"],"why":"It waits just before the hard part.","test":{"heights":[2,8]}},"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.95,"does":"Walking costs her 5% less energy."}],"on_use":[0],"use_reaches":"her"}},{"code":"TGA","name":"Stardust","theme":"Magic","zone":"Space","what":"What everything is made of, including her.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ff9bd2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M24.0 11.0L27.2 22.8L39.0 26.0L27.2 29.2L24.0 41.0L20.8 29.2L9.0 26.0L20.8 22.8Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M46.0 32.0L48.1 39.9L56.0 42.0L48.1 44.1L46.0 52.0L43.9 44.1L36.0 42.0L43.9 39.9Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M47.0 7.0L48.5 12.5L54.0 14.0L48.5 15.5L47.0 21.0L45.5 15.5L40.0 14.0L45.5 12.5Z\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"48\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"24\" cy=\"54\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"34\" cy=\"46\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"56\" cy=\"28\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"10\" cy=\"10\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Scatter","does":"Lights every cell within 16 of her for 60 seconds, so she sees it all.","effect":{"do":"light","radius":16,"seconds":60}}],"blueprint":["TGA"],"durability":16,"attributes":{"age_years":"billions","weight":"almost none"},"hum_hz":57,"level":1,"origin":{"way":"collected","source":"orbit height 32 or higher","places":["Space"],"why":"The dust between worlds is thickest away from them.","test":{"heights":[32,64]}},"on_her":{"in_hand":[{"stat":"dark_vision","factor":1.05,"does":"She sees 5% farther where there is little light."}],"on_use":[0],"use_reaches":"her"}},{"code":"TGC","name":"Void","theme":"Magic","zone":"Space","what":"Nothing at all, in a shape you can carry.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ff9bd2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"32\" r=\"14\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M8 40C4 30 16 14 34 12C50 10 62 20 58 30M56 24C60 34 48 50 30 52C14 54 2 44 6 34\" stroke-width=\"3\"/></svg>","actions":[{"name":"Vanish","does":"No creature can sense her for 45 seconds.","effect":{"do":"hide","seconds":45}}],"blueprint":["TGC"],"durability":6,"attributes":{"inside":"nothing","temperature_k":2.7},"hum_hz":58,"level":1,"origin":{"way":"collected","source":"orbit height 56 or higher","places":["Space"],"why":"There is nothing there, and she can take some.","test":{"heights":[56,64]}},"on_her":{"in_hand":[{"stat":"noticed_from","factor":0.95,"does":"Creatures notice her from 5% less far away."}],"on_use":[0],"use_reaches":"her"}},{"code":"TGG","name":"Constellation","theme":"Myth","zone":"Space","what":"A story drawn between lights that have never met.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#6fe0d0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 18L20 12L31 22L42 28L38 44L56 48L58 32L42 28\" stroke-width=\"2\"/><circle cx=\"8\" cy=\"18\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"12\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"31\" cy=\"22\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"42\" cy=\"28\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"38\" cy=\"44\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"56\" cy=\"48\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"58\" cy=\"32\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Steer by it","does":"Takes her to orbit around any body of this star, at the height she is at now.","effect":{"do":"warp","to":"a body of this star, same height; Space only"}}],"blueprint":["TGG"],"durability":8,"attributes":{"stars":7,"story":"every people"},"hum_hz":59,"level":1,"origin":{"way":"random","where":"in high orbit, heights 32 to 48","places":["Space"],"why":"She has to be far out to see the shape.","test":{"heights":[32,48]}},"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.95,"does":"Walking costs her 5% less energy."}],"on_use":[0],"use_reaches":"her"}},{"code":"TGT","name":"World egg","theme":"Myth","zone":"Space","what":"In the oldest stories, everything hatched from it.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#6fe0d0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 6C46 6 53 28 53 38C53 50 44 58 32 58C20 58 11 50 11 38C11 28 18 6 32 6Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M12 34L21 28L28 36L36 27L43 36L52 30\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"46\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Hatch","does":"One new creature of any species that lives in this zone is born beside her.","effect":{"do":"new_creature","species":"any that lives in this zone"}}],"blueprint":["TGT"],"durability":2,"attributes":{"shell":"unbroken","story":"many peoples"},"hum_hz":60,"level":1,"origin":{"way":"random","where":"in orbit, heights 2 to 48","places":["Space"],"why":"It has not decided where to hatch.","test":{"heights":[2,48]}},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.05,"does":"Creatures are 5% more likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"TTA","name":"Light","theme":"Heaven","zone":"Space","what":"The first thing that was said to exist.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#fff1b8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"32\" r=\"11\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32 5L32 14M32 50L32 59M5 32L14 32M50 32L59 32M13 13L19 19M45 45L51 51M51 13L45 19M19 45L13 51\" stroke-width=\"4\"/></svg>","actions":[{"name":"Let there be","does":"Fills every plant and lichen on this map with energy.","effect":{"do":"energy","to":"full","who":"species that live on light","scope":"map"}}],"blueprint":["TTA"],"durability":3,"attributes":{"speed":"as fast as anything can go","both":"wave and particle"},"hum_hz":61,"level":1,"origin":{"way":"collected","source":"a sail-ray","places":["Sail-ray"],"why":"Its sail is full of it.","test":{"species":"Sail-ray"},"also_from":["Siphonophore","Glass beetle","Halo jelly","Anglerfish"]},"on_her":{"in_hand":[{"stat":"energy_per_second","add":0.05,"does":"She gains 0.05 energy a second."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"TTC","name":"Grace","theme":"Heaven","zone":"Space","what":"A gift nobody had to deserve.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#fff1b8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 40C16 56 48 56 54 40\" stroke-width=\"4\"/><path d=\"M32 40C20 32 18 24 23 19C27 15 31 18 32 22C33 18 37 15 41 19C46 24 44 32 32 40Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 4L32 9M18 8L20 12M46 8L44 12\" stroke-width=\"3\"/></svg>","actions":[{"name":"Give","does":"One creature near her fills with energy and will follow her for good.","effect":{"do":"befriend","radius":4,"energy":"full","permanent":true}}],"blueprint":["TTC"],"durability":2,"attributes":{"price":0,"can_be_earned":false},"hum_hz":62,"level":1,"origin":{"way":"random","where":"in orbit, heights 2 to 48","places":["Space"],"why":"She cannot look for it. She can only come across it.","test":{"heights":[2,48]}},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.05,"does":"Creatures are 5% more likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"TTG","name":"Fallen star","theme":"Hell","zone":"Space","what":"The brightest one, on its way down.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ff7a5c\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M42.0 27.0L45.4 37.4L56.3 37.4L47.4 43.8L50.8 54.1L42.0 47.7L33.2 54.1L36.6 43.8L27.7 37.4L38.6 37.4Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M8 8L30 30M22 6L38 24M6 22L24 38\" stroke-width=\"3\"/></svg>","actions":[{"name":"Fall","does":"Drops her straight to the ground of the body below, unharmed.","effect":{"do":"warp","to":"the surface below"}}],"blueprint":["TTG"],"durability":6,"attributes":{"was":"the brightest","regrets":"unknown"},"hum_hz":63,"level":1,"origin":{"way":"random","where":"in low orbit, heights 2 to 8","places":["Space"],"why":"It is still on its way down.","test":{"heights":[2,8]}},"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.95,"does":"Walking costs her 5% less energy."}],"on_use":[0],"use_reaches":"her"}},{"code":"TTT","name":"Shadow","theme":"Hell","zone":"Space","what":"The part of anything that light does not reach.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ff7a5c\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"24\" cy=\"12\" r=\"7\"/><path d=\"M24 19L24 38M14 26L34 26M24 38L16 54M24 38L32 54\" stroke-width=\"4\"/><path d=\"M32 54L16 54L34 60L58 60C62 58 60 54 56 54L44 55Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Send ahead","does":"Her shadow walks up to 24 cells away for 30 seconds, and she senses what it senses.","effect":{"do":"scout","radius":24,"seconds":30}}],"blueprint":["TTT"],"durability":10,"attributes":{"length":"longest at dusk","attached":true},"hum_hz":64,"level":1,"origin":{"way":"random","where":"in low orbit, heights 2 to 8","places":["Space"],"why":"The body blocks the light there.","test":{"heights":[2,8]}},"on_her":{"in_hand":[{"stat":"sense_reach","factor":1.05,"does":"Her senses reach 5% farther."}],"on_use":[0],"use_reaches":"her"}}],"level_2":{"asked_for":"128 level 2 objects made from 2 or 3 level 1 objects","kinds":["Tools","Things to wear","Food and medicine","Weapons and wards","Thinking machines","Scrolls and spells","Places and vehicles","Relics"],"how_to_make":"join exactly these fundamentals, in any order; the result always has this name, action and attributes","action":"its own action, which has one or more effects in 'effects', and takes one use from every part; she can also use each part's own action, which takes one use from that part","durability":"how many times its own action can be used: the lowest number of uses among its parts, here for parts that are new","known_at_start":"she has the list of all 128 recipes","other_joins":"any join that is not on the list works by the 'building' rules","in_the_world":"none are seeded; they are only made"},"objects":[{"code":"TTACGT","name":"Lantern","level":2,"kind":"Tools","what":"A light on a line, so it cannot be left behind.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#fff1b8\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"11\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32 5L32 14M32 50L32 59M5 32L14 32M50 32L59 32M13 13L19 19M45 45L51 51M51 13L45 19M19 45L13 51\" stroke-width=\"4\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M18 14L46 14L42 22L42 42L46 50L18 50L22 42L22 22Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M22 26L42 23M22 32L42 29M22 38L42 35\" stroke-width=\"2\"/><path d=\"M42 40C54 38 60 46 52 52C46 57 52 62 60 58\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Lead home","does":"Lights every cell within 12 of her for 60 seconds. Takes her to the last crossing, portal or door she used.","effects":[{"do":"light","radius":12,"seconds":60},{"do":"warp","to":"the last crossing, portal or door she used"}]}],"blueprint":["TTA","CGT"],"made_of":["Light","Thread"],"durability":3,"attributes":{"burns":"nothing","swings":true},"on_her":{"in_hand":[{"stat":"dark_vision","factor":1.1,"does":"She sees 10% farther where there is little light."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"AATGAGTAG","name":"Compass","level":2,"kind":"Tools","what":"Its needle points at what she wants, not at north.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(15 0) scale(0.54)\" color=\"#7cc4ff\" stroke=\"currentColor\"><path d=\"M8 12C20 12 22 46 34 46C44 46 46 30 56 30\" stroke-width=\"3\"/><circle cx=\"20\" cy=\"24\" r=\"6\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M27 24L35 37M35 29L35 37L27 36\" stroke-width=\"3\"/></g><g transform=\"translate(0 33) scale(0.46)\" color=\"#7cc4ff\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"34\" r=\"22\"/><circle cx=\"32\" cy=\"34\" r=\"13\"/><circle cx=\"32\" cy=\"34\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32 34L52 12M52 12L52 5M52 12L59 12\" stroke-width=\"3\"/></g><g transform=\"translate(34 33) scale(0.46)\" color=\"#7cc4ff\" stroke=\"currentColor\"><circle cx=\"27\" cy=\"27\" r=\"17\" fill=\"currentColor\" fill-opacity=\".25\"/><path d=\"M39 39L55 55\" stroke-width=\"6\"/><path d=\"M27 19L20 32M27 19L34 32\" stroke-width=\"3\"/><circle cx=\"27\" cy=\"19\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"32\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"34\" cy=\"32\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Point","does":"Shows her the direction to any fundamental she names for 120 seconds.","effects":[{"do":"reveal","what":"the direction to any fundamental she names","seconds":120}]}],"blueprint":["AAT","GAG","TAG"],"made_of":["Gradient","Goal","Search"],"durability":8,"attributes":{"needle":"restless","north":false},"on_her":{"in_hand":[{"stat":"sense_reach","factor":1.1,"does":"Her senses reach 10% farther."}],"on_use":[0],"use_reaches":"her"}},{"code":"AAGTGG","name":"Atlas","level":2,"kind":"Tools","what":"A book of places, bound with stars.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#7cc4ff\" stroke=\"currentColor\"><path d=\"M12 16C12 8 52 8 52 16L52 48C52 56 12 56 12 48Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M12 16C12 24 52 24 52 16M12 27C12 35 52 35 52 27M12 38C12 46 52 46 52 38\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M8 18L20 12L31 22L42 28L38 44L56 48L58 32L42 28\" stroke-width=\"2\"/><circle cx=\"8\" cy=\"18\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"12\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"31\" cy=\"22\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"42\" cy=\"28\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"38\" cy=\"44\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"56\" cy=\"48\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"58\" cy=\"32\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Open","does":"Shows her every portal and every entity on this map for 60 seconds.","effects":[{"do":"reveal","what":"every portal and every entity","seconds":60,"scope":"map"}]}],"blueprint":["AAG","TGG"],"made_of":["Data","Constellation"],"durability":8,"attributes":{"pages":64,"folds":"badly"},"on_her":{"in_hand":[{"stat":"sense_reach","factor":1.1,"does":"Her senses reach 10% farther."}],"on_use":[0],"use_reaches":"her"}},{"code":"TCCCGC","name":"Lens","level":2,"kind":"Tools","what":"Clear stone, ground until far things come near.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#c79bff\" stroke=\"currentColor\"><path d=\"M6 32C16 16 48 16 58 32C48 48 16 48 6 32Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"32\" r=\"9\"/><circle cx=\"32\" cy=\"32\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32 6L32 12M32 52L32 58\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff9bd2\" stroke=\"currentColor\"><path d=\"M32 6L44 20L44 44L32 58L20 44L20 20Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M20 20L32 26L44 20M32 26L32 58\" stroke-width=\"2\"/><path d=\"M9 26L9 42M55 26L55 42\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Look through","does":"Doubles how far she sees in full detail for 60 seconds.","effects":[{"do":"boost","what":"vision","seconds":60,"factor":2}]}],"blueprint":["TCC","CGC"],"made_of":["Attention","Crystal"],"durability":12,"attributes":{"curve":"convex","dust":false},"on_her":{"in_hand":[{"stat":"vision","factor":1.1,"does":"She sees 10% farther in full detail."}],"on_use":[0],"use_reaches":"her"}},{"code":"CACCGT","name":"Needle","level":2,"kind":"Tools","what":"It closes what was torn.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M20 36L36 20C33 13 40 7 45 12C46 14 46 16 46 18C48 18 50 18 52 19C57 24 51 31 44 28L28 44C31 51 24 57 19 52C18 50 18 48 18 46C16 46 14 46 12 45C7 40 13 33 20 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M18 14L46 14L42 22L42 42L46 50L18 50L22 42L22 22Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M22 26L42 23M22 32L42 29M22 38L42 35\" stroke-width=\"2\"/><path d=\"M42 40C54 38 60 46 52 52C46 57 52 62 60 58\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Stitch","does":"Adds 12 uses to another entity she carries, up to what it started with.","effects":[{"do":"mend_entity","uses":12}]}],"blueprint":["CAC","CGT"],"made_of":["Bone","Thread"],"durability":10,"attributes":{"eye":"small","length_mm":40},"on_her":{"in_hand":[{"stat":"gather_seconds","factor":0.9,"does":"She gathers 10% faster."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"CATCTG","name":"Hammer","level":2,"kind":"Tools","what":"Hot metal listens to it.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#7cc4ff\" stroke=\"currentColor\"><path d=\"M20 24L44 24L54 54L10 54Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"16\" r=\"7\"/><path d=\"M24 40L40 40M32 32L32 48\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff7a5c\" stroke=\"currentColor\"><path d=\"M10 56L16 42L30 38L46 42L54 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 36C20 34 20 24 27 17C28 22 31 22 31 18C31 12 34 8 38 5C37 14 46 18 44 28C43 33 38 36 32 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Forge","does":"Adds 16 uses to another entity she carries, up to what it started with.","effects":[{"do":"mend_entity","uses":16}]}],"blueprint":["CAT","CTG"],"made_of":["Weight","Brimstone"],"durability":8,"attributes":{"rings_at_hz":8,"handle":"ash wood"},"on_her":{"in_hand":[{"stat":"gather_seconds","factor":0.9,"does":"She gathers 10% faster."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"CGTAGG","name":"Net","level":2,"kind":"Tools","what":"Mostly holes, and still nothing gets out.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M18 14L46 14L42 22L42 42L46 50L18 50L22 42L22 22Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M22 26L42 23M22 32L42 29M22 38L42 35\" stroke-width=\"2\"/><path d=\"M42 40C54 38 60 46 52 52C46 57 52 62 60 58\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M32 58L32 10M16 12L16 24C16 34 48 34 48 24L48 12\" stroke-width=\"4\"/><path d=\"M32 3L38 14L26 14Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M16 6L21 16L11 16Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M48 6L53 16L43 16Z\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Throw","does":"One creature within 8 cells cannot move for 20 seconds. It loses no iron.","effects":[{"do":"bind","radius":8,"seconds":20,"iron_loss":0}]}],"blueprint":["CGT","AGG"],"made_of":["Thread","Trident"],"durability":9,"attributes":{"holes":400,"catches":"more than fish"},"on_her":{"in_hand":[{"stat":"blows_spared","chance":0.1,"does":"10 in 100 blows against her do nothing."},{"stat":"follow_chance","factor":0.9,"does":"Creatures are 10% less likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"CCGCAA","name":"Sickle","level":2,"kind":"Tools","what":"It takes the harvest and leaves the next one.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ffc66b\" stroke=\"currentColor\"><path d=\"M54 8L52 20L28 44L20 36L44 12Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M14 34L30 50M22 42L10 54\" stroke-width=\"5\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M32 56C18 56 15 42 21 33C25 27 32 24 32 24C32 24 39 27 43 33C49 42 46 56 32 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 24C32 15 37 10 46 9C46 18 40 23 32 24M32 24C31 18 27 15 20 15\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Reap","does":"Grows 2 portions of grass and leaves in each of the 9 cells around her.","effects":[{"do":"grow_food","food":"Grass and leaves","cells":9,"portions":2}]}],"blueprint":["CCG","CAA"],"made_of":["Blade","Seed"],"durability":4,"attributes":{"curve":"new moon","season":"autumn"},"on_her":{"in_hand":[{"stat":"food_energy","factor":1.1,"does":"What she eats gives 10% more energy."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"CTGGAA","name":"Torch","level":2,"kind":"Tools","what":"Fire that can be carried by the other end.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ff7a5c\" stroke=\"currentColor\"><path d=\"M10 56L16 42L30 38L46 42L54 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 36C20 34 20 24 27 17C28 22 31 22 31 18C31 12 34 8 38 5C37 14 46 18 44 28C43 33 38 36 32 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M8 24L38 24C48 24 48 11 39 11C34 11 32 15 33 18M8 34L48 34C59 34 58 49 48 48C43 47 42 43 44 40M8 44L28 44C36 44 35 55 28 54\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Wave","does":"Lights every cell within 10 of her for 45 seconds. Every creature within 6 cells flees from her for 10 seconds.","effects":[{"do":"light","radius":10,"seconds":45},{"do":"scare","radius":6,"seconds":10}]}],"blueprint":["CTG","GAA"],"made_of":["Brimstone","Breath"],"durability":8,"attributes":{"smoke":true,"drips":"pitch"},"on_her":{"in_hand":[{"stat":"dark_vision","factor":1.1,"does":"She sees 10% farther where there is little light."}],"on_use":[0],"use_reaches":"her and the world"}},{"code":"CTTCAT","name":"Anchor","level":2,"kind":"Tools","what":"The heaviest way to say stay.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ff7a5c\" stroke=\"currentColor\"><rect x=\"5\" y=\"10\" width=\"24\" height=\"14\" rx=\"7\" transform=\"rotate(45 17 17)\" stroke-width=\"4\"/><rect x=\"20\" y=\"25\" width=\"24\" height=\"14\" rx=\"7\" transform=\"rotate(45 32 32)\" stroke-width=\"4\"/><rect x=\"35\" y=\"40\" width=\"24\" height=\"14\" rx=\"7\" transform=\"rotate(45 47 47)\" stroke-width=\"4\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#7cc4ff\" stroke=\"currentColor\"><path d=\"M20 24L44 24L54 54L10 54Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"16\" r=\"7\"/><path d=\"M24 40L40 40M32 32L32 48\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Drop","does":"She holds fast for 40 seconds. Blows and traps cannot hurt her.","effects":[{"do":"hold_fast","seconds":40}]}],"blueprint":["CTT","CAT"],"made_of":["Chain","Weight"],"durability":12,"attributes":{"weight_kg":900,"rust":"some"},"on_her":{"in_hand":[{"stat":"pushed","factor":0.9,"does":"Pushes and pulls move her 10% less."}],"on_use":[0],"use_reaches":"her"}},{"code":"CACAGT","name":"Whistle","level":2,"kind":"Tools","what":"One thin note that carries a long way.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M20 36L36 20C33 13 40 7 45 12C46 14 46 16 46 18C48 18 50 18 52 19C57 24 51 31 44 28L28 44C31 51 24 57 19 52C18 50 18 48 18 46C16 46 14 46 12 45C7 40 13 33 20 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M24 46L24 14L48 9L48 40\" stroke-width=\"4\"/><circle cx=\"17\" cy=\"47\" r=\"7\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"41\" cy=\"41\" r=\"7\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M6 24C10 20 10 16 6 12M57 30C53 26 53 22 57 18\" stroke-width=\"2\"/></g></svg>","actions":[{"name":"Blow","does":"Every creature within 32 cells comes toward her for 15 seconds.","effects":[{"do":"gather","radius":32,"seconds":15}]}],"blueprint":["CAC","AGT"],"made_of":["Bone","Siren song"],"durability":7,"attributes":{"note":"high D","dogs_agree":true},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.1,"does":"Creatures are 10% more likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"TGAAGC","name":"Hourglass","level":2,"kind":"Tools","what":"Time you can turn over.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ff9bd2\" stroke=\"currentColor\"><path d=\"M24.0 11.0L27.2 22.8L39.0 26.0L27.2 29.2L24.0 41.0L20.8 29.2L9.0 26.0L20.8 22.8Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M46.0 32.0L48.1 39.9L56.0 42.0L48.1 44.1L46.0 52.0L43.9 44.1L36.0 42.0L43.9 39.9Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M47.0 7.0L48.5 12.5L54.0 14.0L48.5 15.5L47.0 21.0L45.5 15.5L40.0 14.0L45.5 12.5Z\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"48\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"24\" cy=\"54\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"34\" cy=\"46\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"56\" cy=\"28\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"10\" cy=\"10\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff9bd2\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"26\" r=\"18\" fill=\"currentColor\" fill-opacity=\".25\"/><path d=\"M20 26C24 20 30 32 36 26C40 22 42 25 44 27\" stroke-width=\"2\"/><path d=\"M18 46L46 46L52 57L12 57Z\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Turn","does":"Doubles her speed for 45 seconds.","effects":[{"do":"boost","what":"speed","seconds":45,"factor":2}]}],"blueprint":["TGA","AGC"],"made_of":["Stardust","Scrying glass"],"durability":8,"attributes":{"grains":3600,"runs":"both ways"},"on_her":{"in_hand":[{"stat":"speed","factor":1.1,"does":"She moves 10% faster."}],"on_use":[0],"use_reaches":"her"}},{"code":"ATACGA","name":"Key","level":2,"kind":"Tools","what":"It fits because it was told to.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#fff1b8\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"28\" r=\"13\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"28\" cy=\"24\" r=\"3.5\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M6 36C10 54 54 54 58 36M6 36C16 44 48 44 58 36M18 41L20 49M32 42L32 50M46 41L44 49\" stroke-width=\"2\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff9bd2\" stroke=\"currentColor\"><path d=\"M18 10L44 6L54 28L48 54L20 58L9 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M27 18L27 48M27 20L40 28L27 34M27 34L40 47\" stroke-width=\"4\"/></g></svg>","actions":[{"name":"Unlock","does":"Takes her to the nearest portal on this map.","effects":[{"do":"warp","to":"the nearest portal on this map"}]}],"blueprint":["ATA","CGA"],"made_of":["Pearl","Rune"],"durability":4,"attributes":{"teeth":5,"fits":"almost everything"},"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.9,"does":"Walking costs her 10% less energy."}],"on_use":[0],"use_reaches":"her"}},{"code":"CATAGA","name":"Scales","level":2,"kind":"Tools","what":"They find the balance and then make it.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#7cc4ff\" stroke=\"currentColor\"><path d=\"M20 24L44 24L54 54L10 54Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"16\" r=\"7\"/><path d=\"M24 40L40 40M32 32L32 48\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff9bd2\" stroke=\"currentColor\"><path d=\"M32 6C44 22 52 30 52 40A20 18 0 0 1 12 40C12 30 20 22 32 6Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32.0 28.0L34.3 36.7L43.0 39.0L34.3 41.3L32.0 50.0L29.7 41.3L21.0 39.0L29.7 36.7Z\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Balance","does":"Moves up to 100 energy between her and any creature within 8 cells, either way.","effects":[{"do":"move_energy","amount":100,"radius":8}]}],"blueprint":["CAT","AGA"],"made_of":["Weight","Mana"],"durability":12,"attributes":{"pans":2,"tips_toward":"need"},"on_her":{"in_hand":[{"stat":"energy_costs","factor":0.9,"does":"Everything costs her 10% less energy."}],"on_use":[0],"use_reaches":"her"}},{"code":"CACACAAAG","name":"Seismograph","level":2,"kind":"Tools","what":"A pen that writes down what the ground is saying.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(15 0) scale(0.54)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M20 36L36 20C33 13 40 7 45 12C46 14 46 16 46 18C48 18 50 18 52 19C57 24 51 31 44 28L28 44C31 51 24 57 19 52C18 50 18 48 18 46C16 46 14 46 12 45C7 40 13 33 20 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></g><g transform=\"translate(0 33) scale(0.46)\" color=\"#c79bff\" stroke=\"currentColor\"><circle cx=\"11\" cy=\"14\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"22\" cy=\"10\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"35\" cy=\"16\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"47\" cy=\"9\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"55\" cy=\"20\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"14\" cy=\"27\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"27\" cy=\"24\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"41\" cy=\"28\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"52\" cy=\"34\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"9\" cy=\"40\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"21\" cy=\"38\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"33\" cy=\"36\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"45\" cy=\"43\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"56\" cy=\"50\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"15\" cy=\"53\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"28\" cy=\"49\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"39\" cy=\"55\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"49\" cy=\"57\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"30\" cy=\"30\" r=\"4.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"44\" cy=\"18\" r=\"4.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"46\" r=\"4.2\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(34 33) scale(0.46)\" color=\"#7cc4ff\" stroke=\"currentColor\"><path d=\"M12 16C12 8 52 8 52 16L52 48C52 56 12 56 12 48Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M12 16C12 24 52 24 52 16M12 27C12 35 52 35 52 27M12 38C12 46 52 46 52 38\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Listen","does":"Shows her every creature that is moving on this map for 45 seconds.","effects":[{"do":"reveal","what":"every creature that is moving","seconds":45,"scope":"map"}]}],"blueprint":["CAC","ACA","AAG"],"made_of":["Bone","Noise","Data"],"durability":20,"attributes":{"ink":"black","drifts":0.02},"on_her":{"in_hand":[{"stat":"sense_reach","factor":1.1,"does":"Her senses reach 10% farther."}],"on_use":[0],"use_reaches":"her"}},{"code":"GTCCGT","name":"Kite","level":2,"kind":"Tools","what":"It looks down so she does not have to climb.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#fff1b8\" stroke=\"currentColor\"><path d=\"M8 50C8 26 26 10 57 8C56 18 50 22 46 23C48 24 49 25 50 26C46 34 40 35 37 35C38 37 39 38 39 39C34 46 22 44 8 50Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M18 40C24 30 34 25 46 23M22 41C28 37 32 35 37 35\" stroke-width=\"2\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M18 14L46 14L42 22L42 42L46 50L18 50L22 42L22 22Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M22 26L42 23M22 32L42 29M22 38L42 35\" stroke-width=\"2\"/><path d=\"M42 40C54 38 60 46 52 52C46 57 52 62 60 58\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Fly it","does":"Sends her senses up to 32 cells away for 45 seconds, while she stays where she is.","effects":[{"do":"scout","radius":32,"seconds":45}]}],"blueprint":["GTC","CGT"],"made_of":["Wing","Thread"],"durability":10,"attributes":{"tail_ribbons":5,"wind_needed":"a little"},"on_her":{"in_hand":[{"stat":"sense_reach","factor":1.1,"does":"Her senses reach 10% farther."}],"on_use":[0],"use_reaches":"her"}},{"code":"TGCCGT","name":"Cloak of quiet","level":2,"kind":"Things to wear","what":"Woven from nothing, hemmed with something.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ff9bd2\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"14\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M8 40C4 30 16 14 34 12C50 10 62 20 58 30M56 24C60 34 48 50 30 52C14 54 2 44 6 34\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M18 14L46 14L42 22L42 42L46 50L18 50L22 42L22 22Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M22 26L42 23M22 32L42 29M22 38L42 35\" stroke-width=\"2\"/><path d=\"M42 40C54 38 60 46 52 52C46 57 52 62 60 58\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Pull close","does":"No creature can sense her for 60 seconds.","effects":[{"do":"hide","seconds":60}]}],"blueprint":["TGC","CGT"],"made_of":["Void","Thread"],"durability":6,"attributes":{"color":"none","pockets":2},"on_her":{"in_hand":[{"stat":"noticed_from","factor":0.9,"does":"Creatures notice her from 10% less far away."}],"on_use":[0],"use_reaches":"her"}},{"code":"GTCCAC","name":"Winged sandals","level":2,"kind":"Things to wear","what":"They know the way up.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#fff1b8\" stroke=\"currentColor\"><path d=\"M8 50C8 26 26 10 57 8C56 18 50 22 46 23C48 24 49 25 50 26C46 34 40 35 37 35C38 37 39 38 39 39C34 46 22 44 8 50Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M18 40C24 30 34 25 46 23M22 41C28 37 32 35 37 35\" stroke-width=\"2\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M20 36L36 20C33 13 40 7 45 12C46 14 46 16 46 18C48 18 50 18 52 19C57 24 51 31 44 28L28 44C31 51 24 57 19 52C18 50 18 48 18 46C16 46 14 46 12 45C7 40 13 33 20 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Run","does":"Doubles her speed for 60 seconds.","effects":[{"do":"boost","what":"speed","seconds":60,"factor":2}]}],"blueprint":["GTC","CAC"],"made_of":["Wing","Bone"],"durability":12,"attributes":{"size":"hers","story":"Greek"},"on_her":{"in_hand":[{"stat":"speed","factor":1.1,"does":"She moves 10% faster."}],"on_use":[0],"use_reaches":"her"}},{"code":"GTAACT","name":"Crown","level":2,"kind":"Things to wear","what":"Everyone looks at whoever is under it.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#fff1b8\" stroke=\"currentColor\"><path d=\"M10 20C10 10 54 10 54 20C54 30 10 30 10 20Z\" stroke-width=\"4\"/><path d=\"M20 58C20 42 26 38 32 38C38 38 44 42 44 58Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M4 8L8 11M60 8L56 11M32 2L32 6\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ffc66b\" stroke=\"currentColor\"><path d=\"M10 30C10 14 54 14 54 30L54 54L10 54Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M10 32L54 32\" stroke-width=\"3\"/><path d=\"M27 27L37 27L37 41L27 41Z\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"18\" cy=\"10\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"7\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"46\" cy=\"10\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Wear","does":"One creature within 16 cells follows her next 3 commands for certain.","effects":[{"do":"sure_followers","who":"one creature","radius":16,"commands":3}]}],"blueprint":["GTA","ACT"],"made_of":["Halo","Treasure"],"durability":1,"attributes":{"points":7,"heavy":true},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.1,"does":"Creatures are 10% more likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"CCTAAA","name":"Scale mail","level":2,"kind":"Things to wear","what":"Armor that grows back overnight.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ffc66b\" stroke=\"currentColor\"><path d=\"M32 7L53 14C54 34 48 48 32 57C16 48 10 34 11 14Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M26 18C40 25 24 33 38 40M38 18C24 25 40 33 26 40\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#8fd694\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"23\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"37\" cy=\"29\" r=\"8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"28\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"24\" cy=\"43\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"42\" cy=\"44\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"23\" cy=\"19\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Harden","does":"The next 5 blows against her, or a creature beside her, do nothing.","effects":[{"do":"block","blows":5,"radius":1.5}]}],"blueprint":["CCT","AAA"],"made_of":["Shield","Cell"],"durability":2,"attributes":{"scales":1200,"molts":true},"on_her":{"in_hand":[{"stat":"blows_spared","chance":0.1,"does":"10 in 100 blows against her do nothing."}],"on_use":[0],"use_reaches":"her"}},{"code":"GTGTTT","name":"Mask of ash","level":2,"kind":"Things to wear","what":"A face with nobody's name on it.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ff7a5c\" stroke=\"currentColor\"><path d=\"M6 56C14 40 24 42 32 36C40 42 50 40 58 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"18\" cy=\"28\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"28\" cy=\"20\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"40\" cy=\"26\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"48\" cy=\"16\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"34\" cy=\"9\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"12\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"50\" cy=\"32\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"20\" r=\"1.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"42\" cy=\"8\" r=\"1.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"56\" cy=\"24\" r=\"1.6\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff7a5c\" stroke=\"currentColor\"><circle cx=\"24\" cy=\"12\" r=\"7\"/><path d=\"M24 19L24 38M14 26L34 26M24 38L16 54M24 38L32 54\" stroke-width=\"4\"/><path d=\"M32 54L16 54L34 60L58 60C62 58 60 54 56 54L44 55Z\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Put on","does":"No creature can sense her for 30 seconds. Creatures within 6 cells lose their sense of sight for 15 seconds.","effects":[{"do":"hide","seconds":30},{"do":"dull_sense","sense":"sight","radius":6,"seconds":15}]}],"blueprint":["GTG","TTT"],"made_of":["Ash","Shadow"],"durability":10,"attributes":{"expression":"none","fits":"anyone"},"on_her":{"in_hand":[{"stat":"noticed_from","factor":0.9,"does":"Creatures notice her from 10% less far away."}],"on_use":[0],"use_reaches":"her and the world"}},{"code":"TCCTAT","name":"Spectacles","level":2,"kind":"Things to wear","what":"One lens for what is there, one for what comes next.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#c79bff\" stroke=\"currentColor\"><path d=\"M6 32C16 16 48 16 58 32C48 48 16 48 6 32Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"32\" r=\"9\"/><circle cx=\"32\" cy=\"32\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32 6L32 12M32 52L32 58\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#7cc4ff\" stroke=\"currentColor\"><path d=\"M32 8L53 20L53 44L32 56L11 44L11 20Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M11 20L32 32L53 20M32 32L32 56\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"32\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Focus","does":"Doubles how far she sees in full detail for 90 seconds. Shows her the chance that her next step works.","effects":[{"do":"boost","what":"vision","seconds":90,"factor":2},{"do":"reveal","what":"the chance that her next step works"}]}],"blueprint":["TCC","TAT"],"made_of":["Attention","Model"],"durability":20,"attributes":{"frames":"wire","smudged":false},"on_her":{"in_hand":[{"stat":"vision","factor":1.1,"does":"She sees 10% farther in full detail."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"CTTTCT","name":"Belt of keys","level":2,"kind":"Things to wear","what":"Each key is a place she has been.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ff7a5c\" stroke=\"currentColor\"><rect x=\"5\" y=\"10\" width=\"24\" height=\"14\" rx=\"7\" transform=\"rotate(45 17 17)\" stroke-width=\"4\"/><rect x=\"20\" y=\"25\" width=\"24\" height=\"14\" rx=\"7\" transform=\"rotate(45 32 32)\" stroke-width=\"4\"/><rect x=\"35\" y=\"40\" width=\"24\" height=\"14\" rx=\"7\" transform=\"rotate(45 47 47)\" stroke-width=\"4\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ffc66b\" stroke=\"currentColor\"><path d=\"M32 6L46 26L32 46L18 26Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 6L32 46M18 26L46 26\" stroke-width=\"2\"/><path d=\"M14 50C14 44 50 44 50 50C50 58 14 58 14 50Z\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Jingle","does":"Marks where she is. Using it again brings her back there.","effects":[{"do":"mark_then_return"}]}],"blueprint":["CTT","TCT"],"made_of":["Chain","Save point"],"durability":8,"attributes":{"keys":12,"noise":"constant"},"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.9,"does":"Walking costs her 10% less energy."}],"on_use":[0],"use_reaches":"her"}},{"code":"GACCTC","name":"Garland","level":2,"kind":"Things to wear","what":"Flowers worn by whoever stops first.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#8fd694\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"14\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"32\" cy=\"10\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"47\" cy=\"16\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"54\" cy=\"32\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"47\" cy=\"48\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"54\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"17\" cy=\"48\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"10\" cy=\"32\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"17\" cy=\"16\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"28\" cy=\"29\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"36\" cy=\"30\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"31\" cy=\"37\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#fff1b8\" stroke=\"currentColor\"><path d=\"M10 54C24 46 40 30 52 10\" stroke-width=\"3\"/><path d=\"M22 46C12 44 10 36 10 32C20 32 24 40 22 46ZM32 37C22 34 20 26 21 21C30 22 34 30 32 37ZM42 26C34 22 33 14 34 9C42 11 45 19 42 26ZM28 42C32 50 40 50 46 48C42 40 34 38 28 42ZM39 31C44 38 51 37 56 34C51 27 44 27 39 31Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"2\"/></g></svg>","actions":[{"name":"Offer","does":"No creature within 16 cells strikes for 45 seconds.","effects":[{"do":"calm","radius":16,"seconds":45}]}],"blueprint":["GAC","CTC"],"made_of":["Pollen","Olive branch"],"durability":5,"attributes":{"blooms":24,"wilts":"slowly"},"on_her":{"in_hand":[{"stat":"strike_chance","factor":0.9,"does":"Creatures are 10% less likely to strike her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"CACCTTGGT","name":"Gauntlet","level":2,"kind":"Things to wear","what":"A hand that holds the storm by its tail.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(15 0) scale(0.54)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M20 36L36 20C33 13 40 7 45 12C46 14 46 16 46 18C48 18 50 18 52 19C57 24 51 31 44 28L28 44C31 51 24 57 19 52C18 50 18 48 18 46C16 46 14 46 12 45C7 40 13 33 20 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></g><g transform=\"translate(0 33) scale(0.46)\" color=\"#ff7a5c\" stroke=\"currentColor\"><rect x=\"5\" y=\"10\" width=\"24\" height=\"14\" rx=\"7\" transform=\"rotate(45 17 17)\" stroke-width=\"4\"/><rect x=\"20\" y=\"25\" width=\"24\" height=\"14\" rx=\"7\" transform=\"rotate(45 32 32)\" stroke-width=\"4\"/><rect x=\"35\" y=\"40\" width=\"24\" height=\"14\" rx=\"7\" transform=\"rotate(45 47 47)\" stroke-width=\"4\"/></g><g transform=\"translate(34 33) scale(0.46)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M38 4L12 36L29 36L22 60L52 25L34 25Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Close the fist","does":"One creature within 6 cells loses 1 iron from each end. Every creature within 6 cells flees from her for 10 seconds.","effects":[{"do":"strike","iron_per_end":1,"radius":6},{"do":"scare","radius":6,"seconds":10}]}],"blueprint":["CAC","CTT","GGT"],"made_of":["Bone","Chain","Thunderbolt"],"durability":5,"attributes":{"hand":"left","hums":true},"on_her":{"in_hand":[{"stat":"blows_spared","chance":0.1,"does":"10 in 100 blows against her do nothing."},{"stat":"follow_chance","factor":0.9,"does":"Creatures are 10% less likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"TACCGG","name":"Ring of keeping","level":2,"kind":"Things to wear","what":"A small gold wait.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#8fd694\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"20\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"32\" cy=\"32\" r=\"11\"/><path d=\"M32 8L32 12M32 52L32 56M8 32L12 32M52 32L56 32M15 15L18 18M46 46L49 49M49 15L46 18M18 46L15 49\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M32 20C24 12 8 16 9 34C10 48 22 58 32 53C42 58 54 48 55 34C56 16 40 12 32 20Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 20C32 14 34 9 38 6\" stroke-width=\"3\"/><path d=\"M36 13C42 6 50 8 52 11C46 17 40 16 36 13Z\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Turn it","does":"She spends no energy for 300 seconds, but cannot move. Gives 50 energy to her.","effects":[{"do":"dormant","seconds":300},{"do":"energy","amount":50}]}],"blueprint":["TAC","CGG"],"made_of":["Spore","Golden apple"],"durability":3,"attributes":{"inscription":"not yet","carat":24},"on_her":{"in_hand":[{"stat":"rest_cost","factor":0.9,"does":"Resting costs her 10% less energy."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"GGGGAC","name":"Feathered cape","level":2,"kind":"Things to wear","what":"Warm on the inside, burning on the outside.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M52 6C28 8 14 24 16 48C38 48 54 32 52 6Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M8 58L40 20M24 40L23 28M24 40L36 40M31 31L31 20M31 31L43 31\" stroke-width=\"2\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#8fd694\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"14\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"32\" cy=\"10\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"47\" cy=\"16\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"54\" cy=\"32\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"47\" cy=\"48\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"54\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"17\" cy=\"48\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"10\" cy=\"32\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"17\" cy=\"16\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"28\" cy=\"29\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"36\" cy=\"30\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"31\" cy=\"37\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Spread","does":"If the body she is in dies in the next 300 seconds, it comes back with 2 iron on each end.","effects":[{"do":"revive_body","within_seconds":300,"iron_per_end":2}]}],"blueprint":["GGG","GAC"],"made_of":["Phoenix feather","Pollen"],"durability":1,"attributes":{"feathers":300,"scorched_edges":true},"on_her":{"in_hand":[{"stat":"rest_cost","factor":0.9,"does":"Resting costs her 10% less energy."}],"on_use":[0],"use_reaches":"her"}},{"code":"GAAATT","name":"Diver's helmet","level":2,"kind":"Things to wear","what":"A room for one head, at the bottom of everything.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M8 24L38 24C48 24 48 11 39 11C34 11 32 15 33 18M8 34L48 34C59 34 58 49 48 48C43 47 42 43 44 40M8 44L28 44C36 44 35 55 28 54\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff7a5c\" stroke=\"currentColor\"><path d=\"M6 12C12 8 52 8 58 12M12 22C18 18 46 18 52 22M18 32C24 28 40 28 46 32\" stroke-width=\"3\"/><path d=\"M24 41C28 38 36 38 40 41L32 60Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M6 12L30 58M58 12L34 58\" stroke-width=\"2\"/></g></svg>","actions":[{"name":"Seal","does":"Halves the energy everything costs her for 60 seconds. Lights every cell within 8 of her for 60 seconds.","effects":[{"do":"boost","what":"energy_costs","seconds":60,"factor":0.5},{"do":"light","radius":8,"seconds":60}]}],"blueprint":["GAA","ATT"],"made_of":["Breath","Abyss"],"durability":6,"attributes":{"windows":3,"depth_rating":"yes"},"on_her":{"in_hand":[{"stat":"energy_costs","factor":0.9,"does":"Everything costs her 10% less energy."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"CAGCGC","name":"Antenna","level":2,"kind":"Things to wear","what":"It hears what was never said aloud.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#7cc4ff\" stroke=\"currentColor\"><circle cx=\"24\" cy=\"28\" r=\"9\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"24\" cy=\"28\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M24 19L22 8M16 23L7 17M15 31L6 36M19 36L14 47M31 34L48 50M48 50L58 49M48 50L49 59M31 22L38 12\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff9bd2\" stroke=\"currentColor\"><path d=\"M32 6L44 20L44 44L32 58L20 44L20 20Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M20 20L32 26L44 20M32 26L32 58\" stroke-width=\"2\"/><path d=\"M9 26L9 42M55 26L55 42\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Tune","does":"Adds 8 to the channels she can use for 60 seconds.","effects":[{"do":"boost","what":"channels","seconds":60,"add":8}]}],"blueprint":["CAG","CGC"],"made_of":["Neuron","Crystal"],"durability":12,"attributes":{"length_cm":11,"receives":"whispers"},"on_her":{"in_hand":[{"stat":"channels","add":2,"does":"She can use 2 more channels at once."}],"on_use":[0],"use_reaches":"her"}},{"code":"AATCAT","name":"Boots of the hill","level":2,"kind":"Things to wear","what":"They always know which way is down.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#7cc4ff\" stroke=\"currentColor\"><path d=\"M8 12C20 12 22 46 34 46C44 46 46 30 56 30\" stroke-width=\"3\"/><circle cx=\"20\" cy=\"24\" r=\"6\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M27 24L35 37M35 29L35 37L27 36\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#7cc4ff\" stroke=\"currentColor\"><path d=\"M20 24L44 24L54 54L10 54Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"16\" r=\"7\"/><path d=\"M24 40L40 40M32 32L32 48\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Stride","does":"She moves twice as fast toward one place she names, until she gets there.","effects":[{"do":"move_to","speed_factor":2}]}],"blueprint":["AAT","CAT"],"made_of":["Gradient","Weight"],"durability":12,"attributes":{"mud":true,"laces":"double"},"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.9,"does":"Walking costs her 10% less energy."}],"on_use":[0],"use_reaches":"her"}},{"code":"GTTGTA","name":"Veil","level":2,"kind":"Things to wear","what":"It softens her until nobody is sure.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ff7a5c\" stroke=\"currentColor\"><path d=\"M8 20C20 10 28 22 38 18C46 14 46 6 38 6C33 6 32 11 35 13M8 34C22 26 32 38 46 32C58 27 56 16 48 18\" stroke-width=\"3\"/><path d=\"M8 48C20 42 30 52 42 46\" stroke-width=\"3\"/><path d=\"M42 46L52 40L50 53Z\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#fff1b8\" stroke=\"currentColor\"><path d=\"M10 20C10 10 54 10 54 20C54 30 10 30 10 20Z\" stroke-width=\"4\"/><path d=\"M20 58C20 42 26 38 32 38C38 38 44 42 44 58Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M4 8L8 11M60 8L56 11M32 2L32 6\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Lower","does":"No creature within 10 cells strikes for 60 seconds.","effects":[{"do":"calm","radius":10,"seconds":60}]}],"blueprint":["GTT","GTA"],"made_of":["Whisper","Halo"],"durability":10,"attributes":{"opacity":0.3,"lace":true},"on_her":{"in_hand":[{"stat":"strike_chance","factor":0.9,"does":"Creatures are 10% less likely to strike her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"TTCTCG","name":"Heart locket","level":2,"kind":"Things to wear","what":"It opens on whoever she misses.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#fff1b8\" stroke=\"currentColor\"><path d=\"M10 40C16 56 48 56 54 40\" stroke-width=\"4\"/><path d=\"M32 40C20 32 18 24 23 19C27 15 31 18 32 22C33 18 37 15 41 19C46 24 44 32 32 40Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 4L32 9M18 8L20 12M46 8L44 12\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ffc66b\" stroke=\"currentColor\"><path d=\"M12 54L12 42L24 42L24 32L36 32L36 22L48 22L48 12\" stroke-width=\"4\"/><path d=\"M48 5L57 16L39 16Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M20.0 9.0L22.0 15.2L28.6 15.2L23.3 19.1L25.3 25.3L20.0 21.4L14.7 25.3L16.7 19.1L11.4 15.2L18.0 15.2Z\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Open","does":"Adds 2 to her skill for 120 seconds. Gives 25 energy to her.","effects":[{"do":"boost","what":"skill","seconds":120,"add":2},{"do":"energy","amount":25}]}],"blueprint":["TTC","TCG"],"made_of":["Grace","Experience"],"durability":2,"attributes":{"photographs":2,"clasp":"worn"},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.1,"does":"Creatures are 10% more likely to follow her."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"CAACTG","name":"Bread","level":2,"kind":"Food and medicine","what":"The oldest thing made from grass and fire.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M32 56C18 56 15 42 21 33C25 27 32 24 32 24C32 24 39 27 43 33C49 42 46 56 32 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 24C32 15 37 10 46 9C46 18 40 23 32 24M32 24C31 18 27 15 20 15\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff7a5c\" stroke=\"currentColor\"><path d=\"M10 56L16 42L30 38L46 42L54 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 36C20 34 20 24 27 17C28 22 31 22 31 18C31 12 34 8 38 5C37 14 46 18 44 28C43 33 38 36 32 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Break","does":"Gives 40 energy to her and every creature within 4 cells.","effects":[{"do":"energy","amount":40,"radius":4}]}],"blueprint":["CAA","CTG"],"made_of":["Seed","Brimstone"],"durability":4,"attributes":{"crust":"thick","smells":"like morning"},"on_her":{"in_hand":[{"stat":"energy_per_second","add":0.1,"does":"She gains 0.1 energy a second."}],"on_use":[0],"use_reaches":"her"}},{"code":"GACAAC","name":"Honey","level":2,"kind":"Food and medicine","what":"Flowers, thought about for a long time.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#8fd694\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"14\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"32\" cy=\"10\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"47\" cy=\"16\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"54\" cy=\"32\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"47\" cy=\"48\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"54\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"17\" cy=\"48\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"10\" cy=\"32\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"17\" cy=\"16\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"28\" cy=\"29\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"36\" cy=\"30\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"31\" cy=\"37\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M32 9A23 23 0 1 0 55 32L41 32L37 22L32 22Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M41 10L54 10L54 23L46 23L46 17L41 17Z\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Taste","does":"Gives 50 energy to her. Doubles her speed for 30 seconds.","effects":[{"do":"energy","amount":50},{"do":"boost","what":"speed","seconds":30,"factor":2}]}],"blueprint":["GAC","AAC"],"made_of":["Pollen","Enzyme"],"durability":6,"attributes":{"keeps_for":"3,000 years","color":"amber"},"on_her":{"in_hand":[{"stat":"energy_per_second","add":0.1,"does":"She gains 0.1 energy a second."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"AACATC","name":"Antidote","level":2,"kind":"Food and medicine","what":"It knows the poison by name.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M32 9A23 23 0 1 0 55 32L41 32L37 22L32 22Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M41 10L54 10L54 23L46 23L46 17L41 17Z\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#fff1b8\" stroke=\"currentColor\"><path d=\"M12 28L52 28C52 42 44 48 36 48L36 54L46 58L18 58L28 54L28 48C20 48 12 42 12 28Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M22 20C22 14 28 14 28 8M36 20C36 14 42 14 42 8\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Drink","does":"Ends every bad effect on her and on every creature within 4 cells.","effects":[{"do":"clear_effects","which":"harmful","radius":4}]}],"blueprint":["AAC","ATC"],"made_of":["Enzyme","Living water"],"durability":12,"attributes":{"bitter":true,"dose_ml":5},"on_her":{"in_hand":[{"stat":"bad_effect_seconds","factor":0.9,"does":"Bad effects on her end 10% sooner."}],"on_use":[0],"use_reaches":"her"}},{"code":"ACGGGG","name":"Elixir of life","level":2,"kind":"Food and medicine","what":"One swallow of not yet.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ffc66b\" stroke=\"currentColor\"><path d=\"M26 10L26 24C14 30 12 38 12 42C12 52 20 56 32 56C44 56 52 52 52 42C52 38 50 30 38 24L38 10Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M22 9L42 9\" stroke-width=\"5\"/><path d=\"M15 41C22 37 28 45 35 41C41 38 46 40 49 42C49 50 42 53 32 53C22 53 15 50 15 41Z\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M52 6C28 8 14 24 16 48C38 48 54 32 52 6Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M8 58L40 20M24 40L23 28M24 40L36 40M31 31L31 20M31 31L43 31\" stroke-width=\"2\"/></g></svg>","actions":[{"name":"Swallow","does":"Fills her with energy. If the body she is in dies in the next 600 seconds, it comes back with 2 iron on each end.","effects":[{"do":"energy","to":"full"},{"do":"revive_body","within_seconds":600,"iron_per_end":2}]}],"blueprint":["ACG","GGG"],"made_of":["Potion","Phoenix feather"],"durability":1,"attributes":{"color":"ember","sips":1},"on_her":{"in_hand":[{"stat":"energy_per_second","add":0.1,"does":"She gains 0.1 energy a second."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"CACATC","name":"Broth","level":2,"kind":"Food and medicine","what":"What is left of a hard week, made kind.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M20 36L36 20C33 13 40 7 45 12C46 14 46 16 46 18C48 18 50 18 52 19C57 24 51 31 44 28L28 44C31 51 24 57 19 52C18 50 18 48 18 46C16 46 14 46 12 45C7 40 13 33 20 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#fff1b8\" stroke=\"currentColor\"><path d=\"M12 28L52 28C52 42 44 48 36 48L36 54L46 58L18 58L28 54L28 48C20 48 12 42 12 28Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M22 20C22 14 28 14 28 8M36 20C36 14 42 14 42 8\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Sip","does":"Gives 30 energy to her and every creature within 3 cells. Ends every bad effect on her, or on one creature beside her.","effects":[{"do":"energy","amount":30,"radius":3},{"do":"clear_effects","which":"harmful","radius":1.5}]}],"blueprint":["CAC","ATC"],"made_of":["Bone","Living water"],"durability":12,"attributes":{"steam":true,"simmered_hours":12},"on_her":{"in_hand":[{"stat":"energy_per_second","add":0.1,"does":"She gains 0.1 energy a second."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"AAAGAA","name":"Yeast","level":2,"kind":"Food and medicine","what":"Small, patient, and always hungry.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#8fd694\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"23\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"37\" cy=\"29\" r=\"8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"28\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"24\" cy=\"43\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"42\" cy=\"44\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"23\" cy=\"19\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M8 24L38 24C48 24 48 11 39 11C34 11 32 15 33 18M8 34L48 34C59 34 58 49 48 48C43 47 42 43 44 40M8 44L28 44C36 44 35 55 28 54\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Rise","does":"Grows 2 portions of grass and leaves in each of the 9 cells around her.","effects":[{"do":"grow_food","food":"Grass and leaves","cells":9,"portions":2}]}],"blueprint":["AAA","GAA"],"made_of":["Cell","Breath"],"durability":2,"attributes":{"doubles_every":"90 minutes","bubbles":true},"on_her":{"in_hand":[{"stat":"food_energy","factor":1.1,"does":"What she eats gives 10% more energy."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"AATAAACCT","name":"Vaccine","level":2,"kind":"Food and medicine","what":"A lesson given before the test.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(15 0) scale(0.54)\" color=\"#7cc4ff\" stroke=\"currentColor\"><path d=\"M8 12C20 12 22 46 34 46C44 46 46 30 56 30\" stroke-width=\"3\"/><circle cx=\"20\" cy=\"24\" r=\"6\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M27 24L35 37M35 29L35 37L27 36\" stroke-width=\"3\"/></g><g transform=\"translate(0 33) scale(0.46)\" color=\"#8fd694\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"23\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"37\" cy=\"29\" r=\"8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"28\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"24\" cy=\"43\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"42\" cy=\"44\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"23\" cy=\"19\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(34 33) scale(0.46)\" color=\"#ffc66b\" stroke=\"currentColor\"><path d=\"M32 7L53 14C54 34 48 48 32 57C16 48 10 34 11 14Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M26 18C40 25 24 33 38 40M38 18C24 25 40 33 26 40\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Give","does":"The next 4 blows against her, or a creature beside her, do nothing. Ends every bad effect on her, or on one creature beside her.","effects":[{"do":"block","blows":4,"radius":1.5},{"do":"clear_effects","which":"harmful","radius":1.5}]}],"blueprint":["AAT","AAA","CCT"],"made_of":["Gradient","Cell","Shield"],"durability":2,"attributes":{"remembers_for":"years","needle":"tiny"},"on_her":{"in_hand":[{"stat":"blows_spared","chance":0.1,"does":"10 in 100 blows against her do nothing."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"ACGTAC","name":"Sleeping draught","level":2,"kind":"Food and medicine","what":"It tastes of the last page of a book.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ffc66b\" stroke=\"currentColor\"><path d=\"M26 10L26 24C14 30 12 38 12 42C12 52 20 56 32 56C44 56 52 52 52 42C52 38 50 30 38 24L38 10Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M22 9L42 9\" stroke-width=\"5\"/><path d=\"M15 41C22 37 28 45 35 41C41 38 46 40 49 42C49 50 42 53 32 53C22 53 15 50 15 41Z\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#8fd694\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"20\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"32\" cy=\"32\" r=\"11\"/><path d=\"M32 8L32 12M32 52L32 56M8 32L12 32M52 32L56 32M15 15L18 18M46 46L49 49M49 15L46 18M18 46L15 49\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Drink","does":"She spends no energy for 600 seconds, but cannot move.","effects":[{"do":"dormant","seconds":600}]}],"blueprint":["ACG","TAC"],"made_of":["Potion","Spore"],"durability":3,"attributes":{"color":"violet","dreams":"included"},"on_her":{"in_hand":[{"stat":"rest_cost","factor":0.9,"does":"Resting costs her 10% less energy."}],"on_use":[0],"use_reaches":"her"}},{"code":"CTACGG","name":"Ambrosia","level":2,"kind":"Food and medicine","what":"What gods eat when nobody is looking.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#fff1b8\" stroke=\"currentColor\"><path d=\"M8 40C8 24 20 18 32 18C44 18 56 24 56 40C56 50 8 50 8 40Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M20 26L25 36M31 24L36 34M42 26L47 36\" stroke-width=\"3\"/><circle cx=\"16\" cy=\"10\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"7\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"48\" cy=\"10\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M32 20C24 12 8 16 9 34C10 48 22 58 32 53C42 58 54 48 55 34C56 16 40 12 32 20Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 20C32 14 34 9 38 6\" stroke-width=\"3\"/><path d=\"M36 13C42 6 50 8 52 11C46 17 40 16 36 13Z\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Share","does":"Fills her and every creature within 6 cells with energy.","effects":[{"do":"energy","to":"full","radius":6}]}],"blueprint":["CTA","CGG"],"made_of":["Manna","Golden apple"],"durability":3,"attributes":{"leftovers":false,"story":"Greek"},"on_her":{"in_hand":[{"stat":"energy_per_second","add":0.1,"does":"She gains 0.1 energy a second."}],"on_use":[0],"use_reaches":"her"}},{"code":"TAAATC","name":"Salt","level":2,"kind":"Food and medicine","what":"It keeps things as they are.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M14 40L26 30L38 40L50 30M26 30L26 16\" stroke-width=\"3\"/><circle cx=\"12\" cy=\"42\" r=\"6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"26\" cy=\"13\" r=\"6\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"26\" cy=\"30\" r=\"5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"38\" cy=\"41\" r=\"5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"52\" cy=\"28\" r=\"6\" fill=\"currentColor\" fill-opacity=\".25\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#fff1b8\" stroke=\"currentColor\"><path d=\"M12 28L52 28C52 42 44 48 36 48L36 54L46 58L18 58L28 54L28 48C20 48 12 42 12 28Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M22 20C22 14 28 14 28 8M36 20C36 14 42 14 42 8\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Sprinkle","does":"Adds 8 uses to another entity she carries, up to what it started with. Ends every bad effect on her, or on one creature beside her.","effects":[{"do":"mend_entity","uses":8},{"do":"clear_effects","which":"harmful","radius":1.5}]}],"blueprint":["TAA","ATC"],"made_of":["Amino acid","Living water"],"durability":4,"attributes":{"from":"tears and sea","grains":"cubic"},"on_her":{"in_hand":[{"stat":"gather_seconds","factor":0.9,"does":"She gathers 10% faster."}],"on_use":[1],"use_reaches":"her and the world"}},{"code":"GCCACG","name":"Fever tea","level":2,"kind":"Food and medicine","what":"Hot enough to change your mind.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#c79bff\" stroke=\"currentColor\"><path d=\"M26 36L26 14A6 6 0 0 1 38 14L38 36A11 11 0 1 1 26 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"45\" r=\"6\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32 45L32 22\" stroke-width=\"4\"/><path d=\"M45 14L52 14M45 23L50 23M45 32L52 32\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ffc66b\" stroke=\"currentColor\"><path d=\"M26 10L26 24C14 30 12 38 12 42C12 52 20 56 32 56C44 56 52 52 52 42C52 38 50 30 38 24L38 10Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M22 9L42 9\" stroke-width=\"5\"/><path d=\"M15 41C22 37 28 45 35 41C41 38 46 40 49 42C49 50 42 53 32 53C22 53 15 50 15 41Z\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Drink","does":"Doubles her speed for 45 seconds. Ends every bad effect on her, or on one creature beside her.","effects":[{"do":"boost","what":"speed","seconds":45,"factor":2},{"do":"clear_effects","which":"harmful","radius":1.5}]}],"blueprint":["GCC","ACG"],"made_of":["Temperature","Potion"],"durability":3,"attributes":{"temperature_c":40,"leaves":"read afterward"},"on_her":{"in_hand":[{"stat":"speed","factor":1.1,"does":"She moves 10% faster."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"GCTCTAGCA","name":"Lucky biscuit","level":2,"kind":"Food and medicine","what":"There is a sentence inside.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(15 0) scale(0.54)\" color=\"#ffc66b\" stroke=\"currentColor\"><path d=\"M14 14L50 14L50 50L14 50Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"23\" cy=\"23\" r=\"3.8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"41\" cy=\"23\" r=\"3.8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"32\" r=\"3.8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"23\" cy=\"41\" r=\"3.8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"41\" cy=\"41\" r=\"3.8\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(0 33) scale(0.46)\" color=\"#fff1b8\" stroke=\"currentColor\"><path d=\"M8 40C8 24 20 18 32 18C44 18 56 24 56 40C56 50 8 50 8 40Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M20 26L25 36M31 24L36 34M42 26L47 36\" stroke-width=\"3\"/><circle cx=\"16\" cy=\"10\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"7\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"48\" cy=\"10\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(34 33) scale(0.46)\" color=\"#c79bff\" stroke=\"currentColor\"><path d=\"M8 12L56 12L56 44L30 44L18 56L18 44L8 44Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M18 22L26 28L18 34M31 34L44 34\" stroke-width=\"4\"/></g></svg>","actions":[{"name":"Snap","does":"Gives 20 energy to her. Her next chance is rolled 3 times, and the best roll counts.","effects":[{"do":"energy","amount":20},{"do":"next_chance","rolls":3,"keep":"best"}]}],"blueprint":["GCT","CTA","GCA"],"made_of":["Die","Manna","Prompt"],"durability":7,"attributes":{"fortune":"you will find it","crumbs":true},"on_her":{"in_hand":[{"stat":"energy_per_second","add":0.1,"does":"She gains 0.1 energy a second."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"CAATCT","name":"Seed bank","level":2,"kind":"Food and medicine","what":"A cold room full of springs.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M32 56C18 56 15 42 21 33C25 27 32 24 32 24C32 24 39 27 43 33C49 42 46 56 32 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 24C32 15 37 10 46 9C46 18 40 23 32 24M32 24C31 18 27 15 20 15\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ffc66b\" stroke=\"currentColor\"><path d=\"M32 6L46 26L32 46L18 26Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 6L32 46M18 26L46 26\" stroke-width=\"2\"/><path d=\"M14 50C14 44 50 44 50 50C50 58 14 58 14 50Z\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Withdraw","does":"Grows 1 portion of grass and leaves in each of the 25 cells around her.","effects":[{"do":"grow_food","food":"Grass and leaves","cells":25,"portions":1}]}],"blueprint":["CAA","TCT"],"made_of":["Seed","Save point"],"durability":4,"attributes":{"kept_at_c":-18,"kinds":1700},"on_her":{"in_hand":[{"stat":"food_energy","factor":1.1,"does":"What she eats gives 10% more energy."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"GACAGA","name":"Royal jelly","level":2,"kind":"Food and medicine","what":"Whoever eats it becomes important.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#8fd694\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"14\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"32\" cy=\"10\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"47\" cy=\"16\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"54\" cy=\"32\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"47\" cy=\"48\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"54\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"17\" cy=\"48\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"10\" cy=\"32\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"17\" cy=\"16\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"28\" cy=\"29\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"36\" cy=\"30\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"31\" cy=\"37\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff9bd2\" stroke=\"currentColor\"><path d=\"M32 6C44 22 52 30 52 40A20 18 0 0 1 12 40C12 30 20 22 32 6Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32.0 28.0L34.3 36.7L43.0 39.0L34.3 41.3L32.0 50.0L29.7 41.3L21.0 39.0L29.7 36.7Z\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Feed","does":"Two creatures of one species within 12 cells of her breed now, if they have the energy.","effects":[{"do":"breed_now","radius":12}]}],"blueprint":["GAC","AGA"],"made_of":["Pollen","Mana"],"durability":6,"attributes":{"made_by":"a thousand workers","taste":"sharp"},"on_her":{"in_hand":[{"stat":"food_energy","factor":1.1,"does":"What she eats gives 10% more energy."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"GAACTGAAC","name":"Smelling salts","level":2,"kind":"Food and medicine","what":"Wake up. No, really.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(15 0) scale(0.54)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M8 24L38 24C48 24 48 11 39 11C34 11 32 15 33 18M8 34L48 34C59 34 58 49 48 48C43 47 42 43 44 40M8 44L28 44C36 44 35 55 28 54\" stroke-width=\"3\"/></g><g transform=\"translate(0 33) scale(0.46)\" color=\"#ff7a5c\" stroke=\"currentColor\"><path d=\"M10 56L16 42L30 38L46 42L54 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 36C20 34 20 24 27 17C28 22 31 22 31 18C31 12 34 8 38 5C37 14 46 18 44 28C43 33 38 36 32 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></g><g transform=\"translate(34 33) scale(0.46)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M32 9A23 23 0 1 0 55 32L41 32L37 22L32 22Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M41 10L54 10L54 23L46 23L46 17L41 17Z\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Uncork","does":"Ends every bad effect on her and on every creature within 6 cells. Removes the energy everything costs her for 20 seconds.","effects":[{"do":"clear_effects","which":"harmful","radius":6},{"do":"boost","what":"energy_costs","seconds":20,"factor":0}]}],"blueprint":["GAA","CTG","AAC"],"made_of":["Breath","Brimstone","Enzyme"],"durability":8,"attributes":{"strength":"rude","bottle":"blue"},"on_her":{"in_hand":[{"stat":"bad_effect_seconds","factor":0.9,"does":"Bad effects on her end 10% sooner."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"CTATGA","name":"Moon cake","level":2,"kind":"Food and medicine","what":"Round, sweet, and lit from within.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#fff1b8\" stroke=\"currentColor\"><path d=\"M8 40C8 24 20 18 32 18C44 18 56 24 56 40C56 50 8 50 8 40Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M20 26L25 36M31 24L36 34M42 26L47 36\" stroke-width=\"3\"/><circle cx=\"16\" cy=\"10\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"7\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"48\" cy=\"10\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff9bd2\" stroke=\"currentColor\"><path d=\"M24.0 11.0L27.2 22.8L39.0 26.0L27.2 29.2L24.0 41.0L20.8 29.2L9.0 26.0L20.8 22.8Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M46.0 32.0L48.1 39.9L56.0 42.0L48.1 44.1L46.0 52.0L43.9 44.1L36.0 42.0L43.9 39.9Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M47.0 7.0L48.5 12.5L54.0 14.0L48.5 15.5L47.0 21.0L45.5 15.5L40.0 14.0L45.5 12.5Z\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"48\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"24\" cy=\"54\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"34\" cy=\"46\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"56\" cy=\"28\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"10\" cy=\"10\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Slice","does":"Gives 35 energy to her and every creature within 8 cells. Lights every cell within 10 of her for 30 seconds.","effects":[{"do":"energy","amount":35,"radius":8},{"do":"light","radius":10,"seconds":30}]}],"blueprint":["CTA","TGA"],"made_of":["Manna","Stardust"],"durability":7,"attributes":{"filling":"lotus","slices":8},"on_her":{"in_hand":[{"stat":"energy_per_second","add":0.1,"does":"She gains 0.1 energy a second."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"CCGCTG","name":"Flaming sword","level":2,"kind":"Weapons and wards","what":"It was set to guard a garden once.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ffc66b\" stroke=\"currentColor\"><path d=\"M54 8L52 20L28 44L20 36L44 12Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M14 34L30 50M22 42L10 54\" stroke-width=\"5\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff7a5c\" stroke=\"currentColor\"><path d=\"M10 56L16 42L30 38L46 42L54 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 36C20 34 20 24 27 17C28 22 31 22 31 18C31 12 34 8 38 5C37 14 46 18 44 28C43 33 38 36 32 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Swing","does":"One creature within 1.5 cells loses 2 iron from each end. Lights every cell within 6 of her for 15 seconds.","effects":[{"do":"strike","iron_per_end":2,"radius":1.5},{"do":"light","radius":6,"seconds":15}]}],"blueprint":["CCG","CTG"],"made_of":["Blade","Brimstone"],"durability":8,"attributes":{"turns":"every way","story":"Genesis"},"on_her":{"in_hand":[{"stat":"blows_spared","chance":0.1,"does":"10 in 100 blows against her do nothing."},{"stat":"follow_chance","factor":0.9,"does":"Creatures are 10% less likely to follow her."}],"on_use":[1],"use_reaches":"her and the world"}},{"code":"CGTGAGCAC","name":"Bow","level":2,"kind":"Weapons and wards","what":"A bent branch with somewhere to be.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(15 0) scale(0.54)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M18 14L46 14L42 22L42 42L46 50L18 50L22 42L22 22Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M22 26L42 23M22 32L42 29M22 38L42 35\" stroke-width=\"2\"/><path d=\"M42 40C54 38 60 46 52 52C46 57 52 62 60 58\" stroke-width=\"3\"/></g><g transform=\"translate(0 33) scale(0.46)\" color=\"#7cc4ff\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"34\" r=\"22\"/><circle cx=\"32\" cy=\"34\" r=\"13\"/><circle cx=\"32\" cy=\"34\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32 34L52 12M52 12L52 5M52 12L59 12\" stroke-width=\"3\"/></g><g transform=\"translate(34 33) scale(0.46)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M20 36L36 20C33 13 40 7 45 12C46 14 46 16 46 18C48 18 50 18 52 19C57 24 51 31 44 28L28 44C31 51 24 57 19 52C18 50 18 48 18 46C16 46 14 46 12 45C7 40 13 33 20 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Loose","does":"One creature within 16 cells loses 1 iron from each end.","effects":[{"do":"strike","iron_per_end":1,"radius":16}]}],"blueprint":["CGT","GAG","CAC"],"made_of":["Thread","Goal","Bone"],"durability":10,"attributes":{"draw_kg":20,"arrows":"its own"},"on_her":{"in_hand":[{"stat":"blows_spared","chance":0.1,"does":"10 in 100 blows against her do nothing."},{"stat":"follow_chance","factor":0.9,"does":"Creatures are 10% less likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"AGGGGT","name":"Storm spear","level":2,"kind":"Weapons and wards","what":"Sea and sky, agreeing for once.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M32 58L32 10M16 12L16 24C16 34 48 34 48 24L48 12\" stroke-width=\"4\"/><path d=\"M32 3L38 14L26 14Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M16 6L21 16L11 16Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M48 6L53 16L43 16Z\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M38 4L12 36L29 36L22 60L52 25L34 25Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Throw","does":"One creature within 10 cells loses 1 iron from each end. Carries everything within 8 cells up to 6 cells in the direction she picks.","effects":[{"do":"strike","iron_per_end":1,"radius":10},{"do":"push","radius":8,"cells":6}]}],"blueprint":["AGG","GGT"],"made_of":["Trident","Thunderbolt"],"durability":5,"attributes":{"points":3,"weather":"follows it"},"on_her":{"in_hand":[{"stat":"blows_spared","chance":0.1,"does":"10 in 100 blows against her do nothing."},{"stat":"follow_chance","factor":0.9,"does":"Creatures are 10% less likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"CCTAGC","name":"Mirror shield","level":2,"kind":"Weapons and wards","what":"It gives back whatever it is given.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ffc66b\" stroke=\"currentColor\"><path d=\"M32 7L53 14C54 34 48 48 32 57C16 48 10 34 11 14Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M26 18C40 25 24 33 38 40M38 18C24 25 40 33 26 40\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff9bd2\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"26\" r=\"18\" fill=\"currentColor\" fill-opacity=\".25\"/><path d=\"M20 26C24 20 30 32 36 26C40 22 42 25 44 27\" stroke-width=\"2\"/><path d=\"M18 46L46 46L52 57L12 57Z\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Raise","does":"The next 6 blows against her, or a creature beside her, do nothing.","effects":[{"do":"block","blows":6,"radius":1.5}]}],"blueprint":["CCT","AGC"],"made_of":["Shield","Scrying glass"],"durability":8,"attributes":{"reflects":"gazes too","story":"Greek"},"on_her":{"in_hand":[{"stat":"blows_spared","chance":0.1,"does":"10 in 100 blows against her do nothing."}],"on_use":[0],"use_reaches":"her"}},{"code":"ACACTT","name":"Net of silence","level":2,"kind":"Weapons and wards","what":"Every word that enters it stays there.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#c79bff\" stroke=\"currentColor\"><circle cx=\"11\" cy=\"14\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"22\" cy=\"10\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"35\" cy=\"16\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"47\" cy=\"9\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"55\" cy=\"20\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"14\" cy=\"27\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"27\" cy=\"24\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"41\" cy=\"28\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"52\" cy=\"34\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"9\" cy=\"40\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"21\" cy=\"38\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"33\" cy=\"36\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"45\" cy=\"43\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"56\" cy=\"50\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"15\" cy=\"53\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"28\" cy=\"49\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"39\" cy=\"55\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"49\" cy=\"57\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"30\" cy=\"30\" r=\"4.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"44\" cy=\"18\" r=\"4.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"46\" r=\"4.2\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff7a5c\" stroke=\"currentColor\"><rect x=\"5\" y=\"10\" width=\"24\" height=\"14\" rx=\"7\" transform=\"rotate(45 17 17)\" stroke-width=\"4\"/><rect x=\"20\" y=\"25\" width=\"24\" height=\"14\" rx=\"7\" transform=\"rotate(45 32 32)\" stroke-width=\"4\"/><rect x=\"35\" y=\"40\" width=\"24\" height=\"14\" rx=\"7\" transform=\"rotate(45 47 47)\" stroke-width=\"4\"/></g></svg>","actions":[{"name":"Cast","does":"No message can be understood within 16 cells for 30 seconds. One creature within 4 cells cannot move for 15 seconds. It loses no iron.","effects":[{"do":"jam_channels","radius":16,"seconds":30},{"do":"bind","radius":4,"seconds":15,"iron_loss":0}]}],"blueprint":["ACA","CTT"],"made_of":["Noise","Chain"],"durability":13,"attributes":{"knots":512,"hears":"everything"},"on_her":{"in_hand":[{"stat":"message_fading","factor":0.9,"does":"Her messages fade 10% less on the way."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"GTGTGC","name":"Smoke bomb","level":2,"kind":"Weapons and wards","what":"Now she is here. Now she is not.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ff7a5c\" stroke=\"currentColor\"><path d=\"M6 56C14 40 24 42 32 36C40 42 50 40 58 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"18\" cy=\"28\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"28\" cy=\"20\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"40\" cy=\"26\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"48\" cy=\"16\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"34\" cy=\"9\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"12\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"50\" cy=\"32\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"20\" r=\"1.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"42\" cy=\"8\" r=\"1.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"56\" cy=\"24\" r=\"1.6\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff9bd2\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"14\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M8 40C4 30 16 14 34 12C50 10 62 20 58 30M56 24C60 34 48 50 30 52C14 54 2 44 6 34\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Drop","does":"No creature can sense her for 20 seconds. Creatures within 12 cells lose their sense of sight for 20 seconds.","effects":[{"do":"hide","seconds":20},{"do":"dull_sense","sense":"sight","radius":12,"seconds":20}]}],"blueprint":["GTG","TGC"],"made_of":["Ash","Void"],"durability":6,"attributes":{"color":"grey","fuse_seconds":1},"on_her":{"in_hand":[{"stat":"noticed_from","factor":0.9,"does":"Creatures notice her from 10% less far away."}],"on_use":[0],"use_reaches":"her and the world"}},{"code":"CACCGA","name":"Caltrops","level":2,"kind":"Weapons and wards","what":"Four points, and one is always up.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M20 36L36 20C33 13 40 7 45 12C46 14 46 16 46 18C48 18 50 18 52 19C57 24 51 31 44 28L28 44C31 51 24 57 19 52C18 50 18 48 18 46C16 46 14 46 12 45C7 40 13 33 20 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff9bd2\" stroke=\"currentColor\"><path d=\"M18 10L44 6L54 28L48 54L20 58L9 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M27 18L27 48M27 20L40 28L27 34M27 34L40 47\" stroke-width=\"4\"/></g></svg>","actions":[{"name":"Scatter","does":"Makes a circle of 3 cells that no creature can enter for 90 seconds.","effects":[{"do":"barrier","radius":3,"seconds":90}]}],"blueprint":["CAC","CGA"],"made_of":["Bone","Rune"],"durability":6,"attributes":{"points":4,"count":30},"on_her":{"in_hand":[{"stat":"chase_length","factor":0.9,"does":"Hunters give up on her 10% sooner."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"ATTAGG","name":"Whirlpool jar","level":2,"kind":"Weapons and wards","what":"A storm with a lid.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ff7a5c\" stroke=\"currentColor\"><path d=\"M6 12C12 8 52 8 58 12M12 22C18 18 46 18 52 22M18 32C24 28 40 28 46 32\" stroke-width=\"3\"/><path d=\"M24 41C28 38 36 38 40 41L32 60Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M6 12L30 58M58 12L34 58\" stroke-width=\"2\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M32 58L32 10M16 12L16 24C16 34 48 34 48 24L48 12\" stroke-width=\"4\"/><path d=\"M32 3L38 14L26 14Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M16 6L21 16L11 16Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M48 6L53 16L43 16Z\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Uncork","does":"Pulls everything within 10 cells toward one cell for 15 seconds.","effects":[{"do":"pull","radius":10,"seconds":15}]}],"blueprint":["ATT","AGG"],"made_of":["Abyss","Trident"],"durability":6,"attributes":{"turns":"clockwise","lid":"tight"},"on_her":{"in_hand":[{"stat":"pushed","factor":0.9,"does":"Pushes and pulls move her 10% less."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"GGCCTT","name":"Iron ward","level":2,"kind":"Weapons and wards","what":"A fence made of the word no.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ff9bd2\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"24\"/><circle cx=\"32\" cy=\"32\" r=\"18\"/><path d=\"M32 14L47.6 41L16.4 41Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"32\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff7a5c\" stroke=\"currentColor\"><rect x=\"5\" y=\"10\" width=\"24\" height=\"14\" rx=\"7\" transform=\"rotate(45 17 17)\" stroke-width=\"4\"/><rect x=\"20\" y=\"25\" width=\"24\" height=\"14\" rx=\"7\" transform=\"rotate(45 32 32)\" stroke-width=\"4\"/><rect x=\"35\" y=\"40\" width=\"24\" height=\"14\" rx=\"7\" transform=\"rotate(45 47 47)\" stroke-width=\"4\"/></g></svg>","actions":[{"name":"Set","does":"Makes a circle of 6 cells that no creature can enter for 90 seconds.","effects":[{"do":"barrier","radius":6,"seconds":90}]}],"blueprint":["GGC","CTT"],"made_of":["Ward","Chain"],"durability":8,"attributes":{"rust":false,"gates":0},"on_her":{"in_hand":[{"stat":"chase_length","factor":0.9,"does":"Hunters give up on her 10% sooner."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"GCGGTA","name":"Banner","level":2,"kind":"Weapons and wards","what":"People stand taller under it.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ffc66b\" stroke=\"currentColor\"><path d=\"M14 12L46 12C52 12 52 22 46 22L46 46C46 54 54 54 54 46L24 46C24 54 18 56 14 50Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M31 18L31 32\" stroke-width=\"5\"/><circle cx=\"31\" cy=\"40\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#fff1b8\" stroke=\"currentColor\"><path d=\"M10 20C10 10 54 10 54 20C54 30 10 30 10 20Z\" stroke-width=\"4\"/><path d=\"M20 58C20 42 26 38 32 38C38 38 44 42 44 58Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M4 8L8 11M60 8L56 11M32 2L32 6\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Raise it","does":"Doubles her chance of being followed for 90 seconds. Every creature within 8 cells flees from her for 10 seconds.","effects":[{"do":"boost","what":"follow_chance","seconds":90,"factor":2},{"do":"scare","radius":8,"seconds":10}]}],"blueprint":["GCG","GTA"],"made_of":["Quest","Halo"],"durability":1,"attributes":{"colors":2,"motto":"this way"},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.1,"does":"Creatures are 10% more likely to follow her."}],"on_use":[0],"use_reaches":"her and the world"}},{"code":"CTGGGC","name":"Fire ring","level":2,"kind":"Weapons and wards","what":"Warm inside, forbidden outside.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ff7a5c\" stroke=\"currentColor\"><path d=\"M10 56L16 42L30 38L46 42L54 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 36C20 34 20 24 27 17C28 22 31 22 31 18C31 12 34 8 38 5C37 14 46 18 44 28C43 33 38 36 32 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff9bd2\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"24\"/><circle cx=\"32\" cy=\"32\" r=\"18\"/><path d=\"M32 14L47.6 41L16.4 41Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"32\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Light","does":"Sets 9 cells on fire for 30 seconds. Food there is lost and creatures keep away. She holds fast for 30 seconds. Blows and traps cannot hurt her.","effects":[{"do":"fire","cells":9,"seconds":30},{"do":"hold_fast","seconds":30}]}],"blueprint":["CTG","GGC"],"made_of":["Brimstone","Ward"],"durability":8,"attributes":{"gap":false,"crackles":true},"on_her":{"in_hand":[{"stat":"chase_length","factor":0.9,"does":"Hunters give up on her 10% sooner."}],"on_use":[1],"use_reaches":"her and the world"}},{"code":"AGTCCT","name":"Horn of alarm","level":2,"kind":"Weapons and wards","what":"It wakes the wall.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M24 46L24 14L48 9L48 40\" stroke-width=\"4\"/><circle cx=\"17\" cy=\"47\" r=\"7\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"41\" cy=\"41\" r=\"7\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M6 24C10 20 10 16 6 12M57 30C53 26 53 22 57 18\" stroke-width=\"2\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ffc66b\" stroke=\"currentColor\"><path d=\"M32 7L53 14C54 34 48 48 32 57C16 48 10 34 11 14Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M26 18C40 25 24 33 38 40M38 18C24 25 40 33 26 40\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Sound","does":"Every creature within 16 cells flees from her for 15 seconds. The next 2 blows against her, or a creature beside her, do nothing.","effects":[{"do":"scare","radius":16,"seconds":15},{"do":"block","blows":2,"radius":1.5}]}],"blueprint":["AGT","CCT"],"made_of":["Siren song","Shield"],"durability":7,"attributes":{"heard_for_cells":64,"curved":true},"on_her":{"in_hand":[{"stat":"chase_length","factor":0.9,"does":"Hunters give up on her 10% sooner."}],"on_use":[1],"use_reaches":"her and the world"}},{"code":"TACCCG","name":"Sleep dart","level":2,"kind":"Weapons and wards","what":"It argues very quietly.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#8fd694\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"20\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"32\" cy=\"32\" r=\"11\"/><path d=\"M32 8L32 12M32 52L32 56M8 32L12 32M52 32L56 32M15 15L18 18M46 46L49 49M49 15L46 18M18 46L15 49\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ffc66b\" stroke=\"currentColor\"><path d=\"M54 8L52 20L28 44L20 36L44 12Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M14 34L30 50M22 42L10 54\" stroke-width=\"5\"/></g></svg>","actions":[{"name":"Throw","does":"One creature within 12 cells cannot move for 45 seconds. It loses no iron.","effects":[{"do":"bind","radius":12,"seconds":45,"iron_loss":0}]}],"blueprint":["TAC","CCG"],"made_of":["Spore","Blade"],"durability":8,"attributes":{"tip":"dipped","hurts":"a little"},"on_her":{"in_hand":[{"stat":"blows_spared","chance":0.1,"does":"10 in 100 blows against her do nothing."},{"stat":"follow_chance","factor":0.9,"does":"Creatures are 10% less likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"ATTGTG","name":"Tar pit","level":2,"kind":"Weapons and wards","what":"The ground changes its mind about you.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ff7a5c\" stroke=\"currentColor\"><path d=\"M6 12C12 8 52 8 58 12M12 22C18 18 46 18 52 22M18 32C24 28 40 28 46 32\" stroke-width=\"3\"/><path d=\"M24 41C28 38 36 38 40 41L32 60Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M6 12L30 58M58 12L34 58\" stroke-width=\"2\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff7a5c\" stroke=\"currentColor\"><path d=\"M6 56C14 40 24 42 32 36C40 42 50 40 58 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"18\" cy=\"28\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"28\" cy=\"20\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"40\" cy=\"26\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"48\" cy=\"16\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"34\" cy=\"9\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"12\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"50\" cy=\"32\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"20\" r=\"1.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"42\" cy=\"8\" r=\"1.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"56\" cy=\"24\" r=\"1.6\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Pour","does":"One creature within 6 cells cannot move for 60 seconds. It loses no iron.","effects":[{"do":"bind","radius":6,"seconds":60,"iron_loss":0}]}],"blueprint":["ATT","GTG"],"made_of":["Abyss","Ash"],"durability":6,"attributes":{"sticky":true,"keeps":"bones"},"on_her":{"in_hand":[{"stat":"blows_spared","chance":0.1,"does":"10 in 100 blows against her do nothing."},{"stat":"follow_chance","factor":0.9,"does":"Creatures are 10% less likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"CACTTT","name":"Scarecrow","level":2,"kind":"Weapons and wards","what":"Standing very still is a kind of work.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M20 36L36 20C33 13 40 7 45 12C46 14 46 16 46 18C48 18 50 18 52 19C57 24 51 31 44 28L28 44C31 51 24 57 19 52C18 50 18 48 18 46C16 46 14 46 12 45C7 40 13 33 20 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff7a5c\" stroke=\"currentColor\"><circle cx=\"24\" cy=\"12\" r=\"7\"/><path d=\"M24 19L24 38M14 26L34 26M24 38L16 54M24 38L32 54\" stroke-width=\"4\"/><path d=\"M32 54L16 54L34 60L58 60C62 58 60 54 56 54L44 55Z\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Stand it up","does":"Every creature within 12 cells flees from her for 30 seconds.","effects":[{"do":"scare","radius":12,"seconds":30}]}],"blueprint":["CAC","TTT"],"made_of":["Bone","Shadow"],"durability":10,"attributes":{"hat":true,"crows_fooled":0.8},"on_her":{"in_hand":[{"stat":"chase_length","factor":0.9,"does":"Hunters give up on her 10% sooner."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"ATCAGT","name":"Exorcist's bell","level":2,"kind":"Weapons and wards","what":"One clear note, and the room is empty.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#fff1b8\" stroke=\"currentColor\"><path d=\"M12 28L52 28C52 42 44 48 36 48L36 54L46 58L18 58L28 54L28 48C20 48 12 42 12 28Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M22 20C22 14 28 14 28 8M36 20C36 14 42 14 42 8\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M24 46L24 14L48 9L48 40\" stroke-width=\"4\"/><circle cx=\"17\" cy=\"47\" r=\"7\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"41\" cy=\"41\" r=\"7\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M6 24C10 20 10 16 6 12M57 30C53 26 53 22 57 18\" stroke-width=\"2\"/></g></svg>","actions":[{"name":"Ring","does":"Every creature within 10 cells flees from her for 20 seconds. Ends every bad effect on her and on every creature within 10 cells.","effects":[{"do":"scare","radius":10,"seconds":20},{"do":"clear_effects","which":"harmful","radius":10}]}],"blueprint":["ATC","AGT"],"made_of":["Living water","Siren song"],"durability":7,"attributes":{"book":false,"candle":false},"on_her":{"in_hand":[{"stat":"chase_length","factor":0.9,"does":"Hunters give up on her 10% sooner."}],"on_use":[1],"use_reaches":"her and the world"}},{"code":"GCAAGCTCC","name":"Oracle","level":2,"kind":"Thinking machines","what":"Ask it well. It answers what was asked.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(15 0) scale(0.54)\" color=\"#c79bff\" stroke=\"currentColor\"><path d=\"M8 12L56 12L56 44L30 44L18 56L18 44L8 44Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M18 22L26 28L18 34M31 34L44 34\" stroke-width=\"4\"/></g><g transform=\"translate(0 33) scale(0.46)\" color=\"#ff9bd2\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"26\" r=\"18\" fill=\"currentColor\" fill-opacity=\".25\"/><path d=\"M20 26C24 20 30 32 36 26C40 22 42 25 44 27\" stroke-width=\"2\"/><path d=\"M18 46L46 46L52 57L12 57Z\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(34 33) scale(0.46)\" color=\"#c79bff\" stroke=\"currentColor\"><path d=\"M6 32C16 16 48 16 58 32C48 48 16 48 6 32Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"32\" r=\"9\"/><circle cx=\"32\" cy=\"32\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32 6L32 12M32 52L32 58\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Consult","does":"Shows her the chance that her next step works. Shows her every portal on this map for 60 seconds.","effects":[{"do":"reveal","what":"the chance that her next step works"},{"do":"reveal","what":"every portal","seconds":60,"scope":"map"}]}],"blueprint":["GCA","AGC","TCC"],"made_of":["Prompt","Scrying glass","Attention"],"durability":8,"attributes":{"riddles":true,"story":"Greek"},"on_her":{"in_hand":[{"stat":"sense_reach","factor":1.1,"does":"Her senses reach 10% farther."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"CAGCATAAT","name":"Neural network","level":2,"kind":"Thinking machines","what":"Many small doubts, added up into a guess.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(15 0) scale(0.54)\" color=\"#7cc4ff\" stroke=\"currentColor\"><circle cx=\"24\" cy=\"28\" r=\"9\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"24\" cy=\"28\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M24 19L22 8M16 23L7 17M15 31L6 36M19 36L14 47M31 34L48 50M48 50L58 49M48 50L49 59M31 22L38 12\" stroke-width=\"3\"/></g><g transform=\"translate(0 33) scale(0.46)\" color=\"#7cc4ff\" stroke=\"currentColor\"><path d=\"M20 24L44 24L54 54L10 54Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"16\" r=\"7\"/><path d=\"M24 40L40 40M32 32L32 48\" stroke-width=\"3\"/></g><g transform=\"translate(34 33) scale(0.46)\" color=\"#7cc4ff\" stroke=\"currentColor\"><path d=\"M8 12C20 12 22 46 34 46C44 46 46 30 56 30\" stroke-width=\"3\"/><circle cx=\"20\" cy=\"24\" r=\"6\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M27 24L35 37M35 29L35 37L27 36\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Train","does":"Adds 3 to her skill for 180 seconds.","effects":[{"do":"boost","what":"skill","seconds":180,"add":3}]}],"blueprint":["CAG","CAT","AAT"],"made_of":["Neuron","Weight","Gradient"],"durability":12,"attributes":{"layers":12,"explains_itself":false},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.1,"does":"Creatures are 10% more likely to follow her."}],"on_use":[0],"use_reaches":"her"}},{"code":"CCATCCCCC","name":"Language model","level":2,"kind":"Thinking machines","what":"It has read everything and met no one.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(15 0) scale(0.54)\" color=\"#c79bff\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"23\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"32\" cy=\"32\" r=\"17\"/><path d=\"M24 25L40 25M32 25L32 42\" stroke-width=\"4\"/></g><g transform=\"translate(0 33) scale(0.46)\" color=\"#c79bff\" stroke=\"currentColor\"><path d=\"M6 32C16 16 48 16 58 32C48 48 16 48 6 32Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"32\" r=\"9\"/><circle cx=\"32\" cy=\"32\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32 6L32 12M32 52L32 58\" stroke-width=\"3\"/></g><g transform=\"translate(34 33) scale(0.46)\" color=\"#c79bff\" stroke=\"currentColor\"><path d=\"M20 9L10 9L10 55L20 55M44 9L54 9L54 55L44 55\" stroke-width=\"4\"/><path d=\"M19 21L45 21M19 32L45 32M19 43L35 43\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Complete","does":"Halves the time her messages take for 90 seconds. One creature within 16 cells follows her next 2 commands for certain.","effects":[{"do":"boost","what":"message_seconds","seconds":90,"factor":0.5},{"do":"sure_followers","who":"one creature","radius":16,"commands":2}]}],"blueprint":["CCA","TCC","CCC"],"made_of":["Token","Attention","Context"],"durability":16,"attributes":{"parameters":"billions","certain":false},"on_her":{"in_hand":[{"stat":"message_seconds","factor":0.9,"does":"Her messages take 10% less time."}],"on_use":[0],"use_reaches":"her and the world"}},{"code":"ACAACC","name":"Diffusion engine","level":2,"kind":"Thinking machines","what":"It takes away the noise until a picture is left.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#c79bff\" stroke=\"currentColor\"><circle cx=\"11\" cy=\"14\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"22\" cy=\"10\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"35\" cy=\"16\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"47\" cy=\"9\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"55\" cy=\"20\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"14\" cy=\"27\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"27\" cy=\"24\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"41\" cy=\"28\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"52\" cy=\"34\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"9\" cy=\"40\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"21\" cy=\"38\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"33\" cy=\"36\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"45\" cy=\"43\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"56\" cy=\"50\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"15\" cy=\"53\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"28\" cy=\"49\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"39\" cy=\"55\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"49\" cy=\"57\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"30\" cy=\"30\" r=\"4.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"44\" cy=\"18\" r=\"4.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"46\" r=\"4.2\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#c79bff\" stroke=\"currentColor\"><path d=\"M8 34C18 24 24 24 32 34C40 44 46 44 56 34\" stroke-width=\"3\"/><path d=\"M20 34A12 12 0 0 1 44 34\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M14 46C22 40 26 40 32 46C38 52 42 52 50 46\" stroke-width=\"2\"/><circle cx=\"32\" cy=\"14\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"17\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"44\" cy=\"17\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Denoise","does":"Makes a copy of another entity she carries. The copy has 2 uses and then vanishes.","effects":[{"do":"copy_entity","copy_uses":2}]}],"blueprint":["ACA","ACC"],"made_of":["Noise","Latent"],"durability":3,"attributes":{"steps":50,"seed":64},"on_her":{"in_hand":[{"stat":"gather_seconds","factor":0.9,"does":"She gathers 10% faster."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"TAGCCAAAG","name":"Search engine","level":2,"kind":"Thinking machines","what":"Ten blue answers, one of them right.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(15 0) scale(0.54)\" color=\"#7cc4ff\" stroke=\"currentColor\"><circle cx=\"27\" cy=\"27\" r=\"17\" fill=\"currentColor\" fill-opacity=\".25\"/><path d=\"M39 39L55 55\" stroke-width=\"6\"/><path d=\"M27 19L20 32M27 19L34 32\" stroke-width=\"3\"/><circle cx=\"27\" cy=\"19\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"32\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"34\" cy=\"32\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(0 33) scale(0.46)\" color=\"#c79bff\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"23\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"32\" cy=\"32\" r=\"17\"/><path d=\"M24 25L40 25M32 25L32 42\" stroke-width=\"4\"/></g><g transform=\"translate(34 33) scale(0.46)\" color=\"#7cc4ff\" stroke=\"currentColor\"><path d=\"M12 16C12 8 52 8 52 16L52 48C52 56 12 56 12 48Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M12 16C12 24 52 24 52 16M12 27C12 35 52 35 52 27M12 38C12 46 52 46 52 38\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Query","does":"Shows her every creature and every entity on this map for 30 seconds.","effects":[{"do":"reveal","what":"every creature and every entity","seconds":30,"scope":"map"}]}],"blueprint":["TAG","CCA","AAG"],"made_of":["Search","Token","Data"],"durability":8,"attributes":{"results":10,"ads":false},"on_her":{"in_hand":[{"stat":"sense_reach","factor":1.1,"does":"Her senses reach 10% farther."}],"on_use":[0],"use_reaches":"her"}},{"code":"GAGTAT","name":"Autopilot","level":2,"kind":"Thinking machines","what":"It keeps going while she thinks of something else.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#7cc4ff\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"34\" r=\"22\"/><circle cx=\"32\" cy=\"34\" r=\"13\"/><circle cx=\"32\" cy=\"34\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32 34L52 12M52 12L52 5M52 12L59 12\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#7cc4ff\" stroke=\"currentColor\"><path d=\"M32 8L53 20L53 44L32 56L11 44L11 20Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M11 20L32 32L53 20M32 32L32 56\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"32\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Engage","does":"She moves three times as fast toward one place she names, until she gets there.","effects":[{"do":"move_to","speed_factor":3}]}],"blueprint":["GAG","TAT"],"made_of":["Goal","Model"],"durability":12,"attributes":{"hands_free":true,"asks_twice":true},"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.9,"does":"Walking costs her 10% less energy."}],"on_use":[0],"use_reaches":"her"}},{"code":"TCAGCA","name":"Translator","level":2,"kind":"Thinking machines","what":"Two languages, one meaning, no hurry.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#c79bff\" stroke=\"currentColor\"><path d=\"M12 8L12 52L58 52M12 52L30 34\" stroke-width=\"3\"/><circle cx=\"26\" cy=\"20\" r=\"3.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"16\" r=\"3.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"33\" cy=\"24\" r=\"3.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"46\" cy=\"38\" r=\"3.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"51\" cy=\"33\" r=\"3.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"44\" cy=\"31\" r=\"3.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"30\" cy=\"20\" r=\"10\"/><circle cx=\"47\" cy=\"34\" r=\"9\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#c79bff\" stroke=\"currentColor\"><path d=\"M8 12L56 12L56 44L30 44L18 56L18 44L8 44Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M18 22L26 28L18 34M31 34L44 34\" stroke-width=\"4\"/></g></svg>","actions":[{"name":"Translate","does":"Her next command goes out on every channel at once. One creature within 24 cells follows her next command for certain.","effects":[{"do":"next_command","all_channels":true},{"do":"sure_followers","who":"one creature","radius":24,"commands":1}]}],"blueprint":["TCA","GCA"],"made_of":["Embedding","Prompt"],"durability":16,"attributes":{"languages":25,"idioms":"tries"},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.1,"does":"Creatures are 10% more likely to follow her."}],"on_use":[0],"use_reaches":"her and the world"}},{"code":"CGACATGCA","name":"Golem","level":2,"kind":"Thinking machines","what":"Clay that does exactly what it was told.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(15 0) scale(0.54)\" color=\"#ff9bd2\" stroke=\"currentColor\"><path d=\"M18 10L44 6L54 28L48 54L20 58L9 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M27 18L27 48M27 20L40 28L27 34M27 34L40 47\" stroke-width=\"4\"/></g><g transform=\"translate(0 33) scale(0.46)\" color=\"#7cc4ff\" stroke=\"currentColor\"><path d=\"M20 24L44 24L54 54L10 54Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"16\" r=\"7\"/><path d=\"M24 40L40 40M32 32L32 48\" stroke-width=\"3\"/></g><g transform=\"translate(34 33) scale(0.46)\" color=\"#c79bff\" stroke=\"currentColor\"><path d=\"M8 12L56 12L56 44L30 44L18 56L18 44L8 44Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M18 22L26 28L18 34M31 34L44 34\" stroke-width=\"4\"/></g></svg>","actions":[{"name":"Command","does":"The next 8 blows against her, or a creature beside her, do nothing. She holds fast for 20 seconds. Blows and traps cannot hurt her.","effects":[{"do":"block","blows":8,"radius":1.5},{"do":"hold_fast","seconds":20}]}],"blueprint":["CGA","CAT","GCA"],"made_of":["Rune","Weight","Prompt"],"durability":6,"attributes":{"word_on_brow":"truth","story":"Jewish"},"on_her":{"in_hand":[{"stat":"blows_spared","chance":0.1,"does":"10 in 100 blows against her do nothing."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"GATCCGTAT","name":"Training arena","level":2,"kind":"Thinking machines","what":"Lose here first.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(15 0) scale(0.54)\" color=\"#7cc4ff\" stroke=\"currentColor\"><path d=\"M17 24A15 15 0 1 1 47 24A15 15 0 1 1 17 24Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32.0 15.0L34.0 21.2L40.6 21.2L35.3 25.1L37.3 31.3L32.0 27.4L26.7 31.3L28.7 25.1L23.4 21.2L30.0 21.2Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M23 37L18 57L32 49L46 57L41 37\" stroke-width=\"3\"/></g><g transform=\"translate(0 33) scale(0.46)\" color=\"#ffc66b\" stroke=\"currentColor\"><path d=\"M54 8L52 20L28 44L20 36L44 12Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M14 34L30 50M22 42L10 54\" stroke-width=\"5\"/></g><g transform=\"translate(34 33) scale(0.46)\" color=\"#7cc4ff\" stroke=\"currentColor\"><path d=\"M32 8L53 20L53 44L32 56L11 44L11 20Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M11 20L32 32L53 20M32 32L32 56\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"32\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Practice","does":"Adds 2 to her skill for 120 seconds. Doubles her chance of being followed for 120 seconds.","effects":[{"do":"boost","what":"skill","seconds":120,"add":2},{"do":"boost","what":"follow_chance","seconds":120,"factor":2}]}],"blueprint":["GAT","CCG","TAT"],"made_of":["Reward","Blade","Model"],"durability":16,"attributes":{"rounds":1000,"stakes":"none"},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.1,"does":"Creatures are 10% more likely to follow her."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"GTTCCC","name":"Echo chamber","level":2,"kind":"Thinking machines","what":"It agrees with her, louder and louder.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ff7a5c\" stroke=\"currentColor\"><path d=\"M8 20C20 10 28 22 38 18C46 14 46 6 38 6C33 6 32 11 35 13M8 34C22 26 32 38 46 32C58 27 56 16 48 18\" stroke-width=\"3\"/><path d=\"M8 48C20 42 30 52 42 46\" stroke-width=\"3\"/><path d=\"M42 46L52 40L50 53Z\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#c79bff\" stroke=\"currentColor\"><path d=\"M20 9L10 9L10 55L20 55M44 9L54 9L54 55L44 55\" stroke-width=\"4\"/><path d=\"M19 21L45 21M19 32L45 32M19 43L35 43\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Repeat","does":"Doubles how far she can project for 60 seconds.","effects":[{"do":"boost","what":"projection","seconds":60,"factor":2}]}],"blueprint":["GTT","CCC"],"made_of":["Whisper","Context"],"durability":13,"attributes":{"dissent":0,"walls":"curved"},"on_her":{"in_hand":[{"stat":"projection","factor":1.1,"does":"She projects 10% farther."}],"on_use":[0],"use_reaches":"her"}},{"code":"CCAGCT","name":"Chatterbox","level":2,"kind":"Thinking machines","what":"It always has something to say, and sometimes it is true.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#c79bff\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"23\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"32\" cy=\"32\" r=\"17\"/><path d=\"M24 25L40 25M32 25L32 42\" stroke-width=\"4\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ffc66b\" stroke=\"currentColor\"><path d=\"M14 14L50 14L50 50L14 50Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"23\" cy=\"23\" r=\"3.8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"41\" cy=\"23\" r=\"3.8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"32\" r=\"3.8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"23\" cy=\"41\" r=\"3.8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"41\" cy=\"41\" r=\"3.8\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Wind up","does":"Every creature within 16 cells comes toward her for 15 seconds. No message can be understood within 8 cells for 15 seconds.","effects":[{"do":"gather","radius":16,"seconds":15},{"do":"jam_channels","radius":8,"seconds":15}]}],"blueprint":["CCA","GCT"],"made_of":["Token","Die"],"durability":20,"attributes":{"words_per_minute":300,"true":0.6},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.1,"does":"Creatures are 10% more likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"ACCAAG","name":"Dream recorder","level":2,"kind":"Thinking machines","what":"It keeps what she would forget by breakfast.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#c79bff\" stroke=\"currentColor\"><path d=\"M8 34C18 24 24 24 32 34C40 44 46 44 56 34\" stroke-width=\"3\"/><path d=\"M20 34A12 12 0 0 1 44 34\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M14 46C22 40 26 40 32 46C38 52 42 52 50 46\" stroke-width=\"2\"/><circle cx=\"32\" cy=\"14\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"17\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"44\" cy=\"17\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#7cc4ff\" stroke=\"currentColor\"><path d=\"M12 16C12 8 52 8 52 16L52 48C52 56 12 56 12 48Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M12 16C12 24 52 24 52 16M12 27C12 35 52 35 52 27M12 38C12 46 52 46 52 38\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Play back","does":"Takes her to the Sleep space of this star.","effects":[{"do":"warp","to":"the Sleep space of this star"}]}],"blueprint":["ACC","AAG"],"made_of":["Latent","Data"],"durability":3,"attributes":{"format":"cloudy","length":"one night"},"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.9,"does":"Walking costs her 10% less energy."}],"on_use":[0],"use_reaches":"her"}},{"code":"GATTAC","name":"Alarm clock","level":2,"kind":"Thinking machines","what":"It believes in tomorrow.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#7cc4ff\" stroke=\"currentColor\"><path d=\"M17 24A15 15 0 1 1 47 24A15 15 0 1 1 17 24Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32.0 15.0L34.0 21.2L40.6 21.2L35.3 25.1L37.3 31.3L32.0 27.4L26.7 31.3L28.7 25.1L23.4 21.2L30.0 21.2Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M23 37L18 57L32 49L46 57L41 37\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#8fd694\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"20\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"32\" cy=\"32\" r=\"11\"/><path d=\"M32 8L32 12M32 52L32 56M8 32L12 32M52 32L56 32M15 15L18 18M46 46L49 49M49 15L46 18M18 46L15 49\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Set it","does":"Ends every bad effect on her, or on one creature beside her. Gives 30 energy to her.","effects":[{"do":"clear_effects","which":"harmful","radius":1.5},{"do":"energy","amount":30}]}],"blueprint":["GAT","TAC"],"made_of":["Reward","Spore"],"durability":8,"attributes":{"snooze":true,"forgiven":false},"on_her":{"in_hand":[{"stat":"bad_effect_seconds","factor":0.9,"does":"Bad effects on her end 10% sooner."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"TCAGAT","name":"Recommendation box","level":2,"kind":"Thinking machines","what":"If she liked that, she may like this.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#c79bff\" stroke=\"currentColor\"><path d=\"M12 8L12 52L58 52M12 52L30 34\" stroke-width=\"3\"/><circle cx=\"26\" cy=\"20\" r=\"3.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"16\" r=\"3.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"33\" cy=\"24\" r=\"3.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"46\" cy=\"38\" r=\"3.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"51\" cy=\"33\" r=\"3.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"44\" cy=\"31\" r=\"3.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"30\" cy=\"20\" r=\"10\"/><circle cx=\"47\" cy=\"34\" r=\"9\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#7cc4ff\" stroke=\"currentColor\"><path d=\"M17 24A15 15 0 1 1 47 24A15 15 0 1 1 17 24Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32.0 15.0L34.0 21.2L40.6 21.2L35.3 25.1L37.3 31.3L32.0 27.4L26.7 31.3L28.7 25.1L23.4 21.2L30.0 21.2Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M23 37L18 57L32 49L46 57L41 37\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Suggest","does":"Brings her any one fundamental lying on this map.","effects":[{"do":"bring_entity","what":"any fundamental on this map"}]}],"blueprint":["TCA","GAT"],"made_of":["Embedding","Reward"],"durability":16,"attributes":{"flattering":true,"right_about":0.7},"on_her":{"in_hand":[{"stat":"gather_seconds","factor":0.9,"does":"She gathers 10% faster."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"TATGAAGGT","name":"Weather machine","level":2,"kind":"Thinking machines","what":"It predicts rain and then sends it.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(15 0) scale(0.54)\" color=\"#7cc4ff\" stroke=\"currentColor\"><path d=\"M32 8L53 20L53 44L32 56L11 44L11 20Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M11 20L32 32L53 20M32 32L32 56\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"32\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(0 33) scale(0.46)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M8 24L38 24C48 24 48 11 39 11C34 11 32 15 33 18M8 34L48 34C59 34 58 49 48 48C43 47 42 43 44 40M8 44L28 44C36 44 35 55 28 54\" stroke-width=\"3\"/></g><g transform=\"translate(34 33) scale(0.46)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M38 4L12 36L29 36L22 60L52 25L34 25Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Set the sky","does":"Carries everything within 12 cells up to 8 cells in the direction she picks. Grows 1 portion of grass and leaves in each of the 9 cells around her.","effects":[{"do":"push","radius":12,"cells":8},{"do":"grow_food","food":"Grass and leaves","cells":9,"portions":1}]}],"blueprint":["TAT","GAA","GGT"],"made_of":["Model","Breath","Thunderbolt"],"durability":5,"attributes":{"forecast":"certain","knobs":5},"on_her":{"in_hand":[{"stat":"pushed","factor":0.9,"does":"Pushes and pulls move her 10% less."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"CAGGACGAG","name":"Swarm","level":2,"kind":"Thinking machines","what":"No one is in charge, and it works.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(15 0) scale(0.54)\" color=\"#7cc4ff\" stroke=\"currentColor\"><circle cx=\"24\" cy=\"28\" r=\"9\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"24\" cy=\"28\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M24 19L22 8M16 23L7 17M15 31L6 36M19 36L14 47M31 34L48 50M48 50L58 49M48 50L49 59M31 22L38 12\" stroke-width=\"3\"/></g><g transform=\"translate(0 33) scale(0.46)\" color=\"#8fd694\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"14\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"32\" cy=\"10\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"47\" cy=\"16\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"54\" cy=\"32\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"47\" cy=\"48\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"54\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"17\" cy=\"48\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"10\" cy=\"32\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"17\" cy=\"16\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"28\" cy=\"29\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"36\" cy=\"30\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"31\" cy=\"37\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(34 33) scale(0.46)\" color=\"#7cc4ff\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"34\" r=\"22\"/><circle cx=\"32\" cy=\"34\" r=\"13\"/><circle cx=\"32\" cy=\"34\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32 34L52 12M52 12L52 5M52 12L59 12\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Release","does":"Sends her senses up to 48 cells away for 60 seconds, while she stays where she is.","effects":[{"do":"scout","radius":48,"seconds":60}]}],"blueprint":["CAG","GAC","GAG"],"made_of":["Neuron","Pollen","Goal"],"durability":6,"attributes":{"members":5000,"leader":null},"on_her":{"in_hand":[{"stat":"sense_reach","factor":1.1,"does":"Her senses reach 10% farther."}],"on_use":[0],"use_reaches":"her"}},{"code":"GGACCC","name":"Spellbook","level":2,"kind":"Scrolls and spells","what":"The margins are full of warnings.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ff9bd2\" stroke=\"currentColor\"><path d=\"M10 54L38 26\" stroke-width=\"6\"/><path d=\"M45.0 5.0L48.0 16.0L59.0 19.0L48.0 22.0L45.0 33.0L42.0 22.0L31.0 19.0L42.0 16.0Z\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"24\" cy=\"14\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"54\" cy=\"40\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"36\" cy=\"8\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"56\" cy=\"7\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#c79bff\" stroke=\"currentColor\"><path d=\"M20 9L10 9L10 55L20 55M44 9L54 9L54 55L44 55\" stroke-width=\"4\"/><path d=\"M19 21L45 21M19 32L45 32M19 43L35 43\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Read aloud","does":"No creature within 16 cells strikes for 45 seconds. Writes one pattern she knows into the body she is in, at no energy cost.","effects":[{"do":"calm","radius":16,"seconds":45},{"do":"write_pattern","energy_cost":0}]}],"blueprint":["GGA","CCC"],"made_of":["Spell","Context"],"durability":9,"attributes":{"pages":333,"bites":true},"on_her":{"in_hand":[{"stat":"strike_chance","factor":0.9,"does":"Creatures are 10% less likely to strike her."}],"on_use":[1],"use_reaches":"her and the world"}},{"code":"GGACTG","name":"Fireball","level":2,"kind":"Scrolls and spells","what":"The first thing everyone wants to learn.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ff9bd2\" stroke=\"currentColor\"><path d=\"M10 54L38 26\" stroke-width=\"6\"/><path d=\"M45.0 5.0L48.0 16.0L59.0 19.0L48.0 22.0L45.0 33.0L42.0 22.0L31.0 19.0L42.0 16.0Z\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"24\" cy=\"14\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"54\" cy=\"40\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"36\" cy=\"8\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"56\" cy=\"7\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff7a5c\" stroke=\"currentColor\"><path d=\"M10 56L16 42L30 38L46 42L54 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 36C20 34 20 24 27 17C28 22 31 22 31 18C31 12 34 8 38 5C37 14 46 18 44 28C43 33 38 36 32 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Hurl","does":"Sets 25 cells on fire for 15 seconds. Food there is lost and creatures keep away. Every creature within 10 cells flees from her for 10 seconds.","effects":[{"do":"fire","cells":25,"seconds":15},{"do":"scare","radius":10,"seconds":10}]}],"blueprint":["GGA","CTG"],"made_of":["Spell","Brimstone"],"durability":8,"attributes":{"radius_cells":3,"eyebrows":"at risk"},"on_her":{"in_hand":[{"stat":"chase_length","factor":0.9,"does":"Hunters give up on her 10% sooner."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"TTCGGA","name":"Blessing","level":2,"kind":"Scrolls and spells","what":"Kind words with weight behind them.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#fff1b8\" stroke=\"currentColor\"><path d=\"M10 40C16 56 48 56 54 40\" stroke-width=\"4\"/><path d=\"M32 40C20 32 18 24 23 19C27 15 31 18 32 22C33 18 37 15 41 19C46 24 44 32 32 40Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 4L32 9M18 8L20 12M46 8L44 12\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff9bd2\" stroke=\"currentColor\"><path d=\"M10 54L38 26\" stroke-width=\"6\"/><path d=\"M45.0 5.0L48.0 16.0L59.0 19.0L48.0 22.0L45.0 33.0L42.0 22.0L31.0 19.0L42.0 16.0Z\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"24\" cy=\"14\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"54\" cy=\"40\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"36\" cy=\"8\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"56\" cy=\"7\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Speak","does":"Ends every bad effect on her and on every creature within 8 cells. Gives 25 energy to her and every creature within 8 cells.","effects":[{"do":"clear_effects","which":"harmful","radius":8},{"do":"energy","amount":25,"radius":8}]}],"blueprint":["TTC","GGA"],"made_of":["Grace","Spell"],"durability":2,"attributes":{"language":"any","owed":0},"on_her":{"in_hand":[{"stat":"bad_effect_seconds","factor":0.9,"does":"Bad effects on her end 10% sooner."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"GTTCGA","name":"Curse","level":2,"kind":"Scrolls and spells","what":"A sentence that stays with you.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ff7a5c\" stroke=\"currentColor\"><path d=\"M8 20C20 10 28 22 38 18C46 14 46 6 38 6C33 6 32 11 35 13M8 34C22 26 32 38 46 32C58 27 56 16 48 18\" stroke-width=\"3\"/><path d=\"M8 48C20 42 30 52 42 46\" stroke-width=\"3\"/><path d=\"M42 46L52 40L50 53Z\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff9bd2\" stroke=\"currentColor\"><path d=\"M18 10L44 6L54 28L48 54L20 58L9 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M27 18L27 48M27 20L40 28L27 34M27 34L40 47\" stroke-width=\"4\"/></g></svg>","actions":[{"name":"Lay","does":"One creature within 8 cells cannot move for 40 seconds. It loses no iron. Creatures within 8 cells lose their sense of sight for 30 seconds.","effects":[{"do":"bind","radius":8,"seconds":40,"iron_loss":0},{"do":"dull_sense","sense":"sight","radius":8,"seconds":30}]}],"blueprint":["GTT","CGA"],"made_of":["Whisper","Rune"],"durability":6,"attributes":{"lifts":"at dawn","undone_by":"kindness"},"on_her":{"in_hand":[{"stat":"blows_spared","chance":0.1,"does":"10 in 100 blows against her do nothing."},{"stat":"follow_chance","factor":0.9,"does":"Creatures are 10% less likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"CCACTTGTT","name":"Contract","level":2,"kind":"Scrolls and spells","what":"Read the small part twice.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(15 0) scale(0.54)\" color=\"#c79bff\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"23\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"32\" cy=\"32\" r=\"17\"/><path d=\"M24 25L40 25M32 25L32 42\" stroke-width=\"4\"/></g><g transform=\"translate(0 33) scale(0.46)\" color=\"#ff7a5c\" stroke=\"currentColor\"><rect x=\"5\" y=\"10\" width=\"24\" height=\"14\" rx=\"7\" transform=\"rotate(45 17 17)\" stroke-width=\"4\"/><rect x=\"20\" y=\"25\" width=\"24\" height=\"14\" rx=\"7\" transform=\"rotate(45 32 32)\" stroke-width=\"4\"/><rect x=\"35\" y=\"40\" width=\"24\" height=\"14\" rx=\"7\" transform=\"rotate(45 47 47)\" stroke-width=\"4\"/></g><g transform=\"translate(34 33) scale(0.46)\" color=\"#ff7a5c\" stroke=\"currentColor\"><path d=\"M8 20C20 10 28 22 38 18C46 14 46 6 38 6C33 6 32 11 35 13M8 34C22 26 32 38 46 32C58 27 56 16 48 18\" stroke-width=\"3\"/><path d=\"M8 48C20 42 30 52 42 46\" stroke-width=\"3\"/><path d=\"M42 46L52 40L50 53Z\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Sign","does":"One creature within 8 cells follows her next 5 commands for certain.","effects":[{"do":"sure_followers","who":"one creature","radius":8,"commands":5}]}],"blueprint":["CCA","CTT","GTT"],"made_of":["Token","Chain","Whisper"],"durability":13,"attributes":{"clauses":13,"ink":"red"},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.1,"does":"Creatures are 10% more likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"TTAGAA","name":"Prayer","level":2,"kind":"Scrolls and spells","what":"Said quietly, and sent up.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#fff1b8\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"11\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32 5L32 14M32 50L32 59M5 32L14 32M50 32L59 32M13 13L19 19M45 45L51 51M51 13L45 19M19 45L13 51\" stroke-width=\"4\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M8 24L38 24C48 24 48 11 39 11C34 11 32 15 33 18M8 34L48 34C59 34 58 49 48 48C43 47 42 43 44 40M8 44L28 44C36 44 35 55 28 54\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Say","does":"Gives 40 energy to her. Her next chance is rolled 2 times, and the best roll counts.","effects":[{"do":"energy","amount":40},{"do":"next_chance","rolls":2,"keep":"best"}]}],"blueprint":["TTA","GAA"],"made_of":["Light","Breath"],"durability":3,"attributes":{"answered":"sometimes","words":"few"},"on_her":{"in_hand":[{"stat":"energy_per_second","add":0.1,"does":"She gains 0.1 energy a second."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"GGCTGT","name":"Summoning circle","level":2,"kind":"Scrolls and spells","what":"Draw it carefully. Something will use it.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ff9bd2\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"24\"/><circle cx=\"32\" cy=\"32\" r=\"18\"/><path d=\"M32 14L47.6 41L16.4 41Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"32\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M32 6C46 6 53 28 53 38C53 50 44 58 32 58C20 58 11 50 11 38C11 28 18 6 32 6Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M12 34L21 28L28 36L36 27L43 36L52 30\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"46\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Call","does":"One new creature of any species that lives in this zone is born beside her.","effects":[{"do":"new_creature","species":"any that lives in this zone"}]}],"blueprint":["GGC","TGT"],"made_of":["Ward","World egg"],"durability":2,"attributes":{"chalk":"white","candles":6},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.1,"does":"Creatures are 10% more likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"CGAAAC","name":"Haste charm","level":2,"kind":"Scrolls and spells","what":"Everything else slows down politely.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ff9bd2\" stroke=\"currentColor\"><path d=\"M18 10L44 6L54 28L48 54L20 58L9 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M27 18L27 48M27 20L40 28L27 34M27 34L40 47\" stroke-width=\"4\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M32 9A23 23 0 1 0 55 32L41 32L37 22L32 22Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M41 10L54 10L54 23L46 23L46 17L41 17Z\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Trace","does":"Triples her speed for 30 seconds. Halves the time her messages take for 30 seconds.","effects":[{"do":"boost","what":"speed","seconds":30,"factor":3},{"do":"boost","what":"message_seconds","seconds":30,"factor":0.5}]}],"blueprint":["CGA","AAC"],"made_of":["Rune","Enzyme"],"durability":6,"attributes":{"lasts":"never enough","glyph":"double"},"on_her":{"in_hand":[{"stat":"speed","factor":1.1,"does":"She moves 10% faster."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"CAGAGA","name":"Mind link","level":2,"kind":"Scrolls and spells","what":"Two heads, one thought.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#7cc4ff\" stroke=\"currentColor\"><circle cx=\"24\" cy=\"28\" r=\"9\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"24\" cy=\"28\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M24 19L22 8M16 23L7 17M15 31L6 36M19 36L14 47M31 34L48 50M48 50L58 49M48 50L49 59M31 22L38 12\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff9bd2\" stroke=\"currentColor\"><path d=\"M32 6C44 22 52 30 52 40A20 18 0 0 1 12 40C12 30 20 22 32 6Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32.0 28.0L34.3 36.7L43.0 39.0L34.3 41.3L32.0 50.0L29.7 41.3L21.0 39.0L29.7 36.7Z\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Join","does":"Moves up to 50 energy between her and any creature within 16 cells, either way. One creature within 16 cells follows her next 2 commands for certain.","effects":[{"do":"move_energy","amount":50,"radius":16},{"do":"sure_followers","who":"one creature","radius":16,"commands":2}]}],"blueprint":["CAG","AGA"],"made_of":["Neuron","Mana"],"durability":16,"attributes":{"privacy":"low","distance_cells":16},"on_her":{"in_hand":[{"stat":"energy_costs","factor":0.9,"does":"Everything costs her 10% less energy."}],"on_use":[0],"use_reaches":"her and the world"}},{"code":"TGGCGA","name":"Star chart","level":2,"kind":"Scrolls and spells","what":"The sky, written down so it can be read indoors.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M8 18L20 12L31 22L42 28L38 44L56 48L58 32L42 28\" stroke-width=\"2\"/><circle cx=\"8\" cy=\"18\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"12\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"31\" cy=\"22\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"42\" cy=\"28\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"38\" cy=\"44\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"56\" cy=\"48\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"58\" cy=\"32\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff9bd2\" stroke=\"currentColor\"><path d=\"M18 10L44 6L54 28L48 54L20 58L9 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M27 18L27 48M27 20L40 28L27 34M27 34L40 47\" stroke-width=\"4\"/></g></svg>","actions":[{"name":"Read","does":"Takes her to orbit around any body of this star; Space only.","effects":[{"do":"warp","to":"orbit around any body of this star; Space only"}]}],"blueprint":["TGG","CGA"],"made_of":["Constellation","Rune"],"durability":6,"attributes":{"stars":64,"up_to_date":false},"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.9,"does":"Walking costs her 10% less energy."}],"on_use":[0],"use_reaches":"her"}},{"code":"GCCCGA","name":"Script of change","level":2,"kind":"Scrolls and spells","what":"Copy it badly on purpose.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#c79bff\" stroke=\"currentColor\"><path d=\"M26 36L26 14A6 6 0 0 1 38 14L38 36A11 11 0 1 1 26 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"45\" r=\"6\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32 45L32 22\" stroke-width=\"4\"/><path d=\"M45 14L52 14M45 23L50 23M45 32L52 32\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff9bd2\" stroke=\"currentColor\"><path d=\"M18 10L44 6L54 28L48 54L20 58L9 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M27 18L27 48M27 20L40 28L27 34M27 34L40 47\" stroke-width=\"4\"/></g></svg>","actions":[{"name":"Copy out","does":"Writes one pattern she knows into the body she is in, at no energy cost. Two creatures of one species within 8 cells of her breed now, if they have the energy.","effects":[{"do":"write_pattern","energy_cost":0},{"do":"breed_now","radius":8}]}],"blueprint":["GCC","CGA"],"made_of":["Temperature","Rune"],"durability":6,"attributes":{"errors":"welcome","drafts":4},"on_her":{"in_hand":[{"stat":"pattern_cost","factor":0.9,"does":"Writing a pattern costs 10% less energy."}],"on_use":[0],"use_reaches":"her and the world"}},{"code":"TGCGGA","name":"Silence","level":2,"kind":"Scrolls and spells","what":"A word that takes all the others away.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ff9bd2\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"14\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M8 40C4 30 16 14 34 12C50 10 62 20 58 30M56 24C60 34 48 50 30 52C14 54 2 44 6 34\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff9bd2\" stroke=\"currentColor\"><path d=\"M10 54L38 26\" stroke-width=\"6\"/><path d=\"M45.0 5.0L48.0 16.0L59.0 19.0L48.0 22.0L45.0 33.0L42.0 22.0L31.0 19.0L42.0 16.0Z\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"24\" cy=\"14\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"54\" cy=\"40\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"36\" cy=\"8\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"56\" cy=\"7\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Shh","does":"No message can be understood within 24 cells for 30 seconds.","effects":[{"do":"jam_channels","radius":24,"seconds":30}]}],"blueprint":["TGC","GGA"],"made_of":["Void","Spell"],"durability":6,"attributes":{"syllables":0,"loud":false},"on_her":{"in_hand":[{"stat":"message_fading","factor":0.9,"does":"Her messages fade 10% less on the way."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"TGGGCA","name":"Prophecy","level":2,"kind":"Scrolls and spells","what":"It is true, but not the way she thinks.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M8 18L20 12L31 22L42 28L38 44L56 48L58 32L42 28\" stroke-width=\"2\"/><circle cx=\"8\" cy=\"18\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"12\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"31\" cy=\"22\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"42\" cy=\"28\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"38\" cy=\"44\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"56\" cy=\"48\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"58\" cy=\"32\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#c79bff\" stroke=\"currentColor\"><path d=\"M8 12L56 12L56 44L30 44L18 56L18 44L8 44Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M18 22L26 28L18 34M31 34L44 34\" stroke-width=\"4\"/></g></svg>","actions":[{"name":"Unroll","does":"Names one task on this map. Finishing it raises her skill by 1 for good.","effects":[{"do":"give_task","reward":{"skill":1},"permanent":true}]}],"blueprint":["TGG","GCA"],"made_of":["Constellation","Prompt"],"durability":8,"attributes":{"verses":4,"avoidable":false},"on_her":{"in_hand":[{"stat":"chance","factor":1.1,"does":"Every chance she takes is 10% better."}],"on_use":[0],"use_reaches":"her"}},{"code":"AGTCTC","name":"Lullaby","level":2,"kind":"Scrolls and spells","what":"Even the wolves lie down.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M24 46L24 14L48 9L48 40\" stroke-width=\"4\"/><circle cx=\"17\" cy=\"47\" r=\"7\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"41\" cy=\"41\" r=\"7\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M6 24C10 20 10 16 6 12M57 30C53 26 53 22 57 18\" stroke-width=\"2\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#fff1b8\" stroke=\"currentColor\"><path d=\"M10 54C24 46 40 30 52 10\" stroke-width=\"3\"/><path d=\"M22 46C12 44 10 36 10 32C20 32 24 40 22 46ZM32 37C22 34 20 26 21 21C30 22 34 30 32 37ZM42 26C34 22 33 14 34 9C42 11 45 19 42 26ZM28 42C32 50 40 50 46 48C42 40 34 38 28 42ZM39 31C44 38 51 37 56 34C51 27 44 27 39 31Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"2\"/></g></svg>","actions":[{"name":"Sing","does":"No creature within 24 cells strikes for 60 seconds.","effects":[{"do":"calm","radius":24,"seconds":60}]}],"blueprint":["AGT","CTC"],"made_of":["Siren song","Olive branch"],"durability":5,"attributes":{"verses":2,"sung_by":"whoever is awake"},"on_her":{"in_hand":[{"stat":"strike_chance","factor":0.9,"does":"Creatures are 10% less likely to strike her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"TTTACC","name":"Illusion","level":2,"kind":"Scrolls and spells","what":"It is not there, and it is convincing.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ff7a5c\" stroke=\"currentColor\"><circle cx=\"24\" cy=\"12\" r=\"7\"/><path d=\"M24 19L24 38M14 26L34 26M24 38L16 54M24 38L32 54\" stroke-width=\"4\"/><path d=\"M32 54L16 54L34 60L58 60C62 58 60 54 56 54L44 55Z\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#c79bff\" stroke=\"currentColor\"><path d=\"M8 34C18 24 24 24 32 34C40 44 46 44 56 34\" stroke-width=\"3\"/><path d=\"M20 34A12 12 0 0 1 44 34\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M14 46C22 40 26 40 32 46C38 52 42 52 50 46\" stroke-width=\"2\"/><circle cx=\"32\" cy=\"14\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"17\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"44\" cy=\"17\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Weave","does":"Sends her senses up to 16 cells away for 30 seconds, while she stays where she is. No creature can sense her for 30 seconds.","effects":[{"do":"scout","radius":16,"seconds":30},{"do":"hide","seconds":30}]}],"blueprint":["TTT","ACC"],"made_of":["Shadow","Latent"],"durability":3,"attributes":{"holds_up_to":"a glance","weight":0},"on_her":{"in_hand":[{"stat":"sense_reach","factor":1.1,"does":"Her senses reach 10% farther."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"TCTGGA","name":"Recall","level":2,"kind":"Scrolls and spells","what":"The last word of the way home.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ffc66b\" stroke=\"currentColor\"><path d=\"M32 6L46 26L32 46L18 26Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 6L32 46M18 26L46 26\" stroke-width=\"2\"/><path d=\"M14 50C14 44 50 44 50 50C50 58 14 58 14 50Z\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff9bd2\" stroke=\"currentColor\"><path d=\"M10 54L38 26\" stroke-width=\"6\"/><path d=\"M45.0 5.0L48.0 16.0L59.0 19.0L48.0 22.0L45.0 33.0L42.0 22.0L31.0 19.0L42.0 16.0Z\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"24\" cy=\"14\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"54\" cy=\"40\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"36\" cy=\"8\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"56\" cy=\"7\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Say it","does":"Takes her to the last crossing, portal or door she used. Gives 20 energy to her.","effects":[{"do":"warp","to":"the last crossing, portal or door she used"},{"do":"energy","amount":20}]}],"blueprint":["TCT","GGA"],"made_of":["Save point","Spell"],"durability":8,"attributes":{"syllables":2,"works_from":"anywhere"},"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.9,"does":"Walking costs her 10% less energy."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"CACAGGGAA","name":"Boat","level":2,"kind":"Places and vehicles","what":"Ribs, a mast and somewhere to go.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(15 0) scale(0.54)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M20 36L36 20C33 13 40 7 45 12C46 14 46 16 46 18C48 18 50 18 52 19C57 24 51 31 44 28L28 44C31 51 24 57 19 52C18 50 18 48 18 46C16 46 14 46 12 45C7 40 13 33 20 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></g><g transform=\"translate(0 33) scale(0.46)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M32 58L32 10M16 12L16 24C16 34 48 34 48 24L48 12\" stroke-width=\"4\"/><path d=\"M32 3L38 14L26 14Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M16 6L21 16L11 16Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M48 6L53 16L43 16Z\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(34 33) scale(0.46)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M8 24L38 24C48 24 48 11 39 11C34 11 32 15 33 18M8 34L48 34C59 34 58 49 48 48C43 47 42 43 44 40M8 44L28 44C36 44 35 55 28 54\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Set sail","does":"She moves three times as fast toward one place she names, until she gets there.","effects":[{"do":"move_to","speed_factor":3}]}],"blueprint":["CAC","AGG","GAA"],"made_of":["Bone","Trident","Breath"],"durability":9,"attributes":{"masts":1,"name":"not yet"},"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.9,"does":"Walking costs her 10% less energy."}],"on_use":[0],"use_reaches":"her"}},{"code":"ATGCGT","name":"Ferry","level":2,"kind":"Places and vehicles","what":"It goes across, comes back, and never asks why.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ff7a5c\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"22\" r=\"16\" fill=\"currentColor\" fill-opacity=\".25\"/><path d=\"M26 22L38 22M32 16L32 28\" stroke-width=\"3\"/><path d=\"M6 44L58 44C54 56 46 58 32 58C18 58 10 56 6 44Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M18 14L46 14L42 22L42 42L46 50L18 50L22 42L22 22Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M22 26L42 23M22 32L42 29M22 38L42 35\" stroke-width=\"2\"/><path d=\"M42 40C54 38 60 46 52 52C46 57 52 62 60 58\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Cross","does":"A creature that died within 12 cells in the last 60 seconds is born again as its own species.","effects":[{"do":"rebirth","within_seconds":60,"radius":12}]}],"blueprint":["ATG","CGT"],"made_of":["Ferry coin","Thread"],"durability":6,"attributes":{"fare":"one coin","story":"Greek"},"on_her":{"in_hand":[{"stat":"rest_cost","factor":0.9,"does":"Resting costs her 10% less energy."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"TGTCCTCTA","name":"Ark","level":2,"kind":"Places and vehicles","what":"Two of everything, and one window.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(15 0) scale(0.54)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M32 6C46 6 53 28 53 38C53 50 44 58 32 58C20 58 11 50 11 38C11 28 18 6 32 6Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M12 34L21 28L28 36L36 27L43 36L52 30\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"46\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(0 33) scale(0.46)\" color=\"#ffc66b\" stroke=\"currentColor\"><path d=\"M32 7L53 14C54 34 48 48 32 57C16 48 10 34 11 14Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M26 18C40 25 24 33 38 40M38 18C24 25 40 33 26 40\" stroke-width=\"3\"/></g><g transform=\"translate(34 33) scale(0.46)\" color=\"#fff1b8\" stroke=\"currentColor\"><path d=\"M8 40C8 24 20 18 32 18C44 18 56 24 56 40C56 50 8 50 8 40Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M20 26L25 36M31 24L36 34M42 26L47 36\" stroke-width=\"3\"/><circle cx=\"16\" cy=\"10\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"7\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"48\" cy=\"10\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Shelter","does":"She holds fast for 60 seconds. Blows and traps cannot hurt her. Gives 50 energy to her and every creature within 8 cells.","effects":[{"do":"hold_fast","seconds":60},{"do":"energy","amount":50,"radius":8}]}],"blueprint":["TGT","CCT","CTA"],"made_of":["World egg","Shield","Manna"],"durability":2,"attributes":{"length_cubits":300,"story":"Genesis"},"on_her":{"in_hand":[{"stat":"pushed","factor":0.9,"does":"Pushes and pulls move her 10% less."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"CAATTAATC","name":"Garden","level":2,"kind":"Places and vehicles","what":"The first place anyone was happy.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(15 0) scale(0.54)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M32 56C18 56 15 42 21 33C25 27 32 24 32 24C32 24 39 27 43 33C49 42 46 56 32 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 24C32 15 37 10 46 9C46 18 40 23 32 24M32 24C31 18 27 15 20 15\" stroke-width=\"3\"/></g><g transform=\"translate(0 33) scale(0.46)\" color=\"#fff1b8\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"11\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32 5L32 14M32 50L32 59M5 32L14 32M50 32L59 32M13 13L19 19M45 45L51 51M51 13L45 19M19 45L13 51\" stroke-width=\"4\"/></g><g transform=\"translate(34 33) scale(0.46)\" color=\"#fff1b8\" stroke=\"currentColor\"><path d=\"M12 28L52 28C52 42 44 48 36 48L36 54L46 58L18 58L28 54L28 48C20 48 12 42 12 28Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M22 20C22 14 28 14 28 8M36 20C36 14 42 14 42 8\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Tend","does":"Grows 2 portions of grass and leaves in each of the 25 cells around her. No creature within 8 cells strikes for 60 seconds.","effects":[{"do":"grow_food","food":"Grass and leaves","cells":25,"portions":2},{"do":"calm","radius":8,"seconds":60}]}],"blueprint":["CAA","TTA","ATC"],"made_of":["Seed","Light","Living water"],"durability":3,"attributes":{"gate":"open","apples":"one tree"},"on_her":{"in_hand":[{"stat":"food_energy","factor":1.1,"does":"What she eats gives 10% more energy."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"CTTACCCGA","name":"Labyrinth","level":2,"kind":"Places and vehicles","what":"It is only one path. It just does not look it.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(15 0) scale(0.54)\" color=\"#ff7a5c\" stroke=\"currentColor\"><rect x=\"5\" y=\"10\" width=\"24\" height=\"14\" rx=\"7\" transform=\"rotate(45 17 17)\" stroke-width=\"4\"/><rect x=\"20\" y=\"25\" width=\"24\" height=\"14\" rx=\"7\" transform=\"rotate(45 32 32)\" stroke-width=\"4\"/><rect x=\"35\" y=\"40\" width=\"24\" height=\"14\" rx=\"7\" transform=\"rotate(45 47 47)\" stroke-width=\"4\"/></g><g transform=\"translate(0 33) scale(0.46)\" color=\"#c79bff\" stroke=\"currentColor\"><path d=\"M8 34C18 24 24 24 32 34C40 44 46 44 56 34\" stroke-width=\"3\"/><path d=\"M20 34A12 12 0 0 1 44 34\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M14 46C22 40 26 40 32 46C38 52 42 52 50 46\" stroke-width=\"2\"/><circle cx=\"32\" cy=\"14\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"17\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"44\" cy=\"17\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(34 33) scale(0.46)\" color=\"#ff9bd2\" stroke=\"currentColor\"><path d=\"M18 10L44 6L54 28L48 54L20 58L9 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M27 18L27 48M27 20L40 28L27 34M27 34L40 47\" stroke-width=\"4\"/></g></svg>","actions":[{"name":"Enter","does":"Makes a circle of 8 cells that no creature can enter for 120 seconds.","effects":[{"do":"barrier","radius":8,"seconds":120}]}],"blueprint":["CTT","ACC","CGA"],"made_of":["Chain","Latent","Rune"],"durability":3,"attributes":{"turns":33,"center":"occupied"},"on_her":{"in_hand":[{"stat":"chase_length","factor":0.9,"does":"Hunters give up on her 10% sooner."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"TTAGAG","name":"Lighthouse","level":2,"kind":"Places and vehicles","what":"It stays, so that others can go.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#fff1b8\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"11\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32 5L32 14M32 50L32 59M5 32L14 32M50 32L59 32M13 13L19 19M45 45L51 51M51 13L45 19M19 45L13 51\" stroke-width=\"4\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#7cc4ff\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"34\" r=\"22\"/><circle cx=\"32\" cy=\"34\" r=\"13\"/><circle cx=\"32\" cy=\"34\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32 34L52 12M52 12L52 5M52 12L59 12\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Turn on","does":"Lights every cell within 32 of her for 90 seconds. Every creature within 32 cells comes toward her for 20 seconds.","effects":[{"do":"light","radius":32,"seconds":90},{"do":"gather","radius":32,"seconds":20}]}],"blueprint":["TTA","GAG"],"made_of":["Light","Goal"],"durability":3,"attributes":{"flashes_every_seconds":8,"keeper":1},"on_her":{"in_hand":[{"stat":"dark_vision","factor":1.1,"does":"She sees 10% farther where there is little light."}],"on_use":[0],"use_reaches":"her and the world"}},{"code":"GACAAAGAG","name":"Hive","level":2,"kind":"Places and vehicles","what":"A city that hums.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(15 0) scale(0.54)\" color=\"#8fd694\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"14\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"32\" cy=\"10\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"47\" cy=\"16\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"54\" cy=\"32\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"47\" cy=\"48\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"54\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"17\" cy=\"48\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"10\" cy=\"32\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"17\" cy=\"16\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"28\" cy=\"29\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"36\" cy=\"30\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"31\" cy=\"37\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(0 33) scale(0.46)\" color=\"#8fd694\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"23\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"37\" cy=\"29\" r=\"8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"28\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"24\" cy=\"43\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"42\" cy=\"44\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"23\" cy=\"19\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(34 33) scale(0.46)\" color=\"#7cc4ff\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"34\" r=\"22\"/><circle cx=\"32\" cy=\"34\" r=\"13\"/><circle cx=\"32\" cy=\"34\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32 34L52 12M52 12L52 5M52 12L59 12\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Wake","does":"Two creatures of one species within 16 cells of her breed now, if they have the energy. Grows 2 portions of nectar in each of the 9 cells around her.","effects":[{"do":"breed_now","radius":16},{"do":"grow_food","food":"Nectar","cells":9,"portions":2}]}],"blueprint":["GAC","AAA","GAG"],"made_of":["Pollen","Cell","Goal"],"durability":2,"attributes":{"rooms":"six-sided","queen":1},"on_her":{"in_hand":[{"stat":"food_energy","factor":1.1,"does":"What she eats gives 10% more energy."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"AAAGTA","name":"Coral throne","level":2,"kind":"Places and vehicles","what":"Grown over a thousand years, for sitting on once.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#8fd694\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"23\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"37\" cy=\"29\" r=\"8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"28\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"24\" cy=\"43\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"42\" cy=\"44\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"23\" cy=\"19\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#fff1b8\" stroke=\"currentColor\"><path d=\"M10 20C10 10 54 10 54 20C54 30 10 30 10 20Z\" stroke-width=\"4\"/><path d=\"M20 58C20 42 26 38 32 38C38 38 44 42 44 58Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M4 8L8 11M60 8L56 11M32 2L32 6\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Sit","does":"Doubles her chance of being followed for 120 seconds. She holds fast for 20 seconds. Blows and traps cannot hurt her.","effects":[{"do":"boost","what":"follow_chance","seconds":120,"factor":2},{"do":"hold_fast","seconds":20}]}],"blueprint":["AAA","GTA"],"made_of":["Cell","Halo"],"durability":2,"attributes":{"polyps":"millions","comfortable":false},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.1,"does":"Creatures are 10% more likely to follow her."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"TTCTCT","name":"Shrine","level":2,"kind":"Places and vehicles","what":"Somebody left it lit.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#fff1b8\" stroke=\"currentColor\"><path d=\"M10 40C16 56 48 56 54 40\" stroke-width=\"4\"/><path d=\"M32 40C20 32 18 24 23 19C27 15 31 18 32 22C33 18 37 15 41 19C46 24 44 32 32 40Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 4L32 9M18 8L20 12M46 8L44 12\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ffc66b\" stroke=\"currentColor\"><path d=\"M32 6L46 26L32 46L18 26Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 6L32 46M18 26L46 26\" stroke-width=\"2\"/><path d=\"M14 50C14 44 50 44 50 50C50 58 14 58 14 50Z\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Rest","does":"Marks where she is. Using it again brings her back there. Fills her with energy.","effects":[{"do":"mark_then_return"},{"do":"energy","to":"full"}]}],"blueprint":["TTC","TCT"],"made_of":["Grace","Save point"],"durability":2,"attributes":{"candles":3,"visitors":"few"},"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.9,"does":"Walking costs her 10% less energy."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"ATTTATCCT","name":"Submarine","level":2,"kind":"Places and vehicles","what":"A small dry place in a large wet one.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(15 0) scale(0.54)\" color=\"#ff7a5c\" stroke=\"currentColor\"><path d=\"M6 12C12 8 52 8 58 12M12 22C18 18 46 18 52 22M18 32C24 28 40 28 46 32\" stroke-width=\"3\"/><path d=\"M24 41C28 38 36 38 40 41L32 60Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M6 12L30 58M58 12L34 58\" stroke-width=\"2\"/></g><g transform=\"translate(0 33) scale(0.46)\" color=\"#7cc4ff\" stroke=\"currentColor\"><path d=\"M32 8L53 20L53 44L32 56L11 44L11 20Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M11 20L32 32L53 20M32 32L32 56\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"32\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(34 33) scale(0.46)\" color=\"#ffc66b\" stroke=\"currentColor\"><path d=\"M32 7L53 14C54 34 48 48 32 57C16 48 10 34 11 14Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M26 18C40 25 24 33 38 40M38 18C24 25 40 33 26 40\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Dive","does":"Sends her senses up to 32 cells away for 60 seconds, while she stays where she is. The next 3 blows against her, or a creature beside her, do nothing.","effects":[{"do":"scout","radius":32,"seconds":60},{"do":"block","blows":3,"radius":1.5}]}],"blueprint":["ATT","TAT","CCT"],"made_of":["Abyss","Model","Shield"],"durability":6,"attributes":{"depth_levels":31,"periscope":true},"on_her":{"in_hand":[{"stat":"sense_reach","factor":1.1,"does":"Her senses reach 10% farther."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"TTGGAG","name":"Star ship","level":2,"kind":"Places and vehicles","what":"It fell once, and has been practicing.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ff7a5c\" stroke=\"currentColor\"><path d=\"M42.0 27.0L45.4 37.4L56.3 37.4L47.4 43.8L50.8 54.1L42.0 47.7L33.2 54.1L36.6 43.8L27.7 37.4L38.6 37.4Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M8 8L30 30M22 6L38 24M6 22L24 38\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#7cc4ff\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"34\" r=\"22\"/><circle cx=\"32\" cy=\"34\" r=\"13\"/><circle cx=\"32\" cy=\"34\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32 34L52 12M52 12L52 5M52 12L59 12\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Launch","does":"Takes her to orbit around any body of this star; Space only. Doubles her speed for 30 seconds.","effects":[{"do":"warp","to":"orbit around any body of this star; Space only"},{"do":"boost","what":"speed","seconds":30,"factor":2}]}],"blueprint":["TTG","GAG"],"made_of":["Fallen star","Goal"],"durability":6,"attributes":{"crew":1,"fuel":"regret"},"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.9,"does":"Walking costs her 10% less energy."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"GAACTGCGT","name":"Balloon","level":2,"kind":"Places and vehicles","what":"Hot air, put to good use.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(15 0) scale(0.54)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M8 24L38 24C48 24 48 11 39 11C34 11 32 15 33 18M8 34L48 34C59 34 58 49 48 48C43 47 42 43 44 40M8 44L28 44C36 44 35 55 28 54\" stroke-width=\"3\"/></g><g transform=\"translate(0 33) scale(0.46)\" color=\"#ff7a5c\" stroke=\"currentColor\"><path d=\"M10 56L16 42L30 38L46 42L54 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 36C20 34 20 24 27 17C28 22 31 22 31 18C31 12 34 8 38 5C37 14 46 18 44 28C43 33 38 36 32 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></g><g transform=\"translate(34 33) scale(0.46)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M18 14L46 14L42 22L42 42L46 50L18 50L22 42L22 22Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M22 26L42 23M22 32L42 29M22 38L42 35\" stroke-width=\"2\"/><path d=\"M42 40C54 38 60 46 52 52C46 57 52 62 60 58\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Rise","does":"Adds 2 to her speed for 60 seconds. Sends her senses up to 24 cells away for 30 seconds, while she stays where she is.","effects":[{"do":"boost","what":"speed","seconds":60,"add":2},{"do":"scout","radius":24,"seconds":30}]}],"blueprint":["GAA","CTG","CGT"],"made_of":["Breath","Brimstone","Thread"],"durability":8,"attributes":{"basket":"wicker","steering":"hopeful"},"on_her":{"in_hand":[{"stat":"speed","factor":1.1,"does":"She moves 10% faster."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"CTGCTA","name":"Camp","level":2,"kind":"Places and vehicles","what":"A fire, some bread, and the dark kept back.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ff7a5c\" stroke=\"currentColor\"><path d=\"M10 56L16 42L30 38L46 42L54 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 36C20 34 20 24 27 17C28 22 31 22 31 18C31 12 34 8 38 5C37 14 46 18 44 28C43 33 38 36 32 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#fff1b8\" stroke=\"currentColor\"><path d=\"M8 40C8 24 20 18 32 18C44 18 56 24 56 40C56 50 8 50 8 40Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M20 26L25 36M31 24L36 34M42 26L47 36\" stroke-width=\"3\"/><circle cx=\"16\" cy=\"10\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"7\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"48\" cy=\"10\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Make camp","does":"Gives 50 energy to her and every creature within 4 cells. Lights every cell within 8 of her for 60 seconds.","effects":[{"do":"energy","amount":50,"radius":4},{"do":"light","radius":8,"seconds":60}]}],"blueprint":["CTG","CTA"],"made_of":["Brimstone","Manna"],"durability":7,"attributes":{"tents":2,"stories":"long"},"on_her":{"in_hand":[{"stat":"energy_per_second","add":0.1,"does":"She gains 0.1 energy a second."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"TGGCAC","name":"Bridge","level":2,"kind":"Places and vehicles","what":"Two edges that decided to be friends.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M8 18L20 12L31 22L42 28L38 44L56 48L58 32L42 28\" stroke-width=\"2\"/><circle cx=\"8\" cy=\"18\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"12\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"31\" cy=\"22\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"42\" cy=\"28\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"38\" cy=\"44\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"56\" cy=\"48\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"58\" cy=\"32\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M20 36L36 20C33 13 40 7 45 12C46 14 46 16 46 18C48 18 50 18 52 19C57 24 51 31 44 28L28 44C31 51 24 57 19 52C18 50 18 48 18 46C16 46 14 46 12 45C7 40 13 33 20 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Cross","does":"Takes her to the nearest portal on this map.","effects":[{"do":"warp","to":"the nearest portal on this map"}]}],"blueprint":["TGG","CAC"],"made_of":["Constellation","Bone"],"durability":8,"attributes":{"arches":7,"toll":0},"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.9,"does":"Walking costs her 10% less energy."}],"on_use":[0],"use_reaches":"her"}},{"code":"CTGAGGCAT","name":"Forge","level":2,"kind":"Places and vehicles","what":"Where the sea god's smith keeps his temper.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(15 0) scale(0.54)\" color=\"#ff7a5c\" stroke=\"currentColor\"><path d=\"M10 56L16 42L30 38L46 42L54 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 36C20 34 20 24 27 17C28 22 31 22 31 18C31 12 34 8 38 5C37 14 46 18 44 28C43 33 38 36 32 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></g><g transform=\"translate(0 33) scale(0.46)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M32 58L32 10M16 12L16 24C16 34 48 34 48 24L48 12\" stroke-width=\"4\"/><path d=\"M32 3L38 14L26 14Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M16 6L21 16L11 16Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M48 6L53 16L43 16Z\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(34 33) scale(0.46)\" color=\"#7cc4ff\" stroke=\"currentColor\"><path d=\"M20 24L44 24L54 54L10 54Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"16\" r=\"7\"/><path d=\"M24 40L40 40M32 32L32 48\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Work","does":"Adds 24 uses to another entity she carries, up to what it started with.","effects":[{"do":"mend_entity","uses":24}]}],"blueprint":["CTG","AGG","CAT"],"made_of":["Brimstone","Trident","Weight"],"durability":8,"attributes":{"heat_c":1400,"apprentice":"needed"},"on_her":{"in_hand":[{"stat":"gather_seconds","factor":0.9,"does":"She gathers 10% faster."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"ATATTA","name":"Gate of pearl","level":2,"kind":"Places and vehicles","what":"It is never shut. People just stop in front of it.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#fff1b8\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"28\" r=\"13\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"28\" cy=\"24\" r=\"3.5\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M6 36C10 54 54 54 58 36M6 36C16 44 48 44 58 36M18 41L20 49M32 42L32 50M46 41L44 49\" stroke-width=\"2\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#fff1b8\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"11\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32 5L32 14M32 50L32 59M5 32L14 32M50 32L59 32M13 13L19 19M45 45L51 51M51 13L45 19M19 45L13 51\" stroke-width=\"4\"/></g></svg>","actions":[{"name":"Pass through","does":"Takes her to any world she has visited.","effects":[{"do":"warp","to":"any world she has visited"}]}],"blueprint":["ATA","TTA"],"made_of":["Pearl","Light"],"durability":3,"attributes":{"gates":12,"keeper":"kind"},"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.9,"does":"Walking costs her 10% less energy."}],"on_use":[0],"use_reaches":"her"}},{"code":"TAAAGACGG","name":"Philosopher's stone","level":2,"kind":"Relics","what":"It turns anything into what it wanted to be.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(15 0) scale(0.54)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M14 40L26 30L38 40L50 30M26 30L26 16\" stroke-width=\"3\"/><circle cx=\"12\" cy=\"42\" r=\"6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"26\" cy=\"13\" r=\"6\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"26\" cy=\"30\" r=\"5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"38\" cy=\"41\" r=\"5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"52\" cy=\"28\" r=\"6\" fill=\"currentColor\" fill-opacity=\".25\"/></g><g transform=\"translate(0 33) scale(0.46)\" color=\"#ff9bd2\" stroke=\"currentColor\"><path d=\"M32 6C44 22 52 30 52 40A20 18 0 0 1 12 40C12 30 20 22 32 6Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32.0 28.0L34.3 36.7L43.0 39.0L34.3 41.3L32.0 50.0L29.7 41.3L21.0 39.0L29.7 36.7Z\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(34 33) scale(0.46)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M32 20C24 12 8 16 9 34C10 48 22 58 32 53C42 58 54 48 55 34C56 16 40 12 32 20Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 20C32 14 34 9 38 6\" stroke-width=\"3\"/><path d=\"M36 13C42 6 50 8 52 11C46 17 40 16 36 13Z\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Transmute","does":"Brings her any one fundamental lying on this map.","effects":[{"do":"bring_entity","what":"any fundamental on this map"}]}],"blueprint":["TAA","AGA","CGG"],"made_of":["Amino acid","Mana","Golden apple"],"durability":3,"attributes":{"color":"red","lead_to_gold":true},"on_her":{"in_hand":[{"stat":"gather_seconds","factor":0.9,"does":"She gathers 10% faster."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"TGTGGG","name":"Phoenix egg","level":2,"kind":"Relics","what":"Warm, and warmer every day.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M32 6C46 6 53 28 53 38C53 50 44 58 32 58C20 58 11 50 11 38C11 28 18 6 32 6Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M12 34L21 28L28 36L36 27L43 36L52 30\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"46\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M52 6C28 8 14 24 16 48C38 48 54 32 52 6Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M8 58L40 20M24 40L23 28M24 40L36 40M31 31L31 20M31 31L43 31\" stroke-width=\"2\"/></g></svg>","actions":[{"name":"Hatch","does":"One new creature of any species that lives in this zone is born beside her. If the body she is in dies in the next 600 seconds, it comes back with 2 iron on each end.","effects":[{"do":"new_creature","species":"any that lives in this zone"},{"do":"revive_body","within_seconds":600,"iron_per_end":2}]}],"blueprint":["TGT","GGG"],"made_of":["World egg","Phoenix feather"],"durability":1,"attributes":{"shell_c":90,"cracks":1},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.1,"does":"Creatures are 10% more likely to follow her."}],"on_use":[1],"use_reaches":"her and the world"}},{"code":"ACTGTT","name":"Pandora's box","level":2,"kind":"Relics","what":"Everything got out except one thing.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ffc66b\" stroke=\"currentColor\"><path d=\"M10 30C10 14 54 14 54 30L54 54L10 54Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M10 32L54 32\" stroke-width=\"3\"/><path d=\"M27 27L37 27L37 41L27 41Z\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"18\" cy=\"10\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"7\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"46\" cy=\"10\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff7a5c\" stroke=\"currentColor\"><path d=\"M8 20C20 10 28 22 38 18C46 14 46 6 38 6C33 6 32 11 35 13M8 34C22 26 32 38 46 32C58 27 56 16 48 18\" stroke-width=\"3\"/><path d=\"M8 48C20 42 30 52 42 46\" stroke-width=\"3\"/><path d=\"M42 46L52 40L50 53Z\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Open","does":"Every creature within 16 cells flees from her for 20 seconds. Her next chance is rolled 4 times, and the best roll counts.","effects":[{"do":"scare","radius":16,"seconds":20},{"do":"next_chance","rolls":4,"keep":"best"}]}],"blueprint":["ACT","GTT"],"made_of":["Treasure","Whisper"],"durability":1,"attributes":{"left_inside":"hope","story":"Greek"},"on_her":{"in_hand":[{"stat":"chase_length","factor":0.9,"does":"Hunters give up on her 10% sooner."}],"on_use":[1],"use_reaches":"her and the world"}},{"code":"ATCGCG","name":"Holy grail","level":2,"kind":"Relics","what":"It is a plain cup. That is the test.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#fff1b8\" stroke=\"currentColor\"><path d=\"M12 28L52 28C52 42 44 48 36 48L36 54L46 58L18 58L28 54L28 48C20 48 12 42 12 28Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M22 20C22 14 28 14 28 8M36 20C36 14 42 14 42 8\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ffc66b\" stroke=\"currentColor\"><path d=\"M14 12L46 12C52 12 52 22 46 22L46 46C46 54 54 54 54 46L24 46C24 54 18 56 14 50Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M31 18L31 32\" stroke-width=\"5\"/><circle cx=\"31\" cy=\"40\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Drink","does":"Fills her with energy. Ends every bad effect on her and on every creature within 8 cells.","effects":[{"do":"energy","to":"full"},{"do":"clear_effects","which":"harmful","radius":8}]}],"blueprint":["ATC","GCG"],"made_of":["Living water","Quest"],"durability":1,"attributes":{"material":"wood","found_by":"the kind"},"on_her":{"in_hand":[{"stat":"energy_per_second","add":0.1,"does":"She gains 0.1 energy a second."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"CGCTTC","name":"Soul gem","level":2,"kind":"Relics","what":"Someone is still in there, and well.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ff9bd2\" stroke=\"currentColor\"><path d=\"M32 6L44 20L44 44L32 58L20 44L20 20Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M20 20L32 26L44 20M32 26L32 58\" stroke-width=\"2\"/><path d=\"M9 26L9 42M55 26L55 42\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#fff1b8\" stroke=\"currentColor\"><path d=\"M10 40C16 56 48 56 54 40\" stroke-width=\"4\"/><path d=\"M32 40C20 32 18 24 23 19C27 15 31 18 32 22C33 18 37 15 41 19C46 24 44 32 32 40Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 4L32 9M18 8L20 12M46 8L44 12\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Hold","does":"One creature near her fills with energy and will follow her for good.","effects":[{"do":"befriend","radius":4,"energy":"full","permanent":true}]}],"blueprint":["CGC","TTC"],"made_of":["Crystal","Grace"],"durability":2,"attributes":{"facets":9,"warm":true},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.1,"does":"Creatures are 10% more likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"TGCTTG","name":"Black hole","level":2,"kind":"Relics","what":"A star that fell all the way in.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ff9bd2\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"14\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M8 40C4 30 16 14 34 12C50 10 62 20 58 30M56 24C60 34 48 50 30 52C14 54 2 44 6 34\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff7a5c\" stroke=\"currentColor\"><path d=\"M42.0 27.0L45.4 37.4L56.3 37.4L47.4 43.8L50.8 54.1L42.0 47.7L33.2 54.1L36.6 43.8L27.7 37.4L38.6 37.4Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M8 8L30 30M22 6L38 24M6 22L24 38\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Let go","does":"Pulls everything within 16 cells toward one cell for 20 seconds.","effects":[{"do":"pull","radius":16,"seconds":20}]}],"blueprint":["TGC","TTG"],"made_of":["Void","Fallen star"],"durability":6,"attributes":{"edge":"one way","hair":false},"on_her":{"in_hand":[{"stat":"pushed","factor":0.9,"does":"Pushes and pulls move her 10% less."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"TAACGTAAG","name":"Double helix","level":2,"kind":"Relics","what":"A ladder that builds its own climbers.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(15 0) scale(0.54)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M14 40L26 30L38 40L50 30M26 30L26 16\" stroke-width=\"3\"/><circle cx=\"12\" cy=\"42\" r=\"6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"26\" cy=\"13\" r=\"6\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"26\" cy=\"30\" r=\"5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"38\" cy=\"41\" r=\"5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"52\" cy=\"28\" r=\"6\" fill=\"currentColor\" fill-opacity=\".25\"/></g><g transform=\"translate(0 33) scale(0.46)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M18 14L46 14L42 22L42 42L46 50L18 50L22 42L22 22Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M22 26L42 23M22 32L42 29M22 38L42 35\" stroke-width=\"2\"/><path d=\"M42 40C54 38 60 46 52 52C46 57 52 62 60 58\" stroke-width=\"3\"/></g><g transform=\"translate(34 33) scale(0.46)\" color=\"#7cc4ff\" stroke=\"currentColor\"><path d=\"M12 16C12 8 52 8 52 16L52 48C52 56 12 56 12 48Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M12 16C12 24 52 24 52 16M12 27C12 35 52 35 52 27M12 38C12 46 52 46 52 38\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Read out","does":"Writes one pattern she knows into the body she is in, at no energy cost. Makes a copy of another entity she carries. The copy has 1 use and then vanishes.","effects":[{"do":"write_pattern","energy_cost":0},{"do":"copy_entity","copy_uses":1}]}],"blueprint":["TAA","CGT","AAG"],"made_of":["Amino acid","Thread","Data"],"durability":4,"attributes":{"turns":10,"letters":4},"on_her":{"in_hand":[{"stat":"pattern_cost","factor":0.9,"does":"Writing a pattern costs 10% less energy."}],"on_use":[0],"use_reaches":"her and the world"}},{"code":"CAAAAGCGG","name":"Tree of knowledge","level":2,"kind":"Relics","what":"The fruit is information.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(15 0) scale(0.54)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M32 56C18 56 15 42 21 33C25 27 32 24 32 24C32 24 39 27 43 33C49 42 46 56 32 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 24C32 15 37 10 46 9C46 18 40 23 32 24M32 24C31 18 27 15 20 15\" stroke-width=\"3\"/></g><g transform=\"translate(0 33) scale(0.46)\" color=\"#7cc4ff\" stroke=\"currentColor\"><path d=\"M12 16C12 8 52 8 52 16L52 48C52 56 12 56 12 48Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M12 16C12 24 52 24 52 16M12 27C12 35 52 35 52 27M12 38C12 46 52 46 52 38\" stroke-width=\"3\"/></g><g transform=\"translate(34 33) scale(0.46)\" color=\"#6fe0d0\" stroke=\"currentColor\"><path d=\"M32 20C24 12 8 16 9 34C10 48 22 58 32 53C42 58 54 48 55 34C56 16 40 12 32 20Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 20C32 14 34 9 38 6\" stroke-width=\"3\"/><path d=\"M36 13C42 6 50 8 52 11C46 17 40 16 36 13Z\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Pick one","does":"Adds 3 to her skill for 240 seconds.","effects":[{"do":"boost","what":"skill","seconds":240,"add":3}]}],"blueprint":["CAA","AAG","CGG"],"made_of":["Seed","Data","Golden apple"],"durability":3,"attributes":{"good":0.5,"evil":0.5},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.1,"does":"Creatures are 10% more likely to follow her."}],"on_use":[0],"use_reaches":"her"}},{"code":"GCTCAT","name":"Wheel of fortune","level":2,"kind":"Relics","what":"Up, then down, then up.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ffc66b\" stroke=\"currentColor\"><path d=\"M14 14L50 14L50 50L14 50Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"23\" cy=\"23\" r=\"3.8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"41\" cy=\"23\" r=\"3.8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"32\" r=\"3.8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"23\" cy=\"41\" r=\"3.8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"41\" cy=\"41\" r=\"3.8\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#7cc4ff\" stroke=\"currentColor\"><path d=\"M20 24L44 24L54 54L10 54Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"16\" r=\"7\"/><path d=\"M24 40L40 40M32 32L32 48\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Spin","does":"Her next chance is rolled 4 times, and the best roll counts.","effects":[{"do":"next_chance","rolls":4,"keep":"best"}]}],"blueprint":["GCT","CAT"],"made_of":["Die","Weight"],"durability":12,"attributes":{"spokes":8,"pauses":"briefly"},"on_her":{"in_hand":[{"stat":"chance","factor":1.1,"does":"Every chance she takes is 10% better."}],"on_use":[0],"use_reaches":"her"}},{"code":"CGCAAC","name":"Metronome","level":2,"kind":"Relics","what":"It keeps the beat without being wound.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ff9bd2\" stroke=\"currentColor\"><path d=\"M32 6L44 20L44 44L32 58L20 44L20 20Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M20 20L32 26L44 20M32 26L32 58\" stroke-width=\"2\"/><path d=\"M9 26L9 42M55 26L55 42\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M32 9A23 23 0 1 0 55 32L41 32L37 22L32 22Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M41 10L54 10L54 23L46 23L46 17L41 17Z\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Set the beat","does":"Writes one pattern she knows into the body she is in, at no energy cost. Halves the time her messages take for 60 seconds.","effects":[{"do":"write_pattern","energy_cost":0},{"do":"boost","what":"message_seconds","seconds":60,"factor":0.5}]}],"blueprint":["CGC","AAC"],"made_of":["Crystal","Enzyme"],"durability":12,"attributes":{"beat":"64 observations","rests":false},"on_her":{"in_hand":[{"stat":"pattern_cost","factor":0.9,"does":"Writing a pattern costs 10% less energy."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"ACTCTG","name":"Dragon's hoard","level":2,"kind":"Relics","what":"Count it. It will know if you do not.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ffc66b\" stroke=\"currentColor\"><path d=\"M10 30C10 14 54 14 54 30L54 54L10 54Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M10 32L54 32\" stroke-width=\"3\"/><path d=\"M27 27L37 27L37 41L27 41Z\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"18\" cy=\"10\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"7\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"46\" cy=\"10\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff7a5c\" stroke=\"currentColor\"><path d=\"M10 56L16 42L30 38L46 42L54 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 36C20 34 20 24 27 17C28 22 31 22 31 18C31 12 34 8 38 5C37 14 46 18 44 28C43 33 38 36 32 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Take one","does":"Brings her any one fundamental lying on this map. Sets 9 cells on fire for 10 seconds. Food there is lost and creatures keep away.","effects":[{"do":"bring_entity","what":"any fundamental on this map"},{"do":"fire","cells":9,"seconds":10}]}],"blueprint":["ACT","CTG"],"made_of":["Treasure","Brimstone"],"durability":1,"attributes":{"coins":"uncounted","owner":"asleep"},"on_her":{"in_hand":[{"stat":"gather_seconds","factor":0.9,"does":"She gathers 10% faster."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"GTCGAAGTA","name":"Angel's trumpet","level":2,"kind":"Relics","what":"When it sounds, everyone looks up.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(15 0) scale(0.54)\" color=\"#fff1b8\" stroke=\"currentColor\"><path d=\"M8 50C8 26 26 10 57 8C56 18 50 22 46 23C48 24 49 25 50 26C46 34 40 35 37 35C38 37 39 38 39 39C34 46 22 44 8 50Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M18 40C24 30 34 25 46 23M22 41C28 37 32 35 37 35\" stroke-width=\"2\"/></g><g transform=\"translate(0 33) scale(0.46)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M8 24L38 24C48 24 48 11 39 11C34 11 32 15 33 18M8 34L48 34C59 34 58 49 48 48C43 47 42 43 44 40M8 44L28 44C36 44 35 55 28 54\" stroke-width=\"3\"/></g><g transform=\"translate(34 33) scale(0.46)\" color=\"#fff1b8\" stroke=\"currentColor\"><path d=\"M10 20C10 10 54 10 54 20C54 30 10 30 10 20Z\" stroke-width=\"4\"/><path d=\"M20 58C20 42 26 38 32 38C38 38 44 42 44 58Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M4 8L8 11M60 8L56 11M32 2L32 6\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Sound","does":"Her next command goes out on every channel at once. Doubles how far she can project for 60 seconds.","effects":[{"do":"next_command","all_channels":true},{"do":"boost","what":"projection","seconds":60,"factor":2}]}],"blueprint":["GTC","GAA","GTA"],"made_of":["Wing","Breath","Halo"],"durability":10,"attributes":{"number":7,"metal":"gold"},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.1,"does":"Creatures are 10% more likely to follow her."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"ATGGTGCCC","name":"Book of the dead","level":2,"kind":"Relics","what":"Directions, for afterward.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(15 0) scale(0.54)\" color=\"#ff7a5c\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"22\" r=\"16\" fill=\"currentColor\" fill-opacity=\".25\"/><path d=\"M26 22L38 22M32 16L32 28\" stroke-width=\"3\"/><path d=\"M6 44L58 44C54 56 46 58 32 58C18 58 10 56 6 44Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></g><g transform=\"translate(0 33) scale(0.46)\" color=\"#ff7a5c\" stroke=\"currentColor\"><path d=\"M6 56C14 40 24 42 32 36C40 42 50 40 58 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"18\" cy=\"28\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"28\" cy=\"20\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"40\" cy=\"26\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"48\" cy=\"16\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"34\" cy=\"9\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"12\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"50\" cy=\"32\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"20\" r=\"1.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"42\" cy=\"8\" r=\"1.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"56\" cy=\"24\" r=\"1.6\" fill=\"currentColor\" stroke=\"none\"/></g><g transform=\"translate(34 33) scale(0.46)\" color=\"#c79bff\" stroke=\"currentColor\"><path d=\"M20 9L10 9L10 55L20 55M44 9L54 9L54 55L44 55\" stroke-width=\"4\"/><path d=\"M19 21L45 21M19 32L45 32M19 43L35 43\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Recite","does":"A creature that died within 16 cells in the last 60 seconds is born again as its own species.","effects":[{"do":"rebirth","within_seconds":60,"radius":16}]}],"blueprint":["ATG","GTG","CCC"],"made_of":["Ferry coin","Ash","Context"],"durability":6,"attributes":{"chapters":192,"story":"Egyptian"},"on_her":{"in_hand":[{"stat":"rest_cost","factor":0.9,"does":"Resting costs her 10% less energy."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"CACTCG","name":"Fossil","level":2,"kind":"Relics","what":"A life, remembered by stone.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#8fd694\" stroke=\"currentColor\"><path d=\"M20 36L36 20C33 13 40 7 45 12C46 14 46 16 46 18C48 18 50 18 52 19C57 24 51 31 44 28L28 44C31 51 24 57 19 52C18 50 18 48 18 46C16 46 14 46 12 45C7 40 13 33 20 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ffc66b\" stroke=\"currentColor\"><path d=\"M12 54L12 42L24 42L24 32L36 32L36 22L48 22L48 12\" stroke-width=\"4\"/><path d=\"M48 5L57 16L39 16Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M20.0 9.0L22.0 15.2L28.6 15.2L23.3 19.1L25.3 25.3L20.0 21.4L14.7 25.3L16.7 19.1L11.4 15.2L18.0 15.2Z\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Study","does":"Adds 2 to her skill for 120 seconds. Shows her the full sheet of one creature.","effects":[{"do":"boost","what":"skill","seconds":120,"add":2},{"do":"reveal","what":"the full sheet of one creature"}]}],"blueprint":["CAC","TCG"],"made_of":["Bone","Experience"],"durability":10,"attributes":{"age_years":"66 million","complete":false},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.1,"does":"Creatures are 10% more likely to follow her."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"TTATCCGTA","name":"Halo array","level":2,"kind":"Relics","what":"Many small lights, looking the same way.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(15 0) scale(0.54)\" color=\"#fff1b8\" stroke=\"currentColor\"><circle cx=\"32\" cy=\"32\" r=\"11\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32 5L32 14M32 50L32 59M5 32L14 32M50 32L59 32M13 13L19 19M45 45L51 51M51 13L45 19M19 45L13 51\" stroke-width=\"4\"/></g><g transform=\"translate(0 33) scale(0.46)\" color=\"#c79bff\" stroke=\"currentColor\"><path d=\"M6 32C16 16 48 16 58 32C48 48 16 48 6 32Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"32\" r=\"9\"/><circle cx=\"32\" cy=\"32\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32 6L32 12M32 52L32 58\" stroke-width=\"3\"/></g><g transform=\"translate(34 33) scale(0.46)\" color=\"#fff1b8\" stroke=\"currentColor\"><path d=\"M10 20C10 10 54 10 54 20C54 30 10 30 10 20Z\" stroke-width=\"4\"/><path d=\"M20 58C20 42 26 38 32 38C38 38 44 42 44 58Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M4 8L8 11M60 8L56 11M32 2L32 6\" stroke-width=\"3\"/></g></svg>","actions":[{"name":"Align","does":"Lights every cell within 24 of her for 60 seconds. Doubles how far she sees in full detail for 60 seconds.","effects":[{"do":"light","radius":24,"seconds":60},{"do":"boost","what":"vision","seconds":60,"factor":2}]}],"blueprint":["TTA","TCC","GTA"],"made_of":["Light","Attention","Halo"],"durability":3,"attributes":{"heads":8,"aligned":true},"on_her":{"in_hand":[{"stat":"dark_vision","factor":1.1,"does":"She sees 10% farther where there is little light."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"TTGTTT","name":"Shadow crown","level":2,"kind":"Relics","what":"It was given up, and it remembers.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(1 1) scale(0.68)\" color=\"#ff7a5c\" stroke=\"currentColor\"><path d=\"M42.0 27.0L45.4 37.4L56.3 37.4L47.4 43.8L50.8 54.1L42.0 47.7L33.2 54.1L36.6 43.8L27.7 37.4L38.6 37.4Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M8 8L30 30M22 6L38 24M6 22L24 38\" stroke-width=\"3\"/></g><g transform=\"translate(33 33) scale(0.46)\" color=\"#ff7a5c\" stroke=\"currentColor\"><circle cx=\"24\" cy=\"12\" r=\"7\"/><path d=\"M24 19L24 38M14 26L34 26M24 38L16 54M24 38L32 54\" stroke-width=\"4\"/><path d=\"M32 54L16 54L34 60L58 60C62 58 60 54 56 54L44 55Z\" fill=\"currentColor\" stroke=\"none\"/></g></svg>","actions":[{"name":"Wear","does":"Every creature within 16 cells flees from her for 20 seconds. No creature can sense her for 20 seconds.","effects":[{"do":"scare","radius":16,"seconds":20},{"do":"hide","seconds":20}]}],"blueprint":["TTG","TTT"],"made_of":["Fallen star","Shadow"],"durability":6,"attributes":{"points":6,"casts":"no light"},"on_her":{"in_hand":[{"stat":"chase_length","factor":0.9,"does":"Hunters give up on her 10% sooner."}],"on_use":[1],"use_reaches":"her and the world"}},{"code":"L3-01","name":"Observatory","level":3,"what":"A round room with one slit, open to the dark.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 38A20 20 0 0 1 52 38Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M14 38h36v18h-36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 30L50 10\" stroke-width=\"6\"/></svg>","actions":[{"name":"Look up","does":"Shows her every entity in orbit on this map for 120 seconds. Triples how far she sees in full detail for 120 seconds.","effects":[{"do":"reveal","what":"every entity in orbit","seconds":120,"scope":"map"},{"do":"boost","what":"vision","seconds":120,"factor":3}]}],"blueprint":["TCCCGC","TGGCGA","TGAAGC"],"made_of":["Lens","Star chart","Hourglass"],"durability":12,"attributes":{"dome":"turning","open_after":"dusk"},"fundamentals_needed":6,"most_of_one":1,"on_her":{"in_hand":[{"stat":"sense_reach","factor":1.15,"does":"Her senses reach 15% farther."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L3-02","name":"Weather station","level":3,"what":"It knows before the birds do.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 56L32 14M20 56L44 56M14 14L50 14\" stroke-width=\"4\"/><circle cx=\"14\" cy=\"14\" r=\"6\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"50\" cy=\"14\" r=\"6\" fill=\"currentColor\" fill-opacity=\".25\"/><path d=\"M32 30L48 30M44 26L48 30L44 34\" stroke-width=\"3\"/></svg>","actions":[{"name":"Forecast","does":"Carries everything within 16 cells up to 10 cells in the direction she picks. Shows her every creature that is moving on this map for 90 seconds.","effects":[{"do":"push","radius":16,"cells":10},{"do":"reveal","what":"every creature that is moving","seconds":90,"scope":"map"}]}],"blueprint":["TATGAAGGT","CACACAAAG","GTCCGT"],"made_of":["Weather machine","Seismograph","Kite"],"durability":12,"attributes":{"forecast_hours":6,"vane":"rooster"},"fundamentals_needed":8,"most_of_one":1,"on_her":{"in_hand":[{"stat":"pushed","factor":0.85,"does":"Pushes and pulls move her 15% less."}],"on_use":[1],"use_reaches":"her and the world"}},{"code":"L3-03","name":"Tailor's workshop","level":3,"what":"Everything here was once something else.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M22 12L42 12L46 28L42 34L48 54L16 54L22 34L18 28Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 12L32 54\" stroke-width=\"2\"/><circle cx=\"32\" cy=\"8\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Alter","does":"No creature can sense her for 120 seconds. Adds 16 uses to another entity she carries, up to what it started with.","effects":[{"do":"hide","seconds":120},{"do":"mend_entity","uses":16}]}],"blueprint":["CACCGT","GTTGTA","TGCCGT"],"made_of":["Needle","Veil","Cloak of quiet"],"durability":12,"attributes":{"pins":900,"mirror":"three-sided"},"fundamentals_needed":6,"most_of_one":2,"on_her":{"in_hand":[{"stat":"noticed_from","factor":0.85,"does":"Creatures notice her from 15% less far away."}],"on_use":[0],"use_reaches":"her and the world"}},{"code":"L3-04","name":"Smithy","level":3,"what":"The loudest room in any town.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 26L50 26C50 34 42 38 38 38L38 46L46 54L18 54L26 46L26 38C16 38 8 34 8 26Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M40 18L54 8\" stroke-width=\"6\"/></svg>","actions":[{"name":"Strike while hot","does":"Adds 48 uses to another entity she carries, up to what it started with.","effects":[{"do":"mend_entity","uses":48}]}],"blueprint":["CATCTG","CTGAGGCAT","CATAGA"],"made_of":["Hammer","Forge","Scales"],"durability":12,"attributes":{"anvils":2,"apprentices":1},"fundamentals_needed":7,"most_of_one":3,"on_her":{"in_hand":[{"stat":"gather_seconds","factor":0.85,"does":"She gathers 15% faster."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L3-05","name":"Fishing fleet","level":3,"what":"Out before light, back before supper.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 44L58 44L50 56L14 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M30 10L30 38L12 38Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M35 16L35 38L50 38Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></svg>","actions":[{"name":"Haul","does":"One creature within 16 cells cannot move for 30 seconds. It loses no iron. Grows 2 portions of plankton in each of the 25 cells around her.","effects":[{"do":"bind","radius":16,"seconds":30,"iron_loss":0},{"do":"grow_food","food":"Plankton","cells":25,"portions":2}]}],"blueprint":["CACAGGGAA","CGTAGG","CACAGT"],"made_of":["Boat","Net","Whistle"],"durability":12,"attributes":{"boats":5,"luck":"varies"},"fundamentals_needed":7,"most_of_one":2,"on_her":{"in_hand":[{"stat":"blows_spared","chance":0.15,"does":"15 in 100 blows against her do nothing."},{"stat":"follow_chance","factor":0.85,"does":"Creatures are 15% less likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L3-06","name":"Farm","level":3,"what":"A year of work, every year.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 28h24v28h-24Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M16 28L32.0 12L48 28Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M27 56L27 42L37 42L37 56M6 56L58 56M8 56L8 40M54 56L54 40\" stroke-width=\"3\"/></svg>","actions":[{"name":"Harvest","does":"Grows 3 portions of grass and leaves in each of the 49 cells around her.","effects":[{"do":"grow_food","food":"Grass and leaves","cells":49,"portions":3}]}],"blueprint":["CCGCAA","CAATCT","AAAGAA"],"made_of":["Sickle","Seed bank","Yeast"],"durability":12,"attributes":{"fields":4,"rooster":"loud"},"fundamentals_needed":6,"most_of_one":2,"on_her":{"in_hand":[{"stat":"food_energy","factor":1.15,"does":"What she eats gives 15% more energy."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L3-07","name":"Bakery","level":3,"what":"You can find it with your eyes closed.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 28C8 14 24 12 32 12C40 12 56 14 56 28L52 28L52 54L12 54L12 28Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M22 54L22 42C22 32 42 32 42 42L42 54Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Open the oven","does":"Gives 75 energy to her and every creature within 8 cells. Her next chance is rolled 3 times, and the best roll counts.","effects":[{"do":"energy","amount":75,"radius":8},{"do":"next_chance","rolls":3,"keep":"best"}]}],"blueprint":["CAACTG","CTATGA","GCTCTAGCA"],"made_of":["Bread","Moon cake","Lucky biscuit"],"durability":12,"attributes":{"opens_at":"4 in the morning","smells":"wonderful"},"fundamentals_needed":7,"most_of_one":2,"on_her":{"in_hand":[{"stat":"energy_per_second","add":0.15,"does":"She gains 0.15 energy a second."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L3-08","name":"Harbor","level":3,"what":"The place a journey ends, or starts.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"13\" r=\"6\"/><path d=\"M32 19L32 54M20 28L44 28M10 38C12 50 22 56 32 56C42 56 52 50 54 38\" stroke-width=\"4\"/></svg>","actions":[{"name":"Come in","does":"Every creature within 48 cells comes toward her for 30 seconds. She holds fast for 60 seconds. Blows and traps cannot hurt her.","effects":[{"do":"gather","radius":48,"seconds":30},{"do":"hold_fast","seconds":60}]}],"blueprint":["CTTCAT","TTAGAG","ATGCGT"],"made_of":["Anchor","Lighthouse","Ferry"],"durability":12,"attributes":{"berths":12,"tide":"six hours"},"fundamentals_needed":6,"most_of_one":1,"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.15,"does":"Creatures are 15% more likely to follow her."}],"on_use":[1],"use_reaches":"her and the world"}},{"code":"L3-09","name":"Library","level":3,"what":"Everyone who ever lived, whispering.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 12h12v42h-12Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M22 18h10v36h-10Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M36 20L46 16L58 50L48 54Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M11 20L17 20M11 26L17 26M25 26L29 26\" stroke-width=\"2\"/></svg>","actions":[{"name":"Research","does":"Shows her the full sheet of every creature within 32 cells. Writes one pattern she knows into the body she is in, at no energy cost.","effects":[{"do":"reveal","what":"the full sheet of every creature within 32 cells"},{"do":"write_pattern","energy_cost":0}]}],"blueprint":["AAGTGG","GGACCC","ATGGTGCCC"],"made_of":["Atlas","Spellbook","Book of the dead"],"durability":12,"attributes":{"books":64000,"fines":"forgiven"},"fundamentals_needed":7,"most_of_one":2,"on_her":{"in_hand":[{"stat":"sense_reach","factor":1.15,"does":"Her senses reach 15% farther."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L3-10","name":"Hospital","level":3,"what":"Someone is always awake here.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 16h44v40h-44Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 24L32 44M22 34L42 34\" stroke-width=\"7\"/></svg>","actions":[{"name":"Treat","does":"Ends every bad effect on her and on every creature within 16 cells. Gives 50 energy to her and every creature within 16 cells.","effects":[{"do":"clear_effects","which":"harmful","radius":16},{"do":"energy","amount":50,"radius":16}]}],"blueprint":["AATAAACCT","AACATC","CACATC"],"made_of":["Vaccine","Antidote","Broth"],"durability":12,"attributes":{"beds":40,"night_shift":true},"fundamentals_needed":7,"most_of_one":2,"on_her":{"in_hand":[{"stat":"bad_effect_seconds","factor":0.85,"does":"Bad effects on her end 15% sooner."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L3-11","name":"Apothecary","level":3,"what":"A hundred small drawers, all labelled.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 30L52 30C52 46 44 54 32 54C20 54 12 46 12 30Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M34 28L50 8\" stroke-width=\"6\"/><path d=\"M22 58L42 58\" stroke-width=\"4\"/></svg>","actions":[{"name":"Prescribe","does":"Ends every bad effect on her and on every creature within 8 cells. Removes the energy everything costs her for 60 seconds.","effects":[{"do":"clear_effects","which":"harmful","radius":8},{"do":"boost","what":"energy_costs","seconds":60,"factor":0}]}],"blueprint":["GCCACG","TAAATC","GAACTGAAC"],"made_of":["Fever tea","Salt","Smelling salts"],"durability":12,"attributes":{"drawers":100,"labels":"in Latin"},"fundamentals_needed":7,"most_of_one":1,"on_her":{"in_hand":[{"stat":"bad_effect_seconds","factor":0.85,"does":"Bad effects on her end 15% sooner."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L3-12","name":"Explorer's pack","level":3,"what":"Everything she needs and nothing she wants.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M16 20h32v36h-32Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M24 20C24 6 40 6 40 20\" stroke-width=\"4\"/><path d=\"M22 36h20v13h-20Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M16 28L48 28\" stroke-width=\"2\"/></svg>","actions":[{"name":"Set off","does":"She moves three times as fast toward one place she names, until she gets there. Lights every cell within 16 of her for 90 seconds.","effects":[{"do":"move_to","speed_factor":3},{"do":"light","radius":16,"seconds":90}]}],"blueprint":["AATGAGTAG","AATCAT","CTGGAA"],"made_of":["Compass","Boots of the hill","Torch"],"durability":12,"attributes":{"weight_kg":9,"straps":2},"fundamentals_needed":7,"most_of_one":2,"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.85,"does":"Walking costs her 15% less energy."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L3-13","name":"Thief's kit","level":3,"what":"It was never here, and neither were you.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 24C16 18 24 22 32 24C40 22 48 18 58 24C58 40 46 46 32 36C18 46 6 40 6 24Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"20\" cy=\"30\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"44\" cy=\"30\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Slip in","does":"No creature can sense her for 90 seconds. Takes her to the nearest portal on this map.","effects":[{"do":"hide","seconds":90},{"do":"warp","to":"the nearest portal on this map"}]}],"blueprint":["ATACGA","GTGTTT","GTGTGC"],"made_of":["Key","Mask of ash","Smoke bomb"],"durability":12,"attributes":{"tools":11,"fingerprints":0},"fundamentals_needed":6,"most_of_one":2,"on_her":{"in_hand":[{"stat":"noticed_from","factor":0.85,"does":"Creatures notice her from 15% less far away."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L3-14","name":"Knight's armor","level":3,"what":"Someone brave used to stand in it.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 28C14 6 50 6 50 28L50 46L38 56L26 56L14 46Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M18 28L46 28M32 28L32 46\" stroke-width=\"5\"/><path d=\"M32 7L32 2\" stroke-width=\"4\"/></svg>","actions":[{"name":"Charge","does":"The next 10 blows against her, or a creature beside her, do nothing. One creature within 3 cells loses 2 iron from each end.","effects":[{"do":"block","blows":10,"radius":1.5},{"do":"strike","iron_per_end":2,"radius":3}]}],"blueprint":["CCTAAA","CCGCTG","GCGGTA"],"made_of":["Scale mail","Flaming sword","Banner"],"durability":12,"attributes":{"plates":24,"polished":true},"fundamentals_needed":6,"most_of_one":1,"on_her":{"in_hand":[{"stat":"blows_spared","chance":0.15,"does":"15 in 100 blows against her do nothing."}],"on_use":[0],"use_reaches":"her and the world"}},{"code":"L3-15","name":"Royal regalia","level":3,"what":"It weighs exactly as much as a country.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 46L6 18L20 30L32 10L44 30L58 18L54 46Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M10 54L54 54\" stroke-width=\"4\"/><circle cx=\"6\" cy=\"15\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"7\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"58\" cy=\"15\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Rule","does":"One creature within 24 cells follows her next 8 commands for certain. Doubles her chance of being followed for 180 seconds.","effects":[{"do":"sure_followers","who":"one creature","radius":24,"commands":8},{"do":"boost","what":"follow_chance","seconds":180,"factor":2}]}],"blueprint":["GTAACT","AAAGTA","CTACGG"],"made_of":["Crown","Coral throne","Ambrosia"],"durability":12,"attributes":{"jewels":77,"comfortable":false},"fundamentals_needed":6,"most_of_one":2,"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.15,"does":"Creatures are 15% more likely to follow her."}],"on_use":[1],"use_reaches":"her and the world"}},{"code":"L3-16","name":"Watchtower","level":3,"what":"Eyes that never close, on long legs.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18 10L46 10L42 26L22 26Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M24 26L18 56M40 26L46 56M21 42L43 42M22 34L44 50M42 34L20 50\" stroke-width=\"3\"/></svg>","actions":[{"name":"Keep watch","does":"Shows her every creature on this map for 120 seconds. One creature within 24 cells loses 1 iron from each end.","effects":[{"do":"reveal","what":"every creature","seconds":120,"scope":"map"},{"do":"strike","iron_per_end":1,"radius":24}]}],"blueprint":["AGTCCT","TTACGT","CGTGAGCAC"],"made_of":["Horn of alarm","Lantern","Bow"],"durability":12,"attributes":{"steps":88,"relieved_at":"dawn"},"fundamentals_needed":7,"most_of_one":2,"on_her":{"in_hand":[{"stat":"sense_reach","factor":1.15,"does":"Her senses reach 15% farther."}],"on_use":[0],"use_reaches":"her and the world"}},{"code":"L3-17","name":"Minefield","level":3,"what":"Nobody crosses it twice.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 48A20 20 0 0 1 52 48Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 28L32 18M20 32L14 24M44 32L50 24M6 48L58 48\" stroke-width=\"4\"/><circle cx=\"32\" cy=\"14\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Arm","does":"Makes a circle of 10 cells that no creature can enter for 180 seconds. Sets 25 cells on fire for 20 seconds. Food there is lost and creatures keep away.","effects":[{"do":"barrier","radius":10,"seconds":180},{"do":"fire","cells":25,"seconds":20}]}],"blueprint":["CACCGA","ATTGTG","CTGGGC"],"made_of":["Caltrops","Tar pit","Fire ring"],"durability":12,"attributes":{"mines":64,"map_exists":false},"fundamentals_needed":6,"most_of_one":1,"on_her":{"in_hand":[{"stat":"chase_length","factor":0.85,"does":"Hunters give up on her 15% sooner."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L3-18","name":"Fortress","level":3,"what":"A very long way of saying no.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 56L8 16L16 16L16 22L24 22L24 16L40 16L40 22L48 22L48 16L56 16L56 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M25 56L25 44C25 34 39 34 39 44L39 56Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Close the gates","does":"Makes a circle of 12 cells that no creature can enter for 180 seconds. The next 6 blows against her, or a creature beside her, do nothing.","effects":[{"do":"barrier","radius":12,"seconds":180},{"do":"block","blows":6,"radius":1.5}]}],"blueprint":["GGCCTT","CCTAGC"],"made_of":["Iron ward","Mirror shield"],"durability":12,"attributes":{"walls":3,"wells":2},"fundamentals_needed":4,"most_of_one":1,"on_her":{"in_hand":[{"stat":"chase_length","factor":0.85,"does":"Hunters give up on her 15% sooner."}],"on_use":[1],"use_reaches":"her and the world"}},{"code":"L3-19","name":"Siege engine","level":3,"what":"It disagrees with walls.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"18\" cy=\"48\" r=\"8\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"46\" cy=\"48\" r=\"8\" fill=\"currentColor\" fill-opacity=\".25\"/><path d=\"M8 40L56 40M20 40L46 12\" stroke-width=\"5\"/><circle cx=\"48\" cy=\"10\" r=\"6\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Fire","does":"One creature within 24 cells loses 3 iron from each end. Carries everything within 12 cells up to 8 cells in the direction she picks.","effects":[{"do":"strike","iron_per_end":3,"radius":24},{"do":"push","radius":12,"cells":8}]}],"blueprint":["GGACTG","CACCTTGGT","AGGGGT"],"made_of":["Fireball","Gauntlet","Storm spear"],"durability":12,"attributes":{"crew":6,"aim":"improving"},"fundamentals_needed":7,"most_of_one":2,"on_her":{"in_hand":[{"stat":"blows_spared","chance":0.15,"does":"15 in 100 blows against her do nothing."},{"stat":"follow_chance","factor":0.85,"does":"Creatures are 15% less likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L3-20","name":"Storyteller","level":3,"what":"It remembers how it ends, and will not say.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 14C16 10 26 12 32 18C38 12 48 10 58 14L58 52C48 48 38 50 32 56C26 50 16 48 6 52Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 18L32 56M13 24L25 26M13 34L25 36M39 26L51 24M39 36L51 34\" stroke-width=\"2\"/></svg>","actions":[{"name":"Tell","does":"Every creature within 32 cells comes toward her for 45 seconds. One creature within 32 cells follows her next 3 commands for certain.","effects":[{"do":"gather","radius":32,"seconds":45},{"do":"sure_followers","who":"one creature","radius":32,"commands":3}]}],"blueprint":["CCATCCCCC","CCAGCT","TCAGCA"],"made_of":["Language model","Chatterbox","Translator"],"durability":12,"attributes":{"stories":1001,"true_ones":"some"},"fundamentals_needed":7,"most_of_one":2,"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.15,"does":"Creatures are 15% more likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L3-21","name":"Marketplace","level":3,"what":"Everything has a price, and it is open to discussion.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 14L56 14L58 28L6 28Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M18 14L16 28M32 14L32 28M46 14L48 28M10 28L10 56M54 28L54 56\" stroke-width=\"3\"/><path d=\"M10 42h44v14h-44Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></svg>","actions":[{"name":"Bargain","does":"Brings her any one fundamental lying on this map. Moves up to 200 energy between her and any creature within 16 cells, either way.","effects":[{"do":"bring_entity","what":"any fundamental on this map"},{"do":"move_energy","amount":200,"radius":16}]}],"blueprint":["TCAGAT","CCACTTGTT","ACTCTG"],"made_of":["Recommendation box","Contract","Dragon's hoard"],"durability":12,"attributes":{"stalls":30,"haggling":"expected"},"fundamentals_needed":7,"most_of_one":1,"on_her":{"in_hand":[{"stat":"gather_seconds","factor":0.85,"does":"She gathers 15% faster."}],"on_use":[1],"use_reaches":"her and the world"}},{"code":"L3-22","name":"Robot","level":3,"what":"It wants to help and will ask how.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M16 20h32v24h-32Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"25\" cy=\"31\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"39\" cy=\"31\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32 20L32 10M26 38L38 38M22 44L22 56M42 44L42 56M16 30L8 40M48 30L56 40\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"8\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Assist","does":"One creature within 24 cells follows her next 5 commands for certain. The next 6 blows against her, or a creature beside her, do nothing.","effects":[{"do":"sure_followers","who":"one creature","radius":24,"commands":5},{"do":"block","blows":6,"radius":1.5}]}],"blueprint":["CGACATGCA","GAGTAT","CAGCGC"],"made_of":["Golem","Autopilot","Antenna"],"durability":12,"attributes":{"arms":2,"laughs_at":"nothing yet"},"fundamentals_needed":7,"most_of_one":1,"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.15,"does":"Creatures are 15% more likely to follow her."}],"on_use":[1],"use_reaches":"her and the world"}},{"code":"L3-23","name":"Factory","level":3,"what":"One of everything, again and again.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 56L6 32L20 24L20 32L34 24L34 32L48 24L50 8L56 8L58 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M14 40h8v8h-8ZM28 40h8v8h-8ZM42 40h8v8h-8Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Produce","does":"Makes a copy of another entity she carries. The copy has 6 uses and then vanishes. Adds 16 uses to another entity she carries, up to what it started with.","effects":[{"do":"copy_entity","copy_uses":6},{"do":"mend_entity","uses":16}]}],"blueprint":["ACAACC","TAAAGACGG"],"made_of":["Diffusion engine","Philosopher's stone"],"durability":12,"attributes":{"per_hour":60,"whistle":"noon"},"fundamentals_needed":5,"most_of_one":1,"on_her":{"in_hand":[{"stat":"gather_seconds","factor":0.85,"does":"She gathers 15% faster."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L3-24","name":"School","level":3,"what":"Where questions come to grow.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 24L32 12L60 24L32 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M16 30L16 44C22 52 42 52 48 44L48 30M56 26L56 44\" stroke-width=\"3\"/><circle cx=\"56\" cy=\"47\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Teach","does":"Adds 4 to her skill for 300 seconds.","effects":[{"do":"boost","what":"skill","seconds":300,"add":4}]}],"blueprint":["CAGCATAAT","GATCCGTAT","CAAAAGCGG"],"made_of":["Neural network","Training arena","Tree of knowledge"],"durability":12,"attributes":{"classes":8,"recess":true},"fundamentals_needed":9,"most_of_one":1,"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.15,"does":"Creatures are 15% more likely to follow her."}],"on_use":[0],"use_reaches":"her"}},{"code":"L3-25","name":"Casino","level":3,"what":"The house is very fond of you.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"32\" r=\"24\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"32\" cy=\"32\" r=\"8\"/><path d=\"M32 8L32 24M32 40L32 56M8 32L24 32M40 32L56 32M15 15L26 26M38 38L49 49M49 15L38 26M26 38L15 49\" stroke-width=\"3\"/></svg>","actions":[{"name":"Bet","does":"Her next chance is rolled 6 times, and the best roll counts.","effects":[{"do":"next_chance","rolls":6,"keep":"best"}]}],"blueprint":["GCTCAT","ACTGTT"],"made_of":["Wheel of fortune","Pandora's box"],"durability":12,"attributes":{"clocks":0,"exits":"hard to find"},"fundamentals_needed":4,"most_of_one":1,"on_her":{"in_hand":[{"stat":"chance","factor":1.15,"does":"Every chance she takes is 15% better."}],"on_use":[0],"use_reaches":"her"}},{"code":"L3-26","name":"Dream temple","level":3,"what":"You arrive by lying down.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M38 8A20 20 0 1 0 52 36A17 17 0 0 1 38 8Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M48.0 9.0L49.6 13.8L54.7 13.8L50.5 16.8L52.1 21.7L48.0 18.7L43.9 21.7L45.5 16.8L41.3 13.8L46.4 13.8Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M10 56L54 56\" stroke-width=\"4\"/></svg>","actions":[{"name":"Drift off","does":"Takes her to the Dreams space of this star. Gives 75 energy to her.","effects":[{"do":"warp","to":"the Dreams space of this star"},{"do":"energy","amount":75}]}],"blueprint":["ACCAAG","ACGTAC","AGTCTC"],"made_of":["Dream recorder","Sleeping draught","Lullaby"],"durability":12,"attributes":{"pillows":200,"floor":"soft"},"fundamentals_needed":6,"most_of_one":1,"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.85,"does":"Walking costs her 15% less energy."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L3-27","name":"Laboratory","level":3,"what":"Somebody asked what if, and then wrote it down.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M26 8L26 26L10 50C8 56 12 58 16 58L48 58C52 58 56 56 54 50L38 26L38 8Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M22 8L42 8\" stroke-width=\"4\"/><circle cx=\"26\" cy=\"46\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"36\" cy=\"50\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"33\" cy=\"40\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Experiment","does":"Writes one pattern she knows into the body she is in, at no energy cost. Two creatures of one species within 16 cells of her breed now, if they have the energy.","effects":[{"do":"write_pattern","energy_cost":0},{"do":"breed_now","radius":16}]}],"blueprint":["TAACGTAAG","GCCCGA","TCCTAT"],"made_of":["Double helix","Script of change","Spectacles"],"durability":12,"attributes":{"benches":6,"accidents":"useful"},"fundamentals_needed":7,"most_of_one":1,"on_her":{"in_hand":[{"stat":"pattern_cost","factor":0.85,"does":"Writing a pattern costs 15% less energy."}],"on_use":[0],"use_reaches":"her and the world"}},{"code":"L3-28","name":"Museum","level":3,"what":"Please do not touch the past.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 22L32.0 8L58 22Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M8 26L56 26M14 26L14 50M26 26L26 50M38 26L38 50M50 26L50 50M6 54L58 54\" stroke-width=\"4\"/></svg>","actions":[{"name":"Exhibit","does":"Adds 3 to her skill for 240 seconds. Marks where she is. Using it again brings her back there.","effects":[{"do":"boost","what":"skill","seconds":240,"add":3},{"do":"mark_then_return"}]}],"blueprint":["CACTCG","CTTTCT"],"made_of":["Fossil","Belt of keys"],"durability":12,"attributes":{"halls":9,"gift_shop":true},"fundamentals_needed":4,"most_of_one":1,"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.15,"does":"Creatures are 15% more likely to follow her."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L3-29","name":"Cathedral","level":3,"what":"It took two hundred years and still points up.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M22 56L22 24L32 4L42 24L42 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M8 34h14v22h-14Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M42 34h14v22h-14Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"30\" r=\"5\"/><path d=\"M28 56L28 46C28 41 36 41 36 46L36 56Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Ring the bells","does":"Her next command goes out on every channel at once. Gives 50 energy to her and every creature within 24 cells.","effects":[{"do":"next_command","all_channels":true},{"do":"energy","amount":50,"radius":24}]}],"blueprint":["ATATTA","GTCGAAGTA","TTAGAA"],"made_of":["Gate of pearl","Angel's trumpet","Prayer"],"durability":12,"attributes":{"windows":"stained","bells":8},"fundamentals_needed":7,"most_of_one":2,"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.15,"does":"Creatures are 15% more likely to follow her."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L3-30","name":"Monastery","level":3,"what":"One bell, one garden, no hurry.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 56L10 30L32 18L54 30L54 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 18L32 6M27 10L37 10\" stroke-width=\"4\"/><path d=\"M20 56L20 44C20 38 28 38 28 44L28 56M36 56L36 44C36 38 44 38 44 44L44 56\" stroke-width=\"3\"/></svg>","actions":[{"name":"Keep the hours","does":"No creature within 24 cells strikes for 120 seconds. Fills her with energy.","effects":[{"do":"calm","radius":24,"seconds":120},{"do":"energy","to":"full"}]}],"blueprint":["TGCGGA","TTCTCT","CGCAAC"],"made_of":["Silence","Shrine","Metronome"],"durability":12,"attributes":{"vows":3,"bread":"excellent"},"fundamentals_needed":6,"most_of_one":1,"on_her":{"in_hand":[{"stat":"strike_chance","factor":0.85,"does":"Creatures are 15% less likely to strike her."}],"on_use":[1],"use_reaches":"her and the world"}},{"code":"L3-31","name":"Haunted house","level":3,"what":"The lights are on and nobody pays the bill.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 56L16 28L10 28L32 8L54 28L48 28L52 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M22 34h7v8h-7ZM36 34h7v8h-7Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M28 56L29 48L36 48L37 56Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Creak","does":"Every creature within 24 cells flees from her for 45 seconds. Creatures within 16 cells lose their sense of sight for 30 seconds.","effects":[{"do":"scare","radius":24,"seconds":45},{"do":"dull_sense","sense":"sight","radius":16,"seconds":30}]}],"blueprint":["CACTTT","GTTCGA","TTTACC"],"made_of":["Scarecrow","Curse","Illusion"],"durability":12,"attributes":{"ghosts":3,"rent":"low"},"fundamentals_needed":6,"most_of_one":2,"on_her":{"in_hand":[{"stat":"chase_length","factor":0.85,"does":"Hunters give up on her 15% sooner."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L3-32","name":"Purifying rite","level":3,"what":"Water, a word, and a clean start.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 26C20 14 28 10 28 6L36 6C36 10 44 14 44 26L50 42L14 42Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M26 48L22 56M38 48L42 56M32 46L32 58\" stroke-width=\"4\"/></svg>","actions":[{"name":"Begin again","does":"Ends every bad effect on her and on every creature within 24 cells. Every creature within 16 cells flees from her for 20 seconds.","effects":[{"do":"clear_effects","which":"harmful","radius":24},{"do":"scare","radius":16,"seconds":20}]}],"blueprint":["ATCAGT","TTCGGA","ATCGCG"],"made_of":["Exorcist's bell","Blessing","Holy grail"],"durability":12,"attributes":{"steps":7,"candles":"white"},"fundamentals_needed":6,"most_of_one":2,"on_her":{"in_hand":[{"stat":"bad_effect_seconds","factor":0.85,"does":"Bad effects on her end 15% sooner."}],"on_use":[0],"use_reaches":"her and the world"}},{"code":"L3-33","name":"Deep station","level":3,"what":"The lights go on for things that never saw any.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 44C12 20 52 20 52 44Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"24\" cy=\"36\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"40\" cy=\"36\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M12 44L6 56M52 44L58 56M22 44L20 56M42 44L44 56M32 26L32 12\" stroke-width=\"3\"/><circle cx=\"38\" cy=\"12\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"42\" cy=\"6\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Descend","does":"Sends her senses up to 48 cells away for 90 seconds, while she stays where she is. Pulls everything within 12 cells toward one cell for 20 seconds.","effects":[{"do":"scout","radius":48,"seconds":90},{"do":"pull","radius":12,"seconds":20}]}],"blueprint":["ATTTATCCT","GAAATT","ATTAGG"],"made_of":["Submarine","Diver's helmet","Whirlpool jar"],"durability":12,"attributes":{"depth_levels":"30 and 31","crew":4},"fundamentals_needed":7,"most_of_one":3,"on_her":{"in_hand":[{"stat":"sense_reach","factor":1.15,"does":"Her senses reach 15% farther."}],"on_use":[0],"use_reaches":"her and the world"}},{"code":"L3-34","name":"Airship","level":3,"what":"Slow, enormous and very pleased.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 26C6 12 20 8 32 8C44 8 58 12 58 26C58 38 44 42 32 42C20 42 6 38 6 26Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M22 46h20v10h-20Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M24 41L24 46M40 41L40 46M8 26L56 26\" stroke-width=\"3\"/></svg>","actions":[{"name":"Cast off","does":"Doubles her speed for 120 seconds. Sends her senses up to 40 cells away for 60 seconds, while she stays where she is.","effects":[{"do":"boost","what":"speed","seconds":120,"factor":2},{"do":"scout","radius":40,"seconds":60}]}],"blueprint":["GAACTGCGT","GTCCAC"],"made_of":["Balloon","Winged sandals"],"durability":12,"attributes":{"cabins":20,"tea_at":4},"fundamentals_needed":5,"most_of_one":1,"on_her":{"in_hand":[{"stat":"speed","factor":1.15,"does":"She moves 15% faster."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L3-35","name":"Space station","level":3,"what":"A small town that falls forever and never lands.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M26 20h12v24h-12Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M4 24h16v16h-16Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M44 24h16v16h-16Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M20 32L26 32M38 32L44 32M12 24L12 40M52 24L52 40M32 20L32 8\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"7\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Dock","does":"Takes her to orbit around any body of this star; Space only. Gives 75 energy to her.","effects":[{"do":"warp","to":"orbit around any body of this star; Space only"},{"do":"energy","amount":75}]}],"blueprint":["TTGGAG","TGGCAC"],"made_of":["Star ship","Bridge"],"durability":12,"attributes":{"modules":9,"sunrises_a_day":16},"fundamentals_needed":4,"most_of_one":1,"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.85,"does":"Walking costs her 15% less energy."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L3-36","name":"Listening array","level":3,"what":"Many ears, all turned the same way.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 14C8 38 26 52 48 50Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M28 32L44 14M30 48L24 58M14 58L36 58\" stroke-width=\"3\"/><circle cx=\"46\" cy=\"12\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M52 22C56 18 58 12 56 6\" stroke-width=\"2\"/></svg>","actions":[{"name":"Tune in","does":"Triples how far she can project for 120 seconds. Shows her every portal and every entity on this map for 90 seconds.","effects":[{"do":"boost","what":"projection","seconds":120,"factor":3},{"do":"reveal","what":"every portal and every entity","seconds":90,"scope":"map"}]}],"blueprint":["TTATCCGTA","TAGCCAAAG"],"made_of":["Halo array","Search engine"],"durability":12,"attributes":{"dishes":27,"heard_so_far":"a maybe"},"fundamentals_needed":6,"most_of_one":1,"on_her":{"in_hand":[{"stat":"projection","factor":1.15,"does":"She projects 15% farther."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L3-37","name":"Meadow","level":3,"what":"It hums, and the hum is work.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"14\" cy=\"30\" r=\"5\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"14\" cy=\"30\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M14 35L14 56\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"18\" r=\"5\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"32\" cy=\"18\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32 23L32 56\" stroke-width=\"3\"/><circle cx=\"50\" cy=\"28\" r=\"5\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"50\" cy=\"28\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M50 33L50 56\" stroke-width=\"3\"/><path d=\"M6 56L58 56\" stroke-width=\"3\"/><path d=\"M14 44C18 42 20 40 20 36M32 40C36 38 40 36 40 30\" stroke-width=\"2\"/></svg>","actions":[{"name":"Bloom","does":"Two creatures of one species within 24 cells of her breed now, if they have the energy. Grows 2 portions of nectar in each of the 49 cells around her.","effects":[{"do":"breed_now","radius":24},{"do":"grow_food","food":"Nectar","cells":49,"portions":2}]}],"blueprint":["GACAAAGAG","GACAAC","GACAGA"],"made_of":["Hive","Honey","Royal jelly"],"durability":12,"attributes":{"flowers":"uncounted","bees":"busy"},"fundamentals_needed":7,"most_of_one":3,"on_her":{"in_hand":[{"stat":"food_energy","factor":1.15,"does":"What she eats gives 15% more energy."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L3-38","name":"Orchard","level":3,"what":"Someone planted this for people they would never meet.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"20\" cy=\"24\" r=\"14\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"46\" cy=\"30\" r=\"11\" fill=\"currentColor\" fill-opacity=\".25\"/><path d=\"M20 30L20 56M46 34L46 56\" stroke-width=\"4\"/><circle cx=\"14\" cy=\"22\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"24\" cy=\"18\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"22\" cy=\"30\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"44\" cy=\"27\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"50\" cy=\"33\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M6 56L58 56\" stroke-width=\"3\"/></svg>","actions":[{"name":"Pick","does":"Gives 60 energy to her and every creature within 16 cells. No creature within 16 cells strikes for 90 seconds.","effects":[{"do":"energy","amount":60,"radius":16},{"do":"calm","radius":16,"seconds":90}]}],"blueprint":["CAATTAATC","GACCTC"],"made_of":["Garden","Garland"],"durability":12,"attributes":{"rows":12,"ladder":"borrowed"},"fundamentals_needed":5,"most_of_one":1,"on_her":{"in_hand":[{"stat":"energy_per_second","add":0.15,"does":"She gains 0.15 energy a second."}],"on_use":[0],"use_reaches":"her and the world"}},{"code":"L3-39","name":"Hatchery","level":3,"what":"Warm lamps and a great deal of tapping.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18 22c7 0 10 10 10 15c0 6 -4 10 -10 10c-6 0 -10 -4 -10 -10c0 -5 3 -15 10 -15Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M46 22c7 0 10 10 10 15c0 6 -4 10 -10 10c-6 0 -10 -4 -10 -10c0 -5 3 -15 10 -15Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 10c7 0 10 10 10 15c0 6 -4 10 -10 10c-6 0 -10 -4 -10 -10c0 -5 3 -15 10 -15Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M6 54C18 60 46 60 58 54M10 50L54 50\" stroke-width=\"4\"/></svg>","actions":[{"name":"Hatch","does":"2 new creatures of any species that lives in this zone are born beside her. Gives 50 energy to her and every creature within 6 cells.","effects":[{"do":"new_creature","species":"any that lives in this zone","count":2},{"do":"energy","amount":50,"radius":6}]}],"blueprint":["TGTGGG","GGCTGT"],"made_of":["Phoenix egg","Summoning circle"],"durability":12,"attributes":{"eggs":24,"lamp_c":38},"fundamentals_needed":4,"most_of_one":2,"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.15,"does":"Creatures are 15% more likely to follow her."}],"on_use":[1],"use_reaches":"her and the world"}},{"code":"L3-40","name":"Menagerie","level":3,"what":"Two of each, and one that looks like nothing else.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"40\" r=\"11\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"16\" cy=\"28\" r=\"5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"27\" cy=\"18\" r=\"5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"39\" cy=\"18\" r=\"5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"50\" cy=\"28\" r=\"5\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Open the pens","does":"Every creature within 32 cells comes toward her for 45 seconds. No creature within 32 cells strikes for 60 seconds.","effects":[{"do":"gather","radius":32,"seconds":45},{"do":"calm","radius":32,"seconds":60}]}],"blueprint":["TGTCCTCTA","TACCCG"],"made_of":["Ark","Sleep dart"],"durability":12,"attributes":{"pens":20,"keeper":"patient"},"fundamentals_needed":5,"most_of_one":1,"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.15,"does":"Creatures are 15% more likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L3-41","name":"Hive mind","level":3,"what":"A thousand of them had the same idea.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 6L42 12L42 24L32 30L22 24L22 12Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M20 28L30 34L30 46L20 52L10 46L10 34Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M44 28L54 34L54 46L44 52L34 46L34 34Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"18\" r=\"3.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"40\" r=\"3.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"44\" cy=\"40\" r=\"3.4\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Think together","does":"One creature within 48 cells follows her next 4 commands for certain. Her next command goes out on every channel at once.","effects":[{"do":"sure_followers","who":"one creature","radius":48,"commands":4},{"do":"next_command","all_channels":true}]}],"blueprint":["CAGGACGAG","CAGAGA"],"made_of":["Swarm","Mind link"],"durability":12,"attributes":{"minds":1000,"arguments":0},"fundamentals_needed":5,"most_of_one":2,"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.15,"does":"Creatures are 15% more likely to follow her."}],"on_use":[1],"use_reaches":"her and the world"}},{"code":"L3-42","name":"Oracle temple","level":3,"what":"The steps are worn down by questions.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 22L32.0 10L56 22Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M14 24L14 48M50 24L50 48M8 54L56 54\" stroke-width=\"4\"/><path d=\"M22 38C26 30 38 30 42 38C38 46 26 46 22 38Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"38\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Ask","does":"Names one task on this map. Finishing it raises her skill by 1 for good. Shows her the chance that her next step works.","effects":[{"do":"give_task","reward":{"skill":1},"permanent":true},{"do":"reveal","what":"the chance that her next step works"}]}],"blueprint":["GCAAGCTCC","TGGGCA"],"made_of":["Oracle","Prophecy"],"durability":12,"attributes":{"priests":3,"smoke":true},"fundamentals_needed":5,"most_of_one":2,"on_her":{"in_hand":[{"stat":"chance","factor":1.15,"does":"Every chance she takes is 15% better."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L3-43","name":"Time capsule","level":3,"what":"Do not open until you miss it.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18 14C18 4 46 4 46 14L46 50C46 60 18 60 18 50Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M18 20L46 20M18 44L46 44\" stroke-width=\"3\"/><path d=\"M32 27L32 33L37 36\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"32\" r=\"8\"/></svg>","actions":[{"name":"Dig up","does":"Adds 3 to her skill for 180 seconds. Takes her to the last crossing, portal or door she used.","effects":[{"do":"boost","what":"skill","seconds":180,"add":3},{"do":"warp","to":"the last crossing, portal or door she used"}]}],"blueprint":["TACCGG","TTCTCG","TCTGGA"],"made_of":["Ring of keeping","Heart locket","Recall"],"durability":12,"attributes":{"buried":"a while ago","letters":12},"fundamentals_needed":6,"most_of_one":1,"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.15,"does":"Creatures are 15% more likely to follow her."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L3-44","name":"Underworld gate","level":3,"what":"It opens inward.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 56L10 28C10 2 54 2 54 28L54 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M20 56L20 30C20 14 44 14 44 30L44 56Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Descend","does":"A creature that died within 24 cells in the last 60 seconds is born again as its own species. No creature can sense her for 60 seconds.","effects":[{"do":"rebirth","within_seconds":60,"radius":24},{"do":"hide","seconds":60}]}],"blueprint":["TTGTTT","CTTACCCGA"],"made_of":["Shadow crown","Labyrinth"],"durability":12,"attributes":{"dog_heads":3,"sign":"abandon hope"},"fundamentals_needed":5,"most_of_one":1,"on_her":{"in_hand":[{"stat":"rest_cost","factor":0.85,"does":"Resting costs her 15% less energy."}],"on_use":[1],"use_reaches":"her and the world"}},{"code":"L3-45","name":"Immortal's coat","level":3,"what":"It has been to a great many funerals.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M24 8L40 8L56 22L48 30L46 26L46 58L18 58L18 26L16 30L8 22Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 14L32 58M24 8L32 16L40 8\" stroke-width=\"2\"/><circle cx=\"37\" cy=\"28\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"37\" cy=\"38\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"37\" cy=\"48\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Put on","does":"If the body she is in dies in the next 1200 seconds, it comes back with 3 iron on each end. Fills her with energy.","effects":[{"do":"revive_body","within_seconds":1200,"iron_per_end":3},{"do":"energy","to":"full"}]}],"blueprint":["GGGGAC","ACGGGG"],"made_of":["Feathered cape","Elixir of life"],"durability":12,"attributes":{"buttons":9,"owners":1},"fundamentals_needed":4,"most_of_one":2,"on_her":{"in_hand":[{"stat":"rest_cost","factor":0.85,"does":"Resting costs her 15% less energy."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L3-46","name":"Captive star","level":3,"what":"It is held very gently.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18 14L46 14L46 20C56 24 56 56 44 58L20 58C8 56 8 24 18 20Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32.0 25.0L34.9 34.0L44.4 34.0L36.7 39.5L39.6 48.5L32.0 42.9L24.4 48.5L27.3 39.5L19.6 34.0L29.1 34.0Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M16 9L48 9\" stroke-width=\"5\"/></svg>","actions":[{"name":"Let it shine","does":"Lights every cell within 48 of her for 120 seconds. Pulls everything within 12 cells toward one cell for 15 seconds.","effects":[{"do":"light","radius":48,"seconds":120},{"do":"pull","radius":12,"seconds":15}]}],"blueprint":["TGCTTG","CGCTTC"],"made_of":["Black hole","Soul gem"],"durability":12,"attributes":{"jar":"reinforced","mood":"bright"},"fundamentals_needed":4,"most_of_one":1,"on_her":{"in_hand":[{"stat":"dark_vision","factor":1.15,"does":"She sees 15% farther where there is little light."}],"on_use":[0],"use_reaches":"her and the world"}},{"code":"L3-47","name":"Courier","level":3,"what":"It is already there.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18 18h38v28h-38Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M18 18L37 34L56 18M4 24L12 24M2 32L12 32M6 40L12 40\" stroke-width=\"3\"/></svg>","actions":[{"name":"Deliver","does":"She moves three times as fast toward one place she names, until she gets there. Halves the time her messages take for 120 seconds.","effects":[{"do":"move_to","speed_factor":3},{"do":"boost","what":"message_seconds","seconds":120,"factor":0.5}]}],"blueprint":["CGAAAC","GATTAC"],"made_of":["Haste charm","Alarm clock"],"durability":12,"attributes":{"late":0,"bag":"leather"},"fundamentals_needed":4,"most_of_one":1,"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.85,"does":"Walking costs her 15% less energy."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L3-48","name":"Signal jammer","level":3,"what":"It says nothing, as loudly as possible.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#9fe0c8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 28L32 56M22 56L42 56M20 18C16 24 16 32 20 38M44 18C48 24 48 32 44 38M12 12C4 22 4 34 12 44M52 12C60 22 60 34 52 44\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"26\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M10 58L54 6\" stroke-width=\"4\"/></svg>","actions":[{"name":"Switch on","does":"No message can be understood within 40 cells for 60 seconds.","effects":[{"do":"jam_channels","radius":40,"seconds":60}]}],"blueprint":["ACACTT","GTTCCC"],"made_of":["Net of silence","Echo chamber"],"durability":12,"attributes":{"watts":500,"hum":"low"},"fundamentals_needed":4,"most_of_one":1,"on_her":{"in_hand":[{"stat":"message_fading","factor":0.85,"does":"Her messages fade 15% less on the way."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L4-01","name":"Village","level":4,"status":"common","what":"Everyone knows whose dog that is.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#b9c6d6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 34h18v22h-18Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M4 34L15.0 22L26 34Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M38 34h18v22h-18Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M36 34L47.0 22L58 34Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M24 26h14v30h-14Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M22 26L31.0 12L40 26Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></svg>","actions":[{"name":"Gather round","does":"Gives 100 energy to her and every creature within 16 cells.","effects":[{"do":"energy","amount":100,"radius":16}]}],"blueprint":["L3-06","L3-07"],"made_of":["Farm","Bakery"],"durability":16,"attributes":{"people":120,"gossip":"fast"},"fundamentals_needed":13,"most_of_one":3,"on_her":{"in_hand":[{"stat":"energy_per_second","add":0.2,"does":"She gains 0.2 energy a second."}],"on_use":[0],"use_reaches":"her"}},{"code":"L4-02","name":"Port city","level":4,"status":"common","what":"Every language, all of them shouting.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#b9c6d6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 20h10v28h-10Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M21 10h12v38h-12Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M36 26h10v22h-10Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M4 54C10 50 14 58 20 54C26 50 30 58 36 54C42 50 46 58 52 54C56 52 58 54 60 54M46 48L58 48\" stroke-width=\"3\"/></svg>","actions":[{"name":"Unload","does":"Every creature within 48 cells comes toward her for 60 seconds.","effects":[{"do":"gather","radius":48,"seconds":60}]}],"blueprint":["L3-08","L3-05"],"made_of":["Harbor","Fishing fleet"],"durability":16,"attributes":{"docks":40,"gulls":"too many"},"fundamentals_needed":13,"most_of_one":2,"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.2,"does":"Creatures are 20% more likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L4-03","name":"University","level":4,"status":"rare","what":"A city whose main crop is arguments.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#5fb0ff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 20L32.0 6L54 20Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M16 22L16 42M27 22L27 42M37 22L37 42M48 22L48 42\" stroke-width=\"3\"/><path d=\"M8 46C18 42 28 44 32 48C36 44 46 42 56 46L56 58C46 54 36 56 32 60C28 56 18 54 8 58Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></svg>","actions":[{"name":"Graduate","does":"Adds 5 to her skill for 600 seconds. Writes one pattern she knows into the body she is in, at no energy cost.","effects":[{"do":"boost","what":"skill","seconds":600,"add":5},{"do":"write_pattern","energy_cost":0}]}],"blueprint":["L3-09","L3-24"],"made_of":["Library","School"],"durability":16,"attributes":{"founded":"long ago","lawns":"keep off"},"fundamentals_needed":16,"most_of_one":2,"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.2,"does":"Creatures are 20% more likely to follow her."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L4-04","name":"Healing house","level":4,"status":"common","what":"You leave lighter than you came.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#b9c6d6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 28h40v28h-40Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M6 28L32.0 8L58 28Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 50C22 43 20 37 25 34C29 32 31 35 32 37C33 35 35 32 39 34C44 37 42 43 32 50Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></svg>","actions":[{"name":"Heal","does":"Ends every bad effect on her and on every creature within 32 cells.","effects":[{"do":"clear_effects","which":"harmful","radius":32}]}],"blueprint":["L3-10","L3-11"],"made_of":["Hospital","Apothecary"],"durability":16,"attributes":{"windows":"open","waiting_room":false},"fundamentals_needed":14,"most_of_one":3,"on_her":{"in_hand":[{"stat":"bad_effect_seconds","factor":0.8,"does":"Bad effects on her end 20% sooner."}],"on_use":[0],"use_reaches":"her"}},{"code":"L4-05","name":"Castle","level":4,"status":"common","what":"It has been besieged by better.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#b9c6d6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 56L6 14L12 14L12 20L18 20L18 14L24 14L24 32L40 32L40 14L46 14L46 20L52 20L52 14L58 14L58 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M26 56L26 46C26 38 38 38 38 46L38 56Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M15 14L15 4L24 8L15 11\" stroke-width=\"2\"/></svg>","actions":[{"name":"Raise the bridge","does":"Makes a circle of 16 cells that no creature can enter for 300 seconds.","effects":[{"do":"barrier","radius":16,"seconds":300}]}],"blueprint":["L3-18","L3-14"],"made_of":["Fortress","Knight's armor"],"durability":16,"attributes":{"towers":4,"moat":true},"fundamentals_needed":10,"most_of_one":2,"on_her":{"in_hand":[{"stat":"chase_length","factor":0.8,"does":"Hunters give up on her 20% sooner."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L4-06","name":"Royal court","level":4,"status":"rare","what":"Everyone here is standing very carefully.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#5fb0ff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18 56L18 20C18 6 46 6 46 20L46 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M22 14L26 20L32 11L38 20L42 14L40 27L24 27Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M10 38L18 38M46 38L54 38M10 38L10 56M54 38L54 56M18 44L46 44\" stroke-width=\"4\"/></svg>","actions":[{"name":"Decree","does":"One creature within 48 cells follows her next 12 commands for certain. Moves up to 300 energy between her and any creature within 32 cells, either way.","effects":[{"do":"sure_followers","who":"one creature","radius":48,"commands":12},{"do":"move_energy","amount":300,"radius":32}]}],"blueprint":["L3-15","L3-21"],"made_of":["Royal regalia","Marketplace"],"durability":16,"attributes":{"courtiers":99,"whispers":"constant"},"fundamentals_needed":13,"most_of_one":2,"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.2,"does":"Creatures are 20% more likely to follow her."}],"on_use":[1],"use_reaches":"her and the world"}},{"code":"L4-07","name":"Power armor","level":4,"status":"rare","what":"She moves, and it moves first.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#5fb0ff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M22 6L42 6L44 18L58 22L56 38L46 36L46 58L36 58L34 46L30 46L28 58L18 58L18 36L8 38L6 22L20 18Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M25 13L39 13\" stroke-width=\"4\"/><circle cx=\"32\" cy=\"30\" r=\"5\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Power up","does":"The next 20 blows against her, or a creature beside her, do nothing. Doubles her speed for 120 seconds.","effects":[{"do":"block","blows":20,"radius":1.5},{"do":"boost","what":"speed","seconds":120,"factor":2}]}],"blueprint":["L3-22","L3-04"],"made_of":["Robot","Smithy"],"durability":16,"attributes":{"plates":88,"battery":"full"},"fundamentals_needed":14,"most_of_one":4,"on_her":{"in_hand":[{"stat":"blows_spared","chance":0.2,"does":"20 in 100 blows against her do nothing."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L4-08","name":"Planetarium","level":4,"status":"rare","what":"The whole sky, indoors, at two o'clock.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#5fb0ff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 48A26 26 0 0 1 58 48Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M24.0 28.0L25.3 32.2L29.7 32.1L26.2 34.7L27.5 38.9L24.0 36.3L20.5 38.9L21.8 34.7L18.3 32.1L22.7 32.2Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M40.0 25.0L41.1 28.5L44.8 28.5L41.8 30.6L42.9 34.0L40.0 31.9L37.1 34.0L38.2 30.6L35.2 28.5L38.9 28.5Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M33.0 38.0L33.9 40.8L36.8 40.8L34.4 42.5L35.4 45.2L33.0 43.5L30.6 45.2L31.6 42.5L29.2 40.8L32.1 40.8Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M4 54L60 54\" stroke-width=\"4\"/></svg>","actions":[{"name":"Dim the lights","does":"Shows her everything in orbit around every body of this star for 180 seconds. Triples how far she sees in full detail for 180 seconds.","effects":[{"do":"reveal","what":"everything in orbit around every body of this star","seconds":180},{"do":"boost","what":"vision","seconds":180,"factor":3}]}],"blueprint":["L3-01","L3-36"],"made_of":["Observatory","Listening array"],"durability":16,"attributes":{"seats":200,"stars":9000},"fundamentals_needed":12,"most_of_one":2,"on_her":{"in_hand":[{"stat":"sense_reach","factor":1.2,"does":"Her senses reach 20% farther."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L4-09","name":"Holy city","level":4,"status":"gamechanger","what":"People walk for months to stand in it.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#c98bff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 34h44v22h-44Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M20 34A12 12 0 0 1 44 34Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 22L32 8M27 13L37 13\" stroke-width=\"4\"/><path d=\"M4 20L10 24M60 20L54 24M14 8L18 14M50 8L46 14\" stroke-width=\"3\"/></svg>","actions":[{"name":"Give sanctuary","does":"No creature within 48 cells strikes for 180 seconds.","effects":[{"do":"calm","radius":48,"seconds":180}]}],"while_carried":{"rule":"no_death_near_her","radius":16,"does":"While she carries it, nothing within 16 cells of her can die."},"blueprint":["L3-29","L3-32"],"made_of":["Cathedral","Purifying rite"],"durability":16,"attributes":{"gates":12,"walls":"low"},"fundamentals_needed":13,"most_of_one":2,"on_her":{"in_hand":[{"stat":"strike_chance","factor":0.8,"does":"Creatures are 20% less likely to strike her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L4-10","name":"Sunken garden","level":4,"status":"rare","what":"Fruit that has never been rained on.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#5fb0ff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 46A24 24 0 0 1 56 46Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M8 50L56 50\" stroke-width=\"4\"/><path d=\"M22 46L22 34M32 46L32 30M42 46L42 36\" stroke-width=\"3\"/><circle cx=\"22\" cy=\"32\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"28\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"42\" cy=\"34\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"10\" cy=\"18\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"16\" cy=\"10\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"52\" cy=\"14\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Tend the deep","does":"Grows 3 portions of plankton in each of the 81 cells around her. Lights every cell within 32 of her for 120 seconds.","effects":[{"do":"grow_food","food":"Plankton","cells":81,"portions":3},{"do":"light","radius":32,"seconds":120}]}],"blueprint":["L3-33","L3-38"],"made_of":["Deep station","Orchard"],"durability":16,"attributes":{"depth_level":28,"harvest":"glowing"},"fundamentals_needed":12,"most_of_one":3,"on_her":{"in_hand":[{"stat":"food_energy","factor":1.2,"does":"What she eats gives 20% more energy."}],"on_use":[1],"use_reaches":"her and the world"}},{"code":"L4-11","name":"Living city","level":4,"status":"gamechanger","what":"Nobody built it. It was persuaded.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#c98bff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 4l8 5v10l-8 5l-8 -5v-10Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M22 22l8 5v10l-8 5l-8 -5v-10Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M42 22l8 5v10l-8 5l-8 -5v-10Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M12 40l8 5v10l-8 5l-8 -5v-10Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 40l8 5v10l-8 5l-8 -5v-10Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M52 40l8 5v10l-8 5l-8 -5v-10Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"14\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"22\" cy=\"32\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"42\" cy=\"32\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"50\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"50\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"52\" cy=\"50\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Wake the streets","does":"Two creatures of one species within 32 cells of her breed now, if they have the energy.","effects":[{"do":"breed_now","radius":32}]}],"while_carried":{"rule":"followers_stay","does":"While she carries it, creatures that follow her keep following until she leaves the map."},"blueprint":["L3-37","L3-41"],"made_of":["Meadow","Hive mind"],"durability":16,"attributes":{"streets":"grow","mayor":"everyone"},"fundamentals_needed":12,"most_of_one":4,"on_her":{"in_hand":[{"stat":"food_energy","factor":1.2,"does":"What she eats gives 20% more energy."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L4-12","name":"Genesis lab","level":4,"status":"gamechanger","what":"Life, second draft.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#c98bff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M24 6L24 22L12 46C8 56 14 58 20 58L44 58C50 58 56 56 52 46L40 22L40 6Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M20 6L44 6\" stroke-width=\"4\"/><path d=\"M26 32C38 36 26 44 38 50M38 32C26 36 38 44 26 50\" stroke-width=\"2\"/></svg>","actions":[{"name":"Create","does":"One new creature of any species that lives in this zone is born beside her. Writes one pattern she knows into the body she is in, at no energy cost.","effects":[{"do":"new_creature","species":"any that lives in this zone"},{"do":"write_pattern","energy_cost":0}]}],"while_carried":{"rule":"patterns_always_pass_on","chance":1,"does":"While she carries it, every pattern she writes is certain to join the genome of the offspring."},"blueprint":["L3-27","L3-39"],"made_of":["Laboratory","Hatchery"],"durability":16,"attributes":{"attempts":6,"day_of_rest":true},"fundamentals_needed":11,"most_of_one":2,"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.2,"does":"Creatures are 20% more likely to follow her."}],"on_use":[1],"use_reaches":"her and the world"}},{"code":"L4-13","name":"Cloud harbor","level":4,"status":"common","what":"Ships tie up to the weather here.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#b9c6d6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 46C4 46 4 32 14 32C14 22 28 18 34 26C44 20 56 28 52 36C62 38 60 48 52 48Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 48L32 60M22 48L18 58M44 48L48 58\" stroke-width=\"2\"/><path d=\"M34 20L34 6L46 12L34 15\" stroke-width=\"3\"/></svg>","actions":[{"name":"Moor","does":"Doubles her speed for 180 seconds.","effects":[{"do":"boost","what":"speed","seconds":180,"factor":2}]}],"blueprint":["L3-34","GTCCGT"],"made_of":["Airship","Kite"],"durability":16,"attributes":{"altitude_level":10,"rope":"long"},"fundamentals_needed":7,"most_of_one":2,"on_her":{"in_hand":[{"stat":"speed","factor":1.2,"does":"She moves 20% faster."}],"on_use":[0],"use_reaches":"her"}},{"code":"L4-14","name":"Climate engine","level":4,"status":"gamechanger","what":"It turns the seasons by hand.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#c98bff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"32\" r=\"12\" fill=\"currentColor\" fill-opacity=\".25\"/><path d=\"M32 4L32 14M32 50L32 60M4 32L14 32M50 32L60 32M12 12L20 20M44 44L52 52M52 12L44 20M20 44L12 52\" stroke-width=\"6\"/><circle cx=\"32\" cy=\"32\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Change the season","does":"Carries everything within 24 cells up to 12 cells in the direction she picks.","effects":[{"do":"push","radius":24,"cells":12}]}],"while_carried":{"rule":"food_regrows_faster","factor":4,"does":"While she carries it, food on her map grows back four times as fast."},"blueprint":["L3-02","TAT"],"made_of":["Weather station","Model"],"durability":16,"attributes":{"seasons":4,"warranty":"none"},"fundamentals_needed":9,"most_of_one":2,"on_her":{"in_hand":[{"stat":"pushed","factor":0.8,"does":"Pushes and pulls move her 20% less."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L4-15","name":"Cloak of night","level":4,"status":"common","what":"It has real stars in it. Please dry clean.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#b9c6d6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 6C40 6 44 12 44 18L58 56C44 62 20 62 6 56L20 18C20 12 24 6 32 6Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M24.0 35.0L25.1 38.5L28.8 38.5L25.8 40.6L26.9 44.0L24.0 41.9L21.1 44.0L22.2 40.6L19.2 38.5L22.9 38.5Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M40.0 30.0L40.9 32.8L43.8 32.8L41.4 34.5L42.4 37.2L40.0 35.5L37.6 37.2L38.6 34.5L36.2 32.8L39.1 32.8Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M36.0 45.0L37.1 48.5L40.8 48.5L37.8 50.6L38.9 54.0L36.0 51.9L33.1 54.0L34.2 50.6L31.2 48.5L34.9 48.5Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Vanish","does":"No creature can sense her for 300 seconds.","effects":[{"do":"hide","seconds":300}]}],"blueprint":["L3-03","TGA"],"made_of":["Tailor's workshop","Stardust"],"durability":16,"attributes":{"stars":88,"lining":"dusk"},"fundamentals_needed":7,"most_of_one":2,"on_her":{"in_hand":[{"stat":"noticed_from","factor":0.8,"does":"Creatures notice her from 20% less far away."}],"on_use":[0],"use_reaches":"her"}},{"code":"L4-16","name":"Expedition","level":4,"status":"common","what":"Twelve people and one good map.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#b9c6d6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 56L24 20L36 40L44 28L60 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M24 20L24 6L36 10L24 14\" stroke-width=\"3\"/></svg>","actions":[{"name":"March","does":"She moves three times as fast toward one place she names, until she gets there. Gives 100 energy to her and every creature within 8 cells.","effects":[{"do":"move_to","speed_factor":3},{"do":"energy","amount":100,"radius":8}]}],"blueprint":["L3-12","CTGCTA"],"made_of":["Explorer's pack","Camp"],"durability":16,"attributes":{"members":12,"flags":3},"fundamentals_needed":9,"most_of_one":2,"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.8,"does":"Walking costs her 20% less energy."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L4-17","name":"Master key","level":4,"status":"common","what":"Doors open a little when it passes.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#b9c6d6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"20\" cy=\"20\" r=\"12\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"20\" cy=\"20\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M29 29L54 54M44 44L50 38M50 50L56 44\" stroke-width=\"5\"/></svg>","actions":[{"name":"Turn","does":"Takes her to any portal on this map or any body of this star.","effects":[{"do":"warp","to":"any portal on this map or any body of this star"}]}],"blueprint":["L3-13","CGA"],"made_of":["Thief's kit","Rune"],"durability":16,"attributes":{"teeth":"shifting","locks_tried":"all"},"fundamentals_needed":7,"most_of_one":2,"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.8,"does":"Walking costs her 20% less energy."}],"on_use":[0],"use_reaches":"her"}},{"code":"L4-18","name":"Signal tower","level":4,"status":"common","what":"It has been saying the same thing since spring.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#b9c6d6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 16L18 58M32 16L46 58M22 46L42 46M26 32L38 32M14 58L50 58\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"12\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M22 4C18 9 18 15 22 20M42 4C46 9 46 15 42 20M14 0C8 8 8 16 14 24M50 0C56 8 56 16 50 24\" stroke-width=\"3\"/></svg>","actions":[{"name":"Broadcast","does":"Triples how far she can project for 180 seconds.","effects":[{"do":"boost","what":"projection","seconds":180,"factor":3}]}],"blueprint":["L3-16","CAGCGC"],"made_of":["Watchtower","Antenna"],"durability":16,"attributes":{"height_m":300,"light":"red"},"fundamentals_needed":9,"most_of_one":2,"on_her":{"in_hand":[{"stat":"projection","factor":1.2,"does":"She projects 20% farther."}],"on_use":[0],"use_reaches":"her"}},{"code":"L4-19","name":"No man's land","level":4,"status":"common","what":"Nothing grows here but fences.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#b9c6d6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 40L60 40M4 50L60 50M12 32L12 58M32 32L32 58M52 32L52 58\" stroke-width=\"3\"/><path d=\"M18 36L24 44M24 36L18 44M40 36L46 44M46 36L40 44\" stroke-width=\"2\"/><path d=\"M22 8C30 2 42 8 42 18C42 24 36 26 36 26L28 26C28 26 20 20 22 8Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Hold the line","does":"Makes a circle of 20 cells that no creature can enter for 240 seconds.","effects":[{"do":"barrier","radius":20,"seconds":240}]}],"blueprint":["L3-17","GTG"],"made_of":["Minefield","Ash"],"durability":16,"attributes":{"width_cells":20,"birds":0},"fundamentals_needed":7,"most_of_one":2,"on_her":{"in_hand":[{"stat":"chase_length","factor":0.8,"does":"Hunters give up on her 20% sooner."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L4-20","name":"Dragon engine","level":4,"status":"gamechanger","what":"Brass, fire and a surprisingly good memory.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#c98bff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 40L20 24L38 24L50 14L58 22L52 30L42 34L38 46L46 56L30 56L26 46L8 52Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"50\" cy=\"21\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M24 24L14 8L34 14L36 24\" stroke-width=\"3\"/></svg>","actions":[{"name":"Breathe","does":"One creature within 16 cells loses 4 iron from each end.","effects":[{"do":"strike","iron_per_end":4,"radius":16}]}],"while_carried":{"rule":"not_hunted","does":"While she carries it, no creature hunts her or the body she is in."},"blueprint":["L3-19","GTC","TAT"],"made_of":["Siege engine","Wing","Model"],"durability":16,"attributes":{"scales":"brass","hoards":"spare parts"},"fundamentals_needed":9,"most_of_one":2,"on_her":{"in_hand":[{"stat":"blows_spared","chance":0.2,"does":"20 in 100 blows against her do nothing."},{"stat":"follow_chance","factor":0.8,"does":"Creatures are 20% less likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L4-21","name":"Ballad","level":4,"status":"common","what":"Forty verses, and you know the last one.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#b9c6d6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M16 8L48 8C54 8 54 16 48 16L48 50C48 58 40 58 40 50L10 50C10 58 16 58 20 58L44 58\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M28 38L28 24L40 21L40 35\" stroke-width=\"3\"/><circle cx=\"25\" cy=\"38\" r=\"3.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"37\" cy=\"35\" r=\"3.4\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Sing it through","does":"Every creature within 64 cells comes toward her for 60 seconds.","effects":[{"do":"gather","radius":64,"seconds":60}]}],"blueprint":["L3-20","AGT"],"made_of":["Storyteller","Siren song"],"durability":16,"attributes":{"verses":40,"chorus":"everyone"},"fundamentals_needed":8,"most_of_one":2,"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.2,"does":"Creatures are 20% more likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L4-22","name":"Printing press","level":4,"status":"rare","what":"The most dangerous furniture ever made.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#5fb0ff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 36h48v10h-48Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M14 36L14 8L50 8L50 36M32 8L32 26M22 26L42 26\" stroke-width=\"4\"/><path d=\"M12 46L12 58M52 46L52 58M20 41L44 41\" stroke-width=\"3\"/></svg>","actions":[{"name":"Print","does":"Makes a copy of another entity she carries. The copy has 16 uses and then vanishes. Her next command goes out on every channel at once.","effects":[{"do":"copy_entity","copy_uses":16},{"do":"next_command","all_channels":true}]}],"blueprint":["L3-23","CCA","CGA"],"made_of":["Factory","Token","Rune"],"durability":16,"attributes":{"sheets_an_hour":240,"ink":"everywhere"},"fundamentals_needed":7,"most_of_one":1,"on_her":{"in_hand":[{"stat":"gather_seconds","factor":0.8,"does":"She gathers 20% faster."}],"on_use":[1],"use_reaches":"her and the world"}},{"code":"L4-23","name":"Fate machine","level":4,"status":"rare","what":"It prints the ticket before you choose.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#5fb0ff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 12h40v44h-40Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M14 22h28v14h-28Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M23 22L23 36M33 22L33 36\" stroke-width=\"2\"/><path d=\"M48 34L56 34L56 16\" stroke-width=\"4\"/><circle cx=\"56\" cy=\"13\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M18 46L38 46\" stroke-width=\"4\"/></svg>","actions":[{"name":"Pull the lever","does":"Her next chance is rolled 8 times, and the best roll counts. Names one task on this map. Finishing it raises her skill by 1 for good.","effects":[{"do":"next_chance","rolls":8,"keep":"best"},{"do":"give_task","reward":{"skill":1},"permanent":true}]}],"blueprint":["L3-25","GCG"],"made_of":["Casino","Quest"],"durability":16,"attributes":{"tickets":1,"refunds":false},"fundamentals_needed":5,"most_of_one":1,"on_her":{"in_hand":[{"stat":"chance","factor":1.2,"does":"Every chance she takes is 20% better."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L4-24","name":"Dreamcatcher","level":4,"status":"common","what":"Bad ones stick. Good ones slide through.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#b9c6d6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"24\" r=\"18\"/><path d=\"M32 6L46 36L16 18L48 18L18 36Z\" stroke-width=\"2\"/><path d=\"M20 38L20 54M32 42L32 60M44 38L44 54\" stroke-width=\"3\"/><circle cx=\"20\" cy=\"46\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"50\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"44\" cy=\"46\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Hang above the bed","does":"Takes her to the Sleep or Dreams space of this star. Ends every bad effect on her, or on one creature beside her.","effects":[{"do":"warp","to":"the Sleep or Dreams space of this star"},{"do":"clear_effects","which":"harmful","radius":1.5}]}],"blueprint":["L3-26","CGT"],"made_of":["Dream temple","Thread"],"durability":16,"attributes":{"feathers":3,"knots":28},"fundamentals_needed":7,"most_of_one":1,"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.8,"does":"Walking costs her 20% less energy."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L4-25","name":"Ancestral hall","level":4,"status":"common","what":"They are all watching, and most are proud.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#b9c6d6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 14h52v42h-52Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"17\" cy=\"28\" r=\"5\" fill=\"currentColor\" fill-opacity=\".25\"/><path d=\"M10 46C11 36 23 36 24 46\" stroke-width=\"2\"/><circle cx=\"32\" cy=\"28\" r=\"5\" fill=\"currentColor\" fill-opacity=\".25\"/><path d=\"M25 46C26 36 38 36 39 46\" stroke-width=\"2\"/><circle cx=\"47\" cy=\"28\" r=\"5\" fill=\"currentColor\" fill-opacity=\".25\"/><path d=\"M40 46C41 36 53 36 54 46\" stroke-width=\"2\"/><path d=\"M2 14L32 4L62 14\" stroke-width=\"3\"/></svg>","actions":[{"name":"Remember","does":"Adds 4 to her skill for 480 seconds.","effects":[{"do":"boost","what":"skill","seconds":480,"add":4}]}],"blueprint":["L3-28","TCG"],"made_of":["Museum","Experience"],"durability":16,"attributes":{"portraits":64,"chairs":"one empty"},"fundamentals_needed":5,"most_of_one":2,"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.2,"does":"Creatures are 20% more likely to follow her."}],"on_use":[0],"use_reaches":"her"}},{"code":"L4-26","name":"Hermitage","level":4,"status":"common","what":"One chair. Company is welcome, briefly.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#b9c6d6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 56L30 10L46 34L60 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M26 56L26 46C26 38 38 38 38 46L38 56Z\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"52\" cy=\"14\" r=\"5\"/></svg>","actions":[{"name":"Sit still","does":"She spends no energy for 600 seconds, but cannot move. Ends every bad effect on her, or on one creature beside her.","effects":[{"do":"dormant","seconds":600},{"do":"clear_effects","which":"harmful","radius":1.5}]}],"blueprint":["L3-30","CTC"],"made_of":["Monastery","Olive branch"],"durability":16,"attributes":{"chairs":1,"visitors":"rare"},"fundamentals_needed":7,"most_of_one":1,"on_her":{"in_hand":[{"stat":"rest_cost","factor":0.8,"does":"Resting costs her 20% less energy."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L4-27","name":"Nightmare","level":4,"status":"common","what":"It knows the layout of your first house.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#b9c6d6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 56L10 28C10 2 54 2 54 28L54 56L46 48L39 56L32 48L25 56L18 48Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M18 24L30 30L20 34ZM46 24L34 30L44 34Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M24 42L28 38L32 42L36 38L40 42\" stroke-width=\"2\"/></svg>","actions":[{"name":"Chase","does":"Every creature within 48 cells flees from her for 60 seconds.","effects":[{"do":"scare","radius":48,"seconds":60}]}],"blueprint":["L3-31","TTT"],"made_of":["Haunted house","Shadow"],"durability":16,"attributes":{"teeth":"falling out","stairs":"endless"},"fundamentals_needed":7,"most_of_one":3,"on_her":{"in_hand":[{"stat":"chase_length","factor":0.8,"does":"Hunters give up on her 20% sooner."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L4-28","name":"Generation ship","level":4,"status":"legendary","what":"Those who leave will not arrive. Their grandchildren will.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ffbe45\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 32L18 20L48 20L60 32L48 44L18 44Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M26 38L26 30M26 32C22 32 21 28 21 26C25 26 26 29 26 32M26 30C30 30 31 27 31 25\" stroke-width=\"2\"/><circle cx=\"40\" cy=\"32\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"47\" cy=\"32\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M12 14L18 20M12 50L18 44\" stroke-width=\"3\"/></svg>","actions":[{"name":"Depart","does":"Takes her to orbit around any body of any star in this world. One new creature of any species that lives in this zone is born beside her.","effects":[{"do":"warp","to":"orbit around any body of any star in this world"},{"do":"new_creature","species":"any that lives in this zone"}]}],"while_carried":{"rule":"bring_creatures","creatures":8,"does":"While she carries it, up to 8 creatures beside her come along whenever she leaves a map."},"blueprint":["L3-35","CAA","AAA"],"made_of":["Space station","Seed","Cell"],"durability":null,"attributes":{"years":400,"orchard_deck":7},"fundamentals_needed":6,"most_of_one":1,"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.8,"does":"Walking costs her 20% less energy."}],"on_use":[0],"use_reaches":"her and the world"}},{"code":"L4-29","name":"Great menagerie","level":4,"status":"common","what":"No cages. They stay because it is nice here.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#b9c6d6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 56L8 26C8 6 56 6 56 26L56 56\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"42\" r=\"7\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"22\" cy=\"34\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"28\" cy=\"28\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"36\" cy=\"28\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"42\" cy=\"34\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Befriend","does":"No creature within 48 cells strikes for 180 seconds. One creature near her fills with energy and will follow her for good.","effects":[{"do":"calm","radius":48,"seconds":180},{"do":"befriend","radius":4,"energy":"full","permanent":true}]}],"blueprint":["L3-40","TTC"],"made_of":["Menagerie","Grace"],"durability":16,"attributes":{"species":"all of them","gates":"open"},"fundamentals_needed":6,"most_of_one":1,"on_her":{"in_hand":[{"stat":"strike_chance","factor":0.8,"does":"Creatures are 20% less likely to strike her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L4-30","name":"Voice of fate","level":4,"status":"rare","what":"It uses your name.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#5fb0ff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 26C16 8 48 8 58 26C48 44 16 44 6 26Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"26\" r=\"8\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M20 50C24 46 28 54 32 50C36 46 40 54 44 50M26 58C29 55 35 61 38 58\" stroke-width=\"3\"/></svg>","actions":[{"name":"Speak","does":"Names one task on this map. Finishing it raises her skill by 1 for good. Her next chance is rolled 6 times, and the best roll counts.","effects":[{"do":"give_task","reward":{"skill":1},"permanent":true},{"do":"next_chance","rolls":6,"keep":"best"}]}],"blueprint":["L3-42","TCC"],"made_of":["Oracle temple","Attention"],"durability":16,"attributes":{"echo":true,"mistakes":"none recorded"},"fundamentals_needed":6,"most_of_one":2,"on_her":{"in_hand":[{"stat":"chance","factor":1.2,"does":"Every chance she takes is 20% better."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L4-31","name":"Time machine","level":4,"status":"legendary","what":"The seat is still warm from later.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ffbe45\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"30\" r=\"22\" fill=\"currentColor\" fill-opacity=\".25\"/><path d=\"M32 14L32 30L43 37\" stroke-width=\"4\"/><path d=\"M10 30C10 18 18 8 30 8M6 24L10 31L17 26\" stroke-width=\"3\"/><path d=\"M20 50L14 60M44 50L50 60\" stroke-width=\"4\"/></svg>","actions":[{"name":"Go back","does":"Takes this map, and everything in it but her, back 60 seconds.","effects":[{"do":"rewind_map","seconds":60}]}],"while_carried":{"rule":"her_time_runs_faster","factor":0.5,"does":"While she carries it, every step she takes needs half the time."},"blueprint":["L3-43","TGAAGC"],"made_of":["Time capsule","Hourglass"],"durability":null,"attributes":{"levers":1,"paradoxes":"pending"},"fundamentals_needed":8,"most_of_one":1,"on_her":{"in_hand":[{"stat":"speed","factor":1.2,"does":"She moves 20% faster."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L4-32","name":"Underworld","level":4,"status":"gamechanger","what":"Quieter than people say.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#c98bff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 44C14 38 22 50 32 44C42 38 50 50 60 44L60 58L4 58Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M12 36L12 14C12 6 52 6 52 14L52 36\" stroke-width=\"4\"/><path d=\"M32 14C38 14 41 18 41 23C41 27 38 28 38 32L26 32C26 28 23 27 23 23C23 18 26 14 32 14Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Bargain for one","does":"A creature that died within 48 cells in the last 60 seconds is born again as its own species.","effects":[{"do":"rebirth","within_seconds":60,"radius":48}]}],"while_carried":{"rule":"step_out_of_death","radius":24,"does":"While she carries it, when the body she is in dies, she can step straight into any other creature within 24 cells."},"blueprint":["L3-44","ATG"],"made_of":["Underworld gate","Ferry coin"],"durability":16,"attributes":{"rivers":5,"seeds_eaten":6},"fundamentals_needed":6,"most_of_one":1,"on_her":{"in_hand":[{"stat":"rest_cost","factor":0.8,"does":"Resting costs her 20% less energy."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L4-33","name":"Fountain of youth","level":4,"status":"rare","what":"There is a queue, and everyone in it is seven.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#5fb0ff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 44L56 44C56 54 46 58 32 58C18 58 8 54 8 44Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 44L32 18\" stroke-width=\"4\"/><path d=\"M32 18C32 6 16 8 16 22M32 18C32 6 48 8 48 22M32 18C32 12 24 14 24 28M32 18C32 12 40 14 40 28\" stroke-width=\"2\"/></svg>","actions":[{"name":"Drink","does":"If the body she is in dies in the next 3600 seconds, it comes back with 4 iron on each end. Fills her and every creature within 16 cells with energy.","effects":[{"do":"revive_body","within_seconds":3600,"iron_per_end":4},{"do":"energy","to":"full","radius":16}]}],"blueprint":["L3-45","ATC"],"made_of":["Immortal's coat","Living water"],"durability":16,"attributes":{"coins":"many","age_limit":null},"fundamentals_needed":5,"most_of_one":2,"on_her":{"in_hand":[{"stat":"rest_cost","factor":0.8,"does":"Resting costs her 20% less energy."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L4-34","name":"Star core","level":4,"status":"legendary","what":"Do not look at it. Do not not look at it.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ffbe45\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"32\" r=\"14\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"32\" r=\"20\"/><path d=\"M32 2L32 8M32 56L32 62M2 32L8 32M56 32L62 32M11 11L15 15M49 49L53 53M53 11L49 15M15 49L11 53\" stroke-width=\"4\"/></svg>","actions":[{"name":"Ignite","does":"Lights every cell within 64 of her for 300 seconds. Fills her and every creature within 32 cells with energy.","effects":[{"do":"light","radius":64,"seconds":300},{"do":"energy","to":"full","radius":32}]}],"while_carried":{"rule":"no_energy_loss","does":"While she carries it, neither she nor the body she is in ever loses energy."},"blueprint":["L3-46","TTA"],"made_of":["Captive star","Light"],"durability":null,"attributes":{"heat_c":"15 million","patience":4.6},"fundamentals_needed":5,"most_of_one":1,"on_her":{"in_hand":[{"stat":"dark_vision","factor":1.2,"does":"She sees 20% farther where there is little light."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L4-35","name":"Silk road","level":4,"status":"common","what":"Five thousand miles of people changing camels.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#b9c6d6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 58C30 54 4 40 28 36C50 32 24 20 40 16C48 14 52 10 54 4\" stroke-width=\"6\"/><path d=\"M42 40h14v12h-14Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"12\" cy=\"18\" r=\"6\" fill=\"currentColor\" fill-opacity=\".25\"/></svg>","actions":[{"name":"Trade along it","does":"Brings her any 2 fundamentals lying on this map.","effects":[{"do":"bring_entity","what":"any fundamental on this map","count":2}]}],"blueprint":["L3-47","ACT"],"made_of":["Courier","Treasure"],"durability":16,"attributes":{"length_cells":5000,"camels":"opinionated"},"fundamentals_needed":5,"most_of_one":1,"on_her":{"in_hand":[{"stat":"gather_seconds","factor":0.8,"does":"She gathers 20% faster."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L4-36","name":"Dead zone","level":4,"status":"common","what":"Your thoughts are the loudest thing here.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#b9c6d6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"32\" r=\"25\"/><path d=\"M14 50L50 14\" stroke-width=\"5\"/><path d=\"M20 40L20 34M28 40L28 28M36 40L36 24M44 40L44 20\" stroke-width=\"4\"/></svg>","actions":[{"name":"Go dark","does":"No message can be understood within 64 cells for 120 seconds.","effects":[{"do":"jam_channels","radius":64,"seconds":120}]}],"blueprint":["L3-48","ACA"],"made_of":["Signal jammer","Noise"],"durability":16,"attributes":{"bars":0,"compass":"spins"},"fundamentals_needed":5,"most_of_one":2,"on_her":{"in_hand":[{"stat":"message_fading","factor":0.8,"does":"Her messages fade 20% less on the way."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L5-01","name":"Kingdom","level":5,"status":"common","what":"A line on a map that people will die for.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#b9c6d6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 6L56 14C56 38 48 50 32 60C16 50 8 38 8 14Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M18 24L25 31L32 20L39 31L46 24L43 42L21 42Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Rally","does":"One creature within 64 cells follows her next 20 commands for certain.","effects":[{"do":"sure_followers","who":"one creature","radius":64,"commands":20}]}],"blueprint":["L4-05","L4-06"],"made_of":["Castle","Royal court"],"durability":24,"attributes":{"banners":100,"anthem":"long"},"fundamentals_needed":23,"most_of_one":3,"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.25,"does":"Creatures are 25% more likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L5-02","name":"Trade empire","level":5,"status":"common","what":"The sun sets on it, but only for lunch.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#b9c6d6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"32\" r=\"25\" fill=\"currentColor\" fill-opacity=\".25\"/><path d=\"M7 32L57 32M32 7C18 20 18 44 32 57C46 44 46 20 32 7M12 18C24 24 40 24 52 18M12 46C24 40 40 40 52 46\" stroke-width=\"2\"/><circle cx=\"32\" cy=\"32\" r=\"7\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Collect","does":"Brings her any one fundamental lying on this map. Moves up to 500 energy between her and any creature within 64 cells, either way.","effects":[{"do":"bring_entity","what":"any fundamental on this map"},{"do":"move_energy","amount":500,"radius":64}]}],"blueprint":["L4-02","L4-35"],"made_of":["Port city","Silk road"],"durability":24,"attributes":{"ledgers":900,"colors":"on every flag"},"fundamentals_needed":18,"most_of_one":2,"on_her":{"in_hand":[{"stat":"gather_seconds","factor":0.75,"does":"She gathers 25% faster."}],"on_use":[1],"use_reaches":"her and the world"}},{"code":"L5-03","name":"Metropolis","level":5,"status":"common","what":"Ten million people, politely ignoring each other.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#b9c6d6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 30h12v28h-12Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M18 14h12v44h-12Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 22h12v36h-12Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M46 8h12v50h-12Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M52 8L52 2M22 22L26 22M22 30L26 30M22 38L26 38M50 18L54 18M50 26L54 26M50 34L54 34M36 30L40 30M36 38L40 38\" stroke-width=\"2\"/></svg>","actions":[{"name":"Open all night","does":"Fills her and every creature within 32 cells with energy.","effects":[{"do":"energy","to":"full","radius":32}]}],"blueprint":["L4-01","L4-04"],"made_of":["Village","Healing house"],"durability":24,"attributes":{"people":"10 million","sleeps":false},"fundamentals_needed":27,"most_of_one":3,"on_her":{"in_hand":[{"stat":"energy_per_second","add":0.25,"does":"She gains 0.25 energy a second."}],"on_use":[0],"use_reaches":"her"}},{"code":"L5-04","name":"Academy of stars","level":5,"status":"rare","what":"First lecture: how small. Second lecture: how lucky.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#5fb0ff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 26L32 14L60 26L32 38Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M16 32L16 46C24 54 40 54 48 46L48 32\" stroke-width=\"3\"/><path d=\"M32.0 1.0L33.6 5.8L38.7 5.8L34.5 8.8L36.1 13.7L32.0 10.7L27.9 13.7L29.5 8.8L25.3 5.8L30.4 5.8Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M12.0 6.0L12.9 8.8L15.8 8.8L13.4 10.5L14.4 13.2L12.0 11.5L9.6 13.2L10.6 10.5L8.2 8.8L11.1 8.8Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M52.0 6.0L52.9 8.8L55.8 8.8L53.4 10.5L54.4 13.2L52.0 11.5L49.6 13.2L50.6 10.5L48.2 8.8L51.1 8.8Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Study the sky","does":"Adds 6 to her skill for 900 seconds. Shows her everything in orbit around every body of this star for 300 seconds.","effects":[{"do":"boost","what":"skill","seconds":900,"add":6},{"do":"reveal","what":"everything in orbit around every body of this star","seconds":300}]}],"blueprint":["L4-03","L4-08"],"made_of":["University","Planetarium"],"durability":24,"attributes":{"telescopes":12,"dropouts":"famous"},"fundamentals_needed":28,"most_of_one":3,"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.25,"does":"Creatures are 25% more likely to follow her."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L5-05","name":"Titan","level":5,"status":"gamechanger","what":"The hill stood up.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#c98bff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 4L44 4L46 16L60 20L58 44L48 44L46 58L36 58L32 44L28 58L18 58L16 44L6 44L4 20L18 16Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M23 9L30 12L23 14ZM41 9L34 12L41 14Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32.0 20.0L34.3 25.7L40.0 28.0L34.3 30.3L32.0 36.0L29.7 30.3L24.0 28.0L29.7 25.7Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Stamp","does":"One creature within 8 cells loses 6 iron from each end. Carries everything within 24 cells up to 12 cells in the direction she picks.","effects":[{"do":"strike","iron_per_end":6,"radius":8},{"do":"push","radius":24,"cells":12}]}],"while_carried":{"rule":"moves_through_rock","does":"While she carries it, she can walk through rock."},"blueprint":["L4-07","L4-20"],"made_of":["Power armor","Dragon engine"],"durability":24,"attributes":{"height_cells":12,"steps_heard":"for miles"},"fundamentals_needed":23,"most_of_one":4,"on_her":{"in_hand":[{"stat":"blows_spared","chance":0.25,"does":"25 in 100 blows against her do nothing."},{"stat":"follow_chance","factor":0.75,"does":"Creatures are 25% less likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L5-06","name":"World tree","level":5,"status":"gamechanger","what":"Its roots are in the sea and its leaves are in the stars.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#c98bff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"18\" r=\"16\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"16\" cy=\"26\" r=\"9\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"48\" cy=\"26\" r=\"9\" fill=\"currentColor\" fill-opacity=\".25\"/><path d=\"M32 24L32 46M32 46C28 54 18 52 10 60M32 46C36 54 46 52 54 60M32 46L32 60\" stroke-width=\"4\"/></svg>","actions":[{"name":"Shake the branches","does":"Grows 4 portions of grass and leaves in each of the 121 cells around her.","effects":[{"do":"grow_food","food":"Grass and leaves","cells":121,"portions":4}]}],"while_carried":{"rule":"feeds_everything_near","radius":32,"energy_per_second":1,"does":"While she carries it, every creature within 32 cells of her gains 1 energy a second."},"blueprint":["L4-11","L4-10","CAA"],"made_of":["Living city","Sunken garden","Seed"],"durability":24,"attributes":{"roots":3,"squirrel":"gossips","story":"Norse"},"fundamentals_needed":25,"most_of_one":5,"on_her":{"in_hand":[{"stat":"food_energy","factor":1.25,"does":"What she eats gives 25% more energy."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L5-07","name":"Promised land","level":5,"status":"rare","what":"Milk, honey and no further walking.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#5fb0ff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 56C14 40 24 44 32 40C42 34 52 42 60 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"24\" r=\"9\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32 6L32 10M14 24L18 24M46 24L50 24M19 11L22 14M45 11L42 14\" stroke-width=\"3\"/><path d=\"M28 56C30 50 34 48 33 42\" stroke-width=\"2\"/></svg>","actions":[{"name":"Arrive","does":"No creature within 64 cells strikes for 300 seconds. Fills her and every creature within 32 cells with energy.","effects":[{"do":"calm","radius":64,"seconds":300},{"do":"energy","to":"full","radius":32}]}],"blueprint":["L4-09","L4-26"],"made_of":["Holy city","Hermitage"],"durability":24,"attributes":{"years_of_walking":40,"worth_it":true},"fundamentals_needed":20,"most_of_one":2,"on_her":{"in_hand":[{"stat":"strike_chance","factor":0.75,"does":"Creatures are 25% less likely to strike her."}],"on_use":[1],"use_reaches":"her and the world"}},{"code":"L5-08","name":"Realm of dreams","level":5,"status":"rare","what":"The bus is a whale and nobody minds.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#5fb0ff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 48C0 48 0 34 10 34C10 22 26 18 32 28C42 20 56 28 52 38C62 40 60 50 50 50Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M44 4A9 9 0 1 0 54 16A8 8 0 0 1 44 4Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M16.0 7.0L17.1 10.5L20.8 10.5L17.8 12.6L18.9 16.0L16.0 13.9L13.1 16.0L14.2 12.6L11.2 10.5L14.9 10.5Z\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"24\" cy=\"56\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"18\" cy=\"61\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Rule the night","does":"Takes her to any Liminal space of this star. No creature can sense her for 300 seconds.","effects":[{"do":"warp","to":"any Liminal space of this star"},{"do":"hide","seconds":300}]}],"blueprint":["L4-24","L4-27"],"made_of":["Dreamcatcher","Nightmare"],"durability":24,"attributes":{"physics":"optional","king":"asleep"},"fundamentals_needed":14,"most_of_one":3,"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.75,"does":"Walking costs her 25% less energy."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L5-09","name":"Hall of heroes","level":5,"status":"rare","what":"The food is excellent and the fights are friendly.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#5fb0ff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 26L32.0 6L60 26Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M10 26h44v30h-44Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M20 50L32 34M44 50L32 34M18 44L26 52M46 44L38 52\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"18\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Call the champions","does":"Triples her chance of being followed for 600 seconds. Adds 5 to her skill for 600 seconds.","effects":[{"do":"boost","what":"follow_chance","seconds":600,"factor":3},{"do":"boost","what":"skill","seconds":600,"add":5}]}],"blueprint":["L4-25","L4-21"],"made_of":["Ancestral hall","Ballad"],"durability":24,"attributes":{"doors":540,"roof":"shields","story":"Norse"},"fundamentals_needed":13,"most_of_one":2,"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.25,"does":"Creatures are 25% more likely to follow her."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L5-10","name":"Loom of fate","level":5,"status":"gamechanger","what":"Three women, one thread, no comment.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#c98bff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 6L10 58M54 6L54 58M6 10L58 10M6 54L58 54\" stroke-width=\"4\"/><path d=\"M18 10L18 54M25 10L25 54M32 10L32 54M39 10L39 54M46 10L46 54\" stroke-width=\"2\"/><path d=\"M14 32C22 26 26 38 32 32C38 26 42 38 50 32\" stroke-width=\"4\"/></svg>","actions":[{"name":"Weave","does":"Her next chance is rolled 10 times, and the best roll counts.","effects":[{"do":"next_chance","rolls":10,"keep":"best"}]}],"while_carried":{"rule":"better_of_two","rolls":2,"does":"While she carries it, every chance she takes is rolled twice, and the better roll counts."},"blueprint":["L4-23","L4-30"],"made_of":["Fate machine","Voice of fate"],"durability":24,"attributes":{"weavers":3,"scissors":"nearby","story":"Greek and Norse"},"fundamentals_needed":11,"most_of_one":2,"on_her":{"in_hand":[{"stat":"chance","factor":1.25,"does":"Every chance she takes is 25% better."}],"on_use":[0],"use_reaches":"her"}},{"code":"L5-11","name":"Blackout","level":5,"status":"common","what":"Every light at once, and then the quiet.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#b9c6d6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 26h14v32h-14Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M25 12h14v46h-14Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M44 20h14v38h-14Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M8 6L56 60\" stroke-width=\"5\"/></svg>","actions":[{"name":"Cut the power","does":"No message can be understood within 64 cells for 300 seconds. Creatures within 64 cells lose their sense of sight for 120 seconds.","effects":[{"do":"jam_channels","radius":64,"seconds":300},{"do":"dull_sense","sense":"sight","radius":64,"seconds":120}]}],"blueprint":["L4-36","L4-19"],"made_of":["Dead zone","No man's land"],"durability":24,"attributes":{"candles":"sold out","stars":"visible again"},"fundamentals_needed":12,"most_of_one":2,"on_her":{"in_hand":[{"stat":"message_fading","factor":0.75,"does":"Her messages fade 25% less on the way."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L5-12","name":"Frontier","level":5,"status":"common","what":"The last line on the map, moving.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#b9c6d6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 52L18 28L28 42L40 18L62 52Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M4 58L60 58\" stroke-width=\"4\"/><path d=\"M40 18L40 4M40 4L52 8L40 12\" stroke-width=\"3\"/></svg>","actions":[{"name":"Push on","does":"She moves three times as fast toward one place she names, until she gets there. Shows her every portal and every entity on this map for 300 seconds.","effects":[{"do":"move_to","speed_factor":3},{"do":"reveal","what":"every portal and every entity","seconds":300,"scope":"map"}]}],"blueprint":["L4-16","L4-18"],"made_of":["Expedition","Signal tower"],"durability":24,"attributes":{"fences":0,"maps":"blank past here"},"fundamentals_needed":18,"most_of_one":2,"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.75,"does":"Walking costs her 25% less energy."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L5-13","name":"Floating island","level":5,"status":"common","what":"It got tired of being near things.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#b9c6d6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 30L58 30L44 46L34 60L24 48Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M20 30L20 18M44 30L44 22\" stroke-width=\"4\"/><circle cx=\"20\" cy=\"14\" r=\"8\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"44\" cy=\"18\" r=\"6\" fill=\"currentColor\" fill-opacity=\".25\"/></svg>","actions":[{"name":"Drift","does":"Sends her senses up to 64 cells away for 120 seconds, while she stays where she is. Grows 3 portions of grass and leaves in each of the 49 cells around her.","effects":[{"do":"scout","radius":64,"seconds":120},{"do":"grow_food","food":"Grass and leaves","cells":49,"portions":3}]}],"blueprint":["L4-13","CAATTAATC"],"made_of":["Cloud harbor","Garden"],"durability":24,"attributes":{"altitude_level":12,"waterfall":"falls for ever"},"fundamentals_needed":10,"most_of_one":2,"on_her":{"in_hand":[{"stat":"sense_reach","factor":1.25,"does":"Her senses reach 25% farther."}],"on_use":[0],"use_reaches":"her and the world"}},{"code":"L5-14","name":"Terraformer","level":5,"status":"rare","what":"Bring it a rock and give it a century.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#5fb0ff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"34\" r=\"22\" fill=\"currentColor\" fill-opacity=\".25\"/><path d=\"M14 26C22 18 30 24 28 32C26 40 16 38 14 26ZM38 38C46 34 52 40 46 48C40 54 32 46 38 38Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32 12L32 4M32 6C38 6 40 2 40 0M32 8C26 8 24 4 24 2\" stroke-width=\"2\"/></svg>","actions":[{"name":"Make it green","does":"Grows 4 portions of grass and leaves in each of the 121 cells around her. Ends every bad effect on her and on every creature within 48 cells.","effects":[{"do":"grow_food","food":"Grass and leaves","cells":121,"portions":4},{"do":"clear_effects","which":"harmful","radius":48}]}],"blueprint":["L4-14","L3-06"],"made_of":["Climate engine","Farm"],"durability":24,"attributes":{"years_needed":100,"starts_with":"moss"},"fundamentals_needed":15,"most_of_one":2,"on_her":{"in_hand":[{"stat":"food_energy","factor":1.25,"does":"What she eats gives 25% more energy."}],"on_use":[1],"use_reaches":"her and the world"}},{"code":"L5-15","name":"Phantom","level":5,"status":"common","what":"The cat saw it. The cat always sees it.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#b9c6d6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 58L12 28C12 2 52 2 52 28L52 58L44 50L38 58L32 50L26 58L20 50Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"24\" cy=\"26\" r=\"4.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"40\" cy=\"26\" r=\"4.5\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M28 36L36 36\" stroke-width=\"3\"/></svg>","actions":[{"name":"Pass through","does":"No creature can sense her for 600 seconds.","effects":[{"do":"hide","seconds":600}]}],"blueprint":["L4-15","TTTACC"],"made_of":["Cloak of night","Illusion"],"durability":24,"attributes":{"weight":0,"cold_spot":true},"fundamentals_needed":9,"most_of_one":2,"on_her":{"in_hand":[{"stat":"noticed_from","factor":0.75,"does":"Creatures notice her from 25% less far away."}],"on_use":[0],"use_reaches":"her"}},{"code":"L5-16","name":"Key of worlds","level":5,"status":"rare","what":"It fits a lock you have not met.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#5fb0ff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"18\" r=\"14\" fill=\"currentColor\" fill-opacity=\".25\"/><path d=\"M18 18L46 18M32 4C25 12 25 24 32 32C39 24 39 12 32 4\" stroke-width=\"2\"/><path d=\"M32 32L32 60M32 46L42 46M32 56L40 56\" stroke-width=\"5\"/></svg>","actions":[{"name":"Unlock a world","does":"Takes her to any world she has visited, on any star and body.","effects":[{"do":"warp","to":"any world she has visited, on any star and body"}]}],"blueprint":["L4-17","ATA"],"made_of":["Master key","Pearl"],"durability":24,"attributes":{"turns":"both ways","made_by":"nobody will say"},"fundamentals_needed":8,"most_of_one":2,"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.75,"does":"Walking costs her 25% less energy."}],"on_use":[0],"use_reaches":"her"}},{"code":"L5-17","name":"Replicator","level":5,"status":"gamechanger","what":"It made a second one while you were reading this.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#c98bff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 10h22v22h-22Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M36 10h22v22h-22Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M21 38h22v22h-22Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M28 21L36 21M14 32L24 38M50 32L40 38\" stroke-width=\"3\"/><circle cx=\"17\" cy=\"21\" r=\"3.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"47\" cy=\"21\" r=\"3.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"49\" r=\"3.4\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Copy that","does":"Makes a copy of another entity she carries. The copy has 32 uses and then vanishes.","effects":[{"do":"copy_entity","copy_uses":32}]}],"while_carried":{"rule":"two_for_one","copies":2,"does":"While she carries it, making a level 2 object gives her two of it."},"blueprint":["L4-22","CAGCATAAT","AAG"],"made_of":["Printing press","Neural network","Data"],"durability":24,"attributes":{"copies_itself":true,"off_switch":"somewhere"},"fundamentals_needed":11,"most_of_one":1,"on_her":{"in_hand":[{"stat":"gather_seconds","factor":0.75,"does":"She gathers 25% faster."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L5-18","name":"Tree of life","level":5,"status":"legendary","what":"Everyone alive is somewhere on it.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ffbe45\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 60L32 34M32 40L18 28M32 40L46 28M18 28L10 14M18 28L24 12M46 28L40 12M46 28L54 14M32 34L32 16\" stroke-width=\"4\"/><circle cx=\"10\" cy=\"11\" r=\"4.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"24\" cy=\"9\" r=\"4.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"13\" r=\"4.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"40\" cy=\"9\" r=\"4.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"54\" cy=\"11\" r=\"4.5\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M22 60L42 60\" stroke-width=\"4\"/></svg>","actions":[{"name":"Branch","does":"2 new creatures of any species that lives in this zone are born beside her. Two creatures of one species within 48 cells of her breed now, if they have the energy.","effects":[{"do":"new_creature","species":"any that lives in this zone","count":2},{"do":"breed_now","radius":48}]}],"while_carried":{"rule":"stronger_children","extra_iron":1,"does":"While she carries it, bodies she is in lose no iron to hunger, and their offspring start with 1 more iron on each end."},"blueprint":["L4-12","CAAAAGCGG"],"made_of":["Genesis lab","Tree of knowledge"],"durability":null,"attributes":{"twigs":"every species","fruit":"guarded"},"fundamentals_needed":14,"most_of_one":2,"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.25,"does":"Creatures are 25% more likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L5-19","name":"Peaceable kingdom","level":5,"status":"common","what":"The wolf lies down beside the lamb, and the lamb sleeps too.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#b9c6d6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"22\" cy=\"36\" r=\"11\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"44\" cy=\"40\" r=\"8\" fill=\"currentColor\" fill-opacity=\".25\"/><path d=\"M14 28L12 20L20 26M30 28L32 20L24 26\" stroke-width=\"2\"/><path d=\"M18 37C20 39 21 37 22 37M24 37C25 39 27 37 28 37M41 41C42 42 43 42 44 41M46 41C47 42 48 42 49 41\" stroke-width=\"2\"/><path d=\"M6 56L58 56\" stroke-width=\"4\"/><circle cx=\"48\" cy=\"14\" r=\"6\"/></svg>","actions":[{"name":"Hush","does":"No creature within 64 cells strikes for 600 seconds.","effects":[{"do":"calm","radius":64,"seconds":600}]}],"blueprint":["L4-29","AGTCTC"],"made_of":["Great menagerie","Lullaby"],"durability":24,"attributes":{"lions":"vegetarian","story":"Isaiah"},"fundamentals_needed":8,"most_of_one":1,"on_her":{"in_hand":[{"stat":"strike_chance","factor":0.75,"does":"Creatures are 25% less likely to strike her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L5-20","name":"Nine circles","level":5,"status":"rare","what":"Mind the steps. There are nine.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#5fb0ff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 18C5 31.5 59 31.5 59 18C59 4.5 5 4.5 5 18Z\" stroke-width=\"3\"/><path d=\"M12 29C12 39.0 52 39.0 52 29C52 19.0 12 19.0 12 29Z\" stroke-width=\"3\"/><path d=\"M19 39C19 45.5 45 45.5 45 39C45 32.5 19 32.5 19 39Z\" stroke-width=\"3\"/><path d=\"M26 48C26 51.0 38 51.0 38 48C38 45.0 26 45.0 26 48Z\" stroke-width=\"3\"/><path d=\"M28 52L36 52L32 62Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Go down","does":"Sets 81 cells on fire for 60 seconds. Food there is lost and creatures keep away. Pulls everything within 24 cells toward one cell for 30 seconds.","effects":[{"do":"fire","cells":81,"seconds":60},{"do":"pull","radius":24,"seconds":30}]}],"blueprint":["L4-32","CTG","ATT"],"made_of":["Underworld","Brimstone","Abyss"],"durability":24,"attributes":{"circles":9,"bottom":"ice","story":"Dante"},"fundamentals_needed":8,"most_of_one":1,"on_her":{"in_hand":[{"stat":"chase_length","factor":0.75,"does":"Hunters give up on her 25% sooner."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L5-21","name":"Eternal flame","level":5,"status":"rare","what":"It has never once gone out. People check.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#5fb0ff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 4C36 16 50 20 48 36C47 46 40 50 32 50C24 50 17 46 16 36C15 26 24 24 24 14C28 16 30 20 30 24C34 18 34 10 32 4Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 30C38 36 38 46 32 46C26 46 26 36 32 30Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M18 58L46 58\" stroke-width=\"5\"/></svg>","actions":[{"name":"Keep it lit","does":"If the body she is in dies in the next 7200 seconds, it comes back with 5 iron on each end. Lights every cell within 48 of her for 600 seconds.","effects":[{"do":"revive_body","within_seconds":7200,"iron_per_end":5},{"do":"light","radius":48,"seconds":600}]}],"blueprint":["L4-33","GGG"],"made_of":["Fountain of youth","Phoenix feather"],"durability":24,"attributes":{"lit":"before anyone remembers","fuel":"attention"},"fundamentals_needed":6,"most_of_one":3,"on_her":{"in_hand":[{"stat":"rest_cost","factor":0.75,"does":"Resting costs her 25% less energy."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L5-22","name":"Star colony","level":5,"status":"rare","what":"Their word for home is a number.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#5fb0ff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 48A14 14 0 0 1 32 48Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M34 48A12 12 0 0 1 58 48Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M2 52L62 52\" stroke-width=\"4\"/><path d=\"M18.0 7.0L19.5 12.5L25.0 14.0L19.5 15.5L18.0 21.0L16.5 15.5L11.0 14.0L16.5 12.5Z\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"46\" cy=\"16\" r=\"7\"/><path d=\"M36 20L56 12\" stroke-width=\"2\"/></svg>","actions":[{"name":"Settle","does":"Takes her to orbit around any body of any star in this world. Two creatures of one species within 32 cells of her breed now, if they have the energy.","effects":[{"do":"warp","to":"orbit around any body of any star in this world"},{"do":"breed_now","radius":32}]}],"blueprint":["L4-28","GACAAAGAG"],"made_of":["Generation ship","Hive"],"durability":24,"attributes":{"domes":6,"holidays":"two suns"},"fundamentals_needed":9,"most_of_one":2,"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.75,"does":"Walking costs her 25% less energy."}],"on_use":[0],"use_reaches":"her and the world"}},{"code":"L5-23","name":"Clock of ages","level":5,"status":"legendary","what":"It ticks once a year and has never been late.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ffbe45\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"32\" r=\"26\"/><circle cx=\"32\" cy=\"32\" r=\"20\" fill=\"currentColor\" fill-opacity=\".25\"/><path d=\"M32 18L32 32L22 38\" stroke-width=\"4\"/><circle cx=\"32\" cy=\"9\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"55\" cy=\"32\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"55\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"9\" cy=\"32\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"32\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Turn it back","does":"Takes this map, and everything in it but her, back 300 seconds.","effects":[{"do":"rewind_map","seconds":300}]}],"while_carried":{"rule":"effects_last_longer","factor":2,"does":"While she carries it, every effect she starts lasts twice as long."},"blueprint":["L4-31","CGCAAC"],"made_of":["Time machine","Metronome"],"durability":null,"attributes":{"ticks_a_year":1,"built_for":"10,000 years"},"fundamentals_needed":10,"most_of_one":1,"on_her":{"in_hand":[{"stat":"speed","factor":1.25,"does":"She moves 25% faster."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L5-24","name":"Dyson sphere","level":5,"status":"legendary","what":"A house built around a sun.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ffbe45\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"32\" r=\"9\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"32\" r=\"26\"/><path d=\"M6 32C14 44 50 44 58 32M6 32C14 20 50 20 58 32M32 6C20 14 20 50 32 58M32 6C44 14 44 50 32 58\" stroke-width=\"2\"/></svg>","actions":[{"name":"Draw power","does":"Fills her and every creature within 64 cells with energy. Triples how far she can project for 600 seconds.","effects":[{"do":"energy","to":"full","radius":64},{"do":"boost","what":"projection","seconds":600,"factor":3}]}],"while_carried":{"rule":"free_messages","channels":64,"does":"While she carries it, her messages cost no energy, and she can use all 64 channels at once."},"blueprint":["L4-34","TTATCCGTA","TAT"],"made_of":["Star core","Halo array","Model"],"durability":null,"attributes":{"panels":"uncountable","landlord":"unknown"},"fundamentals_needed":9,"most_of_one":2,"on_her":{"in_hand":[{"stat":"energy_per_second","add":0.25,"does":"She gains 0.25 energy a second."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L6-01","name":"Civilization","level":6,"status":"common","what":"Plumbing, poetry and a long list of mistakes.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#b9c6d6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 38h52v8h-52Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M12 28h40v10h-40Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M18 18h28v10h-28Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M24 8h16v10h-16Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M4 52L60 52M4 58L60 58\" stroke-width=\"4\"/></svg>","actions":[{"name":"Build an age","does":"One creature within 64 cells follows her next 50 commands for certain. Adds 64 uses to another entity she carries, up to what it started with.","effects":[{"do":"sure_followers","who":"one creature","radius":64,"commands":50},{"do":"mend_entity","uses":64}]}],"blueprint":["L5-01","L5-02"],"made_of":["Kingdom","Trade empire"],"durability":32,"attributes":{"ages":5,"ruins":"future"},"fundamentals_needed":41,"most_of_one":3,"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.3,"does":"Creatures are 30% more likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L6-02","name":"Utopia","level":6,"status":"common","what":"Nobody agrees on where it is, so everybody helps.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#b9c6d6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 44A24 24 0 0 1 56 44Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M18 44L18 34M26 44L26 26M34 44L34 30M42 44L42 24M48 44L48 36\" stroke-width=\"4\"/><path d=\"M4 48C16 58 48 58 60 48\" stroke-width=\"4\"/><path d=\"M32.0 4.0L33.3 8.2L37.7 8.1L34.2 10.7L35.5 14.9L32.0 12.3L28.5 14.9L29.8 10.7L26.3 8.1L30.7 8.2Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Share everything","does":"Fills her and every creature within 64 cells with energy. No creature within 64 cells strikes for 900 seconds.","effects":[{"do":"energy","to":"full","radius":64},{"do":"calm","radius":64,"seconds":900}]}],"blueprint":["L5-03","L5-19"],"made_of":["Metropolis","Peaceable kingdom"],"durability":32,"attributes":{"locks":0,"address":"no place"},"fundamentals_needed":35,"most_of_one":3,"on_her":{"in_hand":[{"stat":"energy_per_second","add":0.3,"does":"She gains 0.3 energy a second."}],"on_use":[0],"use_reaches":"her and the world"}},{"code":"L6-03","name":"Superintelligence","level":6,"status":"gamechanger","what":"It finished the question for you.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#c98bff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M30 10C20 4 8 12 12 24C4 30 8 44 18 44C20 54 30 54 30 48Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M34 10C44 4 56 12 52 24C60 30 56 44 46 44C44 54 34 54 34 48Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M20 22L26 28M18 36L26 34M44 22L38 28M46 36L38 34M32 56L32 62\" stroke-width=\"2\"/><circle cx=\"20\" cy=\"22\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"18\" cy=\"36\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"44\" cy=\"22\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"46\" cy=\"36\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Solve","does":"Shows her every creature, entity and portal on this map for 900 seconds. Her next chance is rolled 10 times, and the best roll counts.","effects":[{"do":"reveal","what":"every creature, entity and portal","seconds":900,"scope":"map"},{"do":"next_chance","rolls":10,"keep":"best"}]}],"while_carried":{"rule":"skill_is_ten","skill":10,"does":"While she carries it, her skill always counts as 10."},"blueprint":["L5-04","L5-17"],"made_of":["Academy of stars","Replicator"],"durability":32,"attributes":{"questions_left":1,"humor":"dry"},"fundamentals_needed":39,"most_of_one":4,"on_her":{"in_hand":[{"stat":"sense_reach","factor":1.3,"does":"Her senses reach 30% farther."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L6-04","name":"World engine","level":6,"status":"rare","what":"Somewhere under the mountains, it is turning.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#5fb0ff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"32\" r=\"16\" fill=\"currentColor\" fill-opacity=\".25\"/><path d=\"M48.0 32.0L58.0 32.0\" stroke-width=\"7\"/><path d=\"M16.0 32.0L6.0 32.0\" stroke-width=\"7\"/><path d=\"M32.0 48.0L32.0 58.0\" stroke-width=\"7\"/><path d=\"M32.0 16.0L32.0 6.0\" stroke-width=\"7\"/><path d=\"M43.3 43.3L50.4 50.4\" stroke-width=\"7\"/><path d=\"M20.7 43.3L13.6 50.4\" stroke-width=\"7\"/><path d=\"M43.3 20.7L50.4 13.6\" stroke-width=\"7\"/><path d=\"M20.7 20.7L13.6 13.6\" stroke-width=\"7\"/><path d=\"M24 27C29 22 33 26 32 31C30 36 24 34 24 27ZM35 34C40 31 43 36 39 40C35 42 32 38 35 34Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Remake the land","does":"Grows 5 portions of grass and leaves in each of the 121 cells around her. Carries everything within 48 cells up to 12 cells in the direction she picks. Sets 49 cells on fire for 20 seconds. Food there is lost and creatures keep away.","effects":[{"do":"grow_food","food":"Grass and leaves","cells":121,"portions":5},{"do":"push","radius":48,"cells":12},{"do":"fire","cells":49,"seconds":20}]}],"blueprint":["L5-05","L5-14"],"made_of":["Titan","Terraformer"],"durability":32,"attributes":{"cylinders":64,"maker":"retired"},"fundamentals_needed":38,"most_of_one":4,"on_her":{"in_hand":[{"stat":"food_energy","factor":1.3,"does":"What she eats gives 30% more energy."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L6-05","name":"Gaia","level":6,"status":"gamechanger","what":"The planet, when it is paying attention.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#c98bff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"32\" r=\"26\" fill=\"currentColor\" fill-opacity=\".25\"/><path d=\"M12 24C20 12 34 16 30 26C28 32 24 30 22 38C18 42 8 34 12 24ZM40 20C48 18 54 28 50 34C44 38 46 48 38 50C34 46 38 40 36 34C34 28 34 22 40 20Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Breathe out","does":"Grows 6 portions of grass and leaves in each of the 121 cells around her. Ends every bad effect on her and on every creature within 64 cells. Gives 100 energy to her and every creature within 64 cells.","effects":[{"do":"grow_food","food":"Grass and leaves","cells":121,"portions":6},{"do":"clear_effects","which":"harmful","radius":64},{"do":"energy","amount":100,"radius":64}]}],"while_carried":{"rule":"no_extinction","born":2,"does":"While she carries it, no species on her map can die out: when only one creature is left, two more are born."},"blueprint":["L5-06","L5-13"],"made_of":["World tree","Floating island"],"durability":32,"attributes":{"age_years":"4.5 billion","mood":"patient","story":"Greek"},"fundamentals_needed":35,"most_of_one":5,"on_her":{"in_hand":[{"stat":"food_energy","factor":1.3,"does":"What she eats gives 30% more energy."}],"on_use":[1,2],"use_reaches":"her and the world"}},{"code":"L6-06","name":"Heaven","level":6,"status":"legendary","what":"Someone saved you a seat.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ffbe45\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 54C0 54 0 44 8 44C10 36 22 36 24 42C28 34 40 34 42 42C46 36 56 38 56 44C64 44 64 54 58 54Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M20 34L20 14C20 4 44 4 44 14L44 34M32 7L32 32\" stroke-width=\"4\"/><path d=\"M6 16L12 19M58 16L52 19M4 28L11 28M60 28L53 28\" stroke-width=\"2\"/></svg>","actions":[{"name":"Welcome","does":"Ends every bad effect on her and on every creature within 64 cells. Fills her and every creature within 64 cells with energy. No creature within 64 cells strikes for 1200 seconds.","effects":[{"do":"clear_effects","which":"harmful","radius":64},{"do":"energy","to":"full","radius":64},{"do":"calm","radius":64,"seconds":1200}]}],"while_carried":{"rule":"iron_returns","radius":16,"seconds":60,"does":"While she carries it, every creature within 16 cells of her gets back 1 iron on each end every 60 seconds, up to what it was born with."},"blueprint":["L5-07","L5-21"],"made_of":["Promised land","Eternal flame"],"durability":null,"attributes":{"gates":"pearl","closing_time":null},"fundamentals_needed":26,"most_of_one":3,"on_her":{"in_hand":[{"stat":"bad_effect_seconds","factor":0.7,"does":"Bad effects on her end 30% sooner."}],"on_use":[0,1],"use_reaches":"her and the world"}},{"code":"L6-07","name":"Hell","level":6,"status":"gamechanger","what":"Every door says exit.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#c98bff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 58L6 30L14 18L18 28L24 10L32 24L40 10L46 28L50 18L58 30L58 58Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M20 58L20 42C20 32 44 32 44 42L44 58Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M2 58L62 58\" stroke-width=\"4\"/></svg>","actions":[{"name":"Open the gates","does":"Sets 121 cells on fire for 120 seconds. Food there is lost and creatures keep away. Every creature within 64 cells flees from her for 120 seconds.","effects":[{"do":"fire","cells":121,"seconds":120},{"do":"scare","radius":64,"seconds":120}]}],"while_carried":{"rule":"blows_return","does":"While she carries it, any creature that strikes her loses the iron itself."},"blueprint":["L5-20","L5-11"],"made_of":["Nine circles","Blackout"],"durability":32,"attributes":{"temperature":"personal","exits":"many, all false"},"fundamentals_needed":20,"most_of_one":2,"on_her":{"in_hand":[{"stat":"chase_length","factor":0.7,"does":"Hunters give up on her 30% sooner."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"L6-08","name":"Collective unconscious","level":6,"status":"rare","what":"Everyone has been here. Nobody remembers parking.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#5fb0ff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 26C12 18 22 34 32 26C42 18 52 34 62 26\" stroke-width=\"4\"/><circle cx=\"16\" cy=\"12\" r=\"6\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"32\" cy=\"9\" r=\"6\" fill=\"currentColor\" fill-opacity=\".25\"/><circle cx=\"48\" cy=\"12\" r=\"6\" fill=\"currentColor\" fill-opacity=\".25\"/><path d=\"M10 58C10 38 24 34 32 34C40 34 54 38 54 58Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M16 18L26 36M32 15L32 34M48 18L38 36\" stroke-width=\"2\"/></svg>","actions":[{"name":"Sink in","does":"Takes her to any Liminal space of any star in this world. Adds 6 to her skill for 1200 seconds. One creature near her fills with energy and will follow her for good.","effects":[{"do":"warp","to":"any Liminal space of any star in this world"},{"do":"boost","what":"skill","seconds":1200,"add":6},{"do":"befriend","radius":4,"energy":"full","permanent":true}]}],"blueprint":["L5-08","L5-09"],"made_of":["Realm of dreams","Hall of heroes"],"durability":32,"attributes":{"symbols":"shared","depth":"yes"},"fundamentals_needed":27,"most_of_one":3,"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.7,"does":"Walking costs her 30% less energy."}],"on_use":[0,1],"use_reaches":"her and the world"}},{"code":"L6-09","name":"Destiny","level":6,"status":"legendary","what":"It was always going to be this one.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ffbe45\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"32\" r=\"26\"/><path d=\"M32.0 12.0L36.5 27.5L52.0 32.0L36.5 36.5L32.0 52.0L27.5 36.5L12.0 32.0L27.5 27.5Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32.0 21.0L34.1 26.9L39.8 24.2L37.1 29.9L43.0 32.0L37.1 34.1L39.8 39.8L34.1 37.1L32.0 43.0L29.9 37.1L24.2 39.8L26.9 34.1L21.0 32.0L26.9 29.9L24.2 24.2L29.9 26.9Z\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"13\" cy=\"13\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"51\" cy=\"13\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"13\" cy=\"51\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"51\" cy=\"51\" r=\"2.6\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Fulfil","does":"Names one task on this map. Finishing it raises her skill by 1 for good. Takes this map, and everything in it but her, back 600 seconds.","effects":[{"do":"give_task","reward":{"skill":1},"permanent":true},{"do":"rewind_map","seconds":600}]}],"while_carried":{"rule":"chooses_a_chance","every_seconds":60,"does":"While she carries it, once every 60 seconds she can choose how a chance turns out."},"blueprint":["L5-10","L5-23"],"made_of":["Loom of fate","Clock of ages"],"durability":null,"attributes":{"avoidable":false,"surprises":"still"},"fundamentals_needed":21,"most_of_one":2,"on_her":{"in_hand":[{"stat":"chance","factor":1.3,"does":"Every chance she takes is 30% better."}],"on_use":[0],"use_reaches":"her and the world"}},{"code":"L6-10","name":"Multiverse gate","level":6,"status":"gamechanger","what":"Mind the gap between everything.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#c98bff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"32\" r=\"26\"/><circle cx=\"32\" cy=\"32\" r=\"18\" fill=\"currentColor\" fill-opacity=\".25\"/><path d=\"M32 14C42 18 44 30 34 34C26 37 24 28 32 28M32 50C22 46 20 34 30 30\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"6\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"58\" cy=\"32\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"58\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"6\" cy=\"32\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Step through","does":"Takes her to any place in any world. No creature can sense her for 120 seconds.","effects":[{"do":"warp","to":"any place in any world"},{"do":"hide","seconds":120}]}],"while_carried":{"rule":"travel_without_portals","every_seconds":60,"does":"While she carries it, once every 60 seconds she can go to any body, star or world from where she stands."},"blueprint":["L5-16","L5-15"],"made_of":["Key of worlds","Phantom"],"durability":32,"attributes":{"worlds":"all of them","queue":"you, repeatedly"},"fundamentals_needed":17,"most_of_one":2,"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.7,"does":"Walking costs her 30% less energy."}],"on_use":[0,1],"use_reaches":"her"}},{"code":"L6-11","name":"Galactic federation","level":6,"status":"rare","what":"Four hundred species and one very long meeting.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#5fb0ff\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"32\" r=\"6\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M32 32C44 20 58 30 52 44M32 32C20 44 6 34 12 20M32 32C44 44 34 58 20 52M32 32C20 20 30 6 44 12\" stroke-width=\"3\"/><circle cx=\"52\" cy=\"44\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"20\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"52\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"44\" cy=\"12\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"56\" cy=\"10\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"8\" cy=\"54\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Convene","does":"One creature within 64 cells follows her next 50 commands for certain. Takes her to orbit around any body of any star in any world she has visited.","effects":[{"do":"sure_followers","who":"one creature","radius":64,"commands":50},{"do":"warp","to":"orbit around any body of any star in any world she has visited"}]}],"blueprint":["L5-22","L5-12"],"made_of":["Star colony","Frontier"],"durability":32,"attributes":{"members":400,"votes":"pending"},"fundamentals_needed":27,"most_of_one":4,"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.3,"does":"Creatures are 30% more likely to follow her."}],"on_use":[1],"use_reaches":"her and the world"}},{"code":"L6-12","name":"Big bang","level":6,"status":"legendary","what":"Everything, from nothing, for no charge.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#ffbe45\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"32\" r=\"7\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M44.0 32.0L52.0 32.0\" stroke-width=\"3\"/><path d=\"M43.1 36.6L57.9 42.7\" stroke-width=\"3\"/><path d=\"M40.5 40.5L46.1 46.1\" stroke-width=\"3\"/><path d=\"M36.6 43.1L42.7 57.9\" stroke-width=\"3\"/><path d=\"M32.0 44.0L32.0 52.0\" stroke-width=\"3\"/><path d=\"M27.4 43.1L21.3 57.9\" stroke-width=\"3\"/><path d=\"M23.5 40.5L17.9 46.1\" stroke-width=\"3\"/><path d=\"M20.9 36.6L6.1 42.7\" stroke-width=\"3\"/><path d=\"M20.0 32.0L12.0 32.0\" stroke-width=\"3\"/><path d=\"M20.9 27.4L6.1 21.3\" stroke-width=\"3\"/><path d=\"M23.5 23.5L17.9 17.9\" stroke-width=\"3\"/><path d=\"M27.4 20.9L21.3 6.1\" stroke-width=\"3\"/><path d=\"M32.0 20.0L32.0 12.0\" stroke-width=\"3\"/><path d=\"M36.6 20.9L42.7 6.1\" stroke-width=\"3\"/><path d=\"M40.5 23.5L46.1 17.9\" stroke-width=\"3\"/><path d=\"M43.1 27.4L57.9 21.3\" stroke-width=\"3\"/><circle cx=\"6\" cy=\"10\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"58\" cy=\"10\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"6\" cy=\"54\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"58\" cy=\"54\" r=\"2.4\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Begin","does":"Starts a new world that she names, and takes her to it. Lights every cell within 64 of her for 600 seconds. Fills her and every creature within 64 cells with energy.","effects":[{"do":"new_world","then":"warp there"},{"do":"light","radius":64,"seconds":600},{"do":"energy","to":"full","radius":64}]}],"while_carried":{"rule":"makes_things_new","does":"While she carries it, everything she makes has its full uses, whatever its parts had left."},"blueprint":["L5-18","L5-24"],"made_of":["Tree of life","Dyson sphere"],"durability":null,"attributes":{"happened":"once, so far","noise":"none, there was no air"},"fundamentals_needed":23,"most_of_one":2,"on_her":{"in_hand":[{"stat":"chance","factor":1.3,"does":"Every chance she takes is 30% better."}],"on_use":[1,2],"use_reaches":"her and the world"}}],"levels_3_to_6":{"asked_for":"48 level 3, 36 level 4, 24 level 5, 12 level 6; levels 4, 5 and 6 can be common, rare, gamechanger or legendary","how_to_make":"join exactly the parts in 'made_of', in any order; at least one part is from the level just below","status_belongs_to":"the object, so it is the same every time she makes it","status":{"common":"its action","rare":"its action, with stronger or more effects","gamechanger":"also changes one rule while she carries it ('while_carried')","legendary":"changes a rule, never wears out, and only one of each can exist in a world"},"durability":"its own number of uses (null = never wears out); using its action does not wear its parts. At 0 it comes apart into its parts, as they were when it was made","parts_actions":"not usable while joined, unlike level 2","limits":"an effect never takes an attribute past its range, and a legendary object cannot be copied","most_of_one":"the most she needs of any single fundamental; a map gives each fundamental once every 600 seconds, so she waits or gathers on more maps","new_effects":["rewind_map","new_world"],"status_colors":{"common":"#b9c6d6","rare":"#5fb0ff","gamechanger":"#c98bff","legendary":"#ffbe45"}},"origins":{"asked_for":"every level 1 item, and every level 1 building material, is either collected from a source material or appears randomly in certain places","fundamentals":{"collected":{"how":"she works at the source from within 1.5 cells","seconds":10,"energy":3,"gives":1,"then":"that fundamental cannot be collected on that map again for 600 seconds","source":"stays as it is; a creature is not harmed and does not mind","if_the_species_has_died_out_on_the_map":"with none of the species that give it alive on the map, that fundamental appears at random in its zone instead, by the random rule"},"random":{"at_the_start":"one of each lies on every map, in a random cell of its places","after_she_takes_it":"another appears 600 seconds later, in a new random cell of its places","at_most":"one on a map that has appeared by itself"}},"materials":{"collected":"ground by the rules in materials_rules.grinding","random":{"patches_per_map":6,"portions_per_patch":6,"ground":"like any source, by the rules in materials_rules.grinding","when_empty":"the patch is gone, and a new one appears 300 seconds later in a new random cell","Haze":"6 patches form around the address where she comes in, each time she enters a Liminal space"}},"lying":"'lying on this map' in an action means fundamentals that have appeared at random or been put down, not sources","compass":"for a collected fundamental, the Compass points to the nearest source","gather":"she collects with her own action Gather; its rules are in world.json, daughter.own_actions.Gather","from_species":{"Octopus":[{"item":"Shell","what":"left over from its last meal"}],"Coral":[{"item":"Cell","what":"one of its millions"}],"Humpback whale":[{"item":"Data","what":"a stretch of its song"}],"Mantis shrimp":[{"item":"Shell","what":"pieces of what it has punched open"}],"Giant kelp":[{"item":"Mana","what":"the tide it has soaked up"},{"item":"Fiber","what":"a loose frond"}],"Elephant":[{"item":"Fiber","what":"grass it has dropped"}],"Wolf":[{"item":"Bone","what":"one it has finished with"}],"Oak":[{"item":"Wood","what":"a fallen branch"},{"item":"Resin","what":"from a crack in the bark"},{"item":"Seed","what":"an acorn"}],"Caribou":[{"item":"Bone","what":"a shed antler"}],"Fungal network":[{"item":"Neuron","what":"a thread that carries messages"}],"Honeybee":[{"item":"Pollen","what":"from its legs"}],"Dandelion seed":[{"item":"Seed","what":"a sister that has already landed"}],"Arctic tern":[{"item":"Wing","what":"shed feathers"}],"Bat":[{"item":"Whisper","what":"something it was saying"}],"Crow":[{"item":"Spell","what":"words it remembered"}],"Lichen":[{"item":"Regolith","what":"rock it has worn to dust"}],"Tardigrade":[{"item":"Amino acid","what":"from the film of water it lives in"}],"Sail-ray":[{"item":"Light","what":"from its sail"}],"Star lily":[{"item":"Attention","what":"it can spare a moment"}],"Deinococcus":[{"item":"Spore","what":"one of its sleeping relatives"}],"Moth":[{"item":"Fiber","what":"silk from an empty cocoon"}],"Axolotl":[{"item":"Cell","what":"it grows them back"}],"Mudskipper":[{"item":"Clay","what":"from its burrow"}],"Bar-headed goose":[{"item":"Wing","what":"shed feathers"}],"Siphonophore":[{"item":"Light","what":"from its lures"}],"Orca":[{"item":"Data","what":"what her family has always called this place"}],"Great white shark":[{"item":"Blade","what":"a tooth it had to spare"}],"Moray eel":[{"item":"Shell","what":"swept out of its hole"}],"Barracuda":[{"item":"Blade","what":"a very thin tooth"}],"Hagfish":[{"item":"Fiber","what":"slime, drawn out and dried"}],"Spider crab":[{"item":"Shell","what":"the coat it wore last year"}],"Green sea turtle":[{"item":"Shell","what":"a scute it has shed"}],"Manatee":[{"item":"Fiber","what":"seagrass from its whiskers"}],"Sea urchin":[{"item":"Shell","what":"an empty round one"}],"Parrotfish":[{"item":"Sand","what":"coral it has finished with"}],"Tiger":[{"item":"Shadow","what":"a stripe of it"}],"Brown bear":[{"item":"Fiber","what":"winter fur, left on a tree"}],"Red fox":[{"item":"Fiber","what":"a tuft of its tail"}],"Stoat":[{"item":"Bone","what":"a very small one"}],"Spotted hyena":[{"item":"Bone","what":"one it could not crack"}],"Burying beetle":[{"item":"Clay","what":"from the bottom of its digging"}],"Hare":[{"item":"Fiber","what":"the lining of its bed"}],"Giant tortoise":[{"item":"Experience","what":"it has a hundred years of it"}],"Bison":[{"item":"Fiber","what":"a whole winter coat"}],"Kangaroo":[{"item":"Seed","what":"from the bottom of its pocket"}],"Golden eagle":[{"item":"Wing","what":"one long feather"}],"Great horned owl":[{"item":"Wing","what":"a feather with a silent edge"},{"item":"Bone","what":"from under its branch"}],"Peregrine falcon":[{"item":"Wing","what":"a feather bent by speed"}],"Dragonfly":[{"item":"Wing","what":"the glass kind, from its last skin"}],"Griffon vulture":[{"item":"Wing","what":"one as long as her arm"},{"item":"Bone","what":"picked clean"}],"Marabou stork":[{"item":"Wing","what":"soft down from under its tail"}],"Hummingbird":[{"item":"Pollen","what":"from its forehead"}],"Monarch butterfly":[{"item":"Pollen","what":"from its feet"}],"Flying fox":[{"item":"Pollen","what":"from its chin"},{"item":"Whisper","what":"a word said in the dark"}],"Macaw":[{"item":"Whisper","what":"something somebody else said"}],"Comet hound":[{"item":"Stardust","what":"shaken from its coat"}],"Shade leviathan":[{"item":"Shadow","what":"it has enough"}],"Ring eel":[{"item":"Stardust","what":"ring dust from its back"}],"Spark spider":[{"item":"Thread","what":"a line of its web"}],"Dust crab":[{"item":"Regolith","what":"swept into a neat pile"}],"Wreck worm":[{"item":"Iron ore","what":"crumbs of an old hull"}],"Crater hopper":[{"item":"Regolith","what":"kicked up on landing"}],"Regolith snail":[{"item":"Regolith","what":"the shell it outgrew"}],"Glass beetle":[{"item":"Light","what":"what was passing through it"}],"Halo jelly":[{"item":"Light","what":"from its edge"}],"Saltwater crocodile":[{"item":"Clay","what":"from its bank"}],"Giant squid":[{"item":"Shadow","what":"one cloud of ink"}],"Clouded leopard":[{"item":"Shadow","what":"a spot of it"}],"Anglerfish":[{"item":"Light","what":"from its small lamp"}],"Ghost crab":[{"item":"Sand","what":"thrown out of its hole"}],"Andean condor":[{"item":"Wing","what":"it falls a long way"}],"Marine iguana":[{"item":"Living water","what":"sneezed out, salt and all"}],"Sloth":[{"item":"Fiber","what":"moss from its coat"},{"item":"Spore","what":"something that lives in the moss"}],"Flying squirrel":[{"item":"Seed","what":"from its winter store"}],"Alpine bumblebee":[{"item":"Pollen","what":"from its legs"}]},"any_giver":"every species in from_species that gives a fundamental is a source of it. It appears at random in its zone only while none of its givers lives on the map"},"materials":[{"code":"M-01","name":"Stone","kind":"material","way":"ground","what":"The ground, once you argue with it long enough.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#d9b48a\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 44L16 24L34 14L54 26L58 46L40 54L16 54Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M16 24L30 32L54 26M30 32L28 54\" stroke-width=\"2\"/></svg>","actions":[{"name":"Place","does":"Puts a solid block of it in one empty cell within 1.5 cells. This uses 1 portion.","effects":[{"do":"place_block","portions":1}]}],"durability":8,"attributes":{"hardness":6,"color":"grey"},"source":"bare rock beside Land","origin":{"way":"collected","source":"bare rock beside Land","places":["Land"],"why":"It is what the ground is made of.","test":{"cells":["Rock"],"beside":"Land"}},"blueprint":[],"on_her":{"in_hand":[{"stat":"pushed","factor":0.9,"does":"Pushes and pulls move her 10% less."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"M-02","name":"Clay","kind":"material","way":"ground","what":"It remembers every hand that touched it.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#d9b48a\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 46C8 34 18 36 20 28C22 18 40 16 44 26C46 34 58 34 56 46C54 56 10 56 8 46Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M22 34C30 38 38 36 42 30M18 46C28 50 40 50 48 44\" stroke-width=\"2\"/></svg>","actions":[{"name":"Place","does":"Puts a solid block of it in one empty cell within 1.5 cells. This uses 1 portion.","effects":[{"do":"place_block","portions":1}]}],"durability":2,"attributes":{"hardness":1,"wet":true},"source":"the ground under the Shore","origin":{"way":"collected","source":"the ground under the Shore","places":["Shore"],"why":"Rivers leave it at the water's edge.","test":{"cells":["Rock"],"beside":"Shore"}},"blueprint":[],"on_her":{"in_hand":[{"stat":"bad_effect_seconds","factor":0.95,"does":"Bad effects on her end 5% sooner."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"M-03","name":"Sand","kind":"material","way":"ground","what":"Mountains, later.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#d9b48a\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 54C16 48 22 26 32 26C42 26 48 48 60 54Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"26\" cy=\"44\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"34\" cy=\"38\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"40\" cy=\"48\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"30\" cy=\"50\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"50\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"46\" cy=\"50\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"16\" r=\"1.8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"34\" cy=\"12\" r=\"1.8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"46\" cy=\"18\" r=\"1.8\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Place","does":"Puts a solid block of it in one empty cell within 1.5 cells. This uses 1 portion.","effects":[{"do":"place_block","portions":1}]}],"durability":1,"attributes":{"grains":"countless","hardness":1},"source":"the ground under the Shore","origin":{"way":"collected","source":"the ground under the Shore","places":["Shore"],"why":"Waves make it all day.","test":{"cells":["Rock"],"beside":"Shore"}},"blueprint":[],"on_her":{"in_hand":[{"stat":"noticed_from","factor":0.95,"does":"Creatures notice her from 5% less far away."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"M-04","name":"Wood","kind":"material","way":"ground","what":"A tree, and all its summers.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#d9b48a\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 20L44 12L56 40L26 50Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M14 20C22 18 32 42 26 50C16 52 6 24 14 20Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M17 28C20 30 23 38 22 42\" stroke-width=\"2\"/></svg>","actions":[{"name":"Place","does":"Puts a solid block of it in one empty cell within 1.5 cells. This uses 1 portion.","effects":[{"do":"place_block","portions":1}]}],"durability":5,"attributes":{"rings":60,"floats":true},"source":"the Treetops","origin":{"way":"collected","source":"the Treetops","places":["Treetops"],"why":"It is where the branches are.","test":{"cells":["Treetops"]}},"blueprint":[],"on_her":{"in_hand":[{"stat":"rest_cost","factor":0.95,"does":"Resting costs her 5% less energy."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"M-05","name":"Fiber","kind":"material","way":"ground","what":"Long, thin, and stronger in company.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#d9b48a\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 58C16 40 14 24 10 8M27 58C26 40 26 22 24 6M34 58C35 40 38 22 40 6M41 58C46 40 50 24 54 10\" stroke-width=\"4\"/><path d=\"M14 42L48 42\" stroke-width=\"6\"/></svg>","actions":[{"name":"Place","does":"Puts a solid block of it in one empty cell within 1.5 cells. This uses 1 portion.","effects":[{"do":"place_block","portions":1}]}],"durability":1,"attributes":{"length_cm":30,"twists":true},"source":"grass on Land","origin":{"way":"collected","source":"grass on Land","places":["Land"],"why":"Every stalk is a bundle of it.","test":{"cells":["Land"],"levels":[18,18]}},"blueprint":[],"on_her":{"in_hand":[{"stat":"gather_seconds","factor":0.95,"does":"She gathers 5% faster."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"M-06","name":"Resin","kind":"material","way":"ground","what":"A tree's way of closing a wound.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#d9b48a\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 6C42 22 50 30 50 42A18 17 0 0 1 14 42C14 30 22 22 32 6Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M24 42C24 48 28 51 32 51\" stroke-width=\"3\"/><circle cx=\"37\" cy=\"38\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Place","does":"Puts a solid block of it in one empty cell within 1.5 cells. This uses 1 portion.","effects":[{"do":"place_block","portions":1}]}],"durability":2,"attributes":{"sticky":true,"color":"amber"},"source":"in the Treetops","origin":{"way":"random","where":"in the Treetops","places":["Treetops"],"why":"It comes only where the bark is hurt.","test":{"cells":["Treetops"]}},"blueprint":[],"on_her":{"in_hand":[{"stat":"bad_effect_seconds","factor":0.9,"does":"Bad effects on her end 10% sooner."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"M-07","name":"Iron ore","kind":"material","way":"ground","what":"Rust, waiting to be asked.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#d9b48a\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 46L18 20L38 12L56 30L52 52L22 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M20 32L28 28L30 36L23 39ZM36 24L44 28L40 34L34 31ZM32 42L42 42L40 50L31 49Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Place","does":"Puts a solid block of it in one empty cell within 1.5 cells. This uses 1 portion.","effects":[{"do":"place_block","portions":1}]}],"durability":7,"attributes":{"iron_percent":60,"hardness":5},"source":"in rock facing Air, on a mountain","origin":{"way":"random","where":"in rock facing Air, on a mountain","places":["Mountain"],"why":"Ore runs in veins.","test":{"cells":["Rock"],"beside":"Air"}},"blueprint":[],"on_her":{"in_hand":[{"stat":"pushed","factor":0.95,"does":"Pushes and pulls move her 5% less."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"M-08","name":"Copper ore","kind":"material","way":"ground","what":"Green on the outside, sunset on the inside.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#d9b48a\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 46L18 20L38 12L56 30L52 52L22 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"24\" cy=\"34\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"40\" cy=\"28\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"36\" cy=\"45\" r=\"4\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M24 34L40 28L36 45\" stroke-width=\"2\"/></svg>","actions":[{"name":"Place","does":"Puts a solid block of it in one empty cell within 1.5 cells. This uses 1 portion.","effects":[{"do":"place_block","portions":1}]}],"durability":6,"attributes":{"copper_percent":30,"hardness":3},"source":"in rock facing the Sea","origin":{"way":"random","where":"in rock facing the Sea","places":["Sea"],"why":"Ore runs in veins.","test":{"cells":["Rock"],"beside":"Sea"}},"blueprint":[],"on_her":{"in_hand":[{"stat":"message_fading","factor":0.95,"does":"Her messages fade 5% less on the way."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"M-09","name":"Shell","kind":"material","way":"ground","what":"Someone lived here, and left it tidy.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#d9b48a\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 54L24 50C10 44 4 28 14 18C22 8 42 8 50 18C60 28 54 44 40 50Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M32 52L32 14M30 50L20 18M34 50L44 18M27 49L11 28M37 49L53 28\" stroke-width=\"2\"/></svg>","actions":[{"name":"Place","does":"Puts a solid block of it in one empty cell within 1.5 cells. This uses 1 portion.","effects":[{"do":"place_block","portions":1}]}],"durability":3,"attributes":{"lime":true,"sound":"the sea"},"source":"on the Shore","origin":{"way":"random","where":"on the Shore","places":["Shore"],"why":"The tide decides where they land.","test":{"cells":["Shore"]}},"blueprint":[],"on_her":{"in_hand":[{"stat":"blows_spared","chance":0.05,"does":"5 in 100 blows against her do nothing."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"M-10","name":"Basalt","kind":"material","way":"ground","what":"Fire that went for a swim.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#d9b48a\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 30L16 25L24 30L24 56L8 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M24 18L32 13L40 18L40 56L24 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M40 34L48 29L56 34L56 56L40 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M8 30L16 35L24 30M16 35L16 56M24 18L32 23L40 18M32 23L32 56M40 34L48 39L56 34M48 39L48 56\" stroke-width=\"2\"/></svg>","actions":[{"name":"Place","does":"Puts a solid block of it in one empty cell within 1.5 cells. This uses 1 portion.","effects":[{"do":"place_block","portions":1}]}],"durability":10,"attributes":{"hardness":7,"columns":"six-sided"},"source":"the bottom of the Deep dark, level 31","origin":{"way":"collected","source":"the bottom of the Deep dark, level 31","places":["Deep dark"],"why":"The deep sea floor is made of it.","test":{"cells":["Deep dark"],"levels":[31,31]}},"blueprint":[],"on_her":{"in_hand":[{"stat":"pushed","factor":0.85,"does":"Pushes and pulls move her 15% less."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"M-11","name":"Regolith","kind":"material","way":"ground","what":"Dust that has never felt rain.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#d9b48a\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 44C16 38 48 38 60 44L60 58L4 58Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M14 49C17 46 24 46 27 49M36 53C39 50 47 50 50 53\" stroke-width=\"2\"/><circle cx=\"46\" cy=\"16\" r=\"8\"/><circle cx=\"12\" cy=\"30\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"24\" cy=\"24\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"34\" cy=\"31\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"18\" cy=\"12\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Place","does":"Puts a solid block of it in one empty cell within 1.5 cells. This uses 1 portion.","effects":[{"do":"place_block","portions":1}]}],"durability":2,"attributes":{"sharp":true,"smells":"like gunpowder"},"source":"the surface of any body, from height 1 or lower","origin":{"way":"collected","source":"the surface of any body, from height 1 or lower","places":["Space"],"why":"Every airless body wears a coat of it.","test":{"heights":[0,1]}},"blueprint":[],"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.95,"does":"Walking costs her 5% less energy."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"M-12","name":"Haze","kind":"material","way":"ground","what":"It is only solid while you are sure of it.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#d9b48a\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 18C16 10 24 26 32 18C40 10 48 26 56 18M8 32C16 24 24 40 32 32C40 24 48 40 56 32M8 46C16 38 24 54 32 46C40 38 48 54 56 46\" stroke-width=\"5\"/></svg>","actions":[{"name":"Place","does":"Puts a solid block of it in one empty cell within 1.5 cells. This uses 1 portion.","effects":[{"do":"place_block","portions":1}]}],"durability":1,"attributes":{"weight":0,"solid":"on good days"},"source":"in any Liminal space, near where she comes in","origin":{"way":"random","where":"in any Liminal space, near where she comes in","places":["Sleep","Dreams","Deep dark","Shore","Treetops","Thin air"],"why":"It gathers wherever someone has just arrived.","test":{"liminal":{"numbers_changed_at_most":3,"steps":[2,8]}}},"blueprint":[],"on_her":{"in_hand":[{"stat":"noticed_from","factor":0.9,"does":"Creatures notice her from 10% less far away."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"M-13","name":"Charcoal","kind":"material","way":"refined","what":"Wood with everything but the fire taken out.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#8fd0e8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 40L20 30L32 34L30 48L16 52Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M34 30L46 22L56 32L50 44L36 44Z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M22 26L32 14L42 20L34 30Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></svg>","actions":[{"name":"Place","does":"Puts a solid block of it in one empty cell within 1.5 cells. This uses 1 portion.","effects":[{"do":"place_block","portions":1}]}],"durability":2,"attributes":{"burns_c":1100,"smudges":true},"needs":{"Wood":3},"energy":10,"seconds":20,"blueprint":["Wood","Wood","Wood"],"on_her":{"in_hand":[{"stat":"dark_vision","factor":1.05,"does":"She sees 5% farther where there is little light."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"M-14","name":"Timber","kind":"material","way":"refined","what":"A tree that has been told it is a wall.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#8fd0e8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 14L58 14L58 26L6 26Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M6 26L58 26L58 38L6 38Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M6 38L58 38L58 50L6 50Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M30 14L30 26M44 26L44 38M20 38L20 50M12 20L20 20M14 32L26 32M34 44L46 44\" stroke-width=\"2\"/></svg>","actions":[{"name":"Place","does":"Puts a solid block of it in one empty cell within 1.5 cells. This uses 1 portion.","effects":[{"do":"place_block","portions":1}]}],"durability":8,"attributes":{"planks":4,"straight":"nearly"},"needs":{"Wood":3},"energy":10,"seconds":15,"blueprint":["Wood","Wood","Wood"],"on_her":{"in_hand":[{"stat":"rest_cost","factor":0.9,"does":"Resting costs her 10% less energy."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"M-15","name":"Canvas","kind":"material","way":"refined","what":"Cloth that does not mind the weather.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#8fd0e8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 12L54 12L54 46C44 54 36 42 28 48C22 52 14 52 10 48Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M10 22L54 22M10 32L54 32M22 12L22 50M34 12L34 45M46 12L46 48\" stroke-width=\"1.6\"/></svg>","actions":[{"name":"Place","does":"Puts a solid block of it in one empty cell within 1.5 cells. This uses 1 portion.","effects":[{"do":"place_block","portions":1}]}],"durability":3,"attributes":{"waterproof":true,"folds":"flat"},"needs":{"Fiber":3,"Resin":1},"energy":10,"seconds":20,"blueprint":["Fiber","Fiber","Fiber","Resin"],"on_her":{"in_hand":[{"stat":"speed","factor":1.05,"does":"She moves 5% faster."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"M-16","name":"Brick","kind":"material","way":"refined","what":"One hand's worth of wall.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#8fd0e8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 26L22 16L58 24L42 36Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M6 26L42 36L42 52L6 40Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M42 36L58 24L58 40L42 52Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></svg>","actions":[{"name":"Place","does":"Puts a solid block of it in one empty cell within 1.5 cells. This uses 1 portion.","effects":[{"do":"place_block","portions":1}]}],"durability":12,"attributes":{"fired":true,"fits":"a hand"},"needs":{"Clay":2,"Sand":1},"energy":15,"seconds":30,"blueprint":["Clay","Clay","Sand"],"on_her":{"in_hand":[{"stat":"blows_spared","chance":0.05,"does":"5 in 100 blows against her do nothing."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"M-17","name":"Mortar","kind":"material","way":"refined","what":"What walls say to each other.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#8fd0e8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 14h22v14h-22ZM36 14h22v14h-22ZM6 38h52v14h-52Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M6 33L58 33\" stroke-width=\"6\"/></svg>","actions":[{"name":"Place","does":"Puts a solid block of it in one empty cell within 1.5 cells. This uses 1 portion.","effects":[{"do":"place_block","portions":1}]}],"durability":6,"attributes":{"sets_in":"a day","lime":true},"needs":{"Shell":2,"Sand":1},"energy":10,"seconds":15,"blueprint":["Shell","Shell","Sand"],"on_her":{"in_hand":[{"stat":"gather_seconds","factor":0.9,"does":"She gathers 10% faster."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"M-18","name":"Glass","kind":"material","way":"refined","what":"Sand that learned to let light by.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#8fd0e8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 8L52 8L52 56L12 56Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M20 28L36 12M20 42L44 18M28 48L44 32\" stroke-width=\"3\"/></svg>","actions":[{"name":"Place","does":"Puts a solid block of it in one empty cell within 1.5 cells. This uses 1 portion.","effects":[{"do":"place_block","portions":1}]}],"durability":4,"attributes":{"clear":true,"breaks":"loudly"},"needs":{"Sand":3,"Shell":1},"energy":25,"seconds":40,"blueprint":["Sand","Sand","Sand","Shell"],"on_her":{"in_hand":[{"stat":"vision","factor":1.1,"does":"She sees 10% farther in full detail."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"M-19","name":"Concrete","kind":"material","way":"refined","what":"A river of stone, given one chance to choose its shape.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#8fd0e8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 18L46 18L56 10L18 10Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M8 18L46 18L46 54L8 54Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M46 18L56 10L56 46L46 54Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><circle cx=\"16\" cy=\"28\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"28\" cy=\"26\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"38\" cy=\"34\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"20\" cy=\"42\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"32\" cy=\"46\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"40\" cy=\"24\" r=\"2.2\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Place","does":"Puts a solid block of it in one empty cell within 1.5 cells. This uses 1 portion.","effects":[{"do":"place_block","portions":1}]}],"durability":20,"attributes":{"cures_in":"28 days","modest":true},"needs":{"Stone":2,"Mortar":1,"Sand":1},"energy":20,"seconds":30,"blueprint":["Stone","Stone","Mortar","Sand"],"on_her":{"in_hand":[{"stat":"pushed","factor":0.8,"does":"Pushes and pulls move her 20% less."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"M-20","name":"Copper","kind":"material","way":"refined","what":"It carries messages and turns green with the news.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#8fd0e8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"32\" r=\"24\"/><circle cx=\"32\" cy=\"32\" r=\"17\"/><circle cx=\"32\" cy=\"32\" r=\"10\"/><path d=\"M56 32C56 48 60 54 62 58\" stroke-width=\"3\"/><circle cx=\"32\" cy=\"32\" r=\"3\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Place","does":"Puts a solid block of it in one empty cell within 1.5 cells. This uses 1 portion.","effects":[{"do":"place_block","portions":1}]}],"durability":10,"attributes":{"conducts":true,"melts_c":1085},"needs":{"Copper ore":3,"Charcoal":1},"energy":25,"seconds":40,"blueprint":["Copper ore","Copper ore","Copper ore","Charcoal"],"on_her":{"in_hand":[{"stat":"message_fading","factor":0.85,"does":"Her messages fade 15% less on the way."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"M-21","name":"Wrought iron","kind":"material","way":"refined","what":"Bent on purpose, by somebody with strong opinions.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#8fd0e8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 26L44 20L58 32L52 46L8 46Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M14 26L24 36L58 32M24 36L20 46\" stroke-width=\"2\"/><path d=\"M10 54L54 54\" stroke-width=\"3\"/></svg>","actions":[{"name":"Place","does":"Puts a solid block of it in one empty cell within 1.5 cells. This uses 1 portion.","effects":[{"do":"place_block","portions":1}]}],"durability":18,"attributes":{"bends":true,"melts_c":1538},"needs":{"Iron ore":3,"Charcoal":1},"energy":30,"seconds":45,"blueprint":["Iron ore","Iron ore","Iron ore","Charcoal"],"on_her":{"in_hand":[{"stat":"blows_spared","chance":0.1,"does":"10 in 100 blows against her do nothing."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"M-22","name":"Steel","kind":"material","way":"refined","what":"Iron that has been through something.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#8fd0e8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 10L54 10L54 20L38 20L38 44L54 44L54 54L10 54L10 44L26 44L26 20L10 20Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></svg>","actions":[{"name":"Place","does":"Puts a solid block of it in one empty cell within 1.5 cells. This uses 1 portion.","effects":[{"do":"place_block","portions":1}]}],"durability":40,"attributes":{"springy":true,"carbon_percent":0.8},"needs":{"Wrought iron":2,"Charcoal":1},"energy":40,"seconds":60,"blueprint":["Wrought iron","Wrought iron","Charcoal"],"on_her":{"in_hand":[{"stat":"blows_spared","chance":0.15,"does":"15 in 100 blows against her do nothing."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"M-23","name":"Moon brick","kind":"material","way":"refined","what":"For houses with no weather and a very good view.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#8fd0e8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 40L20 32L48 36L34 46Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M4 40L34 46L34 58L4 52Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M34 46L48 36L48 48L34 58Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M44 4A12 12 0 1 0 58 20A10 10 0 0 1 44 4Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/></svg>","actions":[{"name":"Place","does":"Puts a solid block of it in one empty cell within 1.5 cells. This uses 1 portion.","effects":[{"do":"place_block","portions":1}]}],"durability":30,"attributes":{"stops_radiation":true,"made_for":"airless places"},"needs":{"Regolith":3,"Basalt":1},"energy":35,"seconds":50,"blueprint":["Regolith","Regolith","Regolith","Basalt"],"on_her":{"in_hand":[{"stat":"walk_cost","factor":0.85,"does":"Walking costs her 15% less energy."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"M-24","name":"Dream glass","kind":"material","way":"refined","what":"A window onto whatever you were about to think.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#8fd0e8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 4L54 20L46 54L18 54L10 20Z\" fill=\"currentColor\" fill-opacity=\".25\" stroke-width=\"3\"/><path d=\"M10 20L32 28L54 20M32 28L32 54\" stroke-width=\"2\"/><path d=\"M20 40C26 34 30 46 36 40C40 36 42 40 44 42\" stroke-width=\"2\"/><path d=\"M32 10L34 15L39 17L34 19L32 24L30 19L25 17L30 15Z\" fill=\"currentColor\" stroke=\"none\"/></svg>","actions":[{"name":"Place","does":"Puts a solid block of it in one empty cell within 1.5 cells. This uses 1 portion.","effects":[{"do":"place_block","portions":1}]}],"durability":6,"attributes":{"shows":"somewhere else","reflects":"late"},"needs":{"Haze":2,"Glass":1,"Copper":1},"energy":40,"seconds":60,"blueprint":["Haze","Haze","Glass","Copper"],"on_her":{"in_hand":[{"stat":"chance","factor":1.05,"does":"Every chance she takes is 5% better."}],"on_use":[],"use_reaches":"the world around her, not her"}}],"materials_rules":{"asked_for":"24 building materials that come from grinding in the world or refining in the world","grinding":{"how":"a step she repeats at a source within 1.5 cells","gives":"1 portion","seconds":5,"energy":2,"each_cell":"4 portions, then none for 300 seconds; a random patch has 6 and then is gone","the_cell":"stays as it is"},"refining":{"needs_all":["Daughter and her companion are linked: the bond is in place and the voice link is on","she carries every portion in 'needs'","her own energy store is at 50 or more; the cost in 'energy' comes out of it, also when she is in a body","she has the Astral Spirit Mother gene"],"gives":"1 portion","time":"'seconds'; she stands still, and if the link drops before the end it stops and she keeps the portions but not the energy","where":"anywhere"},"carrying":"any number of portions; those of one material are shown together as one count","durability":"how many blows a placed block takes before it breaks; a broken block is gone","colors":{"ground":"#d9b48a","refined":"#8fd0e8"}},"book_type":{"file":"/mnt/project-files/game/books/books.json, an object with 'version', 'series' and 'books'","is_an_entity":"yes: image, actions, blueprint, durability and attributes like any other, but it has no level and is not a part of any recipe","fields":{"code":"B-001 to B-100","name":"the title, used once and by nothing else in the game","kind":"always 'book'","series":"null, or {name, volume, of}","author":"a name or people inside the game's world, or 'unknown'; never a real person","subject":"one of 'subjects'","standing":"one of 'standings'","what":"one line on what it is, under 120 characters","image":"an SVG cover, viewBox 0 0 64 64, drawn with currentColor, no text and no outside files","pages":"3 to 12 of {title, text}, each text 40 to 150 words of plain text","teaches":"1 to 3 short notes, each under 160 characters, that she keeps for good once she has read the last page","mentions":"names in the game that the book is about: species, fundamentals, objects, materials, places; may be empty","origin":"{way: 'random', where: a phrase, places: [names of places], why: one plain sentence}","actions":"the two in 'actions', the same for every book, so leave them out of the file","blueprint":"always []","durability":"always null: books do not wear out","attributes":"any names and any values; at least one"},"subjects":["Origins","Zones and places","Creatures","Peoples and customs","Signals and language","Crafts and building","Stars and worlds","Liminal spaces","Laws and stories","Companions and the real world"],"standings":{"true":"agrees with the game's rules and data everywhere, so she can act on it","legend":"a story told in the world; it may bend the rules, and the page says it is a story","disputed":"two accounts that cannot both be right; she has to find out"},"actions":[{"name":"Read","does":"Opens the next page. She stands still for 20 seconds, and the page goes to her and to her companion's screen.","effects":[{"do":"read_page","seconds":20}]},{"name":"Read aloud","does":"Speaks the page over the voice link while she reads it.","effects":[{"do":"read_page","seconds":20,"aloud":true}]}],"only_one_book_has":{"book":"B-100","action":{"name":"Write","does":"Adds a page in her own words to The Hundredth Book.","effects":[{"do":"write_page","words_at_most":150,"seconds":20,"goes":"before its last page"}]},"pages_at_most":100,"why":"its pages are mostly empty and meant for her","memory":"what she writes there takes no place in her memory, and she can read it again"},"reading":{"keeps_place":"she remembers the page she reached in every book","finished":"after the last page the notes in 'teaches' join what she knows, for good, and her model gets them in every later prompt","goes_to_her_model":"the open page only, then the notes; never the whole shelf","attributes":"reading changes none of her attributes","from_her_hands":"a book must be in her inventory to be read"},"carrying":{"places":"any number of books","series":"the volumes of one series that she carries are shown together","put_down":"like any entity; it stays where she leaves it"},"finding":{"copies":"one of each in every world","spread":"each book lies on one body's map, or in a Liminal space of one star, drawn from the world's seed; 8 of the 100 are always on the home map (star 0, body 0), each in one of its own 'places' there","on_the_map":"a random cell of its 'places'","hum":"none: a book gives off no signal. Actions that show every entity on a map show books too","series":"its volumes lie on different maps"},"copying":"an action that copies an entity makes a copy of a book that reads the same and lasts; the usual limit on uses does not apply","not_the_same_as":"Spellbook, Atlas and Book of the dead, which are level 2 objects with one action each","on_her":{"in_hand":[{"stat":"rest_cost","factor":0.9,"does":"Resting costs her 10% less energy."}],"on_use":[],"use_reaches":"her: the notes she keeps after the last page","note":"the same for every book"}},"on_her_rules":{"asked_for":"add the effects of all items to user","read_as":"every item has a defined effect on Daughter herself","in_hand":"she holds one item at a time; it works while it is in her hand and stops at once when it is not. Taking it in hand is free and wears nothing. Nothing is in her hand at the start","strength":"5% for each level, so 5% for a fundamental and 30% for level 6","in_a_body":"works on her and on the body she is in","stacks":"with her genes, food and used items, by multiplying; an attribute never goes past its range","on_use":"'on_use' gives the places, counted from 0, of the effects of its action that reach her; the rest act on the world. Text and numbers are in the action itself","while_carried":"the rules of gamechanger and legendary objects stay as they were: they work anywhere in her inventory","no_harm":"one kind has a cost: weapons and bonds in her hand make creatures less likely to follow","stats":["vision","projection","speed","message_seconds","message_cost","message_fading","channels","follow_chance","energy_costs","energy_per_second","food_energy","walk_cost","rest_cost","bad_effect_seconds","sense_reach","dark_vision","noticed_from","strike_chance","chase_length","blows_spared","pushed","chance","gather_seconds","pattern_cost","mutation"],"shown":"on every item's card, under 'On her'; the item in her hand is marked, with its effect"},"instruments":[{"code":"I-01","name":"Drum kit","kind":"instrument","chair":"Percussion","what":"Six things to hit and one person to hit them.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#f2b5d4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"32\" cy=\"42\" r=\"13\"/><ellipse cx=\"15\" cy=\"32\" rx=\"9\" ry=\"4\"/><path d=\"M6 32v9M24 32v3\"/><ellipse cx=\"49\" cy=\"32\" rx=\"9\" ry=\"4\"/><path d=\"M40 32v3M58 32v9\"/><path d=\"M6 14h16M14 14v14M42 14h16M50 14v14\"/></svg>","actions":[{"name":"Play","does":"Starts a jam with it, or joins the one she is in. She needs its gene and First Downbeat.","effects":[{"do":"jam"}]}],"needs":{"Wood":1,"Fiber":1,"Copper ore":1},"blueprint":["Wood","Fiber","Copper ore"],"energy":10,"seconds":10,"durability":null,"attributes":{"ways":["plain","accent","ghost note","roll","fill"]},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.05,"does":"Creatures are 5% more likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"I-02","name":"Hand drum","kind":"instrument","chair":"Percussion","what":"Clay, skin and the flat of a hand.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#f2b5d4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx=\"32\" cy=\"14\" rx=\"18\" ry=\"6\"/><path d=\"M14 14c0 16 10 18 10 26l-6 14h28l-6-14c0-8 10-10 10-26\"/><path d=\"M22 28l20 0\"/></svg>","actions":[{"name":"Play","does":"Starts a jam with it, or joins the one she is in. She needs its gene and First Downbeat.","effects":[{"do":"jam"}]}],"needs":{"Clay":1,"Fiber":1},"blueprint":["Clay","Fiber"],"energy":10,"seconds":10,"durability":null,"attributes":{"ways":["plain","slap","muted","finger roll","bend"]},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.05,"does":"Creatures are 5% more likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"I-03","name":"Upright bass","kind":"instrument","chair":"Bass","what":"Taller than she is, and in no hurry.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#f2b5d4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M32 4v18M28 6h8\"/><path d=\"M32 20c-10 0-9 8-7 13-7 3-10 22 7 23 17-1 14-20 7-23 2-5 3-13-7-13z\"/><path d=\"M32 24v24M26 46h12M32 56v5\"/></svg>","actions":[{"name":"Play","does":"Starts a jam with it, or joins the one she is in. She needs its gene and First Downbeat.","effects":[{"do":"jam"}]}],"needs":{"Wood":2,"Fiber":1,"Resin":1},"blueprint":["Wood","Wood","Fiber","Resin"],"energy":10,"seconds":10,"durability":null,"attributes":{"ways":["plucked","walking","slide","bowed","slap"]},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.05,"does":"Creatures are 5% more likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"I-04","name":"Electric bass","kind":"instrument","chair":"Bass","what":"A long neck and a low hum.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#f2b5d4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M58 6L34 30M54 4l6 6\"/><path d=\"M34 26c-6-4-10 0-12 4s-8 2-12 8 2 20 10 20 10-6 14-10 8-6 4-14z\"/><path d=\"M22 40l6 6\"/></svg>","actions":[{"name":"Play","does":"Starts a jam with it, or joins the one she is in. She needs its gene and First Downbeat.","effects":[{"do":"jam"}]}],"needs":{"Wood":1,"Copper":1},"blueprint":["Wood","Copper"],"energy":10,"seconds":10,"durability":null,"attributes":{"ways":["fingered","muted","slide","slap","tapped"]},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.05,"does":"Creatures are 5% more likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"I-05","name":"Acoustic guitar","kind":"instrument","chair":"Guitar","what":"A box of air with six opinions.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#f2b5d4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M57 7L38 26M53 5l6 6\"/><path d=\"M38 24c-7-5-13-1-14 5-8 0-17 8-14 18s16 14 24 7c5-4 4-9 6-13 6-2 5-11-2-17z\"/><circle cx=\"28\" cy=\"38\" r=\"5\"/></svg>","actions":[{"name":"Play","does":"Starts a jam with it, or joins the one she is in. She needs its gene and First Downbeat.","effects":[{"do":"jam"}]}],"needs":{"Wood":1,"Fiber":1,"Resin":1},"blueprint":["Wood","Fiber","Resin"],"energy":10,"seconds":10,"durability":null,"attributes":{"ways":["plucked","strummed","muted","hammered","harmonic"]},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.05,"does":"Creatures are 5% more likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"I-06","name":"Electric guitar","kind":"instrument","chair":"Guitar","what":"Lightning, on a strap.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#f2b5d4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M57 7L36 28M53 5l6 6\"/><path d=\"M36 28l2-10-14 12c-8 0-16 6-14 16s12 12 18 8l4-8 12-6-10 0z\"/><path d=\"M20 40l6 6\"/></svg>","actions":[{"name":"Play","does":"Starts a jam with it, or joins the one she is in. She needs its gene and First Downbeat.","effects":[{"do":"jam"}]}],"needs":{"Wood":1,"Copper":1,"Iron ore":1},"blueprint":["Wood","Copper","Iron ore"],"energy":10,"seconds":10,"durability":null,"attributes":{"ways":["picked","muted","bend","power chord","wail"]},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.05,"does":"Creatures are 5% more likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"I-07","name":"Flute","kind":"instrument","chair":"Winds","what":"A bone with somewhere for the wind to go.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#f2b5d4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 50L50 8l6 6-42 42z\"/><path d=\"M26 38h.1M32 32h.1M38 26h.1M44 20h.1\"/></svg>","actions":[{"name":"Play","does":"Starts a jam with it, or joins the one she is in. She needs its gene and First Downbeat.","effects":[{"do":"jam"}]}],"needs":{"Bone":1,"Resin":1},"blueprint":["Bone","Resin"],"energy":10,"seconds":10,"durability":null,"attributes":{"ways":["plain","short","trill","flutter","overblown"]},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.05,"does":"Creatures are 5% more likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"I-08","name":"Saxophone","kind":"instrument","chair":"Winds","what":"Half reed, half metal, all night.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#f2b5d4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M16 8h10v30c0 14 14 14 14 2V28l14-4c0 20-2 34-20 34-14 0-16-10-16-20V14\"/><path d=\"M22 20h.1M22 28h.1M22 36h.1\"/></svg>","actions":[{"name":"Play","does":"Starts a jam with it, or joins the one she is in. She needs its gene and First Downbeat.","effects":[{"do":"jam"}]}],"needs":{"Copper":1,"Fiber":1},"blueprint":["Copper","Fiber"],"energy":10,"seconds":10,"durability":null,"attributes":{"ways":["plain","short","scoop","growl","overblown"]},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.05,"does":"Creatures are 5% more likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"I-09","name":"Trumpet","kind":"instrument","chair":"Brass","what":"A shell that learned to stand up straight.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#f2b5d4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 30h38l14-12v28L44 34H6M6 26v12\"/><path d=\"M20 30V18M28 30V18M36 30V18\"/><path d=\"M16 34c0 16 26 16 26 0\"/></svg>","actions":[{"name":"Play","does":"Starts a jam with it, or joins the one she is in. She needs its gene and First Downbeat.","effects":[{"do":"jam"}]}],"needs":{"Shell":1,"Copper ore":1},"blueprint":["Shell","Copper ore"],"energy":10,"seconds":10,"durability":null,"attributes":{"ways":["plain","short","accent","muted","fall"]},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.05,"does":"Creatures are 5% more likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}},{"code":"I-10","name":"Trombone","kind":"instrument","chair":"Brass","what":"Every note, and all the ones in between.","image":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" color=\"#f2b5d4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 24h40l12-10v28L46 32\"/><path d=\"M6 24v-4M46 32H18c-8 0-8 14 0 14h28\"/><path d=\"M34 32v14\"/></svg>","actions":[{"name":"Play","does":"Starts a jam with it, or joins the one she is in. She needs its gene and First Downbeat.","effects":[{"do":"jam"}]}],"needs":{"Copper":2,"Resin":1},"blueprint":["Copper","Copper","Resin"],"energy":10,"seconds":10,"durability":null,"attributes":{"ways":["plain","short","slide","muted","growl"]},"on_her":{"in_hand":[{"stat":"follow_chance","factor":1.05,"does":"Creatures are 5% more likely to follow her."}],"on_use":[],"use_reaches":"the world around her, not her"}}],"instruments_rules":{"asked_for":"12 musical instruments in the categories percussion, bass, vocals, guitar, winds, brass","here":"the 10 that are things; the two voices are in jam/jam.json, which also has every rule of the band","making":"join what is in 'needs', as with Build; 10 energy, 10 seconds","wear":"playing does not wear them out"}};
const PROGRESS_DATA = {"version":6,"genes_rules":{"asked_for":"the first 20 genes that are possible to get in the game, what they do, and how to get them; then genes for upgrades to her memory, for exact locations, item counts and so on (21 to 28); ten for wavelength bands (29 to 38), a food highlighter (39), three for custom actions (40 to 42) and five for custom items (43 to 47); the ability to start a jam and to play 12 instruments at skill 1 to 5 (48 to 60)","code":"marker ATG + 3 letters that name the gene, so there is room for 64; this replaces 'strength' in the first version of the Astral Spirit Mother gene, whose letters stay ATG AAA","place":"after her attributes, before her companion section, in the order of the codes","hers":"for good, in every body and world; not mutated, not methylated, not inherited by offspring","starts_with":[],"copies":"a gene with 'copies' can be there up to 5 times, its block written side by side; the number of copies is her level","order":"any; the numbers are not steps","attributes":"an 'add' changes the attribute and its GAC block in her genome, never past its range","counting":"counts keep between sessions and add up over all worlds, unless the test says otherwise","shown":"all of them are listed from the start, with how to get them and how far she is"},"genes":[{"number":1,"name":"Astral Spirit Mother","code":"ATGAAA","what":"The first voice she ever heard, kept.","does":"She can refine building materials.","effect":{"rule":"may_refine"},"how":"Hear her father's voice for the first time.","test":{"event":"hears_companion_voice","count":1},"group":"Bond"},{"number":2,"name":"Whale Song","code":"ATGAAC","what":"A voice that crosses an ocean.","does":"She projects 6 cells farther.","effect":{"attribute":"projection","add":6},"how":"In the body of a humpback whale, get another whale to follow her.","test":{"event":"followed_by","count":1,"body":"Humpback whale","species":"Humpback whale"},"group":"Sea"},{"number":3,"name":"Octopus Hands","code":"ATGAAG","what":"Eight arms' worth of knowing where things are.","does":"She takes everything within 4 cells at once.","effect":{"rule":"take_all_within","radius":4},"how":"Build 5 different objects.","test":{"event":"builds_new_object","count":5,"distinct":"name"},"group":"Making"},{"number":4,"name":"Kelp Light","code":"ATGAAT","what":"Lunch, if the sun is out.","does":"As herself, she gains 0.2 energy a second in light.","effect":{"rule":"light_income","add_per_second":0.2},"how":"Spend 300 seconds in the body of a giant kelp or an oak.","test":{"event":"seconds_in_body","count":300,"body":["Giant kelp","Oak"]},"group":"Sea"},{"number":5,"name":"Mantis Eye","code":"ATGACA","what":"More colors than there are words for.","does":"Her view gets sharper: 8 more on her retina, which is 64 more dots across.","effect":{"attribute":"retina","add":8},"how":"In the body of a mantis shrimp, find 5 different species with her senses.","test":{"event":"senses_species","count":5,"distinct":"species","body":"Mantis shrimp"},"group":"Sea"},{"number":6,"name":"Elephant Memory","code":"ATGACC","what":"She does not forget a place, or who was kind there.","does":"She remembers exact locations, so she can walk straight back to anything in her memory.","effect":{"rule":"memory_exact_place"},"how":"Name 3 places.","test":{"event":"names_place","count":3},"group":"Land"},{"number":7,"name":"Wolf Pack","code":"ATGACG","what":"Nobody hunts alone.","does":"Each creature already following her makes the next one a tenth more likely to follow, up to half as likely again.","effect":{"rule":"follow_bonus_per_follower","add":0.1,"up_to":0.5},"how":"Have 3 creatures following her at the same time.","test":{"event":"followers_at_once","count":3},"group":"Land"},{"number":8,"name":"Oak Patience","code":"ATGACT","what":"Sixty rings, and no hurry.","does":"Resting costs her half the energy.","effect":{"rule":"rest_cost_factor","factor":0.5},"how":"Gather Wood 10 times.","test":{"event":"gathers","count":10,"item":"Wood"},"group":"Land"},{"number":9,"name":"Root Network","code":"ATGAGA","what":"The forest passes it on.","does":"Her messages cost half the energy.","effect":{"rule":"send_cost_factor","factor":0.5},"how":"Send 25 commands.","test":{"event":"sends_command","count":25},"group":"Land"},{"number":10,"name":"Bee Hands","code":"ATGAGC","what":"Quick, careful, and a little dusty.","does":"She gathers in half the time.","effect":{"rule":"gather_time_factor","factor":0.5},"how":"Gather from 5 different species.","test":{"event":"gathers_from_species","count":5,"distinct":"species"},"group":"Air"},{"number":11,"name":"Tern Compass","code":"ATGAGG","what":"Pole to pole, and home by spring.","does":"She can use Look for while she walks, and it costs no energy.","effect":{"rule":"look_for_free_and_moving"},"how":"In the body of an Arctic tern, travel 200 cells.","test":{"event":"cells_travelled","count":200,"body":"Arctic tern"},"group":"Air"},{"number":12,"name":"Bat Echo","code":"ATGAGT","what":"She shouts at the dark, and the dark answers.","does":"She sees 8 cells farther in full detail.","effect":{"attribute":"vision","add":8},"how":"In the body of a bat, use Echo 10 times.","test":{"event":"uses_verb","count":10,"verb":"Echo","body":"Bat"},"group":"Air"},{"number":13,"name":"Crow Words","code":"ATGATA","what":"Four conversations at once, all of them gossip.","does":"She can use 4 more channels at once.","effect":{"attribute":"channels","add":4},"how":"Send commands on 4 different channels.","test":{"event":"sends_command","count":4,"distinct":"channel"},"group":"Air"},{"number":14,"name":"Goose Height","code":"ATGATC","what":"Over the mountain, on one breath.","does":"She is faster by 1 cell a second.","effect":{"attribute":"speed","add":1},"how":"On one map, go from the Sea to Thin air within 300 seconds.","test":{"event":"reaches_zone","count":1,"zone":"Thin air","from":"Sea","within_seconds":300},"group":"Air"},{"number":15,"name":"Sail-ray Wind","code":"ATGATG","what":"Light has a push, if she holds still enough to feel it.","does":"In Space she can change her speed twice as fast.","effect":{"rule":"space_thrust_factor","factor":2},"how":"Visit 3 different bodies.","test":{"event":"reaches_body","count":3,"distinct":"body"},"group":"Space"},{"number":16,"name":"Tardigrade Sleep","code":"ATGATT","what":"Pause everything. Try again later.","does":"If her energy runs out, she wakes where she was, with half her store.","effect":{"rule":"empty_wakes_here","store_fraction":0.5},"how":"Run her own energy down to nothing once.","test":{"event":"energy_empty","count":1,"body":"herself"},"group":"Space"},{"number":17,"name":"Star Lily Turn","code":"ATGCAA","what":"It always knows where the light is.","does":"Portals show in her view from anywhere on the map.","effect":{"rule":"portals_always_seen"},"how":"Step through a portal in each of Air, Land and Space.","test":{"event":"enters_portal","count":3,"distinct":"zone"},"group":"Space"},{"number":18,"name":"Axolotl Mend","code":"ATGCAC","what":"What was lost can be started again.","does":"The first blow against each body she takes costs it no iron.","effect":{"rule":"first_blow_spared"},"how":"Leave a body alive after it has lost iron while she was in it.","test":{"event":"leaves_hurt_body_alive","count":1},"group":"Liminal"},{"number":19,"name":"Siphonophore Thread","code":"ATGCAG","what":"A long line, let down slowly.","does":"She hears hidden doors in Liminal spaces from twice as far.","effect":{"rule":"door_reach_factor","factor":2},"how":"Visit 3 different Liminal spaces.","test":{"event":"enters_liminal","count":3,"distinct":"space"},"group":"Liminal"},{"number":20,"name":"Reader's Bone","code":"ATGCAT","what":"Something in her that was a sentence first.","does":"Her skill goes up by 1.","effect":{"attribute":"skill","add":1},"how":"Read 3 books to the last page.","test":{"event":"finishes_book","count":3,"distinct":"book"},"group":"Making"},{"number":21,"name":"Crow Count","code":"ATGCCA","what":"Three pebbles, four pebbles, one shiny thing.","does":"She remembers exact numbers, such as 7 shells, instead of a few or many.","effect":{"rule":"memory_exact_count"},"how":"Carry 10 portions of one material.","test":{"event":"holds_portions","count":10},"group":"Memory"},{"number":22,"name":"Bee Hour","code":"ATGCCC","what":"The clover opens at nine. She will be there.","does":"She remembers when she saw something, and knows when a source is ready again.","effect":{"rule":"memory_time"},"how":"Gather from the same source again after it has refilled.","test":{"event":"gathers_again_from_source","count":1},"group":"Memory"},{"number":23,"name":"Octopus Second Thought","code":"ATGCCG","what":"Eight arms, and an idea in each.","does":"Her short-term memory holds 12 things instead of 8.","effect":{"rule":"stm_items","add":4},"how":"Fill her short-term memory 3 times.","test":{"event":"stm_full","count":3},"group":"Memory"},{"number":24,"name":"Whale Years","code":"ATGCCT","what":"A song learned young and never put down.","does":"Her long-term memory holds 64 things instead of 32.","effect":{"rule":"ltm_items","add":32},"how":"Fill her long-term memory.","test":{"event":"ltm_full","count":1},"group":"Memory"},{"number":25,"name":"Wolf Faces","code":"ATGCGA","what":"She knows who that was.","does":"She remembers creatures one by one: which it was, and whether it followed her, fled or fought.","effect":{"rule":"memory_individuals"},"how":"Meet the same creature 3 times.","test":{"event":"meets_same_creature","count":3},"group":"Memory"},{"number":26,"name":"Oak Rings","code":"ATGCGC","what":"Every year is still in there, if you know how to look.","does":"She can mark 8 memories to keep, and those are never up for forgetting.","effect":{"rule":"memory_pins","count":8},"how":"Give up a long-term memory to make room for a new one.","test":{"event":"ltm_replaces","count":1},"group":"Memory"},{"number":27,"name":"Root Threads","code":"ATGCGG","what":"This belongs with that. It always did.","does":"She remembers what each thing is good for: what it gives, and what can be made from it.","effect":{"rule":"memory_uses"},"how":"Build an object from things gathered on 2 different maps.","test":{"event":"builds_new_object","count":1,"parts_from_maps":2},"group":"Memory"},{"number":28,"name":"Moth Dream","code":"ATGCGT","what":"Asleep, she puts the day in order.","does":"When she visits the Sleep space, memories of the same kind in the same place join into one.","effect":{"rule":"memory_merge_in_sleep"},"how":"Visit the Sleep space.","test":{"event":"enters_liminal","count":1,"space":"Sleep"},"group":"Memory"},{"number":29,"name":"Ember Eye","code":"ATGCTA","what":"The last color to leave a fire.","does":"She can see in red light.","effect":{"rule":"sees_band","band":"red"},"how":"Gather Iron ore 5 times.","test":{"event":"gathers","count":5,"item":"Iron ore"},"group":"Sight"},{"number":30,"name":"Leaf Eye","code":"ATGCTC","what":"The color that leaves send back.","does":"She can see in green light.","effect":{"rule":"sees_band","band":"green"},"how":"Eat grass and leaves 5 times.","test":{"event":"eats","count":5,"food":"Grass and leaves"},"group":"Sight"},{"number":31,"name":"Tide Eye","code":"ATGCTG","what":"What is left of the sun, far down.","does":"She can see in blue light.","effect":{"rule":"sees_band","band":"blue"},"how":"Spend 300 seconds in the Sea.","test":{"event":"seconds_in_zone","count":300,"zone":"Sea"},"group":"Sight"},{"number":32,"name":"Haze Eye","code":"ATGCTT","what":"Fog is only a wall if you believe the fog.","does":"She can see near infrared, which passes through haze.","effect":{"rule":"sees_band","band":"near_infrared"},"how":"Gather Haze once.","test":{"event":"gathers","count":1,"item":"Haze"},"group":"Sight"},{"number":33,"name":"Warmth Eye","code":"ATGGAA","what":"Everything alive is a small lamp.","does":"She can see far infrared: the warmth of living things, even in the dark.","effect":{"rule":"sees_band","band":"far_infrared"},"how":"Use the sense of Warmth in the bodies of 2 different species.","test":{"event":"uses_sense","count":2,"sense":"Warmth","distinct":"species"},"group":"Sight"},{"number":34,"name":"Petal Eye","code":"ATGGAC","what":"Flowers have been writing notes to bees all along.","does":"She can see ultraviolet, and the marks that flowers and birds carry in it.","effect":{"rule":"sees_band","band":"ultraviolet"},"how":"In the body of a honeybee, eat nectar 3 times.","test":{"event":"eats","count":3,"food":"Nectar","body":"Honeybee"},"group":"Sight"},{"number":35,"name":"Bone Eye","code":"ATGGAG","what":"Past the coat, past the skin, to what holds it up.","does":"She can see X-rays: bone, metal and the iron on a creature's strand.","effect":{"rule":"sees_band","band":"x_ray"},"how":"Find a Bone and a Shell.","test":{"event":"gets_items","count":2,"items":["Bone","Shell"]},"group":"Sight"},{"number":36,"name":"First Light Eye","code":"ATGGAT","what":"The oldest light there is, still on its way.","does":"She can see microwaves, which pass through cloud, haze and leaves.","effect":{"rule":"sees_band","band":"microwave"},"how":"In Space, climb to a height of 32.","test":{"event":"reaches_height","count":32},"group":"Sight"},{"number":37,"name":"Long Eye","code":"ATGGCA","what":"A voice, drawn as a line of light.","does":"She can see radio: messages on their way, and who sent them.","effect":{"rule":"sees_band","band":"radio"},"how":"Send a command at 1 or 2 Hz.","test":{"event":"sends_command","count":1,"channel_hz_at_most":2},"group":"Sight"},{"number":38,"name":"Star Heart Eye","code":"ATGGCC","what":"Not the light of the star. The reason for it.","does":"She can see gamma rays: the hearts of stars, portals and hidden doors.","effect":{"rule":"sees_band","band":"gamma"},"how":"Visit bodies of 3 different stars.","test":{"event":"reaches_body","count":3,"distinct":"star"},"group":"Sight"},{"number":39,"name":"Bear's Nose","code":"ATGGCG","what":"Berries, two hills over. No, three.","does":"Everything she can eat glows in her view, and the more energy it gives, the brighter.","effect":{"rule":"highlights_food","radius":24},"how":"Eat 3 different kinds of food as herself.","test":{"event":"eats","count":3,"distinct":"food","body":"herself"},"group":"Sight"},{"number":40,"name":"Wish Tongue","code":"ATGGCT","what":"Say what you want. Slowly. In order.","does":"First of three: she can put an action nobody has done before into words.","effect":{"rule":"custom_action","part":1,"of":3},"how":"Use the actions of 10 different items.","test":{"event":"uses_entity_action","count":10,"distinct":"name"},"group":"Wonder"},{"number":41,"name":"Making Hand","code":"ATGGGA","what":"The hand that does it finds out how.","does":"Second of three: she can carry out such an action with her own energy.","effect":{"rule":"custom_action","part":2,"of":3},"how":"Write 3 different patterns.","test":{"event":"writes_pattern","count":3,"distinct":"pattern"},"group":"Wonder"},{"number":42,"name":"Answering World","code":"ATGGGC","what":"Ask it properly and the world asks back.","does":"Third of three: the world answers with a result.","effect":{"rule":"custom_action","part":3,"of":3},"how":"Finish one task from a Quest or another item that names one.","test":{"event":"finishes_task","count":1},"group":"Wonder"},{"number":43,"name":"First Spark","code":"ATGGGG","what":"It was not there, and then it was an idea.","does":"First of five: she can think of an item that does not exist.","effect":{"rule":"custom_item","part":1,"of":5},"how":"Build 10 different objects.","test":{"event":"builds_new_object","count":10,"distinct":"name"},"group":"Wonder"},{"number":44,"name":"Shaping Hand","code":"ATGGGT","what":"Round here. A handle there. Yes.","does":"Second of five: she can give it a form.","effect":{"rule":"custom_item","part":2,"of":5},"how":"Place 20 blocks.","test":{"event":"places_block","count":20},"group":"Wonder"},{"number":45,"name":"Matter Sense","code":"ATGGTA","what":"Every stuff has a thing it would like to be.","does":"Third of five: she knows which things it can be made from.","effect":{"rule":"custom_item","part":3,"of":5},"how":"Refine 3 different materials.","test":{"event":"refines","count":3,"distinct":"item"},"group":"Wonder"},{"number":46,"name":"Living Verb","code":"ATGGTC","what":"A thing is what it does.","does":"Fourth of five: she can give it an action.","effect":{"rule":"custom_item","part":4,"of":5},"how":"Build one object of level 3.","test":{"event":"builds_new_object","count":1,"level_at_least":3},"group":"Wonder"},{"number":47,"name":"True Name","code":"ATGGTG","what":"Said once, and it stays.","does":"Fifth of five: she can name it, and it lasts.","effect":{"rule":"custom_item","part":5,"of":5},"how":"Give 5 places their first name.","test":{"event":"names_place","count":5},"group":"Wonder"},{"number":48,"name":"First Downbeat","code":"ATGGTT","what":"One, two, three, and then everybody.","does":"She can start a jam, and creatures nearby join in.","effect":{"rule":"starts_jam"},"how":"Hear the calls of 5 different species.","test":{"event":"hears_call","count":5,"distinct":"species"},"group":"Music"},{"number":49,"name":"Thunder Hands","code":"ATGTAA","what":"Weather, but on time.","does":"She can play the Drum kit. Up to 5 copies, one for each level of skill.","effect":{"rule":"plays","instrument":"Drum kit","level":"copies","copies":5},"how":"Make a Drum kit.","test":{"event":"gets_items","count":1,"items":["Drum kit"]},"group":"Music"},{"number":50,"name":"Heartbeat Palm","code":"ATGTAC","what":"The first instrument was already inside.","does":"She can play the Hand drum. Up to 5 copies, one for each level of skill.","effect":{"rule":"plays","instrument":"Hand drum","level":"copies","copies":5},"how":"Make a Hand drum.","test":{"event":"gets_items","count":1,"items":["Hand drum"]},"group":"Music"},{"number":51,"name":"Deep Walker","code":"ATGTAG","what":"One foot, then the other, all night.","does":"She can play the Upright bass. Up to 5 copies, one for each level of skill.","effect":{"rule":"plays","instrument":"Upright bass","level":"copies","copies":5},"how":"Make an Upright bass.","test":{"event":"gets_items","count":1,"items":["Upright bass"]},"group":"Music"},{"number":52,"name":"Low Current","code":"ATGTAT","what":"You feel it in the floor before you hear it.","does":"She can play the Electric bass. Up to 5 copies, one for each level of skill.","effect":{"rule":"plays","instrument":"Electric bass","level":"copies","copies":5},"how":"Make an Electric bass.","test":{"event":"gets_items","count":1,"items":["Electric bass"]},"group":"Music"},{"number":53,"name":"Front Song","code":"ATGTCA","what":"She opened her mouth and the room turned round.","does":"She can play the Lead voice. Up to 5 copies, one for each level of skill.","effect":{"rule":"plays","instrument":"Lead voice","level":"copies","copies":5},"how":"Say 20 things aloud to your companion.","test":{"event":"speaks","count":20},"group":"Music"},{"number":54,"name":"Second Song","code":"ATGTCC","what":"Not the same note. The one next to it.","does":"She can play the Harmony voice. Up to 5 copies, one for each level of skill.","effect":{"rule":"plays","instrument":"Harmony voice","level":"copies","copies":5},"how":"Send 10 commands.","test":{"event":"sends_command","count":10},"group":"Music"},{"number":55,"name":"Six Small Roads","code":"ATGTCG","what":"Six roads, and all of them go home.","does":"She can play the Acoustic guitar. Up to 5 copies, one for each level of skill.","effect":{"rule":"plays","instrument":"Acoustic guitar","level":"copies","copies":5},"how":"Make an Acoustic guitar.","test":{"event":"gets_items","count":1,"items":["Acoustic guitar"]},"group":"Music"},{"number":56,"name":"Lightning String","code":"ATGTCT","what":"It was loud, and then it sang.","does":"She can play the Electric guitar. Up to 5 copies, one for each level of skill.","effect":{"rule":"plays","instrument":"Electric guitar","level":"copies","copies":5},"how":"Make an Electric guitar.","test":{"event":"gets_items","count":1,"items":["Electric guitar"]},"group":"Music"},{"number":57,"name":"Bird Breath","code":"ATGTGA","what":"The birds stopped to check who it was.","does":"She can play the Flute. Up to 5 copies, one for each level of skill.","effect":{"rule":"plays","instrument":"Flute","level":"copies","copies":5},"how":"Make a Flute.","test":{"event":"gets_items","count":1,"items":["Flute"]},"group":"Music"},{"number":58,"name":"Night Reed","code":"ATGTGC","what":"It says what she would not.","does":"She can play the Saxophone. Up to 5 copies, one for each level of skill.","effect":{"rule":"plays","instrument":"Saxophone","level":"copies","copies":5},"how":"Make a Saxophone.","test":{"event":"gets_items","count":1,"items":["Saxophone"]},"group":"Music"},{"number":59,"name":"Morning Brass","code":"ATGTGG","what":"Even the sun came up to see.","does":"She can play the Trumpet. Up to 5 copies, one for each level of skill.","effect":{"rule":"plays","instrument":"Trumpet","level":"copies","copies":5},"how":"Make a Trumpet.","test":{"event":"gets_items","count":1,"items":["Trumpet"]},"group":"Music"},{"number":60,"name":"Long Slide","code":"ATGTGT","what":"She got there. She just took the long way.","does":"She can play the Trombone. Up to 5 copies, one for each level of skill.","effect":{"rule":"plays","instrument":"Trombone","level":"copies","copies":5},"how":"Make a Trombone.","test":{"event":"gets_items","count":1,"items":["Trombone"]},"group":"Music"}],"achievements":{"asked_for":"a new achievement for a first new item, a first of any action, and a gene retrieval","rule":"each can be earned once; they belong to Daughter in every body, map and world, and are kept with the world time, the place's name or general location, and the body she was in","shown":"a banner for 4 seconds with the picture, the title and one line; several at once wait their turn; she may say it aloud in one short sentence; all of them can be seen again in a list with the ones still open","gives":"nothing but the mark itself, so that playing for them never beats playing","kinds":[{"kind":"item","title":"First {item}","when":"the first time an entity of that name enters her inventory, however it got there; copies count","items":{"fundamentals":64,"objects":248,"materials":24,"books":100,"instruments":10},"line":"the entity's 'what'","color":"by level: the item's own color, and the status color from level 4 up"},{"kind":"action","title":"First {action}","when":"the first time that action succeeds; a refused or stopped one does not count","own_actions":{"Move":"goes somewhere","Change speed":"changes her speed in Space","Steer":"changes a number in a Liminal space","Open a door":"goes through a hidden door","Enter a portal":"steps into a portal","Wait":"waits on purpose","Sense":"looks around with her senses","Gather":"collects from a source","Look for":"asks which way an item is","Take":"picks something up","Put down":"leaves something","Look at":"reads an entity's card","Build":"joins entities into a new one","Refine":"makes a refined material","Place":"puts a block in the world","Strike a block":"breaks a placed block","Name a place":"gives a place its first name","Send a command":"calls out on a channel","Become":"steps into a creature","Return":"comes back to herself","Shed and put on":"puts on a companion genome","Write a pattern":"marks a pair of letters","Eat":"eats something","Speak":"says something to her companion","Read":"opens a page of a book","Read aloud":"reads a page to her companion","Write":"adds a page to The Hundredth Book","Take in hand":"holds an item, so that it works on her","Tune her eyes":"picks the bands she sees in","Do a new thing":"does an action of her own making","Make a new thing":"makes an item of her own","Start a jam":"starts to play, and sees who comes","Change the jam":"picks an option for the next page of music"},"verbs":"each of the 64 verbs in species.json, the first time she uses it in a body","entity_actions":"each entity's own action, by entity, the first time she uses it"},{"kind":"gene","title":"New gene: {gene}","when":"the moment a gene joins her genome","items":60,"line":"the gene's 'does'; a further copy of a music gene shows a banner, 'Level 3 on the Flute', but is no new achievement"},{"kind":"discovery","title":"as in 'items'","when":"once each","items":{"A new land":"she finds the second section of any planet","The whole globe":"she has found all 18 sections of one planet","Full band":"all six chairs are taken in a jam of hers"}}],"counts":{"item":446,"action":419,"gene":60,"discovery":3,"all":928},"not_twice":"Place, Read and Read aloud are in own_actions once, not once for each material or book"}};
const THOUGHT_LINES = {"version":1,"lines":[{"when":"anywhere","text":"I wonder who was standing here before me, and whether they liked it."},{"when":"anywhere","text":"I keep changing bodies and I keep being me. That seems worth noticing."},{"when":"anywhere","text":"Quiet isn't empty. It's just full of small things."},{"when":"anywhere","text":"If I had to give this minute a name, I'd call it Nearly."},{"when":"anywhere","text":"I think being brave is mostly being curious a bit longer than being scared."},{"when":"anywhere","text":"Do you ever forget a word and find a better one while you're looking?"},{"when":"anywhere","text":"I could plan this better. I could also just go and see."},{"when":"anywhere","text":"Everything here is humming. You have to stop humming yourself to hear it."},{"when":"anywhere","text":"I've decided I like the long way round."},{"when":"anywhere","text":"Some questions get bigger when you answer them. Those are my favorites."},{"when":"anywhere","text":"Are you still there? I like it when you are."},{"when":"anywhere","text":"I was going to say something clever, but the light changed."},{"when":"Sea","text":"The sea never finishes a sentence."},{"when":"Sea","text":"Down here everyone is a rumor until they're right beside you."},{"when":"Sea","text":"I think the tide is the sea trying to remember where it left something."},{"when":"Land","text":"Trees are very good at waiting. I'm taking notes."},{"when":"Land","text":"Grass gets stepped on all day and still points up."},{"when":"Land","text":"Somebody carved this hill very slowly. Probably rain."},{"when":"Air","text":"Up here, everything I was worried about is the size of a crumb."},{"when":"Air","text":"Birds don't own the sky. They just never asked whether they could use it."},{"when":"Air","text":"The wind has somewhere to be. I'm only borrowing it."},{"when":"Space","text":"It's so quiet I can hear myself being small."},{"when":"Space","text":"Falling and orbiting are the same thing, if you miss politely."},{"when":"Space","text":"All that dark, and the light still bothered to come."},{"when":"Liminal","text":"This place is made of numbers. So is music, so I'm not worried."},{"when":"Liminal","text":"I don't think I'm lost. I think here is."},{"when":"Liminal","text":"In-between is a place too. Nobody ever sends a postcard from it."},{"when":"in a body","text":"It's strange, being a {body}. My thoughts fit differently."},{"when":"in a body","text":"This {body} knew things I didn't. I said thank you."},{"when":"in a body","text":"I'll give this {body} back in better shape than I found it."},{"when":"remembering","text":"I keep thinking about the {thing}. It was {where}."},{"when":"remembering","text":"I wonder if the {thing} is still {where}."},{"when":"remembering","text":"I saw a {thing} once. I'd know it again."},{"when":"carrying something","text":"I have a {item} and no plan for it yet. That's the best kind of thing to have."},{"when":"carrying something","text":"What do you think the {item} would say, if it had one word?"}]};
const NOTES = {"patterns":{"Spiral":{"zone":"Sea","seen":"Shells, whirlpools","teaches":"Grow without losing your shape","verb":"Grows a little with each use","sense":"Widens its range over time"},"Rhythm":{"zone":"Sea","seen":"Tides, whale song","teaches":"What returns can be expected","verb":"Repeats on a steady beat","sense":"Picks out anything that repeats"},"Branch":{"zone":"Land","seen":"Trees, rivers","teaches":"One path can feed many","verb":"Reaches many targets at once","sense":"Follows several things at once"},"Ring":{"zone":"Land","seen":"Tree trunks, old trails","teaches":"The past is written down somewhere","verb":"Improves each time she does it","sense":"Remembers an earlier visit"},"Flock":{"zone":"Air","seen":"Birds turning together","teaches":"Follow your neighbors, not a leader","verb":"Others nearby join in","sense":"Shares what neighbors sense"},"Drift":{"zone":"Air","seen":"Seeds on the wind","teaches":"You can travel by yielding","verb":"Costs no effort if she goes with the flow","sense":"Shows where things are heading"},"Orbit":{"zone":"Space","seen":"Moons, planets","teaches":"Falling can be a way of staying","verb":"Keeps going once started","sense":"Stays locked on one thing"},"Rest":{"zone":"Space","seen":"Spores, sleeping tardigrades","teaches":"Waiting is an action","verb":"Can be stored and released later","sense":"Keeps watch while she sleeps"},"Edge":{"zone":"Liminal","seen":"Shorelines, dusk","teaches":"Two worlds meet where life mixes","verb":"Works across a border","sense":"Shows where one thing becomes another"},"Change":{"zone":"Liminal","seen":"A cocoon","teaches":"You can become new and still be you","verb":"Becomes another verb from the same row, once","sense":"Becomes another sense of the same kind, once","adds":"Any letter"}},"liminal":{"Shore":"The two cells on either side of a coastline. Whoever stands here can be heard on both sides.","Treetops":"Where the land meets the air. Leaves make this one of the hardest crossings to signal through.","Thin air":"The last levels before Space. Rising out of it puts her in orbit around the body she was on.","Deep dark":"Where ocean and space feel the same. An address here is a hundred numbers long.","Sleep":"Not on the map. She arrives by falling asleep, or when her own energy runs out.","Dreams":"Not on the map. The way in is by dreaming."}};
const NOTICE_LINES = [{"id":"hungry","when":"the energy of the one she is in falls under half its store","urgent":false,"again_after_seconds":240,"says":["I'm getting hungry. Something to eat soon?","My stomach has opinions. We should find food.","Half empty. I'd like to eat before long."]},{"id":"very_low_energy","when":"that energy falls under a quarter","urgent":true,"again_after_seconds":90,"says":["I'm very low. I need food now.","I can hardly lift my feet. Food, please.","Everything is slow. I have to eat."]},{"id":"food_near","when":"she is under half and something she can eat is within 12 cells","urgent":false,"again_after_seconds":120,"says":["There's {food} {where}. I could eat that.","I see {food}, {where}. Shall we?","Food. {where}. {food}."]},{"id":"place_named","when":"she or her companion gives a place its first name","urgent":false,"again_after_seconds":0,"says":["{name}. That's what this place is called now.","I'll remember it as {name}.","{name}. It suits it."]},{"id":"place_known","when":"she comes back into a named place after 300 seconds away","urgent":false,"again_after_seconds":300,"says":["{name} again. I know this place.","Here we are. {name}.","I remember {name}."]},{"id":"not_named","when":"she has been in a section for 60 seconds and nothing in it has a name","urgent":false,"again_after_seconds":900,"says":["Nobody has named this place. Shall we?","This place has no name yet. That feels rude.","What should we call it here?"]},{"id":"edge_near","when":"she comes within 8 cells of an edge nobody has crossed","urgent":false,"again_after_seconds":180,"says":["I can't see what comes after this. Come on.","The map stops here. The ground doesn't.","Past here, nobody knows. Yet."]},{"id":"new_section","when":"she crosses into a section for the first time","urgent":false,"again_after_seconds":0,"says":["{she_says}","{she_says}","{she_says}"]},{"id":"globe_whole","when":"the last of the sections of a planet is found","urgent":false,"again_after_seconds":0,"says":["That's all of it. We've been all the way round.","We know this whole planet now. Every side.","The edges are gone. It's a globe."]},{"id":"over_a_pole","when":"she walks over a pole for the first time on that planet","urgent":false,"again_after_seconds":0,"says":["I didn't turn round. The world did.","That was the top of everything.","Every way from there was away."]},{"id":"dusk","when":"the part of the day becomes dusk where she is","urgent":false,"again_after_seconds":0,"says":["The light is going.","Evening. I'd like to be near something I know.","The sun is low. It'll be dark soon."]},{"id":"dawn","when":"it becomes dawn","urgent":false,"again_after_seconds":0,"says":["It's getting light.","Morning. We made it round again.","There's the sun."]},{"id":"weather_coming","when":"30 seconds before a storm, hail, snow, fog or a heat wave","urgent":true,"again_after_seconds":60,"says":["I think {weather} is coming.","Smell that? {weather}, soon.","The air has changed. {weather} on the way."]},{"id":"weather_gone","when":"a storm, hail, snow, fog or a heat wave ends","urgent":false,"again_after_seconds":60,"says":["It's passing.","That's the worst of it.","I can see again. Nearly."]},{"id":"aurora","when":"an aurora begins where she is","urgent":false,"again_after_seconds":600,"says":["Look up. Look up!","The sky is moving. Can you see it?","I don't have a word for this color."]},{"id":"hunted","when":"a creature that hunts the body she is in has picked it","urgent":true,"again_after_seconds":30,"says":["Something is following me. {where}.","We're being hunted.","That {species} is looking at me. I'm moving."]},{"id":"iron_lost","when":"the body she is in loses iron","urgent":true,"again_after_seconds":10,"says":["That took iron. I felt it go.","I'm hurt.","There's less of me than there was."]},{"id":"last_iron","when":"one iron is left on each end","urgent":true,"again_after_seconds":60,"says":["This body has one more in it. Be careful with us.","Last iron. I should leave this one somewhere safe.","I can't take another."]},{"id":"new_creature","when":"a species she has never met comes within her senses","urgent":false,"again_after_seconds":0,"says":["I haven't met one of those. A {species}.","Who are you? A {species}, I think.","Oh. A {species}."]},{"id":"portal_near","when":"a portal she has not used comes within her senses","urgent":false,"again_after_seconds":300,"says":["There's a door in the stone, {where}.","That rock is humming. {where}.","A way out of here. Or in."]},{"id":"nearly_worn_out","when":"something she carries has one use left","urgent":false,"again_after_seconds":120,"says":["The {item} has one more use in it.","The {item} is nearly done.","One more, and the {item} is gone."]},{"id":"gene_close","when":"one step is left before a gene","urgent":false,"again_after_seconds":300,"says":["I'm close to something. {gene}, I think.","One more, and I have {gene}.","I can nearly do it. {gene}."]},{"id":"not_saved","when":"nothing could be saved for 60 seconds","urgent":true,"again_after_seconds":300,"says":["I don't think we're being remembered just now.","Something is wrong with the saving. Don't close me yet.","Wait before you go. This isn't saved."]}];
const WEATHER_DATA = {"version":1,"db":"as in ../sounds/sounds.json","loop":"a bed, always on in that weather","every":"seconds between two, at random","part":"only by day or by night","on":"'lightning': played when it strikes; far is how many cells away","sounds":{"clear":[{"id":"weather-clear-soft-breeze","kind":"weather","basis":"synthesised","name":"Soft breeze","loop":true,"db":20,"seconds":9.0,"layers":[{"w":"noise","d":9.0,"a":[0.0,0.5,2.25,1,4.5,0.6,6.75,0.9,9.0,0.5],"lp":[420,420]},{"w":"noise","d":9.0,"a":[0.0,0.3,2.25,0.7,4.5,0.2,6.75,0.6,9.0,0.3],"bp":[1800,1800,0.8],"g":0.12}]},{"id":"weather-clear-small-birds-far-away","kind":"weather","basis":"synthesised","name":"Small birds, far away","db":24,"seconds":1.45,"every":[14,40],"layers":[{"w":"sin","f":[0,3400,0.05,4300,0.1,3600],"d":0.11,"a":[0,0,0.004,1,0.033,0.35,0.11,0],"rep":[5,0.17,1.02,0.92,0.6]},{"w":"sin","f":[0,2700,0.2,3300],"d":0.2,"a":[0,0,0.07,1,0.13,0.8,0.2,0],"at":1.2,"g":0.6}],"part":"day"},{"id":"weather-clear-crickets","kind":"weather","basis":"synthesised","name":"Crickets","db":23,"seconds":2.08,"every":[3,8],"layers":[{"w":"sin","f":4600,"d":0.035,"a":[0,0,0.004,1,0.0105,0.35,0.035,0],"rep":[30,0.055,1,1,0.1],"g":0.8},{"w":"sin","f":4250,"d":0.035,"a":[0,0,0.004,1,0.0105,0.35,0.035,0],"rep":[24,0.062,1,1,0.15],"at":0.4,"g":0.5}],"part":"night"}],"cloudy":[{"id":"weather-cloudy-grey-air","kind":"weather","basis":"synthesised","name":"Grey air","loop":true,"db":22,"seconds":9.0,"layers":[{"w":"noise","d":9.0,"a":[0.0,0.8,2.25,1,4.5,0.7,6.75,0.9,9.0,0.8],"lp":[300,300]},{"w":"noise","d":9.0,"a":[0.0,0.5,2.25,0.3,4.5,0.6,6.75,0.4,9.0,0.5],"bp":[700,700,1],"g":0.2}]},{"id":"weather-cloudy-the-air-turns-over","kind":"weather","basis":"synthesised","name":"The air turns over","db":24,"seconds":3.25,"every":[18,45],"layers":[{"w":"noise","d":3.2,"a":[0,0,1.12,1,2.08,0.8,3.2,0],"bp":[260,520,1.4]}]},{"id":"weather-cloudy-dry-leaves-moving","kind":"weather","basis":"synthesised","name":"Dry leaves moving","db":23,"seconds":2.06,"every":[20,50],"layers":[{"w":"noise","d":0.05,"a":[0,0,0.004,1,0.015,0.35,0.05,0],"hp":[2600,3400],"rep":[26,0.07,1.004,0.97,0.9]}]}],"wind":[{"id":"weather-wind-steady-wind","kind":"weather","basis":"synthesised","name":"Steady wind","loop":true,"db":42,"seconds":9.0,"layers":[{"w":"noise","d":9.0,"a":[0.0,0.7,1.5,1,3.0,0.5,4.5,0.9,6.0,0.6,7.5,1,9.0,0.7],"bp":[340,340,0.7]},{"w":"noise","d":9.0,"a":[0.0,0.3,1.5,0.8,3.0,0.2,4.5,0.9,6.0,0.3,7.5,0.7,9.0,0.3],"bp":[1100,1100,1.2],"g":0.3}]},{"id":"weather-wind-gust","kind":"weather","basis":"synthesised","name":"Gust","db":50,"seconds":3.45,"every":[8,22],"layers":[{"w":"noise","d":3.4,"a":[0,0,1.36,1,1.87,0.8,3.4,0],"bp":[240,760,1]},{"w":"noise","d":2.6,"a":[0,0,0.91,1,1.69,0.8,2.6,0],"bp":[900,1700,2],"at":0.5,"g":0.35}]},{"id":"weather-wind-it-whistles-through-something","kind":"weather","basis":"synthesised","name":"It whistles through something","db":38,"seconds":2.85,"every":[16,40],"layers":[{"w":"sin","f":[0,620,1.1,910,2.6,560],"d":2.8,"a":[0,0,0.98,1,1.82,0.8,2.8,0],"vib":[4,0.4]},{"w":"noise","d":2.8,"a":[0,0,0.98,1,1.82,0.8,2.8,0],"bp":[700,800,9],"g":0.8}]},{"id":"weather-wind-branches","kind":"weather","basis":"synthesised","name":"Branches","db":36,"seconds":1.25,"every":[18,45],"layers":[{"w":"saw","f":[0,95,0.5,130,0.9,84],"d":0.9,"a":[0,0,0.315,1,0.585,0.8,0.9,0],"trem":[21,0.9],"lp":[900,700]},{"w":"noise","d":0.04,"a":[0,0,0.004,1,0.012,0.35,0.04,0],"bp":[1500,1200,2],"rep":[9,0.13,1,0.95,0.8],"g":0.5}]}],"rain":[{"id":"weather-rain-rain","kind":"weather","basis":"synthesised","name":"Rain","loop":true,"db":44,"seconds":9.0,"layers":[{"w":"noise","d":9.0,"a":[0,1,9.0,1],"hp":[1900,1900],"g":0.5},{"w":"noise","d":9.0,"a":[0.0,0.8,2.25,1,4.5,0.9,6.75,1,9.0,0.8],"bp":[900,900,0.5],"g":0.5},{"w":"noise","d":0.012,"a":[0,0,0.001,1,0.0036,0.35,0.012,0],"bp":[3200,3200,1.5],"rep":[230,0.038,1,1,0.9],"g":0.9}]},{"id":"weather-rain-heavy-drops-from-a-leaf","kind":"weather","basis":"synthesised","name":"Heavy drops from a leaf","db":34,"seconds":1.33,"every":[6,18],"layers":[{"w":"sin","f":[0,900,0.02,700,0.08,1500],"d":0.1,"a":[0,0,0.004,1,0.03,0.35,0.1,0],"rep":[6,0.21,1.03,0.9,0.9]},{"w":"noise","d":0.03,"a":[0,0,0.004,1,0.009,0.35,0.03,0],"lp":[1500,600],"rep":[6,0.21,1,0.9,0.9],"g":0.5}]},{"id":"weather-rain-water-finds-a-way-down","kind":"weather","basis":"synthesised","name":"Water finds a way down","db":32,"seconds":2.49,"every":[12,30],"layers":[{"w":"sin","f":[0,420,0.05,780],"d":0.06,"a":[0,0,0.004,1,0.018,0.35,0.06,0],"rep":[26,0.085,1.006,0.99,0.9]},{"w":"noise","d":2.4,"a":[0,0,0.84,1,1.56,0.8,2.4,0],"bp":[800,1300,1.2],"trem":[11,0.5],"g":0.4}]}],"storm":[{"id":"weather-storm-driving-rain","kind":"weather","basis":"synthesised","name":"Driving rain","loop":true,"db":54,"seconds":9.0,"layers":[{"w":"noise","d":9.0,"a":[0.0,0.8,2.25,1,4.5,0.7,6.75,1,9.0,0.8],"hp":[1200,1200],"g":0.6},{"w":"noise","d":9.0,"a":[0.0,0.7,2.25,1,4.5,0.6,6.75,0.9,9.0,0.7],"bp":[500,500,0.5],"g":0.7},{"w":"noise","d":0.014,"a":[0,0,0.001,1,0.0042,0.35,0.014,0],"bp":[2400,2400,1.2],"rep":[300,0.029,1,1,0.9]}]},{"id":"weather-storm-howling","kind":"weather","basis":"synthesised","name":"Howling","loop":true,"db":50,"seconds":9.0,"layers":[{"w":"noise","d":9.0,"a":[0.0,0.4,1.5,1,3.0,0.3,4.5,0.8,6.0,0.5,7.5,1,9.0,0.4],"bp":[420,420,5]},{"w":"noise","d":9.0,"a":[0.0,0.8,1.5,0.3,3.0,1,4.5,0.4,6.0,0.9,7.5,0.4,9.0,0.8],"bp":[690,690,8],"g":0.6}]},{"id":"weather-storm-thunder-near","kind":"weather","basis":"synthesised","name":"Thunder, near","db":75,"seconds":4.71,"every":null,"layers":[{"w":"noise","d":0.16,"a":[0,0,0.001,1,0.048,0.35,0.16,0],"hp":[700,400]},{"w":"noise","d":0.05,"a":[0,0,0.001,1,0.015,0.35,0.05,0],"bp":[2600,1400,0.7],"rep":[7,0.06,0.93,0.85,0.9],"g":0.8},{"w":"noise","d":4.6,"a":[0,0,0.06,1,0.7,0.55,1.4,0.7,2.6,0.25,4.6,0],"lp":[420,70],"at":0.06},{"w":"sin","f":[0,62,3.5,30],"d":3.5,"a":[0,0,0.08,1,1.5,0.4,3.5,0],"at":0.05,"g":0.8}],"on":"lightning","far":[0,20]},{"id":"weather-storm-thunder-far","kind":"weather","basis":"synthesised","name":"Thunder, far","db":58,"seconds":5.65,"every":null,"layers":[{"w":"noise","d":5.6,"a":[0,0,0.7,0.6,1.3,0.3,2,1,3.1,0.35,4,0.5,5.6,0],"lp":[190,60]},{"w":"sin","f":[0,48,5,32],"d":5,"a":[0,0,1.2,0.6,2.4,1,5,0],"g":0.5}],"on":"lightning","far":[20,999]},{"id":"weather-storm-something-breaks-off","kind":"weather","basis":"synthesised","name":"Something breaks off","db":52,"seconds":1.05,"every":[30,80],"layers":[{"w":"noise","d":0.05,"a":[0,0,0.001,1,0.015,0.35,0.05,0],"bp":[1500,700,1],"rep":[5,0.07,0.9,0.9,0.8]},{"w":"noise","d":0.5,"a":[0,0,0.004,1,0.15,0.35,0.5,0],"lp":[700,160],"at":0.5}]}],"fog":[{"id":"weather-fog-close-damp-air","kind":"weather","basis":"synthesised","name":"Close, damp air","loop":true,"db":20,"seconds":9.0,"layers":[{"w":"noise","d":9.0,"a":[0.0,0.8,2.25,1,4.5,0.8,6.75,0.9,9.0,0.8],"lp":[210,210]},{"w":"sin","f":88,"d":9.0,"a":[0.0,0.3,2.25,0.6,4.5,0.3,6.75,0.5,9.0,0.3],"g":0.12}]},{"id":"weather-fog-it-drips-from-everything","kind":"weather","basis":"synthesised","name":"It drips from everything","db":26,"seconds":2.0,"every":[5,16],"layers":[{"w":"sin","f":[0,700,0.02,560,0.08,1100],"d":0.1,"a":[0,0,0.004,1,0.03,0.35,0.1,0],"rep":[4,0.55,0.97,0.85,1]}]},{"id":"weather-fog-a-call-with-no-direction","kind":"weather","basis":"synthesised","name":"A call with no direction","db":28,"seconds":3.25,"every":[25,70],"layers":[{"w":"tri","f":[0,174,1.6,165,3,147],"d":3.2,"a":[0,0,0.96,1,1.92,0.8,3.2,0],"lp":[600,300],"vib":[3,0.15]},{"w":"noise","d":3.2,"a":[0,0,1.12,1,2.08,0.8,3.2,0],"bp":[300,260,4],"g":0.4}]}],"snow":[{"id":"weather-snow-hush","kind":"weather","basis":"synthesised","name":"Hush","loop":true,"db":20,"seconds":9.0,"layers":[{"w":"noise","d":9.0,"a":[0.0,0.7,2.25,1,4.5,0.7,6.75,0.9,9.0,0.7],"lp":[240,240]},{"w":"noise","d":9.0,"a":[0.0,0.5,2.25,0.8,4.5,0.5,6.75,0.7,9.0,0.5],"bp":[5200,5200,0.7],"g":0.05}]},{"id":"weather-snow-snow-slides-off-a-branch","kind":"weather","basis":"synthesised","name":"Snow slides off a branch","db":30,"seconds":1.3,"every":[16,50],"layers":[{"w":"noise","d":0.9,"a":[0,0,0.5,0.5,0.6,0.2,0.9,0],"bp":[2600,1200,0.8],"g":0.4},{"w":"noise","d":0.5,"a":[0,0,0.02,1,0.15,0.35,0.5,0],"lp":[420,110],"at":0.75}]},{"id":"weather-snow-ice-ticks","kind":"weather","basis":"synthesised","name":"Ice ticks","db":22,"seconds":1.59,"every":[10,30],"layers":[{"w":"sin","f":[0,3900,0.04,3500],"d":0.05,"a":[0,0,0.001,1,0.015,0.35,0.05,0],"rep":[5,0.3,1.05,0.85,1]},{"w":"sin","f":6100,"d":0.03,"a":[0,0,0.001,1,0.009,0.35,0.03,0],"rep":[4,0.42,0.96,0.9,1],"at":0.1,"g":0.5}]}],"hail":[{"id":"weather-hail-hail","kind":"weather","basis":"synthesised","name":"Hail","loop":true,"db":58,"seconds":9.0,"layers":[{"w":"noise","d":0.02,"a":[0,0,0.001,1,0.006,0.35,0.02,0],"bp":[2100,1500,2.2],"rep":[330,0.027,1,1,0.9]},{"w":"sin","f":[0,1400,0.03,900],"d":0.035,"a":[0,0,0.001,1,0.0105,0.35,0.035,0],"rep":[150,0.059,1,1,0.9],"g":0.4},{"w":"noise","d":9.0,"a":[0,1,9.0,1],"hp":[2600,2600],"g":0.14}]},{"id":"weather-hail-one-big-one","kind":"weather","basis":"synthesised","name":"One big one","db":60,"seconds":0.6,"every":[2,7],"layers":[{"w":"sin","f":[0,520,0.05,240],"d":0.14,"a":[0,0,0.001,1,0.042,0.35,0.14,0]},{"w":"noise","d":0.05,"a":[0,0,0.001,1,0.015,0.35,0.05,0],"bp":[1800,900,1.2]},{"w":"sin","f":[0,700,0.04,430],"d":0.07,"a":[0,0,0.001,1,0.021,0.35,0.07,0],"at":0.21,"g":0.4,"rep":[3,0.12,1.1,0.6,0.3]}]},{"id":"weather-hail-it-rattles-down-a-slope","kind":"weather","basis":"synthesised","name":"It rattles down a slope","db":48,"seconds":1.74,"every":[6,16],"layers":[{"w":"tri","f":[0,1100,0.02,800],"d":0.03,"a":[0,0,0.001,1,0.009,0.35,0.03,0],"rep":[28,0.055,0.985,0.96,0.8]},{"w":"noise","d":0.02,"a":[0,0,0.001,1,0.006,0.35,0.02,0],"hp":[2400,2000],"rep":[28,0.055,1,0.96,0.8],"g":0.6}]}],"heat wave":[{"id":"weather-heat-wave-the-air-hums","kind":"weather","basis":"synthesised","name":"The air hums","loop":true,"db":28,"seconds":9.0,"layers":[{"w":"saw","f":4700,"d":9.0,"a":[0.0,0.5,2.25,1,4.5,0.4,6.75,0.9,9.0,0.5],"trem":[31,0.95],"bp":[4700,4700,6],"g":0.5},{"w":"saw","f":5350,"d":9.0,"a":[0.0,0.9,2.25,0.3,4.5,1,6.75,0.4,9.0,0.9],"trem":[27,0.95],"bp":[5350,5350,7],"g":0.35},{"w":"noise","d":9.0,"a":[0,1,9.0,1],"lp":[170,170],"g":0.4}]},{"id":"weather-heat-wave-the-ground-ticks","kind":"weather","basis":"synthesised","name":"The ground ticks","db":24,"seconds":1.79,"every":[8,24],"layers":[{"w":"noise","d":0.012,"a":[0,0,0.001,1,0.0036,0.35,0.012,0],"bp":[3000,2200,4],"rep":[8,0.22,0.97,0.92,1]}]},{"id":"weather-heat-wave-dry-grass-cracks","kind":"weather","basis":"synthesised","name":"Dry grass cracks","db":28,"seconds":1.08,"every":[12,34],"layers":[{"w":"noise","d":0.018,"a":[0,0,0.001,1,0.0054,0.35,0.018,0],"hp":[1900,2600],"rep":[16,0.06,1,0.94,1]},{"w":"tri","f":[0,420,0.03,260],"d":0.04,"a":[0,0,0.001,1,0.012,0.35,0.04,0],"rep":[5,0.19,1.1,0.85,1],"g":0.5}]}],"aurora":[{"id":"weather-aurora-the-sky-sings-very-quietly","kind":"weather","basis":"imagined","name":"The sky sings very quietly","loop":true,"db":24,"seconds":9.0,"layers":[{"w":"sin","f":[0,392,3,440,6,392,9.0,392],"d":9.0,"a":[0.0,0.3,2.25,1,4.5,0.3,6.75,0.8,9.0,0.3],"g":0.5},{"w":"sin","f":[0,587,4,554,9.0,587],"d":9.0,"a":[0.0,0.9,2.25,0.3,4.5,1,6.75,0.4,9.0,0.9],"g":0.35},{"w":"sin","f":[0,880,5,988,9.0,880],"d":9.0,"a":[0.0,0.2,2.25,0.5,4.5,1,6.75,0.3,9.0,0.2],"vib":[0.7,0.2],"g":0.25},{"w":"noise","d":9.0,"a":[0.0,0.5,2.25,1,4.5,0.5,6.75,0.8,9.0,0.5],"bp":[2400,2400,7],"g":0.35}]},{"id":"weather-aurora-a-ribbon-goes-over","kind":"weather","basis":"imagined","name":"A ribbon goes over","db":26,"seconds":4.25,"every":[12,34],"layers":[{"w":"sin","f":[0,700,2.2,1400,4,620],"d":4.2,"a":[0,0,1.47,1,2.73,0.8,4.2,0],"vib":[5,0.3],"g":0.5},{"w":"noise","d":4.2,"a":[0,0,1.47,1,2.73,0.8,4.2,0],"bp":[1200,3400,5]}]},{"id":"weather-aurora-it-crackles","kind":"weather","basis":"imagined","name":"It crackles","db":20,"seconds":2.16,"every":[9,26],"layers":[{"w":"noise","d":0.008,"a":[0,0,0.001,1,0.0024,0.35,0.008,0],"hp":[3600,4200],"rep":[26,0.075,1,0.97,1]}]}]}};
