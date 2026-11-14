// Chapter V. What was he best at, and least good at?
// Scenes and moments built from the third script's text, in the order of docs/nine/08-chapters/5-best-and-worst.md:
// the case for (seeing, painting), the case against (mathematics, the mistakes, nobody could read it), his own ranking.

export default {
  slug: 'best-and-worst',
  paper: 'shoulder-neck',
  lede: [
    'He was best at seeing, and at drawing what he saw. That one gift carried his anatomy and his painting further than anyone had gone. He was weakest at mathematics, at finishing, and at getting his work into anyone else\'s hands.',
    'This is a judgement, not a settled fact, so what follows is the case for it.',
  ],
  scenes: [
    {
      scene: 'see', sheet: 'shoulder-neck', name: 'Best: seeing',
      moments: [
        { id: 'see-sheet', title: 'Best: seeing, and drawing what he saw', view: { x: 700, y: 100, w: 2400, h: 2100 }, text: [
          { p: 'An old man\'s head, neck and shoulder with the skin left off, so that every muscle shows. His notes fill the margins.' },
        ] },
        { id: 'see-both', view: { x: 1500, y: 100, w: 950, h: 780 }, text: [
          { p: 'This is what he could do that nobody else could. The drawing is a portrait and, at the same time, a diagram exact enough to teach from.' },
        ] },
        { id: 'see-turns', view: { x: 165, y: 3400, w: 3609, h: 1500 }, text: [
          { p: 'The same body is drawn from other angles further down the sheet.' },
        ] },
        { id: 'see-modern', view: 'whole', text: [
          { p: 'The Royal Collection, which holds most of his anatomy, says some of these sheets are "remarkably similar in approach to modern medical imagery".' },
        ] },
        { id: 'see-cost', view: 'hold', text: [
          { p: 'He knew what the drawings cost, and he knew why they were worth more than watching a dissection yourself. In one body you can only follow a few veins before it spoils.' },
          { q: 'to obtain a true and perfect knowledge of which I have dissected more than ten human bodies, destroying all the other members, and removing the very minutest particles of the flesh by which these veins are surrounded, without causing them to bleed.', ref: 'Richter 796' },
        ] },
        { id: 'see-thirty', view: 'hold', text: [
          { p: 'By the end of his life the Royal Collection counts perhaps thirty bodies. From them he described the chambers and valves of the heart correctly. A finished book, it says, "would have been the single most important work on anatomy ever written".' },
        ] },
        { id: 'see-wasted', view: 'hold', text: [
          { p: 'He never finished it. The drawings were not published until 1680, when they could no longer change anything. That is the pattern of the whole case: the gift was real, and most of it was wasted.' },
        ] },
      ],
    },
    {
      scene: 'painting', name: 'Painting',
      moments: [
        { id: 'paint-few', title: 'Painting: a revolution in very few pictures', view: 'whole', text: [
          { p: 'The same eye made him the painter other painters copied. But he painted very little. Fewer than twenty surviving paintings can be firmly called his, and some of those he ruined himself by trying new techniques that did not hold. The page on what he left unfinished has the details.' },
        ] },
      ],
    },
    {
      scene: 'math', name: 'Worst: mathematics',
      moments: [
        { id: 'math-late', title: 'Worst: mathematics', view: 'whole', text: [
          { p: 'He revered mathematics and was not good at it. He only began to study it seriously in 1496, in his mid-forties, under Luca Pacioli.' },
        ] },
        { id: 'math-body', view: 'whole', text: [
          { p: 'His attempts to reduce the human body to fixed proportions failed, because the measurements he took did not fit the theory.' },
        ] },
        { id: 'math-motto', view: 'whole', text: [
          { p: 'He still wrote this at the head of his work:' },
          { q: 'Let no man who is not a Mathematician read the elements of my work.', ref: 'Richter 3' },
        ] },
      ],
    },
    {
      scene: 'foetus', sheet: 'foetus', name: 'His mistakes, kept visible',
      moments: [
        { id: 'foetus-sheet', title: 'His mistakes, kept visible', view: { x: 60, y: 760, w: 1400, h: 1340 }, text: [
          { p: 'A child in the womb, in ink and red chalk. One of his best-known drawings, and partly wrong.' },
        ] },
        { id: 'foetus-wall', view: 'hold', text: [
          { p: 'The womb around the child is not a human one. The Royal Collection notes that it has features of a cow\'s placenta, which he knew from dissecting animals. He filled in what he had not seen with what he had.' },
        ] },
        { id: 'foetus-method', view: 'whole', text: [
          { p: 'It is the best example of how he worked. Where he had looked, he is hard to fault. Where he had to guess, he guessed from the nearest thing he had actually opened.' },
        ] },
      ],
    },
    {
      scene: 'unread', name: 'Worst: getting his work to other people',
      moments: [
        { id: 'reach-none', title: 'Worst: getting his work to other people', view: 'whole', text: [
          { p: 'He planned books on anatomy, on painting and on water. None appeared while he lived. The nearest he came to print was some sixty woodcuts made after his drawings, for Pacioli\'s book of 1509.' },
        ] },
        { id: 'reach-late', view: 'whole', text: [
          { p: 'His book on painting was put together from his notes by others and printed in 1651. The anatomy waited until 1680.' },
        ] },
        { id: 'reach-line', view: 'whole', text: [
          { p: 'An idea nobody can read does not exist for anyone else. Most of what he worked out had to be worked out again.' },
        ] },
      ],
    },
    {
      scene: 'ranked', name: 'How he ranked himself',
      moments: [
        { id: 'rank-list', title: 'How he ranked himself', view: 'whole', text: [
          { p: 'When he wrote to the Duke of Milan about 1482 to ask for work, he listed what he could do in ten points. The first nine are bridges, siege engines, mines, guns and armoured wagons. Then, in peacetime, architecture and moving water. Painting comes last of all:' },
          { q: 'I can carry out sculpture in marble, bronze or clay, and also in painting whatever may be done, and as well as any other, be he whom he may.', ref: 'Richter 1340' },
        ] },
        { id: 'rank-end', view: 'whole', text: [
          { p: 'He sold himself as a military engineer. The thing he is remembered for, he mentioned at the end, as an extra.' },
        ] },
      ],
    },
  ],
};
