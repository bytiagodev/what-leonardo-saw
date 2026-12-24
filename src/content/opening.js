// The opening: his sheet of war machines, then an introduction for a reader who knows nothing about him.
// `parts` are in reading order, as in ./inventions.js; a `picture` is a painting, shown whole.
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

  parts: [
    { text: [
      'Leonardo da Vinci was born in 1452 in or near Vinci, the small hill town he is named after, 35 kilometres from Florence. His father was a notary, his mother was a young peasant woman, and they were not married. When he was about fourteen he was taken on as a studio boy by Andrea del Verrocchio, the leading painter and sculptor in Florence. He trained there for years, and he became one of the greatest painters who ever lived.',
      'You have probably met one of his pictures already.',
    ] },
    { picture: { id: 'mona-lisa', alt: 'The Mona Lisa: a woman with folded hands, smiling slightly, in front of a landscape of rivers and rocks.' } },
    { text: [
      'The <i>Mona Lisa</i> is the most famous painting in the world. He also painted <i>The Last Supper</i>, on the dining room wall of a monastery in Milan: the moment just after Jesus has told his friends that one of them will betray him. Fewer than twenty paintings are firmly his, and they are among the most influential ever made.',
      'But painting was only one of the things he did. He wanted to know how everything worked: how a muscle pulls, how water curls, how a bird stays in the air. His way of finding out was to look for a long time and draw what he saw. To understand the human body he dissected the dead, in hospitals in Florence, Milan and Rome.',
    ] },
    { plate: { sheet: 'foetus', focus: [95, 700, 2102, 1400], alt: 'A page of Leonardo’s notes. In the middle, a child lies curled up in an opened womb, drawn in brown ink and red chalk, with mirror writing all round it.' } },
    { text: [
      'This is a child in the womb, as he drew it in about 1511. Five hundred years later his anatomy is still useful: in 2005 a heart surgeon in Cambridge used Leonardo’s drawing of a valve to work out a better way of repairing one.',
      'The writing round the child is his. He was left-handed and wrote from right to left, so you need a mirror to read it. He filled thousands of pages like this, on bones, rivers, light, plants and birds, with jokes and shopping lists in between. In one place he wrote, “Tell me if anything was ever done.” In Italian “tell me” is a single word, <i>dimmi</i>, and that is where this book gets its name. It asks one question at a time, and looks for the answer on his own pages.',
      'He was an engineer as well. A duke of Milan employed him, and at the end of his life the king of France invited him to come and live there. He died in France in 1519, at sixty-seven. Among his papers were a flying machine, a parachute, a giant crossbow and an armoured vehicle, drawn hundreds of years before anyone used such things. So the first question is about those.',
    ] },
  ],
};
