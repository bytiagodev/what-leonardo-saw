// Blank paper: each drawing sheet with his ink taken out, for the sheet that draws itself
// (docs/nine/06-engine-drawing.md, build steps 1 and 2).
//
//   npm run blank                 every sheet with a `blank` method in data/sheets.json
//   npm run blank -- id id        only those sheets
//   npm run blank -- --debug id   also write the ink mask and a blank / scan comparison to tmp/blank/
//
// For each sheet it writes public/sheets/<id>-blank-<w>.jpg at the same widths as the stage images, cut from the
// same `main` window, so a blank lies exactly over its stage image. Records go to src/data/blank.generated.json.
//
// Methods, set per sheet in data/sheets.json as `blank`:
//   inpaint  the ink is found and filled from the paper round it by pyramid inpainting (push-pull)
//   tile     the sheet's paper tile, tinted, with the large stains of the inpainted result multiplied in; the reveal
//            ends with a short cross-fade, because fine paper detail does not match the scan exactly
//   none     no blank: the sheet fades up like a painting
// Per-sheet tuning: `inkFloor` (default 6), `inkCeil` (28), `inkGrow` (2 pixels round the ink at the largest
// width), `inkChannel` ('luma', or 'min' for blue paper so both dark ink and red chalk register).
import sharp from 'sharp';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { blurPlane, inkAndWeight, loadWindow } from './lib/ink.mjs';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'public/sheets');
const record = join(root, 'src/data/blank.generated.json');
const debugDir = join(root, 'tmp/blank');
const args = process.argv.slice(2);
const debug = args.includes('--debug');
const only = args.filter((a) => !a.startsWith('--'));

const sheets = JSON.parse(readFileSync(join(root, 'data/sheets.json'), 'utf8'));
const generated = JSON.parse(readFileSync(join(root, 'src/data/sheets.generated.json'), 'utf8'));
const done = existsSync(record) ? JSON.parse(readFileSync(record, 'utf8')) : {};
const original = (id) => ['.jpg', '.png'].map((ext) => join(root, 'originals', id + ext)).find(existsSync);
if (debug) mkdirSync(debugDir, { recursive: true });

// Pyramid inpainting (push-pull). `rgb` is three planes, `wt` the weight of each pixel (1 on clean paper, 0 on ink).
// Push: halve again and again, each parent the weighted mean of its four children, until every pixel has weight.
// Pull: come back down, filling each pixel by its own colour where it has weight and the smoothly enlarged
// parent where it has none. Ink is replaced by the real paper round it, however far away that paper is.
function pushPull(rgb, wt, w, h) {
  const levels = [{ w, h, c: rgb.map((p) => p.map((v, i) => v * wt[i])), wt: Float32Array.from(wt) }];
  while (levels[levels.length - 1].w > 1 || levels[levels.length - 1].h > 1) {
    const a = levels[levels.length - 1], W = Math.ceil(a.w / 2), H = Math.ceil(a.h / 2);
    const b = { w: W, h: H, c: [0, 1, 2].map(() => new Float32Array(W * H)), wt: new Float32Array(W * H) };
    for (let y = 0; y < a.h; y++) for (let x = 0; x < a.w; x++) {
      const i = y * a.w + x, j = (y >> 1) * W + (x >> 1);
      b.wt[j] += a.wt[i];
      for (let k = 0; k < 3; k++) b.c[k][j] += a.c[k][i];
    }
    // Store premultiplied sums, clamped so a fully covered parent counts as solid.
    for (let j = 0; j < W * H; j++) {
      const s = b.wt[j];
      if (s > 0) for (let k = 0; k < 3; k++) b.c[k][j] = (b.c[k][j] / s) * Math.min(1, s);
      b.wt[j] = Math.min(1, s);
    }
    levels.push(b);
  }
  // The top level, unpremultiplied.
  let up = levels[levels.length - 1];
  let colour = up.c.map((p) => p.map((v, i) => (up.wt[i] > 0 ? v / up.wt[i] : 128)));
  for (let L = levels.length - 2; L >= 0; L--) {
    const a = levels[L], p = levels[L + 1];
    const next = [0, 1, 2].map(() => new Float32Array(a.w * a.h));
    for (let y = 0; y < a.h; y++) for (let x = 0; x < a.w; x++) {
      // Bilinear sample of the parent's filled colour at this pixel's centre.
      const fx = Math.min(p.w - 1, Math.max(0, (x + 0.5) / 2 - 0.5)), fy = Math.min(p.h - 1, Math.max(0, (y + 0.5) / 2 - 0.5));
      const x0 = Math.floor(fx), y0 = Math.floor(fy), x1 = Math.min(p.w - 1, x0 + 1), y1 = Math.min(p.h - 1, y0 + 1), tx = fx - x0, ty = fy - y0;
      const i = y * a.w + x, ww = a.wt[i];
      for (let k = 0; k < 3; k++) {
        const P = colour[k];
        const v = (P[y0 * p.w + x0] * (1 - tx) + P[y0 * p.w + x1] * tx) * (1 - ty) + (P[y1 * p.w + x0] * (1 - tx) + P[y1 * p.w + x1] * tx) * ty;
        // a.c is premultiplied by the weight: own colour where there is weight, the parent elsewhere.
        next[k][i] = a.c[k][i] + v * (1 - ww);
      }
    }
    colour = next;
  }
  return colour;
}

