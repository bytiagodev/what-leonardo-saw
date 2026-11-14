// The book: the opening, six chapters in the order of his life, and the epilogue. docs/nine/02-story.md sets the order.
// Each chapter's text is its own file here. Slugs and addresses never change; only the order and the numerals do.
import inventions from './inventions.js';
import unnoticed from './unnoticed.js';
import unfinished from './unfinished.js';
import advanced from './advanced.js';
import bestAndWorst from './best-and-worst.js';
import hisWords from './his-words.js';
import after from './after.js';

// The question each chapter answers, and where he is while it is asked. Places and years: Wikipedia,
// "Leonardo da Vinci" (wikiLeonardo), and the dates already sourced inside each chapter.
const asked = {
  inventions: { question: 'Did his inventions help build the things we use today?', where: 'Milan, at the court of its ruler. 1482 to 1499' },
  unnoticed: { question: 'What goes unnoticed about him?', where: 'His own household in Milan, then on the road with Cesare Borgia. 1490 to 1502' },
  unfinished: { question: 'Why did he leave so much unfinished?', where: 'Florence and Milan, with paintings owed to both. About 1480 to 1506' },
  advanced: { question: 'How was he so advanced for his time?', where: 'Florence, Milan and Rome: the years of the dissections. 1506 to 1513' },
  'best-and-worst': { question: 'What was he best at, and least good at?', where: 'Looking back over all of it' },
  'his-words': { question: 'What did he actually write?', where: 'Rome, then France. 1508 to 1519' },
};

// The sentence on a bare leaf that hands each part over to the next. Keyed by the part it follows.
// Sources: wikiLeonardo (1482, Milan; died in France, 1519; Melzi his pupil), R1340 (the letter), R1458 (the boy),
// R1448 (skating in Flanders), records (the friar, 1501), R1566 (the will leaves Melzi the books).
export const hinges = {
  opening: 'At thirty he left Florence for Milan, and wrote the Duke a letter to say what he could do. Almost none of it was painting.',
  inventions: 'The machines were what he offered the Duke. They are not what fills the notebooks. Turn the same pages and you find a household, and in it a boy.',
  unnoticed: 'A man who wanted to know how people skate in Flanders was being paid to finish paintings. His patrons noticed.',
  unfinished: 'In 1501 a friar reported that mathematics had put him off the brush. So what was he doing instead?',
  advanced: 'The best observer of his time. That is a large claim, so it should be weighed against what he did badly.',
  'best-and-worst': 'The best of him went onto paper that nobody read. It is time to read it.',
  'his-words': 'He died in France in 1519. He left the pages to a pupil.',
};

const numerals = ['I', 'II', 'III', 'IV', 'V', 'VI'];
const text = [inventions, unnoticed, unfinished, advanced, bestAndWorst, hisWords];

export const chapters = text.map((page, i) => ({ ...page, ...asked[page.slug], number: i + 1, numeral: numerals[i] }));

// The epilogue: a part of the book with no question and no numeral.
export const epilogue = after;

// Every part of the book that has an address, in reading order.
export const parts = [...chapters, epilogue];

// The title of the document at each address. The address and the title change as the reader moves.
export const bookTitle = 'Dimmi: six honest questions about Leonardo da Vinci';
export const titles = Object.fromEntries([['opening', bookTitle], ...parts.map((p) => [p.slug, `${p.question ?? p.title} | Dimmi`])]);

// A page is a run of text on one paper, broken by drawings. A sheet changes the paper for what follows it.
// A plate (a painting) does not: paintings are shown as pictures on the page, never as its ground.
export function segments(chapter) {
  const out = [];
  let paper = chapter.paper;
  let run = null;
  for (const block of chapter.blocks) {
    if (block.sheet || block.plate) {
      // A subhead directly above a drawing belongs to it, and moves onto the drawing's paper with it.
      let heading = null;
      if (run && run.blocks.length && run.blocks[run.blocks.length - 1].h) {
        heading = run.blocks.pop().h;
        if (!run.blocks.length) out.pop();
      }
      run = null;
      const before = paper;
      if (block.sheet) paper = block.sheet;
      out.push({ kind: block.sheet ? 'sheet' : 'plate', paper, before, block, heading });
    } else if (block.writing) {
      // The page written out is a part of its own, between the paragraphs that introduce it and those that follow.
      run = null;
      out.push({ kind: 'writing', paper, before: paper });
    } else {
      if (!run) { run = { kind: 'text', paper, before: paper, blocks: [] }; out.push(run); }
      run.blocks.push(block);
    }
  }
  return out;
}
