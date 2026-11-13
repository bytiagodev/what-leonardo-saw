// Takes full-size screenshots of the running site with headless Edge, for checking a page at real widths.
// Usage: node scripts/shoot.mjs <outDir> <path without leading slash> <name> [height] [widths, comma separated]
// Writes <outDir>/<name>-<width>.png for each width (390 is shot as a phone frame),
// and <outDir>/<name>-all.jpg with them side by side at reduced size.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';

const [outDir, path = '', name = 'page', height = '2600', list = '1920,1440,1024,390'] = process.argv.slice(2);
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const url = 'http://localhost:4321/' + path;
const h = Number(height);
const widths = list.split(',').map(Number);
mkdirSync(outDir, { recursive: true });

// Headless Edge fails silently on very tall narrow windows, so a phone frame is capped.
const PHONE_MAX = 6000;
const shoot = (target, w, file, hh = h) => {
  // Edge sometimes exits without writing the file, so try a few times.
  for (let attempt = 0; attempt < 4; attempt++) {
    rmSync(file, { force: true });
    try {
      execFileSync(EDGE, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', `--window-size=${w},${hh}`, '--virtual-time-budget=8000', `--screenshot=${file}`, target], { stdio: 'ignore' });
    } catch {}
    // Edge can return before the file is on disk: wait for it, and for its size to settle.
    let size = -1;
    for (let i = 0; i < 80; i++) {
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 250);
      if (!existsSync(file)) continue;
      const now = statSync(file).size;
      if (now > 0 && now === size) return;
      size = now;
    }
  }
  throw new Error(`Edge did not write ${file}`);
};

for (const w of widths) {
  const file = join(outDir, `${name}-${w}.png`);
  if (w >= 500) { shoot(url, w, file); continue; }
  // Headless Edge will not render narrower than 500 px, so a phone is a narrow frame in a wider window.
  const frame = join(outDir, `frame-${w}.html`);
  writeFileSync(frame, `<!doctype html><body style="margin:0;background:#666"><iframe src="${url}" width="${w}" height="${Math.min(h, PHONE_MAX)}" style="border:0;display:block"></iframe>`);
  const raw = join(outDir, `${name}-${w}-raw.png`);
  shoot(pathToFileURL(frame).href, 500, raw, Math.min(h, PHONE_MAX));
  await sharp(raw).extract({ left: 0, top: 0, width: w, height: Math.min(h, PHONE_MAX) }).toFile(file);
}

const target = 1400;
const parts = [];
let x = 0;
for (const w of widths) {
  const input = await sharp(join(outDir, `${name}-${w}.png`)).resize({ height: target, fit: "inside" }).toBuffer();
  parts.push({ input, left: x, top: 0 });
  x += (await sharp(input).metadata()).width + 12;
}
await sharp({ create: { width: x, height: target, channels: 3, background: '#ff00ff' } }).composite(parts).jpeg({ quality: 82 }).toFile(join(outDir, `${name}-all.jpg`));
console.log(name);
