// Builds the ledger mock-ups in docs/mockups/fable for the parachute, the diving gear and the giant crossbow.
// Each page is a window onto his sheet at full width, with the strips above and below tiled from that sheet's own paper.
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';
const out = 'docs/mockups/fable/';

// Real paper grain: a blank patch of the sheet, slow tone drift removed, mirror-tiled so it repeats without seams.
// The usual colour of the paper in a window of the sheet: the median of each channel, so ink does not pull it darker.
async function paperTone(src, win) {
  const { data, info } = await sharp(src, { limitInputPixels: false }).extract(win).resize(240).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  return [0, 1, 2].map((c) => { const v = []; for (let i = c; i < data.length; i += info.channels) v.push(data[i]); v.sort((a, b) => a - b); return v[v.length >> 1]; });
}

async function paper(src, ex, scale, file, tone) {
  const w = Math.round(ex.width * scale), h = Math.round(ex.height * scale);
  const base = sharp(await sharp(src, { limitInputPixels: false }).extract(ex).resize(w, h).removeAlpha().toBuffer());
  const p = await base.clone().raw().toBuffer(), b = await base.clone().blur(14).raw().toBuffer(), o = Buffer.alloc(p.length);
  for (let i = 0; i < p.length; i++) o[i] = Math.max(0, Math.min(255, p[i] - b[i] + tone[i % 3]));
  const t = sharp(o, { raw: { width: w, height: h, channels: 3 } });
  const tiles = [await t.clone().png().toBuffer(), await t.clone().flop().png().toBuffer(), await t.clone().flip().png().toBuffer(), await t.clone().flip().flop().png().toBuffer()];
  await sharp({ create: { width: w * 2, height: h * 2, channels: 3, background: '#000' } })
    .composite(tiles.map((input, i) => ({ input, left: (i % 2) * w, top: (i >> 1) * h }))).jpeg({ quality: 90 }).toFile(out + file);
  return '#' + tone.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
}

// Finds the emptiest square of paper inside a window of the sheet: the block whose grain has the least ink or show-through.
async function blankPatch(src, win, size) {
  const k = 4, W = Math.round(win.width / k), H = Math.round(win.height / k), n = Math.round(size / k);
  const g = sharp(await sharp(src, { limitInputPixels: false }).extract(win).resize(W, H).removeAlpha().toColourspace('b-w').png().toBuffer());
  const P = await g.clone().blur(1.5).toColourspace('b-w').raw().toBuffer({ resolveWithObject: true }), p = P.data, c = P.info.channels, b = (await g.clone().blur(28).toColourspace('b-w').raw().toBuffer());
  let best = null;
  for (let y = 0; y + n <= H; y += 6) for (let x = 0; x + n <= W; x += 6) {
    let worst = 0, sum = 0;
    for (let j = 0; j < n; j += 2) for (let i = 0; i < n; i += 2) { const d = Math.abs(p[((y + j) * W + x + i) * c] - b[((y + j) * W + x + i) * c]); sum += d; if (d > worst) worst = d; }
    const score = worst + sum / (n * n / 4);
    if (!best || score < best.score) best = { score, x, y };
  }
  return { left: win.left + best.x * k, top: win.top + best.y * k, width: size, height: size };
}

const names = ['Parachute', 'Bridge', 'Diving gear', 'Aerial screw', 'Armoured vehicle', 'Giant crossbow'];
const said = ['none known', 'none known', 'none known', 'reached without him', 'none', 'none'];
const circles = (done, ink, chalk) => names.map((n, i) => {
  const now = i === done, next = i > done, c = now ? chalk : ink;
  return `<div${next ? ' class="next"' : ''}><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="27" fill="none" stroke="${c}" stroke-width="${now ? 1.6 : 0.9}"${next ? ' stroke-dasharray="2 4"' : ''}/>${next ? '' : `<circle cx="32" cy="32" r="1.3" fill="${c}"/>`}</svg>${n}<i>${i < done ? said[i] : ''}</i></div>`;
}).join('');

