// Richter's "The Notebooks of Leonardo da Vinci" (Project Gutenberg ebook 5000, public domain).
// The one source for his words on this site. Use this instead of quoting from memory.
//
//   node scripts/research/richter.mjs fetch
//       downloads the text once to originals/richter.txt (originals/ is not in git)
//   node scripts/research/richter.mjs find <max hits> <chars> <regex> [regex...]
//       searches, prints [paragraph number] and a snippet for every hit
//   node scripts/research/richter.mjs show <max chars> <number> [number...]
//       prints whole paragraphs by Richter number, footnotes included
//   node scripts/research/richter.mjs clean <number> [number...]
//       prints paragraphs with footnotes, manuscript sigla and italic marks removed,
//       ready to check against before pasting into src/content/
//
// Paragraph numbers are Richter's own. Cite them on the site as "Richter 1458".

import fs from 'fs';
import path from 'path';

const FILE = path.resolve('originals/richter.txt');
const URL = 'https://www.gutenberg.org/cache/epub/5000/pg5000.txt';
const [cmd, ...args] = process.argv.slice(2);

function load() {
  if (!fs.existsSync(FILE)) {
    console.error('originals/richter.txt is missing. Run: node scripts/research/richter.mjs fetch');
    process.exit(1);
  }
  return fs.readFileSync(FILE, 'utf8').replace(/\r/g, '');
}

function paragraph(t, n) {
  const a = t.indexOf('\n' + n + '.\n');
  if (a < 0) return null;
  const b = t.indexOf('\n' + (Number(n) + 1) + '.\n', a);
  return t.slice(a + String(n).length + 3, b < 0 ? a + 6000 : b);
}

// Removes nested [Footnote ...] blocks, which can contain brackets of their own.
function stripFootnotes(s) {
  let out = '';
  let depth = 0;
  for (let i = 0; i < s.length; i++) {
    if (depth === 0 && s.startsWith('[Footnote', i)) { depth = 1; i += 8; continue; }
    if (depth > 0) {
      if (s[i] === '[') depth++;
      else if (s[i] === ']') depth--;
      continue;
    }
    out += s[i];
  }
  return out;
}

if (cmd === 'fetch') {
  fs.mkdirSync(path.dirname(FILE), { recursive: true });
  const res = await fetch(URL, { headers: { 'User-Agent': 'static-site-build/1.0 (non-commercial)' } });
  if (!res.ok) { console.error('Download failed: ' + res.status); process.exit(1); }
  fs.writeFileSync(FILE, await res.text());
  console.log('Saved ' + FILE + ' (' + fs.statSync(FILE).size + ' bytes)');
} else if (cmd === 'find') {
  const [max, chars, ...patterns] = args;
  const t = load();
  const marks = [...t.matchAll(/\n(\d{1,4})\.\n/g)].map((m) => ({ n: Number(m[1]), i: m.index }));
  const numberAt = (i) => {
    let lo = 0, hi = marks.length - 1, a = -1;
    while (lo <= hi) { const mid = (lo + hi) >> 1; if (marks[mid].i <= i) { a = mid; lo = mid + 1; } else hi = mid - 1; }
    return a < 0 ? 0 : marks[a].n;
  };
  for (const p of patterns) {
    const re = new RegExp(p, 'gi');
    let count = 0, m;
    console.log('### ' + p);
    while ((m = re.exec(t)) && count < Number(max)) {
      const s = Math.max(0, m.index - 60), e = Math.min(t.length, m.index + Number(chars));
      console.log('[' + numberAt(m.index) + '] ' + t.slice(s, e).replace(/\s+/g, ' '));
      count++;
    }
    if (!count) console.log('(no hit)');
  }
} else if (cmd === 'show' || cmd === 'clean') {
  const t = load();
  const max = cmd === 'show' ? Number(args[0]) : Infinity;
  const numbers = cmd === 'show' ? args.slice(1) : args;
  for (const n of numbers) {
    let p = paragraph(t, n);
    console.log('=== ' + n);
    if (p === null) { console.log('NOT FOUND'); continue; }
    if (cmd === 'clean') {
      p = stripFootnotes(p)
        .replace(/_([^_]+)_/g, '$1')              // italic marks
        .replace(/\n[A-Z][A-Za-z. ]{0,14}\d+[ab]?\]\s*$/g, '') // trailing manuscript siglum, for example "S.K.M. III. 30a]"
        .replace(/\[\d+\]/g, '');                  // line numbers
    }
    console.log(p.slice(0, max).replace(/\n(?!\n)/g, ' ').replace(/\n\n+/g, '\n\n').replace(/ {2,}/g, ' ').trim());
  }
} else {
  console.log('Usage: node scripts/research/richter.mjs fetch | find <max> <chars> <regex...> | show <maxchars> <n...> | clean <n...>');
}
