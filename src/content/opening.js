// The opening. Third script, 11 November 2026: written from his own sheets and words, not from the earlier scripts.
// Every fact is sourced in src/data/sources.js. His words are Richter's translation, copied from the Gutenberg text.

export const opening = {
  title: 'Dimmi',
  description: 'Six honest questions about Leonardo da Vinci, answered from his own drawings and his own words.',
  phrase: 'Tell me if anything was ever done.',
  phraseRef: 'Leonardo, in his notebooks. Richter 1365',

  // The hero sheet, and what is on it.
  sheet: 'water-sheet',
  looking: [
    'This is one of his sheets. An old man sits with his chin on his hand. Beside him water pours past a board and curls into eddies, drawn four times. Nobody knows whether the two drawings belong together. The note in the corner is about the water:',
  ],
  wrote: 'Observe the motion of the surface of the water which resembles that of hair, and has two motions, of which one goes on with the flow of the surface, the other forms the lines of the eddies; thus the water forms eddying whirlpools one part of which are due to the impetus of the principal current and the other to the incidental motion and return flow.',
  wroteRef: 'Richter 389',
  after: 'His pages are like this: a drawing, and beside it, in handwriting that runs backwards, what he was thinking. Most books and websites show the drawing and leave out the words. This one reads both.',

  sections: [
    {
      h: 'Dimmi',
      p: [
        '<i>Dimmi</i> is Italian for "tell me". He wrote "Tell me if anything was ever done" again and again in his notebooks, often just to try out a new pen. It is the nearest thing he left to a motto, and it is a question.',
        'So this is a book of six questions put to him, in the order of his life. Each is answered from what he drew and what he wrote, with the unflattering parts left in.',
      ],
    },
    {
      h: 'Who he was',
      p: [
        'Leonardo da Vinci, 1452 to 1519. He is remembered as a painter, though fewer than twenty paintings are firmly his. Most of what he left is paper. The largest collection alone, the Codex Atlanticus in Milan, has about 1,200 sheets: anatomy, water, flight, light, machines, fables, jokes and lists of things to find out. He wrote from right to left, with his left hand, so his pages read in a mirror.',
        'He planned books and finished none. After he died the notebooks were scattered, and about two thirds of them are lost. What survives shows someone more interesting than the prophet on the posters: a man who looked harder than anyone, was often wrong, left most things unfinished, and knew it.',
      ],
    },
  ],

  // The six questions. `find` says what the page contains, without giving the answer away.
  bands: {
    advanced: { sheet: 'aortic-valve', view: 'strip', find: 'An experiment on the heart, an argument about sea shells in the mountains, and the mistakes he could not see past.' },
    inventions: { sheet: 'armoured-vehicle', view: 'strip', find: 'Six of his machines, read from the sheets he drew them on: what he wanted each to do, and what happened when someone built it.' },
    'best-and-worst': { sheet: 'shoulder-neck', view: 'strip', find: 'The case for what he did better than anyone, the case for what he did badly, and how he ranked himself.' },
    unnoticed: { sheet: 'imola', view: 'strip', find: 'A map, a wax cast, his lists, his temper, his jokes, and five riddles written as prophecies.' },
    unfinished: { sheet: 'sforza-horse', view: 'strip', find: 'Seven works, in the order he began them, and where each one stopped.' },
    'his-words': { sheet: 'vitruvian-man', view: 'strip', find: 'How he wrote, what survives, and one famous page written out in front of you and read in full.' },
  },

  caption: 'The sheet at the top of this page is in the Royal Collection (RCIN 912579).',
};
