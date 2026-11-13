// Cuts a window out of an original scan and draws a measuring grid over it, labelled in ORIGINAL pixels.
// Use it to find the coordinates of anything on a sheet: a camera target, a chalk mark, a block of handwriting.
// Read the output image, read the numbers off the grid, write them into data/sheets.json. Never guess coordinates.
//
//   node scripts/research/grid.mjs <source> <out.jpg> [left top width height] [out width]
//
//   node scripts/research/grid.mjs originals/armoured-vehicle.jpg tmp/vehicle.jpg
//   node scripts/research/grid.mjs originals/armoured-vehicle.jpg tmp/gears.jpg 140 900 1100 700 1400

import sharp from 'sharp';

const [src, out, l, t, w, h, ow = '1200'] = process.argv.slice(2);
if (!src || !out) { console.log('Usage: node scripts/research/grid.mjs <source> <out.jpg> [left top width height] [out width]'); process.exit(1); }

const meta = await sharp(src, { limitInputPixels: false }).metadata();
const win = { left: Number(l) || 0, top: Number(t) || 0, width: Number(w) || meta.width, height: Number(h) || meta.height };
// Extract to a buffer first: sharp ignores extract() when chained straight into some later operations.
const buf = await sharp(src, { limitInputPixels: false }).extract(win).resize({ width: Number(ow) }).jpeg({ quality: 88 }).toBuffer();
const m = await sharp(buf).metadata();
const k = m.width / win.width;
const step = [25, 50, 100, 200, 250, 500, 1000].find((s) => s * k >= 90);

let g = '';
for (let x = Math.ceil(win.left / step) * step; x < win.left + win.width; x += step) {
  const px = (x - win.left) * k;
  g += '<line x1="' + px + '" y1="0" x2="' + px + '" y2="' + m.height + '" stroke="red" stroke-width="1" opacity=".45"/>';
  g += '<text x="' + (px + 3) + '" y="13" font-size="13" fill="red" font-family="Arial">' + x + '</text>';
}
for (let y = Math.ceil(win.top / step) * step; y < win.top + win.height; y += step) {
  const py = (y - win.top) * k;
  g += '<line x1="0" y1="' + py + '" x2="' + m.width + '" y2="' + py + '" stroke="red" stroke-width="1" opacity=".45"/>';
  g += '<text x="3" y="' + (py - 3) + '" font-size="13" fill="red" font-family="Arial">' + y + '</text>';
}
const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + m.width + '" height="' + m.height + '">' + g + '</svg>';
await sharp(buf).composite([{ input: Buffer.from(svg) }]).jpeg({ quality: 80 }).toFile(out);
console.log('original ' + meta.width + ' x ' + meta.height + ', window shown at ' + m.width + ' x ' + m.height + ', grid every ' + step + ' original pixels');
