// Chapter VI. What did he actually write? docs/nine/08-chapters/6-his-words.md.
// From the hand to the voice: how he wrote, the notebook without order, one page read whole, the kinds of thing he
// wrote, what survives, and the last pages, which take him to France so the epilogue can begin with the will.
// The page scene writes the Vitruvian page with the player (src/scripts/draw.js): `order: 'words'` is an order of the
// sheet in which the figure is there from the start and only the writing is written, 7 bands above the figure and 11
// below, each an equal share (scripts/build-order.mjs). A moment's `draw` is how far the writing has gone once it is
// read; a `paced` quote appears piece by piece as its handwriting is written. The English is split among the moments
// in proportion to its length, so each moment's English is close to, not exactly, the lines written with it.
// Sources opened for this chapter (23 November 2026): Richter 4, 21 to 23, 343, 606 to 609, 796, 1133, 1162 to 1187,
// 1340 (and its note), 1351 to 1353, 1365, 1366, 1379, 1566; Wikipedia, "Leonardo da Vinci" (wikiLeonardo, read in a
// browser: Rome, France, death, mirror writing), "Vitruvian Man" (wikiVitruvian), "Codex Arundel" (wikiArundel),
// "Codex Atlanticus" (wikiAtlanticus); Museo Galileo's Leonardotheka page (museoGalileo: the sheet counts); the Royal
// Collection's anatomy article (rctAnatomy: stopped dissecting in Rome).
// Cut or changed, because no opened page gives it: "About two thirds of the notebooks ... are lost" (not on the Museo
// Galileo page; Richter warns against reading loss into his "hundred and twenty books"); that the letter to the Duke
// is in his own hand (Richter could not say); "He did not arrange them later" (his own words on the intervals are used);
// what the scale under the figure is (no source opened explains it, so it has no moment of its own).

// Richter 343, the two blocks of writing on the Vitruvian page: read in the page scene, and the English of the two
// mirror blocks (docs/nine/04-interface.md, "Mirror and read").
const ABOVE = "Vitruvius, the architect, says in his work on architecture that the measurements of the human body are distributed by Nature as follows: that is that 4 fingers make 1 palm, and 4 palms make 1 foot, 6 palms make 1 cubit; 4 cubits make a man's height. And 4 cubits make one pace and 24 palms make a man; and these measures he used in his buildings. If you open your legs so much as to decrease your height 1/14 and spread and raise your arms till your middle fingers touch the level of the top of your head you must know that the centre of the outspread limbs will be in the navel and the space between the legs will be an equilateral triangle.";
const ARMS = "The length of a man's outspread arms is equal to his height.";
const BELOW_REST = [
  "From the roots of the hair to the bottom of the chin is the tenth of a man's height; from the bottom of the chin to the top of his head is one eighth of his height; from the top of the breast to the top of his head will be one sixth of a man.",
  'From the top of the breast to the roots of the hair will be the seventh part of the whole man. From the nipples to the top of the head will be the fourth part of a man. The greatest width of the shoulders contains in itself the fourth part of the man.',
  'From the elbow to the tip of the hand will be the fifth part of a man; and from the elbow to the angle of the armpit will be the eighth part of the man. The whole hand will be the tenth part of the man; the beginning of the genitals marks the middle of the man.',
  'The foot is the seventh part of the man. From the sole of the foot to below the knee will be the fourth part of the man. From below the knee to the beginning of the genitals will be the fourth part of the man.',
  'The distance from the bottom of the chin to the nose and from the roots of the hair to the eyebrows is, in each case the same, and like the ear, a third of the face.',
];
const BELOW = [ARMS, ...BELOW_REST].join(' ');
const ABOVE_1 = "Vitruvius, the architect, says in his work on architecture that the measurements of the human body are distributed by Nature as follows: that is that 4 fingers make 1 palm, and 4 palms make 1 foot, 6 palms make 1 cubit; 4 cubits make a man's height.";
const ABOVE_2 = 'And 4 cubits make one pace and 24 palms make a man; and these measures he used in his buildings. If you open your legs so much as to decrease your height 1/14 and spread and raise your arms till your middle fingers touch the level of the top of your head you must know that the centre of the outspread limbs will be in the navel and the space between the legs will be an equilateral triangle.';

const hands = [
  { id: 'above', x: 280, y: 80, w: 1750, h: 400, ref: 'Richter 343', lead: 'Above the figure', en: ABOVE },
  { id: 'below', x: 140, y: 2420, w: 1990, h: 580, ref: 'Richter 343', lead: 'Below the figure', en: BELOW },
];

