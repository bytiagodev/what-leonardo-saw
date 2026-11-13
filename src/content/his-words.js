// Chapter 6. Third script. How he wrote, what survives, and one page written out and read in full.
// The block `writing` is the Vitruvian page: its two blocks of handwriting appear as if being written,
// right to left, and the English keeps pace. Richter 343, copied from the Gutenberg text.

export default {
  slug: 'his-words',
  paper: 'vitruvian-man',
  lede: [
    'A great deal, and it mattered to him as much as the drawings. On most of his pages the two work together: the drawing shows the thing, and the writing says what he made of it.',
    'What survives is only part of it. This page explains how he wrote, then lets you watch one famous page being written and read every word of it.',
  ],
  blocks: [
    { h: 'Backwards' },
    { p: 'He wrote with his left hand, from right to left, with every letter reversed. Held up to a mirror, his handwriting reads normally. He left no explanation of why.' },
    { p: 'He could write the ordinary way when he chose. The draft of his letter asking the Duke of Milan for work is one of the very few of his papers that runs from left to right.' },

    { h: 'Without order' },
    { p: 'He never turned the notes into books. In March 1508, in Florence, he began copying them out into one volume, and opened it with a warning to whoever might read it:' },
    { q: 'this is to be a collection without order, taken from many papers which I have copied here, hoping to arrange them later each in its place, according to the subjects of which they may treat. But I believe that before I am at the end of this I shall have to repeat the same things several times; for which, O reader! do not blame me, for the subjects are many and memory cannot retain them all.', ref: 'Richter 4' },
    { p: 'He did not arrange them later. He says himself that "the intervals are long between one time of writing and the next".' },

    { h: 'What survives' },
    { p: 'The Codex Atlanticus in Milan has about 1,200 sheets. The Royal Collection holds about 600 more. The Codex Arundel, in the British Library, adds 283 leaves. These are what is left. About two thirds of the notebooks his heir gathered after his death are lost.' },

    { h: 'One page, written in front of you' },
    { p: 'This is the page everyone knows for its drawing. Most of it is writing. It starts above the figure and carries on beneath it. Below, the writing is covered: let him write it, and read the English as it comes. The order of the strokes is ours. We know which way his hand travelled, not each movement it made.' },
    { writing: true },

    { h: 'What the page says' },
    { p: 'It is not a drawing of an ideal man with a caption. It is a set of measurements, taken from the Roman architect Vitruvius, with a figure drawn to fit them: a man whose arms reach as wide as he is tall fits a square, and with arms raised and legs apart he fits a circle centred on his navel. The drawing is the proof. The words are the claim.' },

    { h: 'Sentences he left lying about' },
    { p: 'Among the sums and the drawings there are single lines with nothing round them. Richter notes that this one, in the middle of some mathematics, is written in unusually large letters:' },
    { q: 'The sun does not move.', ref: 'Richter 886' },
    { q: 'As a day well spent procures a happy sleep, so a life well employed procures a happy death.', ref: 'Richter 1173' },
    { q: 'Just as iron rusts unless it is used, and water putrifies or, in cold, turns to ice, so our intellect spoils unless it is kept in use.', ref: 'Richter 1177' },
    { p: 'And the one this site is named for, which he wrote whenever he had a new pen to try:' },
    { q: 'Tell me if anything was ever done.', ref: 'Richter 1365' },
  ],
};
