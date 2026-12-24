// What goes unnoticed about him? His cats, one long read, and the page about the boy with a mirror to lay on it.
// The shape of a look is explained in ./opening.js. Sources: ./sources-by-page.js.

export const unnoticed = {
  slug: 'unnoticed',
  question: 'What goes unnoticed about him?',
  description: 'Leonardo da Vinci at home: the pupils, the servants, and a boy of ten who stole from everybody.',

  look: {
    id: 'unnoticed',
    sheet: 'cats',
    draw: 5500,
    alt: 'A sheet by Leonardo covered with small pen drawings of cats: sleeping, washing, stalking and fighting. Several look more like lionesses, and one, right of the middle, is a small dragon.',
    first: { hold: 0.25, move: 0.6 },
    stops: [
      // The two asleep. `inside`: the view stops at the sheet's right edge, where a cat is cut by the edge of the paper,
      // so that the screen cuts it and not a line in the middle of nothing.
      { rect: [830, 740, 560, 480], tall: [820, 730, 560, 500], inside: true, hold: 0.2, move: 0.5 },
      // The two fighting.
      { rect: [260, 1270, 560, 230], tall: [255, 1270, 320, 240], hold: 0.1, move: 0.4 },
      // The dragon, with the empty paper beside it.
      { rect: [840, 1110, 590, 330], tall: [850, 1110, 580, 340], hold: 0.3, move: 0.6 },
    ],
    last: { hold: 0.05 },
    // Our two lines. `free` is the empty paper each may stand in; `from` is the stop at which it may first be seen.
    lines: [
      { text: 'Cats, mostly.', free: [270, 120, 540, 170], from: 0 },
      { text: 'One of them is a dragon.', free: [1112, 1236, 316, 146], from: 2.6 },
    ],
  },

  // The second drawing, between the two halves of the reading: after paragraph `breakAt`.
  breakAt: 3,
  second: {
    id: 'company',
    sheet: 'gypsies',
    draw: 5500,
    alt: 'Five heads by Leonardo, crowded together. In the middle an old man in a wreath of oak leaves, in profile. Around him four faces grin, shout and stare.',
    first: { hold: 0.3, move: 0.7 },
    stops: [{ rect: [100, 330, 1390, 800], tall: [440, 330, 640, 800], hold: 0.35, move: 0.6 }],
    last: { hold: 0.05 },
  },

  // His drawings in the margins, by paragraph. The cats and the dragon are off the sheet above.
  figures: {
    0: [
      { of: 'cats/fright', side: 'left', scale: 1.1, alt: 'The cat that has had a fright, its fur on end.' },
      { of: 'cats/look', side: 'right', scale: 1.1, down: 1.5, wide: true, alt: 'A cat lying down, looking over its shoulder.' },
    ],
    1: [{ of: 'cats/back', side: 'left', scale: 1, down: 2.5, alt: 'A cat sitting with its back to us.' }],
    2: [
      { of: 'cats/dragon', side: 'right', scale: 1.2, down: 0, alt: 'The dragon from the sheet of cats.' },
      { of: 'cats/fight', side: 'left', scale: 1, down: 7, wide: true, alt: 'Two cats fighting on their backs.' },
    ],
    3: [
      { of: 'cats/stalk', side: 'right', scale: 1, down: 0.5, alt: 'A lioness creeping forward, belly to the ground.' },
      { of: 'cats/pair', side: 'left', scale: 1, down: 6, wide: true, alt: 'Two cats wrestling.' },
    ],
    4: [{ of: 'cats/washing', side: 'right', scale: 1.2, down: 3, alt: 'A cat washing its hind leg.' }],
    5: [{ of: 'cats/asleep', side: 'left', scale: 1, down: 2, alt: 'A cat asleep, curled up.' }],
    6: [{ of: 'rearing-horse/horse', side: 'right', scale: 0.75, down: 0, alt: 'A rearing horse, twisting its head back in fury.' }],
    7: [{ of: 'cats/crouch', side: 'left', scale: 1.2, down: 1, alt: 'A cat washing, with one eye on us.' }],
    8: [{ of: 'cats/curl', side: 'right', scale: 1.3, down: -2, alt: 'A lioness slinking away, head down.' }],
    9: [{ of: 'cats/nap', side: 'left', scale: 0.9, down: 0, wide: true, alt: 'A cat asleep with its tail round it.' }],
  },

  text: [
    'Leonardo was in his middle sixties when he drew those cats. They sleep, wash, stalk and fight, and one of them has had a fright. Seven of the animals are not cats at all but a lioness, and the line he wrote along the bottom says why she was invited: the lion is the prince of this kind of animal, because its spine bends. The dragon is probably there because a dragon can bend as far as you like. He had a point to make about backbones, and by the end of the page there was a monster on it.',
    'It is a crowded sheet for someone who recommended an empty room. “While you are alone you are entirely your own,” he told painters, and with a single companion “you are but half your own”. People will think you mad, “but, you see, you will at any rate be alone”. In the very next sentence he gives in: if you must have company, find it in your studio.',
    'He found a great deal of it, and he was not always a quiet companion himself. Vasari, who wrote his life a generation later and never met him, says he used to clean the guts of a sheep until they would fit in the palm of a hand, fix one end to a blacksmith’s bellows in the next room, and blow until they filled the place and drove everybody into a corner. In Rome, past sixty, he is supposed to have fitted a lizard with wings, horns and a beard, and to have kept it in a box to show to his friends, who ran. Vasari liked a good story, and these may be no more than that. But they are the stories people were still telling about him.',
    'That is what company could look like when he drew it: an old man in a wreath, and four faces closing in on him. But the boy is real. In Milan, in the summer of 1490, when he was thirty-eight, Leonardo took in a ten-year-old called Giacomo. On the second day he had some clothes cut out for him, and the money he had put aside to pay for them vanished from the purse. “I could never make him confess,” he wrote, “though I was quite certain of the fact.” The day after, he took the boy out to supper, where Giacomo “supped for two and did mischief for four”. By the following April the thefts filled half a page, with four words beside them in the margin: thief, liar, obstinate, glutton.',
    'It reads like the case for sending a child home, and he was kept. He was given a nickname, Salai, after a devil in a comic poem. When he was about seventeen Leonardo had a cloak made for him, silver cloth trimmed with green velvet, and ended the account: “Salai stole the soldi”, the small coins. Many biographers think the two were lovers at some point. Nothing Leonardo wrote says so, no document of their time proves it, and he had come to the house as a child.',
    'So it was a full house, and on paper it is a very quiet one. The boy is the exception. As a rule the notebooks tell us who arrived, on what day and what they cost. A woman called Caterina came on 16 July 1493. That was his mother’s name, and some scholars think this was her. He doesn’t say. Probably a year or two later he paid for a Caterina’s burial, and we have the bill, down to the candles and the gravediggers. When his father died, in July 1504, he noted the hour, seven o’clock, and before the sentence was over he had noted it again. Sigmund Freud took these accounts for hidden feeling, leaking out as arithmetic. I would like that to be true, but he wrote down the wine and the barber as well.',
    'For what he felt, you mostly have to ask whoever was standing beside him. In Florence he was hard to miss: he wore a rose-coloured tunic cut to the knee when everybody else’s was long, and kept his beard curled. One day some gentlemen arguing over a passage of Dante called him across to explain it. Leonardo said that Michelangelo, who was passing, would do it. Michelangelo took this for mockery. Explain it yourself, he said, you who made a model of a horse to be cast in bronze, couldn’t cast it, “and to your shame abandoned it”. Then he turned his back and left. A friend who was walking with him remembered that he “grew red”. The horse here is from those years in Florence, a study for a battle he was painting on a wall there. He abandoned that as well.',
    'Once, at least, he nearly says it himself. Francesco Melzi was a young nobleman of Milan who became his pupil and was slow to answer letters. “Now wait till I come, by God,” Leonardo wrote in a draft, “and I shall make you write so much that perhaps you will become sick of it.” That is the warmest line of his that I know, and it is a threat. When Leonardo died in France, in 1519, it was Melzi who wrote to tell the family. He had been, Melzi said, “the best of fathers”.',
    'And the thief? Nearly thirty years after the purse, Leonardo divided a garden outside the walls of Milan between two of his servants, for their “good and kind services”. Salai was one of them. He had already built a house on it.',
    'There is one more entry on the page about him, below the thefts, in red chalk. It is what Leonardo had spent on the boy’s clothes in the first year: there was a cloak, there were six shirts and there were “24 pairs of shoes”. That is about a new pair every fortnight.',
  ],

  closeFigures: {
    0: [
      { of: 'cats/tumble', side: 'left', scale: 1.1, down: 0, alt: 'Two lionesses fighting.' },
      { of: 'cats/heads', side: 'right', scale: 1.05, down: 0.5, wide: true, alt: 'Two animals butting heads.' },
    ],
  },

  // After the page and the mirror: the last word is prose.
  close: [
    'What goes unnoticed about Leonardo, I think, is the noise. We have him down as the old man on the sheet, chin on hand, entirely his own, and his notebooks help to keep up the story, because the people in them are mostly dates and prices. But he paid for all those shoes, and somebody was running about in them, down the passage and past the door of a man who was trying to get something finished.',
  ],

  page: {
    text: 'This is the page. He wrote it as he wrote nearly everything, with his left hand and from right to left, so it has its back to you. Drag the mirror over it and it turns round. The thefts are in brown ink, and there are more of them than I have told you about. One was spent on sweets, and one took place while Leonardo was arranging a festival, so two of his costume designs are keeping it company. They are much later, from his last years in France. The clothes are lower down, in red chalk, and the shoes are third from the last.',
    sheet: 'giacomo-page',
    figures: [
      { of: 'masquerader-horse/rider', side: 'left', scale: 0.42, alt: 'A design for a festival costume: a rider in a feathered hat, holding a lance.' },
      { of: 'masquerader-lance/lance', side: 'right', scale: 0.42, alt: 'A design for a festival costume: a young man in a short tunic and a long cloak, holding a staff.' },
    ],
    alt: 'A page of Leonardo’s notebook, in brown ink and mirror writing, about the thefts of the boy Giacomo. Four words stand in the margin. Lower down, on the side of the margin, is a list in red chalk of the clothes bought for him.',
    mirror: 'A mirror lying on the page. Drag it, or move it with the arrow keys.',
    // What each line says, in Richter's English (1458, and 720 for the first), by the height of the line in the scan.
    // How the English divides between two lines of his is approximate.
    lines: [
      { y: 31, text: '“On the 23rd of April 1490 I began this book, and recommenced the horse.”' },
      { y: 62, text: '“Giacomo came to live with me on St. Mary Magdalen’s day, 1490, aged 10 years.”' },
      { y: 77, text: '“The second day I had two shirts cut out for him ... and when I put aside some money to pay for these things he stole ...”' },
      { y: 86, text: '“... the money out of the purse; and I could never make him confess, though I was quite certain of the fact.”' },
      { y: 99, text: '“The day after, I went to sup with Giacomo Andrea, and the said Giacomo supped for two and did mischief for four; for he brake ...”' },
      { y: 111, text: '“... 3 cruets, spilled the wine, and after this came to sup where I ....”' },
      { y: 131, text: '“Item: on the 7th day of September he stole a silver point of the value of 22 soldi from Marco ...”' },
      { y: 146, text: '“... and when the said Marco had searched for it a long while ...”' },
      { y: 157, text: '“... he found it hidden in the said Giacomo’s box.”' },
      { y: 184, text: '“Item: on the 26th January following, I, being in the house of Messer Galeazzo da San Severino ...”' },
      { y: 200, text: '“... was arranging the festival for his jousting ...”' },
      { y: 215, text: '“... Giacomo went to the purse of one of them which lay on the bed with other clothes ...”' },
      { y: 228, text: '“... and took out such money as was in it.”' },
      { y: 253, text: '“Item: when I was in the same house, Maestro Agostino da Pavia gave to me a Turkish hide ...”' },
      { y: 270, text: '“... this Giacomo stole it of me within a month and sold it to a cobbler for 20 soldi ...”' },
      { y: 288, text: '“... with which money, by his own confession, he bought anise comfits.”' },
      { y: 310, text: '“Item: again, on the 2nd April, Giovan Antonio having left a silver point on a drawing of his ...”' },
      { y: 325, text: '“... Giacomo stole it, and this was of the value of 24 soldi ...”' },
    ],
    // The four words, in the margin beside the first thefts.
    margin: { from: 74, to: 120, x: 426, text: 'In the margin: “Thief, liar, obstinate, glutton.”' },
    // The list in red chalk, between chalkX. It shares its height with other notes, which stand to its left.
    chalkX: [317, 454],
    chalk: [
      { y: 354, text: '“The first year”' },
      { y: 380, text: '“A cloak, 2 lire”' },
      { y: 396, text: '“6 shirts, 4 lire”' },
      { y: 411, text: '“3 jerkins, 6 lire”' },
      { y: 428, text: '“4 pairs of hose, 7 lire 8 soldi”' },
      { y: 447, text: '“1 lined doublet, 5 lire”' },
      { y: 464, text: '“24 pairs of shoes, 6 lire 5 soldi”' },
      { y: 482, text: '“A cap, 1 lira”' },
      { y: 501, text: '“Laces, 1 lira”' },
    ],
    other: { below: 516, text: '(Other notes, not about the boy.)' },
  },
};
