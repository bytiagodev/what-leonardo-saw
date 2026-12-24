// The opening: his sheet of war machines, then a few lines that say who he was and what this is.
// A look is one sheet that fills the screen. Its places are in the scan's own pixels, measured on the grid
// (docs/engine-notes.md); `hold` and `move` are in screens of scrolling. Sources: ./sources-by-page.js.

export const opening = {
  title: 'Dimmi',
  description: 'A book you read on a screen, about who Leonardo da Vinci was.',

  look: {
    id: 'opening',
    sheet: 'armoured-vehicle',
    draw: 6600,
    alt: 'A sheet of war machines by Leonardo, in brown ink. Above, horses pull a chariot with turning scythes. Below, an armoured vehicle is drawn twice: open, showing its wheels and cranks, and closed under a cone-shaped cover, moving in a cloud of dust and smoke.',
    first: { hold: 0.1, move: 0.5 },
    stops: [],
    last: { hold: 0.05 },
    // In his empty paper, between the two machines.
    title: { at: [1050, 862], size: 168 },
    phrase: { text: 'Leonardo da Vinci, one question at a time.', at: [1560, 858], w: 440, size: 42 },
    hint: [1050, 985],
  },

  text: [
    'Leonardo da Vinci was born near Florence in 1452 and died in France in 1519. He was trained as a painter, but fewer than twenty paintings are firmly his. What he mostly left is paper: thousands of pages of drawings and notes, most of it written from right to left, so that they read properly only in a mirror.',
    'In one of them he wrote, “Tell me if anything was ever done.” In Italian “tell me” is a single word, <i>dimmi</i>. This book asks him questions, and looks for the answers on his own pages.',
  ],
};
