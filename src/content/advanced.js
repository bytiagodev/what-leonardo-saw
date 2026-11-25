// Chapter IV. How was he so advanced for his time? docs/nine/08-chapters/4-advanced.md.
// One habit in three steps, each stronger than the last: looking (the shells), borrowing a trick (the brain), testing
// (the heart). Then where it ran out. The wax joins the brain to the heart, and the eddies join the heart to the
// water sheet at the start of the book.
// Sources opened for this chapter (20 November 2026): Richter 10 to 12, 796, 886, 987 to 990, with Richter's notes;
// Smithsonian Magazine, "Leonardo da Vinci, paleontology pioneer" (smithsonian, in a browser: the Codex Leicester,
// 1504 to 1510, Steno); Wikipedia, "Codex Leicester" (wikiLeicester); the Royal Collection's pages for the brain,
// RCIN 919127 (rct919127), and the aortic valve, RCIN 919082 (rct919082), and its anatomy article (rctAnatomy), all
// in a browser; the 2014 study's title (bissell).
// Cut or changed, because no opened page gives it: "Everyone knew this" of the shells; "something almost nobody else
// would have noticed"; "the one a geologist would give now"; "Steno is remembered for it"; "down the left, the valve
// drawn open and closed" (the Royal Collection calls them diagrams of the geometry of a three-flapped valve); "on the
// left a head cut in half, in the middle the chambers from above" (the big drawing is the brain cut in half and
// opened out; the cast's shape is at the upper left); "blood was used up by the muscles" (not on the pages opened;
// replaced by the Royal Collection's two beliefs); "Lower on the same sheet ... a heart". No note of his on the wax
// injection is in Richter; the Royal Collection's English of the note on the sheet is used, credited as theirs.

