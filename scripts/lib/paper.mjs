// Shared image helpers for sheets: paper tone, the emptiest patch of paper, and a seamless tile of its grain.
import sharp from 'sharp';

const open = (src) => sharp(src, { limitInputPixels: false });
export const hex = (rgb) => '#' + rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');

// The usual colour of the paper in a window of the sheet: the median of each channel, so ink does not pull it darker.
export async function paperTone(src, win) {
  const { data, info } = await open(src).extract(win).resize(240).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  return [0, 1, 2].map((c) => {
    const v = [];
    for (let i = c; i < data.length; i += info.channels) v.push(data[i]);
    v.sort((a, b) => a - b);
    return v[v.length >> 1];
  });
}

// The emptiest patch of paper inside a window: the block whose surface strays least from its surroundings.
// Tries a wide patch first and falls back to smaller ones when the sheet has no clean stretch that size.
export async function blankPatch(src, win, unit) {
  return (await blankPatchScored(src, win, unit)).patch;
}

export async function blankPatchScored(src, win, unit) {
  const found = [];
  for (const [a, b] of [[3.4, 1.2], [2.2, 1.4], [1.5, 1.5], [1, 1]]) found.push(await emptiest(src, win, Math.round(unit * a), Math.round(unit * b)));
  const small = found[found.length - 1];
  return found.find((f) => f.score <= small.score * 1.15) ?? small;
}

async function emptiest(src, win, pw, ph) {
  const k = 4, W = Math.round(win.width / k), H = Math.round(win.height / k), n = Math.round(pw / k), m = Math.round(ph / k);
  const grey = sharp(await open(src).extract(win).resize(W, H).removeAlpha().toColourspace('b-w').png().toBuffer());
  const fine = await grey.clone().blur(1.5).toColourspace('b-w').raw().toBuffer({ resolveWithObject: true });
  const p = fine.data, c = fine.info.channels;
  const b = await grey.clone().blur(28).toColourspace('b-w').raw().toBuffer();
  let best = null;
  for (let y = 0; y + m <= H; y += 6) for (let x = 0; x + n <= W; x += 6) {
    let worst = 0, sum = 0;
    for (let j = 0; j < m; j += 2) for (let i = 0; i < n; i += 2) {
      const d = Math.abs(p[((y + j) * W + x + i) * c] - b[((y + j) * W + x + i) * c]);
      sum += d;
      if (d > worst) worst = d;
    }
    const score = worst + sum / (n * m / 4);
    if (!best || score < best.score) best = { score, x, y };
  }
  return { score: best ? best.score : Infinity, patch: best && { left: win.left + best.x * k, top: win.top + best.y * k, width: pw, height: ph } };
}

// The tone of a sheet's paper in a window: the median colour with the ink left out (only pixels between the 50th
// and 95th percentile of brightness count: hatching and ink fall below, specks above). With `edge: true` only the
// lowest 16% of the window is sampled: build-sheets.mjs passes the window a 1440 by 900 stage shows, so the tile
// has the tone of the paper where the stage dissolves into it (docs/nine/03-design.md, "Paper"). Other widths and
// views are matched in the browser by src/scripts/paper.js.
export async function sheetTone(src, win, { edge = false } = {}) {
  const h = edge ? Math.max(8, Math.round(win.height * 0.16)) : win.height;
  const strip = { left: win.left, top: win.top + win.height - h, width: win.width, height: h };
  const { data, info } = await open(src).extract(strip).resize(400).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const px = [];
  for (let i = 0; i < data.length; i += info.channels) px.push([data[i], data[i + 1], data[i + 2], 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]]);
  px.sort((a, b) => a[3] - b[3]);
  const paper = px.slice(Math.floor(px.length * 0.5), Math.floor(px.length * 0.95));
  return [0, 1, 2].map((c) => paper.map((p) => p[c]).sort((a, b) => a - b)[paper.length >> 1]);
}

// The size of a paper tile, in pixels. One tile pixel is one CSS pixel at the 1440 design width.
export const TILE = 2048;

