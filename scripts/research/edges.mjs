// Proposes a `main` window inside a sheet's own edges: the largest centred rectangle whose border rows and
// columns are paper, not mount, black surround or torn edge. Writes a preview with the window drawn in red.
// Usage: node scripts/research/edges.mjs <out dir> <sheet id> [sheet id...]
// The numbers are a proposal. Look at the preview, adjust by eye on a grid, then write them into data/sheets.json.
import sharp from 'sharp';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const [outDir, ...ids] = process.argv.slice(2);
mkdirSync(outDir, { recursive: true });
const sheets = JSON.parse(readFileSync('data/sheets.json', 'utf8'));
const W = 600;

for (const id of ids) {
  const s = sheets.find((x) => x.id === id);
  const src = ['.jpg', '.png'].map((e) => join('originals', s.image + e)).find(existsSync);
  const meta = await sharp(src, { limitInputPixels: false }).metadata();
  const k = meta.width / W, H = Math.round(meta.height / k);
  const { data } = await sharp(src, { limitInputPixels: false }).resize(W, H, { fit: 'fill' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const at = (x, y) => (y * W + x) * 3;
  // Paper colour: the median of the central half of the sheet.
  const cs = [[], [], []];
  for (let y = H >> 2; y < (3 * H) >> 2; y += 2) for (let x = W >> 2; x < (3 * W) >> 2; x += 2) for (let c = 0; c < 3; c++) cs[c].push(data[at(x, y) + c]);
  const paper = cs.map((v) => v.sort((a, b) => a - b)[v.length >> 1]);
  const isPaper = (x, y) => { const i = at(x, y); return Math.abs(data[i] - paper[0]) + Math.abs(data[i + 1] - paper[1]) + Math.abs(data[i + 2] - paper[2]) < 70; };
  // Share of paper along a row or column segment.
  const rowShare = (y, x0, x1) => { let n = 0; for (let x = x0; x < x1; x++) n += isPaper(x, y); return n / (x1 - x0); };
  const colShare = (x, y0, y1) => { let n = 0; for (let y = y0; y < y1; y++) n += isPaper(x, y); return n / (y1 - y0); };
  let l = 0, r = W - 1, t = 0, b = H - 1;
  // Shrink each side until its edge line is mostly paper (ink lines are thin, so 75% is enough), repeating
  // because each side's test depends on the others.
  for (let pass = 0; pass < 4; pass++) {
    while (l < r && colShare(l, t, b) < 0.75) l++;
    while (r > l && colShare(r, t, b) < 0.75) r--;
    while (t < b && rowShare(t, l, r) < 0.75) t++;
    while (b > t && rowShare(b, l, r) < 0.75) b--;
  }
  // A margin inside the edge: torn and darkened borders run a little way in.
  const m = Math.round(Math.min(r - l, b - t) * 0.02);
  l += m; r -= m; t += m; b -= m;
  const win = { left: Math.round(l * k), top: Math.round(t * k), width: Math.round((r - l) * k), height: Math.round((b - t) * k) };
  console.log(`${id}: main ${win.left}, ${win.top}, ${win.width}, ${win.height}  (scan ${meta.width} x ${meta.height})`);
  const svg = `<svg width="${W}" height="${H}"><rect x="${l}" y="${t}" width="${r - l}" height="${b - t}" fill="none" stroke="red" stroke-width="2"/></svg>`;
  await sharp(src, { limitInputPixels: false }).resize(W, H, { fit: 'fill' }).composite([{ input: Buffer.from(svg) }]).jpeg().toFile(join(outDir, `${id}-edges.jpg`));
}
