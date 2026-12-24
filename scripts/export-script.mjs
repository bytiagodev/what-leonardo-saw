// Writes docs/script.md from the site's own text in src/content/, so the script and the site cannot drift apart.
// Usage: npm run script
import { writeFileSync } from 'node:fs';
import { chapters } from '../src/content/index.js';
import { opening } from '../src/content/opening.js';
import { pageSources } from '../src/content/sources-by-page.js';

const plain = (html) => html.replace(/<\/?i>/g, '*');
const out = [];
const say = (...lines) => { for (const l of lines) out.push(l, ''); };
const show = (parts) => { for (const p of parts) say(...(p.plate ?? p.picture ? [`*[Picture: ${(p.plate ?? p.picture).alt}]*`] : p.text.map(plain))); };
const sources = (slug) => say(`*Sources: ${pageSources[slug].join(', ')}.*`);

say('# Dimmi: the text', 'Generated from `src/content/` by `npm run script`. Edit the content files, not this file.');
say('## The opening', `*On the drawing \`${opening.look.sheet}\`:* ${opening.title}. ${opening.look.phrase.text}`);
show(opening.parts);
sources('opening');
for (const c of chapters) {
  say(`## ${c.question}`, `*Address: \`/${c.slug}\`.*`);
  show(c.parts);
  sources(c.slug);
}
writeFileSync(new URL('../docs/script.md', import.meta.url), `${out.join('\n').trim()}\n`);
console.log(`docs/script.md: ${out.join(' ').split(/\s+/).length} words`);