async function blankOf(s, keep = [], name = s.id) {
  const st = generated[s.id]?.stage;
  if (!st) throw new Error(`${s.id}: no stage record. Run npm run sheets first.`);
  const src = original(s.image);
  const W = st.files[st.files.length - 1].w;
  const { data, rgb, w, h, n } = await loadWindow(src, st.main, W);
  // Steps 1 and 2: the ink and the weight (scripts/lib/ink.mjs, shared with the order maps).
  const { L, wt } = await inkAndWeight(s, rgb, w, h, W);
  // A named order may keep part of the sheet as it is (its `paper` regions): there the blank is the scan itself.
  const k0 = w / st.main.w;
  for (const g of keep) {
    const x0 = Math.max(0, Math.round((g.rect[0] - st.main.x) * k0)), y0 = Math.max(0, Math.round((g.rect[1] - st.main.y) * k0));
    const x1 = Math.min(w, Math.round((g.rect[0] + g.rect[2] - st.main.x) * k0)), y1 = Math.min(h, Math.round((g.rect[1] + g.rect[3] - st.main.y) * k0));
    for (let y = y0; y < y1; y++) wt.fill(1, y * w + x0, y * w + x1);
  }
  const filled = pushPull(rgb, wt, w, h);

  // Grain: the filled areas are too smooth. The sheet's own paper tile (scripts/lib/paper.mjs) is its paper grain
  // with every low frequency taken out, so its difference from the tone is pure grain. It is laid in where ink was,
  // at the scale the tile is shown at on the page, and at the strength measured on the scan's clean paper.
  const tone = generated[s.id].tone.match(/[0-9a-f]{2}/gi).map((v) => parseInt(v, 16));
  const tile = await sharp(join(root, 'public', generated[s.id].paper)).resize({ width: Math.round(2048 * W / 1440) }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const T = tile.info.width, TH = tile.info.height;
  const grainAt = (x, y, k) => tile.data[((y % TH) * T + (x % T)) * 3 + k] - tone[k];
  // Strength: the spread of the scan's fine detail on clean paper against the tile's.
  const low = await blurPlane(L, w, h, 2.5);
  let sv = 0, sc = 0, tv = 0, tc = 0;
  for (let i = 0; i < n; i += 7) {
    if (wt[i] > 0.99) { const d = L[i] - low[i]; sv += d * d; sc++; }
    const x = i % w, y = (i / w) | 0, g = grainAt(x, y, 1); tv += g * g; tc++;
  }
  const gain = sc > 100 && tv > 0 ? Math.min(2.5, Math.sqrt(sv / sc) / Math.sqrt(tv / tc)) : 1;
  const result = Buffer.alloc(n * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x, a = wt[i];
    // Feather: clean paper is exactly the scan; ink is fully replaced.
    const m = 1 - a, f = m * m * (3 - 2 * m);
    for (let k = 0; k < 3; k++) {
      const fill = filled[k][i] + gain * grainAt(x, y, k);
      result[i * 3 + k] = Math.max(0, Math.min(255, Math.round(rgb[k][i] * (1 - f) + fill * f)));
    }
  }

  // The tile fallback: the inpainted result's large stains, with the paper tile's grain on top.
  let finalBuf = result;
  if (s.blank === 'tile') {
    const big = [];
    for (let k = 0; k < 3; k++) big.push(await blurPlane(Float32Array.from({ length: n }, (_, i) => result[i * 3 + k]), w, h, 60 * W / 2000));
    finalBuf = Buffer.alloc(n * 3);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x, t = ((y % TH) * T + (x % T)) * 3;
      for (let k = 0; k < 3; k++) finalBuf[i * 3 + k] = Math.max(0, Math.min(255, Math.round(big[k][i] + (tile.data[t + k] - tone[k]))));
    }
  }

  // Write at every stage width.
  const files = [];
  for (const f of st.files) {
    const file = `${name}-blank-${f.w}.jpg`;
    await sharp(finalBuf, { raw: { width: w, height: h, channels: 3 } }).resize({ width: f.w }).jpeg({ quality: 80, mozjpeg: true }).toFile(join(out, file));
    files.push({ w: f.w, src: `/sheets/${file}` });
  }
  if (debug) {
    const maskImg = Buffer.from(Uint8Array.from(ink, (v) => 255 - Math.round(v * 255)));
    await sharp(maskImg, { raw: { width: w, height: h, channels: 1 } }).resize({ width: 1200 }).jpeg().toFile(join(debugDir, `${s.id}-mask.jpg`));
    const half = 900;
    const a = await sharp(finalBuf, { raw: { width: w, height: h, channels: 3 } }).resize({ width: half }).jpeg().toBuffer({ resolveWithObject: true });
    const b = await sharp(data, { raw: { width: w, height: h, channels: 3 } }).resize({ width: half }).jpeg().toBuffer();
    await sharp({ create: { width: half * 2 + 12, height: a.info.height, channels: 3, background: '#666' } })
      .composite([{ input: a.data, left: 0, top: 0 }, { input: b, left: half + 12, top: 0 }]).jpeg({ quality: 85 }).toFile(join(debugDir, `${s.id}-compare.jpg`));
  }
  return { method: s.blank, files };
}

for (const s of sheets) {
  if (only.length && !only.includes(s.id)) continue;
  if (!s.blank || s.blank === 'none') { if (s.blank === 'none') done[s.id] = { method: 'none', files: [] }; continue; }
  // The sheet's own blank, then one for each named order whose `paper` regions keep part of the sheet as scanned.
  for (const [key, keep, name] of [[s.id, [], s.id], ...Object.entries(s.orders ?? {}).map(([k, d]) => [`${s.id}:${k}`, d.filter((g) => g.as === 'paper'), `${s.id}-${k}`])]) {
    const t = Date.now();
    done[key] = await blankOf(s, keep, name);
    console.log(`${key}: ${s.blank}, ${done[key].files.map((f) => f.w).join(', ')} wide, ${((Date.now() - t) / 1000).toFixed(1)}s`);
  }
}
writeFileSync(record, JSON.stringify(done, null, 2) + '\n');
