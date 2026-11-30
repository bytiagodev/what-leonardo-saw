// Chapter III. Why did he leave so much unfinished? docs/nine/08-chapters/3-unfinished.md.
// Seven works in the order he began them, each ending on a finding in chalk; the verdict counts them; then what he
// said about it, and the witness of 1501 last, so the hinge follows it. Paintings are plates on the chapter's paper.
// Sources opened for this chapter (20 November 2026): Wikipedia, "Saint Jerome in the Wilderness" (wikiJerome),
// "Adoration of the Magi" (wikiAdoration), "Leonardo's horse" (wikiHorse), "The Last Supper" (wikiSupper), "Mona
// Lisa" (wikiMona), "The Battle of Anghiari" (wikiAnghiari); Cenacolo Vinciano, "Backstage" (cenacolo); the Royal
// Collection's article on his anatomy (rctAnatomy, at its new address) and its page for RCIN 919008 (rct919008), both
// opened in a browser; Richter 601 and 602, 720, 723, 797 to 801, 1340, 1344 to 1347, 1365, 1372, with Richter's notes.
// Cut or changed, because no opened page gives it: "paid to paint" (the Mona Lisa page says only that Vasari has him
// undertake it); "more than ten years" on the horse (dates given instead); "point ten of the letter: sculpture"
// (point ten is architecture; sculpture is an item after it); "he began to plan a book in 1489" (the Royal Collection
// says he obtained a skull in 1489, with the treatise as the aim); "he took it to France" (the King acquired it after
// his death); "Vasari painted over" Anghiari (the hall was rebuilt under Vasari and his frescoes are in its place);
// Richter 1347 as a fault seen "in someone else" (the same draft speaks of Leonardo himself, so it is replaced by 1346);
// "and he knew it" in the answer; "while he was at work on it" before his father's death (no month for the commission).

