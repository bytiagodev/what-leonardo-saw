// The whole sheet (docs/nine/04-interface.md, "Whole sheet").
// From the stage's "whole sheet" control, the "See the whole sheet" link under a scene, or W: the sheet is lifted out of
// the stage exactly where it is and pulled back, in 500ms, to the entire scan on the full screen. The reader can drag
// it, zoom it with the wheel, pinch it, or double tap (double click) to go in and out, never above the cap (1.5 times
// native, and never past what the file holds). What the sheet is and who holds it run along the bottom. Escape, W or
// "back to the text" return it to the stage, into the same view; the page never moved underneath.
import { stages } from './stage.js';
import { capFor } from './view.js';

const box = document.querySelector('.whole');
if (box) {
  const view = box.querySelector('.whole-view');
  const cam = box.querySelector('.whole-cam');
  const main = box.querySelector('.whole-main');
  const back = box.querySelector('.whole-back');
  const foot = box.querySelector('.whole-foot');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EASE = 'cubic-bezier(0.22, 0.61, 0.36, 1)';
  const T = still ? 0 : 500;

  let st = null, opener = null, v = null, cap = 1.5, fit = null, anim = null;

  const css = (s) => `translate(${s.tx}px, ${s.ty}px) scale(${s.s})`;
  // The area the sheet is shown in: the screen above the foot.
  const area = () => ({ w: innerWidth, h: innerHeight - foot.offsetHeight });
  // The whole sheet is its main window: the sheet inside its own edges, without the photographer's mount, colour bar
  // or ruler that some scans carry round it. Contained in the area with a margin of paper.
  const fitView = () => {
    const a = area(), m = Math.min(a.w, a.h) * 0.04, M = st.main;
    const s = Math.min((a.w - 2 * m) / M.w, (a.h - 2 * m) / M.h, cap);
    return { s, tx: (a.w - M.w * s) / 2 - M.x * s, ty: (a.h - M.h * s) / 2 - M.y * s };
  };
  // Kept in reach: a sheet smaller than the area is centred, a larger one cannot leave a gap at either side.
  const clamp = (s) => {
    const a = area(), M = st.main, w = M.w * s.s, h = M.h * s.s;
    const x0 = w <= a.w ? (a.w - w) / 2 : Math.min(0, Math.max(a.w - w, s.tx + M.x * s.s));
    const y0 = h <= a.h ? (a.h - h) / 2 : Math.min(0, Math.max(a.h - h, s.ty + M.y * s.s));
    return { s: s.s, tx: x0 - M.x * s.s, ty: y0 - M.y * s.s };
  };
  const set = (s) => { v = clamp(s); cam.style.transform = css(v); };
  // Zoom by k about a point on screen.
  const zoom = (k, x, y, smooth = false) => {
    const s = Math.min(cap, Math.max(fit.s, v.s * k));
    const to = clamp({ s, tx: x - (x - v.tx) * (s / v.s), ty: y - (y - v.ty) * (s / v.s) });
    if (smooth && !still) { anim?.cancel(); anim = cam.animate([{ transform: css(v) }, { transform: css(to) }], { duration: 300, easing: EASE }); }
    v = to;
    cam.style.transform = css(v);
  };

  // The stage's view of the sheet, in screen pixels, and the stage's box on screen.
  const stageView = () => {
    const r = st.box.getBoundingClientRect(), c = st.current();
    return { view: { s: c.s, tx: c.tx + r.left, ty: c.ty + r.top }, clip: `inset(${Math.max(0, r.top)}px ${Math.max(0, innerWidth - r.right)}px ${Math.max(0, innerHeight - r.bottom)}px ${Math.max(0, r.left)}px)` };
  };

  function open(stage, from) {
    if (!stage?.view || !box.hidden) return;
    st = stage;
    opener = from ?? document.activeElement;
    const data = JSON.parse(st.el.dataset.whole ?? '{}');
    const [W, H] = st.el.dataset.scan.split(' ').map(Number);
    st.scan = { w: W, h: H };
    const file = st.files[st.files.length - 1];
    cap = capFor(file.w, st.main.w);
    cam.style.width = `${W}px`; cam.style.height = `${H}px`;
    main.src = file.src; main.alt = data.alt ?? '';
    Object.assign(main.style, { left: `${st.main.x}px`, top: `${st.main.y}px`, width: `${st.main.w}px`, height: `${st.main.h}px` });
    box.querySelector('.whole-title').textContent = data.title ?? '';
    box.querySelector('.whole-what').textContent = data.alt ?? '';
    box.querySelector('.whole-credit').textContent = data.credit ? `${data.credit}.` : '';
    // The paper of the leaf under it.
    const cs = getComputedStyle(st.leaf);
    for (const k of ['--paper', '--paper-tile', '--ink', '--chalk']) box.style.setProperty(k, cs.getPropertyValue(k));
    box.hidden = false;
    fit = fitView();
    const from0 = stageView();
    set(from0.view);
    v = from0.view; cam.style.transform = css(v);
    document.documentElement.classList.add('whole-open');
    box.animate([{ backgroundColor: 'transparent' }, { backgroundColor: getComputedStyle(box).backgroundColor }], { duration: T, easing: EASE });
    view.animate([{ clipPath: from0.clip }, { clipPath: 'inset(0px 0px 0px 0px)' }], { duration: T, easing: EASE });
    foot.animate([{ opacity: 0 }, { opacity: 1 }], { duration: T, delay: T * 0.4, fill: 'backwards' });
    anim = cam.animate([{ transform: css(v) }, { transform: css(fit) }], { duration: T, easing: EASE });
    v = fit; cam.style.transform = css(v);
    back.focus({ preventScroll: true });
  }

  function close() {
    if (box.hidden) return;
    const to = stageView();
    anim?.cancel();
    const a = cam.animate([{ transform: css(v) }, { transform: css(to.view) }], { duration: T, easing: EASE, fill: 'forwards' });
    view.animate([{ clipPath: 'inset(0px 0px 0px 0px)' }, { clipPath: to.clip }], { duration: T, easing: EASE, fill: 'forwards' });
    box.animate([{ backgroundColor: getComputedStyle(box).backgroundColor }, { backgroundColor: 'transparent' }], { duration: T, easing: EASE, fill: 'forwards' });
    foot.animate([{ opacity: 1 }, { opacity: 0 }], { duration: T * 0.5, fill: 'forwards' });
    const done = () => {
      box.hidden = true;
      box.getAnimations({ subtree: true }).forEach((x) => x.cancel());
      document.documentElement.classList.remove('whole-open');
      opener?.focus?.({ preventScroll: true });
      st = null;
    };
    a.finished.then(done, done);
  }

  // Openers: the control on each stage, the link under each scene, and W for the sheet pinned on screen.
  for (const s of stages) {
    s.el.querySelector('.whole-tool')?.addEventListener('click', (e) => open(s, e.currentTarget));
    s.leaf.querySelector('.whole-link')?.addEventListener('click', (e) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      e.stopPropagation();
      // From the link the stage may be off screen: bring its scene's last moment under it first.
      open(s, e.currentTarget);
    });
  }
  const pinned = () => stages.find((s) => s.view && s.el.classList.contains('near') && s.el.getBoundingClientRect().top <= 1 && s.el.getBoundingClientRect().bottom > innerHeight * 0.3);
  back.addEventListener('click', close);

  // While open, every key belongs to the whole sheet: Escape and W close it, Tab stays inside it.
  addEventListener('keydown', (e) => {
    if (box.hidden) {
      if ((e.key === 'w' || e.key === 'W') && !e.ctrlKey && !e.metaKey && !e.altKey && !e.target.closest?.('input, textarea, select, [contenteditable="true"]')) {
        const s = pinned();
        if (s) { e.preventDefault(); open(s); }
      }
      return;
    }
    if (e.key === 'Tab') { e.preventDefault(); back.focus(); return; }
    e.stopImmediatePropagation();
    if (e.key === 'Escape' || e.key === 'w' || e.key === 'W') { e.preventDefault(); close(); return; }
    if (e.key === '+' || e.key === '=') zoom(1.4, innerWidth / 2, area().h / 2, true);
    if (e.key === '-' || e.key === '_') zoom(1 / 1.4, innerWidth / 2, area().h / 2, true);
    if (e.key === 'ArrowLeft') set({ ...v, tx: v.tx + 60 });
    if (e.key === 'ArrowRight') set({ ...v, tx: v.tx - 60 });
    if (e.key === 'ArrowUp') set({ ...v, ty: v.ty + 60 });
    if (e.key === 'ArrowDown') set({ ...v, ty: v.ty - 60 });
    if (e.key !== 'Enter' && e.key !== ' ') e.preventDefault();
  }, true);

  // Wheel: zoom about the pointer. The page underneath never scrolls.
  view.addEventListener('wheel', (e) => { e.preventDefault(); if (!st) return; anim?.cancel(); zoom(Math.exp(-e.deltaY * 0.0015), e.clientX, e.clientY); }, { passive: false });
  box.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });

  // Drag with one pointer, pinch with two.
  const pts = new Map();
  let drag = null, pinch = null, lastTap = 0;
  view.addEventListener('pointerdown', (e) => {
    if (!st) return;
    anim?.cancel();
    view.setPointerCapture(e.pointerId);
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 1) {
      drag = { x: e.clientX, y: e.clientY, v: { ...v } };
      view.classList.add('grabbing');
      // A double tap goes in two and a half times, or back out to the whole sheet.
      const now = performance.now();
      if (e.pointerType !== 'mouse' && now - lastTap < 300) { dbl(e.clientX, e.clientY); drag = null; }
      lastTap = now;
    } else if (pts.size === 2) {
      const [a, b] = [...pts.values()];
      pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), v: { ...v }, cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2 };
      drag = null;
    }
  });
  view.addEventListener('pointermove', (e) => {
    if (!pts.has(e.pointerId)) return;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && pts.size === 2) {
      const [a, b] = [...pts.values()];
      const k = Math.hypot(a.x - b.x, a.y - b.y) / pinch.d;
      const s = Math.min(cap, Math.max(fit.s, pinch.v.s * k));
      const cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2;
      set({ s, tx: cx - (pinch.cx - pinch.v.tx) * (s / pinch.v.s), ty: cy - (pinch.cy - pinch.v.ty) * (s / pinch.v.s) });
    } else if (drag) set({ ...drag.v, tx: drag.v.tx + e.clientX - drag.x, ty: drag.v.ty + e.clientY - drag.y });
  });
  const up = (e) => {
    pts.delete(e.pointerId);
    if (pts.size < 2) pinch = null;
    if (pts.size === 0) { drag = null; view.classList.remove('grabbing'); }
  };
  view.addEventListener('pointerup', up);
  view.addEventListener('pointercancel', up);
  const dbl = (x, y) => (v.s > fit.s * 1.05 ? (() => { anim?.cancel(); const to = fit; if (!still) anim = cam.animate([{ transform: css(v) }, { transform: css(to) }], { duration: 300, easing: EASE }); v = to; cam.style.transform = css(v); })() : zoom(2.5, x, y, true));
  view.addEventListener('dblclick', (e) => dbl(e.clientX, e.clientY));

  addEventListener('resize', () => { if (!st) return; fit = fitView(); set(v.s < fit.s ? fit : v); });

  window.__whole = { open: (i) => open(stages[i]), close, state: () => ({ open: !box.hidden, v, cap, fit }) };
}
