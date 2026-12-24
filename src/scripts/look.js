// A look: one drawing held on the screen while the scroll travels around it.
//
// The section is taller than the screen and its stage is sticky. How far it has been scrolled, in screens, gives the
// place of the camera (src/scripts/camera.js), and the camera follows that place on a damped spring, so a mouse wheel
// does not jerk it. It rests when the reader rests, and it runs backwards. Scrolling itself is never touched.
//
// The paper moves with the sheet: the stage has the page's own paper, tied to the camera, but it is enlarged much less
// than the drawing, or its grain would turn to blotches.
//
// The first time a look is seen its ink arrives stroke by stroke (src/scripts/draw.js), and our lines after it.
// ?draw=0.4 freezes the ink at 40%; ?soft lets it run in software, for the check tools.
import { play } from './draw.js';
import { CAP, along, fit, lengthOf } from './camera.js';

const root = document.documentElement;
const query = new URLSearchParams(location.search);
const freeze = query.has('draw') ? Number(query.get('draw')) : null;
const nav = performance.getEntriesByType?.('navigation')[0]?.type;
const TILE = 2048, STIFF = 11; // the paper tile in pixels; how quickly the camera follows, per second

class Look {
  constructor(el) {
    this.el = el;
    this.data = JSON.parse(el.dataset.look);
    this.stage = el.querySelector('.look-stage');
    this.cam = el.querySelector('.look-cam');
    this.img = el.querySelector('.look-ink');
    this.hint = el.querySelector('.look-hint');
    this.lines = [...el.querySelectorAll('.look-line')].map((n) => ({ el: n, key: n.dataset.line, on: false }));
    this.u = null; this.v = 0; this.ink = null; this.drawn = false; this.said = false; this.near = false; this.fine = false;
    this.layout();
  }

  // Everything that depends on the size of the screen.
  layout() {
    const { window: win, first, stops, last, title, phrase } = this.data;
    const W = this.stage.clientWidth, H = this.stage.clientHeight;
    this.size = { w: W, h: H };
    const tall = W < H;
    const whole = { x: win.x + win.w / 2, y: win.y + win.h / 2, s: 1 };
    const line = (key) => this.lines.find((l) => l.key === key);
    if (this.hint) this.hint.style.display = '';
    if (title) {
      const t = line('title'), p = line('phrase');
      p.el.style.whiteSpace = ''; p.el.style.width = '';
      if (tall) {
        // The title above the sheet, the phrase beneath it, and the three centred in the screen.
        whole.s = Math.min((W * 0.97) / win.w, (H * 0.55) / win.h);
        const size = Math.min(W * 0.27, 190), ph = Math.min(Math.max(25, W * 0.052), 40);
        t.size = size; p.size = ph;
        t.el.style.fontSize = `${size}px`; p.el.style.fontSize = `${ph}px`; p.el.style.width = `${ph * 9}px`;
        const th = size * 0.92, pp = p.el.offsetHeight, g1 = H * 0.045, g2 = H * 0.05, sh = win.h * whole.s;
        const top = Math.max(16, (H - 24 - (th + g1 + sh + g2 + pp)) / 2);
        whole.y = win.y + win.h / 2 + (H / 2 - (top + th + g1 + sh / 2)) / whole.s;
        t.at = [win.x + win.w / 2, win.y - (g1 + th / 2) / whole.s];
        p.at = [win.x + win.w / 2, win.y + win.h + (g2 + pp / 2) / whole.s];
      } else {
        let above = 26, below = 54;
        const s0 = Math.min((W * 0.96) / win.w, (H - above - below) / win.h);
        // On a phone lying down the gap in the sheet is too narrow for words that can be read: they go beneath it.
        // The phrase then has the place of the hint, which is left out.
        const small = phrase.size * s0 < 15;
        if (small && this.hint) this.hint.style.display = 'none';
        if (small) { above = 12; below = 48; }
        whole.s = Math.min((W * 0.96) / win.w, (H - above - below) / win.h);
        whole.y += (below - above) / 2 / whole.s;
        t.at = title.at; t.el.style.fontSize = `${title.size * whole.s}px`;
        p.at = small ? [win.x + win.w / 2, win.y + win.h + 22 / whole.s] : phrase.at;
        p.el.style.fontSize = `${small ? 18 : phrase.size * whole.s}px`;
        p.el.style.width = small ? 'max-content' : `${phrase.w * whole.s}px`;
      }
    } else {
      const m = tall ? W * 0.02 : 22;
      whole.s = Math.min((W - 2 * m) / win.w, (H - 2 * m) / win.h);
    }
    whole.s = Math.min(whole.s, CAP);
    // On a whole pixel, so the drawing and the image that takes its place are equally sharp.
    whole.x = win.x - (Math.round(W / 2 + (win.x - whole.x) * whole.s) - W / 2) / whole.s;
    whole.y = win.y - (Math.round(H / 2 + (win.y - whole.y) * whole.s) - H / 2) / whole.s;
    this.whole = whole;
    this.stops = [
      { view: whole, ...first },
      ...stops.map((s) => {
        const view = fit({ w: W, h: H }, tall && s.tall ? s.tall : s.rect);
        if (s.inside) view.x = Math.min(view.x, win.x + win.w - W / 2 / view.s);
        return { view, hold: s.hold, move: s.move };
      }),
      { view: whole, ...last },
    ];
    this.length = lengthOf(this.stops);
    // Each line of a look with several stands in its own empty paper, in one row or two, wherever it fits.
    for (const l of this.lines) {
      const d = this.data.lines?.[l.key];
      if (!d) continue;
      l.free = d.free; l.from = d.from;
      l.at = [d.free[0] + d.free[2] / 2, d.free[1] + d.free[3] / 2];
      l.el.style.width = 'max-content';
      l.one = [l.el.offsetWidth, l.el.offsetHeight];
      const best = Math.max(...this.stops.map((s) => s.view.s));
      if (l.one[0] + 24 > d.free[2] * best) l.el.style.width = `${Math.ceil(l.one[0] * 0.58)}px`;
      l.box = [l.el.offsetWidth, l.el.offsetHeight];
    }
    this.dirty = true;
  }