export default {
  slug: 'advanced',
  paper: 'aortic-valve',
  lede: [
    'He was not ahead in everything, and he had no secret knowledge. He had a habit: he trusted what he could see and test over what the books said. Where he could look for a long time he reached conclusions that took others centuries. Where he could not look, he repeated the mistakes of his age.',
    'The habit had three steps, each stronger than the last: look, borrow a trick to see what cannot be seen, then test it. The shells, the brain and the heart are those three steps.',
  ],
  scenes: [
    {
      scene: 'habit', name: 'The habit, in his own words',
      moments: [
        { id: 'habit-scholars', title: 'The habit, in his own words', text: [
          { p: 'What had put him off the brush was a different way of finding things out. He said what it was.' },
          { p: 'He was not a scholar, and he expected the scholars of his day to blame him for it: "alleging that I am not a man of letters". He could not quote the ancient authors the way they did. This is his answer to them.' },
        ] },
        { id: 'habit-11', text: [
          { q: 'Though I may not, like them, be able to quote other authors, I shall rely on that which is much greater and more worthy: on experience, the mistress of their Masters. They go about puffed up and pompous, dressed and decorated with [the fruits], not of their own labours, but of those of others.', ref: 'Richter 11' },
        ] },
        { id: 'habit-12', text: [
          { p: 'And to those who would say he contradicted the authorities:' },
          { q: 'my works are the issue of pure and simple experience, who is the one true mistress.', ref: 'Richter 12' },
          { deep: {
            title: 'His answer to the scholars',
            intro: 'Introductions he wrote for his books, as Richter prints them.',
            passages: [
              { q: 'I know that many will call this useless work; and they will be those of whom Demetrius declared that he took no more account of the wind that came out their mouth in words, than of that they expelled from their lower parts: men who desire nothing but material riches and are absolutely devoid of that of wisdom, which is the food and the only true riches of the mind. For so much more worthy as the soul is than the body, so much more noble are the possessions of the soul than those of the body. And often, when I see one of these men take this work in his hand, I wonder that he does not put it to his nose, like a monkey, or ask me if it is something good to eat.', ref: 'Richter 10' },
              { q: 'I am fully concious that, not being a literary man, certain presumptuous persons will think that they may reasonably blame me; alleging that I am not a man of letters. Foolish folks! do they not know that I might retort as Marius did to the Roman Patricians by saying: That they, who deck themselves out in the labours of others will not allow me my own. They will say that I, having no literary skill, cannot properly express that which I desire to treat of; but they do not know that my subjects are to be dealt with by experience rather than by words; and [experience] has been the mistress of those who wrote well. And so, as mistress, I will cite her in all cases.', ref: 'Richter 10' },
              { q: 'Though I may not, like them, be able to quote other authors, I shall rely on that which is much greater and more worthy: on experience, the mistress of their Masters. They go about puffed up and pompous, dressed and decorated with [the fruits], not of their own labours, but of those of others. And they will not allow me my own. They will scorn me as an inventor; but how much more might they, who are not inventors but vaunters and declaimers of the works of others, be blamed. And those men who are inventors and interpreters between Nature and Man, as compared with boasters and declaimers of the works of others, must be regarded and not otherwise esteemed than as the object in front of a mirror, when compared with its image seen in the mirror. For the first is something in itself, and the other nothingness. Folks little indebted to Nature, since it is only by chance that they wear the human form and without it I might class them with the herds of beasts.', ref: 'Richter 11' },
              { q: 'Many will think they may reasonably blame me by alleging that my proofs are opposed to the authority of certain men held in the highest reverence by their inexperienced judgments; not considering that my works are the issue of pure and simple experience, who is the one true mistress. These rules are sufficient to enable you to know the true from the false (and this aids men to look only for things that are possible and with due moderation) and not to wrap yourself in ignorance, a thing which can have no good result, so that in despair you would give yourself up to melancholy.', ref: 'Richter 12' },
            ],
          } },
        ] },
      ],
    },
    {
      scene: 'shells', name: 'The shells in the mountains',
      moments: [
        { id: 'shells-fact', title: 'Looking: the shells in the mountains', text: [
          { p: 'High in the hills of Italy, far from any sea, the rock is full of sea shells. There were two explanations. One was that Noah’s Flood had carried them up there. The other was that they had grown in the rock where they lie, by "celestial influences", as he put it.' },
        ] },
        { id: 'shells-method', text: [
          { p: 'He looked at them: in the cuttings the Arno had laid open, and in a sackful brought to his door while he was still working on the horse of chapter III.' },
          { q: 'When I was making the great horse for Milan, a large sack full was brought to me in my workshop by certain peasants; these were found in that place and among them were many preserved in their first freshness.', ref: 'Richter 989' },
          { p: 'Then he took both explanations apart, by asking what each story would leave behind if it were true. He wrote it out in a notebook now called the Codex Leicester, which he filled between about 1504 and 1510.' },
        ] },
        { id: 'shells-tops', text: [
          { p: 'If a flood covering the mountains had dropped them, they would lie on the tops. They do not.' },
          { q: 'these shells, which always live near the sea-shore, should have been left on the mountains; and not such a little way from the foot of the mountains; nor all at one level, nor in layers upon layers.', ref: 'Richter 987' },
        ] },
        { id: 'shells-cockle', text: [
          { p: 'Could the shellfish have climbed, following the water as it rose? He knew how a cockle moves. It ploughs a furrow in the sand with its sides and covers, he says, three to four arm’s lengths a day. The Flood is said to have lasted forty days.' },
          { q: 'this creature, with so slow a motion, could not have travelled from the Adriatic sea as far as Monferrato in Lombardy, which is 250 miles distance, in 40 days.', ref: 'Richter 987' },
        ] },
        { id: 'shells-worms', text: [
          { p: 'And if they had grown in the rock, they would all be alike. Instead he found the old beside the young, the broken beside the whole, crab claws without their bodies, shells with other shells stuck to them, and the tracks of creatures that had moved over them, "after the manner of worms in the wood":' },
          { q: 'there are still to be found the traces of the worms which crawled upon them when they were not yet dry.', ref: 'Richter 990' },
        ] },
        { id: 'shells-rings', text: [
          { p: 'He even points out that a shell’s age can be counted in its rings, as in the horns of a bull, so these animals lived for years where they lie, and they could not have lived without moving to find food. They had died on a sea shore, and the mud they lay in had turned to stone.' },
          { q: 'they are found, few in number and in pairs like those which were left by the sea, buried alive in the mud, which subsequently dried up and, in time, was petrified.', ref: 'Richter 990' },
        ] },
        { id: 'shells-steno', text: [
          { p: 'He meant to publish it, and never did. It was more than a century before Nicolas Steno, Robert Hooke and others worked it out again for themselves.' },
          { deep: {
            title: 'The whole argument about the shells',
            intro: 'Four passages from the notebook, as Richter prints them. They are long, and they read like a case being argued.',
            passages: [
              { q: 'Of the deluge and of marine shells. If you were to say that the shells which are to be seen within the confines of Italy now, in our days, far from the sea and at such heights, had been brought there by the deluge which left them there, I should answer that if you believe that this deluge rose 7 cubits above the highest mountains, as he who measured it has written, these shells, which always live near the sea-shore, should have been left on the mountains; and not such a little way from the foot of the mountains; nor all at one level, nor in layers upon layers. And if you were to say that these shells are desirous of remaining near to the margin of the sea, and that, as it rose in height, the shells quitted their first home, and followed the increase of the waters up to their highest level; to this I answer, that the cockle is an animal of not more rapid movement than the snail is out of water, or even somewhat slower; because it does not swim, on the contrary it makes a furrow in the sand by means of its sides, and in this furrow it will travel each day from 3 to 4 braccia; therefore this creature, with so slow a motion, could not have travelled from the Adriatic sea as far as Monferrato in Lombardy, which is 250 miles distance, in 40 days; which he has said who took account of the time. And if you say that the waves carried them there, by their gravity they could not move, excepting at the bottom. And if you will not grant me this, confess at least that they would have to stay at the summits of the highest mountains, in the lakes which are enclosed among the mountains, like the lakes of Lario, or of Como and il Maggiore and of Fiesole, and of Perugia, and others. And if you should say that the shells were carried by the waves, being empty and dead, I say that where the dead went they were not far removed from the living; for in these mountains living ones are found, which are recognisable by the shells being in pairs; and they are in a layer where there are no dead ones; and a little higher up they are found, where they were thrown by the waves, all the dead ones with their shells separated, near to where the rivers fell into the sea, to a great depth; like the Arno which fell from the Gonfolina near to Monte Lupo, where it left a deposit of gravel which may still be seen, and which has agglomerated; and of stones of various districts, natures, and colours and hardness, making one single conglomerate. And a little beyond the sandstone conglomerate a tufa has been formed, where it turned towards Castel Florentino; farther on, the mud was deposited in which the shells lived, and which rose in layers according to the levels at which the turbid Arno flowed into that sea. And from time to time the bottom of the sea was raised, depositing these shells in layers, as may be seen in the cutting at Colle Gonzoli, laid open by the Arno which is wearing away the base of it; in which cutting the said layers of shells are very plainly to be seen in clay of a bluish colour, and various marine objects are found there. And if the earth of our hemisphere is indeed raised by so much higher than it used to be, it must have become by so much lighter by the waters which it lost through the rift between Gibraltar and Ceuta; and all the more the higher it rose, because the weight of the waters which were thus lost would be added to the earth in the other hemisphere. And if the shells had been carried by the muddy deluge they would have been mixed up, and separated from each other amidst the mud, and not in regular steps and layers, as we see them now in our time.', ref: 'Richter 987' },
              { q: 'As to those who say that shells existed for a long time and were born at a distance from the sea, from the nature of the place and of the cycles, which can influence a place to produce such creatures, to them it may be answered: such an influence could not place the animals all on one line, except those of the same sort and age; and not the old with the young, nor some with an operculum and others without their operculum, nor some broken and others whole, nor some filled with sea-sand and large and small fragments of other shells inside the whole shells which remained open; nor the claws of crabs without the rest of their bodies; nor the shells of other species stuck on to them like animals which have moved about on them; since the traces of their track still remain, on the outside, after the manner of worms in the wood which they ate into. Nor would there be found among them the bones and teeth of fish which some call arrows and others serpents’ tongues, nor would so many portions of various animals be found all together if they had not been thrown on the sea shore. And the deluge cannot have carried them there, because things that are heavier than water do not float on the water. But these things could not be at so great a height if they had not been carried there by the water, such a thing being impossible from their weight.', ref: 'Richter 988, shortened' },
              { q: 'If the deluge had to carry shells three hundred and four hundred miles from the sea, it would have carried them mixed with various other natural objects heaped together; and we see at such distances oysters all together, and sea-snails, and cuttlefish, and all the other shells which congregate together, all to be found together and dead; and the solitary shells are found wide apart from each other, as we may see them on sea-shores every day. And if we find oysters of very large shells joined together and among them very many which still have the covering attached, indicating that they were left here by the sea, and still living when the strait of Gibraltar was cut through; there are to be seen, in the mountains of Parma and Piacenza, a multitude of shells and corals, full of holes, and still sticking to the rocks there. When I was making the great horse for Milan, a large sack full was brought to me in my workshop by certain peasants; these were found in that place and among them were many preserved in their first freshness.', ref: 'Richter 989, its second paragraph' },
              { q: 'That in the drifts, among one and another, there are still to be found the traces of the worms which crawled upon them when they were not yet dry. And all marine clays still contain shells, and the shells are petrified together with the clay. From their firmness and unity some persons will have it that these animals were carried up to places remote from the sea by the deluge. Another sect of ignorant persons declare that Nature or Heaven created them in these places by celestial influences, as if in these places we did not also find the bones of fishes which have taken a long time to grow; and as if, we could not count, in the shells of cockles and snails, the years and months of their life, as we do in the horns of bulls and oxen, and in the branches of plants that have never been cut in any part. Besides, having proved by these signs the length of their lives, it is evident, and it must be admitted, that these animals could not live without moving to fetch their food; and we find in them no instrument for penetrating the earth or the rock where we find them enclosed. But how could we find in a large snail shell the fragments and portions of many other sorts of shells, of various sorts, if they had not been thrown there, when dead, by the waves of the sea like the other light objects which it throws on the earth? Why do we find so many fragments and whole shells between layer and layer of stone, if this had not formerly been covered on the shore by a layer of earth thrown up by the sea, and which was afterwards petrified? And if the deluge before mentioned had carried them to these parts of the sea, you might find these shells at the boundary of one drift but not at the boundary between many drifts. We must also account for the winters of the years during which the sea multiplied the drifts of sand and mud brought down by the neighbouring rivers, by washing down the shores; and if you chose to say that there were several deluges to produce these rifts and the shells among them, you would also have to affirm that such a deluge took place every year. Again, among the fragments of these shells, it must be presumed that in those places there were sea coasts, where all the shells were thrown up, broken, and divided, and never in pairs, since they are found alive in the sea, with two valves, each serving as a lid to the other; and in the drifts of rivers and on the shores of the sea they are found in fragments. And within the limits of the separate strata of rocks they are found, few in number and in pairs like those which were left by the sea, buried alive in the mud, which subsequently dried up and, in time, was petrified.', ref: 'Richter 990' },
            ],
          } },
        ] },
      ],
    },
    {
      scene: 'brain', year: 'about 1508', sheet: 'brain', name: 'The brain',
      moments: [
        { id: 'brain-sheet', title: 'Borrowing a trick: the brain', view: { x: 40, y: 40, w: 1560, h: 700 }, phone: { x: 40, y: 40, w: 1560, h: 1180 }, text: [
          { p: 'Shells he could pick up and look at. The inside of a head he could not. So he used something he had learned in a workshop that cast bronze.' },
          { p: 'Studies of the brain, about 1508 to 1509. At the top in the middle, a brain cut in half and opened out, so that its two sides mirror each other. Below it, the brain seen from underneath. At the upper left, and small at the lower right, the shape of the hollow chambers inside it.' },
        ] },
        { id: 'brain-cow', view: { x: 360, y: 680, w: 540, h: 510 }, marks: [{ id: 'rete', ring: { cx: 559, cy: 928, rx: 130, ry: 115, turn: 2 } }], text: [
          { p: 'It was probably a cow’s brain, and as usual he adjusted its proportions to look human. The feathery growth ringed here, on the brain seen from below, is found in cows and not in people.' },
        ] },
        { id: 'brain-problem', view: { x: 680, y: 100, w: 540, h: 620 }, text: [
          { p: 'Inside the brain are hollow chambers. The old teaching put three of them in a row behind the eyes, and his own earlier drawings had shown them that way. Cutting a brain open shows that the hollows are there, but a fresh brain is soft, and the shape of a hollow is hard to see.' },
        ] },
        { id: 'brain-wax', view: { x: 80, y: 140, w: 500, h: 400 }, marks: [{ id: 'cast', handoff: true, ring: { cx: 314, cy: 341, rx: 200, ry: 110, turn: -3 } }], text: [
          { p: 'So he filled them. His note on the sheet, in the Royal Collection’s English:' },
          { q: 'Make two vent-holes in the horns of the greater ventricles and insert melted wax with a syringe, making a hole in the ventricle of memory; and through this hole fill the three ventricles of the brain. Then when the wax has set, dissect off the brain and you will see the shape of the ventricles exactly.', ref: 'His note on RCIN 919127, translated by the Royal Collection' },
        ] },
        { id: 'brain-result', view: 'hold', keep: ['cast'], text: [
          { p: 'This is the shape the wax gave him, ringed: the chambers at the sides curving like horns either side of a middle one. Not three bulbs in a row. He dropped the old belief that the chambers housed the powers of the mind.' },
          { p: 'The trick came, the Royal Collection says, from casting bronze, the craft of the horse. It calls this the first recorded instance in medical science of injecting a setting medium into a body cavity.' },
        ] },
      ],
    },
    {
      scene: 'heart', year: 'about 1512', sheet: 'aortic-valve', name: 'The valve of the heart',
      // The camera stays inside the paper: at 768 wide the close views reached the scan's top edge (measured on the
      // grid: the paper starts 8 to 12 pixels down).
      window: { x: 70, y: 30, w: 1130, h: 1600 },
      moments: [
        { id: 'heart-sheet', title: 'Testing: the valve of the heart', view: { x: 60, y: 15, w: 1150, h: 560 }, text: [
          { p: 'A few years later he did it again, to a heart, and this time the wax was only the first step.' },
          { p: 'A sheet on blue paper, about 1512. Down the left, diagrams with no notes, in which he worked at the geometry of a valve with three flaps. In the middle, his notes. At the top right, the outline of a mould.' },
        ] },
        { id: 'heart-question', view: { x: 60, y: 30, w: 330, h: 800 }, text: [
          { p: 'He wanted to know how the valve at the root of the aorta closes. Looking at a dead heart could not tell him, because the valve only works when blood is moving through it. So he built an experiment, and the Royal Collection, which holds the sheet, sets out what he did.' },
        ] },
        { id: 'heart-1', view: { x: 820, y: 20, w: 420, h: 640 }, marks: [{ id: 'n1', numeral: { x: 875, y: 310, n: 1 } }], text: [
          { step: [1, 'He poured wax into the heart of an ox to get the true shape of the valve and the vessel above it, as he had done with the brain.'] },
          { q: 'But first pour wax into the gate of an ox’s heart so that you may see the true shape of the gate.', ref: 'His note on RCIN 919082, translated by the Royal Collection' },
        ] },
        { id: 'heart-2', view: 'hold', keep: ['n1'], marks: [{ id: 'vessel', ring: { cx: 1022, cy: 290, rx: 150, ry: 250, turn: -3 } }, { id: 'n2', numeral: { x: 850, y: 470, n: 2 } }], text: [
          { step: [2, 'From the wax he made a mould, ringed here: in his words "a mould of gypsum for blowing up inside with thin glass". From it came a glass model of the root of the aorta, with the widening just above the valve.'] },
        ] },
        { id: 'heart-3', view: { x: 820, y: 780, w: 420, h: 560 }, text: [
          { step: [3, 'He pumped water through the glass with grass seeds in it, so that he could watch how the water moved. Above the valve it curled back on itself in eddies.'] },
          { p: 'Here, lower on the sheet, he drew the top of the heart and the root of the aorta in section, with spirals inside the widening just above the valve. Water curling into eddies is on the first sheet of this book too, behind the board in the stream.' },
        ] },
        { id: 'heart-4', view: { x: 420, y: 20, w: 440, h: 200 }, phone: { x: 370, y: 20, w: 520, h: 210 }, keep: ['n1', 'vessel', 'n2'], marks: [{ id: 'crumple', ring: { cx: 615, cy: 100, rx: 180, ry: 62, turn: -2 } }, { id: 'n4', numeral: { x: 400, y: 115, n: 4 } }], text: [
          { step: [4, 'He concluded that when the blood stops after each beat, those eddies open the flaps out, so that they billow and close the valve. Without them, he thought, blood falling back would crumple the flaps, as he sketched at the top of the sheet, ringed and numbered 4.'] },
        ] },
        { id: 'heart-right', view: 'whole', text: [
          { p: 'He was right. In 2014 a study in the <i>European Heart Journal</i>, which filmed blood moving in a living heart, was titled: "in vivo 4D-MRI confirms predictions of Leonardo da Vinci".' },
          { deep: {
            title: 'The nights he spent doing this',
            intro: 'From a general introduction to his anatomy. Richter thought it was written late in his life.',
            passages: [
              { q: 'And you, who say that it would be better to watch an anatomist at work than to see these drawings, you would be right, if it were possible to observe all the things which are demonstrated in such drawings in a single figure, in which you, with all your cleverness, will not see nor obtain knowledge of more than some few veins, to obtain a true and perfect knowledge of which I have dissected more than ten human bodies, destroying all the other members, and removing the very minutest particles of the flesh by which these veins are surrounded, without causing them to bleed, excepting the insensible bleeding of the capillary veins; and as one single body would not last so long, since it was necessary to proceed with several bodies by degrees, until I came to an end and had a complete knowledge; this I repeated twice, to learn the differences.', ref: 'Richter 796' },
              { q: 'And if you should have a love for such things you might be prevented by loathing, and if that did not prevent you, you might be deterred by the fear of living in the night hours in the company of those corpses, quartered and flayed and horrible to see. And if this did not prevent you, perhaps you might not be able to draw so well as is necessary for such a demonstration; or, if you had the skill in drawing, it might not be combined with knowledge of perspective; and if it were so, you might not understand the methods of geometrical demonstration and the method of the calculation of forces and of the strength of the muscles; patience also may be wanting, so that you lack perseverance. As to whether all these things were found in me or not, the hundred and twenty books composed by me will give verdict Yes or No. In these I have been hindered neither by avarice nor negligence, but simply by want of time. Farewell.', ref: 'Richter 796' },
            ],
          } },
        ] },
        { id: 'limit-wall', title: 'Where the habit ran out', view: { x: 820, y: 780, w: 420, h: 560 }, marks: [{ id: 'wall', ring: { cx: 965, cy: 1018, rx: 90, ry: 55, turn: -2 } }], text: [
          { p: 'The same sheet has a mistake on it. In this section he draws the wall of the heart growing thicker just below the valve, ringed here, as if the heart squeezed the opening shut. The Royal Collection’s note marks it as wrong.' },
        ] },
        { id: 'limit-blood', view: 'whole', text: [
          { p: 'More telling is what he could not let go of. He worked out how a valve is closed by moving blood, but he kept the beliefs of the books: that the arteries and the veins were separate, and that the lungs were there simply to cool the heart. Neither was something he could watch happening in a glass, so he had nothing to set against the books, and the Royal Collection says his studies of the heart came to an abrupt end.' },
        ] },
      ],
    },
    {
      scene: 'sun', name: 'The sun does not move',
      moments: [
        { id: 'limit-sun', text: [
          { p: 'Among the sums and the drawings there are single lines with nothing round them. Richter notes that this one occurs incidentally among mathematical notes, and is written in unusually large letters:' },
          { q: 'The sun does not move.', ref: 'Richter 886' },
          { p: 'Nobody knows what he meant by it. It is one line, with no argument. It is easy to read a later century into it, the way the prophecies of chapter II were read as telephones.' },
        ] },
      ],
    },
    {
      scene: 'verdict', name: 'The honest size of it',
      moments: [
        { id: 'advanced-verdict', title: 'The verdict', text: [
          { p: 'That is the honest size of his advantage. He was not a prophet. He was the best observer of his time, and exactly as good as what he could get in front of his eyes.' },
        ] },
      ],
    },
  ],
};
