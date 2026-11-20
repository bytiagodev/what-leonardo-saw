// Chapter III. Why did he leave so much unfinished?
// Scenes and moments built from the third script's text, in the order of docs/nine/08-chapters/3-unfinished.md:
// seven works in the order he began them, what he said about it, and the witness of 1501 last, so the hinge follows it.
// Paintings are plates on the chapter's paper: a painting never sets the colour of the page.

export default {
  slug: 'unfinished',
  paper: 'anatomy-treatise',
  lede: [
    'There is no single reason. He moved when his patrons and cities changed. He tried new techniques that failed. He kept finished-looking works for years to improve them. And his curiosity kept pulling him away from the brush.',
    'Some of it was bad luck and some of it was him. The clearest way to see which is to take the works one at a time, in the order he began them.',
  ],
  scenes: [
    {
      scene: 'jerome', year: 'about 1480', plate: 'saint-jerome', name: 'Saint Jerome',
      moments: [
        { id: 'jerome-whole', title: 'About 1480: Saint Jerome', view: 'whole', text: [
          { p: 'Saint Jerome in the wilderness. Only the head and parts of the body are worked up. The rest is underpaint.' },
          { p: 'The saint kneels in the desert, and the picture stops at the first layer of brown.' },
        ] },
        { id: 'jerome-bare', view: { x: 900, y: 1900, w: 1000, h: 700 }, text: [
          { p: 'Nobody knows why.' },
        ] },
        { id: 'jerome-cut', view: 'whole', text: [
          { p: 'Later a dealer cut the panel into pieces so that he could sell the head on its own.' },
        ] },
      ],
    },
    {
      scene: 'adoration', year: '1481', plate: 'adoration', name: 'The Adoration of the Magi',
      moments: [
        { id: 'adoration-whole', title: '1481: The Adoration of the Magi', view: 'whole', text: [
          { p: 'The Adoration of the Magi. The whole composition is drawn in, and almost none of it is painted.' },
          { p: 'A commission from a monastery. He drew the whole scene onto the panel and then left for Milan the following year.' },
        ] },
        { id: 'adoration-left', view: { x: 450, y: 450, w: 1900, h: 1050 }, text: [
          { p: 'The underdrawing is all there is. The commission passed to another painter, Filippino Lippi.' },
        ] },
      ],
    },
    {
      scene: 'horse', year: '1482', sheet: 'sforza-horse', name: 'The Sforza horse',
      moments: [
        { id: 'horse-study', title: '1482: The Sforza horse', view: { x: 275, y: 90, w: 2370, h: 1300 }, text: [
          { p: 'A study for the monument, on blue paper. The horse itself no longer exists.' },
        ] },
        { id: 'horse-ten-years', view: 'hold', text: [
          { p: 'In Milan the Duke wanted a bronze horse in memory of his father. Leonardo worked on it for more than ten years. By 1493 a full-size model in clay was on show.' },
        ] },
        { id: 'horse-war', view: 'hold', text: [
          { p: 'Then war came. In 1494 the seventy tons of bronze set aside for it were sent to make cannon, and in 1499 French soldiers used the clay model for target practice.' },
        ] },
        { id: 'horse-words', view: 'hold', text: [
          { q: 'Of the horse I will say nothing because I know the times.', ref: 'Richter 723', lead: 'In a draft of a letter to the Duke he wrote:' },
          { p: 'This one was not his fault.' },
        ] },
      ],
    },
    {
      scene: 'book', year: '1489', sheet: 'anatomy-treatise', name: 'The book on anatomy',
      moments: [
        { id: 'book-sheet', title: '1489: The book on anatomy', view: 'whole', text: [
          { p: 'One sheet of it: the muscles of the shoulder, arm and neck, seen from several sides.' },
        ] },
        { id: 'book-plan', view: 'hold', text: [
          { p: 'He began to plan a book on the human body in 1489 and worked towards it for the rest of his life.' },
        ] },
        { id: 'book-never', view: 'whole', text: [
          { p: 'He never called it finished, and it was never published. The Royal Collection gives three reasons: "his perfectionism, his difficulties in reconciling his observations with traditional beliefs, and simple bad luck".' },
        ] },
      ],
    },
    {
      scene: 'supper', plate: 'last-supper', name: 'The Last Supper',
      moments: [
        { id: 'supper-whole', title: 'The 1490s: The Last Supper', view: 'whole', text: [
          { p: 'The Last Supper, on the wall of a refectory in Milan. What can be seen today is what is left.' },
          { p: 'This one he finished.' },
        ] },
        { id: 'supper-how', view: 'hold', text: [
          { p: 'But he did not paint it in fresco, the tested way of painting on a wall. He used tempera on dry plaster instead, and the paint did not hold.' },
        ] },
        { id: 'supper-loss', view: { x: 150, y: 2380, w: 1900, h: 520 }, phone: { x: 150, y: 2420, w: 700, h: 450 }, text: [
          { p: 'By 1517, while he was still alive, it was "beginning to decay". By 1568 the writer Vasari could see only "a glowing stain".' },
        ] },
      ],
    },
    {
      scene: 'lisa', year: '1503', plate: 'mona-lisa', name: 'The Mona Lisa',
      moments: [
        { id: 'lisa-whole', title: '1503: The Mona Lisa', view: 'whole', text: [
          { p: 'The Mona Lisa. A portrait he was paid to paint and never handed over.' },
          { p: 'He never delivered it to the client.' },
        ] },
        { id: 'lisa-face', view: { x: 2800, y: 1600, w: 1900, h: 2200 }, text: [
          { p: 'He kept it with him, went on refining it until about 1517, and took it to France.' },
        ] },
        { id: 'lisa-job', view: 'whole', text: [
          { p: 'By the measure of the commission, it is an unfinished job.' },
        ] },
      ],
    },
    {
      scene: 'anghiari', year: '1504', sheet: 'anghiari-study', name: 'The Battle of Anghiari',
      moments: [
        { id: 'anghiari-study', title: '1504: The Battle of Anghiari', view: 'whole', text: [
          { p: 'A study for it, in chalk. The painting itself no longer exists.' },
        ] },
        { id: 'anghiari-wall', view: 'hold', text: [
          { p: 'A battle scene, painted on a wall. Again he would not use fresco. He tried oil paint on the wall, the paint ran, and the charcoal fires he lit to dry it did not save it. He abandoned the wall in 1505. Vasari later painted over what was left.' },
        ] },
      ],
    },
    {
      scene: 'said', name: 'What he said about it himself',
      moments: [
        { id: 'said-money', title: 'What he said about it himself', view: 'whole', text: [
          { p: 'He did not pretend otherwise. In a draft of a letter to a patron, he blamed money:' },
          { q: 'It vexes me greatly that having to earn my living has forced me to interrupt the work and to attend to small matters, instead of following up the work which your Lordship entrusted to me.', ref: 'Richter 1344' },
        ] },
        { id: 'said-other', view: 'whole', text: [
          { p: 'And he could see the fault clearly enough in someone else. Of another artist, brought from Florence to do a job:' },
          { q: 'with so very much business he will never finish it.', ref: 'Richter 1347' },
        ] },
        { id: 'said-legend', title: 'A legend', view: 'whole', text: [
          { p: 'There is a famous story that on his deathbed he said he had offended God and mankind by not working at his art as he should have. It comes from Vasari, who wrote it decades later and was not there. Richter, who edited the notebooks, called the scene "demonstrably fictitious". It is a legend, and this site treats it as one.' },
        ] },
        { id: 'said-phrase', view: 'whole', text: [
          { p: 'What he did write, over and over, when he had a new pen to try, was a question.' },
          { q: 'Tell me if anything was ever done.', ref: 'Richter 1365' },
        ] },
      ],
    },
    {
      scene: 'witness', year: '1501', name: 'A witness',
      moments: [
        { id: 'witness', title: '1501: a witness', view: 'whole', text: [
          { p: 'In 1501 a friar, Fra Pietro da Novellara, wrote about him to Isabella d\'Este, who wanted a painting from him. He reported that Leonardo\'s "mathematical studies have so estranged him from painting that he cannot endure to use a brush".' },
        ] },
      ],
    },
  ],
};
