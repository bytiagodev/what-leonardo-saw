// Chapter V. What was he best at, and least good at? docs/nine/08-chapters/5-best-and-worst.md.
// A judgement argued in the open: the case for (seeing, and painting), the case against (mathematics, the mistakes
// he made where he could not look, and the fatal one: nobody could read him), then his own ranking. Each weakness
// points back to a place the reader has already been.
// Sources opened for this chapter (23 November 2026), in a browser: the Royal Collection's pages for the shoulder
// sheet, RCIN 919003 (number from its Wikimedia Commons page), and the foetus, RCIN 919102, and its anatomy article
// (rctAnatomy); Britannica, "How many Leonardo da Vinci paintings are there?". Through a reader: Wikipedia,
// "Leonardo da Vinci" (wikiLeonardo), "Divina proportione" (wikiDivina), "A Treatise on Painting" (wikiTreatise).
// Richter 3, 593, 653, 796, 1340.
// Cut or changed, because no opened page gives it: "with the skin left off" (the Royal Collection: mostly drawn from a
// living model, informed by dissection); "in 1496" for his lessons with Pacioli (the pages say the 1490s); "he was
// not good at it" (replaced by what the Royal Collection says of his proportions); "the anatomy waited until 1680"
// (a garbled sentence in one Wikipedia article; the Royal Collection says the late 1800s); "on water" among the books
// he planned; "the best anatomist of his century" and "would have changed medicine, geology and engineering" (the
// Royal Collection's words on the anatomy are used instead). The famous "O writer, with what words..." is not in
// Richter, so the deep passage on drawing is Richter 653.

