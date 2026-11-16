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

// One plane blurred with a gaussian. Sharp can hand back more than one channel for a one-channel input, so the
// first channel is picked out explicitly (docs/nine/11-pitfalls.md).
async function blurPlane(plane, w, h, sigma) {
  const bytes = Buffer.from(Uint8Array.from(plane, (v) => Math.max(0, Math.min(255, Math.round(v)))));
  const { data, info } = await sharp(bytes, { raw: { width: w, height: h, channels: 1 } }).blur(Math.max(0.3, sigma)).raw().toBuffer({ resolveWithObject: true });
  const res = new Float32Array(w * h);
  for (let i = 0; i < res.length; i++) res[i] = data[i * info.channels];
  return res;
}

// The largest value within r pixels, separable: grows the ink mask so its soft edge and halo count as ink.
function grow(mask, w, h, r) {
  const tmp = new Float32Array(mask.length), res = new Float32Array(mask.length);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let m = 0;
    for (let k = Math.max(0, x - r); k <= Math.min(w - 1, x + r); k++) m = Math.max(m, mask[y * w + k]);
    tmp[y * w + x] = m;
  }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let m = 0;
    for (let k = Math.max(0, y - r); k <= Math.min(h - 1, y + r); k++) m = Math.max(m, tmp[k * w + x]);
    res[y * w + x] = m;
  }
  return res;
}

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

async function blankOf(s) {
  const st = generated[s.id]?.stage;
  if (!st) throw new Error(`${s.id}: no stage record. Run npm run sheets first.`);
  const src = original(s.image);
  const win = { left: st.main.x, top: st.main.y, width: st.main.w, height: st.main.h };
  const W = st.files[st.files.length - 1].w;
  const { data, info } = await sharp(src, { limitInputPixels: false }).extract(win).resize({ width: W }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const w = info.width, h = info.height, n = w * h;
  const rgb = [0, 1, 2].map((k) => { const p = new Float32Array(n); for (let i = 0; i < n; i++) p[i] = data[i * 3 + k]; return p; });

  // Step 1: the ink. Lightness (or the darkest channel, on blue paper) against a wide blur of the paper round it.
  const L = new Float32Array(n);
  for (let i = 0; i < n; i++) L[i] = s.inkChannel === 'min' ? Math.min(rgb[0][i], rgb[1][i], rgb[2][i]) : 0.299 * rgb[0][i] + 0.587 * rgb[1][i] + 0.114 * rgb[2][i];
  const paper = await blurPlane(L, w, h, w * 0.03 / 2);
  const t0 = s.inkFloor ?? 3, t1 = s.inkCeil ?? 22;
  const ink = new Float32Array(n);
  for (let i = 0; i < n; i++) ink[i] = Math.max(0, Math.min(1, (paper[i] - L[i] - t0) / (t1 - t0)));

  // Step 2: the weight, 0 on ink and on a border round it, 1 on clean paper. Inside dense hatching the small gaps
  // between lines are not clean paper (the ink has darkened them), and filling from them leaves a ghost of the
  // drawing. So wherever ink is dense, the weight is 0 too, and the fill comes from the real paper outside.
  const r = Math.max(1, Math.round((s.inkGrow ?? 4) * W / 2000));
  const grown = grow(ink.map((v) => (v > 0.04 ? Math.min(1, v * 3) : 0)), w, h, r);
  const density = await blurPlane(ink.map((v) => v * 255), w, h, (s.inkDensity ?? 16) * W / 2000);
  const wt = grown.map((v, i) => (1 - v) * Math.max(0, 1 - (density[i] / 255) * 10));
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
    const file = `${s.id}-blank-${f.w}.jpg`;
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
  const t = Date.now();
  done[s.id] = await blankOf(s);
  console.log(`${s.id}: ${s.blank}, ${done[s.id].files.map((f) => f.w).join(', ')} wide, ${((Date.now() - t) / 1000).toFixed(1)}s`);
}
writeFileSync(record, JSON.stringify(done, null, 2) + '\n');
