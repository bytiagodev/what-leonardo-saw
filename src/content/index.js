// What the site shows today: the opening and one chapter, "What goes unnoticed about him?" (docs/rules.md, "The plan").
// The other files in this folder (inventions, unfinished, advanced, best-and-worst, his-words, after) are the text of
// the fourth build. They are kept as material and are not shown anywhere.
import { opening } from './opening.js';
import { unnoticed } from './unnoticed.js';

export const chapters = [unnoticed];

export const titles = {
  opening: 'Dimmi: a book about Leonardo da Vinci',
  ...Object.fromEntries(chapters.map((c) => [c.slug, `${c.question} | Dimmi`])),
};

/** Every part of the site that rests on sources, in reading order. */
export const parts = [{ slug: 'opening', name: 'The opening', sheets: [opening.look.sheet] }, ...chapters.map((c) => ({ slug: c.slug, name: c.question, sheets: [c.look.sheet, c.page.sheet] }))];
