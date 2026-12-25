// Lifts Leonardo's ink off its paper, so that a drawing can stand on the page without a box round it.
//
// For each entry in data/drawings.json it takes a crop of the scan, works out how bright the bare
// paper is round every pixel, and keeps only what is darker than that. The result is one flat ink
// colour with his line in the alpha channel. Nothing is redrawn. The untouched scan is saved too.
//
// Usage: npm run ink            all drawings
//        npm run ink -- water   only the ones named
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import sharp from 'sharp';

const INK = [18, 20, 28];
const drawings = JSON.parse(readFileSync('data/drawings.json', 'utf8'));
const only = process.argv.slice(2);
mkdirSync('public/ink', { recursive: true });
mkdirSync('public/sheets', { recursive: true });
const madeFile = 'src/content/ink.json';
const made = existsSync(madeFile) ? JSON.parse(readFileSync(madeFile, 'utf8')) : {};

// The brightest value within reach of each pixel, then smoothed: the paper with the ink gone.
function paper(px, w, h, r) {
  const pass = (src, n, m, at) => {
    const out = new Float32Array(src.length);
    for (let j = 0; j < m; j++)
      for (let i = 0; i < n; i++) {
        let top = 0;
        for (let k = Math.max(0, i - r); k <= Math.min(n - 1, i + r); k++) top = Math.max(top, src[at(k, j)]);
        out[at(i, j)] = top;
      }
    return out;
  };
  return pass(pass(px, w, h, (i, j) => j * w + i), h, w, (i, j) => i * w + j);
}

const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

for (const d of drawings) {
  if (only.length && !only.includes(d.id)) continue;
  const src = `originals/${d.from}.jpg`;
  const [left, top, width, height] = d.crop;
  const g = await sharp(src).extract({ left, top, width, height }).extractChannel('green').raw().toBuffer();

  const k = 8, sw = Math.ceil(width / k), sh = Math.ceil(height / k);
  const small = await sharp(g, { raw: { width, height, channels: 1 } }).blur(1.2).resize(sw, sh, { fit: 'fill' }).raw().toBuffer();
  const lit = paper(small, sw, sh, d.reach ?? 5);
  const ground = await sharp(Buffer.from(lit.map((v) => Math.round(v))), { raw: { width: sw, height: sh, channels: 1 } })
    .blur(3).resize(width, height, { fit: 'fill', kernel: 'cubic' }).extractChannel(0).raw().toBuffer();

  let mask = null;
  if (d.keep || d.circle) {
    const pts = (d.keep ?? []).map(([x, y]) => `${x - left},${y - top}`).join(' ');
    const holes = (d.drop ?? []).map(([x, y, w, h]) => `<rect x="${x - left}" y="${y - top}" width="${w}" height="${h}" fill="#000"/>`).join('');
    const round = d.circle ? `<circle cx="${d.circle[0] - left}" cy="${d.circle[1] - top}" r="${d.circle[2]}" fill="#fff"/><rect x="${d.square[0] - left}" y="${d.square[1] - top}" width="${d.square[2]}" height="${d.square[3]}" fill="#fff"/>` : '';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="#000"/><polygon points="${pts}" fill="#fff"/>${round}${holes}</svg>`;
    mask = await sharp(Buffer.from(svg)).blur(4).extractChannel(0).raw().toBuffer();
  }

  const floor = d.floor ?? 0.07, full = d.full ?? 0.5;
  const out = Buffer.alloc(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    let a = smooth(floor, full, 1 - g[i] / Math.max(1, ground[i]));
    if (mask) a *= mask[i] / 255;
    out[i * 4] = INK[0];
    out[i * 4 + 1] = INK[1];
    out[i * 4 + 2] = INK[2];
    out[i * 4 + 3] = Math.round(a * 255);
  }

  const widths = [...new Set([700, 1200, Math.min(1700, Math.round(width * 1.4))].map((w) => Math.min(w, Math.round(width * 1.4))))];
  for (const w of widths) {
    await sharp(out, { raw: { width, height, channels: 4 } }).resize(w, null, { kernel: 'lanczos3' }).webp({ quality: 60, alphaQuality: 72, effort: 6 }).toFile(`public/ink/${d.id}-${w}.webp`);
  }

  // How far the ink reaches on each side, in bands, so that text can follow its edge.
  const bands = 28, bh = height / bands;
  const reachOf = (side) => Array.from({ length: bands }, (_, b) => {
    const seen = new Uint32Array(width);
    for (let y = Math.floor(b * bh); y < Math.floor((b + 1) * bh); y++) for (let x = 0; x < width; x++) if (out[(y * width + x) * 4 + 3] > 90) seen[x]++;
    let run = 0;
    for (let n = 0; n < width; n++) { run += seen[side === 'left' ? n : width - 1 - n]; if (run > 6) return n / width; }
    return 1;
  });
  made[d.id] = { width, height, widths, left: reachOf('left').map((v) => +v.toFixed(3)), right: reachOf('right').map((v) => +v.toFixed(3)) };
  console.log(d.id, widths.join(' '));
}

const sheets = [...new Set(drawings.map((d) => d.from))].filter((s) => !only.length || drawings.some((d) => d.from === s && only.includes(d.id)));
for (const s of sheets) await sharp(`originals/${s}.jpg`).resize(2000, 2000, { fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 80, mozjpeg: true }).toFile(`public/sheets/${s}.jpg`);
writeFileSync(madeFile, JSON.stringify(made, null, 1) + '\n');
