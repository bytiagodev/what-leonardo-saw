// Order maps: when each pixel of his ink appears as a sheet draws itself (docs/engine-notes.md, "Building the files").
//
//   npm run order                  every sheet whose blank is `inpaint` or `tile`
//   npm run order -- id id         only those sheets
//   npm run order -- --stills id   also write stills of the reveal at 25, 50 and 75% to tmp/order/
//
// An order map is an 8-bit greyscale PNG at half the width of the sheet's largest stage image, cut from the same
// main window. Each value is when that pixel appears: 0 first, 254 last, 255 never (paper the blank leaves exactly
// as scanned). Written to public/sheets/<id>-order.webp (lossless: half the size of
// PNG, and exact, which a lossy file would not be: its artefacts would flicker); records in src/data/order.generated.json.
//
// The order comes from regions listed by hand, in drawing order, as `draw` in data/sheets.json (and, for a scene that
// needs another order of the same sheet, as a named entry of `orders`):
//   { "rect": [x, y, w, h], "as": "drawing" | "writing", "angle": degrees, "share": fraction of the time }
//   "as": "paper" (share 0) marks a stain or tear the ink pass picks up: it is on the sheet from the start.
// rect is in original pixels; angle is the direction the drawing travels across the region (0 left to right,
// 90 top to bottom, 180 right to left); shares add up to 1. Ink outside every region goes with the nearest one.
// Drawing: strokes (connected pieces of ink) start by their place along the angle, bold outlines a little ahead of
// light hatching, and each runs along its own length from its upper right end, as a left-hander pulls a stroke.
// Writing: lines top to bottom; along a line, right to left; each letter or joined word appears whole.
import sharp from 'sharp';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { inkAndWeight, loadWindow } from './lib/ink.mjs';
import { shrinkOrder, softenOrder, strokeTimes } from './lib/order.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'public/sheets');
const record = join(root, 'src/data/order.generated.json');
const stillsDir = join(root, 'tmp/order');
const args = process.argv.slice(2);
const stills = args.includes('--stills');
const only = args.filter((a) => !a.startsWith('--'));
const sheets = JSON.parse(readFileSync(join(root, 'data/sheets.json'), 'utf8'));
const generated = JSON.parse(readFileSync(join(root, 'src/data/sheets.generated.json'), 'utf8'));
const blanks = JSON.parse(readFileSync(join(root, 'src/data/blank.generated.json'), 'utf8'));
const done = existsSync(record) ? JSON.parse(readFileSync(record, 'utf8')) : {};
const original = (id) => ['.jpg', '.png'].map((ext) => join(root, 'originals', id + ext)).find(existsSync);
if (stills) mkdirSync(stillsDir, { recursive: true });

// Halve a plane by averaging (or by taking the minimum, for the weight, so ink is never lost).
function halve(p, w, h, useMin) {
  const W = Math.ceil(w / 2), H = Math.ceil(h / 2), o = new Float32Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let s = 0, m = Infinity, c = 0;
    for (let dy = 0; dy < 2; dy++) for (let dx = 0; dx < 2; dx++) {
      const xx = 2 * x + dx, yy = 2 * y + dy;
      if (xx < w && yy < h) { const v = p[yy * w + xx]; s += v; m = Math.min(m, v); c++; }
    }
    o[y * W + x] = useMin ? m : s / c;
  }
  return { p: o, w: W, h: H };
}

