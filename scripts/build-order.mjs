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

function seeded(n) {
  let a = n >>> 0;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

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

// Connected pieces of a binary mask (8-connected), restricted to pixels of one region. Returns a label per pixel.
function components(on, w, h) {
  const label = new Int32Array(w * h).fill(-1);
  let next = 0;
  const stack = [];
  for (let i = 0; i < w * h; i++) {
    if (!on[i] || label[i] >= 0) continue;
    label[i] = next; stack.push(i);
    while (stack.length) {
      const j = stack.pop(), x = j % w, y = (j / w) | 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const xx = x + dx, yy = y + dy;
        if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
        const k = yy * w + xx;
        if (on[k] && label[k] < 0) { label[k] = next; stack.push(k); }
      }
    }
    next++;
  }
  return { label, count: next };
}

// Group pixels by label into pieces with their pixel lists.
function piecesOf(label, count, w) {
  const pieces = Array.from({ length: count }, () => []);
  for (let i = 0; i < label.length; i++) if (label[i] >= 0) pieces[label[i]].push(i);
  return pieces.filter((p) => p.length).map((idx) => ({ idx, w }));
}

// Times for a drawing region, from 0 to 1, on the pixels of `idx` pieces.
function drawRegion(pieces, ink, w, r, angle, rnd) {
  const a = (angle * Math.PI) / 180, dx = Math.cos(a), dy = Math.sin(a);
  const corners = [[r.x, r.y], [r.x + r.w, r.y], [r.x, r.y + r.h], [r.x + r.w, r.y + r.h]].map(([x, y]) => x * dx + y * dy);
  const p0 = Math.min(...corners), span = Math.max(...corners) - p0 || 1;
  const size = Math.max(r.w, r.h);
  // A stroke bigger than 3% of the region (a figure joined by touching lines) is not cut up: it grows out along its
  // own lines from its upper right end, by distance measured inside the stroke, as if several pens followed it.
  const limit = 0.03 * r.w * r.h, parts = [], grown = [];
  for (const pc of pieces) (pc.idx.length <= limit ? parts : grown).push(pc.idx);
  const info = parts.map((idx) => {
    let sx = 0, sy = 0, sb = 0;
    for (const i of idx) { sx += i % w; sy += (i / w) | 0; sb += ink[i]; }
    const cx = sx / idx.length, cy = sy / idx.length;
    // The piece's long axis, from the covariance of its pixels.
    let xx = 0, yy = 0, xy = 0;
    for (const i of idx) { const X = (i % w) - cx, Y = ((i / w) | 0) - cy; xx += X * X; yy += Y * Y; xy += X * Y; }
    const th = 0.5 * Math.atan2(2 * xy, xx - yy);
    let ux = Math.cos(th), uy = Math.sin(th);
    let lo = Infinity, hi = -Infinity;
    for (const i of idx) { const u = ((i % w) - cx) * ux + (((i / w) | 0) - cy) * uy; lo = Math.min(lo, u); hi = Math.max(hi, u); }
    // Start from the end nearer the upper right (larger x - y): a left-hander's pulling stroke.
    const endA = [cx + ux * lo, cy + uy * lo], endB = [cx + ux * hi, cy + uy * hi];
    if (endA[0] - endA[1] < endB[0] - endB[1]) { ux = -ux; uy = -uy; [lo, hi] = [-hi, -lo]; }
    return { idx, cx, cy, ux, uy, lo, len: hi - lo, bold: (sb / idx.length) * Math.sqrt(idx.length) };
  });
  const order = info.map((_, k) => k).sort((a1, b1) => info[b1].bold - info[a1].bold);
  const rank = new Float32Array(info.length);
  order.forEach((k, r1) => { rank[k] = info.length > 1 ? r1 / (info.length - 1) : 0; });
  const times = new Map();
  let maxT = 0;
  info.forEach((c, k) => {
    const proj = ((c.cx * dx + c.cy * dy) - p0) / span;
    const start = 0.7 * proj + 0.3 * rank[k] + (rnd() - 0.5) * 0.08;
    const dur = Math.min(0.2, Math.max(0.015, 0.25 * c.len / size));
    for (const i of c.idx) {
      const u = c.len > 0 ? (((i % w) - c.cx) * c.ux + (((i / w) | 0) - c.cy) * c.uy - c.lo) / c.len : 0;
      const t = start + dur * u;
      times.set(i, t);
      maxT = Math.max(maxT, t);
    }
  });
  // The large strokes: start by their upper right end along the angle, like the rest, and run along themselves.
  for (const idx of grown) {
    const set = new Map();
    idx.forEach((i, k) => set.set(i, k));
    let s0 = idx[0], best = -Infinity, sx = 0, sy = 0;
    for (const i of idx) { const x = i % w, y = (i / w) | 0; sx += x; sy += y; if (x - y > best) { best = x - y; s0 = i; } }
    const d = new Int32Array(idx.length).fill(-1), queue = [s0];
    d[set.get(s0)] = 0;
    let dmax = 0;
    for (let q = 0; q < queue.length; q++) {
      const i = queue[q], x = i % w, y = (i / w) | 0, di = d[set.get(i)];
      for (let yy = y - 1; yy <= y + 1; yy++) for (let xx = x - 1; xx <= x + 1; xx++) {
        const j = yy * w + xx, kj = set.get(j);
        if (kj === undefined || d[kj] >= 0) continue;
        d[kj] = di + 1; dmax = Math.max(dmax, di + 1); queue.push(j);
      }
    }
    const cx = sx / idx.length, cy = sy / idx.length;
    const start = 0.7 * (((cx * dx + cy * dy) - p0) / span);
    const dur = Math.min(0.6, Math.max(0.05, 0.35 * dmax / size));
    idx.forEach((i, k) => { const t1 = start + dur * (d[k] >= 0 ? d[k] / (dmax || 1) : 1); times.set(i, t1); maxT = Math.max(maxT, t1); });
  }
  let minT = Infinity;
  for (const t of times.values()) if (t < minT) minT = t;
  for (const [i, t] of times) times.set(i, (t - minT) / ((maxT - minT) || 1));
  return times;
}

