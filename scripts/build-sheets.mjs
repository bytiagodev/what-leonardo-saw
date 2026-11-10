// Cuts the web images for every sheet in data/sheets.json from originals/ into public/sheets/,
// makes each sheet's paper tile, and writes src/data/sheets.generated.json for the Sheet component.
// Usage: npm run sheets
import sharp from 'sharp';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { blankPatch, hex, paperTile, paperTone } from './lib/paper.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'public/sheets');
mkdirSync(out, { recursive: true });

// A sheet is designed at this width in CSS pixels. Notes and marks use coordinates at this size.
const BASE = 1440;
// House rule: never show a scan above 1.5x its native resolution.
const MAX_ZOOM = 1.5;

const sheets = JSON.parse(readFileSync(join(root, 'data/sheets.json'), 'utf8'));
const original = (id) => ['.jpg', '.png'].map((ext) => join(root, 'originals', id + ext)).find(existsSync);
const cut = (src, win, width, file) =>
  sharp(src, { limitInputPixels: false }).extract(win).resize({ width, withoutEnlargement: true }).jpeg({ quality: 84, mozjpeg: true }).toFile(join(out, file));

const generated = {};
for (const s of sheets) {
  const src = original(s.image);
  if (!src) throw new Error(`originals/${s.image} is missing. Run: npm run images`);
  const win = s.window;
  const scale = BASE / win.width;

  // The wide sheet, at the design width and at the largest size the 1.5x rule and a 2x screen can use.
  const widths = [...new Set([Math.min(BASE, win.width), Math.min(BASE * 2, win.width)])];
  for (const w of widths) await cut(src, win, w, `${s.id}-${w}.jpg`);

  const tone = await paperTone(src, win);
  const tile = await paperTile(src, await blankPatch(src, win, Math.round(110 / scale)), scale, tone, join(out, `${s.id}-paper.jpg`));

  // Phone passages: one part of the sheet at a time, full width.
  const passages = {};
  for (const [name, p] of Object.entries(s.passages ?? {})) {
    const w = Math.min(780, p.window.width);
    await cut(src, p.window, w, `${s.id}-${name}.jpg`);
    passages[name] = { src: `/sheets/${s.id}-${name}.jpg`, width: p.window.width, height: p.window.height, alt: p.alt };
  }

  generated[s.id] = {
    id: s.id,
    image: s.image,
    alt: s.alt,
    ink: s.ink,
    chalk: s.chalk,
    tone: hex(tone),
    width: BASE,
    height: Math.round(win.height * scale),
    maxWidth: Math.round(win.width * MAX_ZOOM),
    srcset: widths.map((w) => `/sheets/${s.id}-${w}.jpg ${w}w`).join(', '),
    src: `/sheets/${s.id}-${widths[0]}.jpg`,
    paper: `/sheets/${s.id}-paper.jpg`,
    paperWidth: tile.width,
    passages,
  };
  console.log(`${s.id}: ${widths.join(', ')} px, paper ${hex(tone)}, ${Object.keys(passages).length} passages`);
}
writeFileSync(join(root, 'src/data/sheets.generated.json'), JSON.stringify(generated, null, 2) + '\n');
