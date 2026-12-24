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

const sheetsOf = (list) => [...new Set(list.flatMap((p) => (p.plate ? [p.plate.sheet ?? opening.look.sheet] : p.picture ? [p.picture.id] : [])))];

/** Every part of the site that rests on sources, in reading order, with the images it shows. */
export const parts = [{ slug: 'opening', name: 'The opening', sheets: [...new Set([opening.look.sheet, ...sheetsOf(opening.parts)])] }, ...chapters.map((c) => ({ slug: c.slug, name: c.question, sheets: sheetsOf(c.parts) }))];
