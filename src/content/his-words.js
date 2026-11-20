// Chapter VI. What did he actually write?
// Scenes and moments built from the third script's text, in the order of docs/nine/08-chapters/6-his-words.md:
// how he wrote, without order, one page read whole, what else is in there, what survives, the last pages.
// The page scene writes the Vitruvian page with the player (src/scripts/draw.js): `order: 'words'` is an order of the
// sheet in which the figure is there from the start and only the writing is written. A moment's `draw` is how far the
// writing has gone once it is read; a `paced` quote appears piece by piece as its handwriting is written.
// The line "The sun does not move" moved to chapter IV.

// Richter 343, the two blocks of writing on the Vitruvian page: read in the page scene, and the English of the two
// mirror blocks (docs/nine/04-interface.md, "Mirror and read"). Measured on the grid: above the figure 290 to 2020
// across and 90 to 470 down; below it 150 to 2120 across and 2425 to 2995 down.
const ABOVE = "Vitruvius, the architect, says in his work on architecture that the measurements of the human body are distributed by Nature as follows: that is that 4 fingers make 1 palm, and 4 palms make 1 foot, 6 palms make 1 cubit; 4 cubits make a man's height. And 4 cubits make one pace and 24 palms make a man; and these measures he used in his buildings. If you open your legs so much as to decrease your height 1/14 and spread and raise your arms till your middle fingers touch the level of the top of your head you must know that the centre of the outspread limbs will be in the navel and the space between the legs will be an equilateral triangle.";
const BELOW = "The length of a man's outspread arms is equal to his height. From the roots of the hair to the bottom of the chin is the tenth of a man's height; from the bottom of the chin to the top of his head is one eighth of his height; from the top of the breast to the top of his head will be one sixth of a man. From the top of the breast to the roots of the hair will be the seventh part of the whole man. From the nipples to the top of the head will be the fourth part of a man. The greatest width of the shoulders contains in itself the fourth part of the man. From the elbow to the tip of the hand will be the fifth part of a man; and from the elbow to the angle of the armpit will be the eighth part of the man. The whole hand will be the tenth part of the man; the beginning of the genitals marks the middle of the man. The foot is the seventh part of the man. From the sole of the foot to below the knee will be the fourth part of the man. From below the knee to the beginning of the genitals will be the fourth part of the man. The distance from the bottom of the chin to the nose and from the roots of the hair to the eyebrows is, in each case the same, and like the ear, a third of the face.";
const hands = [
  { id: 'above', x: 280, y: 80, w: 1750, h: 400, ref: 'Richter 343', lead: 'Above the figure', en: ABOVE },
  { id: 'below', x: 140, y: 2420, w: 1990, h: 580, ref: 'Richter 343', lead: 'Below the figure', en: BELOW },
];

export default {
  slug: 'his-words',
  paper: 'vitruvian-man',
  lede: [
    'A great deal, and it mattered to him as much as the drawings. On most of his pages the two work together: the drawing shows the thing, and the writing says what he made of it.',
    'What survives is only part of it. This page explains how he wrote, then lets you watch one famous page being written and read every word of it.',
  ],
  scenes: [
    {
      scene: 'back', sheet: 'vitruvian-man', name: 'Backwards', hands,
      moments: [
        { id: 'back-block', title: 'Backwards', view: { x: 60, y: 60, w: 2140, h: 420 }, phone: { x: 1500, y: 60, w: 700, h: 420 }, text: [
          { p: 'He wrote with his left hand, from right to left, with every letter reversed. Held up to a mirror, his handwriting reads normally. He left no explanation of why.' },
        ] },
        { id: 'back-ordinary', view: 'hold', text: [
          { p: 'He could write the ordinary way when he chose. The draft of his letter asking the Duke of Milan for work is one of the very few of his papers that runs from left to right.' },
        ] },
      ],
    },
    {
      scene: 'order', year: '1508', name: 'Without order',
      moments: [
        { id: 'order-1508', title: 'Without order', view: 'whole', text: [
          { p: 'He never turned the notes into books. In March 1508, in Florence, he began copying them out into one volume, and opened it with a warning to whoever might read it:' },
          { q: 'this is to be a collection without order, taken from many papers which I have copied here, hoping to arrange them later each in its place, according to the subjects of which they may treat. But I believe that before I am at the end of this I shall have to repeat the same things several times; for which, O reader! do not blame me, for the subjects are many and memory cannot retain them all.', ref: 'Richter 4' },
        ] },
        { id: 'order-never', view: 'whole', text: [
          { p: 'He did not arrange them later. He says himself that "the intervals are long between one time of writing and the next".' },
        ] },
      ],
    },
    {
      scene: 'page', sheet: 'vitruvian-man', name: 'One page, read whole', order: 'words', drawTime: 20000, hands,
      moments: [
        { id: 'page-known', title: 'One page, written in front of you', view: 'whole', draw: 0, text: [
          { p: 'This is the page everyone knows for its drawing. Most of it is writing. It starts above the figure and carries on beneath it. Here the writing is taken off and written again, with the English as it comes. The order of the strokes is ours. We know which way his hand travelled, not each movement it made.' },
        ] },
        { id: 'page-above', view: { x: 60, y: 70, w: 2140, h: 400 }, draw: 7 / 18, text: [
          { lead: 'Above the figure', q: ABOVE, ref: 'Richter 343', paced: true },
        ] },
        { id: 'page-below', view: { x: 60, y: 2290, w: 2140, h: 700 }, draw: 1, text: [
          { lead: 'Below the figure', q: BELOW, ref: 'Richter 343', paced: true },
        ] },
        { id: 'page-says', title: 'What the page says', view: 'whole', text: [
          { p: 'It is not a drawing of an ideal man with a caption. It is a set of measurements, taken from the Roman architect Vitruvius, with a figure drawn to fit them: a man whose arms reach as wide as he is tall fits a square, and with arms raised and legs apart he fits a circle centred on his navel. The drawing is the proof. The words are the claim.' },
        ] },
      ],
    },
    {
      scene: 'kinds', name: 'Sentences he left lying about',
      moments: [
        { id: 'kinds-life', title: 'Sentences he left lying about', view: 'whole', text: [
          { q: 'As a day well spent procures a happy sleep, so a life well employed procures a happy death.', ref: 'Richter 1173' },
          { q: 'Just as iron rusts unless it is used, and water putrifies or, in cold, turns to ice, so our intellect spoils unless it is kept in use.', ref: 'Richter 1177' },
        ] },
      ],
    },
    {
      scene: 'survives', name: 'What survives',
      moments: [
        { id: 'survives', title: 'What survives', view: 'whole', text: [
          { p: 'The Codex Atlanticus in Milan has about 1,200 sheets. The Royal Collection holds about 600 more. The Codex Arundel, in the British Library, adds 283 leaves. These are what is left. About two thirds of the notebooks his heir gathered after his death are lost.' },
        ] },
      ],
    },
    {
      scene: 'last', name: 'The last pages',
      moments: [
        { id: 'last-phrase', view: 'whole', text: [
          { p: 'And the one this site is named for, which he wrote whenever he had a new pen to try:' },
          { q: 'Tell me if anything was ever done.', ref: 'Richter 1365' },
        ] },
      ],
    },
  ],
};
