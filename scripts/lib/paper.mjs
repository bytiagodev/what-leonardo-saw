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

// Real paper grain: a blank patch of the sheet with its slow tone drift, specks and strokes removed, set to the given tone.
// The patch is scattered over a large tile at random positions and flips, each copy feathered into the ones beneath
// and wrapped at the edges, so the tile repeats without seams and without the symmetry that mirror-tiling shows.
// `strength` scales the grain: scans differ, and a painting's craquelure needs more than a clean sheet's fibres.
export async function paperTile(src, patch, scale, tone, file, strength = 1) {
  const w = Math.max(40, Math.round(patch.width * scale)), h = Math.max(40, Math.round(patch.height * scale));
  const base = sharp(await open(src).extract(patch).resize(w, h).removeAlpha().toBuffer());
  const p = await base.clone().raw().toBuffer(), b = await base.clone().blur(18).raw().toBuffer();
  const grain = new Float32Array(p.length);
  for (let i = 0; i < p.length; i++) grain[i] = Math.max(-11, Math.min(11, (p[i] - b[i]) * strength));

  const T = 1024, out = new Float32Array(T * T * 3);
  let seed = 20261110;
  const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
  const stamp = (ox, oy, fx, fy) => {
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const al = Math.min(1, Math.min(x, w - 1 - x) / (w * 0.3)) * Math.min(1, Math.min(y, h - 1 - y) / (h * 0.3));
      if (al <= 0) continue;
      const sx = fx ? w - 1 - x : x, sy = fy ? h - 1 - y : y;
      const t = ((((oy + y) % T) + T) % T * T + (((ox + x) % T) + T) % T) * 3, g = (sy * w + sx) * 3;
      for (let c = 0; c < 3; c++) out[t + c] = out[t + c] * (1 - al) + grain[g + c] * al;
    }
  };
  // A first pass on a loose grid covers every pixel; a second scatters more copies so no grid shows.
  for (let y = -h / 2; y < T; y += h * 0.45) for (let x = -w / 2; x < T; x += w * 0.45) stamp(Math.round(x + rnd() * w * 0.3), Math.round(y + rnd() * h * 0.3), rnd() < 0.5, rnd() < 0.5);
  const extra = Math.round((T * T) / (w * h) * 1.5);
  for (let i = 0; i < extra; i++) stamp(Math.floor(rnd() * T), Math.floor(rnd() * T), rnd() < 0.5, rnd() < 0.5);

  const px = Buffer.alloc(T * T * 3);
  for (let i = 0; i < px.length; i++) px[i] = Math.max(0, Math.min(255, Math.round(out[i] + tone[i % 3])));
  await sharp(px, { raw: { width: T, height: T, channels: 3 } }).jpeg({ quality: 82, mozjpeg: true }).toFile(file);
  return { width: T, height: T };
}
