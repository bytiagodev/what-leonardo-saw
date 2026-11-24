// Writes docs/script.md from the site's own text in src/content/, so the script and the site cannot drift apart.
// The script follows the book: the opening, six chapters in the order of his life, the hinges between them, the epilogue.
// Usage: npm run script
import { writeFileSync } from 'node:fs';
import { chapters, epilogue, hinges } from '../src/content/index.js';
import { opening } from '../src/content/opening.js';
import { pageSources } from '../src/content/sources-by-page.js';

const plain = (html) => html.replace(/<\/?i>/g, '*').replace(/<[^>]+>/g, '');
const out = [];
const say = (...lines) => out.push(...lines, '');

say('# Dimmi: the script');
say('The third script (11 November 2026), set in the order of the rebuild brief of 13 November 2026 (`docs/nine/`): one book, the six questions in the order of his life, a sentence handing each chapter to the next, and an epilogue. This file is generated from `src/content/` by `npm run script`: the text below is exactly the text on the site. Edit the content files, not this file.');
say('## What changed from the earlier scripts');
say(
  '- **One book, not six pages.** Every address opens the same document at its own chapter, and each chapter ends on a hinge: one sentence that makes the next question necessary.',
  '- **The order of his life:** inventions (Milan, from 1482), what goes unnoticed, what he left unfinished, how he was so advanced, best and worst, his words, then what happened to the pages.',
  '- **Every chapter is an essay with an argument,** read in one column from top to bottom.',
  '- **Every drawing is explained:** what it shows, what he wrote on or about it, what he was trying to do, and whether it works.',
  '- **No games.** No bets, no ranking, no reveal-the-answer.',
  '- **The opening introduces him** and does not give the answers away.',
  '- **Paintings are pictures on the page.** A painting never sets the colour of the page.',
  '- **Sources are on their own page,** linked from the foot.',
);

// The scenes of a part, as text: shared by the opening and the chapters.
function scenes(list) {
  for (const s of list) {
    const stage = s.sheet ? `drawing \`${s.sheet}\`` : s.plate ? `painting \`${s.plate}\`` : 'text leaf';
    say(`### Scene: ${s.name}`, '', `*Scene \`${s.scene}\`, ${stage}.*`);
    for (const m of s.moments) {
      say(`#### ${m.title ?? m.id}`, '', `*Moment \`${m.id}\`, view \`${typeof m.view === 'string' ? m.view : JSON.stringify(m.view)}\`.*`);
      for (const b of m.text) {
        if (b.p) say(plain(b.p));
        if (b.q) say(...(b.lead ? [b.lead, ''] : []), `> ${b.q}`, '>', `> ${b.ref}`);
        if (b.lines) say(...(b.lead ? [b.lead, ''] : []), ...b.lines.map((t) => `> *${t}*`), '', `*${b.ref}*`);
        if (b.points) say(...(b.lead ? [b.lead, ''] : []), ...b.points.map(([n, t]) => `${n}. *${t}*`), '', `*${b.ref}*`);
        if (b.step) say(`${b.step[0]}. ${b.step[1]}`);
        if (b.steps) say(...b.steps.map((t, i) => `${i + 1}. ${t}`));
        if (b.finding) say(`**Finding:** ${b.finding}`);
        if (b.dates) say(...b.dates.map(([y, w]) => `- **${y}** ${w}`));
        if (b.riddles) say(...b.riddles.map((r) => `- "${r.q}" He meant: ${r.a} (${r.ref})`));
        if (b.deep) {
          say(`*Deep passage, opened in place:* **${b.deep.title}**`);
          if (b.deep.intro) say(b.deep.intro);
          for (const d of b.deep.passages) {
            if (d.lines) say(...d.lines.map((t) => `> *${t}*`), '', `*${d.ref}*`);
            else if (!d.ref) say(`> ${d.q}`);
            else say(`> ${d.q}`, '>', `> ${d.a ? `He meant: ${d.a}. ` : ''}${d.ref}`);
          }
        }
      }
    }
  }
}

say('## The opening');
say(`*Address: \`/\`. Paper: \`${opening.sheet}\`.*`);
say(`*First screen: the sheet \`${opening.sheet}\` draws itself; then the title is written in its open paper, and the phrase appears in the gap between the man and the water:*`);
say(`**${opening.title}**`, '', `> ${opening.phrase}`);
scenes(opening.scenes);
say(`*Hinge:* ${hinges.opening}`);
if (pageSources.opening?.length) say(`*Sources for this part: ${pageSources.opening.join(', ')}.*`);

for (const c of [...chapters, epilogue]) {
  say(c.numeral ? `## ${c.numeral}. ${c.question}` : `## Epilogue: ${c.title}`);
  say(`*Address: \`/${c.slug}\`. Paper: \`${c.paper}\`.${c.where ? ` ${c.where}.` : ''}*`);
  if (!c.scenes.length) say('*Not written yet.*');
  for (const p of c.lede) say(p);
  scenes(c.scenes);
  if (hinges[c.slug] && c !== epilogue) say(`*Hinge:* ${hinges[c.slug]}`);
  if (pageSources[c.slug]?.length) say(`*Sources for this part: ${pageSources[c.slug].join(', ')}.*`);
}

writeFileSync(new URL('../docs/script.md', import.meta.url), out.join('\n'));
console.log(`docs/script.md: ${out.join(' ').split(/\s+/).length} words`);
