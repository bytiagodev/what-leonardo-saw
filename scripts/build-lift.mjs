// His sheets for the page (docs/rules.md, "The page"): the real sheet, and his ink lifted off it.
//
//   npm run lift                 every sheet in data/lift.json
//   npm run lift -- cats         only that one
//   npm run lift -- --proof cats also writes tmp/lift/<id>.png: the ink on the site's paper, at the size of the scan
//
// For each sheet: public/sheets/<id>-ink-<w>.webp, his ink with nothing behind it, never wider than the scan, and
// <id>-ink-order-<w>.webp, when each part of it appears (lossless). Records in src/data/lift.generated.json.
//
// With `sheet: true` it also writes <id>-sheet-<w>.webp, the scan itself with its stains and torn edges, cut out along
// `paper` and brought to the colour of the site's paper, and <id>-blank-<w>.webp, the same with his ink taken out, for
// the ink to arrive on. With `tile: true` it writes page-paper.jpg from that bare sheet: the paper of every page.
// `figures` are single drawings for the margins, cut out of the ink: { id, rect, outline } in the scan's pixels, each
// with its own order. `ink: false` leaves out the ink of the whole sheet.
//
// How: the scan is divided by its own paper, which leaves the share of light the ink lets through (the ratio, for
// each colour). On the site's paper P a pixel should then be P x ratio. That is stored as alpha = 1 - the darkest
// ratio, with the colour that makes the sum come out right, so the ink lies on the paper with no sheet behind it.
// Bare paper must be exactly empty, so only marks are kept: something clearly darker than the paper, and whatever
// faint edge touches it. The grain, the foxing and the edges of the sheet go.
//
// Settings in data/lift.json, all in the scan's pixels: `window` [x, y, w, h]; `paper`, the outline of the sheet
// (nothing outside it is kept); `wipe`, rectangles of dirt, and `specks` [x, y, radius], spots of it,
// and `cut`, outlines of it;
// `stained`, rectangles of brown paper at the edges; `sharpen`, for a small scan; `smallest`, the fewest
// pixels a mark may have; `draw`, the order of the ink (scripts/lib/order.mjs; shares are scaled to add up to 1).
import sharp from 'sharp';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { blurPlane, grow } from './lib/ink.mjs';
import { components, softenOrder, shrinkOrder, strokeTimes } from './lib/order.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'public/sheets');
const record = join(root, 'src/data/lift.generated.json');
const args = process.argv.slice(2);
const proof = args.includes('--proof');
const only = args.filter((a) => !a.startsWith('--'));
const list = JSON.parse(readFileSync(join(root, 'data/lift.json'), 'utf8'));
const sheets = JSON.parse(readFileSync(join(root, 'src/data/sheets.generated.json'), 'utf8'));
// The one paper of the site.
const P = sheets['water-sheet'].tone.match(/\w\w/g).map((v) => parseInt(v, 16));

const step = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const resizePlane = async (p, w, h, W, H) => {
  // Kept to a tenth of a level by spreading 0 to 255 over sixteen bits.
  const u = Uint16Array.from(p, (v) => Math.max(0, Math.min(65535, Math.round(v * 256))));
  const { data, info } = await sharp(u, { raw: { width: w, height: h, channels: 1 } }).resize(W, H, { kernel: 'cubic', fit: 'fill' }).toColourspace('grey16').raw({ depth: 'ushort' }).toBuffer({ resolveWithObject: true });
  const v = new Uint16Array(data.buffer, data.byteOffset, data.length / 2), r = new Float32Array(W * H);
  for (let i = 0; i < r.length; i++) r[i] = v[i * info.channels] / 256;
  return r;
};

// Inside the outline of the sheet (even-odd rule).
function inside(poly, x, y) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}

const within = (rects, X, Y) => (rects ?? []).some(([a, b, c, d]) => X >= a && X < a + c && Y >= b && Y < b + d);

// A gaussian average of `v` that counts only where `wt` says it is paper.
async function paperMean(v, wt, w, h, sigma) {
  const num = await blurPlane(v.map((x, i) => x * wt[i]), w, h, sigma), den = await blurPlane(wt.map((x) => x * 255), w, h, sigma);
  return { num, den };
}

