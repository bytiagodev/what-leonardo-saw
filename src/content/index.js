// The six chapters, in order. Questions come from src/data/chapters.js; the text of each page is its own file here.
import { chapters as list } from '../data/chapters.js';
import advanced from './advanced.js';
import inventions from './inventions.js';
import bestAndWorst from './best-and-worst.js';
import unnoticed from './unnoticed.js';
import unfinished from './unfinished.js';
import hisWords from './his-words.js';

const text = [advanced, inventions, bestAndWorst, unnoticed, unfinished, hisWords];
export const ordinals = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth'];

export const chapters = list.map((c, i) => {
  const page = text.find((t) => t.slug === c.slug);
  if (!page) throw new Error(`No text for chapter ${c.slug}`);
  return { ...page, question: c.question, number: i + 1, ordinal: ordinals[i] };
});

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
