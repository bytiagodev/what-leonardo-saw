// The red things. A grip can be dragged with a mouse or a finger, or moved with the arrow keys.
// move(x, y) gets a point inside the grip's parent, in pixels. nudge(dx, dy) gets -1, 0 or 1 for each arrow.
// ends(top) is for a grip that runs along a scale: Home goes to its foot and End to its top.
export function grip(el, { move, nudge, ends }) {
  let hold = null;
  el.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    const g = el.getBoundingClientRect();
    hold = [e.clientX - g.left - g.width / 2, e.clientY - g.top - g.height / 2];
    el.setPointerCapture(e.pointerId);
    el.classList.add('held');
  });
  el.addEventListener('pointermove', (e) => {
    if (!hold) return;
    const p = el.offsetParent.getBoundingClientRect();
    move(e.clientX - p.left - hold[0], e.clientY - p.top - hold[1]);
  });
  const drop = () => { hold = null; el.classList.remove('held'); };
  el.addEventListener('pointerup', drop);
  el.addEventListener('pointercancel', drop);
  el.addEventListener('keydown', (e) => {
    if (ends && (e.key === 'Home' || e.key === 'End')) { e.preventDefault(); ends(e.key === 'End'); return; }
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!d) return;
    e.preventDefault();
    nudge(d[0], d[1], e.shiftKey);
  });
}

// The width at which the styles change to the phone layout. A scrollbar makes the page narrower than the window,
// so a width measured on the page can disagree with the styles.
export const narrow = matchMedia('(max-width: 820px)');
export const put = (el, x, y) => { el.style.left = `${x}px`; el.style.top = `${y}px`; };
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
