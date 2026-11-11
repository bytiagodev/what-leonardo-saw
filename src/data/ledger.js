// Chapter 2, the ledger: six machines, one leaf each.
// The facts are the rows of the ledger table in chapters.js; this file adds how each machine is shown.
// kind 'sheet': the sheet has open paper, so our words are written on it. `main` and `side` are note positions
//   in pixels at the sheet's design width (1440). `passage` is what a phone shows.
// kind 'strip': the sheet is crowded, so our words sit above it on its own paper.
// `marks` are chalk shapes: on a sheet leaf in 1440 design pixels, on a strip in the pixels of its view.

const ring = (cx, cy, rx, ry, tilt = -3) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${tilt} ${cx} ${cy})"/>`;

export const BETS = [
  { key: 'works', label: 'works as drawn', said: 'You bet it works as drawn.' },
  { key: 'partly', label: 'partly', said: 'You bet it works partly.' },
  { key: 'not', label: 'not at all', said: 'You bet it does not work at all.' },
];

export const ASK = 'Bet before you know. Built as he drew it, would it work?';
export const ASK_LEARNED = 'Did anyone who came later learn it from him?';
export const END = 'As far as anyone can show, none of the people who later built these things learned them from him.';

export const machines = [
  {
    id: 'parachute', sheet: 'parachute', kind: 'strip', short: 'Parachute', name: 'The parachute',
    answer: 'works', verdict: 'Yes.', why: 'Adrian Nicholas jumped with a replica in 2000 and landed safely.',
    learned: 'None known.', said: 'none known',
    marks: ring(1110, 312, 150, 240, -2),
    passage: 'near', passageMarks: ring(632, 255, 150, 235, -2),
  },
  {
    id: 'bridge', sheet: 'golden-horn-bridge', kind: 'strip', short: 'Bridge', name: 'The bridge for the Golden Horn',
    answer: 'works', verdict: 'Yes.', why: 'Smaller version built in Norway, 2001; MIT model proved it stable, 2019.',
    learned: 'None known.', said: 'none known',
    marks: ring(196, 150, 200, 112, -2),
    passage: 'near', passageMarks: ring(195, 112, 188, 100, -2),
  },
  {
    id: 'diving-gear', sheet: 'diving-gear', kind: 'strip', tall: true, short: 'Diving gear', name: 'The diving gear',
    lead: 'A tube runs from the float down to the mouth. In his words: "the mouth of the tube through which you breathe is above the water, supported on air sacks or cork" (Richter 1).',
    answer: 'partly', verdict: 'Partly.', why: 'A 2003 BBC build of his diving suit worked to a limited depth.',
    learned: 'None known.', said: 'none known',
    // These marks show which drawing is meant, so they are there from the start.
    marksAlways: true,
    marks: ring(123, 168, 128, 70, -4) + ring(350, 1254, 200, 184),
    passage: 'near', passageMarks: ring(122, 107, 118, 62, -4) + ring(355, 1200, 190, 185),
  },
  {
    id: 'aerial-screw', sheet: 'aerial-screw', kind: 'sheet', short: 'Aerial screw', name: 'The aerial screw',
    answer: 'not', verdict: 'No, as man-powered.', why: 'The craft would spin against its rotor. A 2022 test found it lifts as a drone rotor.',
    learned: "No. Same principle as Sikorsky's, reached independently.", said: 'reached without him',
    main: { x: 84, y: 346, w: 480 },
    side: { x: 1172, y: 392, w: 228 },
    marks: ring(838, 696, 158, 52),
    passage: 'detail', passageMarks: ring(413, 420, 170, 56),
  },
  {
    id: 'armoured-vehicle', sheet: 'armoured-vehicle', kind: 'sheet', short: 'Armoured vehicle', name: 'The armoured vehicle',
    answer: 'not', verdict: 'No.', why: 'The gears drive the wheels in opposite directions.',
    learned: 'None.', said: 'none',
    main: { x: 478, y: 446, w: 310 },
    marks: ring(262, 742, 222, 104) + '<path d="M476 600 C 430 606, 400 630, 372 664"/><path d="M372 664 l 4 -15 M372 664 l 15 -5"/>',
    passage: 'closed', passageVerdict: 'open', passageMarks: ring(366, 273, 335, 168),
  },
  {
    id: 'giant-crossbow', sheet: 'giant-crossbow', kind: 'sheet', short: 'Giant crossbow', name: 'The giant crossbow',
    answer: 'not', verdict: 'No.', why: 'A British Army build could not be made to fire.',
    learned: 'None.', said: 'none',
    main: { x: 112, y: 10, w: 430 },
    passage: 'detail',
  },
];
