// Chapter I. Did his inventions help build the things we use today? docs/nine/08-chapters/1-inventions.md.
// The thread is his letter to the Duke of Milan (Richter 1340): read first, then each machine is brought in by the
// promise in the letter that it answers, where there is one.
// Sources opened for this chapter (20 November 2026): Richter 1, 1122 to 1126, 1340 with Richter's note, 1428 with his
// note; the British Museum's entry for 1860,0616.99 (bm186006169: date, description, and its English for the three
// notes on the sheet); Wikipedia, "Leonardo's fighting vehicle" (wikiVehicle) and "Leonardo's aerial screw"
// (wikiScrew). Everything else is kept from the third script and sourced as it was.
// Not used, because no opened page gives it: the size of Manuscript L; any claim that no demonstration was ever asked
// for; Wikipedia's "four strong men" at two cranks (his own note on the sheet says eight men).

// His note beside each machine on the vehicle sheet, in the British Museum's English. Blocks measured on the grid.
const BM = 'His note, as the British Museum translates it';
const vehicleHands = [
  { id: 'chariot', x: 450, y: 680, w: 1300, h: 82, ref: BM, lead: 'Under the chariot', en: 'when this travels through your men, you will wish to raise the shafts of the scythes, so that you will not injure anyone on your side' },
  { id: 'inside', x: 230, y: 985, w: 580, h: 52, ref: BM, lead: 'Above the open vehicle', en: 'the way the car is arranged within' },
  { id: 'crew', x: 130, y: 1400, w: 700, h: 82, ref: BM, lead: 'Under the open vehicle', en: 'eight men operate it, and the same men turn the car and pursue the enemy' },
  { id: 'ranks', x: 1280, y: 1385, w: 660, h: 90, ref: BM, lead: 'Under the closed vehicle', en: 'this is good for breaking the ranks, but you will want to follow it up' },
];

