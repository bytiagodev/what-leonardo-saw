// The opening: his water sheet, then the first page of reading.
// A look is one sheet that fills the screen. Its places are in the scan's own pixels, measured on the grid
// (docs/engine-notes.md). `stops` are the views the scroll travels through, after and before the whole sheet, with
// another rectangle for a tall screen where it needs one; `hold` and `move` are in screens of scrolling.
// Sources: src/content/sources-by-page.js.

export const opening = {
  title: 'Dimmi',
  description: 'A book you read on a screen, about who Leonardo da Vinci was.',

  look: {
    id: 'opening',
    sheet: 'water-sheet',
    draw: 6600,
    alt: 'A sheet by Leonardo. On the left an old man sits with his chin resting on his hand. On the right, four studies of water curling into eddies as it flows past a board, with a note in mirror writing beneath them.',
    first: { hold: 0.15, move: 0.6 },
    stops: [
      // The old man's head and beard.
      { rect: [440, 175, 470, 470], tall: [455, 160, 330, 480], hold: 0.25, move: 0.5 },
      // The water.
      { rect: [1190, 560, 640, 480], tall: [1180, 640, 370, 520], hold: 0.25, move: 0.6 },
    ],
    last: { hold: 0.05 },
    // Our two lines, in his empty paper: the top centre, and the gap between the man and the water. On a tall screen
    // the sheet is too small to hold them, so one stands above it and the other beneath.
    title: { at: [985, 236], size: 158 },
    phrase: { text: 'Tell me if anything was ever done.', at: [1110, 566], w: 215, size: 35 },
  },

  // His drawings in the margins, by paragraph.
  figures: {
    0: [
      { of: 'birds-15/glide', side: 'left', scale: 0.42, down: 4, wide: true, alt: 'A bird gliding, seen from the front, from Leonardo’s notebook on flight.' },
      { of: 'water-sheet/eddies', side: 'right', scale: 0.75, down: 0.4, alt: 'Water breaking past a board and curling like hair.' },
    ],
    2: [
      { of: 'birds-15/low', side: 'left', scale: 0.5, down: 1, alt: 'A small bird in flight, drawn by Leonardo in the margin of his notebook on flight.' },
      { of: 'birds-13/high', side: 'right', scale: 0.5, down: 2, alt: 'A bird beating its wings, from the same notebook.' },
    ],
    3: [{ of: 'water-sheet/eddy', side: 'left', scale: 0.7, down: 3, alt: 'Water folding over itself behind a board.' }],
    4: [{ of: 'dimmi-pen-trial/word', side: 'right', scale: 1.5, down: -1, alt: 'The word dimmi in Leonardo’s mirror writing.' }],
  },

  text: [
    'The old man on that sheet was drawn in about 1512, when Leonardo da Vinci was about sixty. The water beside him is running past a board, four times over. The note underneath, which is written backwards, says that water moves the way hair does: part of it goes along with the current, and part of it turns into curls.',
    'I can’t tell you that the man is Leonardo. But he is what most of us see when we hear the name: very old, very wise and by himself, with his chin on his hand. It takes an effort to remember that he was ever fourteen.',
    'He was born in 1452, in or near the hill town of Vinci, to a notary and a young woman who were not married to each other. The year after, each of them married somebody else. He was taught to read, write and do sums, and was never taught the Latin that educated men were supposed to have. One of his first memories, he said, was of a kite, the bird, coming down to his cradle and pushing its tail into his mouth. He took this as a sign that he was meant to write about kites.',
    'At about fourteen he became a studio boy in Florence, under Andrea del Verrocchio, the leading painter and sculptor in the city. We remember the pupil as a painter too, though fewer than twenty paintings are firmly his. What he mostly left is paper: thousands of pages on water, flight, bones and light, with jokes in between, written with the left hand from right to left, so that they read properly only in a mirror. He meant to make books out of them and never published one.',
    'The line we put on the sheet, “Tell me if anything was ever done”, comes from those pages. In Italian “tell me” is a single word, <i>dimmi</i>. I have borrowed it to ask about him. The small word here is his own <i>dimmi</i>, on another sheet, backwards as usual.',
    'And I would like to begin with the old man, because we have all known that picture for so long that it is easy to miss what has been left out of it.',
  ],
};
