// Chapter 5: his life down the page. The seven works are the rows of the timeline table in chapters.js;
// this file adds the year each one starts under, the years it stayed open, and which drawing shows it.
// `from` and `to` are the span given in the script, used only to say what else was still open in a given year.

export const works = [
  { key: 'Saint Jerome', year: 'About 1480', from: 1480, to: 1490, sheet: 'saint-jerome', view: 'strip', name: 'Saint Jerome' },
  { key: 'Adoration of the Magi', year: '1481', from: 1481, to: 1482, sheet: 'adoration', view: 'work', name: 'The Adoration of the Magi' },
  { key: 'The Sforza horse', year: '1482', from: 1482, to: 1499, sheet: 'sforza-horse', view: 'strip', name: 'The Sforza horse', study: 'A study for it. The horse itself no longer exists.',
    words: { text: '"Of the horse I will say nothing because I know the times."', ref: 'Richter 723' } },
  { key: 'Anatomy treatise', year: '1489', from: 1489, to: 1519, sheet: 'anatomy-treatise', view: 'strip', name: 'The anatomy treatise', study: 'One of its sheets.' },
  { key: 'The Last Supper', year: 'The 1490s', from: 1490, to: 1499, sheet: 'last-supper', view: 'strip', name: 'The Last Supper' },
  { key: 'Mona Lisa', year: '1503', from: 1503, to: 1517, sheet: 'mona-lisa', view: 'strip', name: 'The Mona Lisa' },
  { key: 'Battle of Anghiari', year: '1504', from: 1504, to: 1505, sheet: 'anghiari-study', view: 'strip', name: 'The Battle of Anghiari', study: 'A study for it. The painting no longer exists.' },
];

// What else was still open in the year a work began.
export function stillOpen(work) {
  return works.filter((w) => w !== work && w.from <= work.from && w.to >= work.from).map((w) => w.name);
}
