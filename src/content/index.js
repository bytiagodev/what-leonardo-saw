// What the site shows today: the opening and one chapter, "Did his inventions help build the things we use today?"
// (docs/rules.md, "The plan"). unnoticed.js and the files of the fourth build (unfinished, advanced, best-and-worst,
// his-words, after) are kept as material and are not shown anywhere.
import { opening } from './opening.js';
import { inventions } from './inventions.js';

export const chapters = [inventions];

export const titles = {
  opening: 'Dimmi: a book about Leonardo da Vinci',
  ...Object.fromEntries(chapters.map((c) => [c.slug, `${c.question} | Dimmi`])),
};

/** Every part of the site that rests on sources, in reading order, with the sheets it shows. */
export const parts = [{ slug: 'opening', name: 'The opening', sheets: [opening.look.sheet] }, ...chapters.map((c) => ({ slug: c.slug, name: c.question, sheets: [opening.look.sheet] }))];
