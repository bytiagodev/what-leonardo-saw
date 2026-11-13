// Chapter 4. Third script. The parts of him that do not fit the poster.

export default {
  slug: 'unnoticed',
  paper: 'imola',
  lede: [
    'The parts that do not fit the poster of the genius inventor: a town map, a wax cast, his lists of things to find out, his temper, and his jokes.',
    'None of them is famous. Together they show the man better than the flying machines do.',
  ],
  blocks: [
    { h: 'A map you could still use' },
    { sheet: 'imola', view: 'main', phone: 'town',
      caption: 'The town of Imola, drawn in 1502, seen from directly above. Every street and block is there, the walls, the moat in blue, the fortress at the lower left, and the river bending past.' },
    { p: 'Maps of towns at that time were symbolic, with the churches drawn large because they mattered. This one is a measurement. He paced out the streets and took compass bearings, and drew the town as it would look from a height no one could reach.' },
    { p: 'The Royal Collection, which holds it, says it "may still be used to find one\'s way around Imola today". The small notes in the margins give directions and distances to other towns:' },
    { q: 'Imola, as regards Bologna, is five points from the West, towards the North West, at a distance of 20 miles.', ref: 'Richter 1050' },

    { h: 'A sculptor\'s trick, used on a brain' },
    { sheet: 'brain', view: 'strip',
      caption: 'Studies of the brain, about 1509. On the left a head cut in half. In the middle, the hollow chambers inside the brain, seen from above.' },
    { p: 'Inside the brain are hollow chambers, and he wanted their real shape. So he borrowed a method from sculpture. He injected molten wax into the chambers and let it set, which gave him a cast of the hollow. It is a casting technique turned into an experiment, and the drawing in the middle of this sheet is what it showed him.' },

    { h: 'Things he wanted to know' },
    { p: 'His notebooks are full of notes to himself. They are not plans for inventions. They are questions, and most have no use at all.' },
    { q: 'Describe the tongue of the woodpecker and the jaw of the crocodile.', ref: 'Richter 819' },
    { q: 'Ask Benedetto Portinari how the people go on the ice in Flanders.', ref: 'Richter 1448' },

    { h: 'His temper' },
    { p: 'In 1490 a ten-year-old boy called Giacomo came to live in his house. Within two days the boy had stolen from him. Leonardo wrote down what he thought of him:' },
    { q: 'Thief, liar, obstinate, glutton.', ref: 'Richter 1458' },

    { h: 'His jokes' },
    { p: 'He was a court entertainer as well as a painter, and fables, jests and riddles fill pages of his notebooks. One is about the poet Petrarch and his love of the laurel, the bay tree:' },
    { q: 'If Petrarch was so fond of bay, it was because it is of a good taste in sausages and with tunny.', ref: 'Richter 1332' },

    { h: 'Prophecies that are riddles' },
    { p: 'He also wrote "prophecies": solemn predictions of terrible things, each with an ordinary answer. Read the first one before you read what he meant.' },
    { riddles: [
      { q: 'Men will speak with each other from the most remote countries, and reply.', a: 'Of writing letters from one country to another.', ref: 'Richter 1296' },
      { q: 'Men will walk and not stir, they will talk to those who are not present, and hear those who do not speak.', a: 'Of dreaming.', ref: 'Richter 1295' },
      { q: 'The masters of estates will eat their own labourers.', a: 'Of oxen, which are eaten.', ref: 'Richter 1295' },
      { q: 'Huge bodies will be seen, devoid of life, carrying, in fierce haste, a multitude of men to the destruction of their lives.', a: 'Of ships which sink.', ref: 'Richter 1295' },
      { q: 'Shapes and figures of men and animals will be seen following these animals and men wherever they flee.', a: 'Of a man\'s shadow which moves with him.', ref: 'Richter 1295' },
    ] },
    { p: 'Most people today read the first one and think of the telephone. He meant letters. People have been reading their own century into Leonardo ever since, which is how a painter who published nothing came to be called the inventor of the modern world.' },
  ],
};
