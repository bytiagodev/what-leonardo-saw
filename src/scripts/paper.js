// Paper meeting paper. Under each pinned sheet the scan dissolves into the stage's paper tile (site.css). The tile
// is built with the tone of the sheet's lower edge as a 1440 by 900 screen shows it (scripts/build-sheets.mjs), but
// a phone's stage is nearly square, so its lower edge falls on another part of the sheet, and the camera will move
// it again. Here the paper actually at the stage's lower edge is measured, and if it differs from the tile by more
// than 1 level in any channel, a thin flat tint of the difference is laid over the tile for the stage and its leaf
// together. The fade then always runs from paper to the same paper. Without JavaScript the tile alone is used.
// docs/nine/03-design.md, "Paper": a difference over 3 levels shows as a band.

const ALPHA = 0.35; // strength of the tint layer; the grain beneath keeps 65% of its contrast

const hex = (h) => h.trim().replace('#', '').match(/../g).map((x) => parseInt(x, 16));

// The paper colour of the strip of the image under the lowest 16% of the stage, with ink and specks left out
// (pixels between the 50th and 95th percentile of brightness), as scripts/lib/paper.mjs measures it.
async function edgePaper(stage, img) {
  const raw = new Image();
  raw.src = img.currentSrc || img.src;
  await raw.decode();
  const SW = stage.clientWidth, SH = stage.clientHeight, iw = raw.naturalWidth, ih = raw.naturalHeight;
  const s = Math.max(SW / iw, SH / ih), ox = (SW - iw * s) / 2, oy = (SH - ih * s) / 2;
  const c = document.createElement('canvas');
  c.width = 400; c.height = 60;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.drawImage(raw, -ox / s, (SH * 0.84 - oy) / s, SW / s, (SH * 0.16) / s, 0, 0, 400, 60);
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
