// Did his inventions help build the things we use today? One argument, on one sheet: a machine, its mistake, and why
// nobody ever put it right. The parts are in reading order: `text` is prose, `plate` a part of the sheet as wide as
// the screen, always followed by the words about it. `focus` is a rectangle in the scan's pixels.
//
// Nothing here is a guess (docs/rules.md, 12). The machine's fault is in the drawing itself and in the Henry Ford
// museum's words; the notes on the sheet are in the British Museum's English. Left out on purpose, because no source
// can show it: that the mistake was deliberate; that Sikorsky or anyone else never knew his drawings.
// Sources: ./sources-by-page.js.

export const inventions = {
  slug: 'inventions',
  question: 'Did his inventions help build the things we use today?',
  description: 'Leonardo da Vinci’s armoured vehicle: what he promised, why it could not move, and why nobody put it right.',

  parts: [
    { text: [
      'Hardly at all. He drew machines that look like ours, centuries early, and then almost nobody saw the drawings. The things we use were worked out again from the beginning, by other people. The sheet above shows how that could happen.',
      'It starts with a letter. When Leonardo was about thirty he wrote to Ludovico Sforza, the ruler of Milan, to ask for work. He listed ten things he could do, and nine of them were for war. The sixth was this: “I will make covered chariots, safe and unattackable which, entering among the enemy with their artillery, there is no body of men so great but they would break them.”',
      'He got to Milan, and in the 1480s, at Sforza’s court, he drew what he meant.',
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
      'So they stand inside and turn the cranks, the cranks turn the wheels, and the whole thing rolls at the enemy. Except that it doesn’t. Look at how the cranks meet the wheels.',
    ] },

    { plate: { focus: [195, 1020, 640, 375], chalk: true, alt: 'The wheels and cranks from close by. Our red chalk arrows show that both ends of a crank push down, which turns the left wheel one way and the right wheel the other.' } },
    { text: [
      'The arrows are ours. At each end of a crank there is a small cage of bars, and the bars catch the pegs on a wheel. Both cages are on the same crank, so when one pushes down, so does the other. But the cage on the left pushes down the right-hand side of its wheel, and the cage on the right pushes down the left-hand side of its own.',
      'That turns the two wheels in opposite directions. The back of the machine tries to go forwards, the front tries to go backwards, and eight men sweat in the dark while it stays where it is.',
      'It is not a hard mistake to put right. A military team built the vehicle for a BBC documentary, and once they had changed the gears, it worked. But they had to build one to do it. That is how a machine gets better: you make it, it jams, and you find out why. The British Museum says that the machines on this sheet, like almost all his inventions, were never built.',
      'Somebody else might have built it, if they had seen it. He left his papers to his pupil Francesco Melzi, and they were meant to be published. Melzi died in about 1570 with most of the work not done. His son kept the papers in the attic. After that they were given away, sold, and in some cases cut up and pasted into new books. This sheet went from one private collection to the next until 1860, when the British Museum bought it at a sale.',
      'The first British tank was built in 1915, in Lincoln, by a company that made farm machinery. It had an engine, and it ran on tracks. It was designed to get across a trench, which Leonardo’s would never have done. By then his drawing had been in a museum in London for fifty-five years.',
      'So he didn’t give us the tank. He had the right idea and the wrong gears, and he put them both away in a pile of paper. An invention has to leave the page, and his hardly ever did.',
    ] },
  ],
};
