// One set of line icons for the menu, its pages, the tool bar and what she can do with a creature. 24 x 24, drawn with the text's own colour.
const GLYPH = (() => {
  const P = {
    map: '<path d="M9 4 3.500 6.500v13.500L9 17.500l6 2.500 5.500-2.500V4L15 6.500z"/><path d="M9 4v13.500M15 6.500V20"/>',
    girl: '<circle cx="12" cy="6.500" r="3.200"/><path d="M12 10.500 6.500 19h11zM10 19v2.500M14 19v2.500"/>',
    menu: '<rect x="4" y="4" width="6.500" height="6.500" rx="1.800"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="1.800"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="1.800"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="1.800"/>',
    helix: '<path d="M7 3c0 6 10 6 10 12 0 3-2.500 4.500-5 6M17 3c0 6-10 6-10 12 0 3 2.500 4.500 5 6"/><path d="M8 5.500h8M8 16h8"/>',
    signal: '<path d="M3 12h3l2.500-7 4 14 3-10 1.500 3h4"/>',
    bag: '<path d="M6 9h12l1.500 11h-15z"/><path d="M9 11V7a3 3 0 0 1 6 0v4"/>',
    note: '<circle cx="7" cy="17.500" r="2.600"/><circle cx="17" cy="15.500" r="2.600"/><path d="M9.600 17.500V6l10-2v11.500M9.600 9.500l10-2"/>', antenna: '<path d="M12 11v10M8.500 21h7"/><circle cx="12" cy="8.500" r="2.300"/><path d="M7.500 13a6.500 6.500 0 0 1 0-9M16.500 13a6.500 6.500 0 0 0 0-9M4.500 15.500a10.500 10.500 0 0 1 0-14M19.500 15.500a10.500 10.500 0 0 0 0-14"/>',
    flag: '<path d="M6 21V4M6 4.500c4-2 7 2 12 0v9c-5 2-8-2-12 0"/>',
    leaf: '<path d="M5 19C4 10 9 5 20 4c0 11-5 16-13 14M5 20c2-5 5-8 9-10"/>',
    book: '<path d="M12 6.500C10 4.800 7 4.500 3.500 5v13.500c3.500-.5 6.500-.2 8.500 1.500 2-1.700 5-2 8.500-1.500V5c-3.500-.5-6.500-.2-8.500 1.500zM12 6.500V20"/>',
    paw: '<circle cx="6" cy="11" r="1.900"/><circle cx="10" cy="6.500" r="1.900"/><circle cx="14.500" cy="6.500" r="1.900"/><circle cx="18.500" cy="11" r="1.900"/><path d="M12.200 12c-2.700 0-5 3-5 5.200 0 2.300 2.300 2.300 5 2.300s5 0 5-2.300c0-2.200-2.300-5.200-5-5.200z"/>',
    pin: '<path d="M12 21.500c-4-5-6.500-8-6.500-11.500a6.500 6.500 0 0 1 13 0c0 3.500-2.500 6.500-6.500 11.500z"/><circle cx="12" cy="10" r="2.300"/>',
    sliders: '<path d="M4 7h9M18 7h2M4 17h2M11 17h9"/><circle cx="15.500" cy="7" r="2.300"/><circle cx="8.500" cy="17" r="2.300"/>',
    info: '<circle cx="12" cy="12" r="8.500"/><path d="M12 11v5.500M12 7.600v.1"/>',
    ear: '<path d="M7 10a5.500 5.500 0 0 1 11 0c0 4-4 4.500-4 8a3 3 0 0 1-5.500 1.500"/><path d="M10 10.500a2.500 2.500 0 0 1 5 0c0 1.500-1.500 1.800-2 3"/>',
    eat: '<path d="M12 8.500c-2-2-7-1.500-7 4 0 4.500 3 8 5 8 1 0 1.200-.5 2-.5s1 .5 2 .5c2 0 5-3.500 5-8 0-5.500-5-6-7-4zM12 8.500C12 6 13 4 15.500 3.500"/>',
    planet: '<circle cx="12" cy="12" r="5.200"/><path d="M7.200 14.200C4.200 16.300 2.300 18.200 2.800 19c.8 1.200 6-1.300 11.300-5.300S22.200 6 21.300 5c-.6-.8-3.200.2-6.400 2"/>',
    portal: '<ellipse cx="12" cy="12" rx="6" ry="9"/><path d="M2.500 12H13M10 8.500l3.500 3.500-3.500 3.500"/>',
    spiral: '<path d="M12 12.500c.8-1.200-1-2.300-2.300-1.200-1.900 1.600-.6 4.900 2.500 4.900 3.400 0 5.300-3.400 4.300-6.500-1.200-3.600-5.700-4.900-9-2.800-4 2.500-4.700 8.200-1.900 11.900"/>',
    moon: '<path d="M19.500 14.500A8 8 0 1 1 9.500 4.500a6.500 6.500 0 0 0 10 10z"/>',
    pencil: '<path d="M5 19l1-4L16 5l3 3L9 18zM14 7l3 3"/>',
    mind: '<circle cx="12" cy="12" r="8.500"/><path d="M12 12V3.500M12 12l7.300 4.300M12 12l-7.300 4.300"/>',
    back: '<path d="M9 6 4.500 10.500 9 15M4.500 10.500H15a4.500 4.500 0 0 1 0 9h-3"/>',
    jump: '<path d="M4 20h16M5 15c1-8 9-11 13-5M18.500 5v5.500H13"/>', hand: '<path d="M8 12V6.500a1.500 1.500 0 0 1 3 0V11M11 11V4.800a1.500 1.500 0 0 1 3 0V11M14 11V6.500a1.500 1.500 0 0 1 3 0V14c0 4-2 6.500-5.500 6.500-3 0-4.500-1.500-5.700-4L4 13.200c-.6-1.500 1.300-2.400 2.200-1.100L8 14.500"/>',
    up: '<path d="M12 20V5M6 11l6-6 6 6"/>', down: '<path d="M12 4v15M6 13l6 6 6-6"/>', go: '<path d="M4 12h15M13 6l6 6-6 6"/>',
    call: '<path d="M4 10v4h3.500l5 4V6l-5 4zM16 9a4.500 4.500 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11"/>',
    hold: '<circle cx="12" cy="5.500" r="2"/><path d="M12 7.500V20M8 11h8M4.500 13.500c.5 4 3.500 6.500 7.500 6.500s7-2.500 7.500-6.500"/>',
    wing: '<path d="M3 8c5 0 7 1.500 9 5 2-3.500 4-5 9-5-1 6-4.500 9-9 9s-8-3-9-9z"/>',
    wave: '<path d="M3 9c3-3 6 3 9 0s6 3 9 0M3 15.500c3-3 6 3 9 0s6 3 9 0"/>',
    run: '<path d="M8 6l6 6-6 6M14 6l6 6-6 6M4 9v6"/>',
    door: '<path d="M6 21V3.500h12V21M3.500 21h17M14.500 12v1.500"/>',
    search: '<circle cx="10.500" cy="10.500" r="6"/><path d="M15 15l5.500 5.500"/>',
    crown: '<path d="M4 18.500h16M4.500 15.500 3 7l5 3.500L12 5l4 5.500L21 7l-1.500 8.500z"/>',
    haze: '<path d="M4 8h11M8 12h12M5 16h9M17 16h2"/>',
    eye: '<path d="M2.500 12c5-7.500 14-7.500 19 0-5 7.500-14 7.500-19 0z"/><circle cx="12" cy="12" r="2.800"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>', block: '<path d="M12 3.500 19.500 8v8L12 20.500 4.500 16V8zM4.500 8l7.500 4.500L19.500 8M12 12.500v8"/>',
    ask: '<path d="M4 5.500h16v11h-9L6.500 20v-3.500H4z"/>', swap: '<path d="M7 4 3.500 7.500 7 11M3.500 7.500H17M17 13l3.500 3.500L17 20M20.500 16.500H7"/>',
    light: '<path d="M9 17c0-2.500-3-3.500-3-7.500a6 6 0 0 1 12 0c0 4-3 5-3 7.500zM10 20.500h4"/>', bell: '<path d="M6 17V11a6 6 0 0 1 12 0v6l1.500 1.500h-15zM10.500 21h3"/>', gauge: '<path d="M4 17a8.500 8.500 0 1 1 16 0M12 15l4-5"/>', dots: '<path d="M6 12h.1M12 12h.1M18 12h.1" stroke-width="3.600"/>',
  };
  const NAMED = { Map: 'map', 'Sea, land, air': 'map', 'Sea, land and air': 'map', Daughter: 'girl', Menu: 'menu', Genome: 'helix', Signals: 'signal', Inventory: 'bag', Goals: 'flag', Band: 'note', Programs: 'paw', 'Great works': 'crown', Minds: 'mind', Agents: 'antenna', Life: 'leaf', Catalog: 'book', 'Companion genomes': 'paw', 'Link a place': 'pin', Settings: 'sliders', 'About this design': 'info', Space: 'planet', Liminal: 'spiral', More: 'dots', Less: 'close' };
  const MOVES = [[/^(Fly|Glide|Sail|Soar|Hover|Flutter|Drift|Float)/, 'wing'], [/^(Swim|Dive|Jet|Pulse)/, 'wave'], [/^(Rise|Climb)/, 'up'], [/^(Sink|Burrow|Dig)/, 'down']];
  // the first rule that fits the words of an action names its picture and, for the tool bar, a shorter name
  const DEEDS = [[/^Details/, 'info'], [/^Jump$/, 'jump'], [/^Use /, 'hand'], [/^Place /, 'block'], [/^Take /, 'bag'], [/^(Start|Play|End the music)/, 'note'], [/^Listen/, 'ear'], [/^Eat$/, 'eat'], [/^Go up into Space/, 'planet', 'Space'], [/^Cross to body (\d+)/, 'planet', 'Body $1'], [/^Go to the portal on the mountain/, 'portal', 'Mountain portal'], [/^Go to the portal in the ground/, 'portal', 'Ground portal'], [/^Go down to the portal/, 'portal', 'Down to portal'], [/^Step into the portal/, 'portal', 'Step in'], [/^Send her through/, 'portal'],
    [/^Fall asleep/, 'moon', 'Sleep'], [/^Dream/, 'moon'], [/^Enter/, 'spiral'], [/^Write/, 'pencil'], [/^(Leave this body|Return)/, 'back', 'Leave body'], [/^(Go back out|Back to)/, 'back', 'Go out'], [/^Find a door/, 'search'], [/^(Go through a door|Open the door|Close the door)/, 'door', null], [/^Go to the haze/, 'haze', 'To the haze'], [/^Shed and put on/, 'swap', 'Put on'], [/^Become it/, 'swap'],
    [/^(Climb|Rise)$/, 'up'], [/^(Sink|Land)$/, 'down'], [/^Look (it up|up)/, 'book'], [/^(Look around|Keep it in view)/, 'eye'], [/^Ask it/, 'ask'], [/^Its mind/, 'mind'], [/^Break/, 'block'], [/^Clear/, 'close'], [/^Ring/, 'bell'], [/^(Switch|Light)/, 'light'], [/^Measure/, 'gauge'], [/^(Fetch|Gather)/, 'bag'], [/^(Go|Send)/, 'go']];
  const svg = (k, c = 'i') => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', c); s.setAttribute('aria-hidden', 'true'); s.innerHTML = P[k] || P.go; return s };
  let family = null;
  function deed(t) {
    for (const [r, k, short] of DEEDS) if (r.test(t)) return [k, short ? t.replace(r, short) : t];
    family ||= Object.fromEntries(Object.entries(SPECIES.verbs).map(([c, v]) => [v, c[0]]));
    const f = family[t]; if (f === 'A') return ['eye', t]; if (f === 'C') return ['call', t]; if (f === 'G') return ['hold', t];
    return [MOVES.find(m => m[0].test(t))?.[1] || (f ? 'run' : 'go'), t];
  }
  return { svg, deed, named: n => svg(NAMED[n] || 'go') };
})();
