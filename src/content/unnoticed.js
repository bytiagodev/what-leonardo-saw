// Chapter II. What goes unnoticed about him? docs/nine/08-chapters/2-unnoticed.md.
// A walk through his house and out of it: the boy, the festival the boy stole at, the jokes, the riddles, the lists,
// and the map that is a list carried out. Nearly all of it is his own words.
// Sources opened for this chapter (20 November 2026): Richter 703, 704, 1050, 1265 to 1313, 1332, 1350, 1384, 1448,
// 1458, with Richter's notes; Wikipedia, "Salaì" (wikiSalai: who the boy became, how long he stayed, the will);
// Wikipedia, "Leonardo da Vinci" (wikiLeonardo: floats and pageants for Sforza); the Royal Collection's page for the
// map of Imola, RCIN 912284 (rct912284, opened in a browser).
// Cut, because no opened page gives it: that the four words are "in the margin" (Richter prints them after a dash);
// that the prophecies were read aloud; a date for the Milan list ("ten years later" became "later"); who Caterina was
// beyond Richter's guess; which margin note of the map is the one about Bologna.

const L = (t) => t; // a line of his, as Richter prints it

export default {
  slug: 'unnoticed',
  paper: 'imola',
  lede: [
    'That the notebooks are a household as much as a laboratory. He kept accounts, lost his temper with a ten-year-old thief, wrote down jokes and riddles, and made a town map exact enough to walk by. The inventor on the posters has no room for any of it.',
    'None of it is famous. Together it shows the man better than the flying machines do.',
  ],
  scenes: [
    {
      scene: 'boy', year: '1490', name: 'His temper',
      moments: [
        { id: 'boy-arrives', title: 'His temper', text: [
          { p: 'On 22 July 1490 a boy of ten came to live in his house. Leonardo wrote down the date, and then kept writing.' },
          { q: 'Giacomo came to live with me on St. Mary Magdalen’s day, 1490, aged 10 years.', ref: 'Richter 1458' },
        ] },
        { id: 'boy-day-two', text: [
          { q: 'The second day I had two shirts cut out for him, a pair of hose, and a jerkin, and when I put aside some money to pay for these things he stole 4 lire the money out of the purse; and I could never make him confess, though I was quite certain of the fact.', ref: 'Richter 1458' },
        ] },
        { id: 'boy-four-words', text: [
          { q: 'Thief, liar, obstinate, glutton.', ref: 'Richter 1458' },
          { p: 'Four words, in the same entry, straight after the theft.' },
        ] },
        { id: 'boy-supper', text: [
          { q: 'The day after, I went to sup with Giacomo Andrea, and the said Giacomo supped for two and did mischief for four; for he brake 3 cruets, spilled the wine, and after this came to sup where I....', ref: 'Richter 1458' },
        ] },
        { id: 'boy-items', text: [
          { p: 'Then it becomes a list.' },
          { lines: [
            L('Item: on the 7th day of September he stole a silver point of the value of 22 soldi from Marco who was living with me, 4 lire this being of silver; and he took it from his studio, and when the said Marco had searched for it a long while he found it hidden in the said Giacomo’s box 4 lire.'),
            L('Item: on the 26th January following, I, being in the house of Messer Galeazzo da San Severino, was arranging the festival for his jousting, and certain footmen having undressed to try on some costumes of wild men for the said festival, Giacomo went to the purse of one of them which lay on the bed with other clothes, 2 lire 4 S, and took out such money as was in it.'),
            L('Item: when I was in the same house, Maestro Agostino da Pavia gave to me a Turkish hide to have 2 lire. a pair of short boots made of it; this Giacomo stole it of me within a month and sold it to a cobbler for 20 soldi, with which money, by his own confession, he bought anise comfits.'),
            L('Item: again, on the 2nd April, Giovan Antonio having left a silver point on a drawing of his, Giacomo stole it, and this was of the value of 24 soldi 1 lira 4 S.'),
          ], ref: 'Richter 1458. The sums are his, set beside the entries' },
        ] },
        { id: 'boy-account', text: [
          { p: 'And under the thefts, what the boy cost him in his first year.' },
          { q: 'A cloak, 2 lire, 6 shirts, 4 lire, 3 jerkins, 6 lire, 4 pairs of hose, 7 lire 8 soldi, 1 lined doublet, 5 lire, 24 pairs of shoes, 6 lire 5 soldi, A cap, 1 lira, laces, 1 lira.', ref: 'Richter 1458', lead: 'The first year:' },
          { p: 'Twenty-four pairs of shoes.' },
        ] },
        { id: 'boy-stayed', text: [
          { p: 'The boy is better known by his nickname, Salaì. He stayed in Leonardo’s household for more than twenty-five years, and Leonardo left him half of a vineyard in his will. Years after the thefts, it was Salaì he sent with his letters:' },
          { q: 'I am sending thither Salai, my pupil, who is the bearer of this.', ref: 'Richter 1350' },
          { deep: {
            title: 'Everything the boy stole',
            intro: 'The whole page, as Richter prints it. Richter thought it was more than a note for himself: a report, perhaps, meant for the boy’s father or guardian.',
            passages: [
              { q: 'Giacomo came to live with me on St. Mary Magdalen’s day, 1490, aged 10 years. The second day I had two shirts cut out for him, a pair of hose, and a jerkin, and when I put aside some money to pay for these things he stole 4 lire the money out of the purse; and I could never make him confess, though I was quite certain of the fact. Thief, liar, obstinate, glutton.', ref: 'Richter 1458' },
              { q: 'The day after, I went to sup with Giacomo Andrea, and the said Giacomo supped for two and did mischief for four; for he brake 3 cruets, spilled the wine, and after this came to sup where I....', ref: 'Richter 1458' },
              { q: 'Item: on the 7th day of September he stole a silver point of the value of 22 soldi from Marco who was living with me, 4 lire this being of silver; and he took it from his studio, and when the said Marco had searched for it a long while he found it hidden in the said Giacomo’s box 4 lire.', ref: 'Richter 1458' },
              { q: 'Item: on the 26th January following, I, being in the house of Messer Galeazzo da San Severino, was arranging the festival for his jousting, and certain footmen having undressed to try on some costumes of wild men for the said festival, Giacomo went to the purse of one of them which lay on the bed with other clothes, 2 lire 4 S, and took out such money as was in it.', ref: 'Richter 1458' },
              { q: 'Item: when I was in the same house, Maestro Agostino da Pavia gave to me a Turkish hide to have 2 lire. a pair of short boots made of it; this Giacomo stole it of me within a month and sold it to a cobbler for 20 soldi, with which money, by his own confession, he bought anise comfits.', ref: 'Richter 1458' },
              { q: 'Item: again, on the 2nd April, Giovan Antonio having left a silver point on a drawing of his, Giacomo stole it, and this was of the value of 24 soldi 1 lira 4 S.', ref: 'Richter 1458' },
              { q: 'The first year: A cloak, 2 lire, 6 shirts, 4 lire, 3 jerkins, 6 lire, 4 pairs of hose, 7 lire 8 soldi, 1 lined doublet, 5 lire, 24 pairs of shoes, 6 lire 5 soldi, A cap, 1 lira, laces, 1 lira.', ref: 'Richter 1458' },
            ],
          } },
        ] },
      ],
    },
    {
      scene: 'court', name: 'His jokes',
      moments: [
        { id: 'court-job', title: 'His jokes', text: [
          { p: 'The purse belonged to a footman trying on a wild man’s costume, because Leonardo was arranging a festival. That was part of the job. Among his work for the Duke of Milan was the preparation of floats and pageants for special occasions, and his notebooks keep traces of it: a note headed "A bird, for a comedy", beside a sketch Richter describes as a bird that seems to slide down a stretched string, and a recipe for a carnival dress.' },
          { q: 'To make a beautiful dress cut it in thin cloth and give it an odoriferous varnish, made of oil of turpentine and of varnish in grain, with a pierced stencil ...', ref: 'Richter 704', lead: 'A dress for the carnival:' },
          { p: 'Fables, jests and riddles fill pages of his notebooks too. One jest, whole:' },
        ] },
        { id: 'court-jest', text: [
          { q: 'A priest, making the rounds of his parish on Easter Eve, and sprinkling holy water in the houses as is customary, came to a painter’s room, where he sprinkled the water on some of his pictures. The painter turned round, somewhat angered, and asked him why this sprinkling had been bestowed on his pictures; then said the priest, that it was the custom and his duty to do so, and that he was doing good; and that he who did good might look for good in return, and, indeed, for better, since God had promised that every good deed that was done on earth should be rewarded a hundred-fold from above. Then the painter, waiting till he went out, went to an upper window and flung a large pail of water on the priest’s back, saying: "Here is the reward a hundred-fold from above, which you said would come from the good you had done me with your holy water, by which you have damaged my pictures."', ref: 'Richter 1280' },
        ] },
        { id: 'court-petrarch', text: [
          { p: 'One is about the poet Petrarch and his love of the laurel, the bay tree:' },
          { q: 'If Petrarch was so fond of bay, it was because it is of a good taste in sausages and with tunny; I cannot put any value on their foolery.', ref: 'Richter 1332' },
        ] },
        { id: 'court-fable', text: [
          { p: 'And a fable, whole:' },
          { q: 'An oyster being turned out together with other fish in the house of a fisherman near the sea, he entreated a rat to take him to the sea. The rat purposing to eat him bid him open; but as he bit him the oyster squeezed his head and closed; and the cat came and killed him.', ref: 'Richter 1265' },
          { p: 'It ends badly for the rat.' },
          { deep: {
            title: 'More of his jokes and fables',
            intro: 'Ten more, as Richter gives them.',
            passages: [
              { q: 'The thrushes rejoiced greatly at seeing a man take the owl and deprive her of liberty, tying her feet with strong bonds. But this owl was afterwards by means of bird-lime the cause of the thrushes losing not only their liberty, but their life. This is said for those countries which rejoice in seeing their governors lose their liberty, when by that means they themselves lose all succour, and remain in bondage in the power of their enemies, losing their liberty and often their life.', ref: 'Richter 1266' },
              { q: 'A dog, lying asleep on the fur of a sheep, one of his fleas, perceiving the odour of the greasy wool, judged that this must be a land of better living, and also more secure from the teeth and nails of the dog than where he fed on the dog; and without farther reflection he left the dog and went into the thick wool. There he began with great labour to try to pass among the roots of the hairs; but after much sweating had to give up the task as vain, because these hairs were so close that they almost touched each other, and there was no space where fleas could taste the skin. Hence, after much labour and fatigue, he began to wish to return to his dog, who however had already departed; so he was constrained after long repentance and bitter tears, to die of hunger.', ref: 'Richter 1267' },
              { q: 'The vain and wandering butterfly, not content with being able to fly at its ease through the air, overcome by the tempting flame of the candle, decided to fly into it; but its sportive impulse was the cause of a sudden fall, for its delicate wings were burnt in the flame. And the hapless butterfly having dropped, all scorched, at the foot of the candlestick, after much lamentation and repentance, dried the tears from its swimming eyes, and raising its face exclaimed: O false light! how many must thou have miserably deceived in the past, like me; or if I must indeed see light so near, ought I not to have known the sun from the false glare of dirty tallow?', ref: 'Richter 1268' },
              { q: 'A rat was besieged in his little dwelling by a weasel, which with unwearied vigilance awaited his surrender, while watching his imminent peril through a little hole. Meanwhile the cat came by and suddenly seized the weasel and forthwith devoured it. Then the rat offered up a sacrifice to Jove of some of his store of nuts, humbly thanking His providence, and came out of his hole to enjoy his lately lost liberty. But he was instantly deprived of it, together with his life, by the cruel claws and teeth of the lurking cat.', ref: 'Richter 1269' },
              { q: 'An ass having gone to sleep on the ice over a deep lake, his heat dissolved the ice and the ass awoke under water to his great grief, and was forthwith drowned.', ref: 'Richter 1270' },
              { q: 'A small patch of snow finding itself clinging to the top of a rock which was lying on the topmost height of a very high mountain and being left to its own imaginings, it began to reflect in this way, saying to itself: "Now, shall not I be thought vain and proud for having placed myself, such a small patch of snow, in so lofty a spot, and for allowing that so large a quantity of snow as I have seen here around me, should take a place lower than mine?" ... Thus, flinging itself down, it began to descend, hurrying from its high home on to the other snow; but the more it sought a low place the more its bulk increased, so that when at last its course was ended on a hill, it found itself no less in size than the hill which supported it; and it was the last of the snow which was destroyed that summer by the sun. This is said for those who, humbling themselves, become exalted.', ref: 'Richter 1274, shortened' },
              { q: 'An artizan often going to visit a great gentleman without any definite purpose, the gentleman asked him what he did this for. The other said that he came there to have a pleasure which his lordship could not have; since to him it was a satisfaction to see men greater than himself, as is the way with the populace; while the gentleman could only see men of less consequence than himself; and so lords and great men were deprived of that pleasure.', ref: 'Richter 1283' },
              { q: 'It was asked of a painter why, since he made such beautiful figures, which were but dead things, his children were so ugly; to which the painter replied that he made his pictures by day, and his children by night.', ref: 'Richter 1285' },
              { q: 'A sick man finding himself in articulo mortis heard a knock at the door, and asking one of his servants who was knocking, the servant went out, and answered that it was a woman calling herself Madonna Bona. Then the sick man lifting his arms to Heaven thanked God with a loud voice, and told the servants that they were to let her come in at once, so that he might see one good woman before he died, since in all his life he had never yet seen one.', ref: 'Richter 1290' },
              { q: 'A man was desired to rise from bed, because the sun was already risen. To which he replied: "If I had as far to go, and as much to do as he has, I should be risen by now; but having but a little way to go, I shall not rise yet."', ref: 'Richter 1291' },
            ],
          } },
        ] },
      ],
    },
    {
      scene: 'prophecy', name: 'Prophecies that are riddles',
      moments: [
        { id: 'prophecy-what', title: 'Prophecies that are riddles', text: [
          { p: 'One kind of joke he made his own. He wrote "prophecies": solemn predictions of terrible things, each with an ordinary answer.' },
        ] },
        { id: 'prophecy-five', text: [
          { riddles: [
            { q: 'Men will speak with each other from the most remote countries, and reply.', a: 'Of writing letters from one country to another.', ref: 'Richter 1296' },
            { q: 'Men will walk and not stir, they will talk to those who are not present, and hear those who do not speak.', a: 'Of dreaming.', ref: 'Richter 1295' },
            { q: 'The masters of estates will eat their own labourers.', a: 'Of oxen, which are eaten.', ref: 'Richter 1295' },
            { q: 'Huge bodies will be seen, devoid of life, carrying, in fierce haste, a multitude of men to the destruction of their lives.', a: 'Of ships which sink.', ref: 'Richter 1295' },
            { q: 'Shapes and figures of men and animals will be seen following these animals and men wherever they flee. And exactly as the one moves the other moves; but what seems so wonderful is the variety of height they assume.', a: 'Of a man’s shadow which moves with him.', ref: 'Richter 1295' },
          ] },
        ] },
        { id: 'prophecy-plan', text: [
          { p: 'He had a plan for them. On one sheet he set out how they should be arranged:' },
          { q: 'First, of things relating to animals; secondly, of irrational creatures; thirdly of plants; fourthly, of ceremonies; fifthly, of manners; sixthly, of cases or edicts or quarrels; seventhly, of cases that are impossible in nature [paradoxes], as, for instance, of those things which, the more is taken from them, the more they grow. And reserve the great matters till the end, and the small matters give at the beginning.', ref: 'Richter 1293', lead: 'The division of the prophecies:' },
        ] },
        { id: 'prophecy-telephone', text: [
          { p: 'Most people today read the first one and think of the telephone. He meant letters. People have been reading their own century into Leonardo ever since, which is how a painter who never finished a book came to be called the inventor of the modern world.' },
          { deep: {
            title: 'Twenty more prophecies',
            intro: 'Each with his own answer beneath it.',
            passages: [
              { q: 'There will be many which will increase in their destruction.', a: 'The ball of snow rolling over snow.', ref: 'Richter 1297' },
              { q: 'Human beings will be seen who will not understand each other’s speech.', a: 'A German with a Turk.', ref: 'Richter 1300' },
              { q: 'Feathers will raise men, as they do birds, towards heaven.', a: 'The letters which are written with quills.', ref: 'Richter 1301' },
              { q: 'The bones of the Dead will be seen to govern the fortunes of him who moves them.', a: 'Dice.', ref: 'Richter 1301' },
              { q: 'The wind passing through the skins of animals will make men dance.', a: 'The bag-pipe, which makes people dance.', ref: 'Richter 1302' },
              { q: 'Very often a thing that is itself broken is the occasion of much union.', a: 'The comb made of split cane which unites the threads of silk.', ref: 'Richter 1302' },
              { q: 'The skins of animals will rouse men from their silence with great outcries and curses.', a: 'Balls for playing games.', ref: 'Richter 1302' },
              { q: 'Alas! what do I see? The Saviour crucified anew.', a: 'Of sculpture.', ref: 'Richter 1303' },
              { q: 'I see Christ sold and crucified afresh, and his Saints suffering Martyrdom.', a: 'Of crucifixes which are sold.', ref: 'Richter 1305' },
              { q: 'Men will come into so wretched a plight that they will be glad that others will derive profit from their sufferings or from the loss of their real wealth, that is health.', a: 'Of physicians, who live by sickness.', ref: 'Richter 1305' },
              { q: 'Huge figures will appear in human shape, and the nearer you get to them, the more will their immense size diminish.', a: 'Of the shadow cast by a man at night with a light.', ref: 'Richter 1308' },
              { q: 'Serpents of great length will be seen at a great height in the air, fighting with birds.', a: 'Of snakes, carried by storks.', ref: 'Richter 1309' },
              { q: 'Creatures will come from underground which with their terrific noise will stun all who are near; and with their breath will kill men and destroy cities and castles.', a: 'Of great guns, which come out of a pit and a mould.', ref: 'Richter 1309' },
              { q: 'The high walls of great cities will be seen up side down in their ditches.', a: 'Of the reflection of walls of cities in the water of their ditches.', ref: 'Richter 1295' },
              { q: 'Oh! how foul a thing, that we should see the tongue of one animal in the guts of another.', a: 'Of the tongues of pigs and calves in sausage-skins.', ref: 'Richter 1295' },
              { q: 'The mire will be so great that men will walk on the trees of their country.', a: 'Of animals which walk on trees, wearing wooden shoes.', ref: 'Richter 1295' },
              { q: 'Flying creatures will give their very feathers to support men.', a: 'Of feather-beds.', ref: 'Richter 1295' },
              { q: 'Many a time will one man be seen as three and all three move together, and often the most real one quits him.', a: 'Of our shadow cast by the sun, and our reflection in the water at one and the same time.', ref: 'Richter 1295' },
              { q: 'Many persons puffing out a breath with too much haste, will thereby lose their sight, and soon after all consciousness.', a: 'Of putting out the light when going to bed.', ref: 'Richter 1295' },
              { q: 'Invisible money will procure the triumph of many who will spend it.', a: 'Of friars, who spending nothing but words, receive great gifts and bestow Paradise.', ref: 'Richter 1296' },
            ],
          } },
        ] },
      ],
    },
    {
      scene: 'list', name: 'Things he wanted to know',
      moments: [
        { id: 'list-what', title: 'Things he wanted to know', text: [
          { p: 'The jokes were for other people. The lists were for himself.' },
          { p: 'His notebooks are full of notes to himself. They are not plans for inventions. They are questions, and most have no use at all.' },
        ] },
        { id: 'list-woodpecker', text: [
          { q: 'Describe the tongue of the woodpecker and the jaw of the crocodile.', ref: 'Richter 819' },
        ] },
        { id: 'list-milan', text: [
          { lines: [
            'An algebra, which the Marliani have, written by their father',
            'The measurement of Milan and the suburbs',
            'A book, treating of Milan and its churches which is to be had at the last stationer’s on the way to Corduso',
            'Get the master of arithmetic to show you how to square a ....',
            'Get Messer Fazio to show you [the book] on proportion',
            'Memorandum: to ask Maestro Giovannino as to the mode in which the tower of Ferrara is walled without loopholes',
            'Ask Maestro Antonio how mortars are placed on bastions by day or by night',
            'Ask Benedetto Portinari how the people go on the ice in Flanders',
            'The measurement of the sun, promised me by Maestro Giovanni, the Frenchman',
            'Try to get Vitolone, which is in the library at Pavia',
          ], ref: 'Richter 1448, ten of its lines', lead: 'From one list, made in Milan:' },
        ] },
        { id: 'list-point', text: [
          { p: 'Seven of these ten lines name someone to ask or to borrow from. He did not know these things. He knew who to ask.' },
          { deep: {
            title: 'The whole Milan list',
            intro: 'As Richter prints it.',
            passages: [
              { lines: [
                'An algebra, which the Marliani have, written by their father,',
                'On the bone, by the Marliani,',
                'On the bone which penetrates, Gian Giacomo of Bellinzona, to draw out the nail with facility,',
                'The measurement of Boccalino,',
                'The measurement of Milan and the suburbs,',
                'A book, treating of Milan and its churches which is to be had at the last stationer’s on the way to Corduso,',
                'The measurement of the Corte Vecchia,',
                'The measurement of the Castle,',
                'Get the master of arithmetic to show you how to square a ....,',
                'Get Messer Fazio to show you [the book] on proportion,',
                'Get the Friar di Brera to show you [the book] de Ponderibus,',
                'Of the measurement of San Lorenzo,',
                'I lent certain groups to Fra Filippo de Brera,',
                'Memorandum: to ask Maestro Giovannino as to the mode in which the tower of Ferrara is walled without loopholes,',
                'Ask Maestro Antonio how mortars are placed on bastions by day or by night,',
                'Ask Benedetto Portinari how the people go on the ice in Flanders,',
                'On proportions by Alchino, with notes by Marliano, from Messer Fazio,',
                'The measurement of the sun, promised me by Maestro Giovanni, the Frenchman,',
                'The cross bow of Maestro Gianetto,',
                'The book by Giovanni Taverna that Messer Fazio,',
                'You will draw Milan,',
                'The measurement of the canal, locks and supports, and large boats; and the expense,',
                'Plan of Milan,',
                'Groups by Bramante,',
                'The book on celestial phenomena by Aristoteles, in Italian,',
                'Try to get Vitolone, which is in the library at Pavia and which treats of Mathematics,',
                'He had a master [learned] in waterworks and get him to explain the repairs and the costs, and a lock and a canal and a mill in the Lombard fashion.',
                'A grandson of Gian Angelo’s, the painter has a book on water which was his fathers.',
                'Paolino Scarpellino, called Assiolo has great knowledge of water works.',
              ], ref: 'Richter 1448' },
            ],
          } },
        ] },
        { id: 'list-caterina', year: '1493', text: [
          { lines: [
            'Caterina came on 16th day of July, 1493.',
            'Messer Mariolo’s Morel the Florentin, has a big horse with a fine neck and a beautiful head.',
            'The white stallion belonging to the falconer has fine hind quarters; it is behind the Comasina Gate.',
            'The big horse of Cermonino, of Signor Giulio.',
          ], ref: 'Richter 1384', lead: 'On another page, a woman arrives, and then some horses:' },
          { p: 'Who Caterina was, the page does not say. Richter thought she was probably his housekeeper.' },
        ] },
      ],
    },
    {
      scene: 'map', year: '1502', sheet: 'imola', name: 'A map you could still use',
      moments: [
        { id: 'map-whole', title: 'A map you could still use', view: 'whole', text: [
          { p: 'One line in that list reads "the measurement of Milan and the suburbs". Later, for another master, he measured a town.' },
          { p: 'The town of Imola, drawn in 1502, seen from directly above. Every street and block is there, the walls, the moat in blue, the fortress at the lower left, and the river bending past.' },
        ] },
        { id: 'map-borgia', view: 'hold', text: [
          { p: 'In August 1502 Cesare Borgia, the Pope’s son and commander of his troops, appointed him "General Architect and Engineer". Borgia stayed at Imola with his entourage that autumn, and the Royal Collection, which holds the map, thinks Leonardo made it then.' },
        ] },
        { id: 'map-town', view: { x: 2300, y: 1500, w: 1800, h: 1050 }, text: [
          { p: 'Maps of towns at that time were symbolic, with the churches drawn large because they mattered. This one is a measurement. He paced out the streets and took compass bearings, and drew the town as it would look from a height no one could reach.' },
        ] },
        { id: 'map-lines', view: { x: 2500, y: 1750, w: 1100, h: 900 }, marks: [{ id: 'hub', ring: { cx: 3040, cy: 2205, rx: 190, ry: 150, turn: -3 } }], text: [
          { p: 'The lines across the circle meet at the town’s central crossroads, ringed in chalk. He took his bearings from the tower of the town hall there. Where the lines reach the edge of the circle he wrote the names of the winds, eight points of the compass.' },
        ] },
        { id: 'map-fortress', view: { x: 1150, y: 2050, w: 1050, h: 850 }, marks: [{ id: 'fort', ring: { cx: 1672, cy: 2490, rx: 330, ry: 310, turn: -2 } }], text: [
          { p: 'His and Borgia’s real interest, the Royal Collection says, must have been the town’s defences: the walls, the moat, and the fortress, ringed here.' },
        ] },
        { id: 'map-note', view: 'whole', text: [
          { p: 'The small notes in the margins give directions and distances to other towns:' },
          { q: 'Imola, as regards Bologna, is five points from the West, towards the North West, at a distance of 20 miles.', ref: 'Richter 1050' },
        ] },
        { id: 'map-use', view: 'whole', text: [
          { p: 'The Royal Collection says it "may still be used to find one’s way around Imola today".' },
        ] },
        { id: 'unnoticed-verdict', title: 'The verdict', view: 'whole', text: [
          { p: 'None of this is on the posters. A man who priced a boy’s shoes, wrote jokes about sausages and measured a town street by street is harder to worship than a prophet, and easier to believe.' },
        ] },
      ],
    },
  ],
};