async function orderOf(s, draw, name) {
  const st = generated[s.id].stage;
  const W = st.files[st.files.length - 1].w;
  const { rgb, w: fw, h: fh, data } = await loadWindow(original(s.image), st.main, W);
  const full = await inkAndWeight(s, rgb, fw, fh, W);
  const inkH = halve(full.ink, fw, fh, false), wtH = halve(full.wt, fw, fh, true);
  const w = inkH.w, h = inkH.h, n = w * h, ink = inkH.p, wt = wtH.p;
  const k = w / st.main.w; // original pixels to map pixels
  const regions = (draw ?? [{ rect: [st.main.x, st.main.y, st.main.w, st.main.h], as: 'drawing', angle: 90, share: 1 }]).map((g) => ({
    ...g, r: { x: Math.round((g.rect[0] - st.main.x) * k), y: Math.round((g.rect[1] - st.main.y) * k), w: Math.round(g.rect[2] * k), h: Math.round(g.rect[3] * k) },
  }));
  const total = regions.reduce((a, g) => a + g.share, 0);
  if (Math.abs(total - 1) > 0.01) throw new Error(`${name}: draw shares add up to ${total}, not 1`);

  const time = strokeTimes(ink, w, h, regions, s.id);

  // Paper the blank leaves as scanned never appears: 255. Everything else gets its time, 0 to 254.
  const map = new Uint8Array(n);
  for (let i = 0; i < n; i++) map[i] = wt[i] >= 0.999 && ink[i] < 0.1 ? 255 : Math.min(254, Math.max(0, Math.round((time[i] < 0 ? 1 : time[i]) * 254)));
  const soft = softenOrder(map, w, h);
  const file = `${name}-order.webp`;
  await sharp(Buffer.from(soft), { raw: { width: w, height: h, channels: 1 } }).webp({ lossless: true, effort: 6 }).toFile(join(out, file));
  // Smaller orders, one for each stage file (half its width), so the first view fetches only what it can show.
  const files = [];
  for (const sw of st.files.map((f) => Math.round(f.w / 2)).filter((x) => x < w - 8)) {
    const sh = Math.round(h * sw / w), small = shrinkOrder(soft, w, h, sw, sh);
    const f = `${name}-order-${sw}.webp`;
    await sharp(Buffer.from(small), { raw: { width: sw, height: sh, channels: 1 } }).webp({ lossless: true, effort: 6 }).toFile(join(out, f));
    files.push({ w: sw, src: `/sheets/${f}` });
  }
  files.push({ w, src: `/sheets/${file}` });

  if (stills) {
    // The reveal as the player will draw it: the blank where the order is still ahead of t, the scan elsewhere.
    const bk = blanks[name.replace(`${s.id}-`, `${s.id}:`)] ?? blanks[s.id];
    const blankFile = join(root, 'public', bk.files[bk.files.length - 1].src);
    const blank = await sharp(blankFile).resize(fw, fh).removeAlpha().raw().toBuffer();
    const big = await sharp(Buffer.from(soft), { raw: { width: w, height: h, channels: 1 } }).resize(fw, fh, { kernel: 'linear' }).raw().toBuffer({ resolveWithObject: true });
    const ch = big.info.channels;
    const frames = [];
    for (const t of [0.25, 0.5, 0.75]) {
      const f = Buffer.alloc(fw * fh * 3);
      for (let i = 0; i < fw * fh; i++) {
        const o = big.data[i * ch] / 255, e = 0.012;
        const a = o >= 0.999 ? 0 : Math.min(1, Math.max(0, (o - (t - e)) / e)) ** 2 * (3 - 2 * Math.min(1, Math.max(0, (o - (t - e)) / e)));
        for (let c = 0; c < 3; c++) f[i * 3 + c] = Math.round(blank[i * 3 + c] * a + data[i * 3 + c] * (1 - a));
      }
      frames.push(await sharp(f, { raw: { width: fw, height: fh, channels: 3 } }).resize({ width: 600 }).jpeg().toBuffer({ resolveWithObject: true }));
    }
    const fh2 = frames[0].info.height;
    await sharp({ create: { width: 600 * 3 + 24, height: fh2, channels: 3, background: '#666' } })
      .composite(frames.map((fr, i) => ({ input: fr.data, left: i * 612, top: 0 }))).jpeg({ quality: 85 }).toFile(join(stillsDir, `${name}-stills.jpg`));
  }
  return { src: `/sheets/${file}`, w, h, files };
}

for (const s of sheets) {
  if (only.length && !only.includes(s.id)) continue;
  if (!['inpaint', 'tile'].includes(s.blank)) continue;
  // The sheet's own order, then any other order a scene asks for (`orders` in data/sheets.json, by name), written
  // as <id>-<name>-order.webp and recorded as "<id>:<name>".
  for (const [key, draw, name] of [[s.id, s.draw, s.id], ...Object.entries(s.orders ?? {}).map(([k, d]) => [`${s.id}:${k}`, d, `${s.id}-${k}`])]) {
    const t = Date.now();
    done[key] = await orderOf(s, draw, name);
    console.log(`${key}: ${done[key].w} x ${done[key].h}, ${(draw ?? [1]).length} region(s), ${((Date.now() - t) / 1000).toFixed(1)}s`);
  }
}
writeFileSync(record, JSON.stringify(done, null, 2) + '\n');