  // One frame. Returns whether the camera is still on its way.
  frame(dt) {
    const r = this.el.getBoundingClientRect();
    const seen = r.top < innerHeight && r.bottom > 0;
    if (!seen && !this.dirty) { this.u = null; return false; }
    const goal = Math.min(this.length, Math.max(0, -r.top / this.size.h));
    let moving = false;
    if (this.u === null || !seen) { this.u = goal; this.v = 0; }
    else if (Math.abs(goal - this.u) > 0.0004 || Math.abs(this.v) > 0.002) {
      // Critically damped, solved exactly, so it is steady at any frame rate.
      const e = Math.exp(-STIFF * dt), d = this.u - goal, k = (this.v + STIFF * d) * dt;
      this.u = goal + (d + k) * e;
      this.v = (this.v - STIFF * k) * e;
      moving = true;
    } else { this.u = goal; this.v = 0; }
    if (moving || this.dirty || this.last !== this.u) this.show();
    this.last = this.u;
    this.dirty = false;
    return moving;
  }

  show() {
    const { w: W, h: H } = this.size, win = this.data.window;
    const { view, at } = along(this.stops, this.u);
    const px = (x) => W / 2 + (x - view.x) * view.s, py = (y) => H / 2 + (y - view.y) * view.s;
    this.cam.style.transform = `translate(${px(win.x).toFixed(2)}px, ${py(win.y).toFixed(2)}px) scale(${view.s.toFixed(5)})`;
    const k = view.s / this.whole.s;
    // The paper: carried along with the ink at the middle of the screen, and enlarged only a little.
    const grow = k ** 0.3, p = this.paper ??= { x: 0, y: 0, grow, view };
    p.x = W / 2 + (p.x - W / 2) * (grow / p.grow) - (view.x - p.view.x) * view.s;
    p.y = H / 2 + (p.y - H / 2) * (grow / p.grow) - (view.y - p.view.y) * view.s;
    p.grow = grow; p.view = view;
    const tile = TILE * grow;
    this.stage.style.backgroundSize = `${tile.toFixed(2)}px`;
    this.stage.style.backgroundPosition = `${(p.x % tile).toFixed(2)}px ${(p.y % tile).toFixed(2)}px`;
    const edge = W > 700 ? 36 : 8; // never jammed into a corner of the screen
    for (const l of this.lines) {
      const X = px(l.at[0]), Y = py(l.at[1]);
      let on = this.said;
      if (l.free) {
        const [x, y, w, h] = l.free;
        on = on && at >= l.from && w * view.s > l.box[0] + 14 && h * view.s > l.box[1] + 8
          && X - l.box[0] / 2 > edge && X + l.box[0] / 2 < W - edge && Y - l.box[1] / 2 > edge && Y + l.box[1] / 2 < H - edge;
      } else on = on && k < 1.14;
      if (on !== l.on) { l.on = on; l.el.classList.toggle('on', on); }
      // The title and the phrase are part of the sheet and grow with it. The others keep their size.
      l.el.style.transform = `translate(${X.toFixed(2)}px, ${Y.toFixed(2)}px) translate(-50%, -50%)${l.free ? '' : ` scale(${k.toFixed(4)})`}`;
    }
  }

