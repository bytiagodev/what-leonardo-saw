// Chapter 1. Third script. One argument: his advantage was a habit of looking and testing.
// It is shown twice, on two different subjects, and then shown failing.

const ring = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(-3 ${cx} ${cy})"/>`;

export default {
  slug: 'advanced',
  paper: 'aortic-valve',
  lede: [
    'He had no secret knowledge, and he was not ahead in everything. What he had was a habit. He trusted what he could see and test over what the books said, and he drew what he saw more exactly than anyone alive.',
    'Where he could look closely for a long time, he sometimes reached conclusions that took others centuries. Where he could not look, he repeated the mistakes of his age. Two examples show the habit working, on subjects that have nothing else in common: sea shells and the human heart.',
  ],
  blocks: [
    { h: 'The habit, in his own words' },
    { p: 'He was not a scholar, and the scholars of his day let him know it. He could not quote the ancient authors the way they did. This is his answer to them.' },
    { q: 'Though I may not, like them, be able to quote other authors, I shall rely on that which is much greater and more worthy: on experience, the mistress of their Masters. They go about puffed up and pompous, dressed and decorated with the fruits, not of their own labours, but of those of others.', ref: 'Richter 11' },
    { p: 'And to those who would say he contradicted the authorities:' },
    { q: 'my works are the issue of pure and simple experience, who is the one true mistress.', ref: 'Richter 12' },

    { h: 'Looking: the shells in the mountains' },
    { p: 'High in the hills of northern Italy, far from any sea, the rock is full of sea shells. Everyone knew this. There were two explanations. One was that Noah\'s Flood had carried them up there. The other was that they had simply grown in the rock, under the influence of the stars.' },
    { p: 'He went and looked at them, and then took both explanations apart. He did it the way a detective would, by asking what each story would leave behind if it were true.' },
    { p: 'If a flood covering the mountains had dropped them, they would lie on the tops. They do not.' },
    { q: 'these shells, which always live near the sea-shore, should have been left on the mountains; and not such a little way from the foot of the mountains; nor all at one level, nor in layers upon layers.', ref: 'Richter 987' },
    { p: 'Could the shellfish have climbed, following the water as it rose? He knew how a cockle moves. It ploughs a furrow in the sand and covers, he says, three to four arm\'s lengths a day. The Flood is said to have lasted forty days.' },
    { q: 'this creature, with so slow a motion, could not have travelled from the Adriatic sea as far as Monferrato in Lombardy, which is 250 miles distance, in 40 days.', ref: 'Richter 987' },
    { p: 'And if they had grown in the rock, they would all be alike. Instead he found the old beside the young, the broken beside the whole, crab claws without their bodies, shells with other shells stuck to them, and something almost nobody else would have noticed:' },
    { q: 'there are still to be found the traces of the worms which crawled upon them when they were not yet dry.', ref: 'Richter 990' },
    { p: 'He even points out that you can count a shell\'s age in its rings, as you can in the horns of a bull, so these animals lived for years where they lie. His conclusion is the one a geologist would give now: the hills were once a sea shore, and these are its dead, buried in mud that turned to stone.' },
    { p: 'Nicolas Steno reached the same conclusion in the mid-1600s and is remembered for it. Leonardo\'s argument sat unread in a notebook.' },

    { h: 'Testing: the valve of the heart' },
    { sheet: 'aortic-valve', view: 'top', marks: ring(1015, 292, 150, 246) + '<text x="832" y="306">2</text>' + ring(585, 82, 172, 70) + '<text x="772" y="64">4</text>',
      caption: 'The top of a sheet on blue paper, about 1512. Down the left, the valve at the root of the aorta, drawn open and closed. In the middle, his notes. The two chalk rings mark steps 2 and 4 of the experiment described below.' },
    { p: 'About 1512, when he was sixty, he wanted to know how the valve at the root of the aorta closes. Looking at a dead heart could not tell him, because the valve only works when blood is moving through it. So he built an experiment. The Royal Collection, which holds the sheet, sets out what he did.' },
    { steps: [
      'He poured wax into the heart of an ox to get the true shape of the valve and the vessel above it.',
      'From the wax he made a mould, and had a glass model blown from it. The outline of the vessel is at the top right of the sheet, ringed and numbered 2.',
      'He pumped water through the glass with grass seeds in it, so that he could watch how the water moved. Above the valve it curled back on itself in eddies.',
      'He concluded that those eddies press the flaps open and then swing them shut. At the top of the sheet, ringed and numbered 4, he sketched how the flaps would crumple if the eddies were not there.',
    ] },
    { sheet: 'aortic-valve', view: 'strip', credit: false,
      caption: 'Lower on the same sheet: the valve seen from above with its three flaps closed, and a heart.' },
    { p: 'He was right. In 2014 a study in the <i>European Heart Journal</i>, which filmed blood moving in a living heart, was titled: "in vivo 4D-MRI confirms predictions of Leonardo da Vinci".' },

    { h: 'Where the habit ran out' },
    { p: 'The same sheet has a mistake on it. Just below the valve he draws the wall of the heart growing thicker, and the Royal Collection\'s note marks it as wrong.' },
    { p: 'More telling is what he never questioned. He worked out how a valve steers blood, but he still believed, as the books taught, that blood was used up by the muscles and that the lungs were there to cool the heart. Those were things he could not watch happening, so he had nothing to set against the books.' },
    { p: 'That is the honest size of his advantage. He was not a prophet. He was the best observer of his time, and exactly as good as what he could get in front of his eyes.' },
  ],
};
