// Did his inventions help build the things we use today? One argument, on two of his sheets: his ideas
// were good, one of them after a small correction and one just as he drew it, and nobody saw them. The parts are in reading order: `text` is prose, `plate` a part of the sheet as wide as
// the screen, always followed by the words about it. `focus` is a rectangle in the scan's pixels.
//
// Nothing here is a guess (docs/rules.md, "Nothing unsure"). The machine's fault is in the drawing itself and in the Henry Ford
// museum's words; the notes on the sheet are in the British Museum's English. Left out on purpose, because no source
// can show it: that the mistake was deliberate; that he was the first to draw a parachute; that Sikorsky or anyone else never knew his drawings.
// Sources: ./sources-by-page.js.

export const inventions = {
  slug: 'inventions',
  question: 'Did his inventions help build the things we use today?',
  description: 'Leonardo da Vinci’s armoured vehicle: and his parachute: ideas that worked, centuries early, and why they never reached us.',

  parts: [
    { text: [
      'They could have. He drew an armoured vehicle more than four hundred years before the first tank, and a parachute three hundred years before the first public jump. But for centuries almost nobody saw the drawings, and the people who built ours had to think of it all again. So the answer is no, and the loss is ours, because his ideas were good. You can see how good on the sheet at the top of this page.',
      'It starts with a letter. When Leonardo was about thirty he wrote to Ludovico Sforza, the ruler of Milan, to ask for work. He listed ten things he could do, and nine of them were for war. The sixth was this: “I will make covered chariots, safe and unattackable which, entering among the enemy with their artillery, there is no body of men so great but they would break them.”',
      'It was a bold thing for a painter to say. He got to Milan, and in the 1480s, at Sforza’s court, he drew what he meant.',
    ] },

    { plate: { focus: [150, 128, 1990, 650], alt: 'The top half of the sheet: a rider and horses pulling a two-wheeled cart. Curved scythes stick out in front of the horses and behind the cart.' } },
    { text: [
      'He tried two ideas on the one sheet. In the first, horses pull a cart, and the turning of its wheels spins a set of scythes. They would cut down whoever was nearest, and he knew it. His note underneath says that when it passes through your own men you will wish to raise the shafts, “so that you will not injure anyone on your side”.',
      'The second idea, below it, does away with the horses.',
    ] },

    { plate: { focus: [980, 905, 1030, 600], alt: 'The armoured vehicle, closed: a wide cone of planks with guns all round its lower edge, moving to the right with dust and smoke behind it.' } },
    { text: [
      'This is the covered chariot of the letter. It is moving to the right, with dust and smoke behind it. The cover is a cone of wood, strengthened with metal plates, and it slopes so that shots glance off. Look under the rim: the small dark circles are the mouths of guns, all the way round.',
      'The note says what it is for. It is “good for breaking the ranks, but you will want to follow it up”. The machine makes the hole, and the soldiers go in behind it. Four hundred years later, armies would use tanks in much the same way.',
    ] },

    { plate: { focus: [130, 975, 860, 535], alt: 'The armoured vehicle with its cover off: a round hull holding four wheels and two cranks. His notes stand above and below it in mirror writing.' } },
    { text: [
      'Here he has taken the cover off. The line above the drawing says that this is “the way the car is arranged within”: four wheels, two cranks and no engine. The engine is the people. “Eight men operate it,” says the note underneath, “and the same men turn the car and pursue the enemy.”',
      'So they stand inside and turn the cranks, the cranks turn the wheels, and the whole thing rolls at the enemy. That is a complete machine, worked out by one man with a pen: armour, guns, wheels and a crew. It has one thing wrong with it, and you can find it by looking at how the cranks meet the wheels.',
    ] },

    { plate: { focus: [195, 1020, 640, 375], chalk: true, alt: 'The wheels and cranks from close by. Our red chalk arrows show that both ends of a crank push down, which turns the left wheel one way and the right wheel the other.' } },
    { text: [
      'The arrows are ours. At each end of a crank there is a small cage of bars, and the bars catch the pegs on a wheel. Both cages are on the same crank, so when one pushes down, so does the other. But the cage on the left pushes down the right-hand side of its wheel, and the cage on the right pushes down the left-hand side of its own.',
      'So the two wheels turn in opposite directions. The back of the machine tries to go forwards, the front tries to go backwards, and it stays where it is.',
      'It is one mistake, and it can be put right. A military team built the vehicle for a BBC documentary, changed the gears, and it worked. That is how every machine gets better: somebody builds it, sees what is wrong and fixes it. Leonardo’s never had the chance. The British Museum says that the machines on this sheet, like almost all his inventions, were never built.',
      'Another of them was built in the end, and it needed no correcting.',
    ] },

    { plate: { sheet: 'parachute', focus: [985, 590, 960, 540], alt: 'Part of a page of Leonardo’s notes. On the right, a man hangs by his hands from a pyramid of cloth. Beside him are a few lines of mirror writing.' } },
    { text: [
      'This is his parachute, a small sketch in the margin of a crowded page. The lines beside it say that with a tent of sealed linen, twelve yards wide and twelve yards high, a man can jump “from any great height whatsoever without injury”.',
      'In July 2000 a British skydiver, Adrian Nicholas, took him at his word. He had the parachute made from wood and canvas, with tools of Leonardo’s time, and was told by experts that it would not fly. He let go of a balloon 3,000 metres above South Africa and floated down. He used a modern parachute for the last 600 metres, and said that Leonardo’s had given him the smoother ride.',
      'So why did nobody try it for five hundred years? Because hardly anyone knew. Leonardo left his papers to his pupil Francesco Melzi, and they were meant to be published. It was an enormous job, and when Melzi died in about 1570 most of it was still to do. His son kept the papers in the attic. After that they were given away, sold and scattered across Europe. The sheet with the armoured vehicle went from one private collection to the next until 1860, when the British Museum bought it at a sale.',
      'The first British tank was built in 1915, in Lincoln. Its makers had an engine, which Leonardo never had. By then his drawing had been in a museum in London for fifty-five years.',
      'His inventions did not build the things we use today. He worked them out on paper, with no engine and no factory, and the world took hundreds of years to arrive at the same place. The ideas were there all along. They needed a reader.',
    ] },
  ],
};