  // The finer file, once the reader starts to move in. Decoded first, away from the scrolling, then put in place.
  async sharpen() {
    if (this.fine) return;
    this.fine = true;
    const most = Math.max(...this.stops.map((s) => s.view.s));
    const next = new Image();
    next.sizes = `${Math.ceil(this.data.window.w * most)}px`;
    next.srcset = this.img.srcset;
    try { await next.decode(); } catch { return; }
    this.img.decoding = 'async';
    this.img.sizes = next.sizes;
  }

  // The ink arrives.
  async draw() {
    if (this.ink || this.drawn) return;
    const { files, orders, draw: ms, window: win } = this.data;
    const dpr = Math.min(devicePixelRatio || 1, 2), want = win.w * this.whole.s * dpr;
    const pick = (list, w) => list.find((f) => f.w >= w * 0.9) ?? list[list.length - 1];
    const file = pick(files, want);
    const w = Math.min(Math.round(want), 2 * file.w);
    const p = this.ink = play(this.cam, { ink: file.src, order: pick(orders, file.w / 2).src, size: [w, Math.round((w * win.h) / win.w)], after: this.img, software: query.has('soft') || freeze !== null });
    // Slow files: the finished sheet, rather than bare paper for long.
    const late = setTimeout(() => p.fail(), 5000);
    const ok = await p.ready;
    clearTimeout(late);
    p.finished.then(() => this.done(p.failed));
    if (!ok) { this.done(true); return; }
    this.img.decode?.().catch(() => {});
    if (freeze !== null) { p.seek(freeze); this.said = this.dirty = true; wake(); return; }
    p.to(1, ms, this.data.title ? 400 : 150);
    if (this.hurried) p.skip();
  }

  done(sudden) {
    if (this.drawn) return;
    this.drawn = true;
    this.el.classList.add('drawn');
    const title = this.lines.find((l) => l.key === 'title');
    if (title && !sudden && !this.hurried) {
      // Written from left to right, then the phrase, then the hint.
      title.el.classList.add('writing');
      this.said = true;
      const phrase = this.lines.find((l) => l.key === 'phrase');
      phrase.el.classList.add('after');
      setTimeout(() => this.hint?.classList.toggle('on', scrollY < 4), 1700);
    } else { this.said = true; this.hint?.classList.toggle('on', scrollY < 4); }
    this.dirty = true;
    wake();
  }

  hurry() {
    this.hurried = true;
    this.hint?.classList.remove('on');
    if (this.ink && !this.drawn && !this.ink.failed && freeze === null) this.ink.skip();
  }
}

let looks = [], raf = 0, before = 0;
function tick(now) {
  raf = 0;
  const dt = Math.min(0.05, before ? (now - before) / 1000 : 1 / 60);
  let moving = false;
  for (const l of looks) moving = l.frame(dt) || moving;
  before = moving ? now : 0;
  if (moving) raf = requestAnimationFrame(tick);
}
function wake() { if (!raf) raf = requestAnimationFrame(tick); }

window.__looks = looks;
if (root.classList.contains('moving')) {
  looks = window.__looks = [...document.querySelectorAll('.look')].map((el) => new Look(el));
  for (const l of looks) l.el.classList.add('ready');
  const resize = () => { for (const l of looks) l.layout(); wake(); };
  addEventListener('resize', resize);
  document.fonts?.ready.then(resize);
  addEventListener('scroll', () => {
    wake();
    for (const l of looks) {
      const top = l.el.getBoundingClientRect().top;
      if (top < -4 && top > -l.el.offsetHeight) { l.sharpen(); if (top < -0.15 * innerHeight) l.hurry(); else l.hint?.classList.remove('on'); }
    }
  }, { passive: true });
  // Ink starts to arrive when a third of the stage is on screen, so nobody arrives at bare paper. Coming back to a page already seen, it is simply there.
  const io = new IntersectionObserver((list) => {
    for (const e of list) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      const l = looks.find((x) => x.stage === e.target);
      if (nav === 'back_forward') l.done(true); else l.draw();
    }
  }, { threshold: 0.35 });
  for (const l of looks) io.observe(l.stage);
  wake();
}
