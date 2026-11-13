// Chapter 2. Third script. Each machine is read from the sheet he drew it on: what the drawing shows,
// what he wrote, what he wanted it to do, and what happened when someone built it.
// Block kinds: h (subhead), p (paragraph), q (his words, with ref and optional lead-in), sheet (a drawing, full width,
// with a caption), dates (a short list of years).

const ring = (cx, cy, rx, ry, tilt = -3) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${tilt} ${cx} ${cy})"/>`;

export default {
  slug: 'inventions',
  paper: 'armoured-vehicle',
  lede: [
    'Mostly no. Some of his machines were sound and some could never have worked, but that is not the reason. The reason is that almost nobody saw them. He finished none of the books he planned, his notebooks were scattered after 1570, and helicopters, parachutes and diving gear were invented again, centuries later, by people who had never seen his pages.',
    'To see what the machines were, read them where he drew them. Six of his sheets follow, with what he wrote on them.',
  ],
  blocks: [
    { h: 'A job application' },
    { p: 'About 1482 he drafted a letter to Ludovico Sforza, the ruler of Milan, asking for work. He was about thirty. The letter barely mentions painting. It lists ten things he can do, and nine of them are for war.' },
    { q: 'I have a sort of extremely light and strong bridges, adapted to be most easily carried, and with them you may pursue, and at any time flee from the enemy.', ref: 'Richter 1340, point 1' },
    { p: 'Several of the machines on this page are that letter, drawn. He ends it by offering to prove any of them: "I am most ready to make the experiment in your park."' },

    { h: 'The armoured vehicle' },
    { sheet: 'armoured-vehicle', view: 'main', marks: ring(262, 742, 222, 104), phone: 'open', phoneMarks: ring(366, 273, 335, 168),
      caption: 'Two machines on one sheet. Above, a chariot with turning scythes. Below, the armoured vehicle drawn twice: on the left with its cover off, showing four wheels and the gears between them; on the right closed, moving and firing in a cloud of dust.' },
    { q: 'I will make covered chariots, safe and unattackable which, entering among the enemy with their artillery, there is no body of men so great but they would break them. And behind these, infantry could follow quite unhurt and without any hindrance.', ref: 'Richter 1340, point 6', lead: 'What he promised the Duke:' },
    { p: 'The idea is a wooden shell, plated with metal and sloped so that shots glance off, with light cannon all round the rim. Inside, four men turn two cranks that drive the wheels.' },
    { p: 'It cannot move. Look at the open view, ringed in chalk: as drawn, the gears turn the front wheels one way and the back wheels the other. Some writers think the mistake was deliberate, in case the drawing was stolen. Nobody can show that. When a team of engineers built it for a documentary in 2009 they had to correct the gearing first, and then it rolled. Even so it would have been too heavy for anything but flat, dry ground.' },

    { h: 'The giant crossbow' },
    { sheet: 'giant-crossbow', view: 'main', phone: 'detail',
      caption: 'A printed facsimile of 1894, which is why this sheet is grey. Find the man standing on the carriage, leaning into the trigger: he gives the scale. The bow was to be about 27 yards across, on six wheels.' },
    { q: 'Where the operation of bombardment should fail, I would contrive catapults, mangonels, trabocchi and other machines of marvellous efficacy and not in common use.', ref: 'Richter 1340, point 8', lead: 'From the same letter:' },
    { p: 'It was meant to throw stones and bombs, and above all to frighten: a weapon the enemy could see from a long way off. Around it he drew its working parts in close detail: the gear that winds the string back, and the catch that lets it go.' },
    { p: 'It was never built in his lifetime. When the British Army built one from the drawing, they could not make it fire.' },

    { h: 'The bridge for the Golden Horn' },
    { sheet: 'golden-horn-bridge', view: 'strip', marks: ring(196, 150, 200, 112, -2), phone: 'near', phoneMarks: ring(195, 112, 188, 100, -2),
      caption: 'Two pages of a pocket notebook. At the top left, ringed in chalk, a bridge seen from above and from the side: one flat arch, its ends spreading wide where they meet the banks.' },
    { p: 'In 1502 the Ottoman Sultan Bayezid II wanted a bridge across the Golden Horn at Constantinople. Leonardo wrote to him, offering one in a single span of 240 metres. Nothing that long existed anywhere.' },
    { q: 'I, your subject, have determined how to build the bridge. It will be a masonry bridge as high as a building, and even tall ships will be able to sail under it.', ref: 'His letter to the Sultan, 1502', lead: 'From the letter:' },
    { p: 'The Sultan did not build it, and the letter lay lost for four hundred years until it was found in 1952. The design itself was sound. In 2019 a team at MIT cut it into 126 blocks at one five-hundredth of full size and stacked them with no mortar. When they took the supports away, it stood, and the spread feet he had drawn kept the banks from pushing it apart. A smaller bridge in timber, built to his drawing, now carries walkers over a road at Ås in Norway.' },

    { h: 'The parachute' },
    { sheet: 'parachute', view: 'strip', marks: ring(1110, 312, 150, 240, -2), phone: 'near', phoneMarks: ring(632, 255, 150, 235, -2),
      caption: 'Part of a sheet of flying machines. At the right, ringed in chalk, a man hangs from a pyramid of cloth on a square frame. The winged figures to the left are other ideas for flight.' },
    { q: 'An object offers as much resistance to the air as the air does to the object. You may see that the beating of its wings against the air supports a heavy eagle in the highest and rarest atmosphere. Again you may see the air in motion over the sea, fill the swelling sails and drive heavily laden ships. From these instances, and the reasons given, a man with wings large enough and duly connected might learn to overcome the resistance of the air, and by conquering it, succeed in subjugating it and rising above it.', ref: 'Richter 1126', lead: 'What he wrote here:' },
    { p: 'That is the whole theory, and it is right: air pushes back. The parachute is the same thought turned upside down. If air can hold up an eagle, a wide enough cloth should slow a falling man.' },
    { p: 'In July 2000 the British skydiver Adrian Nicholas built one to this drawing and jumped with it. It carried him down safely. By then the parachute had long since been invented again, by people who never saw this sheet.' },

    { h: 'The aerial screw' },
    { sheet: 'aerial-screw', view: 'main', marks: ring(838, 696, 158, 52), phone: 'detail', phoneMarks: ring(413, 420, 170, 56),
      caption: 'A page of a notebook from the late 1480s. A spiral sail of linen on a mast, standing on a round platform. His notes run beside it and beneath it.' },
    { p: 'The sail was to be linen stiffened with starch, about five metres across. Men standing on the platform, ringed in chalk, would push round the mast to turn it. His notes say that if it were turned fast enough the screw would push against the air and climb, the way a water screw pushes against water. He seems to have tried it with small models.' },
    { p: 'At full size it fails twice. Nothing he had was light and strong enough, and no crew could turn it fast enough. And there is a problem he does not mention: if the men push against the platform to turn the sail, the platform turns the other way. His biographer Walter Isaacson thinks it was devised for a theatrical spectacle, not for flight.' },
    { p: 'In 2022 engineers at the University of Maryland flew a small drone lifted by screws of his shape. With an electric motor, it works. The helicopter itself was reached by other people, by another route.' },

    { h: 'The diving gear' },
    { sheet: 'diving-gear', view: 'strip', tall: true, marks: ring(123, 168, 128, 70, -4) + ring(350, 1254, 200, 184), phone: 'near', phoneMarks: ring(122, 107, 118, 62, -4) + ring(355, 1200, 190, 185),
      caption: 'The left side of a large sheet of machines. Follow the two chalk rings: at the top a float, at the bottom a man\'s head, and between them a thin tube running down to his mouth. The mills in the middle belong to other ideas.' },
    { q: 'How by a certain machine many may stay some time under water. And how and wherefore I do not describe my method of remaining under water and how long I can remain without eating. And I do not publish nor divulge these, by reason of the evil nature of men, who would use them for assassinations at the bottom of the sea by destroying ships, and sinking them, together with the men in them. Nevertheless I will impart others, which are not dangerous because the mouth of the tube through which you breathe is above the water, supported on air sacks or cork.', ref: 'Richter 1', lead: 'What he wrote about it:' },
    { p: 'So there were two devices. This is the harmless one: a breathing tube held up by a float. The other he kept to himself, and said why. When the BBC built a diving suit from his drawings in 2003, it worked, down to a limited depth.' },

    { h: 'Why none of it reached anyone' },
    { p: 'He meant to publish. He planned books on anatomy, on painting and on water, and finished none. Then the pages themselves went astray.' },
    { dates: [['1519', 'He dies, leaving his notebooks to his heir, Francesco Melzi.'], ['1570', 'Melzi dies, and the notebooks are scattered.'], ['1651', 'A book on painting, put together from his notes, is printed.'], ['1680', 'His anatomy is published.']] },
    { p: 'By the time anyone could read the machines, the world had built its own. The Henry Ford museum puts it plainly: his notes "probably did not directly influence or inspire later innovators".' },
    { p: 'What did last was painting. The way he modelled light changed what other painters did within his lifetime, and the book on painting was read for centuries.' },
  ],
};
