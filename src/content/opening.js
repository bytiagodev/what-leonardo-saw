// The opening (docs/nine/08-chapters/0-opening.md). Scenes and moments, like every chapter.
// 0.1 and 0.2 are one scene: the water sheet draws itself on a stage the height of the screen, the title and the
// phrase appear in its open paper, and the stage then settles to its normal height while the reader is walked round
// the sheet. Then three text leaves: the name, who he was, the six questions.
// Sources: Royal Collection Trust, RCIN 912579 (rct912579, opened in a browser 19 November 2026: the date, the
// fold); Wikipedia, "Leonardo da Vinci" (wikiLeonardo, opened 19 November 2026: birth, parents, Vinci, Verrocchio,
// schooling); Richter 389, 1360, 1363, 1365, 1366, 1368 (his words, and Richter's note on 1368).
// Everything kept from the third script is marked "Kept" in the brief and sourced as before.
// Cut (24 November 2026): that he wrote Richter 1365 "again and again ... to try out a new pen". Richter gives no note on
// 1365; "evidently to try a pen" is his note on a signature, Richter 1368. Cut in chapters III and VI too.

// His note on the water sheet, Richter 389: read in the moment about it, and the English of its mirror block.
const NOTE = 'Observe the motion of the surface of the water which resembles that of hair, and has two motions, of which one goes on with the flow of the surface, the other forms the lines of the eddies; thus the water forms eddying whirlpools one part of which are due to the impetus of the principal current and the other to the incidental motion and return flow.';

