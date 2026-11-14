// The camera: guided looking (docs/nine/05-engine-stage.md).
// Each pinned sheet is moved so that the part of it the text is talking about fills the stage. The active moment is
// decided by a reading line, 30% of the way down the reading area under the stage: it is the last moment whose top
// is above that line. A scene's first moment is active as soon as the stage pins. Moves are driven by which moment
// is active, never by the scroll position pixel for pixel, and a new target never waits for the last move to end.
// A painting (plate) is always a picture with its own edges: the camera works inside a box inset from the stage's
// edges, and a thin rule follows the part of the picture in view, 6 pixels out on the paper. Whole, it frames the
// painting; moved in, it frames the close-up, so a painting never runs to the edge of the stage.
import { viewFor, capFor, union, centreOf, CAP } from './view.js';

const EASE = 'cubic-bezier(0.22, 0.61, 0.36, 1)';
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const dev = import.meta.env?.DEV;
const PHONE = 768;

const inflate = (r, k) => { const m = k * Math.max(r.w, r.h); return { x: r.x - m, y: r.y - m, w: r.w + 2 * m, h: r.h + 2 * m }; };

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
    this.plate = leaf.classList.contains('plate');
    this.box = leaf.querySelector('.stage-view');
    this.opts = this.plate ? { cover: false, fade: 0 } : { cover: true };
    if (this.plate) {
      this.rule = document.createElement('div');
      this.rule.className = 'plate-rule';
      this.rule.setAttribute('aria-hidden', 'true');
      this.el.appendChild(this.rule);
    }
    this.moments = [...leaf.querySelectorAll('.moment')].map((el) => ({ el, view: parseRect(el.dataset.view), phone: el.dataset.phone ? parseRect(el.dataset.phone) : null, marks: (el.dataset.marks ?? '').split(' ').filter(Boolean) }));
    // The chalk marks of the scene, by id. `on` says whether the mark should be showing.
    this.marks = new Map([...leaf.querySelectorAll('.stage-marks [data-mark]')].map((el) => [el.dataset.mark, { el, time: Number(el.dataset.time), on: false, anim: null }]));
    this.active = -1;
    this.view = null;
    this.anim = null;
  }

  // The area the camera works in: the whole stage for a drawing, the inset box for a painting.
  size() { return this.plate ? { w: this.box.clientWidth, h: this.box.clientHeight } : { w: this.el.clientWidth, h: this.el.clientHeight }; }

  // The rule round the part of the painting in view, for a view v.
  frame(v) {
    if (!this.rule || !v) return;
    const { w, h } = this.size(), m = this.main, gap = 6;
    const x0 = Math.max(0, v.tx + m.x * v.s), y0 = Math.max(0, v.ty + m.y * v.s);
    const x1 = Math.min(w, v.tx + (m.x + m.w) * v.s), y1 = Math.min(h, v.ty + (m.y + m.h) * v.s);
    const ox = this.box.offsetLeft, oy = this.box.offsetTop;
    const s = this.rule.style;
    s.left = `${ox + x0 - gap}px`; s.top = `${oy + y0 - gap}px`;
    s.width = `${x1 - x0 + 2 * gap}px`; s.height = `${y1 - y0 + 2 * gap}px`;
  }

  // While the camera moves, the rule follows the picture frame by frame.
  follow() {
    if (!this.rule) return;
    const tick = () => {
      this.frame(this.current());
      if (this.anim && this.anim.playState === 'running') requestAnimationFrame(tick);
      else this.frame(this.view);
    };
    requestAnimationFrame(tick);
  }

  // The rectangle each moment asks for on this screen, with 'hold' resolved to the one before it.
  rects() {
    const phone = innerWidth < PHONE;
    // A painting's whole view leaves a margin of paper round the picture.
    const whole = this.plate ? inflate(this.main, 0.02) : this.main;
    let last = whole;
    return this.moments.map((m) => {
      const r = (phone && m.phone) || m.view;
      if (r === 'hold') return last;
      last = r === 'whole' ? whole : r;
      return last;
    });
  }

  // The file to show: the smallest that holds the closest view of this scene at this screen's pixel density.
  pickFile() {
    const stage = this.size();
    const most = Math.max(...this.rects().map((r) => viewFor(stage, this.main, r, this.opts).s));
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
    const v = viewFor(this.size(), this.main, rect, { ...this.opts, cap: this.cap });
    if (dev && v.s > CAP + 1e-6) console.error(`Stage ${this.leaf.dataset.sheet}: scale ${v.s.toFixed(3)} is above the ${CAP} cap`);
    return { ...v, rect };
  }

  static css(v) { return `translate(${v.tx}px, ${v.ty}px) scale(${v.s})`; }

  // Start the camera at a moment with no animation: on load, and on resize.
  place(i) {
    // The camera's styles first: a painting's box is only inset once they apply, and the view is measured from it.
    this.el.classList.add('camera');
    this.pickFile();
    this.active = i;
    this.view = this.target(i);
    this.anim?.cancel();
    this.cam.style.transform = Stage.css(this.view);
    this.el.classList.add('camera');
    this.frame(this.view);
    this.setMarks(i, 0, true);
  }

  go(i) {
    if (i === this.active) return;
    const from = this.current();
    const to = this.target(i);
    this.active = i;
    this.view = to;
    this.anim?.cancel();
    this.cam.style.transform = Stage.css(to);
    if (still || !from) { this.frame(to); this.setMarks(i, 0, !from); return; }
    // Duration: 900ms plus 0.25ms per screen pixel travelled, capped at 1400ms (docs/nine/03-design.md, "Motion").
    const stage = this.size();
    const a = centreOf(from, stage), b = centreOf(to, stage);
    const travel = Math.hypot((a.x - b.x) * Math.max(from.s, to.s), (a.y - b.y) * Math.max(from.s, to.s));
    const duration = Math.min(1400, 900 + 0.25 * travel);
    const frames = [{ transform: Stage.css(from) }];
    // A long way at high zoom rushes past: pull back to show both places, then go in.
    if (travel > 1.5 * stage.w && from.rect && to.rect) {
      const mid = viewFor(stage, this.main, union(from.rect, to.rect), { ...this.opts, cap: this.cap });
      frames.push({ transform: Stage.css(mid), offset: 0.45 });
    }
    frames.push({ transform: Stage.css(to) });
    this.anim = this.cam.animate(frames, { duration, easing: EASE });
    this.follow();
    // A new mark begins 200ms before the view arrives, so it finishes as the eye lands. On a hold it begins at once.
    const moved = Math.abs(from.s - to.s) > 1e-3 || Math.abs(from.tx - to.tx) > 0.5 || Math.abs(from.ty - to.ty) > 0.5;
    this.setMarks(i, moved ? Math.max(0, duration - 200) : 0, false);
  }

  // Show the marks moment i names (its own and those it keeps) and take the rest away. `now` sets them with no
  // drawing, for the first view and after a resize. A mark already showing is left alone, so a kept mark stays.
  setMarks(i, delay, now) {
    const want = new Set(this.moments[i]?.marks ?? []);
    for (const [id, m] of this.marks) {
      const show = want.has(id);
      if (now) {
        m.anim?.cancel();
        m.on = show;
        m.el.style.opacity = show ? '1' : '0';
        m.el.style.strokeDashoffset = show ? '0' : '1';
        continue;
      }
      if (show && !m.on) this.draw(m, delay);
      if (!show && m.on) this.erase(m);
    }
  }

  draw(m, delay) {
    m.anim?.cancel();
    m.on = true;
    m.el.style.opacity = '1';
    m.el.style.strokeDashoffset = '0';
    // With reduced motion a mark appears whole, with a 150ms fade. A chalk numeral is written by fading in.
    m.anim = m.el.tagName === 'text'
      ? m.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: still ? 150 : m.time, delay: still ? 0 : delay, fill: 'backwards' })
      : still
      ? m.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, fill: 'backwards' })
      : m.el.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: m.time, delay, easing: 'ease-in-out', fill: 'backwards' });
  }

  erase(m) {
    m.anim?.cancel();
    m.on = false;
    m.el.style.opacity = '0';
    const anim = m.el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: still ? 150 : 300 });
    m.anim = anim;
    anim.onfinish = () => { if (!m.on) m.el.style.strokeDashoffset = '1'; };
  }

  // The view on screen now, mid-move included, read from the computed transform.
  current() {
    if (!this.view) return null;
    if (!this.anim || this.anim.playState !== 'running') return this.view;
    const m = new DOMMatrixReadOnly(getComputedStyle(this.cam).transform);
    return { s: m.a, tx: m.e, ty: m.f, rect: null };
  }
}

const stages = [...document.querySelectorAll('.leaf-scene')].filter((l) => l.querySelector('.stage-cam')).map((l) => new Stage(l));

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
const schedule = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => { queued = false; update(); });
};
addEventListener('scroll', schedule, { passive: true });
// The moments can also move with no scroll at all: an image or the type above them arrives and the page grows or
// shrinks. So the active moment is checked again whenever the book changes height, and when everything has loaded.
new ResizeObserver(schedule).observe(document.querySelector('main') ?? document.body);
addEventListener('load', schedule);
if (document.fonts) document.fonts.ready.then(schedule);

// On resize the views are recomputed and set at once, with no animation.
let timer = 0;
addEventListener('resize', () => {
  clearTimeout(timer);
  timer = setTimeout(() => { for (const st of stages) if (st.view) st.place(activeOf(st)); update(); }, 100);
});

update();
// For screenshots and tests: the stage of a scene, by its sheet id.
window.__stages = stages;
