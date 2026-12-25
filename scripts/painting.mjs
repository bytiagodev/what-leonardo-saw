// The Mona Lisa keeps its edges: it is a painting, and it has them. A crop of the face, and the whole.
//
// Usage: npm run painting
import sharp from 'sharp';

const open = () => sharp('originals/mona-lisa.jpg', { limitInputPixels: false });
for (const w of [700, 1300]) {
  await open().extract({ left: 2330, top: 1700, width: 2500, height: 2650 }).resize(w).jpeg({ quality: 80, mozjpeg: true }).toFile(`public/sheets/mona-lisa-face-${w}.jpg`);
}
await open().resize(null, 2000).jpeg({ quality: 80, mozjpeg: true }).toFile('public/sheets/mona-lisa.jpg');
