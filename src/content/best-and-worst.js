// Chapter 3. Third script. An argued judgement, set out as a case: what he did best, what he did worst,
// and how he ranked himself.

export default {
  slug: 'best-and-worst',
  paper: 'shoulder-neck',
  lede: [
    'He was best at seeing, and at drawing what he saw. That one gift carried his anatomy and his painting further than anyone had gone. He was weakest at mathematics, at finishing, and at getting his work into anyone else\'s hands.',
    'This is a judgement, not a settled fact, so what follows is the case for it.',
  ],
  blocks: [
    { h: 'Best: seeing, and drawing what he saw' },
    { sheet: 'shoulder-neck', view: 'strip',
      caption: 'An old man\'s head, neck and shoulder with the skin left off, so that every muscle shows. His notes fill the margins. The same body is drawn from other angles further down the sheet.' },
    { p: 'This is what he could do that nobody else could. The drawing is a portrait and, at the same time, a diagram exact enough to teach from. The Royal Collection, which holds most of his anatomy, says some of these sheets are "remarkably similar in approach to modern medical imagery".' },
    { p: 'He knew what the drawings cost, and he knew why they were worth more than watching a dissection yourself. In one body you can only follow a few veins before it spoils.' },
    { q: 'to obtain a true and perfect knowledge of which I have dissected more than ten human bodies, destroying all the other members, and removing the very minutest particles of the flesh by which these veins are surrounded, without causing them to bleed.', ref: 'Richter 796' },
    { p: 'By the end of his life the Royal Collection counts perhaps thirty bodies. From them he described the chambers and valves of the heart correctly. A finished book, it says, "would have been the single most important work on anatomy ever written".' },
    { p: 'He never finished it. The drawings were not published until 1680, when they could no longer change anything. That is the pattern of the whole case: the gift was real, and most of it was wasted.' },

    { h: 'Painting: a revolution in very few pictures' },
    { p: 'The same eye made him the painter other painters copied. But he painted very little. Fewer than twenty surviving paintings can be firmly called his, and some of those he ruined himself by trying new techniques that did not hold. The page on what he left unfinished has the details.' },

    { h: 'Worst: mathematics' },
    { p: 'He revered mathematics and was not good at it. He only began to study it seriously in 1496, in his mid-forties, under Luca Pacioli. His attempts to reduce the human body to fixed proportions failed, because the measurements he took did not fit the theory. He still wrote this at the head of his work:' },
    { q: 'Let no man who is not a Mathematician read the elements of my work.', ref: 'Richter 3' },

    { h: 'Worst: getting his work to other people' },
    { p: 'He planned books on anatomy, on painting and on water. None appeared while he lived. The nearest he came to print was some sixty woodcuts made after his drawings, for Pacioli\'s book of 1509. His book on painting was put together from his notes by others and printed in 1651. The anatomy waited until 1680.' },
    { p: 'An idea nobody can read does not exist for anyone else. Most of what he worked out had to be worked out again.' },

    { h: 'His mistakes, kept visible' },
    { sheet: 'foetus', view: 'strip',
      caption: 'A child in the womb, in ink and red chalk. One of his best-known drawings, and partly wrong.' },
    { p: 'The womb around the child is not a human one. The Royal Collection notes that it has features of a cow\'s placenta, which he knew from dissecting animals. He filled in what he had not seen with what he had.' },
    { p: 'It is the best example of how he worked. Where he had looked, he is hard to fault. Where he had to guess, he guessed from the nearest thing he had actually opened.' },

    { h: 'How he ranked himself' },
    { p: 'When he wrote to the Duke of Milan about 1482 to ask for work, he listed what he could do in ten points. The first nine are bridges, siege engines, mines, guns and armoured wagons. Then, in peacetime, architecture and moving water. Painting comes last of all:' },
    { q: 'I can carry out sculpture in marble, bronze or clay, and also in painting whatever may be done, and as well as any other, be he whom he may.', ref: 'Richter 1340' },
    { p: 'He sold himself as a military engineer. The thing he is remembered for, he mentioned at the end, as an extra.' },
  ],
};
