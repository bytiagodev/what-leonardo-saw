// Prepares a page for "written in front of you" (chapter 6).
// For each block of his handwriting it makes two things:
//   1. a blank version of the strip, the same paper with the ink taken out, to lie over the real one;
//   2. the position of every line of writing, so the ink can be uncovered along each line, right to left.
// Usage: npm run writing   (after npm run sheets)
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const blocks = [
  { id: 'above', sheet: 'vitruvian-man', view: 'top' },
  { id: 'below', sheet: 'vitruvian-man', view: 'bottom' },
];
const WIDTH = 1440;

// Blur one plane of pixels. Sharp may hand back more than one channel for a single-channel input,
// so the first channel is picked out explicitly.
const blur = async (plane, w, h, sigma) => {
  const { data, info } = await sharp(Buffer.from(plane), { raw: { width: w, height: h, channels: 1 } }).blur(sigma).raw().toBuffer({ resolveWithObject: true });
  if (info.channels === 1) return data;
  const out = new Uint8Array(w * h);
  for (let i = 0; i < out.length; i++) out[i] = data[i * info.channels];
  return out;
};

// Grow a mask by r pixels in every direction.
function grow(mask, w, h, r) {
  const pass = (src, horizontal) => {
    const out = new Uint8Array(src.length);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      let on = 0;
      for (let k = -r; k <= r && !on; k++) {
        const xx = horizontal ? x + k : x, yy = horizontal ? y : y + k;
        if (xx >= 0 && xx < w && yy >= 0 && yy < h && src[yy * w + xx]) on = 255;
      }
      out[y * w + x] = on;
    }
    return out;
  };
  return pass(pass(mask, true), false);
}

const generated = {};
for (const b of blocks) {
  const file = join(root, 'public/sheets', `${b.sheet}-${b.view}-${WIDTH}.jpg`);
  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const w = info.width, h = info.height, n = w * h;

  // Ink is whatever is clearly darker than the paper around it. "Around it" is a wide blur of the strip itself.
  const lum = new Uint8Array(n);
  for (let i = 0; i < n; i++) lum[i] = Math.round(0.3 * data[i * 3] + 0.59 * data[i * 3 + 1] + 0.11 * data[i * 3 + 2]);
  const around = await blur(lum, w, h, 14);
  const fine = await blur(lum, w, h, 0.8);
  const ink = new Uint8Array(n);
  for (let i = 0; i < n; i++) ink[i] = around[i] - fine[i] > 30 ? 255 : 0;
  const grown = grow(ink, w, h, 2);
  const soft = await blur(grown, w, h, 1.1);

  // The paper under the ink: the average of the paper near it, leaving the ink out of the average.
  const keep = new Uint8Array(n);
  for (let i = 0; i < n; i++) keep[i] = grown[i] ? 0 : 255;
  const weight = await blur(keep, w, h, 5);
  const paper = [];
  for (let c = 0; c < 3; c++) {
    const plane = new Uint8Array(n);
    for (let i = 0; i < n; i++) plane[i] = grown[i] ? 0 : data[i * 3 + c];
    const sum = await blur(plane, w, h, 5);
    const out = new Uint8Array(n);
    for (let i = 0; i < n; i++) out[i] = weight[i] > 8 ? Math.min(255, Math.round((sum[i] * 255) / weight[i])) : data[i * 3 + c];
    paper.push(out);
  }

  // The blank strip: the real paper everywhere, with the ink replaced by the paper beneath it and a little grain.
  let seed = 7;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296 - 0.5) * 10;
  const blank = Buffer.alloc(n * 3);
  for (let i = 0; i < n; i++) {
    const a = soft[i] / 255, g = a > 0.05 ? rnd() : 0;
    for (let c = 0; c < 3; c++) blank[i * 3 + c] = Math.max(0, Math.min(255, Math.round(data[i * 3 + c] * (1 - a) + (paper[c][i] + g) * a)));
  }
  await sharp(blank, { raw: { width: w, height: h, channels: 3 } }).jpeg({ quality: 82, mozjpeg: true }).toFile(join(root, 'public/sheets', `${b.sheet}-${b.view}-blank.jpg`));

  // Lines of writing: rows with ink in them, grouped into bands.
  const rows = new Float32Array(h);
  for (let y = 0; y < h; y++) { let s = 0; for (let x = 0; x < w; x++) s += ink[y * w + x] ? 1 : 0; rows[y] = s / w; }
  const peak = Math.max(...rows);
  // Where the lines sit close together their tall and hanging strokes touch, so the cut-off is raised
  // until no band is taller than a line of his writing could be.
  let bands = [];
  for (const level of [0.22, 0.3, 0.38, 0.46, 0.54, 0.62]) {
    bands = [];
    let start = -1;
    for (let y = 0; y <= h; y++) {
      const on = y < h && rows[y] > peak * level;
      if (on && start < 0) start = y;
      if (!on && start >= 0) { bands.push([start, y]); start = -1; }
    }
    if (Math.max(...bands.map(([a, z]) => z - a)) <= 62) break;
  }
  const lines = bands.filter(([a, z]) => z - a >= 6).map(([a, z], i, all) => {
    // A line owns the space up to halfway to its neighbours, so tall and hanging strokes are uncovered with it.
    const top = i === 0 ? Math.max(0, a - 14) : Math.round((all[i - 1][1] + a) / 2);
    const bottom = i === all.length - 1 ? Math.min(h, z + 14) : Math.round((z + all[i + 1][0]) / 2);
    let x0 = w, x1 = 0;
    for (let y = top; y < bottom; y++) for (let x = 0; x < w; x++) if (ink[y * w + x]) { if (x < x0) x0 = x; if (x > x1) x1 = x; }
    return { y0: top / h, y1: bottom / h, x0: Math.max(0, x0 - 12) / w, x1: Math.min(w, x1 + 12) / w };
  });

  generated[b.id] = { sheet: b.sheet, view: b.view, blank: `/sheets/${b.sheet}-${b.view}-blank.jpg`, width: w, height: h, lines };
  console.log(`${b.id}: ${lines.length} lines of writing`);
}
writeFileSync(join(root, 'src/data/writing.generated.json'), JSON.stringify(generated, null, 2) + '\n');
