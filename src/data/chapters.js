// On-screen copy, taken from the approved script (docs/script.md, section 4).
// Block types: p, quote, ol, table, riddles. `cite` holds keys from sources.js, `image` an id from data/images.json.

export const chapters = [
  {
    slug: 'advanced',
    number: 1,
    question: 'How was he so advanced for his time?',
    answer: "He had no secret knowledge, and he wasn't ahead in everything. He trusted what he could see and test over what the books said, then recorded it with great precision. Where he couldn't watch something closely, he kept the old errors.",
    answerCite: ['R11', 'rct919082', 'wikiSci'],
    evidence: [
      { quote: '"I shall rely on that which is much greater and more worthy: on experience, the mistress of their Masters."', cite: ['R11'] },
      {
        p: 'The heart, c. 1512-13. He tested how the valve works in four steps:',
        ol: [
          "He poured wax into an ox's heart to learn the true shape of the valve.",
          'He made a mould (top right of the sheet) to blow a glass model of it.',
          'He pumped water carrying grass seeds through the glass and watched eddies form above the valve.',
          'He concluded those eddies open out the cusps to close the valve, and sketched how they would crumple without them (upper centre).',
        ],
        cite: ['rct919082'],
        image: 'aortic-valve',
      },
      { p: 'In 2014 a study in the <em>European Heart Journal</em> was titled: in vivo 4D-MRI confirms predictions of Leonardo da Vinci.', cite: ['bissell'] },
      { p: "Where the method ran out. On this same sheet he draws the wall of the ventricle thickening just below the valve, which the Royal Collection's note marks as incorrect. And he still believed blood was consumed by the muscles. A supreme observer, not a prophet.", cite: ['rct919082', 'wikiSci'] },
    ],
    act: {
      title: 'Argue with the Flood',
      intro: 'You find sea shells high in the mountains of Italy. The usual explanation: the Flood carried them there. What would you check?',
      block: {
        table: {
          head: ['The check', 'His finding'],
          rows: [
            { cells: ['Where on the mountain are they?', 'A flood would have left them "on the mountains; and not such a little way from the foot of the mountains"'], cite: ['R987'] },
            { cells: ['Are they all at one level?', 'A flood would not have left them "all at one level, nor in layers upon layers"'], cite: ['R987'] },
            { cells: ['Could the shells have climbed with the rising water?', '"the cockle is an animal of not more rapid movement than the snail is"'], cite: ['R987'] },
            { cells: ['Are they all the same age and state?', 'A single cause could not place "the old with the young" or "some broken and others whole"'], cite: ['R988'] },
            { cells: ['Is there anything else in the rock?', '"the traces of the worms which crawled upon them when they were not yet dry"'], cite: ['R990'] },
          ],
        },
      },
      end: { p: 'You just did it. No book, no authority, only looking. Steno reached the same conclusion in the mid-1600s.', cite: ['smithsonian'] },
    },
  },
  {
    slug: 'inventions',
    number: 2,
    question: 'Did his inventions help build the things we use today?',
    answer: "Mostly no. His notebooks were scattered after 1570, his anatomy wasn't published until 1680, and helicopters and parachutes were invented again by people who had never seen his pages. His lasting mark was on painting.",
    answerCite: ['wikiSci', 'henryFord', 'wikiTreatise'],
    evidence: [
      { p: 'Why nobody saw them. 1519, he dies. 1570, Melzi dies and the notebooks scatter. 1651, the <em>Treatise on Painting</em> is printed. 1680, the anatomy. About two thirds of the books Melzi gathered are lost.', cite: ['wikiSci', 'wikiTreatise'] },
      { p: 'The museum\'s verdict. His notes "probably did not directly influence or inspire later innovators".', cite: ['henryFord'] },
      { p: 'Sometimes he hid things on purpose. On a method for staying under water: "I do not publish nor divulge these, by reason of the evil nature of men".', cite: ['R1'] },
    ],
    act: {
      title: 'The ledger',
      intro: 'Six machines, one at a time. Bet first: works as drawn, partly, or not at all. Then: did anyone who came later learn it from him?',
      block: {
        table: {
          head: ['Machine', 'As drawn', 'What happened', 'Later influence'],
          rows: [
            { cells: ['Parachute', 'Yes', 'Adrian Nicholas jumped with a replica in 2000 and landed safely', 'None known'], cite: ['wikiNicholas', 'wikiSci'], image: 'parachute' },
            { cells: ['Bridge for the Golden Horn', 'Yes', 'Smaller version built in Norway, 2001; MIT model proved it stable, 2019', 'None known'], cite: ['wikiSci', 'henryFord'], image: 'golden-horn-bridge' },
            { cells: ['Diving gear: a breathing tube held up by a float', 'Partly', 'A 2003 BBC build of his diving suit worked to a limited depth. His designs run the breathing tubes to a floating disc, which is what this sheet shows', 'None known'], cite: ['wikiSci', 'henryFord', 'atlasObscura', 'R1'], image: 'diving-gear' },
            { cells: ['Aerial screw', 'No, as man-powered', 'The craft would spin against its rotor; a 2022 test found it lifts as a drone rotor', "Same principle as Sikorsky's, reached independently"], cite: ['wikiSci', 'henryFord'], image: 'aerial-screw' },
            { cells: ['Armoured vehicle', 'No', 'The gears drive the wheels in opposite directions', 'None'], cite: ['wikiSci', 'henryFord'], image: 'armoured-vehicle' },
            { cells: ['Giant crossbow', 'No', 'A British Army build could not be made to fire', 'None'], cite: ['wikiSci', 'henryFord'], image: 'giant-crossbow' },
          ],
        },
      },
      end: { p: 'As far as anyone can show, none of the people who later built these things learned them from him.', cite: ['wikiSci', 'henryFord'] },
    },
  },
  {
    slug: 'best-and-worst',
    number: 3,
    question: 'What was he best at, and least good at?',
    answer: 'He was best at seeing, and at drawing what he saw. He was weakest at mathematics, at finishing, and at getting his work to other people. That is our judgement, not a settled fact, so here is the case.',
    answerCite: [],
    evidence: [
      {
        table: {
          head: ['Field', 'Verdict', 'The evidence'],
          rows: [
            { cells: ['Drawing and observation', 'His greatest gift', 'Some of these sheets are "remarkably similar in approach to modern medical imagery"'], cite: ['rctAnatomy'], image: 'shoulder-neck' },
            { cells: ['Anatomy', 'Brilliant, wasted in his time', '"I have dissected more than ten human bodies"; the Royal Collection counts perhaps thirty across his life; never published'], cite: ['R796', 'rctAnatomy'] },
            { cells: ['Painting', 'Revolutionary, tiny output', 'Fewer than 20 surviving paintings firmly attributed'], cite: ['britannica'] },
            { cells: ['Engineering', 'Imaginative, often unbuildable', 'See <a href="/inventions">the ledger in chapter 2</a>'], cite: [] },
            { cells: ['Mathematics', 'His weakest field', '"Let no man who is not a Mathematician read the elements of my work."'], cite: ['R3'] },
            { cells: ['Sharing his work', 'Close to a failure', 'The anatomy never published; the painting book printed in 1651. The nearest he came to print was some sixty woodcuts after his drawings in Pacioli\'s book of 1509'], cite: ['rctAnatomy', 'wikiTreatise', 'wikiDivina'] },
          ],
        },
      },
      { p: "His mistakes, kept visible: the foetus drawn with features of a cow's placenta, shown on the sheet itself; the belief that the lungs simply cooled the heart.", cite: ['rctAnatomy'], image: 'foetus' },
    ],
    act: {
      title: 'Rank him',
      intro: 'Order the six fields, best to worst. Then see his own ranking, and the evidence\'s.',
      block: {
        p: 'His own ranking: the c. 1482 letter to the Duke of Milan. Nine points of military engineering. Then point 10, in peacetime: architecture, moving water, and last of all, sculpture and painting, "as well as any other, be he whom he may".',
        cite: ['R1340', 'googleLetter'],
      },
      end: { p: 'He sold himself as a military engineer. Painting came last on his own list.', cite: ['R1340'] },
    },
  },
  {
    slug: 'unnoticed',
    number: 4,
    question: 'What goes unnoticed about him?',
    answer: "The parts that don't fit the poster: a map, a wax cast, his lists, his jokes. They show the man better than the flying machines do.",
    answerCite: [],
    evidence: [
      { p: 'The map of Imola, 1502. He paced the streets and took bearings. The Royal Collection says it "may still be used to find one\'s way around Imola today". His own note from the margin: "Imola, as regards Bologna, is five points from the West, towards the North West, at a distance of 20 miles."', cite: ['rct912284', 'R1050'], image: 'imola' },
      { p: "The wax cast, c. 1509. He injected molten wax into the brain's cavities to find their real shape, a sculptor's trick turned into an experiment.", cite: ['rctAnatomy'], image: 'brain' },
      { p: 'His shopping list of curiosity. "Describe the tongue of the woodpecker and the jaw of the crocodile." "Ask Benedetto Portinari how the people go on the ice in Flanders."', cite: ['R819', 'R1448'] },
      { p: 'His temper. On Giacomo, a ten-year-old who came to live with him in 1490 and stole from him within two days: "Thief, liar, obstinate, glutton."', cite: ['R1458'] },
      { p: 'His jokes. "If Petrarch was so fond of bay, it was because it is of a good taste in sausages and with tunny."', cite: ['R1332'] },
    ],
    act: {
      title: 'Solve his prophecies',
      intro: 'He wrote riddles disguised as terrifying predictions. Read one, guess what it means, then open his answer.',
      block: {
        riddles: [
          { q: '"Men will speak with each other from the most remote countries, and reply."', a: 'Of writing letters from one country to another.', note: "He meant letters. People have been reading their own century into Leonardo ever since.", cite: ['R1296'] },
          { q: '"Men will walk and not stir, they will talk to those who are not present, and hear those who do not speak."', a: 'Of dreaming.', cite: ['R1295'] },
          { q: '"The masters of estates will eat their own labourers."', a: 'Of oxen, which are eaten.', cite: ['R1295'] },
          { q: '"Huge bodies will be seen, devoid of life, carrying, in fierce haste, a multitude of men to the destruction of their lives."', a: 'Of ships which sink.', cite: ['R1295'] },
          { q: '"Shapes and figures of men and animals will be seen following these animals and men wherever they flee."', a: "Of a man's shadow which moves with him.", cite: ['R1295'] },
        ],
      },
    },
  },
  {
    slug: 'unfinished',
    number: 5,
    question: 'Why did he leave so much unfinished?',
    answer: "There's no single reason. He moved when patrons and cities changed, his experimental techniques failed, he kept works to perfect them, and his curiosity pulled him from the brush. Some of it was bad luck, and some of it was him.",
    answerCite: ['records', 'R1344', 'wikiHorse', 'wikiAnghiari', 'cenacolo', 'wikiMona', 'rctAnatomy'],
    evidence: [
      { p: 'A witness, 1501. Fra Pietro da Novellara: his "mathematical studies have so estranged him from painting that he cannot endure to use a brush".', cite: ['records'] },
      { p: 'Money. "I had to feed 6 men for 56 months, and have had 50 ducats." "It vexes me greatly that having to earn my living has forced me to interrupt the work."', cite: ['R1344'] },
      { p: 'The horse. "Of the horse I will say nothing because I know the times."', cite: ['R723'] },
      { p: 'He could see it in others. On another master: "with so very much business he will never finish it."', cite: ['R1347'] },
      { p: '<strong>Legend.</strong> Vasari\'s deathbed scene, in which he regrets having offended God and mankind. Richter\'s verdict: "demonstrably fictitious".', cite: ['snopes'], legend: true },
    ],
    act: {
      title: 'Walk through his life',
      intro: 'A single timeline from 1452 to 1519. Each work opens when it begins and stops where it stalled.',
      block: {
        table: {
          head: ['Work', 'Span', 'Where it ended', 'Pattern'],
          rows: [
            { cells: ['Saint Jerome', 'c. 1480-90', 'Left as a monochrome sketch; reason unknown', 'Unknown'], cite: ['wikiJerome'], image: 'saint-jerome' },
            { cells: ['Adoration of the Magi', '1481-82', 'He left for Milan the next year, leaving the underdrawing. Commission passed to Filippino Lippi', 'Moved on'], cite: ['wikiAdoration'], image: 'adoration' },
            { cells: ['The Sforza horse', '1482-99', 'The bronze went to cannons in 1494; soldiers shot at the clay model in 1499', 'Events'], cite: ['wikiHorse'], image: 'sforza-horse' },
            { cells: ['The Last Supper', '1490s-1568', 'Finished, but in tempera on dry plaster. "Beginning to decay" by 1517, "a glowing stain" by 1568', 'Technique'], cite: ['cenacolo'], image: 'last-supper' },
            { cells: ['Anatomy treatise', '1489 onwards', 'Never published', 'Kept to perfect it'], cite: ['rctAnatomy'], image: 'anatomy-treatise' },
            { cells: ['Mona Lisa', '1503-c. 1517', 'Never delivered; taken to France', 'Kept to perfect it'], cite: ['wikiMona'], image: 'mona-lisa' },
            { cells: ['Battle of Anghiari', '1504-05', 'Oil on the wall ran; abandoned, later painted over', 'Technique'], cite: ['wikiAnghiari'], image: 'anghiari-study' },
          ],
        },
      },
      end: { p: '"Tell me if anything was ever done."', cite: ['R1365'] },
    },
  },
  {
    slug: 'his-words',
    number: 6,
    question: 'What did he actually write?',
    answer: 'His words mattered to him as much as his drawings, and on most pages the two work together. What survives is only part of it: about two thirds of the books Melzi gathered are lost.',
    answerCite: ['wikiTreatise'],
    evidence: [
      { quote: '"this is to be a collection without order ... for which, O reader! do not blame me, for the subjects are many and memory cannot retain them [all]"', cite: ['R4'] },
    ],
    act: {
      title: 'Read over his shoulder',
      intro: 'One page at a time, you will watch a real page being written, then read it. The order of the strokes will be our reconstruction, and the page will say so. His writing runs right to left.',
      block: { p: 'The first page will be the Vitruvian Man, with the text above and below the figure.', cite: ['R343', 'RichterPreface'], image: 'vitruvian-man' },
    },
  },
];
