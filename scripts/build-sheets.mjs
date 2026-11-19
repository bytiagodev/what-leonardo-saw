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
import { blankPatchScored, hex, paperTile, paperTone, sheetTone } from './lib/paper.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'public/sheets');
const record = join(root, 'src/data/sheets.generated.json');
mkdirSync(out, { recursive: true });

const BASE = 1440;      // design width of a sheet leaf, in CSS pixels
const MAX_ZOOM = 1.5;   // house rule: never show a scan above 1.5x its native resolution
const STAGE_H = 558;    // the stage's height at the 1440 by 900 reference screen (62% of 900)
const SIZES = [800, 1440, 2200];
const WHOLE_SIZES = [800, 1600];
// The stage image of each sheet's main window (docs/nine/05-engine-stage.md). 1600 is there for the first view of a
// wide screen, which mostly needs 1300 to 1600 pixels: without it that view fetched the 2000 file, half again as heavy.
const STAGE_SIZES = [1200, 1600, 2000, 3200];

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

  // The stage: the sheet's main window (inside its own edges) at up to three widths, never above native. The camera
  // lays it out in original pixels and picks the smallest file that holds the closest view on that screen.
  const mainWin = s.views.main?.window ?? whole;
  const stageWidths = [...new Set(STAGE_SIZES.map((w) => Math.min(w, mainWin.width)))];
  for (const w of stageWidths) {
    await sharp(src, { limitInputPixels: false }).extract(mainWin).resize({ width: w }).jpeg({ quality: 76, mozjpeg: true }).toFile(join(out, `${s.id}-stage-${w}.jpg`));
  }
  const stage = {
    scan: { w: meta.width, h: meta.height },
    main: { x: mainWin.left, y: mainWin.top, w: mainWin.width, h: mainWin.height },
    files: stageWidths.map((w) => ({ w, src: `/sheets/${s.id}-stage-${w}.jpg` })),
  };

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
  // The tone. A drawing with a `main` window takes the colour of the paper where the stage dissolves into the page:
  // the lowest 16% of the main window as the stage shows it whole (fitted to cover a 1440 by 558 stage, centred),
  // with the ink left out. Then the fade is paper meeting paper of the same tone, with no band. A sheet with no
  // `main` (the paintings, which never set the ground) takes the colour of its empty patch. `tone` overrides both.
  const stageCrop = (w) => {
    const aspect = BASE / STAGE_H;
    if (w.width / w.height > aspect) { const cw = Math.round(w.height * aspect); return { left: w.left + Math.round((w.width - cw) / 2), top: w.top, width: cw, height: w.height }; }
    const ch = Math.round(w.width / aspect);
    return { left: w.left, top: w.top + Math.round((w.height - ch) / 2), width: w.width, height: ch };
  };
  const tone = s.tone ? s.tone.match(/[0-9a-f]{2}/gi).map((h) => parseInt(h, 16))
    : s.views.main ? await sheetTone(src, stageCrop(s.views.main.window ?? whole), { edge: true })
    : await paperTone(src, s.toneFrom ?? patch);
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
    stage,
  };
  console.log(`${s.id}: ${Object.keys(views).join(', ')}; paper ${hex(tone)}`);
}
writeFileSync(record, JSON.stringify(generated, null, 2) + '\n');