export default {
  slug: 'best-and-worst',
  paper: 'shoulder-neck',
  lede: [
    'He was best at seeing, and at drawing what he saw. He was worst at getting anything he knew into another person’s hands. The two together are why drawings that could have been, in the Royal Collection’s words, "the single most important work on anatomy ever written" changed nothing.',
    'This is a judgement, and the case for it is here, so that you can disagree with it.',
  ],
  scenes: [
    {
      scene: 'see', year: 'about 1510', sheet: 'shoulder-neck', name: 'Best: seeing',
      moments: [
        { id: 'see-sheet', title: 'Best: seeing, and drawing what he saw', view: { x: 700, y: 100, w: 2400, h: 2100 }, text: [
          { p: 'Start with the claim at its strongest.' },
          { p: 'A man’s head, neck and shoulders, about 1510, with every muscle showing under the skin. The Royal Collection says most of the drawings on this sheet were made from a living model, informed by what dissection had shown him underneath. His notes fill the margins.' },
        ] },
        { id: 'see-both', view: { x: 1500, y: 100, w: 950, h: 780 }, text: [
          { p: 'This is the gift at its plainest. The drawing is a portrait and, at the same time, a diagram exact enough to teach from.' },
        ] },
        { id: 'see-muscle', view: { x: 1750, y: 280, w: 950, h: 800 }, phone: { x: 1850, y: 380, w: 760, h: 720 }, marks: [{ id: 'scm', under: { x1: 2315, y1: 470, x2: 2170, y2: 1010 } }], text: [
          { p: 'Follow one muscle: the cord from behind his ear down to the top of the breastbone, underlined in chalk. The Royal Collection names it the sternocleidomastoid. It also notes something it finds perplexing here and on many sheets of these years: a wide gap between the muscle’s two heads, on the breastbone and on the collarbone.' },
        ] },
        { id: 'see-turns', view: { x: 600, y: 1550, w: 2150, h: 1950 }, text: [
          { p: 'Lower down, two shoulders seen from above: at the centre his left shoulder, facing left, and beside it his right, facing right. They should mirror each other. The Royal Collection points out that the muscles do not.' },
        ] },
        { id: 'see-under', view: { x: 1850, y: 3200, w: 1550, h: 1700 }, text: [
          { p: 'At the lower right he goes under the surface, to show what lies beneath the views above: the small muscles of the neck, and the vein that runs between the chest and the shoulder.' },
        ] },
        { id: 'see-modern', view: 'whole', text: [
          { p: 'The Royal Collection, which holds most of his anatomy, says some of these drawings are "remarkably similar in approach to modern medical imagery".' },
          { deep: {
            title: 'Why he thought a picture beats a description',
            intro: 'His argument for the eye over the pen, from his notes on painting.',
            passages: [
              { q: 'That painting surpasses all human works by the subtle considerations belonging to it. The eye, which is called the window of the soul, is the principal means by which the central sense can most completely and abundantly appreciate the infinite works of nature; and the ear is the second, which acquires dignity by hearing of the things the eye has seen. If you, historians, or poets, or mathematicians had not seen things with your eyes you could not report of them in writing. And if you, O poet, tell a story with your pen, the painter with his brush can tell it more easily, with simpler completeness and less tedious to be understood. And if you call painting dumb poetry, the painter may call poetry blind painting. Now which is the worse defect? to be blind or dumb? Though the poet is as free as the painter in the invention of his fictions they are not so satisfactory to men as paintings; for, though poetry is able to describe forms, actions and places in words, the painter deals with the actual similitude of the forms, in order to represent them. Now tell me which is the nearer to the actual man: the name of man or the image of the man. The name of man differs in different countries, but his form is never changed but by death.', ref: 'Richter 653' },
            ],
          } },
        ] },
        { id: 'see-cost', view: 'hold', text: [
          { p: 'He knew what the drawings cost. In one body you can follow only a few veins before it spoils.' },
          { q: 'to obtain a true and perfect knowledge of which I have dissected more than ten human bodies, destroying all the other members, and removing the very minutest particles of the flesh by which these veins are surrounded, without causing them to bleed.', ref: 'Richter 796' },
        ] },
        { id: 'see-thirty', view: 'hold', text: [
          { p: 'In all, the Royal Collection counts perhaps thirty bodies. He described the chambers of the heart and the working of its valves with great accuracy. Had he published, it says, his book "would have been the single most important work on anatomy ever written".' },
        ] },
      ],
    },
    {
      scene: 'painting', name: 'Painting',
      moments: [
        { id: 'paint-few', title: 'Painting', text: [
          { p: 'The same eye is what the paintings are made of. It made him a painter with a large following of imitators and students. But he painted very little. There are fewer than twenty surviving paintings that can be definitely attributed to him, and some of those he spoiled himself with techniques that did not hold. You have seen which.' },
          { deep: {
            title: 'What he told painters to look at',
            intro: 'A rule for painting figures, and the deaf man in Florence that it rests on. He ends by telling the reader to test it.',
            passages: [
              { q: 'A picture or representation of human figures, ought to be done in such a way as that the spectator may easily recognise, by means of their attitudes, the purpose in their minds. Thus, if you have to represent a man of noble character in the act of speaking, let his gestures be such as naturally accompany good words; and, in the same way, if you wish to depict a man of a brutal nature, give him fierce movements; as with his arms flung out towards the listener, and his head and breast thrust forward beyond his feet, as if following the speaker’s hands. Thus it is with a deaf and dumb person who, when he sees two men in conversation, although he is deprived of hearing, can nevertheless understand, from the attitudes and gestures of the speakers, the nature of their discussion. I once saw in Florence a man who had become deaf who, when you spoke very loud did not understand you, but if you spoke gently and without making any sound, understood merely from the movement of the lips. Now perhaps you will say that the lips of a man who speaks loudly do not move like those of one speaking softly, and that if they were to move them alike they would be alike understood. As to this argument, I leave the decision to experiment; make a man speak to you gently and note [the motion of] his lips.', ref: 'Richter 593' },
            ],
          } },
        ] },
      ],
    },
    {
      scene: 'math', name: 'Worst: mathematics',
      moments: [
        { id: 'math-late', title: 'Worst: mathematics', text: [
          { p: 'Now the other side. Begin with the weakness he would have denied.' },
          { p: 'He revered mathematics and had no formal education in it. In the 1490s he took lessons from the mathematician Luca Pacioli, while he drew the illustrations for Pacioli’s book.' },
        ] },
        { id: 'math-body', text: [
          { p: 'Around 1490 he tried to find the ideal proportions of the body, each part a simple fraction of the whole. When he measured a living model, the Royal Collection says, the truth was less simple: he had to work in twelfths and seventeenths, and to "correct" his observations to match the theory. Faced with the gap between theory and reality, he soon gave the study up. Chapter VI reads the page where he tried.' },
        ] },
        { id: 'math-motto', text: [
          { p: 'He still wrote this:' },
          { q: 'Let no man who is not a Mathematician read the elements of my work.', ref: 'Richter 3' },
        ] },
        { id: 'math-friar', text: [
          { p: 'And it was his mathematics that the friar blamed in 1501 for keeping him from the brush.' },
        ] },
      ],
    },
    {
      scene: 'foetus', year: 'about 1511', sheet: 'foetus', name: 'His mistakes, kept visible',
      moments: [
        { id: 'foetus-sheet', title: 'Worse: what he could not see', view: { x: 60, y: 760, w: 1400, h: 1340 }, text: [
          { p: 'The second weakness is the other face of his strength. He trusted what he had seen, even when he had seen it in the wrong animal.' },
          { p: 'A child in the womb, about 1511, in ink and red chalk. Perhaps the best known of all his anatomical drawings, the Royal Collection says, and partly wrong.' },
        ] },
        { id: 'foetus-child', view: { x: 500, y: 850, w: 760, h: 950 }, text: [
          { p: 'The child is curled tight, head bowed over its knees, bottom lowest, legs crossed, and the cord wound round its legs. The womb has been opened out round it like a shell.' },
        ] },
        { id: 'foetus-cow', view: { x: 1000, y: 150, w: 1150, h: 700 }, phone: { x: 1050, y: 300, w: 720, h: 600 }, marks: [{ id: 'cotyledons', ring: { cx: 1400, cy: 590, rx: 310, ry: 190, turn: -3 } }], text: [
          { p: 'Up here, ringed, he draws the placenta close to, as many separate tufts locking into the wall of the womb. That is a cow’s placenta. The Royal Collection says it comes from his dissection of a cow, and that he never discovered that a human placenta is a single disc. A note on the sheet reminds him to get the membranes of calves when they are born.' },
        ] },
        { id: 'foetus-soul', view: { x: 100, y: 2000, w: 1000, h: 620 }, text: [
          { p: 'And at the lower left, about things no dissection could show him, he wrote this. His note, in the Royal Collection’s English:' },
          { q: 'a thing desired by the mother is often found imprinted on those parts of the infant that have the same qualities in the mother at the time of her desire; and a sudden terror kills both mother and child.', ref: 'His note on RCIN 919102, translated by the Royal Collection' },
        ] },
        { id: 'foetus-method', view: 'whole', text: [
          { p: 'It is the best example of how he worked. Where he had looked, he is hard to fault. Where he had to guess, he guessed from the nearest thing he had actually opened. Where he could not look at all, he wrote down what he believed. It is the heart wall and the cooling lungs again.' },
        ] },
      ],
    },
    {
      scene: 'unread', name: 'Worst: nobody could read it',
      moments: [
        { id: 'reach-none', title: 'Worst: nobody could read it', text: [
          { p: 'None of that would have mattered much if anyone had seen the work. This is the weakness that cost the most.' },
          { p: 'He was working towards a book on anatomy, his notes on painting were meant for a book, and his notebooks suggest a series of others. None appeared while he lived. The nearest he came to print was some sixty woodcuts made after his drawings, for Pacioli’s book of 1509.' },
        ] },
        { id: 'reach-late', text: [
          { p: 'His heir, Francesco Melzi, gathered the book on painting from his notes, and a shortened version was printed in 1651. The anatomy stayed among his papers, unpublished, and was in effect lost. It was not published until the late 1800s, when, in the Royal Collection’s words, its "power to affect the course of anatomical knowledge had long passed".' },
          { p: 'In his own century, because he had no formal education in Latin or mathematics, the scholars mostly ignored Leonardo the scientist.' },
        ] },
        { id: 'reach-line', text: [
          { p: 'An idea nobody can read does not exist for anyone else. Most of what he worked out had to be worked out again.' },
        ] },
        { id: 'reach-back', text: [
          { p: 'You have seen this three times now: the machines of chapter I, the shells of chapter IV, the heart.' },
        ] },
      ],
    },
    {
      scene: 'ranked', name: 'How he ranked himself',
      moments: [
        { id: 'rank-list', title: 'How he ranked himself', text: [
          { p: 'That is our ranking. He left his own.' },
          { p: 'In the letter to the Duke of Milan in chapter I, he set out ten things he could do, in war and then in peace. Painting comes after all of them, in one line:' },
          { q: 'I can carry out sculpture in marble, bronze or clay, and also in painting whatever may be done, and as well as any other, be he whom he may.', ref: 'Richter 1340' },
        ] },
        { id: 'rank-end', text: [
          { p: 'He sold himself as an engineer. The thing he is remembered for, he mentioned at the end, as an extra. He was thirty, and he needed the job.' },
        ] },
        { id: 'best-verdict', title: 'The verdict', text: [
          { p: 'Best at seeing. Worst at being read. If the second had been even a little better, the Royal Collection thinks the first would have given the world its most important book on anatomy. It changed painting instead, because paintings are seen.' },
        ] },
      ],
    },
  ],
};
