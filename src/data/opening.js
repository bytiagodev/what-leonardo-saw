// The opening page. Wording from docs/script.md (second version). Every fact here is sourced in a chapter:
// the dates and the lost notebooks in chapter 2, the count of paintings in chapter 3, the phrase in sources.js (R1365).

const ring = (cx, cy, rx, ry, tilt = -3) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${tilt} ${cx} ${cy})"/>`;

export const opening = {
  description: 'Six honest questions for Leonardo da Vinci, answered with his own drawings and his own words.',
  who: 'Leonardo da Vinci, 1452 to 1519. Fewer than twenty paintings are firmly his. The rest of what he left is paper: notebooks of drawings and backwards handwriting, and about two thirds of those are lost.',
  what: [
    'The posters make him a prophet who invented the modern world. His pages say something more interesting.',
    'He wrote that sentence again and again, often just to try out a pen. <i>Dimmi</i>: tell me.',
    'So we asked him six things, and let his own drawings and his own words answer. The unflattering parts are left in.',
  ],
  caption: 'The word circled at the top of this page is a pen trial on a sheet of machine sketches, written beside a ladder. It is not the sentence quoted next to it, which he wrote elsewhere in his notebooks.',
  // Chalk ring round the word, on the wide view (1440 design pixels) and on the phone passage (its own pixels).
  marks: ring(618, 288, 90, 65),
  passageMarks: ring(325, 128, 84, 60),
  // Which drawing stands for each question.
  bands: {
    advanced: { sheet: 'aortic-valve', view: 'strip' },
    inventions: { sheet: 'armoured-vehicle', view: 'strip' },
    'best-and-worst': { sheet: 'shoulder-neck', view: 'strip' },
    unnoticed: { sheet: 'imola', view: 'strip' },
    unfinished: { sheet: 'adoration', view: 'strip' },
    'his-words': { sheet: 'vitruvian-man', view: 'strip' },
  },
};