// The writing is 18 bands: 7 above the figure, then below it the scale (1), the line about the arms (1), and 9 more.
// Below the arms, each moment's share of the 9 bands follows the length of its English.
const BAND = 1 / 18;
const lens = BELOW_REST.map((t) => t.length);
const total = lens.reduce((a, b) => a + b, 0);
const below = BELOW_REST.map((t, i) => ({ text: t, draw: (9 + (9 * lens.slice(0, i + 1).reduce((a, b) => a + b, 0)) / total) * BAND }));
// Where each of those moments ends on the sheet, for its underline (the lines of writing measured on a grid).
const belowLine = [2566, 2672, 2760, 2882, 2968];
const top = { x: 60, y: 70, w: 2140, h: 400 };
const bottom = { x: 60, y: 2400, w: 2140, h: 620 };
const figure = { x: 250, y: 600, w: 1760, h: 1700 };
const line = (id, y, x1 = 2120, x2 = 160) => ({ id, under: { x1, y1: y, x2, y2: y } });

export default {
  slug: 'his-words',
  paper: 'vitruvian-man',
  lede: [
    'Thousands of pages, in no order, for a reader who never came. Notes to himself, drafts of letters, shopping, sums, fables, and descriptions of storms that read like eyewitness reports. Not all of it survives.',
    'This chapter stays on one page until every word of it has been read.',
  ],
  scenes: [
    {
      scene: 'back', year: 'about 1490', sheet: 'vitruvian-man', name: 'Backwards', hands,
      moments: [
        { id: 'back-block', title: 'Backwards', view: top, phone: { x: 1500, y: 60, w: 700, h: 420 }, text: [
          { p: 'You have been reading his handwriting turned round for five chapters. Here it is as he left it.' },
          { p: 'He wrote with his left hand, from right to left, with every letter reversed. Held up to a mirror, his handwriting reads normally. He left no explanation of why.' },
        ] },
        { id: 'back-try', view: { x: 250, y: 90, w: 1850, h: 140 }, phone: { x: 1300, y: 80, w: 820, h: 200 }, autoturn: 'above', marks: [line('first-line', 180, 2030, 300)], text: [
          { p: 'Follow one line. It starts at the right, underlined in chalk, and runs to the left.' },
          { p: 'Now turn it round: tap the writing, or press M. Wait a moment and it will turn by itself, once.' },
        ] },
        { id: 'back-ordinary', view: 'hold', text: [
          { p: 'He could write the ordinary way when he chose. The draft of his letter asking the Duke of Milan for work runs from left to right, one of the very few of his manuscripts that do. Richter, who printed it, could not say whether Leonardo wrote it out himself or dictated it.' },
        ] },
      ],
    },
    {
      scene: 'order', year: '1508', name: 'Without order',
      moments: [
        { id: 'order-1508', title: 'Without order', text: [
          { p: 'He never turned the notes into books. In March 1508, in Florence, he began copying them out into one volume, and opened it with a warning:' },
          { q: 'Begun at Florence, in the house of Piero di Braccio Martelli, on the 22nd day of March 1508. And this is to be a collection without order, taken from many papers which I have copied here, hoping to arrange them later each in its place, according to the subjects of which they may treat. But I believe that before I am at the end of this [task] I shall have to repeat the same things several times; for which, O reader! do not blame me, for the subjects are many and memory cannot retain them [all] and say: "I will not write this because I wrote it before." And if I wished to avoid falling into this fault, it would be necessary in every case when I wanted to copy [a passage] that, not to repeat myself, I should read over all that had gone before; and all the more since the intervals are long between one time of writing and the next.', ref: 'Richter 4' },
          { p: 'Florence counted the year from the end of March, so by ours, Richter notes, it was 1509.' },
        ] },
        { id: 'order-reader', text: [
          { p: 'Notice who the warning is for. "O reader." He expected one.' },
        ] },
      ],
    },
    {
      scene: 'page', year: 'about 1490', sheet: 'vitruvian-man', name: 'One page, read whole', order: 'words', drawTime: 20000, hands,
      moments: [
        { id: 'page-known', title: 'One page, read whole', view: { x: 60, y: 50, w: 2140, h: 900 }, phone: figure, draw: 0, text: [
          { p: 'This is the page everyone knows for its drawing, from about 1490. Most of it is writing. It starts above the figure and carries on beneath it. Here the writing is taken off and written again, a few lines at a time, with the English beneath as it comes.' },
        ] },
        { id: 'page-above-1', view: top, phone: { x: 1150, y: 90, w: 1000, h: 260 }, draw: 3 * BAND, marks: [line('above-1', 288)], text: [
          { lead: 'Above the figure', q: ABOVE_1, ref: 'Richter 343', paced: true },
        ] },
        { id: 'page-above-2', view: top, phone: { x: 1150, y: 250, w: 1000, h: 260 }, draw: 7 * BAND, marks: [line('above-2', 462)], text: [
          { q: ABOVE_2, ref: 'Richter 343', paced: true },
        ] },
        { id: 'page-arms', view: { x: 250, y: 600, w: 1760, h: 480 }, phone: figure, draw: 9 * BAND, marks: [
          { id: 'tip-l', path: 'M 300 895 L 300 1005' }, { id: 'tip-r', path: 'M 1958 895 L 1958 1005' },
          { id: 'crown', path: 'M 1055 628 L 1175 628' },
        ], text: [
          { p: 'Now the figure. The square is the first claim: the arms held out, fingertip to fingertip, marked in chalk, measure the same as the man from the crown of his head to his soles. Under the figure he wrote it in a single line:' },
          { q: ARMS, ref: 'Richter 343', paced: true },
        ] },
        { id: 'page-circle', view: { x: 250, y: 1150, w: 1760, h: 600 }, phone: figure, marks: [{ id: 'navel', ring: { cx: 1122, cy: 1445, rx: 60, ry: 55, turn: -4 } }], text: [
          { p: 'The circle is the second. With the legs apart and the arms raised, the circle round him has its centre at the navel, ringed: "the centre of the outspread limbs will be in the navel", as the lines above said.' },
        ] },
        ...below.map((b, i) => ({
          id: `page-below-${i + 1}`, view: bottom, phone: { x: 1150, y: belowLine[i] - 210, w: 1000, h: 260 }, draw: b.draw, marks: [line(`below-${i + 1}`, belowLine[i])],
          text: [{ ...(i === 0 ? { lead: 'Below the figure' } : {}), q: b.text, ref: 'Richter 343', paced: true }],
        })),
        { id: 'page-says', title: 'What the page says', view: { x: 250, y: 560, w: 1760, h: 700 }, phone: figure, text: [
          { p: 'It is not a drawing of an ideal man with a caption. It is a set of measurements, taken from the Roman architect Vitruvius, with a figure drawn to fit them: a man whose arms reach as wide as he is tall fits a square, and with arms raised and legs apart he fits a circle centred on his navel. The drawing is the proof. The words are the claim.' },
        ] },
        { id: 'page-fails', view: 'hold', text: [
          { p: 'And the claim does not hold. When he measured a living model, the Royal Collection says, the numbers would not fit the theory, and he soon gave the study up. That was chapter V.' },
        ] },
      ],
    },
    {
      scene: 'kinds', sheet: 'codex-arundel', name: 'What else is in there',
      moments: [
        { id: 'kinds-sheet', title: 'What else is in there', view: 'whole', marks: [{ id: 'drawings', ring: { cx: 1715, cy: 1050, rx: 330, ry: 370, turn: 0 } }], text: [
          { p: 'That is one page. There are thousands, and most are nothing like it.' },
          { p: 'Two facing pages from the Codex Arundel, in the British Library: columns of writing, a row of small drawings down the middle, circles at the top right, a stain. What follows is a tasting, one kind of writing at a time.' },
        ] },
        { id: 'kinds-storm', view: 'hold', text: [
          { p: 'He described weather the way he drew water.' },
          { q: 'And to represent the storm accurately you must first show the clouds scattered and torn, and flying with the wind, accompanied by clouds of sand blown up from the sea shore, and boughs and leaves swept along by the strength and fury of the blast and scattered with other light objects through the air.', ref: 'Richter 606', lead: 'How to represent a tempest:' },
          { p: 'At the foot of one of these descriptions is a note of something he had seen himself:' },
          { q: 'The wave of the sea at Piombino is all foaming water.', ref: 'Richter 609' },
          { deep: {
            title: 'The deluge, in full',
            intro: 'Four descriptions of storm and flood, written as instructions to a painter.',
            passages: [
              { q: 'How to represent a tempest. If you wish to represent a tempest consider and arrange well its effects as seen, when the wind, blowing over the face of the sea and earth, removes and carries with it such things as are not fixed to the general mass. And to represent the storm accurately you must first show the clouds scattered and torn, and flying with the wind, accompanied by clouds of sand blown up from the sea shore, and boughs and leaves swept along by the strength and fury of the blast and scattered with other light objects through the air. Trees and plants must be bent to the ground, almost as if they would follow the course of the gale, with their branches twisted out of their natural growth and their leaves tossed and turned about. Of the men who are there some must have fallen to the ground and be entangled in their garments, and hardly to be recognized for the dust, while those who remain standing may be behind some tree, with their arms round it that the wind may not tear them away; others with their hands over their eyes for the dust, bending to the ground with their clothes and hair streaming in the wind. Let the sea be rough and tempestuous and full of foam whirled among the lofty waves, while the wind flings the lighter spray through the stormy air, till it resembles a dense and swathing mist. Of the ships that are therein some should be shown with rent sails and the tatters fluttering through the air, with ropes broken and masts split and fallen. And the ship itself lying in the trough of the sea and wrecked by the fury of the waves with the men shrieking and clinging to the fragments of the vessel. Make the clouds driven by the impetuosity of the wind and flung against the lofty mountain tops, and wreathed and torn like waves beating upon rocks; the air itself terrible from the deep darkness caused by the dust and fog and heavy clouds.', ref: 'Richter 606' },
              { q: 'To represent the deluge. The air was darkened by the heavy rain whose oblique descent driven aslant by the rush of the winds, flew in drifts through the air not otherwise than as we see dust, varied only by the straight lines of the heavy drops of falling water. But it was tinged with the colour of the fire kindled by the thunder-bolts by which the clouds were rent and shattered; and whose flashes revealed the broad waters of the inundated valleys, above which was seen the verdure of the bending tree tops. Neptune will be seen in the midst of the water with his trident, and let AEolus with his winds be shown entangling the trees floating uprooted, and whirling in the huge waves. The horizon and the whole hemisphere were obscure, but lurid from the flashes of the incessant lightning. Men and birds might be seen crowded on the tall trees which remained uncovered by the swelling waters, originators of the mountains which surround the great abysses.', ref: 'Richter 607' },
              { q: 'Of the deluge and how to represent it in a picture. Let the dark and gloomy air be seen buffeted by the rush of contrary winds and dense from the continued rain mingled with hail and bearing hither and thither an infinite number of branches torn from the trees and mixed with numberless leaves. All round may be seen venerable trees, uprooted and stripped by the fury of the winds; and fragments of mountains, already scoured bare by the torrents, falling into those torrents and choking their valleys till the swollen rivers overflow and submerge the wide lowlands and their inhabitants. Again, you might have seen on many of the hill-tops terrified animals of different kinds, collected together and subdued to tameness, in company with men and women who had fled there with their children. The waters which covered the fields, with their waves were in great part strewn with tables, bedsteads, boats and various other contrivances made from necessity and the fear of death, on which were men and women with their children amid sounds of lamentation and weeping, terrified by the fury of the winds which with their tempestuous violence rolled the waters under and over and about the bodies of the drowned. Nor was there any object lighter than the water which was not covered with a variety of animals which, having come to a truce, stood together in a frightened crowd, among them wolves, foxes, snakes and others, fleing from death. And all the waters dashing on their shores seemed to be battling them with the blows of drowned bodies, blows which killed those in whom any life remained. You might have seen assemblages of men who, with weapons in their hands, defended the small spots that remained to them against lions, wolves and beasts of prey who sought safety there. Ah! what dreadful noises were heard in the air rent by the fury of the thunder and the lightnings it flashed forth, which darted from the clouds dealing ruin and striking all that opposed its course. Ah! how many you might have seen closing their ears with their hands to shut out the tremendous sounds made in the darkened air by the raging of the winds mingling with the rain, the thunders of heaven and the fury of the thunder-bolts.', ref: 'Richter 608, its first part' },
              { q: 'Description of the deluge. Let there be first represented the summit of a rugged mountain with valleys surrounding its base, and on its sides let the surface of the soil be seen to slide, together with the small roots of the bushes, denuding great portions of the surrounding rocks. And descending ruinous from these precipices in its boisterous course, let it dash along and lay bare the twisted and gnarled roots of large trees overthrowing their roots upwards; and let the mountains, as they are scoured bare, discover the profound fissures made in them by ancient earthquakes. The base of the mountains may be in great part clothed and covered with ruins of shrubs, hurled down from the sides of their lofty peaks, which will be mixed with mud, roots, boughs of trees, with all sorts of leaves thrust in with the mud and earth and stones. And into the depth of some valley may have fallen the fragments of a mountain forming a shore to the swollen waters of its river; which, having already burst its banks, will rush on in monstrous waves; and the greatest will strike upon and destroy the walls of the cities and farmhouses in the valley. Then the ruins of the high buildings in these cities will throw up a great dust, rising up in shape like smoke or wreathed clouds against the falling rain; But the swollen waters will sweep round the pool which contains them striking in eddying whirlpools against the different obstacles, and leaping into the air in muddy foam; then, falling back, the beaten water will again be dashed into the air.', ref: 'Richter 609, its beginning' },
            ],
          } },
        ] },
        { id: 'kinds-life', view: 'hold', text: [
          { p: 'Sayings, set down between other things:' },
          { q: 'As a day well spent procures a happy sleep, so a life well employed procures a happy death.', ref: 'Richter 1173' },
          { q: 'The water you touch in a river is the last of that which has passed, and the first of that which is coming. Thus it is with time present.', ref: 'Richter 1174' },
          { q: 'Just as iron rusts unless it is used, and water putrifies or, in cold, turns to ice, so our intellect spoils unless it is kept in use.', ref: 'Richter 1177' },
          { deep: {
            title: 'Rules for a life',
            intro: 'Ten more, from the pages Richter gathered on how to spend a life.',
            passages: [
              { q: 'Every evil leaves behind a grief in our memory, except the supreme evil, that is death, which destroys this memory together with life.', ref: 'Richter 1164' },
              { q: 'O sleepers! what a thing is slumber! Sleep resembles death. Ah, why then dost thou not work in such wise as that after death thou mayst retain a resemblance to perfect life, when, during life, thou art in sleep so like to the hapless dead?', ref: 'Richter 1165' },
              { q: 'Avoid studies of which the result dies with the worker.', ref: 'Richter 1169' },
              { q: 'Men are in error when they lament the flight of time, accusing it of being too swift, and not perceiving that it is sufficient as it passes; but good memory, with which nature has endowed us, causes things long past to seem present.', ref: 'Richter 1170' },
              { q: 'Learning acquired in youth arrests the evil of old age; and if you understand that old age has wisdom for its food, you will so conduct yourself in youth that your old age will not lack for nourishment.', ref: 'Richter 1171' },
              { q: 'The acquisition of any knowledge is always of use to the intellect, because it may thus drive out useless things and retain the good. For nothing can be loved or hated unless it is first known.', ref: 'Richter 1172' },
              { q: 'Life if well spent, is long.', ref: 'Richter 1174' },
              { q: 'When Fortune comes, seize her in front with a sure hand, because behind she is bald.', ref: 'Richter 1177' },
              { q: 'The greatest deception men suffer is from their own opinions.', ref: 'Richter 1180' },
              { q: 'He who wishes to be rich in a day will be hanged in a year.', ref: 'Richter 1186' },
            ],
          } },
        ] },
        { id: 'kinds-time', view: 'hold', text: [
          { p: 'A lament, whole:' },
          { q: 'O Time! consumer of all things; O envious age! thou dost destroy all things and devour all things with the relentless teeth of years, little by little in a slow death. Helen, when she looked in her mirror, seeing the withered wrinkles made in her face by old age, wept and wondered why she had twice been carried away.', ref: 'Richter 1163' },
        ] },
        { id: 'kinds-moth', view: 'hold', text: [
          { p: 'A thought about longing:' },
          { q: 'Now you see that the hope and the desire of returning home and to one’s former state is like the moth to the light, and that the man who with constant longing awaits with joy each new spring time, each new summer, each new month and new year, deeming that the things he longs for are ever too late in coming, does not perceive that he is longing for his own destruction.', ref: 'Richter 1162' },
        ] },
        { id: 'kinds-errand', view: 'hold', text: [
          { p: 'And elsewhere, the shopping, for a journey:' },
          { q: 'Have two covered boxes made to be carried on mules, but bed-covers will be best; this makes three, of which you will leave one at Vinci. ... Buy handkerchiefs and towels,.... and shoes, 4 pairs of hose, a jerkin of... and skins, to make new ones.', ref: 'Richter 1379, shortened' },
          { p: 'On the same page three words make no sense until they are read backwards, as Richter found: the name of a man, "a Roma" and "a Napoli". To Rome, to Naples. He thought it was done for secrecy.' },
        ] },
        { id: 'kinds-prayer', view: 'hold', text: [
          { p: 'And a prayer, one line long:' },
          { q: 'Thou, O God, dost sell us all good things at the price of labour.', ref: 'Richter 1133' },
          { deep: {
            title: 'On the eye',
            intro: 'His introduction to perspective, which begins by saying the ancients cannot be trusted on it.',
            passages: [
              { q: 'Introduction to perspective, that is of the function of the eye. Behold here O reader! a thing concerning which we cannot trust our forefathers, the ancients, who tried to define what the Soul and Life are, which are beyond proof, whereas those things, which can at any time be clearly known and proved by experience, remained for many ages unknown or falsely understood. The eye, whose function we so certainly know by experience, has, down to my own time, been defined by an infinite number of authors as one thing; but I find, by experience, that it is quite another.', ref: 'Richter 21' },
              { q: 'Here [in the eye] forms, here colours, here the character of every part of the universe are concentrated to a point; and that point is so marvellous a thing ... Oh! marvellous, O stupendous Necessity, by thy laws thou dost compel every effect to be the direct result of its cause, by the shortest path. These [indeed] are miracles;... In so small a space it can be reproduced and rearranged in its whole expanse. Describe in your anatomy what proportion there is between the diameters of all the images in the eye and the distance from them of the crystalline lens.', ref: 'Richter 22' },
              { q: 'Of the 10 attributes of the eye, all concerned in painting. Painting is concerned with all the 10 attributes of sight; which are: Darkness, Light, Solidity and Colour, Form and Position, Distance and Propinquity, Motion and Rest. This little work of mine will be a tissue [of the studies] of these attributes, reminding the painter of the rules and methods by which he should use his art to imitate all the works of Nature which adorn the world.', ref: 'Richter 23' },
            ],
          } },
        ] },
      ],
    },
    {
      scene: 'survives', name: 'What survives',
      moments: [
        { id: 'survives', title: 'What survives', text: [
          { p: 'All of this is a remainder.' },
          { p: 'The Codex Atlanticus, in Milan: nearly 1,200 sheets.' },
          { p: 'The Royal Collection, at Windsor: about 600.' },
          { p: 'The Codex Arundel, in the British Library: 283 leaves.' },
          { p: 'These three are part of what is left. In a late note he spoke of "the hundred and twenty books composed by me". Richter warned that this is no proof that most of them are missing. How much is lost is not known.' },
        ] },
      ],
    },
    {
      scene: 'last', year: '1513', name: 'The last pages',
      moments: [
        { id: 'last-rome', title: 'The last pages', text: [
          { p: 'From 1513 to 1516 he lived mostly in Rome, in the Belvedere Courtyard of the Pope’s palace, received by the Pope’s brother, Giuliano de’ Medici. It did not go well. He dissected there too, until, the Royal Collection says, he was apparently accused of sacrilegious practices and stopped. In drafts of a letter to Giuliano he complained of "that German deceiver" who worked for him, and of another man:' },
          { q: 'This other hindered me in anatomy, blaming it before the Pope; and likewise at the hospital.', ref: 'Richter 1353' },
        ] },
        { id: 'last-france', year: '1516', text: [
          { p: 'In 1516 the King of France, Francis I, sent word that he was eagerly awaited. He was given the use of a manor house near the King’s castle at Amboise. His will calls him:' },
          { q: 'Messer Leonardo da Vinci painter to the King, at present staying at the place known as Cloux near Amboise.', ref: 'Richter 1566' },
        ] },
        { id: 'last-phrase', year: '1516', text: [
          { p: 'And the one this site is named for, from among his short notes:' },
          { q: 'Tell me if anything was ever done.', ref: 'Richter 1365' },
          { p: 'Once it goes differently:' },
          { q: 'Tell me if ever I did a thing which me ....', ref: 'Richter 1366' },
          { p: 'That one stops in the middle.' },
        ] },
        { id: 'words-verdict', year: '1516', title: 'The verdict', text: [
          { p: 'He wrote all his life and published none of it. What is left is not a book. It is a man thinking, with the pen still moving.' },
        ] },
      ],
    },
  ],
};
