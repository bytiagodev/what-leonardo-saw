// The camera: guided looking (docs/nine/05-engine-stage.md).
// Each pinned sheet is moved so that the part of it the text is talking about fills the stage. The active moment is
// decided by a reading line, 30% of the way down the reading area under the stage: it is the last moment whose top
// is above that line. A scene's first moment is active as soon as the stage pins. Moves are driven by which moment
// is active, never by the scroll position pixel for pixel, and a new target never waits for the last move to end.
// Paintings (plates) keep their framed, whole view for now.
import { viewFor, capFor, union, centreOf, CAP } from './view.js';

const EASE = 'cubic-bezier(0.22, 0.61, 0.36, 1)';
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const dev = import.meta.env?.DEV;
const PHONE = 768;

const parseRect = (s) => {
  if (!s || s === 'whole' || s === 'hold') return s || 'whole';
  const [x, y, w, h] = s.split(' ').map(Number);
  return { x, y, w, h };
};

class Stage {
  constructor(leaf) {
    this.leaf = leaf;
    this.el = leaf.querySelector('.stage');
    this.cam = leaf.querySelector('.stage-cam');
    this.img = leaf.querySelector('.stage-img');
    this.main = parseRect(this.el.dataset.main);
    this.files = JSON.parse(this.el.dataset.files);
    this.moments = [...leaf.querySelectorAll('.moment')].map((el) => ({ el, view: parseRect(el.dataset.view), phone: el.dataset.phone ? parseRect(el.dataset.phone) : null }));
    this.active = -1;
    this.view = null;
    this.anim = null;
  }

  size() { return { w: this.el.clientWidth, h: this.el.clientHeight }; }

  // The rectangle each moment asks for on this screen, with 'hold' resolved to the one before it.
  rects() {
    const phone = innerWidth < PHONE;
    let last = this.main;
    return this.moments.map((m) => {
      const r = (phone && m.phone) || m.view;
      if (r === 'hold') return last;
      last = r === 'whole' ? this.main : r;
      return last;
    });
  }

  // The file to show: the smallest that holds the closest view of this scene at this screen's pixel density.
  pickFile() {
    const stage = this.size();
    const most = Math.max(...this.rects().map((r) => viewFor(stage, this.main, r).s));
    const need = this.main.w * most * (devicePixelRatio || 1);
    const file = this.files.find((f) => f.w >= need) ?? this.files[this.files.length - 1];
    this.cap = capFor(file.w, this.main.w);
    const url = new URL(file.src, location.href).href;
    if (this.img.src !== url) {
      this.img.removeAttribute('srcset');
      this.img.removeAttribute('sizes');
      this.img.src = file.src;
    }
  }

  target(i) {
    const rect = this.rects()[i];
    const v = viewFor(this.size(), this.main, rect, { cap: this.cap });
    if (dev && v.s > CAP + 1e-6) console.error(`Stage ${this.leaf.dataset.sheet}: scale ${v.s.toFixed(3)} is above the ${CAP} cap`);
    return { ...v, rect };
  }

  static css(v) { return `translate(${v.tx}px, ${v.ty}px) scale(${v.s})`; }

  // Start the camera at a moment with no animation: on load, and on resize.
  place(i) {
    this.pickFile();
    this.active = i;
    this.view = this.target(i);
    this.anim?.cancel();
    this.cam.style.transform = Stage.css(this.view);
    this.el.classList.add('camera');
  }

  go(i) {
    if (i === this.active) return;
    const from = this.current();
    const to = this.target(i);
    this.active = i;
    this.view = to;
    this.anim?.cancel();
    this.cam.style.transform = Stage.css(to);
    if (still || !from) return;
    // Duration: 900ms plus 0.25ms per screen pixel travelled, capped at 1400ms (docs/nine/03-design.md, "Motion").
    const stage = this.size();
    const a = centreOf(from, stage), b = centreOf(to, stage);
    const travel = Math.hypot((a.x - b.x) * Math.max(from.s, to.s), (a.y - b.y) * Math.max(from.s, to.s));
    const duration = Math.min(1400, 900 + 0.25 * travel);
    const frames = [{ transform: Stage.css(from) }];
    // A long way at high zoom rushes past: pull back to show both places, then go in.
    if (travel > 1.5 * stage.w && from.rect && to.rect) {
      const mid = viewFor(stage, this.main, union(from.rect, to.rect), { cap: this.cap });
      frames.push({ transform: Stage.css(mid), offset: 0.45 });
    }
    frames.push({ transform: Stage.css(to) });
    this.anim = this.cam.animate(frames, { duration, easing: EASE });
  }

  // The view on screen now, mid-move included, read from the computed transform.
  current() {
    if (!this.view) return null;
    if (!this.anim || this.anim.playState !== 'running') return this.view;
    const m = new DOMMatrixReadOnly(getComputedStyle(this.cam).transform);
    return { s: m.a, tx: m.e, ty: m.f, rect: null };
  }
}

const stages = [...document.querySelectorAll('.leaf-scene:not(.plate)')].filter((l) => l.querySelector('.stage-cam')).map((l) => new Stage(l));

// The active moment of a stage, from the reading line. Before the scene pins, its first moment.
function activeOf(st) {
  const stageH = st.el.clientHeight;
  const line = stageH + (innerHeight - stageH) * 0.3;
  let i = 0;
  st.moments.forEach((m, k) => { if (m.el.getBoundingClientRect().top <= line) i = k; });
  return i;
}

// Only stages on or near the screen are worked on, and only they keep a composited layer.
function near(st) {
  const r = st.leaf.getBoundingClientRect();
  return r.bottom > -innerHeight && r.top < innerHeight * 2;
}

function update() {
  for (const st of stages) {
    const close = near(st);
    st.el.classList.toggle('near', close);
    if (!close) continue;
    if (!st.view) { st.place(activeOf(st)); continue; }
    st.go(activeOf(st));
  }
}

let queued = false;
addEventListener('scroll', () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => { queued = false; update(); });
}, { passive: true });

// On resize the views are recomputed and set at once, with no animation.
let timer = 0;
addEventListener('resize', () => {
  clearTimeout(timer);
  timer = setTimeout(() => { for (const st of stages) if (st.view) st.place(activeOf(st)); update(); }, 100);
});

update();
// For screenshots and tests: the stage of a scene, by its sheet id.
window.__stages = stages;
