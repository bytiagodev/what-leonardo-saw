// Chapter VI. What did he actually write?
// Scenes and moments built from the third script's text, in the order of docs/nine/08-chapters/6-his-words.md:
// how he wrote, without order, one page read whole, what else is in there, what survives, the last pages.
// The `writing` block is the Vitruvian page written out (src/components/Writing.astro), until the player (task 10).
// The line "The sun does not move" moved to chapter IV.

export default {
  slug: 'his-words',
  paper: 'vitruvian-man',
  lede: [
    'A great deal, and it mattered to him as much as the drawings. On most of his pages the two work together: the drawing shows the thing, and the writing says what he made of it.',
    'What survives is only part of it. This page explains how he wrote, then lets you watch one famous page being written and read every word of it.',
  ],
  scenes: [
    {
      scene: 'back', sheet: 'vitruvian-man', name: 'Backwards',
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
      scene: 'order', name: 'Without order',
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
      scene: 'page', name: 'One page, read whole',
      moments: [
        { id: 'page-known', title: 'One page, written in front of you', view: 'whole', text: [
          { p: 'This is the page everyone knows for its drawing. Most of it is writing. It starts above the figure and carries on beneath it. Below, the writing is covered: let him write it, and read the English as it comes. The order of the strokes is ours. We know which way his hand travelled, not each movement it made.' },
        ] },
        { id: 'page-written', view: 'whole', text: [{ writing: true }] },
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
