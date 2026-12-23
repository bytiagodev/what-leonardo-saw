// Finding his ink on a sheet, shared by the blank paper (scripts/build-blank.mjs) and the order maps
// (scripts/build-order.mjs), so the two agree exactly on which pixels are ink (docs/engine-notes.md, "Building the files").
import sharp from 'sharp';

// One plane blurred with a gaussian. Sharp can hand back more than one channel for a one-channel input, so the
// first channel is picked out explicitly (docs/engine-notes.md, "Images and sharp").
export async function blurPlane(plane, w, h, sigma) {
  const bytes = Buffer.from(Uint8Array.from(plane, (v) => Math.max(0, Math.min(255, Math.round(v)))));
  const { data, info } = await sharp(bytes, { raw: { width: w, height: h, channels: 1 } }).blur(Math.max(0.3, sigma)).raw().toBuffer({ resolveWithObject: true });
  const res = new Float32Array(w * h);
  for (let i = 0; i < res.length; i++) res[i] = data[i * info.channels];
  return res;
}

// The largest value within r pixels, separable.
export function grow(mask, w, h, r) {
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

// The sheet's main window at width W, as three float planes.
export async function loadWindow(src, main, W) {
  const win = { left: main.x, top: main.y, width: main.w, height: main.h };
  const { data, info } = await sharp(src, { limitInputPixels: false }).extract(win).resize({ width: W }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const w = info.width, h = info.height, n = w * h;
  const rgb = [0, 1, 2].map((k) => { const p = new Float32Array(n); for (let i = 0; i < n; i++) p[i] = data[i * 3 + k]; return p; });
  return { data, rgb, w, h, n };
}

// Step 1, the ink: lightness (or the darkest channel, on blue paper) against a wide blur of the paper round it,
// as a soft mask from 0 to 1. Step 2, the weight: 0 on ink, on a border round it and wherever ink is dense
// (the gaps inside hatching are not clean paper), 1 on clean paper. `W` is the width the window was loaded at.
export async function inkAndWeight(s, rgb, w, h, W) {
  const n = w * h;
  const L = new Float32Array(n);
  for (let i = 0; i < n; i++) L[i] = s.inkChannel === 'min' ? Math.min(rgb[0][i], rgb[1][i], rgb[2][i]) : 0.299 * rgb[0][i] + 0.587 * rgb[1][i] + 0.114 * rgb[2][i];
  const paper = await blurPlane(L, w, h, w * 0.03 / 2);
  const t0 = s.inkFloor ?? 3, t1 = s.inkCeil ?? 22;
  const ink = new Float32Array(n);
  for (let i = 0; i < n; i++) ink[i] = Math.max(0, Math.min(1, (paper[i] - L[i] - t0) / (t1 - t0)));
  const r = Math.max(1, Math.round((s.inkGrow ?? 4) * W / 2000));
  const grown = grow(ink.map((v) => (v > 0.04 ? Math.min(1, v * 3) : 0)), w, h, r);
  const density = await blurPlane(ink.map((v) => v * 255), w, h, (s.inkDensity ?? 16) * W / 2000);
  const wt = grown.map((v, i) => (1 - v) * Math.max(0, 1 - (density[i] / 255) * 10));
  return { L, ink, wt };
}
