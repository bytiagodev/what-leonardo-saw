// Chapter II. What goes unnoticed about him?
// Scenes and moments built from the third script's text, in the order of docs/nine/08-chapters/2-unnoticed.md.
// The brain and its wax cast moved to chapter IV. Most of this chapter's new material comes in task 15.

export default {
  slug: 'unnoticed',
  paper: 'imola',
  lede: [
    'The parts that do not fit the poster of the genius inventor: a town map, a wax cast, his lists of things to find out, his temper, and his jokes.',
    'None of them is famous. Together they show the man better than the flying machines do.',
  ],
  scenes: [
    {
      scene: 'boy', year: '1490', name: 'His temper',
      moments: [
        { id: 'boy-four-words', title: 'His temper', view: 'whole', text: [
          { p: 'In 1490 a ten-year-old boy called Giacomo came to live in his house. Within two days the boy had stolen from him. Leonardo wrote down what he thought of him:' },
          { q: 'Thief, liar, obstinate, glutton.', ref: 'Richter 1458' },
        ] },
      ],
    },
    {
      scene: 'court', name: 'His jokes',
      moments: [
        { id: 'court-job', title: 'His jokes', view: 'whole', text: [
          { p: 'He was a court entertainer as well as a painter, and fables, jests and riddles fill pages of his notebooks. One is about the poet Petrarch and his love of the laurel, the bay tree:' },
        ] },
        { id: 'court-petrarch', view: 'whole', text: [
          { q: 'If Petrarch was so fond of bay, it was because it is of a good taste in sausages and with tunny.', ref: 'Richter 1332' },
        ] },
      ],
    },
    {
      scene: 'prophecy', name: 'Prophecies that are riddles',
      moments: [
        { id: 'prophecy-what', title: 'Prophecies that are riddles', view: 'whole', text: [
          { p: 'He also wrote "prophecies": solemn predictions of terrible things, each with an ordinary answer. Read the first one before you read what he meant.' },
        ] },
        { id: 'prophecy-five', view: 'whole', text: [
          { riddles: [
            { q: 'Men will speak with each other from the most remote countries, and reply.', a: 'Of writing letters from one country to another.', ref: 'Richter 1296' },
            { q: 'Men will walk and not stir, they will talk to those who are not present, and hear those who do not speak.', a: 'Of dreaming.', ref: 'Richter 1295' },
            { q: 'The masters of estates will eat their own labourers.', a: 'Of oxen, which are eaten.', ref: 'Richter 1295' },
            { q: 'Huge bodies will be seen, devoid of life, carrying, in fierce haste, a multitude of men to the destruction of their lives.', a: 'Of ships which sink.', ref: 'Richter 1295' },
            { q: 'Shapes and figures of men and animals will be seen following these animals and men wherever they flee.', a: 'Of a man\'s shadow which moves with him.', ref: 'Richter 1295' },
          ] },
        ] },
        { id: 'prophecy-telephone', view: 'whole', text: [
          { p: 'Most people today read the first one and think of the telephone. He meant letters. People have been reading their own century into Leonardo ever since, which is how a painter who published nothing came to be called the inventor of the modern world.' },
        ] },
      ],
    },
    {
      scene: 'list', name: 'Things he wanted to know',
      moments: [
        { id: 'list-what', title: 'Things he wanted to know', view: 'whole', text: [
          { p: 'His notebooks are full of notes to himself. They are not plans for inventions. They are questions, and most have no use at all.' },
        ] },
        { id: 'list-woodpecker', view: 'whole', text: [
          { q: 'Describe the tongue of the woodpecker and the jaw of the crocodile.', ref: 'Richter 819' },
        ] },
        { id: 'list-milan', view: 'whole', text: [
          { q: 'Ask Benedetto Portinari how the people go on the ice in Flanders.', ref: 'Richter 1448' },
        ] },
      ],
    },
    {
      scene: 'map', year: '1502', sheet: 'imola', name: 'A map you could still use',
      moments: [
        { id: 'map-whole', title: 'A map you could still use', view: 'whole', text: [
          { p: 'The town of Imola, drawn in 1502, seen from directly above. Every street and block is there, the walls, the moat in blue, the fortress at the lower left, and the river bending past.' },
        ] },
        { id: 'map-town', view: { x: 2300, y: 1500, w: 1800, h: 1050 }, text: [
          { p: 'Maps of towns at that time were symbolic, with the churches drawn large because they mattered. This one is a measurement. He paced out the streets and took compass bearings, and drew the town as it would look from a height no one could reach.' },
        ] },
        { id: 'map-note', view: 'hold', text: [
          { p: 'The small notes in the margins give directions and distances to other towns:' },
          { q: 'Imola, as regards Bologna, is five points from the West, towards the North West, at a distance of 20 miles.', ref: 'Richter 1050' },
        ] },
        { id: 'map-use', view: 'whole', text: [
          { p: 'The Royal Collection, which holds it, says it "may still be used to find one\'s way around Imola today".' },
        ] },
      ],
    },
  ],
};
