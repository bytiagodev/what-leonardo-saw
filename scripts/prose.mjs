// Reads the built pages the way Strunk would. Run it after a build: npm run prose
// It fails on filler, on em dashes and on sentences too long to say in one breath. It warns about the passive.
import { readFileSync, readdirSync } from 'node:fs';

const FILLER = ['quiet', 'quietly', 'very', 'really', 'truly', 'simply', 'just', 'actually', 'basically', 'literally', 'honest', 'honestly', 'timeless', 'profound', 'profoundly', 'tapestry', 'testament', 'delve', 'journey', 'realm', 'remarkable', 'remarkably', 'incredible', 'fascinating', 'stunning', 'breathtaking', 'genius', 'visionary', 'whisper', 'whispers', 'dance', 'dances', 'intricate', 'nuanced', 'seamless', 'elevate', 'unlock', 'unleash', 'harness', 'crucial', 'vital', 'in order to', 'the fact that', 'needless to say', 'it is worth noting', 'at its core', 'more than just', 'not only', 'there is something', 'somehow', 'ultimately', 'arguably', 'perhaps', 'rather', 'quite', 'in a sense', 'a sense of', 'speaks to', 'stands as', 'serves as', 'invites', 'beautifully', 'effortlessly', 'meticulous', 'meticulously'];
const LONG = 34;
let bad = 0;

const text = (html) => html
  .replace(/<(script|style|noscript|head)[\s\S]*?<\/\1>/g, ' ')
  .replace(/<blockquote[\s\S]*?<\/blockquote>/g, ' ') // his words are his
  .replace(/<\/(p|h1|h2|h3|li|figcaption|label|button|span)>/g, '\n').replace(/<[^>]+>/g, '')
  .replace(/&#39;|&#x27;/g, "'").replace(/&quot;|&#34;/g, '"').replace(/&amp;/g, '&');

const files = readdirSync('dist', { recursive: true }).map(String).filter((f) => f.endsWith('.html'));
for (const file of files) {
  const html = readFileSync(`dist/${file}`, 'utf8'), body = text(html);
  const lines = body.split('\n').map((l) => l.replace(/\s+/g, ' ').trim()).filter(Boolean);
  let words = 0;
  if (/\u2014|&mdash;/.test(html)) { bad++; console.log(`${file}: an em dash`); }
  for (const line of lines) {
    words += line.split(' ').length;
    for (const f of FILLER) if (new RegExp(`\\b${f}\\b`, 'i').test(line)) { bad++; console.log(`${file}: "${f}" in: ${line.slice(0, 110)}`); }
    for (const s of line.split(/(?<=[.?!:])\s+(?=[A-Z"])/)) {
      const n = s.split(' ').length;
      if (n > LONG && !s.includes('http')) { bad++; console.log(`${file}: ${n} words: ${s}`); }
      if (file === 'index.html' && /\b(is|are|was|were|been|be) (\w+ed|drawn|made|given|known|seen|built|held|cut)\b/.test(s)) console.log(`  passive? ${s}`);
    }
  }
  console.log(`${file}: ${words} words`);
}
if (bad) { console.log(`${bad} to fix`); process.exit(1); }
