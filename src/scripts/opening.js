// The opening's first screen (docs/nine/08-chapters/0-opening.md, scene 0.1).
//
//   0s     blank paper: his sheet with the ink taken out. No top line, no hint (html.quiet, set in Base.astro)
//   0.4s   the old man is drawn, then the four studies of water, then the note, right to left (src/scripts/draw.js)
//   7s     "Dimmi" is written in the open paper at the top, left to right, in 700ms
//   7.8s   the phrase appears in the gap between the man and the water
//   8.5s   the top line and the hint fade in
//
// Any scroll, key or tap while this runs finishes the drawing in 400ms and shows everything at once. When the sheet
// does not draw (already drawn this visit, reduced motion, no WebGL, or its files were too slow) everything is
// simply there. The hint is shown once per visit and goes at the reader's first movement.
import { stages } from './stage.js';

const st = stages.find((s) => s.hero);
const root = document.documentElement;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const HINT = 'dimmi:hint';
const seen = (() => { try { return sessionStorage.getItem(HINT) === '1'; } catch { return false; } })();

if (!st) root.classList.remove('quiet');
else {
  const leaf = st.leaf;
  const title = leaf.querySelector('.wordmark');
  let settled = false, moved = false;
  const timers = [];
  const later = (ms, fn) => timers.push(setTimeout(fn, ms));

  // The reader's first movement: the hint goes for the rest of the visit.
  const hintOff = () => {
    if (!leaf.classList.contains('hint-on')) return;
    leaf.classList.remove('hint-on');
    try { sessionStorage.setItem(HINT, '1'); } catch {}
  };
  const showHint = () => {
    if (seen || moved || scrollY > 2) return;
    leaf.classList.add('hint-on');
    st.el.classList.add('edge');
  };
  const chrome = () => root.classList.remove('quiet');

  // Everything at once.
  const all = () => {
    if (settled) return;
    settled = true;
    timers.forEach(clearTimeout);
    leaf.classList.add('titled', 'phrased');
    chrome();
    showHint();
  };

  // The title written left to right: a soft-edged mask runs across it once, then is taken off.
  const write = () => {
    leaf.classList.add('titled');
    if (still || !title.animate) return;
    const a = title.animate([{ maskPosition: '100% 0', webkitMaskPosition: '100% 0' }, { maskPosition: '0% 0', webkitMaskPosition: '0% 0' }], { duration: 700, easing: 'linear' });
    title.classList.add('writing');
    const done = () => title.classList.remove('writing');
    a.finished.then(done, done);
  };

  const sequence = () => {
    if (settled) return;
    settled = true;
    write();
    later(800, () => leaf.classList.add('phrased'));
    later(1500, () => { chrome(); showHint(); });
  };

  leaf.addEventListener('dimmi:ink', (e) => {
    const { state, hurried } = e.detail;
    if (state === 'done' && !hurried && !moved) sequence();
    else if (state === 'done' || state === 'off') all();
  });
  // The stage may already have decided before this script ran. A frozen sheet (?draw=) shows everything too.
  if (st.inkState === 'off' || st.inkState === 'done' || new URLSearchParams(location.search).has('draw')) all();

  // Any movement while the sheet draws: finish it now. Any movement at all: the hint goes.
  const hurry = () => {
    moved = true;
    hintOff();
    if (!settled) { st.hurry(); if (!['wait', 'ready', 'running'].includes(st.inkState)) all(); }
  };
  for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown']) addEventListener(type, hurry, { passive: true });
  addEventListener('scroll', () => { if (scrollY > 2) hurry(); }, { passive: true });
  // If the drawing never reports (a stalled load), the page does not stay without its title.
  setTimeout(all, 12000);
}
