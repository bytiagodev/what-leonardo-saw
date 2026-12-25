// The page's paper, measured from the blue sheet of the rider on a rearing horse (RCIN 912358).
// A bare patch of the scan gives the grain. Its spectrum is kept and its phases are shuffled, so the
// tile has the tooth of the real paper, joins without a seam and shows no mark twice.
//
// Usage: npm run paper
import sharp from 'sharp';

const N = 256;
const patch = await sharp('originals/sforza-horse.jpg').extract({ left: 2150, top: 60, width: N, height: N }).greyscale().raw().toBuffer();
const px = Float64Array.from(patch);
const mean = px.reduce((a, b) => a + b, 0) / px.length;
for (let i = 0; i < px.length; i++) px[i] -= mean;

function fft(re, im, inv) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = ((inv ? 2 : -2) * Math.PI) / len;
    for (let i = 0; i < n; i += len)
      for (let k = 0; k < len / 2; k++) {
        const c = Math.cos(ang * k), s = Math.sin(ang * k), a = i + k, b = a + len / 2;
        const xr = re[b] * c - im[b] * s, xi = re[b] * s + im[b] * c;
        re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi;
      }
  }
}
function fft2(re, im, inv) {
  for (const row of [true, false])
    for (let j = 0; j < N; j++) {
      const at = (i) => (row ? j * N + i : i * N + j);
      const a = Float64Array.from({ length: N }, (_, i) => re[at(i)]), b = Float64Array.from({ length: N }, (_, i) => im[at(i)]);
      fft(a, b, inv);
      for (let i = 0; i < N; i++) { re[at(i)] = a[i]; im[at(i)] = b[i]; }
    }
}

// Phases come from white noise, so that they pair up and the result is a real picture.
let seed = 1452;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const re = Float64Array.from(px), im = new Float64Array(N * N);
fft2(re, im);
const nr = Float64Array.from({ length: N * N }, () => rand() + rand() + rand() - 1.5), ni = new Float64Array(N * N);
fft2(nr, ni);
for (let j = 0; j < N; j++)
  for (let i = 0; i < N; i++) {
    const c = j * N + i, fx = Math.min(i, N - i), fy = Math.min(j, N - j);
    const amp = Math.hypot(re[c], im[c]) * (Math.hypot(fx, fy) < 4 ? 0 : 1); // no blotches: they would repeat
    const p = Math.atan2(ni[c], nr[c]);
    re[c] = amp * Math.cos(p);
    im[c] = amp * Math.sin(p);
  }
fft2(re, im, true);
const sd = Math.sqrt(re.reduce((a, b) => a + b * b, 0) / re.length);
const out = Buffer.alloc(N * N * 4);
for (let i = 0; i < N * N; i++) {
  const v = Math.max(-3, Math.min(3, re[i] / sd)) / 3;
  out[i * 4] = out[i * 4 + 1] = out[i * 4 + 2] = v < 0 ? 0 : 255;
  out[i * 4 + 3] = Math.round(Math.abs(v) * 46);
}
await sharp(out, { raw: { width: N, height: N, channels: 4 } }).webp({ quality: 40, alphaQuality: 60 }).toFile('public/ink/grain.webp');
const { channels } = await sharp('originals/sforza-horse.jpg').extract({ left: 2150, top: 60, width: N, height: N }).stats();
console.log('paper', channels.slice(0, 3).map((c) => Math.round(c.mean)).join(' '));