const pages = [
  { id: 'h-parachute', title: 'the parachute, result', src: 'originals/parachute.jpg', win: { left: 460, top: 330, width: 1440, height: 1100 }, scale: 1,
    ink: '#3a2714', chalk: '#9c3a22', done: 1,
    alt: 'A sheet of flying machine sketches by Leonardo, with a man hanging from a pyramid-shaped parachute at the right and his note beside it.',
    marks: '<ellipse cx="1212" cy="545" rx="158" ry="252" transform="rotate(-2 1212 545)"/>',
    notes: '<div class="n" style="left:792px;top:296px;width:262px"><span class="you">The parachute. You bet it works as drawn.</span><span class="no">Yes.</span><span class="why">Adrian Nicholas jumped with a replica in 2000 and landed safely.</span></div>',
    foot: 'Did anyone who came later learn it from him? <b>None known.</b><span>The first of six machines. Codex Atlanticus, f. 1058v. Biblioteca Ambrosiana.</span>' },
  { id: 'i-diving-gear', title: 'the diving gear, bet', src: 'originals/diving-gear.png', win: { left: 80, top: 760, width: 1920, height: 1560 }, scale: 0.75,
    ink: '#33291a', chalk: '#93361f', done: 2,
    alt: 'The left side of a sheet of machines by Leonardo. At the far left a thin tube runs down from a floating disc to the mouth of a bearded man.',
    marks: '<ellipse cx="92" cy="126" rx="96" ry="52" transform="rotate(-4 92 126)"/><ellipse cx="262" cy="940" rx="150" ry="138" transform="rotate(-3 262 940)"/><path d="M446 800 C 430 812, 418 824, 408 842"/><path d="M408 842 l 2 -14 M408 842 l 13 -6"/>',
    notes: '<div class="n" style="left:452px;top:724px;width:440px"><span class="t">The diving gear.</span>A tube runs from the float down to the mouth. In his words: "the mouth of the tube through which you breathe is above the water, supported on air sacks or cork".<span class="you" style="margin-top:10px">Bet before you know. Built as he drew it, would it work?</span><ul class="bets" style="margin-top:6px"><li>works as drawn</li><li class="on">partly</li><li>not at all</li></ul></div>',
    foot: 'Did anyone who came later learn it from him?<span>The third of six machines. Codex Atlanticus, f. 1069r. Biblioteca Ambrosiana. His words: Richter 1.</span>' },
  { id: 'j-giant-crossbow', title: 'the giant crossbow, the end', src: 'originals/giant-crossbow.jpg', win: { left: 420, top: 1700, width: 2440, height: 2080 }, scale: 1440 / 2440,
    ink: '#1d1b19', chalk: '#8f2f1c', done: 6,
    alt: 'A printed facsimile of the giant crossbow by Leonardo: a huge bow on a wheeled carriage, with a man standing on it for scale.',
    marks: '',
    notes: '<div class="n" style="left:112px;top:34px;width:430px"><span class="you">The giant crossbow. You bet it works partly.</span><span class="no">No.</span><span class="why">A British Army build could not be made to fire.</span></div>',
    foot: 'You called 3 of 6. <b>As far as anyone can show, none of the people who later built these things learned them from him.</b><span>Codex Atlanticus, in a printed facsimile of 1894. Biblioteca Ambrosiana.</span>' },
];