// Real paper grain: a blank patch of the sheet with its slow tone drift, specks and strokes removed, set to the given tone.
// Small square pieces of that grain (64 to 96 pixels) are scattered over a large tile, each turned by a random quarter
// turn and flip and feathered into the ones beneath, wrapping at the edges. Then every low frequency is taken out
// (a wrapped blur of radius 40 is subtracted), so no light or dark area survives that the eye could see repeat.
// `strength` scales the grain: scans differ, and a painting's craquelure needs more than a clean sheet's fibres.
export async function paperTile(src, patch, scale, tone, file, strength = 1) {
  const w = Math.max(40, Math.round(patch.width * scale)), h = Math.max(40, Math.round(patch.height * scale));
  const base = sharp(await open(src).extract(patch).resize(w, h).removeAlpha().toBuffer());
  const p = await base.clone().raw().toBuffer(), b = await base.clone().blur(18).raw().toBuffer();
  const grain = new Float32Array(p.length);
  for (let i = 0; i < p.length; i++) grain[i] = Math.max(-11, Math.min(11, (p[i] - b[i]) * strength));

  const T = TILE, out = new Float32Array(T * T * 3);
  let seed = 20261114;
  const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
  const most = Math.min(w, h);
  // One stamp: a square of side s cut from the grain at (gx, gy), turned `turn` quarter turns, flipped if `flip`,
  // and laid at (ox, oy) on the tile with feathered edges.
  const stamp = (ox, oy) => {
    const s = Math.min(most, 64 + Math.floor(rnd() * 33));
    const gx = Math.floor(rnd() * (w - s + 1)), gy = Math.floor(rnd() * (h - s + 1));
    const turn = Math.floor(rnd() * 4), flip = rnd() < 0.5, f = s * 0.35;
    for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
      const al = Math.min(1, Math.min(x + 1, s - x) / f) * Math.min(1, Math.min(y + 1, s - y) / f);
      let u = flip ? s - 1 - x : x, v = y;
      for (let q = 0; q < turn; q++) [u, v] = [s - 1 - v, u];
      const t = ((((oy + y) % T) + T) % T * T + (((ox + x) % T) + T) % T) * 3, g = ((gy + v) * w + gx + u) * 3;
      for (let c = 0; c < 3; c++) out[t + c] = out[t + c] * (1 - al) + grain[g + c] * al;
    }
  };
  // A jittered grid covers every pixel; then as many again at random, so no grid shows.
  const step = 48;
  for (let y = 0; y < T; y += step) for (let x = 0; x < T; x += step) stamp(Math.round(x - 40 + rnd() * 30), Math.round(y - 40 + rnd() * 30));
  const extra = Math.round((T / step) * (T / step));
  for (let i = 0; i < extra; i++) stamp(Math.floor(rnd() * T), Math.floor(rnd() * T));

  // Take out the low frequencies with a wrapped box blur, three passes (close to a gaussian), radius about 40.
  const low = Float32Array.from(out);
  const tmp = new Float32Array(low.length);
  const R = 23;
  for (let pass = 0; pass < 3; pass++) {
    for (let y = 0; y < T; y++) for (let c = 0; c < 3; c++) {
      let sum = 0;
      for (let k = -R; k <= R; k++) sum += low[(y * T + ((k + T) % T)) * 3 + c];
      for (let x = 0; x < T; x++) {
        tmp[(y * T + x) * 3 + c] = sum / (2 * R + 1);
        sum += low[(y * T + ((x + R + 1) % T)) * 3 + c] - low[(y * T + ((x - R + T) % T)) * 3 + c];
      }
    }
    for (let x = 0; x < T; x++) for (let c = 0; c < 3; c++) {
      let sum = 0;
      for (let k = -R; k <= R; k++) sum += tmp[(((k + T) % T) * T + x) * 3 + c];
      for (let y = 0; y < T; y++) {
        low[(y * T + x) * 3 + c] = sum / (2 * R + 1);
        sum += tmp[(((y + R + 1) % T) * T + x) * 3 + c] - tmp[(((y - R + T) % T) * T + x) * 3 + c];
      }
    }
  }

  const px = Buffer.alloc(T * T * 3);
  for (let i = 0; i < px.length; i++) px[i] = Math.max(0, Math.min(255, Math.round(out[i] - low[i] + tone[i % 3])));
  await sharp(px, { raw: { width: T, height: T, channels: 3 } }).jpeg({ quality: 74, mozjpeg: true, chromaSubsampling: '4:2:0' }).toFile(file);
  return { width: T, height: T };
}