async function lift(s) {
  const src = ['.jpg', '.png'].map((e) => join(root, 'originals', s.image + e)).find(existsSync);
  const [x0, y0, w, h] = s.window, n = w * h;
  // `plain: true` is a painting: cut to its window and otherwise left alone.
  if (s.plain) {
    const made = await Promise.all(s.widths.map(async (W) => {
      const f = `${s.id}-plain-${W}.webp`;
      await sharp(src, { limitInputPixels: false }).extract({ left: x0, top: y0, width: w, height: h }).resize({ width: W }).webp({ quality: 84, effort: 5 }).toFile(join(out, f));
      return { w: W, h: Math.round((h * W) / w), src: `/sheets/${f}` };
    }));
    return { window: { x: x0, y: y0, w, h }, files: [], orders: [], sheet: made, blank: [] };
  }
  const scan = sharp(await sharp(src).extract({ left: x0, top: y0, width: w, height: h }).removeAlpha().toBuffer());
  const { data } = await (s.sharpen ? scan.sharpen({ sigma: s.sharpen, m1: 0.6, m2: 1.6 }) : scan).raw().toBuffer({ resolveWithObject: true });
  const rgb = [0, 1, 2].map((c) => { const p = new Float32Array(n); for (let i = 0; i < n; i++) p[i] = data[i * 3 + c]; return p; });
  const on = new Uint8Array(n);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const X = x + x0 + 0.5, Y = y + y0 + 0.5;
    if (inside(s.paper, X, Y) && !within(s.wipe, X, Y) && !(s.cut ?? []).some((p) => inside(p, X, Y)) && !(s.specks ?? []).some(([a, b, r = 13]) => (X - a) ** 2 + (Y - b) ** 2 < r * r)) on[y * w + x] = 1;
  }

  // The paper under the ink, at a small size: first by letting the brighter pixels win over and over (so ink does
  // not pull it down), then again as a plain average of the pixels that turned out to be bare.
  const k = w > 900 ? 6 : 3, sw = Math.round(w / k), sh = Math.round(h / k), m = sw * sh;
  const small = [], bare = new Float32Array(m);
  for (const p of rgb) small.push(await resizePlane(p, w, h, sw, sh));
  for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) bare[y * sw + x] = on[Math.min(h - 1, Math.floor((y + 0.5) * k)) * w + Math.min(w - 1, Math.floor((x + 0.5) * k))];
  // Outside the sheet there is no paper to look at: it takes the sheet's usual tone, so the mount cannot leak in.
  const usual = small.map((p) => { const v = [...p].filter((_, i) => bare[i]).sort((a, b) => a - b); return v[Math.floor(v.length * 0.6)]; });
  const first = [];
  for (let c = 0; c < 3; c++) {
    const own = small[c].map((v, i) => (bare[i] ? v : usual[c]));
    let cur = own;
    for (let it = 0; it < 12; it++) { const b = await blurPlane(cur, sw, sh, 48 / k); cur = it === 11 ? b : own.map((v, i) => Math.max(v, b[i])); }
    first.push(cur);
  }
  const clean = bare.map((b, i) => (b && Math.min(...[0, 1, 2].map((c) => small[c][i] / first[c][i])) > 0.93 ? 1 : 0));
  const paper = [];
  for (let c = 0; c < 3; c++) {
    const { num, den } = await paperMean(small[c], clean, sw, sh, 30 / k);
    const ratio = [];
    for (let i = 0; i < m; i++) if (clean[i]) ratio.push(small[c][i] / first[c][i]);
    ratio.sort((a, b) => a - b);
    const mid = ratio[ratio.length >> 1];
    // Where there is little bare paper (the middle of a dark cat) the first estimate, brought to the same level, fills in.
    const est = first[c].map((v, i) => { const t = step(12, 90, den[i]); return (den[i] > 1 ? (num[i] / den[i]) * 255 : 0) * t + v * mid * (1 - t); });
    paper.push(await resizePlane(est, sw, sh, w, h));
  }

  // The ratio, and how dark each pixel is against its paper: `dark` by lightness (foxing is yellow, not dark), `d` in
  // the darkest channel, which is what the alpha needs.
  const ratio = rgb.map((p, c) => p.map((v, i) => Math.min(1, v / Math.max(1, paper[c][i]))));
  const [wr, wg, wb] = s.weights ?? [0.3, 0.59, 0.11];
  const dark = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    if (!on[i]) continue;
    // In a `stained` part only what is dark in red light counts: ink is, the brown of old paper is not.
    dark[i] = Math.max(0, within(s.stained, (i % w) + x0, ((i / w) | 0) + y0) ? 0.9 * (1 - ratio[0][i]) - 0.02 : 1 - (wr * ratio[0][i] + wg * ratio[1][i] + wb * ratio[2][i]));
  }
  const soft = await blurPlane(dark.map((v) => v * 255), w, h, 0.8);
  const low = s.low ?? 0.045, high = s.high ?? 0.12, smallest = s.smallest ?? 14;
  const maybe = new Uint8Array(n);
  for (let i = 0; i < n; i++) maybe[i] = soft[i] / 255 > low ? 1 : 0;
  const { label, count } = components(maybe, w, h);
  const size = new Int32Array(count), peak = new Float32Array(count), long = new Int32Array(count);
  const box = Array.from({ length: count }, () => [w, h, 0, 0]);
  for (let i = 0; i < n; i++) if (label[i] >= 0) {
    const l = label[i], b = box[l], x = i % w, y = (i / w) | 0;
    size[l]++; peak[l] = Math.max(peak[l], soft[i] / 255);
    b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y);
  }
  box.forEach((b, l) => { long[l] = Math.max(b[2] - b[0], b[3] - b[1]) + 1; });
  // A mark counts if it is dark enough somewhere, or long enough to be a light stroke.
  const stroke = s.stroke ?? 16;
  const keep = new Float32Array(n);
  for (let i = 0; i < n; i++) { const l = label[i]; if (l >= 0 && size[l] >= smallest && (peak[l] > high || (long[l] >= stroke && peak[l] > low * 1.35))) keep[i] = 1; }
  // Specks standing alone, far from any drawing, are paper too: the marks kept near a pixel must add up to something.
  const crowd = await blurPlane(keep.map((v) => v * 255), w, h, 14);
  const speck = new Uint8Array(count);
  for (let i = 0; i < n; i++) if (keep[i] && long[label[i]] < stroke * 1.4 && crowd[i] < (s.crowd ?? 14)) speck[label[i]] = 1;
  for (let i = 0; i < n; i++) if (keep[i] && speck[label[i]]) keep[i] = 0;
  const near = await blurPlane(grow(keep, w, h, 1).map((v) => v * 255), w, h, 0.7);

  // Colour and alpha.
  const rgba = Buffer.alloc(n * 4), alpha = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const r = [ratio[0][i], ratio[1][i], ratio[2][i]], d = 1 - Math.min(...r);
    // The faintest tones fade to nothing over a short range instead of stopping at a step.
    const a = on[i] ? d * step(0.015, 0.06, d) * Math.min(1, near[i] / 255) : 0;
    const A = Math.round(a * 255);
    if (!A) continue;
    alpha[i] = a;
    for (let c = 0; c < 3; c++) rgba[i * 4 + c] = Math.round(Math.max(0, Math.min(255, (P[c] * (r[c] - (1 - d))) / d)));
    rgba[i * 4 + 3] = A;
  }

  const files = [], sheetFiles = [], blanks = [], figures = {};
  if (s.sheet) await realSheet();
  for (const f of s.figures ?? []) figures[f.id] = await figure(f);
  if (s.ink !== false) for (const W of s.widths) {
    if (W > w) throw new Error(`${s.id}: ${W} is wider than its window`);
    const f = `${s.id}-ink-${W}.webp`;
    await sharp(rgba, { raw: { width: w, height: h, channels: 4 } }).resize({ width: W, kernel: 'lanczos3' }).webp({ quality: W === w ? 90 : 82, alphaQuality: W === w ? 96 : 90, effort: 6, smartSubsample: true }).toFile(join(out, f));
    files.push({ w: W, h: Math.round((h * W) / w), src: `/sheets/${f}` });
    console.log(`  ${f} ${Math.round(statSync(join(out, f)).size / 1024)} KB`);
  }

  const orders = [];
  if (s.draw) {
    const W = Math.round(w / 2), H = Math.round(h / 2), q = W / w;
    const half = await resizePlane(alpha.map((a) => a * 255), w, h, W, H);
    const ink = half.map((v) => Math.min(1, v / 255 / 0.45));
    const total = s.draw.reduce((a, g) => a + g.share, 0);
    const regions = s.draw.map((g) => ({ ...g, share: g.share / total, r: { x: Math.round((g.rect[0] - x0) * q), y: Math.round((g.rect[1] - y0) * q), w: Math.round(g.rect[2] * q), h: Math.round(g.rect[3] * q) } }));
    const time = strokeTimes(ink, W, H, regions, s.id);
    // It starts at 5, so the paper is bare before the first stroke. Every pixel has a time here, bare paper too (there is no ink on it to show), so nothing at a stroke's edge is late.
    const map = Uint8Array.from(time, (t) => Math.min(254, 5 + Math.round((t < 0 ? 1 : t) * 249)));
    const big = softenOrder(map, W, H);
    for (const width of s.widths) {
      const ow = Math.min(W, Math.max(400, Math.round(width / 2))), oh = Math.round((H * ow) / W);
      const px = ow === W ? big : shrinkOrder(big, W, H, ow, oh), f = `${s.id}-ink-order-${ow}.webp`;
      if (orders.some((o) => o.w === ow)) continue;
      await sharp(Buffer.from(px), { raw: { width: ow, height: ow === W ? H : oh, channels: 1 } }).webp({ lossless: true, effort: 6 }).toFile(join(out, f));
      orders.push({ w: ow, src: `/sheets/${f}` });
      console.log(`  ${f} ${Math.round(statSync(join(out, f)).size / 1024)} KB`);
    }
  }

  if (proof) {
    mkdirSync(join(root, 'tmp/lift'), { recursive: true });
    const T = 2048, tile = await sharp(join(root, 'public', sheets['water-sheet'].paper)).removeAlpha().raw().toBuffer();
    const px = Buffer.alloc((w + 80) * (h + 80) * 3), W = w + 80;
    for (let y = 0; y < h + 80; y++) for (let x = 0; x < W; x++) for (let c = 0; c < 3; c++) {
      const base = tile[((y % T) * T + (x % T)) * 3 + c], xx = x - 40, yy = y - 40;
      const i = xx >= 0 && yy >= 0 && xx < w && yy < h ? (yy * w + xx) * 4 : -1, a = i < 0 ? 0 : rgba[i + 3] / 255;
      px[(y * W + x) * 3 + c] = Math.round(base * (1 - a) + (i < 0 ? 0 : rgba[i + c]) * a);
    }
    await sharp(px, { raw: { width: W, height: h + 80, channels: 3 } }).png().toFile(join(root, `tmp/lift/${s.id}.png`));
  }
  return { window: { x: x0, y: y0, w, h }, files, orders, ...(s.sheet && { sheet: sheetFiles, blank: blanks }), ...(s.figures && { figures }) };

  // The sheet as it is, and the sheet with his ink taken out.
  async function realSheet() {
    const gain = [0, 1, 2].map((c) => P[c] / median(paper[c].filter((_, i) => i % 97 === 0 && on[i])));
    const sheet = Buffer.alloc(n * 4), bare = Buffer.alloc(n * 4);
    // Round the ink, wide enough to take its soft edges with it.
    const cover = await blurPlane(grow(keep, w, h, 3).map((v) => v * 255), w, h, 1.2);
    // Where the ink is dense there is little paper to go by: the sheet's usual tone stands in.
    const dense = await blurPlane(keep.map((v) => v * 255), w, h, 36), tone = [0, 1, 2].map((c) => median(paper[c].filter((_, i) => i % 97 === 0 && on[i])));
    const cut = new Float32Array(n);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) cut[y * w + x] = inside(s.paper, x + x0 + 0.5, y + y0 + 0.5) ? 255 : 0;
    const edge = await blurPlane(cut, w, h, 0.6);
    // The grain under the ink is borrowed from bare paper elsewhere on the sheet.
    // In small squares, each from another place, so that no pattern repeats.
    const [gx, gy, gw, gh] = s.grain, soft = [], Q = 37;
    const some = (a, b, k) => { const v = Math.sin(a * 127.1 + b * 311.7 + k * 74.7) * 43758.5453; return v - Math.floor(v); };
    const grainAt = (x, y) => { const a = Math.floor(x / Q), b = Math.floor(y / Q); return (gy - y0 + Math.floor(some(a, b, 1) * (gh - Q)) + (y % Q)) * w + gx - x0 + Math.floor(some(a, b, 2) * (gw - Q)) + (x % Q); };
    for (let c = 0; c < 3; c++) soft.push(await blurPlane(rgb[c], w, h, 6));
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x, m = cover[i] / 255, t = step(40, 130, dense[i]);
      const j = grainAt(x, y);
      for (let c = 0; c < 3; c++) {
        sheet[i * 4 + c] = Math.min(255, Math.round(rgb[c][i] * gain[c]));
        bare[i * 4 + c] = Math.max(0, Math.min(255, Math.round((rgb[c][i] * (1 - m) + (paper[c][i] * (1 - t) + tone[c] * t + rgb[c][j] - soft[c][j]) * m) * gain[c])));
      }
      sheet[i * 4 + 3] = bare[i * 4 + 3] = Math.round(edge[i]);
    }
    // The bare one is only for a sheet that draws itself.
    for (const [buf, name, list, q] of [[sheet, 'sheet', sheetFiles, 84], [bare, 'blank', blanks, 86]].slice(0, s.draw ? 2 : 1)) for (const W of s.widths) {
      const f = `${s.id}-${name}-${W}.webp`;
      await sharp(buf, { raw: { width: w, height: h, channels: 4 } }).resize({ width: W, kernel: 'lanczos3' }).webp({ quality: q, alphaQuality: 90, effort: 5, smartSubsample: true }).toFile(join(out, f));
      list.push({ w: W, h: Math.round((h * W) / w), src: `/sheets/${f}` });
      console.log(`  ${f} ${Math.round(statSync(join(out, f)).size / 1024)} KB`);
    }
    // The page: its spots would repeat down it, and the ghosts of hatching would show with nothing drawn over them, so
    // there more is taken out round the ink.
    if (s.tile) {
      const wideCover = await blurPlane(grow(keep, w, h, 12).map((v) => v * 255), w, h, 5);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const i = y * w + x, j = grainAt(x, y), t = step(20, 90, dense[i]);
        const m = Math.max(wideCover[i] / 255, ...(s.specks ?? []).map(([a, b, r = 13]) => 1 - step(r, r + 8, Math.hypot(x + x0 - a, y + y0 - b))));
        for (let c = 0; c < 3; c++) bare[i * 4 + c] = Math.max(0, Math.min(255, Math.round((rgb[c][i] * (1 - m) + (paper[c][i] * (1 - t) + tone[c] * t + rgb[c][j] - soft[c][j]) * m) * gain[c])));
      }
      // Behind words a dark fleck reads as a comma: nothing may stand out from the paper round it by much.
      for (let c = 0; c < 3; c++) {
        const v = new Float32Array(n); for (let i = 0; i < n; i++) v[i] = bare[i * 4 + c];
        const near = await blurPlane(v, w, h, 7);
        for (let i = 0; i < n; i++) bare[i * 4 + c] = Math.round(near[i] + 7 * Math.tanh((v[i] - near[i]) / 7));
      }
      await pagePaper(bare, s.tile);
    }
  }

  // The paper of the page: bare sheet with its stains, joined to itself by laying one end over the other.
  async function pagePaper(bare, [tx, ty, tw, th]) {
    const lap = 180, W = tw - lap, H = th - lap, res = Buffer.alloc(W * H * 3);
    const wide = [];
    // The colour the sheet really has on the screen, so that a sheet and the page beside it are the same.
    const M = [0, 1, 2].map((c) => { let t = 0, k = 0; for (let i = 0; i < n; i += 7) if (bare[i * 4 + 3] > 250) { t += bare[i * 4 + c]; k++; } return t / k; });
    console.log(`  the paper is ${M.map(Math.round)}`);
    for (let c = 0; c < 3; c++) { const v = new Float32Array(n); for (let i = 0; i < n; i++) v[i] = bare[i * 4 + 3] > 250 ? bare[i * 4 + c] : P[c]; wide.push(await blurPlane(v, w, h, 220)); }
    const at = (x, y, c) => { const i = (y + ty - y0) * w + x + tx - x0; return bare[i * 4 + c] - wide[c][i] + M[c]; };
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) for (let c = 0; c < 3; c++) {
      const a = x < lap ? step(0, lap, x) : 1, b = y < lap ? step(0, lap, y) : 1;
      const row = (yy) => (a < 1 ? at(x, yy, c) * a + at(x + W, yy, c) * (1 - a) : at(x, yy, c));
      res[(y * W + x) * 3 + c] = Math.max(0, Math.min(255, Math.round(b < 1 ? row(y) * b + row(y + H) * (1 - b) : row(y))));
    }
    await sharp(res, { raw: { width: W, height: H, channels: 3 } }).jpeg({ quality: 86, mozjpeg: true }).toFile(join(out, 'page-paper.jpg'));
    console.log(`  page-paper.jpg ${W}x${H} ${Math.round(statSync(join(out, 'page-paper.jpg')).size / 1024)} KB`);
  }

  // One drawing for a margin, with the order its ink arrives in.
  async function figure({ id, rect: [fx, fy, fw, fh], outline }) {
    const px = Buffer.alloc(fw * fh * 4), own = new Float32Array(fw * fh);
    for (let y = 0; y < fh; y++) for (let x = 0; x < fw; x++) {
      const i = (y + fy - y0) * w + x + fx - x0, j = y * fw + x;
      if (outline && !inside(outline, x + fx + 0.5, y + fy + 0.5)) continue;
      rgba.copy(px, j * 4, i * 4, i * 4 + 4); own[j] = alpha[i];
    }
    const W = Math.min(fw, 720), H = Math.round((fh * W) / fw), f = `${s.id}-fig-${id}.webp`;
    await sharp(px, { raw: { width: fw, height: fh, channels: 4 } }).resize({ width: W }).webp({ quality: 88, alphaQuality: 92, effort: 6, smartSubsample: true }).toFile(join(out, f));
    const mw = Math.round(W / 2), mh = Math.round(H / 2);
    const ink = (await resizePlane(own.map((a) => a * 255), fw, fh, mw, mh)).map((v) => Math.min(1, v / 255 / 0.45));
    const time = strokeTimes(ink, mw, mh, [{ r: { x: 0, y: 0, w: mw, h: mh }, as: 'drawing', angle: 90, share: 1 }], id);
    const map = softenOrder(Uint8Array.from(time, (t) => Math.min(254, 5 + Math.round((t < 0 ? 1 : t) * 249))), mw, mh), o = `${s.id}-fig-${id}-order.webp`;
    await sharp(Buffer.from(map), { raw: { width: mw, height: mh, channels: 1 } }).webp({ lossless: true, effort: 6 }).toFile(join(out, o));
    console.log(`  ${f} ${W}x${H} ${Math.round((statSync(join(out, f)).size + statSync(join(out, o)).size) / 1024)} KB`);
    return { src: `/sheets/${f}`, order: `/sheets/${o}`, w: W, h: H, native: fw };
  }
}

const median = (v) => { const a = Float32Array.from(v).sort(); return a[a.length >> 1]; };

for (const s of list) {
  if (only.length && !only.includes(s.id)) continue;
  console.log(s.id);
  const made = await lift(s);
  // Read again just before writing, so several sheets can be built side by side.
  const now = existsSync(record) ? JSON.parse(readFileSync(record, 'utf8')) : {};
  writeFileSync(record, JSON.stringify(Object.fromEntries(list.filter((l) => l.id === s.id || now[l.id]).map((l) => [l.id, l.id === s.id ? made : now[l.id]])), null, 2) + '\n');
}
