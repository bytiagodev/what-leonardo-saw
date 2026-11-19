// Paper meeting paper. Under each pinned sheet the scan dissolves into the stage's paper tile (site.css). The tile
// is built with the tone of the sheet's lower edge as a 1440 by 900 screen shows it (scripts/build-sheets.mjs), but
// a phone's stage is nearly square, so its lower edge falls on another part of the sheet, and the camera will move
// it again. Here the paper actually at the stage's lower edge is measured, and if it differs from the tile by more
// than 1 level in any channel, a thin flat tint of the difference is laid over the tile for the stage and its leaf
// together. The fade then always runs from paper to the same paper. Without JavaScript the tile alone is used.
// docs/nine/03-design.md, "Paper": a difference over 3 levels shows as a band.

import { viewFor } from './view.js';

const ALPHA = 0.35; // strength of the tint layer; the grain beneath keeps 65% of its contrast

const hex = (h) => h.trim().replace('#', '').match(/../g).map((x) => parseInt(x, 16));

// The paper colour of the strip of the sheet under the lowest 16% of the stage, in the whole view the camera opens
// on (src/scripts/view.js), with ink and specks left out (pixels between the 50th and 95th percentile of
// brightness), as scripts/lib/paper.mjs measures it. The tint is set once per scene for that view, so the page's
// paper does not shift while the camera moves.
async function edgePaper(stage, img) {
  const raw = new Image();
  raw.src = img.currentSrc || img.src;
  await raw.decode();
  const [mx, my, mw, mh] = stage.dataset.main.split(' ').map(Number);
  const main = { x: mx, y: my, w: mw, h: mh };
  // The opening's stage reaches above the screen once pinned: its lower part is the stage the reader sees.
  const SW = stage.clientWidth, SH = stage.clientHeight + Math.min(0, parseFloat(getComputedStyle(stage).top) || 0);
  const v = viewFor({ w: SW, h: SH }, main, main);
  // The strip in original pixels, kept inside the window, then in the file's pixels.
  const X0 = Math.max(mx, -v.tx / v.s), X1 = Math.min(mx + mw, (SW - v.tx) / v.s);
  const Y0 = Math.max(my, (SH * 0.84 - v.ty) / v.s), Y1 = Math.min(my + mh, (SH - v.ty) / v.s);
  const k = raw.naturalWidth / mw;
  const c = document.createElement('canvas');
  c.width = 400; c.height = 60;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.drawImage(raw, (X0 - mx) * k, (Y0 - my) * k, (X1 - X0) * k, (Y1 - Y0) * k, 0, 0, 400, 60);
  const d = g.getImageData(0, 0, 400, 60).data, px = [];
  for (let i = 0; i < d.length; i += 4) px.push([d[i], d[i + 1], d[i + 2], 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]]);
  px.sort((a, b) => a[3] - b[3]);
  const paper = px.slice(Math.floor(px.length * 0.5), Math.floor(px.length * 0.95));
  return [0, 1, 2].map((k) => paper.map((p) => p[k]).sort((a, b) => a - b)[paper.length >> 1]);
}

// The leaf below fades in from the colour of the leaf above (site.css, `.leaf::before`). When the leaf above has
// been tinted, the one below must fade from the tinted colour, or the meeting shows as a step.
function nextLeaf(leaf) {
  const all = [...document.querySelectorAll('.leaf')];
  return all[all.indexOf(leaf) + 1] ?? null;
}
function handOn(leaf, rgb) {
  const next = nextLeaf(leaf);
  if (!next) return;
  if (!('prevBuilt' in next.dataset)) next.dataset.prevBuilt = next.style.getPropertyValue('--prev');
  if (rgb) next.style.setProperty('--prev', `rgb(${rgb.join(', ')})`);
  else if (next.dataset.prevBuilt) next.style.setProperty('--prev', next.dataset.prevBuilt);
  else next.style.removeProperty('--prev');
}

async function match(leaf) {
  const stage = leaf.querySelector('.stage'), img = leaf.querySelector('.stage-img');
  if (!stage || !img) return;
  leaf.dataset.matched = '1';
  try {
    if (!img.complete) await img.decode();
    const want = await edgePaper(stage, img);
    const tone = hex(getComputedStyle(leaf).getPropertyValue('--paper'));
    const delta = want.map((v, k) => v - tone[k]);
    if (Math.max(...delta.map(Math.abs)) <= 1) { leaf.style.removeProperty('--tint'); handOn(leaf, null); return; }
    // tile * (1 - a) + C * a = want, so C = tone + delta / a. Raise a if C would leave 0 to 255.
    let a = ALPHA;
    for (const [k, d] of delta.entries()) {
      if (d > 0) a = Math.max(a, d / (255 - tone[k] || 1));
      if (d < 0) a = Math.max(a, -d / (tone[k] || 1));
    }
    a = Math.min(1, a);
    const C = tone.map((t, k) => Math.round(Math.max(0, Math.min(255, t + delta[k] / a))));
    leaf.style.setProperty('--tint', `rgba(${C.join(', ')}, ${a.toFixed(3)})`);
    handOn(leaf, tone.map((t, k) => Math.round(t * (1 - a) + C[k] * a)));
  } catch (e) {
    // An image that cannot be read leaves the tile as built.
  }
}

// A leaf's paper tile is fetched only when the leaf comes within two screens. The whole book is one document, and
// every tile at once (about 1.5 MB) held up the sheets the reader was actually looking at. Until then the leaf has
// the flat tone of its paper (site.css), which the reader never sees.
// Only leaves below the reader are fetched ahead; one above (a chapter opened by its address) when it is on screen.
// They also wait while a sheet near the reader is still loading (src/scripts/stage.js sends `dimmi:busy`), unless the
// leaf is actually on screen.
let busy = false;
const queued = new Set();
const paper = (el) => { queued.delete(el); el.classList.add('papered'); };
const papers = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { papers.unobserve(e.target); if (busy) queued.add(e.target); else paper(e.target); }
}, { rootMargin: '0px 0px 200% 0px' });
const onScreen = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { onScreen.unobserve(e.target); paper(e.target); }
});
document.querySelectorAll('.leaf').forEach((l) => { papers.observe(l); onScreen.observe(l); });
addEventListener('dimmi:busy', (e) => { busy = e.detail; if (!busy) [...queued].forEach(paper); });

const leaves = [...document.querySelectorAll('.leaf-scene:not(.plate)')];
// Each leaf is measured as its image arrives, and again whenever the stage changes shape.
const seen = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { seen.unobserve(e.target); match(e.target); }
}, { rootMargin: '150% 0px' });
leaves.forEach((l) => seen.observe(l));
let timer = 0, width = innerWidth, height = innerHeight;
addEventListener('resize', () => {
  if (innerWidth === width && Math.abs(innerHeight - height) < 80) return; // the phone address bar coming and going
  width = innerWidth; height = innerHeight;
  clearTimeout(timer);
  timer = setTimeout(() => leaves.forEach((l) => { if (l.dataset.matched) match(l); }), 150);
});
export { match };