export const opening = {
  title: 'Dimmi',
  description: 'Six honest questions about Leonardo da Vinci, answered from his own drawings and his own words.',
  phrase: 'Tell me if anything was ever done.',
  sheet: 'water-sheet',

  // Where our two lines are set on the sheet, in the scan's original pixels: the open paper at the top centre, and
  // the gap between the man and the water (measured on the grid, docs/nine/07-sheets.md). `size` is the type size in
  // original pixels, so the words keep their place and their proportion to the drawing at every width.
  on: {
    title: { x: 700, y: 150, w: 490, size: 165 },
    phrase: { x: 1008, y: 505, w: 205, size: 34 },
    // On a return visit, the reading mark under the phrase, in the same gap (docs/nine/04-interface.md).
    carry: { x: 1008, y: 672, w: 205, size: 26 },
  },

  scenes: [
    {
      scene: 'open', sheet: 'water-sheet', name: 'One of his sheets', hero: true, drawTime: 6600, fade: 0.08,
      // The camera stays inside the sheet's paper: the main window takes in a strip of the mount along the top and
      // the left (measured on the grid: the paper starts at 100 across and 125 down).
      window: { x: 106, y: 130, w: 1758, h: 1265 },
      // The view while the sheet fills the screen: from the top of the paper, so the title's paper is in it.
      heroView: { x: 106, y: 130, w: 1758, h: 900 },
      // His handwriting that can be turned round (docs/nine/04-interface.md, "Mirror and read").
      // The note runs from 1028 to 1508 across and 1005 to 1400 down; its top right corner holds the tail of a water
      // study, which turns with it.
      hands: [{ id: 'note', x: 1018, y: 996, w: 496, h: 404, ref: 'Richter 389', en: NOTE }],
      moments: [
        { id: 'open-sheet', view: 'whole', text: [
          { p: 'This is one of his sheets. An old man sits with his chin on his hand. Beside him water pours past a board and curls into eddies, drawn four times. Nobody knows whether the two drawings belong together.' },
          { p: 'The title and the question that were set in its open paper are ours. The question’s words are his, from another page of his notebooks: Richter 1365.' },
        ] },
        { id: 'open-man', view: { x: 380, y: 180, w: 560, h: 460 }, phone: { x: 340, y: 140, w: 640, h: 560 }, text: [
          { p: 'The man is old: bald on top, with curls left round the back of his head and a long beard. He sits in profile with his legs crossed and his chin propped on his hand, and a staff leans against him.' },
          { p: 'He seems to be watching the water. The Royal Collection, which owns the sheet, says that is an illusion: the sheet was folded when the drawings were made, so the two were drawn on different halves of it. It dates the sheet to about 1512, when Leonardo was about sixty.' },
        ] },
        { id: 'open-water', view: { x: 1180, y: 560, w: 720, h: 480 }, phone: { x: 1180, y: 160, w: 720, h: 990 }, marks: [{ id: 'eddy', ring: { cx: 1390, cy: 842, rx: 205, ry: 150, turn: 35 } }], text: [
          { p: 'Beside him, water pours past a board and curls. He drew it four times, and no two are alike.' },
          { p: 'At the top it streams past the board in long combed lines. In the middle there is no board, only one loose coil. At the lower left, ringed in chalk, it drops behind the board into a tight oval whirl and pulls out into straight strands. At the lower right the board is a solid block, and the water behind it breaks into a mass of round curls.' },
        ] },
        { id: 'open-note', view: { x: 1000, y: 990, w: 520, h: 410 }, marks: [{ id: 'note', under: { x1: 1062, y1: 990, x2: 1345, y2: 985 } }], text: [
          { p: 'The note beneath the water is about the water:' },
          { q: NOTE, ref: 'Richter 389' },
          { p: 'It is written backwards. Tap it.', tap: 'note' },
        ] },
        { id: 'open-pages', view: 'whole', text: [
          { p: 'His pages are like this: a drawing, and beside it, in handwriting that runs backwards, what he was thinking. Most books and websites show the drawing and leave out the words. This one reads both.' },
          { p: 'The order in which the lines appeared just now is ours. Nobody recorded his.' },
        ] },
      ],
    },
    {
      scene: 'dimmi', name: 'Dimmi',
      moments: [
        { id: 'dimmi-word', title: 'Dimmi', text: [
          { p: '<i>Dimmi</i> is Italian for “tell me”. Among his short notes is the line “Tell me if anything was ever done”. It is the nearest thing he left to a motto, and it is a question.' },
          { p: 'So this is a book of six questions put to him, in the order of his life. Each is answered from what he drew and what he wrote, with the unflattering parts left in.' },
          { deep: {
            title: 'Tell me, tell me',
            intro: 'Richter prints these lines among his short notes, and gives no note of his own on them. Two entries further on is a signature, “Maestro Leonardo of Florence”, which Richter says Leonardo wrote on a sheet of short notes “evidently to try a pen”.',
            passages: [
              { q: 'Tell me how the things happened.', ref: 'Richter 1360' },
              { q: 'Tell me if anything was ever done.', ref: 'Richter 1365' },
              { q: 'Tell me if ever I did a thing which me ....', ref: 'Richter 1366' },
            ],
          } },
        ] },
      ],
    },
    {
      scene: 'who', name: 'Who he was',
      moments: [
        { id: 'who-born', title: 'Who he was', year: '1452', text: [
          { p: 'He was born on 15 April 1452, in or close to Vinci, a hill town about 35 kilometres from Florence. His parents were not married. His mother, Caterina, was a young peasant woman; his father, Piero, was a notary. Each married someone else the year after he was born.' },
          { p: 'Tax records show that by 1457 he was living in the household of his grandfather, Antonio. In the mid-1460s the family moved to Florence.' },
        ] },
        { id: 'who-kite', text: [
          { p: 'He left one memory of his childhood, and it is a strange one.' },
          { q: 'This writing distinctly about the kite seems to be my destiny, because among the first recollections of my infancy, it seemed to me that, as I was in my cradle, a kite came to me and opened my mouth with its tail, and struck me several times with its tail inside my lips.', ref: 'Richter 1363' },
        ] },
        { id: 'who-workshop', year: 'about 1466', text: [
          { p: 'At about fourteen he went as a studio boy into the workshop of Andrea del Verrocchio, the leading painter and sculptor in Florence, and by seventeen he was an apprentice there. Verrocchio made bronzes as well as paintings, and Leonardo may have been the model for his bronze David.' },
          { p: 'The training went well beyond painting: drawing, sculpture and modelling, but also metal working, plaster casting, chemistry, mechanics and woodwork.' },
        ] },
        { id: 'who-latin', text: [
          { p: 'His schooling was basic and informal: reading, writing and arithmetic, in Italian, not in the Latin of the learned. The scholars of his day held it against him, and he answered them in his notebooks.' },
        ] },
        { id: 'who-left', text: [
          { p: 'He is remembered as a painter, though fewer than twenty paintings are firmly his. Most of what he left is paper. The largest collection alone, the Codex Atlanticus in Milan, has about 1,200 sheets: anatomy, water, flight, light, machines, fables, jokes and lists of things to find out. He wrote from right to left, with his left hand, so his pages read in a mirror.' },
        ] },
        { id: 'who-book', text: [
          { p: 'He planned books and finished none. After he died the notebooks were scattered, and not all of them survive. What survives shows someone more interesting than the prophet on the posters: a man who looked harder than anyone, was often wrong, left most things unfinished, and knew it.' },
        ] },
      ],
    },
    {
      scene: 'questions', name: 'Six questions',
      moments: [
        { id: 'questions', text: [
          { p: 'In Milan, at thirty, asking a duke for work: <a class="chalk-link" href="/inventions">did his inventions help build the things we use today?</a> In his own house, with a boy who stole from him: <a class="chalk-link" href="/unnoticed">what goes unnoticed about him?</a> In Florence and Milan, with paintings owed to both: <a class="chalk-link" href="/unfinished">why did he leave so much unfinished?</a> In the years when he cut open bodies to draw them: <a class="chalk-link" href="/advanced">how was he so advanced for his time?</a> Looking back over all of it: <a class="chalk-link" href="/best-and-worst">what was he best at, and least good at?</a> And at the end, in Rome and then in France: <a class="chalk-link" href="/his-words">what did he actually write?</a>' },
        ] },
      ],
    },
  ],
};