// Times for a writing region: lines top to bottom, each line right to left, each letter whole.
function writeRegion(pieces, ink, w, r, bandMax) {
  // Row profile of the ink inside the region.
  const rows = new Float32Array(r.h);
  for (const pc of pieces) for (const i of pc.idx) { const y = ((i / w) | 0) - r.y; if (y >= 0 && y < r.h) rows[y] += 1; }
  let peak = 1;
  for (const v of rows) if (v > peak) peak = v;
  let bands = [];
  // Raise the threshold until no band is taller than a line (docs/engine-notes.md, "Building the files").
  for (let thr = 0.02 * peak; thr < peak; thr *= 1.25) {
    bands = [];
    let s = -1;
    for (let y = 0; y <= r.h; y++) {
      const on = y < r.h && rows[y] > thr;
      if (on && s < 0) s = y;
      if (!on && s >= 0) { if (y - s > 2) bands.push([s, y]); s = -1; }
    }
    if (bands.length && Math.max(...bands.map(([a, b]) => b - a)) <= bandMax) break;
  }
  if (!bands.length) bands = [[0, r.h]];
  const N = bands.length, times = new Map();
  for (const pc of pieces) {
    let sy = 0, xr = -Infinity;
    for (const i of pc.idx) { sy += (i / w) | 0; xr = Math.max(xr, i % w); }
    const cy = sy / pc.idx.length - r.y;
    // The band this piece belongs to: the one holding its centre, or the nearest.
    let b = 0, best = Infinity;
    bands.forEach(([a, z], k) => { const d = cy < a ? a - cy : cy > z ? cy - z : 0; if (d < best) { best = d; b = k; } });
    const along = Math.min(1, Math.max(0, (r.x + r.w - xr) / r.w));
    // Each piece appears whole within a short moment from its right edge.
    for (const i of pc.idx) {
      const inside = Math.max(0, xr - (i % w)) / r.w;
      times.set(i, (b + Math.min(0.999, along + inside * 0.15)) / N);
    }
  }
  return times;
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

  // Strokes: ink above 0.35, found once over the whole sheet. Each belongs whole to one region, by its centre:
  // the smallest region that holds the centre, or the nearest region. So no stroke is cut along a region's edge.
  const on = new Uint8Array(n);
  for (let i = 0; i < n; i++) on[i] = ink[i] >= 0.35 ? 1 : 0;
  const all = components(on, w, h);
  const allPieces = piecesOf(all.label, all.count, w);
  const byRegion = regions.map(() => []);
  for (const pc of allPieces) {
    let sx = 0, sy = 0;
    for (const i of pc.idx) { sx += i % w; sy += (i / w) | 0; }
    const x = sx / pc.idx.length, y = sy / pc.idx.length;
    let best = -1, area = Infinity, near = 0, nd = Infinity;
    regions.forEach((g, gi) => {
      const r = g.r, ddx = x < r.x ? r.x - x : x > r.x + r.w ? x - r.x - r.w : 0, ddy = y < r.y ? r.y - y : y > r.y + r.h ? y - r.y - r.h : 0;
      if (ddx === 0 && ddy === 0 && r.w * r.h < area) { area = r.w * r.h; best = gi; }
      if (ddx + ddy < nd) { nd = ddx + ddy; near = gi; }
    });
    byRegion[best >= 0 ? best : near].push(pc);
  }

  const time = new Float32Array(n).fill(-1);
  let start = 0;
  const rnd = seeded(s.id.length * 7919 + s.id.charCodeAt(0));
  for (let g = 0; g < regions.length; g++) {
    const reg = regions[g];
    const pieces = byRegion[g];
    if (reg.as === 'paper') { for (const pc of byRegion[g]) for (const i of pc.idx) time[i] = 0; continue; }
    const local = reg.as === 'writing' ? writeRegion(pieces, ink, w, reg.r, 62 * w / 1440) : drawRegion(pieces, ink, w, reg.r, reg.angle ?? 90, rnd);
    for (const [i, t] of local) time[i] = start + reg.share * t;
    start += reg.share;
  }

  // Every other pixel the blank changes (the soft edge of a stroke, its halo, the gaps in hatching) takes the time
  // of the nearest stroke, so it appears with it and no pale halo arrives early. Two chamfer passes carry it.
  const dist = new Float32Array(n).fill(Infinity);
  for (let i = 0; i < n; i++) if (time[i] >= 0) dist[i] = 0;
  const pass = (fwd) => {
    const ys = fwd ? [0, h, 1] : [h - 1, -1, -1], xs = fwd ? [0, w, 1] : [w - 1, -1, -1];
    const nb = fwd ? [[-1, 0, 1], [0, -1, 1], [-1, -1, 1.4], [1, -1, 1.4]] : [[1, 0, 1], [0, 1, 1], [1, 1, 1.4], [-1, 1, 1.4]];
    for (let y = ys[0]; y !== ys[1]; y += ys[2]) for (let x = xs[0]; x !== xs[1]; x += xs[2]) {
      const i = y * w + x;
      for (const [ddx, ddy, c] of nb) {
        const xx = x + ddx, yy = y + ddy;
        if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
        const j = yy * w + xx;
        if (dist[j] + c < dist[i]) { dist[i] = dist[j] + c; time[i] = time[j]; }
      }
    }
  };
  pass(true); pass(false);

  // Paper the blank leaves as scanned never appears: 255. Everything else gets its time, 0 to 254.
  const map = new Uint8Array(n);
  for (let i = 0; i < n; i++) map[i] = wt[i] >= 0.999 && ink[i] < 0.1 ? 255 : Math.min(254, Math.max(0, Math.round((time[i] < 0 ? 1 : time[i]) * 254)));
  // Soften the leading edge by one pixel, among timed pixels only.
  const soft = Uint8Array.from(map);
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
    const i = y * w + x;
    if (map[i] === 255) continue;
    let s1 = 0, c = 0;
    for (let ddy = -1; ddy <= 1; ddy++) for (let ddx = -1; ddx <= 1; ddx++) { const v = map[i + ddy * w + ddx]; if (v !== 255) { s1 += v; c++; } }
    soft[i] = Math.round(s1 / c);
  }
  const file = `${name}-order.webp`;
  await sharp(Buffer.from(soft), { raw: { width: w, height: h, channels: 1 } }).webp({ lossless: true, effort: 6 }).toFile(join(out, file));
  // Smaller orders, one for each stage file (half its width), so the first view fetches only what it can show.
  // Each smaller pixel is the mean of the timed pixels it covers, or 255 when most of it is never-drawn paper:
  // a plain resize would blend 255 into stroke edges and make them arrive late.
  const files = [];
  for (const sw of st.files.map((f) => Math.round(f.w / 2)).filter((x) => x < w - 8)) {
    const sh = Math.round(h * sw / w), k = w / sw, small = new Uint8Array(sw * sh);
    for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) {
      const x0 = Math.floor(x * k), x1 = Math.min(w, Math.ceil((x + 1) * k)), y0 = Math.floor(y * k), y1 = Math.min(h, Math.ceil((y + 1) * k));
      let sum = 0, timed = 0, all = 0;
      for (let yy = y0; yy < y1; yy++) for (let xx = x0; xx < x1; xx++) { const v = soft[yy * w + xx]; all++; if (v !== 255) { sum += v; timed++; } }
      small[y * sw + x] = timed * 2 < all ? 255 : Math.round(sum / timed);
    }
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
