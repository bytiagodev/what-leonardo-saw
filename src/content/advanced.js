// Chapter IV. How was he so advanced for his time?
// Scenes and moments built from the third script's text, in the order of docs/nine/08-chapters/4-advanced.md:
// looking (the shells), borrowing a trick (the brain, moved here from chapter II), testing (the heart), the limit.
// The line "The sun does not move" moved here from chapter VI.

export default {
  slug: 'advanced',
  paper: 'aortic-valve',
  lede: [
    'He had no secret knowledge, and he was not ahead in everything. What he had was a habit. He trusted what he could see and test over what the books said, and he drew what he saw more exactly than anyone alive.',
    'Where he could look closely for a long time, he sometimes reached conclusions that took others centuries. Where he could not look, he repeated the mistakes of his age. Two examples show the habit working, on subjects that have nothing else in common: sea shells and the human heart.',
  ],
  scenes: [
    {
      scene: 'habit', name: 'The habit, in his own words',
      moments: [
        { id: 'habit-scholars', title: 'The habit, in his own words', view: 'whole', text: [
          { p: 'He was not a scholar, and the scholars of his day let him know it. He could not quote the ancient authors the way they did. This is his answer to them.' },
        ] },
        { id: 'habit-11', view: 'whole', text: [
          { q: 'Though I may not, like them, be able to quote other authors, I shall rely on that which is much greater and more worthy: on experience, the mistress of their Masters. They go about puffed up and pompous, dressed and decorated with the fruits, not of their own labours, but of those of others.', ref: 'Richter 11' },
        ] },
        { id: 'habit-12', view: 'whole', text: [
          { p: 'And to those who would say he contradicted the authorities:' },
          { q: 'my works are the issue of pure and simple experience, who is the one true mistress.', ref: 'Richter 12' },
        ] },
      ],
    },
    {
      scene: 'shells', name: 'The shells in the mountains',
      moments: [
        { id: 'shells-fact', title: 'Looking: the shells in the mountains', view: 'whole', text: [
          { p: 'High in the hills of northern Italy, far from any sea, the rock is full of sea shells. Everyone knew this. There were two explanations. One was that Noah\'s Flood had carried them up there. The other was that they had simply grown in the rock, under the influence of the stars.' },
        ] },
        { id: 'shells-method', view: 'whole', text: [
          { p: 'He went and looked at them, and then took both explanations apart. He did it the way a detective would, by asking what each story would leave behind if it were true.' },
        ] },
        { id: 'shells-tops', view: 'whole', text: [
          { p: 'If a flood covering the mountains had dropped them, they would lie on the tops. They do not.' },
          { q: 'these shells, which always live near the sea-shore, should have been left on the mountains; and not such a little way from the foot of the mountains; nor all at one level, nor in layers upon layers.', ref: 'Richter 987' },
        ] },
        { id: 'shells-cockle', view: 'whole', text: [
          { p: 'Could the shellfish have climbed, following the water as it rose? He knew how a cockle moves. It ploughs a furrow in the sand and covers, he says, three to four arm\'s lengths a day. The Flood is said to have lasted forty days.' },
          { q: 'this creature, with so slow a motion, could not have travelled from the Adriatic sea as far as Monferrato in Lombardy, which is 250 miles distance, in 40 days.', ref: 'Richter 987' },
        ] },
        { id: 'shells-worms', view: 'whole', text: [
          { p: 'And if they had grown in the rock, they would all be alike. Instead he found the old beside the young, the broken beside the whole, crab claws without their bodies, shells with other shells stuck to them, and something almost nobody else would have noticed:' },
          { q: 'there are still to be found the traces of the worms which crawled upon them when they were not yet dry.', ref: 'Richter 990' },
        ] },
        { id: 'shells-rings', view: 'whole', text: [
          { p: 'He even points out that you can count a shell\'s age in its rings, as you can in the horns of a bull, so these animals lived for years where they lie. His conclusion is the one a geologist would give now: the hills were once a sea shore, and these are its dead, buried in mud that turned to stone.' },
        ] },
        { id: 'shells-steno', view: 'whole', text: [
          { p: 'Nicolas Steno reached the same conclusion in the mid-1600s and is remembered for it. Leonardo\'s argument sat unread in a notebook.' },
        ] },
      ],
    },
    {
      scene: 'brain', year: 'about 1509', sheet: 'brain', name: 'The brain',
      moments: [
        { id: 'brain-sheet', title: 'A sculptor\'s trick, used on a brain', view: 'whole', text: [
          { p: 'Studies of the brain, about 1509. On the left a head cut in half. In the middle, the hollow chambers inside the brain, seen from above.' },
        ] },
        { id: 'brain-problem', view: { x: 660, y: 90, w: 560, h: 640 }, text: [
          { p: 'Inside the brain are hollow chambers, and he wanted their real shape.' },
        ] },
        { id: 'brain-wax', view: { x: 660, y: 90, w: 560, h: 640 }, marks: [{ id: 'chambers', ring: { cx: 928, cy: 423, rx: 178, ry: 162, turn: -3 } }], text: [
          { p: 'So he borrowed a method from sculpture. He injected molten wax into the chambers and let it set, which gave him a cast of the hollow.' },
        ] },
        { id: 'brain-result', view: 'hold', keep: ['chambers'], text: [
          { p: 'It is a casting technique turned into an experiment, and the drawing in the middle of this sheet is what it showed him.' },
        ] },
      ],
    },
    {
      scene: 'heart', year: 'about 1512', sheet: 'aortic-valve', name: 'The valve of the heart',
      moments: [
        { id: 'heart-sheet', title: 'Testing: the valve of the heart', view: { x: 60, y: 15, w: 1150, h: 560 }, text: [
          { p: 'The top of a sheet on blue paper, about 1512. Down the left, the valve at the root of the aorta, drawn open and closed. In the middle, his notes. The two chalk rings mark steps 2 and 4 of the experiment described below.' },
        ] },
        { id: 'heart-question', view: { x: 60, y: 30, w: 330, h: 800 }, text: [
          { p: 'About 1512, when he was sixty, he wanted to know how the valve at the root of the aorta closes. Looking at a dead heart could not tell him, because the valve only works when blood is moving through it. So he built an experiment. The Royal Collection, which holds the sheet, sets out what he did.' },
        ] },
        { id: 'heart-1', view: { x: 60, y: 15, w: 400, h: 420 }, marks: [{ id: 'n1', numeral: { x: 290, y: 255, n: 1 } }], text: [
          { step: [1, 'He poured wax into the heart of an ox to get the true shape of the valve and the vessel above it.'] },
        ] },
        { id: 'heart-2', view: { x: 840, y: 40, w: 360, h: 520 }, keep: ['n1'], marks: [{ id: 'vessel', ring: { cx: 1022, cy: 290, rx: 150, ry: 250, turn: -3 } }, { id: 'n2', numeral: { x: 868, y: 150, n: 2 } }], text: [
          { step: [2, 'From the wax he made a mould, and had a glass model blown from it. The outline of the vessel is at the top right of the sheet, ringed and numbered 2.'] },
        ] },
        { id: 'heart-3', view: 'hold', keep: ['n1', 'vessel', 'n2'], text: [
          { step: [3, 'He pumped water through the glass with grass seeds in it, so that he could watch how the water moved. Above the valve it curled back on itself in eddies.'] },
        ] },
        { id: 'heart-4', view: { x: 420, y: 20, w: 440, h: 200 }, phone: { x: 370, y: 20, w: 520, h: 210 }, keep: ['n1', 'vessel', 'n2'], marks: [{ id: 'crumple', ring: { cx: 615, cy: 100, rx: 180, ry: 62, turn: -2 } }, { id: 'n4', numeral: { x: 400, y: 115, n: 4 } }], text: [
          { step: [4, 'He concluded that those eddies press the flaps open and then swing them shut. At the top of the sheet, ringed and numbered 4, he sketched how the flaps would crumple if the eddies were not there.'] },
        ] },
        { id: 'heart-above', view: { x: 40, y: 430, w: 1160, h: 460 }, text: [
          { p: 'Lower on the same sheet: the valve seen from above with its three flaps closed, and a heart.' },
        ] },
        { id: 'heart-right', view: 'whole', text: [
          { p: 'He was right. In 2014 a study in the <i>European Heart Journal</i>, which filmed blood moving in a living heart, was titled: "in vivo 4D-MRI confirms predictions of Leonardo da Vinci".' },
        ] },
        { id: 'limit-wall', title: 'Where the habit ran out', view: 'hold', text: [
          { p: 'The same sheet has a mistake on it. Just below the valve he draws the wall of the heart growing thicker, and the Royal Collection\'s note marks it as wrong.' },
        ] },
        { id: 'limit-blood', view: 'whole', text: [
          { p: 'More telling is what he never questioned. He worked out how a valve steers blood, but he still believed, as the books taught, that blood was used up by the muscles and that the lungs were there to cool the heart. Those were things he could not watch happening, so he had nothing to set against the books.' },
        ] },
      ],
    },
    {
      scene: 'sun', name: 'The sun does not move',
      moments: [
        { id: 'limit-sun', view: 'whole', text: [
          { p: 'Among the sums and the drawings there are single lines with nothing round them. Richter notes that this one, in the middle of some mathematics, is written in unusually large letters:' },
          { q: 'The sun does not move.', ref: 'Richter 886' },
        ] },
      ],
    },
    {
      scene: 'verdict', name: 'The honest size of it',
      moments: [
        { id: 'advanced-verdict', view: 'whole', text: [
          { p: 'That is the honest size of his advantage. He was not a prophet. He was the best observer of his time, and exactly as good as what he could get in front of his eyes.' },
        ] },
      ],
    },
  ],
};
