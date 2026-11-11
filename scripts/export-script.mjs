// Writes docs/script.md from the site's own text in src/content/, so the script and the site cannot drift apart.
// Usage: npm run script
import { writeFileSync } from 'node:fs';
import { chapters } from '../src/content/index.js';
import { opening } from '../src/content/opening.js';
import { pageSources } from '../src/content/sources-by-page.js';

const plain = (html) => html.replace(/<\/?i>/g, '*').replace(/<[^>]+>/g, '');
const out = [];
const say = (...lines) => out.push(...lines, '');

say('# Dimmi: the script, third version');
say('Written on 11 November 2026 from his own sheets and his own words, after Tiago rejected the second version as a rearrangement of the first. This file is generated from `src/content/` by `npm run script`: the text below is exactly the text on the site. Edit the content files, not this file.');
say('## What changed from the earlier scripts');
say(
  '- **Every chapter is an essay with an argument,** read in one column from top to bottom. The earlier versions were a few lines of evidence and a game.',
  '- **Every drawing is explained:** what it shows, what he wrote on or about it, what he was trying to do, and whether it works.',
  '- **No games.** No bets, no ranking, no reveal-the-answer. The only things a visitor operates are the mirror, the whole-sheet view, and the page that is written out in chapter 6.',
  '- **The opening introduces him** and does not give the answers away.',
  '- **The hero is a sheet where his drawing and his writing are both in view,** not the pen trial, whose only scan is too small to read.',
  '- **Paintings are pictures on the page.** A painting never sets the colour of the page.',
  '- **Sources are on their own page,** linked from the foot of every page.',
);

say('## The opening');
say(`**${opening.title}**`, '', `> ${opening.phrase}`, '>', `> ${opening.phraseRef}`);
say(`*Hero: the sheet \`${opening.sheet}\`, with the title and the phrase written in its open paper.*`);
for (const p of opening.looking) say(p);
say(`> ${opening.wrote}`, '>', `> ${opening.wroteRef}`);
say(opening.after);
for (const s of opening.sections) { say(`### ${s.h}`); for (const p of s.p) say(plain(p)); }
say('### The six questions');
say('Each is shown above its own drawing, with one line on what the page contains. No answers are given here.');
for (const c of chapters) say(`- **${c.question}** ${opening.bands[c.slug].find} *(drawing: \`${opening.bands[c.slug].sheet}\`)*`);

for (const c of chapters) {
  say(`## Chapter ${c.number}: ${c.question}`);
  say(`*Address: \`/${c.slug}\`. Paper: \`${c.paper}\`.*`);
  for (const p of c.lede) say(p);
  for (const b of c.blocks) {
    if (b.h) say(`### ${b.h}`);
    if (b.p) say(plain(b.p));
    if (b.q) say(...(b.lead ? [b.lead, ''] : []), `> ${b.q}`, '>', `> ${b.ref}`);
    if (b.sheet || b.plate) say(`*${b.sheet ? 'Drawing' : 'Painting'}: \`${b.sheet ?? b.plate}\`, view \`${b.view ?? 'strip'}\`${b.marks ? ', with chalk marks' : ''}.* ${b.caption}`);
    if (b.steps) say(...b.steps.map((s, i) => `${i + 1}. ${s}`));
    if (b.dates) say(...b.dates.map(([y, w]) => `- **${y}** ${w}`));
    if (b.riddles) say(...b.riddles.map((r) => `- "${r.q}" He meant: ${r.a} (${r.ref})`));
    if (b.writing) say('*The Vitruvian page, written out: the two blocks of his handwriting appear line by line, right to left, and the English of Richter 343 keeps pace. Text in `src/components/Writing.astro`.*');
  }
  say(`*Sources for this page: ${pageSources[c.slug].join(', ')}.*`);
}

writeFileSync(new URL('../docs/script.md', import.meta.url), out.join('\n'));
console.log(`docs/script.md: ${out.join(' ').split(/\s+/).length} words`);
