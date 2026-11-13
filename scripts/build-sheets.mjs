// Cuts the web images for every sheet in data/sheets.json from originals/ into public/sheets/,
// makes each sheet's paper tile, and writes src/data/sheets.generated.json for the leaf components.
// Usage: npm run sheets            (everything)
//        npm run sheets -- id id   (only those sheets; the rest keep their generated records)
//
// A sheet has named views: crops of the scan. "main" is the wide window a sheet leaf shows.
// Other views are details, used by split leaves and as phone passages.
import sharp from 'sharp';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { blankPatchScored, hex, paperTile, paperTone } from './lib/paper.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'public/sheets');
const record = join(root, 'src/data/sheets.generated.json');
mkdirSync(out, { recursive: true });

const BASE = 1440;      // design width of a sheet leaf, in CSS pixels
const MAX_ZOOM = 1.5;   // house rule: never show a scan above 1.5x its native resolution
const SIZES = [800, 1440, 2200];
const WHOLE_SIZES = [800, 1600];

const sheets = JSON.parse(readFileSync(join(root, 'data/sheets.json'), 'utf8'));
const only = process.argv.slice(2);
const generated = existsSync(record) && only.length ? JSON.parse(readFileSync(record, 'utf8')) : {};
const original = (id) => ['.jpg', '.png'].map((ext) => join(root, 'originals', id + ext)).find(existsSync);

for (const s of sheets) {
  if (only.length && !only.includes(s.id)) continue;
  const src = original(s.image);
  if (!src) throw new Error(`originals/${s.image} is missing. Run: npm run images`);
  const meta = await sharp(src, { limitInputPixels: false }).metadata();
  const whole = { left: 0, top: 0, width: meta.width, height: meta.height };

  const views = {};
  // Every sheet also has a view of the whole scan, for the page that shows it in full.
  const wanted = { ...s.views, whole: s.views.whole ?? { alt: s.wholeAlt ?? Object.values(s.views)[0].alt } };
  for (const [name, v] of Object.entries(wanted)) {
    const win = v.window ?? whole;
    const widths = [...new Set((name === 'whole' ? WHOLE_SIZES : SIZES).map((w) => Math.min(w, win.width)))];
    for (const w of widths) {
      await sharp(src, { limitInputPixels: false }).extract(win).resize({ width: w }).jpeg({ quality: 74, mozjpeg: true }).toFile(join(out, `${s.id}-${name}-${w}.jpg`));
    }
    views[name] = {
      src: `/sheets/${s.id}-${name}-${widths[Math.min(1, widths.length - 1)]}.jpg`,
      srcset: widths.map((w) => `/sheets/${s.id}-${name}-${w}.jpg ${w}w`).join(', '),
      width: win.width,
      height: win.height,
      maxWidth: Math.round(win.width * MAX_ZOOM),
      alt: v.alt ?? s.alt,
      focus: v.focus ?? '50% 50%',
    };
  }

  // Paper: tone and grain from the main view, or the view the sheet names.
  const from = s.views[s.paperFrom ?? 'main'] ?? Object.values(s.views)[0];
  const win = from.window ?? whole;
  const scale = Math.min(MAX_ZOOM, BASE / win.width);
  // The largest patch of paper that is really empty. A crowded sheet only has small ones.
  let patch = s.patch;
  for (const unit of [120, 80, 54, 36]) {
    if (patch) break;
    const found = await blankPatchScored(src, win, Math.round(unit / scale));
    if (found.score <= 8.5 || unit === 36) patch = found.patch;
  }
  // The tone is the colour of that empty patch, so his ink does not darken the paper around the sheet.
  const tone = s.tone ? s.tone.match(/[0-9a-f]{2}/gi).map((h) => parseInt(h, 16)) : await paperTone(src, s.toneFrom ?? patch);
  await paperTile(src, patch, scale, tone, join(out, `${s.id}-paper.jpg`), s.grain ?? 1);

  const main = views.main;
  generated[s.id] = {
    id: s.id,
    image: s.image,
    credit: s.credit,
    dark: Boolean(s.dark),
    ink: s.ink ?? '#3a2714',
    chalk: s.chalk ?? '#9c3a22',
    tone: hex(tone),
    paper: `/sheets/${s.id}-paper.jpg`,
    // The height of the main view when it is drawn 1440 wide: notes on a sheet leaf are placed against this.
    height: main ? Math.round(main.height * (BASE / main.width)) : null,
    views,
  };
  console.log(`${s.id}: ${Object.keys(views).join(', ')}; paper ${hex(tone)}`);
}
writeFileSync(record, JSON.stringify(generated, null, 2) + '\n');