for (const p of pages) {
  const h = Math.round(p.win.height * p.scale);
  await sharp(p.src, { limitInputPixels: false }).extract(p.win).resize({ width: 1440 }).jpeg({ quality: 86 }).toFile(`${out}img/${p.id}-sheet.jpg`);
  const tone = await paper(p.src, await blankPatch(p.src, p.win, Math.round(110 / p.scale)), p.scale, `img/${p.id}-paper.jpg`, await paperTone(p.src, p.win));
  writeFileSync(`${out}${p.id}.html`, `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Dimmi mock-up: ${p.title}</title>
<style>
@font-face{font-family:Fell;src:url(fonts/im-fell-double-pica-latin-400-normal.woff2) format("woff2");font-style:normal}
@font-face{font-family:Fell;src:url(fonts/im-fell-double-pica-latin-400-italic.woff2) format("woff2");font-style:italic}
:root{--ink:${p.ink};--chalk:${p.chalk}}
*{box-sizing:border-box}
/* The page is his sheet. The strips above and below are tiled from a blank patch of the same sheet. */
body{margin:0;background:${tone} url(img/${p.id}-paper.jpg);font-family:Fell,serif;color:var(--ink);font-size:21px;line-height:1.42}
.leaf{position:relative;width:1440px;margin:0 auto;padding-top:36px}
.head{display:grid;grid-template-columns:440px 1fr;gap:70px;padding:0 84px;align-items:start;position:relative;z-index:2}
.head .q{font-style:italic;font-size:36px;line-height:1.12;margin:0}
.head .q small{display:block;font-size:17px;margin-bottom:10px;opacity:.75}
.head .a{font-size:23px;margin:6px 0 0;max-width:33em}
.sheet{position:relative;height:${h}px;margin-top:-10px}
.sheet img{display:block;width:1440px;height:${h}px;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 8%,#000 92%,transparent 100%);mask-image:linear-gradient(to bottom,transparent 0,#000 8%,#000 92%,transparent 100%)}
.sheet svg{position:absolute;inset:0;width:100%;height:100%;mix-blend-mode:multiply}
.n{position:absolute;color:var(--chalk);mix-blend-mode:multiply;font-style:italic;font-size:22px;line-height:1.25}
.n .t{color:var(--ink);font-style:normal;font-size:25px;display:block;margin-bottom:4px}
.n .you{font-size:19px;color:var(--ink);opacity:.85;display:block}
.n .no{font-size:72px;line-height:.95;display:block;margin:2px 0 6px}
.n .why{font-size:23px;line-height:1.24;display:block}
.bets{list-style:none;margin:14px 0 0;padding:0;font-size:27px;line-height:1.5}
.bets li{position:relative;width:max-content;padding:0 14px;margin-left:-14px}
.bets .on::after{content:"";position:absolute;inset:-3px -8px -5px -8px;border:2px solid var(--chalk);border-radius:50%;transform:rotate(-2.5deg);opacity:.8}
.foot{padding:0 84px 56px;margin-top:-6px;display:grid;grid-template-columns:440px 1fr;gap:70px;align-items:center}
.foot p{margin:0;font-style:italic;font-size:24px;line-height:1.2}
.foot p b{font-weight:400;color:var(--chalk)}
.foot p span{display:block;font-style:normal;font-size:17px;opacity:.75;margin-top:8px}
.six{display:grid;grid-template-columns:repeat(6,1fr);text-align:center;font-size:15.5px;line-height:1.2}
.six svg{display:block;margin:0 auto 6px;width:64px;height:64px}
.six i{display:block;color:var(--chalk);min-height:1.2em}
.six .next{opacity:.35}
</style>
<div class="leaf">
  <div class="head">
    <p class="q"><small>Dimmi. The second question</small>Did his inventions help build the things we use today?</p>
    <p class="a">Mostly no. His notebooks were scattered after 1570, his anatomy wasn't published until 1680, and helicopters and parachutes were invented again by people who had never seen his pages. His lasting mark was on painting.</p>
  </div>
  <div class="sheet">
    <img src="img/${p.id}-sheet.jpg" alt="${p.alt}">
    <svg viewBox="0 0 1440 ${h}" fill="none" stroke="${p.chalk}" stroke-width="2.2" stroke-linecap="round" opacity=".78">${p.marks}</svg>
    ${p.notes}
  </div>
  <div class="foot">
    <p>${p.foot}</p>
    <div class="six">${circles(p.done, p.ink, p.chalk)}</div>
  </div>
</div>
</html>
`);
  console.log(p.id, h, tone);
}