export default {
  slug: 'inventions',
  paper: 'armoured-vehicle',
  lede: [
    'Almost none of them did. Some of his machines would have worked and some never could, but that is not why. He finished none of the books he planned, his notebooks were scattered after 1570, and the helicopter, the parachute and the diving suit were invented again, centuries later, by people who had never seen his pages.',
    'To see what the machines were, read them where he drew them. First the letter that offered them; then six of his sheets, with what he wrote on them.',
  ],
  scenes: [
    {
      scene: 'letter', year: 'about 1482', name: 'A job application',
      moments: [
        { id: 'letter-who', title: 'A job application', view: 'whole', text: [
          { p: 'About 1482 he drafted a letter to Ludovico Sforza, the ruler of Milan, asking for work. He was about thirty. The letter barely mentions painting. It lists ten things he can do, and nine of them are for war.' },
        ] },
        { id: 'letter-open', view: 'whole', text: [
          { q: 'Most illustrious Lord, Having now sufficiently considered the specimens of all those who proclaim themselves skilled contrivers of instruments of war, and that the invention and operation of the said instruments are nothing different to those in common use: I shall endeavour, without prejudice to any one else, to explain myself to your Excellency showing your Lordship my secrets.', ref: 'Richter 1340', lead: 'It opens:' },
        ] },
        { id: 'letter-ten', view: 'whole', text: [
          { points: [
            ['1', 'I have a sort of extremely light and strong bridges'],
            ['2', 'I know how, when a place is besieged, to take the water out of the trenches'],
            ['3', 'I have methods for destroying every rock or other fortress'],
            ['4', 'I have kinds of mortars; most convenient and easy to carry'],
            ['5', 'I have means by secret and tortuous mines and ways'],
            ['6', 'I will make covered chariots, safe and unattackable'],
            ['7', 'In case of need I will make big guns, mortars and light ordnance'],
            ['8', 'I would contrive catapults, mangonels, trabocchi and other machines of marvellous efficacy'],
            ['9', 'And when the fight should be at sea I have kinds of many machines'],
            ['10', 'In time of peace I believe I can give perfect satisfaction and to the equal of any other in architecture'],
          ], ref: 'Richter 1340, each point cut to its first words', lead: 'The ten points:' },
          { p: 'Painting comes only after all that, in one line: he can paint "as well as any other, be he whom he may".' },
        ] },
        { id: 'letter-offer', view: 'whole', text: [
          { p: 'He ends it by offering to prove any of them: "I am most ready to make the experiment in your park."' },
          { p: 'Six of his machines follow, on the sheets where he worked them out. Three of them answer points of the letter.' },
          { deep: {
            title: 'Read the whole letter',
            intro: 'Richter thought this a rough draft: it has corrections and no signature, and unlike nearly all his writing it runs from left to right. He could not say whether Leonardo wrote it out himself, dictated it, or whether it is a copy made for or by Melzi or Mazenta; but he was sure the letter is Leonardo’s.',
            passages: [
              { q: 'Most illustrious Lord, Having now sufficiently considered the specimens of all those who proclaim themselves skilled contrivers of instruments of war, and that the invention and operation of the said instruments are nothing different to those in common use: I shall endeavour, without prejudice to any one else, to explain myself to your Excellency showing your Lordship my secrets, and then offering them to your best pleasure and approbation to work with effect at opportune moments as well as all those things which, in part, shall be briefly noted below.', ref: 'Richter 1340' },
              { q: '1) I have a sort of extremely light and strong bridges, adapted to be most easily carried, and with them you may pursue, and at any time flee from the enemy; and others, secure and indestructible by fire and battle, easy and convenient to lift and place. Also methods of burning and destroying those of the enemy.', ref: 'Richter 1340' },
              { q: '2) I know how, when a place is besieged, to take the water out of the trenches, and make endless variety of bridges, and covered ways and ladders, and other machines pertaining to such expeditions.', ref: 'Richter 1340' },
              { q: '3) Item. If, by reason of the height of the banks, or the strength of the place and its position, it is impossible, when besieging a place, to avail oneself of the plan of bombardment, I have methods for destroying every rock or other fortress, even if it were founded on a rock, &c.', ref: 'Richter 1340' },
              { q: '4) Again I have kinds of mortars; most convenient and easy to carry; and with these can fling small stones almost resembling a storm; and with the smoke of these causing great terror to the enemy, to his great detriment and confusion.', ref: 'Richter 1340' },
              { q: '9) And when the fight should be at sea I have kinds of many machines most efficient for offence and defence; and vessels which will resist the attack of the largest guns and powder and fumes.', ref: 'Richter 1340' },
              { q: '5) Item. I have means by secret and tortuous mines and ways, made without noise to reach a designated [spot], even if it were needed to pass under a trench or a river.', ref: 'Richter 1340' },
              { q: '6) Item. I will make covered chariots, safe and unattackable which, entering among the enemy with their artillery, there is no body of men so great but they would break them. And behind these, infantry could follow quite unhurt and without any hindrance.', ref: 'Richter 1340' },
              { q: '7) Item. In case of need I will make big guns, mortars and light ordnance of fine and useful forms, out of the common type.', ref: 'Richter 1340' },
              { q: '8) Where the operation of bombardment should fail, I would contrive catapults, mangonels, trabocchi and other machines of marvellous efficacy and not in common use. And in short, according to the variety of cases, I can contrive various and endless means of offence and defence.', ref: 'Richter 1340' },
              { q: '10) In time of peace I believe I can give perfect satisfaction and to the equal of any other in architecture and the composition of buildings public and private; and in guiding water from one place to another.', ref: 'Richter 1340' },
              { q: 'Item: I can carry out sculpture in marble, bronze or clay, and also in painting whatever may be done, and as well as any other, be he whom he may.', ref: 'Richter 1340' },
              { q: 'Again, the bronze horse may be taken in hand, which is to be to the immortal glory and eternal honour of the prince your father of happy memory, and of the illustrious house of Sforza.', ref: 'Richter 1340' },
              { q: 'And if any one of the above-named things seem to any one to be impossible or not feasible, I am most ready to make the experiment in your park, or in whatever place may please your Excellency, to whom I commend myself with the utmost humility &c.', ref: 'Richter 1340' },
            ],
          } },
        ] },
      ],
    },
    {
      scene: 'vehicle', year: 'about 1485', sheet: 'armoured-vehicle', name: 'The armoured vehicle', hands: vehicleHands,
      moments: [
        { id: 'vehicle-whole', title: 'Point six', view: 'whole', text: [
          { p: 'Two machines on one sheet, drawn about 1485. Above, a chariot with turning scythes. Below, the armoured vehicle drawn twice: on the left with its cover off, showing four wheels and the gears between them; on the right closed, moving and firing in a cloud of dust.' },
        ] },
        { id: 'vehicle-promise', view: 'hold', text: [
          { q: 'I will make covered chariots, safe and unattackable which, entering among the enemy with their artillery, there is no body of men so great but they would break them. And behind these, infantry could follow quite unhurt and without any hindrance.', ref: 'Richter 1340, point 6', lead: 'What he promised the Duke:' },
        ] },
        { id: 'vehicle-closed', view: { x: 1260, y: 930, w: 800, h: 420 }, phone: { x: 1080, y: 920, w: 920, h: 480 }, text: [
          { p: 'The idea is a wooden shell, plated with metal and sloped so that shots glance off, with light cannon all round the rim. Look at the smoke where its guns fire, and the dust thrown up under it as it moves.' },
          { p: 'His note under it, as the British Museum translates it: "this is good for breaking the ranks, but you will want to follow it up". The infantry of the letter, following behind.' },
        ] },
        { id: 'vehicle-gears', title: 'It cannot move', view: { x: 140, y: 1010, w: 750, h: 420 }, phone: { x: 140, y: 1010, w: 750, h: 420 },
          marks: [{ id: 'open', ring: { cx: 515, cy: 1222, rx: 350, ry: 178, turn: -3 } }], text: [
          { p: 'Inside, by his own note under it, "eight men operate it, and the same men turn the car and pursue the enemy".' },
          { p: 'Look at the open view, ringed in chalk. As drawn, the gears are set in reverse order, and that makes the machine unworkable.' },
        ] },
        { id: 'vehicle-why', view: 'hold', keep: ['open'], text: [
          { p: 'Some writers think the mistake was deliberate, in case the drawing was stolen. Nobody can show that.' },
        ] },
        { id: 'vehicle-built', view: 'whole', text: [
          { p: 'When a team of engineers built it for the documentary "Da Vinci’s Machines" in 2009, they had to correct the gearing first, and then it moved. Even so, it was too big to cross rough ground.' },
        ] },
        { id: 'vehicle-chariot', view: { x: 300, y: 130, w: 1800, h: 640 }, phone: { x: 300, y: 130, w: 1000, h: 640 }, text: [
          { p: 'Above it, horses pull a cart armed with scythes that turn as it goes. His note under it is a warning, as the British Museum translates it: "when this travels through your men, you will wish to raise the shafts of the scythes, so that you will not injure anyone on your side".' },
          { p: 'The museum’s verdict on the whole sheet: like almost all his inventions, these "fearsome but impracticable machines were never built".' },
        ] },
      ],
    },
    {
      scene: 'bow', sheet: 'giant-crossbow', name: 'The giant crossbow',
      moments: [
        { id: 'bow-whole', title: 'Point eight', view: 'whole', text: [
          { p: 'Point eight of the letter promised machines "of marvellous efficacy and not in common use". This is the largest of them.' },
          { p: 'A printed facsimile of 1894, which is why this sheet is grey.' },
          { q: 'Where the operation of bombardment should fail, I would contrive catapults, mangonels, trabocchi and other machines of marvellous efficacy and not in common use.', ref: 'Richter 1340, point 8', lead: 'From the letter:' },
        ] },
        { id: 'bow-man', view: { x: 1700, y: 2600, w: 900, h: 700 }, marks: [{ id: 'man', ring: { cx: 2142, cy: 2938, rx: 95, ry: 140, turn: -4 } }], text: [
          { p: 'Find the man standing on the carriage, leaning into the trigger: he gives the scale. The bow was to be about 27 yards across, on six wheels.' },
        ] },
        { id: 'bow-parts', view: { x: 500, y: 2850, w: 2300, h: 720 }, text: [
          { p: 'Around it he drew its working parts in close detail: the gear that winds the string back, and the catch that lets it go.' },
        ] },
        { id: 'bow-fear', view: 'whole', text: [
          { p: 'It was meant to throw stones and bombs, and above all to frighten: a weapon the enemy could see from a long way off.' },
          { p: 'It was never built in his lifetime. When the British Army built one from the drawing, they could not make it fire.' },
        ] },
      ],
    },
    {
      scene: 'bridge', year: '1502', sheet: 'golden-horn-bridge', name: 'The bridge for the Golden Horn',
      moments: [
        { id: 'bridge-book', title: 'Point one', view: 'whole', text: [
          { p: 'Point one of the letter was bridges. Twenty years later he offered one to a sultan.' },
          { p: 'Two pages of a pocket notebook.' },
        ] },
        { id: 'bridge-ring', view: { x: 10, y: 10, w: 420, h: 270 }, marks: [{ id: 'bridge', ring: { cx: 210, cy: 160, rx: 195, ry: 108, turn: -2 } }], text: [
          { p: 'At the top left, ringed in chalk, a bridge seen from above and from the side: one flat arch, its ends spreading wide where they meet the banks.' },
        ] },
        { id: 'bridge-letter', view: 'hold', keep: ['bridge'], text: [
          { p: 'In 1502 the Ottoman Sultan Bayezid II wanted a bridge across the Golden Horn at Constantinople. Leonardo wrote to him, offering one in a single span of 240 metres. Nothing that long existed anywhere.' },
          { q: 'I, your subject, have determined how to build the bridge. It will be a masonry bridge as high as a building, and even tall ships will be able to sail under it.', ref: 'His letter to the Sultan, 1502', lead: 'From the letter:' },
        ] },
        { id: 'bridge-lost', view: 'hold', keep: ['bridge'], text: [
          { p: 'The Sultan did not build it, and the letter lay lost for four hundred years until it was found in 1952.' },
        ] },
        { id: 'bridge-mit', view: 'hold', keep: ['bridge'], text: [
          { p: 'The design itself was sound. In 2019 a team at MIT cut it into 126 blocks at one five-hundredth of full size and stacked them with no mortar. When they took the supports away, it stood, and the spread feet he had drawn kept the banks from pushing it apart. A smaller bridge in timber, built to his drawing, now carries walkers over a road at Ås in Norway.' },
          { p: 'Of the six machines here, this is the one that was simply right.' },
        ] },
      ],
    },
    {
      scene: 'chute', sheet: 'parachute', name: 'The parachute',
      moments: [
        { id: 'chute-sheet', title: 'The parachute', view: { x: 560, y: 560, w: 1340, h: 640 }, marks: [{ id: 'chute', ring: { cx: 1652, cy: 845, rx: 165, ry: 235, turn: -2 } }], text: [
          { p: 'The letter says nothing about flying. That he kept for his notebooks.' },
          { p: 'Part of a sheet of flying machines. At the right, ringed in chalk, a man hangs from a pyramid of cloth on a square frame. The winged figures to the left are other ideas for flight.' },
        ] },
        { id: 'chute-theory', view: 'hold', keep: ['chute'], text: [
          { q: 'An object offers as much resistance to the air as the air does to the object. You may see that the beating of its wings against the air supports a heavy eagle in the highest and rarest atmosphere, close to the sphere of elemental fire. Again you may see the air in motion over the sea, fill the swelling sails and drive heavily laden ships. From these instances, and the reasons given, a man with wings large enough and duly connected might learn to overcome the resistance of the air, and by conquering it, succeed in subjugating it and rising above it.', ref: 'Richter 1126', lead: 'What he wrote about flight:' },
          { p: 'That is the whole theory, and it is right: air pushes back.' },
        ] },
        { id: 'chute-man', view: { x: 1040, y: 620, w: 860, h: 560 }, keep: ['chute'], text: [
          { p: 'The parachute is the same thought turned upside down. If air can hold up an eagle, a wide enough cloth should slow a falling man.' },
        ] },
        { id: 'chute-jump', view: 'hold', keep: ['chute'], text: [
          { p: 'In July 2000 the British skydiver Adrian Nicholas built one to this drawing and jumped with it. It carried him down safely. By then the parachute had long since been invented again, by people who never saw this sheet.' },
          { deep: {
            title: 'What he wrote about flying',
            intro: 'His notes on flying machines, as Richter gives them. Richter calls the last a speculation about the flying machine.',
            passages: [
              { q: 'Man when flying must stand free from the waist upwards so as to be able to balance himself as he does in a boat so that the centre of gravity in himself and in the machine may counterbalance each other, and be shifted as necessity demands for the changes of its centre of resistance.', ref: 'Richter 1122' },
              { q: 'Remember that your flying machine must imitate no other than the bat, because the web is what by its union gives the armour, or strength to the wings. If you imitate the wings of feathered birds, you will find a much stronger structure, because they are pervious; that is, their feathers are separate and the air passes through them. But the bat is aided by the web that connects the whole and is not pervious.', ref: 'Richter 1123' },
              { q: 'Destruction to such a machine may occur in two ways; of which the first is the breaking of the machine. The second would be when the machine should turn on its edge or nearly on its edge, because it ought always to descend in a highly oblique direction, and almost exactly balanced on its centre. As regards the first, the breaking of the machine, that may be prevented by making it as strong as possible; and in whichever direction it may tend to turn over, one centre must be very far from the other; that is, in a machine 30 braccia long the centres must be 4 braccia one from the other.', ref: 'Richter 1124' },
              { q: 'Bags by which a man falling from a height of 6 braccia may avoid hurting himself, by a fall whether into water or on the ground; and these bags, strung together like a rosary, are to be fixed on one’s back.', ref: 'Richter 1125' },
              { q: 'An object offers as much resistance to the air as the air does to the object.', ref: 'Richter 1126' },
              { q: 'The great bird will take its first flight; on the back of his great swan, filling the universe with wonders; filling all writings with his fame and bringing eternal glory to his birthplace.', ref: 'Richter 1428' },
            ],
          } },
        ] },
      ],
    },
    {
      scene: 'screw', year: 'about 1489', sheet: 'aerial-screw', name: 'The aerial screw',
      moments: [
        { id: 'screw-page', title: 'The aerial screw', view: 'whole', text: [
          { p: 'If air pushes back, a screw should be able to climb through it.' },
          { p: 'A page of a notebook from the late 1480s. A spiral sail of linen on a mast, standing on a round platform. His notes run beside it and beneath it.' },
        ] },
        { id: 'screw-sail', view: { x: 640, y: 960, w: 680, h: 320 }, text: [
          { p: 'The sail was to be linen stiffened with starch, about five metres across.' },
          { p: 'His notes say that if it were turned fast enough the screw would push against the air and climb, the way a water screw pushes against water. He seems to have tried it with small models.' },
        ] },
        { id: 'screw-men', view: { x: 660, y: 1180, w: 620, h: 300 }, marks: [{ id: 'platform', ring: { cx: 972, cy: 1376, rx: 190, ry: 60, turn: -3 } }], text: [
          { p: 'Men standing on the platform, ringed in chalk, would push round the mast to turn it.' },
          { p: 'At full size it fails twice. Nothing he had was light and strong enough, and no crew could turn it fast enough. And there is a problem he does not mention: if the men push against the platform to turn the sail, the platform turns the other way.' },
        ] },
        { id: 'screw-theatre', view: 'whole', text: [
          { p: 'His biographer Walter Isaacson thinks it was devised for a theatrical spectacle, not for flight.' },
          { p: 'In 2022 engineers at the University of Maryland flew a small drone lifted by screws of his shape. With an electric motor, it works. The helicopter itself was reached by other people, by another route.' },
        ] },
      ],
    },
    {
      scene: 'dive', sheet: 'diving-gear', name: 'The diving gear',
      moments: [
        { id: 'dive-sheet', title: 'The diving gear', view: { x: 80, y: 760, w: 1920, h: 1560 }, phone: { x: 60, y: 800, w: 700, h: 1480 }, text: [
          { p: 'One machine he would not explain at all.' },
          { p: 'The left side of a large sheet of machines. The mills in the middle belong to other ideas.' },
        ] },
        { id: 'dive-float', view: { x: 40, y: 800, w: 360, h: 240 }, marks: [{ id: 'float', ring: { cx: 205, cy: 962, rx: 138, ry: 64, turn: -4 } }], text: [
          { p: 'Start at the top. A disc floats on the surface.' },
        ] },
        { id: 'dive-tube', view: { x: 40, y: 1240, w: 420, h: 440 }, text: [
          { p: 'From it a tube runs down.' },
        ] },
        { id: 'dive-head', view: { x: 120, y: 1820, w: 520, h: 450 }, phone: { x: 100, y: 1800, w: 580, h: 500 }, marks: [{ id: 'head', ring: { cx: 380, cy: 2045, rx: 250, ry: 210, turn: -2 } }], text: [
          { p: 'And ends at a man’s mouth.' },
          { q: 'How by a certain machine many may stay some time under water. And how and wherefore I do not describe my method of remaining under water and how long I can remain without eating. And I do not publish nor divulge these, by reason of the evil nature of men, who would use them for assassinations at the bottom of the sea by destroying ships, and sinking them, together with the men in them. Nevertheless I will impart others, which are not dangerous because the mouth of the tube through which you breathe is above the water, supported on air sacks or cork.', ref: 'Richter 1', lead: 'What he wrote about it:' },
        ] },
        { id: 'dive-secret', view: { x: 40, y: 800, w: 320, h: 230 }, keep: ['float'], text: [
          { p: 'So there were two devices. This is the harmless one: a breathing tube held up by a float. The other he kept to himself, and said why. When the BBC built a diving suit from his drawings in 2003, it worked, down to a limited depth.' },
        ] },
      ],
    },
    {
      scene: 'reach', name: 'Why none of it reached anyone',
      moments: [
        { id: 'reach-books', title: 'Why none of it reached anyone', view: 'whole', text: [
          { p: 'He meant to publish. He planned books on anatomy, on painting and on water, and finished none. Then the pages themselves went astray.' },
        ] },
        { id: 'reach-dates', view: 'whole', text: [
          { dates: [['1519', 'He dies, leaving his notebooks to his heir, Francesco Melzi.'], ['1570', 'Melzi dies. In the years after, the notebooks are given away, sold and scattered.'], ['1651', 'A book on painting, put together from his notes, is printed.'], ['1800s', 'Late in the century his anatomy is published at last, long after it could change anything.']] },
          { p: '<a class="chalk-link" href="/after">The epilogue follows the pages themselves.</a>' },
        ] },
        { id: 'reach-ford', view: 'whole', text: [
          { p: 'By the time anyone could read the machines, the world had built its own. The Henry Ford museum puts it plainly: his notes "probably did not directly influence or inspire later innovators".' },
        ] },
        { id: 'reach-paint', view: 'whole', text: [
          { p: 'What did last was painting. The way he modelled light changed what other painters did within his lifetime, and the book on painting was read for centuries.' },
        ] },
        { id: 'inventions-verdict', title: 'The verdict', view: 'whole', text: [
          { p: 'Six machines. One was right as drawn. Three worked once someone corrected or rebuilt them. Two could never have done what he wanted. It made no difference which: by the Henry Ford museum’s account, they probably shaped nothing that came after. The letter’s last line offered a demonstration in the Duke’s park.' },
        ] },
      ],
    },
  ],
};