export default {
  slug: 'unfinished',
  paper: 'anatomy-treatise',
  lede: [
    'Mostly because of him. Seven works are followed here. Two were ruined because he would not paint a wall the tested way. Two he would not let go of. One was lost to a war, one he walked away from when he changed cities, and one nobody can explain. Four of the seven were his own doing.',
    'To see which is which, take them one at a time, in the order he began them.',
  ],
  scenes: [
    {
      scene: 'jerome', year: 'about 1480', plate: 'saint-jerome', name: 'Saint Jerome',
      moments: [
        { id: 'jerome-whole', title: 'About 1480: Saint Jerome', view: 'whole', text: [
          { p: 'To answer it we have to go back to Florence, before the letter.' },
          { p: 'Saint Jerome in the wilderness, dated anywhere from about 1480 to 1490. The saint kneels in a wilderness of rock, and the picture stops at the first layer of brown: the whole scene is laid in with one colour on the panel.' },
        ] },
        { id: 'jerome-head', view: { x: 640, y: 440, w: 900, h: 700 }, text: [
          { p: 'The head is the most finished part. The hollow cheek, the eye turned up, the cords of the neck are worked in light and shadow. The shoulder and the arm beside it are already paler and flatter, and below them the picture thins out.' },
        ] },
        { id: 'jerome-bare', view: { x: 900, y: 1900, w: 1000, h: 700 }, text: [
          { p: 'At his feet the ground is a brown wash with the rocks laid in as shapes, and nothing more. Why he stopped is not known.' },
        ] },
        { id: 'jerome-cut', view: 'whole', text: [
          { p: 'Later a dealer cut the panel into five pieces to take out the head, which he thought would sell for more on its own. The pieces were put back together in the nineteenth century, and the four straight cuts still show in infrared photographs.' },
          { finding: 'Not known.' },
        ] },
      ],
    },
    {
      scene: 'adoration', year: '1481', plate: 'adoration', name: 'The Adoration of the Magi',
      moments: [
        { id: 'adoration-whole', title: '1481: The Adoration of the Magi', view: 'whole', text: [
          { p: 'In 1481 he had a commission: an altarpiece for the Augustinian monks of San Donato in Scopeto, in Florence.' },
          { p: 'The Adoration of the Magi. He drew the whole scene onto the panel: the Virgin and Child at the centre, the kings kneeling, a crowd pressing in round them.' },
        ] },
        { id: 'adoration-drawn', view: { x: 2400, y: 650, w: 1250, h: 700 }, text: [
          { p: 'Behind the crowd, at the upper right, horsemen fight. They are there only as lines and shadow, with no colour at all.' },
        ] },
        { id: 'adoration-left', view: 'whole', text: [
          { p: 'He left for Milan the following year. The underdrawing is all that is his: a survey of the panel concluded that none of the paint on it today was put there by him. The commission passed to another painter, Filippino Lippi, who finished an Adoration of his own in 1496.' },
          { finding: 'He left.' },
          { p: 'That was the letter to the Duke.' },
        ] },
      ],
    },
    {
      scene: 'horse', year: '1482', sheet: 'sforza-horse', name: 'The Sforza horse',
      moments: [
        { id: 'horse-study', title: '1482: The Sforza horse', view: { x: 275, y: 90, w: 2370, h: 1300 }, text: [
          { q: 'Again, the bronze horse may be taken in hand, which is to be to the immortal glory and eternal honour of the prince your father of happy memory, and of the illustrious house of Sforza.', ref: 'Richter 1340', lead: 'In the letter to the Duke, after the ten points, he had offered this:' },
          { p: 'A study for the monument, on blue paper. The horse itself no longer exists.' },
        ] },
        { id: 'horse-model', view: { x: 275, y: 0, w: 2370, h: 1000 }, marks: [{ id: 'rider', ring: { cx: 1660, cy: 520, rx: 270, ry: 400, turn: -8 } }], text: [
          { p: 'The Duke wanted a bronze horse in memory of his father, Francesco Sforza, and he gave Leonardo the commission in 1482. Eight years later one of his notes says:' },
          { q: 'On the 23rd of April 1490 I began this book, and recommenced the horse.', ref: 'Richter 720' },
          { p: 'By November 1493 a full-size model of the horse in clay, without the rider ringed on this study, was on show at a Sforza wedding, and in December he wrote that he was ready to begin the casting.' },
        ] },
        { id: 'horse-war', view: 'hold', text: [
          { p: 'Then war came. In November 1494 the Duke gave the seventy tons of bronze collected for it to his father-in-law, to make cannon. In 1499 French soldiers invading Milan used the clay model as a target for their arrows.' },
        ] },
        { id: 'horse-words', view: 'hold', text: [
          { q: 'Of the horse I will say nothing because I know the times.', ref: 'Richter 723', lead: 'In a rough draft of a letter to the Duke he wrote:' },
          { finding: 'Not his doing.' },
          { deep: {
            title: 'The letter that mentions the horse',
            intro: 'Two drafts to the Duke, both about money. The paper of the second is torn down the middle, and about half of each line remains, so it is printed here as Richter prints it, with the gaps.',
            passages: [
              { lines: [
                'And if any other comission is given me by any ... of the reward of my service. Because I am not [able] to be ... things assigned because meanwhile they have ... to them ... ... which they well may settle rather than I ... not my art which I wish to change and ... given some clothing if I dare a sum ...',
                'My Lord, I knowing your Excellency’s mind to be occupied ... to remind your Lordship of my small matters and the arts put to silence that my silence might be the cause of making your Lordship scorn ... my life in your service. I hold myself ever in readiness to obey ...',
                'Of the horse I will say nothing because I know the times [are bad] to your Lordship how I had still to receive two years’ salary of the ... with the two skilled workmen who are constantly in my pay and at my cost that at last I found myself advanced the said sum about 15 lire ... works of fame by which I could show to those who shall see it that I have been everywhere, but I do not know where I could bestow my work [more] ...',
                'I, having been working to gain my living ...',
                'I not having been informed what it is, I find myself ...',
                'remember the commission to paint the rooms ...',
                'I conveyed to your Lordship only requesting you ...',
              ], ref: 'Richter 1345' },
              { q: 'I am greatly vexed to be in necessity, but I still more regret that this should be the cause of the hindrance of my wish which is always disposed to obey your Excellency. Perhaps your Excellency did not give further orders to Messer Gualtieri, believing that I had money enough. I am greatly annoyed that you should have found me in necessity, and that my having to earn my living should have hindered me ... It vexes me greatly that having to earn my living has forced me to interrupt the work and to attend to small matters, instead of following up the work which your Lordship entrusted to me. But I hope in a short time to have earned so much that I may carry it out quietly to the satisfaction of your Excellency, to whom I commend myself; and if your Lordship thought that I had money, your Lordship was deceived. I had to feed 6 men for 56 months, and have had 50 ducats.', ref: 'Richter 1344' },
            ],
          } },
        ] },
      ],
    },
    {
      scene: 'book', year: 'about 1510', sheet: 'anatomy-treatise', name: 'The book on anatomy',
      moments: [
        { id: 'book-start', year: '1489', title: '1489: The book on anatomy', view: 'whole', text: [
          { p: 'In the same years as the horse he began a work of his own. In 1489 he got hold of a human skull, cut it in sections, and recorded what he found in a small notebook. The aim, the Royal Collection says, was an illustrated treatise on anatomy.' },
          { p: 'Around 1490 the studies lapsed, and the notebook stayed mostly empty for almost twenty years.' },
        ] },
        { id: 'book-sheet', view: 'whole', text: [
          { p: 'Then he came back to it. This sheet is from about 1510, more than twenty years after the skull: the muscles of the shoulder, arm and neck, seen from several sides.' },
        ] },
        { id: 'book-front', view: { x: 1040, y: 830, w: 500, h: 420 }, phone: { x: 990, y: 760, w: 577, h: 580 }, marks: [{ id: 'arm-front', ring: { cx: 1290, cy: 1070, rx: 240, ry: 195, turn: -3 } }], text: [
          { p: 'Read the four arms from the right. The first is the shoulder and arm seen from the front.' },
        ] },
        { id: 'book-round', view: { x: 340, y: 790, w: 880, h: 430 }, phone: { x: 690, y: 760, w: 560, h: 580 }, marks: [{ id: 'arm-third', ring: { cx: 963, cy: 1060, rx: 230, ry: 195, turn: 2 } }], text: [
          { p: 'In each drawing to the left of it, the same shoulder has turned a little further away.' },
        ] },
        { id: 'book-back', view: { x: 0, y: 790, w: 420, h: 430 }, phone: { x: 0, y: 760, w: 480, h: 580 }, marks: [{ id: 'arm-back', ring: { cx: 200, cy: 1060, rx: 195, ry: 195, turn: -2 } }], text: [
          { p: 'This page and another, the Royal Collection says, make one sequence of eight drawings, turning the shoulder and arm from the front all the way round to the back.' },
          { q: 'the same limb will be shown to you in a side view or from behind, exactly as if you had that same limb in your hand and were turning it from side to side until you had acquired a full comprehension of all you wished to know.', ref: 'Richter 798', lead: 'In his notes on how the book should be ordered, he wrote:' },
        ] },
        { id: 'book-star', view: { x: 1120, y: 1700, w: 447, h: 420 }, marks: [{ id: 'star', ring: { cx: 1308, cy: 1868, rx: 150, ry: 135, turn: -3 } }], text: [
          { p: 'In the corner he drew a small star, ringed here, with a note under it. The Royal Collection reads them as his plan to show the arm all the way round, from eight sides.' },
        ] },
        { id: 'book-plan', view: 'whole', text: [
          { p: 'And the book was to hold far more than arms. His plan for it begins:' },
          { q: 'This work must begin with the conception of man, and describe the nature of the womb and how the foetus lives in it, up to what stage it resides there, and in what way it quickens into life and feeds.', ref: 'Richter 797', lead: 'Of the order of the book:' },
          { p: 'From there it runs through the child, the grown man and woman, the veins, muscles and bones, laughter and weeping, movement, the eye and the senses.' },
          { deep: {
            title: 'His plan for the book',
            intro: 'Richter groups these as his plans for arranging the material. None is dated in Richter.',
            passages: [
              { q: 'Of the order of the book. This work must begin with the conception of man, and describe the nature of the womb and how the foetus lives in it, up to what stage it resides there, and in what way it quickens into life and feeds. Also its growth and what interval there is between one stage of growth and another. What it is that forces it out from the body of the mother, and for what reasons it sometimes comes out of the mother’s womb before the due time. Then I will describe which are the members, which, after the boy is born, grow more than the others, and determine the proportions of a boy of one year. Then describe the fully grown man and woman, with their proportions, and the nature of their complexions, colour, and physiognomy. Then how they are composed of veins, tendons, muscles and bones. This I shall do at the end of the book. Then, in four drawings, represent four universal conditions of men. That is, Mirth, with various acts of laughter, and describe the cause of laughter. Weeping in various aspects with its causes. Contention, with various acts of killing; flight, fear, ferocity, boldness, murder and every thing pertaining to such cases. Then represent Labour, with pulling, thrusting, carrying, stopping, supporting and such like things. Further I would describe attitudes and movements. Then perspective, concerning the functions and effects of the eye; and of hearing (here I will speak of music), and treat of the other senses. And then describe the nature of the senses. This mechanism of man we will demonstrate in ... figures; of which the three first will show the ramification of the bones; that is: first one to show their height and position and shape: the second will be seen in profile and will show the depth of the whole and of the parts, and their position. The third figure will be a demonstration of the bones of the backparts. Then I will make three other figures from the same point of view, with the bones sawn across, in which will be shown their thickness and hollowness. Three other figures of the bones complete, and of the nerves which rise from the nape of the neck, and in what limbs they ramify. And three others of the bones and veins, and where they ramify. Then three figures with the muscles and three with the skin, and their proper proportions; and three of woman, to illustrate the womb and the menstrual veins which go to the breasts.', ref: 'Richter 797' },
              { q: 'The order of the book. This depicting of mine of the human body will be as clear to you as if you had the natural man before you; and the reason is that if you wish thoroughly to know the parts of man, anatomically, you, or your eye, require to see it from different aspects, considering it from below and from above and from its sides, turning it about and seeking the origin of each member; and in this way the natural anatomy is sufficient for your comprehension. But you must understand that this amount of knowledge will not continue to satisfy you; seeing the very great confusion that must result from the combination of tissues, with veins, arteries, nerves, sinews, muscles, bones, and blood which, of itself, tinges every part the same colour. And the veins, which discharge this blood, are not discerned by reason of their smallness. Moreover integrity of the tissues, in the process of the investigating the parts within them, is inevitably destroyed, and their transparent substance being tinged with blood does not allow you to recognise the parts covered by them, from the similarity of their blood-stained hue; and you cannot know everything of the one without confusing and destroying the other. Hence, some further anatomy drawings become necessary. Of which you want three to give full knowledge of the veins and arteries, everything else being destroyed with the greatest care. And three others to display the tissues; and three for the sinews and muscles and ligaments; and three for the bones and cartilages; and three for the anatomy of the bones, which have to be sawn to show which are hollow and which are not, which have marrow and which are spongy, and which are thick from the outside inwards, and which are thin. And some are extremely thin in some parts and thick in others, and in some parts hollow or filled up with bone, or full of marrow, or spongy. And all these conditions are sometimes found in one and the same bone, and in some bones none of them. And three you must have for the woman, in which there is much that is mysterious by reason of the womb and the foetus. Therefore by my drawings every part will be known to you, and all by means of demonstrations from three different points of view of each part; for when you have seen a limb from the front, with any muscles, sinews, or veins which take their rise from the opposite side, the same limb will be shown to you in a side view or from behind, exactly as if you had that same limb in your hand and were turning it from side to side until you had acquired a full comprehension of all you wished to know. In the same way there will be put before you three or four demonstrations of each limb, from various points of view, so that you will be left with a true and complete knowledge of all you wish to learn of the human figure. Thus, in twelve entire figures, you will have set before you the cosmography of this lesser world on the same plan as, before me, was adopted by Ptolemy in his cosmography; and so I will afterwards divide them into limbs as he divided the whole world into provinces; then I will speak of the function of each part in every direction, putting before your eyes a description of the whole form and substance of man, as regards his movements from place to place, by means of his different parts. And thus, if it please our great Author, I may demonstrate the nature of men, and their customs in the way I describe his figure.', ref: 'Richter 798, its last paragraph left out' },
              { q: 'The arrangement of anatomy. First draw the bones, let us say, of the arm, and put in the motor muscle from the shoulder to the elbow with all its lines. Then proceed in the same way from the elbow to the wrist. Then from the wrist to the hand and from the hand to the fingers. And in the arm you will put the motors of the fingers which open, and these you will show separately in their demonstration. In the second demonstration you will clothe these muscles with the secondary motors of the fingers and so proceed by degrees to avoid confusion. But first lay on the bones those muscles which lie close to the said bones, without confusion of other muscles; and with these you may put the nerves and veins which supply their nourishment, after having first drawn the tree of veins and nerves over the simple bones.', ref: 'Richter 799' },
              { q: 'Begin the anatomy at the head and finish at the sole of the foot.', ref: 'Richter 800' },
              { q: '3 men complete, 3 with bones and nerves, 3 with the bones only. Here we have 12 demonstrations of entire figures.', ref: 'Richter 801' },
            ],
          } },
        ] },
        { id: 'book-never', view: 'whole', text: [
          { p: 'It was never finished. At his death the notes were still among his private papers, unpublished, and they were not published until the late 1800s. The Royal Collection gives three reasons: "his perfectionism, his difficulties in reconciling his observations with traditional beliefs, and simple bad luck".' },
          { p: 'And it names a moment. In 1511, staying at the country villa of his assistant Francesco Melzi, he had a calm spell "during which he could have written up his earlier research for publication, but instead he was occupied with a variety of new interests".' },
          { finding: 'His doing: he would not let go.' },
          { p: 'One of the three reasons is bad luck. It is counted as his because the other two are his, and so was 1511.' },
        ] },
      ],
    },
    {
      scene: 'supper', year: 'about 1495', plate: 'last-supper', name: 'The Last Supper',
      moments: [
        { id: 'supper-whole', title: 'About 1495: The Last Supper', view: 'whole', text: [
          { p: 'In Milan he did finish a large painting, and it began to decay while he was still alive.' },
          { p: 'The Last Supper, on the wall of the refectory of Santa Maria delle Grazie, worked on from about 1495 to 1498. What can be seen today is what is left.' },
          { p: 'This one he finished.' },
        ] },
        { id: 'supper-how', view: 'hold', text: [
          { p: 'But he did not paint it in fresco, the tested way of painting on a wall. A fresco is painted onto damp plaster, a portion at a time, fast, and once the plaster dries nothing can be changed. The museum that looks after the painting calls that "poorly suited to Leonardo’s slow and meticulous approach".' },
          { p: 'So he painted on the dry wall, in tempera, as he would have on a wooden panel, working slowly over the whole surface and changing what he had done. It made the painting "much more vulnerable and fragile than fresco".' },
        ] },
        { id: 'supper-loss', view: { x: 150, y: 2380, w: 1900, h: 520 }, phone: { x: 150, y: 2420, w: 700, h: 450 }, text: [
          { p: 'In 1517, while he was still alive, a visiting canon wrote that it "is beginning to decay". In 1568 Vasari could make out nothing more than "a glowing stain".' },
          { finding: 'His doing: a technique that was not tested.' },
        ] },
      ],
    },
    {
      scene: 'lisa', year: '1503', plate: 'mona-lisa', name: 'The Mona Lisa',
      moments: [
        { id: 'lisa-whole', title: '1503: The Mona Lisa', view: 'whole', text: [
          { p: 'Back in Florence he began a portrait of a merchant’s wife, and kept it.' },
          { p: 'Lisa del Giocondo. Vasari says Leonardo undertook to paint her portrait for her husband, Francesco del Giocondo, and in October 1503 a note records him at work on it. He never gave it to the family.' },
        ] },
        { id: 'lisa-face', view: { x: 2800, y: 1600, w: 1900, h: 2200 }, text: [
          { p: 'It was believed to have been painted between 1503 and 1506. He may have gone on working on it as late as 1517.' },
        ] },
        { id: 'lisa-land', view: { x: 0, y: 2300, w: 7854, h: 2500 }, phone: { x: 0, y: 2300, w: 7854, h: 2500 }, text: [
          { p: 'Behind her the land goes back to icy mountains, winding paths and a distant bridge, with hardly a sign of people. Look from one side of her to the other: the water on the left lies lower than the water on the right, and the two never meet behind her.' },
        ] },
        { id: 'lisa-job', view: 'whole', text: [
          { p: 'After his death in 1519 the King of France acquired it. Judged as a job done for a client, it was never finished.' },
          { finding: 'His doing: he would not let go.' },
        ] },
      ],
    },
    {
      scene: 'anghiari', year: '1503', sheet: 'anghiari-study', name: 'The Battle of Anghiari',
      moments: [
        { id: 'anghiari-study', title: '1503: The Battle of Anghiari', view: 'whole', text: [
          { p: 'The same year the city gave him a wall, and he made the mistake of Milan again.' },
          { p: 'A mural for the council chamber of the Palazzo della Signoria in Florence, to show a Florentine victory. This is a study for it, in chalk. The painting itself no longer exists.' },
        ] },
        { id: 'anghiari-head', view: { x: 1050, y: 1350, w: 1700, h: 1750 }, phone: { x: 950, y: 1900, w: 1300, h: 1300 }, marks: [{ id: 'mouth', ring: { cx: 1560, cy: 2610, rx: 400, ry: 330, turn: -4 } }], text: [
          { p: 'It was to show a cavalry skirmish, men and horses in violent combat, with figures over life size. This is one of the heads: the mouth open as wide as it will go, the brow dragged down over the eyes, the nose wrinkled up to meet it. Beside him a second man, in profile, scowls back.' },
        ] },
        { id: 'anghiari-battle', view: 'hold', text: [
          { p: 'Among his notes on painting is a passage on how to paint a battle. Richter does not date it, so it cannot be tied to this wall. Of the beaten, it says:' },
          { q: 'You must make the conquered and beaten pale, their brows raised and knit, and the skin above their brows furrowed with pain, the sides of the nose with wrinkles going in an arch from the nostrils to the eyes, and make the nostrils drawn up, which is the cause of the lines of which I speak, and the lips arched upwards and discovering the upper teeth; and the teeth apart as with crying out and lamentation.', ref: 'Richter 602' },
          { deep: {
            title: 'How he said a battle should be painted',
            intro: 'The whole passage. The wall is lost, and the passage is not known to be about it; but it is what he thought a battle should look like.',
            passages: [
              { q: 'Of the way of representing a battle. First you must represent the smoke of artillery mingling in the air with the dust and tossed up by the movement of horses and the combatants. And this mixture you must express thus: The dust, being a thing of earth, has weight; and although from its fineness it is easily tossed up and mingles with the air, it nevertheless readily falls again. It is the finest part that rises highest; hence that part will be least seen and will look almost of the same colour as the air. The higher the smoke mixed with the dust-laden air rises towards a certain level, the more it will look like a dark cloud; and it will be seen that at the top, where the smoke is more separate from the dust, the smoke will assume a bluish tinge and the dust will tend to its colour. This mixture of air, smoke and dust will look much lighter on the side whence the light comes than on the opposite side. The more the combatants are in this turmoil the less will they be seen, and the less contrast will there be in their lights and shadows. Their faces and figures and their appearance, and the musketeers as well as those near them you must make of a glowing red. And this glow will diminish in proportion as it is remote from its cause. The figures which are between you and the light, if they be at a distance, will appear dark on a light background, and the lower part of their legs near the ground will be least visible, because there the dust is coarsest and densest. And if you introduce horses galloping outside the crowd, make the little clouds of dust distant from each other in proportion to the strides made by the horses; and the clouds which are furthest removed from the horses, should be least visible; make them high and spreading and thin, and the nearer ones will be more conspicuous and smaller and denser. The air must be full of arrows in every direction, some shooting upwards, some falling, some flying level. The balls from the guns must have a train of smoke following their flight. The figures in the foreground you must make with dust on the hair and eyebrows and on other flat places likely to retain it. The conquerors you will make rushing onwards with their hair and other light things flying on the wind, with their brows bent down,', ref: 'Richter 601' },
              { q: 'and with the opposite limbs thrust forward; that is where a man puts forward the right foot the left arm must be advanced. And if you make any one fallen, you must show the place where he has slipped and been dragged along the dust into blood stained mire; and in the half-liquid earth arround show the print of the tramping of men and horses who have passed that way. Make also a horse dragging the dead body of his master, and leaving behind him, in the dust and mud, the track where the body was dragged along. You must make the conquered and beaten pale, their brows raised and knit, and the skin above their brows furrowed with pain, the sides of the nose with wrinkles going in an arch from the nostrils to the eyes, and make the nostrils drawn up, which is the cause of the lines of which I speak, and the lips arched upwards and discovering the upper teeth; and the teeth apart as with crying out and lamentation. And make some one shielding his terrified eyes with one hand, the palm towards the enemy, while the other rests on the ground to support his half raised body. Others represent shouting with their mouths open, and running away. You must scatter arms of all sorts among the feet of the combatants, as broken shields, lances, broken swords and other such objects. And you must make the dead partly or entirely covered with dust, which is changed into crimson mire where it has mingled with the flowing blood whose colour shows it issuing in a sinuous stream from the corpse. Others must be represented in the agonies of death grinding their teeth, rolling their eyes, with their fists clenched against their bodies and their legs contorted. Some might be shown disarmed and beaten down by the enemy, turning upon the foe, with teeth and nails, to take an inhuman and bitter revenge. You might see some riderless horse rushing among the enemy, with his mane flying in the wind, and doing no little mischief with his heels. Some maimed warrior may be seen fallen to the earth, covering himself with his shield, while the enemy, bending over him, tries to deal him a deathstroke. There again might be seen a number of men fallen in a heap over a dead horse. You would see some of the victors leaving the fight and issuing from the crowd, rubbing their eyes and cheeks with both hands to clean them of the dirt made by their watering eyes smarting from the dust and smoke. The reserves may be seen standing, hopeful but cautious; with watchful eyes, shading them with their hands and gazing through the dense and murky confusion, attentive to the commands of their captain. The captain himself, his staff raised, hurries towards these auxiliaries, pointing to the spot where they are most needed. And there may be a river into which horses are galloping, churning up the water all round them into turbulent waves of foam and water, tossed into the air and among the legs and bodies of the horses. And there must not be a level spot that is not trampled with gore.', ref: 'Richter 602' },
            ],
          } },
        ] },
        { id: 'anghiari-wall', view: 'hold', text: [
          { p: 'Again he would not use fresco. He wanted oil colours on the wall, over a thick undercoat, and once the colours were on, the paint began to run. He hung charcoal braziers close to it to dry it. The lower part held; the upper part did not dry fast enough, and the colours ran together. He left the work unfinished in 1505.' },
          { p: 'Fifty years later the hall was rebuilt under Vasari, and Vasari’s own frescoes of 1563 to 1565 are where it was.' },
        ] },
        { id: 'anghiari-father', year: '1504', view: 'hold', text: [
          { q: 'On the 9th of July 1504, Wednesday, at seven o’clock, died Ser Piero da Vinci, notary at the Palazzo del Podestà, my father, at seven o’clock, being eighty years old, leaving behind ten sons and two daughters.', ref: 'Richter 1372', lead: 'In the middle of it, in July 1504, he wrote this:' },
          { finding: 'His doing: a technique that was not tested.' },
        ] },
      ],
    },
    {
      scene: 'count', name: 'The count',
      moments: [
        { id: 'unfinished-verdict', title: 'The verdict', text: [
          { p: 'Count them. The war took the horse. Nobody knows about the Jerome. He left the Adoration behind when he left Florence. The other four are his: twice he would not paint a wall the way walls are painted, and twice he would not say a thing was done. The same care that made the pictures is what stopped them.' },
        ] },
      ],
    },
    {
      scene: 'said', name: 'What he said about it himself',
      moments: [
        { id: 'said-money', title: 'What he said about it himself', text: [
          { p: 'When he wrote about a delay, he blamed money. In a draft of a letter to a patron:' },
          { q: 'It vexes me greatly that having to earn my living has forced me to interrupt the work and to attend to small matters, instead of following up the work which your Lordship entrusted to me.', ref: 'Richter 1344' },
        ] },
        { id: 'said-self', text: [
          { p: 'Yet of the horse he wrote this. It is from a letter he drafted to the building commissioners of Piacenza, who were about to order great works in bronze. Richter thought he meant a patron to sign it, since in it he is "Leonardo the Florentine":' },
          { q: 'There is no capable man, and you may believe me, except Leonardo the Florentine, who is making the equestrian statue in bronze of the Duke Francesco and who has no need to bring himself into notice, because he has work for all his life time; and I doubt, whether being so great a work, he will ever finish it.', ref: 'Richter 1346' },
        ] },
        { id: 'said-legend', title: 'A legend', text: [
          { p: 'There is a famous story that on his deathbed he said he had offended God and mankind by not working at his art as he should have. It comes from Vasari, who wrote it decades later and was not there. Richter, who edited the notebooks, called the scene "demonstrably fictitious". It is a legend, and this site treats it as one.' },
        ] },
        { id: 'said-phrase', text: [
          { p: 'What he did write, among his short notes, was a question.' },
          { q: 'Tell me if anything was ever done.', ref: 'Richter 1365' },
        ] },
      ],
    },
    {
      scene: 'witness', year: '1501', name: 'A witness',
      moments: [
        { id: 'witness', title: '1501: a witness', text: [
          { p: 'In 1501 a friar, Fra Pietro da Novellara, wrote about him to Isabella d’Este, who wanted a painting from him. He reported that Leonardo’s "mathematical studies have so estranged him from painting that he cannot endure to use a brush".' },
        ] },
      ],
    },
  ],
};
