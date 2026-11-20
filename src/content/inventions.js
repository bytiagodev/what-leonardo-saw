// Chapter I. Did his inventions help build the things we use today?
// Scenes and moments (docs/nine/05-engine-stage.md, "Data"), built from the third script's text, in the order of
// docs/nine/08-chapters/1-inventions.md. A scene with a `sheet` pins that sheet on the stage while its moments pass
// beneath; a `plate` is a painting; a scene with neither is a text leaf. Views are 'whole' until the camera (task 5).
// Text blocks: p (our prose), q (his words, with ref and optional lead), step, dates, riddles, writing.

export default {
  slug: 'inventions',
  paper: 'armoured-vehicle',
  lede: [
    'Mostly no. Some of his machines were sound and some could never have worked, but that is not the reason. The reason is that almost nobody saw them. He finished none of the books he planned, his notebooks were scattered after 1570, and helicopters, parachutes and diving gear were invented again, centuries later, by people who had never seen his pages.',
    'To see what the machines were, read them where he drew them. Six of his sheets follow, with what he wrote on them.',
  ],
  scenes: [
    {
      scene: 'letter', year: 'about 1482', name: 'A job application',
      moments: [
        { id: 'letter-who', title: 'A job application', view: 'whole', text: [
          { p: 'About 1482 he drafted a letter to Ludovico Sforza, the ruler of Milan, asking for work. He was about thirty. The letter barely mentions painting. It lists ten things he can do, and nine of them are for war.' },
          { q: 'I have a sort of extremely light and strong bridges, adapted to be most easily carried, and with them you may pursue, and at any time flee from the enemy.', ref: 'Richter 1340, point 1' },
        ] },
        { id: 'letter-offer', view: 'whole', text: [
          { p: 'Several of the machines on this page are that letter, drawn. He ends it by offering to prove any of them: "I am most ready to make the experiment in your park."' },
        ] },
      ],
    },
    {
      scene: 'vehicle', sheet: 'armoured-vehicle', name: 'The armoured vehicle',
      moments: [
        { id: 'vehicle-whole', title: 'The armoured vehicle', view: 'whole', text: [
          { p: 'Two machines on one sheet. Above, a chariot with turning scythes. Below, the armoured vehicle drawn twice: on the left with its cover off, showing four wheels and the gears between them; on the right closed, moving and firing in a cloud of dust.' },
        ] },
        { id: 'vehicle-promise', view: 'hold', text: [
          { q: 'I will make covered chariots, safe and unattackable which, entering among the enemy with their artillery, there is no body of men so great but they would break them. And behind these, infantry could follow quite unhurt and without any hindrance.', ref: 'Richter 1340, point 6', lead: 'What he promised the Duke:' },
        ] },
        { id: 'vehicle-closed', view: { x: 1260, y: 930, w: 800, h: 420 }, phone: { x: 1080, y: 920, w: 920, h: 480 }, text: [
          { p: 'The idea is a wooden shell, plated with metal and sloped so that shots glance off, with light cannon all round the rim.' },
        ] },
        { id: 'vehicle-gears', view: { x: 140, y: 1010, w: 750, h: 420 }, phone: { x: 140, y: 1010, w: 750, h: 420 },
          marks: [{ id: 'open', ring: { cx: 515, cy: 1222, rx: 350, ry: 178, turn: -3 } }], text: [
          { p: 'Inside, four men turn two cranks that drive the wheels.' },
          { p: 'It cannot move. Look at the open view, ringed in chalk: as drawn, the gears turn the front wheels one way and the back wheels the other.' },
        ] },
        { id: 'vehicle-why', view: 'hold', keep: ['open'], text: [
          { p: 'Some writers think the mistake was deliberate, in case the drawing was stolen. Nobody can show that.' },
        ] },
        { id: 'vehicle-built', view: 'whole', text: [
          { p: 'When a team of engineers built it for a documentary in 2009 they had to correct the gearing first, and then it rolled. Even so it would have been too heavy for anything but flat, dry ground.' },
        ] },
      ],
    },
    {
      scene: 'bow', sheet: 'giant-crossbow', name: 'The giant crossbow',
      moments: [
        { id: 'bow-whole', title: 'The giant crossbow', view: 'whole', text: [
          { p: 'A printed facsimile of 1894, which is why this sheet is grey.' },
          { q: 'Where the operation of bombardment should fail, I would contrive catapults, mangonels, trabocchi and other machines of marvellous efficacy and not in common use.', ref: 'Richter 1340, point 8', lead: 'From the same letter:' },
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
        { id: 'bridge-book', title: 'The bridge for the Golden Horn', view: 'whole', text: [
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
        ] },
      ],
    },
    {
      scene: 'chute', sheet: 'parachute', name: 'The parachute',
      moments: [
        { id: 'chute-sheet', title: 'The parachute', view: { x: 560, y: 560, w: 1340, h: 640 }, marks: [{ id: 'chute', ring: { cx: 1652, cy: 845, rx: 165, ry: 235, turn: -2 } }], text: [
          { p: 'Part of a sheet of flying machines. At the right, ringed in chalk, a man hangs from a pyramid of cloth on a square frame. The winged figures to the left are other ideas for flight.' },
        ] },
        { id: 'chute-theory', view: 'hold', keep: ['chute'], text: [
          { q: 'An object offers as much resistance to the air as the air does to the object. You may see that the beating of its wings against the air supports a heavy eagle in the highest and rarest atmosphere. Again you may see the air in motion over the sea, fill the swelling sails and drive heavily laden ships. From these instances, and the reasons given, a man with wings large enough and duly connected might learn to overcome the resistance of the air, and by conquering it, succeed in subjugating it and rising above it.', ref: 'Richter 1126', lead: 'What he wrote here:' },
          { p: 'That is the whole theory, and it is right: air pushes back.' },
        ] },
        { id: 'chute-man', view: { x: 1040, y: 620, w: 860, h: 560 }, keep: ['chute'], text: [
          { p: 'The parachute is the same thought turned upside down. If air can hold up an eagle, a wide enough cloth should slow a falling man.' },
        ] },
        { id: 'chute-jump', view: 'hold', keep: ['chute'], text: [
          { p: 'In July 2000 the British skydiver Adrian Nicholas built one to this drawing and jumped with it. It carried him down safely. By then the parachute had long since been invented again, by people who never saw this sheet.' },
        ] },
      ],
    },
    {
      scene: 'screw', sheet: 'aerial-screw', name: 'The aerial screw',
      moments: [
        { id: 'screw-page', title: 'The aerial screw', view: 'whole', text: [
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
        // The text asks for both rings at once ("Follow the two chalk rings"), the one moment with two new marks.
        { id: 'dive-sheet', title: 'The diving gear', view: { x: 80, y: 760, w: 1920, h: 1560 }, phone: { x: 60, y: 800, w: 700, h: 1480 },
          marks: [{ id: 'float', ring: { cx: 205, cy: 962, rx: 138, ry: 64, turn: -4 } }, { id: 'head', ring: { cx: 380, cy: 2045, rx: 250, ry: 210, turn: -2 } }], text: [
          { p: 'The left side of a large sheet of machines. Follow the two chalk rings: at the top a float, at the bottom a man\'s head, and between them a thin tube running down to his mouth. The mills in the middle belong to other ideas.' },
        ] },
        { id: 'dive-head', view: { x: 120, y: 1820, w: 520, h: 450 }, phone: { x: 100, y: 1800, w: 580, h: 500 }, keep: ['head'], text: [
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
          { dates: [['1519', 'He dies, leaving his notebooks to his heir, Francesco Melzi.'], ['1570', 'Melzi dies, and the notebooks are scattered.'], ['1651', 'A book on painting, put together from his notes, is printed.'], ['1680', 'His anatomy is published.']] },
        ] },
        { id: 'reach-ford', view: 'whole', text: [
          { p: 'By the time anyone could read the machines, the world had built its own. The Henry Ford museum puts it plainly: his notes "probably did not directly influence or inspire later innovators".' },
        ] },
        { id: 'reach-paint', view: 'whole', text: [
          { p: 'What did last was painting. The way he modelled light changed what other painters did within his lifetime, and the book on painting was read for centuries.' },
        ] },
      ],
    },
  ],
};
