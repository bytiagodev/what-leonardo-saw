// Chapter 5. Third script. Seven works in the order he began them, and where each one stopped.
// Paintings are shown as plates on the chapter's paper: a painting never sets the colour of the page.

export default {
  slug: 'unfinished',
  paper: 'anatomy-treatise',
  lede: [
    'There is no single reason. He moved when his patrons and cities changed. He tried new techniques that failed. He kept finished-looking works for years to improve them. And his curiosity kept pulling him away from the brush.',
    'Some of it was bad luck and some of it was him. The clearest way to see which is to take the works one at a time, in the order he began them.',
  ],
  blocks: [
    { h: 'About 1480: Saint Jerome' },
    { plate: 'saint-jerome', view: 'strip',
      caption: 'Saint Jerome in the wilderness. Only the head and parts of the body are worked up. The rest is underpaint.' },
    { p: 'The saint kneels in the desert, and the picture stops at the first layer of brown. Nobody knows why. Later a dealer cut the panel into pieces so that he could sell the head on its own.' },

    { h: '1481: The Adoration of the Magi' },
    { plate: 'adoration', view: 'work',
      caption: 'The Adoration of the Magi. The whole composition is drawn in, and almost none of it is painted.' },
    { p: 'A commission from a monastery. He drew the whole scene onto the panel and then left for Milan the following year. The underdrawing is all there is. The commission passed to another painter, Filippino Lippi.' },

    { h: '1482: The Sforza horse' },
    { sheet: 'sforza-horse', view: 'strip',
      caption: 'A study for the monument, on blue paper. The horse itself no longer exists.' },
    { p: 'In Milan the Duke wanted a bronze horse in memory of his father. Leonardo worked on it for more than ten years. By 1493 a full-size model in clay was on show. Then war came. In 1494 the seventy tons of bronze set aside for it were sent to make cannon, and in 1499 French soldiers used the clay model for target practice.' },
    { q: 'Of the horse I will say nothing because I know the times.', ref: 'Richter 723', lead: 'In a draft of a letter to the Duke he wrote:' },
    { p: 'This one was not his fault.' },

    { h: '1489: The book on anatomy' },
    { sheet: 'anatomy-treatise', view: 'strip',
      caption: 'One sheet of it: the muscles of the shoulder, arm and neck, seen from several sides.' },
    { p: 'He began to plan a book on the human body in 1489 and worked towards it for the rest of his life. He never called it finished, and it was never published. The Royal Collection gives three reasons: "his perfectionism, his difficulties in reconciling his observations with traditional beliefs, and simple bad luck".' },

    { h: 'The 1490s: The Last Supper' },
    { plate: 'last-supper', view: 'strip',
      caption: 'The Last Supper, on the wall of a refectory in Milan. What can be seen today is what is left.' },
    { p: 'This one he finished. But he did not paint it in fresco, the tested way of painting on a wall. He used tempera on dry plaster instead, and the paint did not hold. By 1517, while he was still alive, it was "beginning to decay". By 1568 the writer Vasari could see only "a glowing stain".' },

    { h: '1501: a witness' },
    { p: 'In 1501 a friar, Fra Pietro da Novellara, wrote about him to Isabella d\'Este, who wanted a painting from him. He reported that Leonardo\'s "mathematical studies have so estranged him from painting that he cannot endure to use a brush".' },

    { h: '1503: The Mona Lisa' },
    { plate: 'mona-lisa', view: 'strip',
      caption: 'The Mona Lisa. A portrait he was paid to paint and never handed over.' },
    { p: 'He never delivered it to the client. He kept it with him, went on refining it until about 1517, and took it to France. By the measure of the commission, it is an unfinished job.' },

    { h: '1504: The Battle of Anghiari' },
    { sheet: 'anghiari-study', view: 'strip',
      caption: 'A study for it, in chalk. The painting itself no longer exists.' },
    { p: 'A battle scene, painted on a wall. Again he would not use fresco. He tried oil paint on the wall, the paint ran, and the charcoal fires he lit to dry it did not save it. He abandoned the wall in 1505. Vasari later painted over what was left.' },

    { h: 'What he said about it himself' },
    { p: 'He did not pretend otherwise. In a draft of a letter to a patron, he blamed money:' },
    { q: 'It vexes me greatly that having to earn my living has forced me to interrupt the work and to attend to small matters, instead of following up the work which your Lordship entrusted to me.', ref: 'Richter 1344' },
    { p: 'And he could see the fault clearly enough in someone else. Of another artist, brought from Florence to do a job:' },
    { q: 'with so very much business he will never finish it.', ref: 'Richter 1347' },

    { h: 'A legend' },
    { p: 'There is a famous story that on his deathbed he said he had offended God and mankind by not working at his art as he should have. It comes from Vasari, who wrote it decades later and was not there. Richter, who edited the notebooks, called the scene "demonstrably fictitious". It is a legend, and this site treats it as one.' },
    { p: 'What he did write, over and over, when he had a new pen to try, was a question.' },
    { q: 'Tell me if anything was ever done.', ref: 'Richter 1365' },
  ],
};
