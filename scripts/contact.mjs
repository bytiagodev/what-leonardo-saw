// Joins screenshots side by side for a quick look, or cuts one band out of a screenshot at full size.
// Usage: node scripts/contact.mjs join <dir> <out.jpg> <name:width> [<name:width> ...]
//        node scripts/contact.mjs crop <png> <out.jpg> <top> <height> [scale]
import sharp from 'sharp';

const [mode, ...args] = process.argv.slice(2);

if (mode === 'join') {
  const [dir, out, ...files] = args;
  const parts = [];
  let x = 0, H = 0;
  for (const f of files) {
    const [name, w] = f.split(':');
    const input = await sharp(`${dir}/${name}.png`).resize({ width: Number(w) }).toBuffer();
    const m = await sharp(input).metadata();
    parts.push({ input, left: x, top: 0 });
    x += m.width + 12;
    H = Math.max(H, m.height);
  }
  await sharp({ create: { width: x, height: H, channels: 3, background: '#ff00ff' } }).composite(parts).jpeg({ quality: 82 }).toFile(`${dir}/${out}`);
  console.log(out, x, H);
} else if (mode === 'crop') {
  const [src, out, top, h, scale = '1'] = args;
  const m = await sharp(src).metadata();
  await sharp(src).extract({ left: 0, top: Number(top), width: m.width, height: Math.min(Number(h), m.height - Number(top)) })
    .resize({ width: Math.round(m.width * Number(scale)) }).jpeg({ quality: 86 }).toFile(out);
  console.log(out);
}
