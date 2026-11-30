// The camera: guided looking (docs/nine/05-engine-stage.md).
// Each pinned sheet is moved so that the part of it the text is talking about fills the stage. The active moment is
// decided by a reading line, 30% of the way down the reading area under the stage: it is the last moment whose top
// is above that line. A scene's first moment is active as soon as the stage pins. Moves are driven by which moment
// is active, never by the scroll position pixel for pixel, and a new target never waits for the last move to end.
// A painting (plate) is always a picture with its own edges: the camera works inside a box inset from the stage's
// edges, and a thin rule follows the part of the picture in view, 6 pixels out on the paper. Whole, it frames the
// painting; moved in, it frames the close-up, so a painting never runs to the edge of the stage.
import { viewFor, capFor, union, centreOf, CAP } from './view.js';
import { play, canDraw, textureCap } from './draw.js';

const EASE = 'cubic-bezier(0.22, 0.61, 0.36, 1)';
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const dev = import.meta.env?.DEV;
const PHONE = 768;
// The screen density the files are chosen for, at most 2. A phone at 3 was given the desktop's largest scans: three
// seconds more on a slow connection, and a 150ms frame when the graphics card first drew one (task 23). At arm's
// length the difference between 2 and 3 is not visible in a pen drawing.
const density = () => Math.min(2, devicePixelRatio || 1);

// The sheet draws itself (docs/nine/06-engine-drawing.md, "When it runs"). Once per sheet per visit, kept in
// sessionStorage; never with reduced motion. ?draw=0.4 freezes every sheet at 40% for screenshots, ?draw=0 at blank.
const forced = (() => { const v = new URLSearchParams(location.search).get('draw'); return v === null ? null : Math.min(1, Math.max(0, Number(v) || 0)); })();
// A browser without graphics acceleration gets the finished sheets (src/scripts/draw.js). The check tools run headless,
// in software: ?draw= or ?soft lets them draw there anyway.
const software = forced !== null || new URLSearchParams(location.search).has('soft');
const DRAWN = 'dimmi:drawn';
const drawn = new Set((() => { try { return JSON.parse(sessionStorage.getItem(DRAWN) ?? '[]'); } catch { return []; } })());
const remember = (k) => { drawn.add(k); try { sessionStorage.setItem(DRAWN, JSON.stringify([...drawn])); } catch {} };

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
    // The part of the sheet the camera may show: the main window, or a tighter one a scene sets (`window`), where the
    // scan's own edge or its mount runs just inside the main window.
    this.win = this.el.dataset.window ? parseRect(this.el.dataset.window) : this.main;
    this.files = JSON.parse(this.el.dataset.files);
    this.plate = leaf.classList.contains('plate');
    this.box = leaf.querySelector('.stage-view');
    // The share of the stage's foot where the sheet dissolves into the paper (site.css, --stage-fade).
    this.fade = this.el.dataset.fade ? Number(this.el.dataset.fade) : 0.14;
    this.opts = this.plate ? { cover: false, fade: 0 } : { cover: true, fade: this.fade };
    // The opening (docs/nine/08-chapters/0-opening.md): until the reader moves, the stage is the height of the screen
    // and shows `hero.view` (moment -1). Its sticky top is negative, so once the reader moves it scrolls up and pins
    // with only its lower part on screen, at the normal stage height: the moments are framed in that lower part.
    this.hero = this.el.dataset.hero ? JSON.parse(this.el.dataset.hero) : null;
    this.hands = [...leaf.querySelectorAll('.hand')];
    if (this.plate) {
      this.rule = document.createElement('div');
      this.rule.className = 'plate-rule';
      this.rule.setAttribute('aria-hidden', 'true');
      this.el.appendChild(this.rule);
    }
    this.moments = [...leaf.querySelectorAll('.moment')].map((el) => ({ el, view: parseRect(el.dataset.view), phone: el.dataset.phone ? parseRect(el.dataset.phone) : null, marks: (el.dataset.marks ?? '').split(' ').filter(Boolean), draw: el.dataset.draw != null ? Number(el.dataset.draw) : null, pieces: [...el.querySelectorAll('.piece')], autoturn: el.dataset.autoturn ?? null, undraw: el.dataset.undraw != null }));
    this.drawing = this.el.dataset.draw ? JSON.parse(this.el.dataset.draw) : null;
    this.ink = null;
    this.inkState = null;
    // The chalk marks of the scene, by id. `on` says whether the mark should be showing.
    this.marks = new Map([...leaf.querySelectorAll('.stage-marks [data-mark]')].map((el) => [el.dataset.mark, { el, time: Number(el.dataset.time), on: false, anim: null, handoff: el.dataset.handoff != null }]));
    this.handed = null;
    this.active = -1;
    this.view = null;
    this.anim = null;
  }

  // The area the camera works in: the whole stage for a drawing, the inset box for a painting. For the opening's
  // stage at moment i: the whole stage while it fills the screen (i = -1), its lower, pinned part after.
  size(i = this.active) {
    if (this.plate) return { w: this.box.clientWidth, h: this.box.clientHeight };
    const w = this.el.clientWidth, h = this.el.clientHeight;
    if (!this.hero || i < 0) return { w, h };
    return { w, h: h - this.lift() };
  }

  // How far the opening's stage reaches above the screen once pinned: minus its sticky top.
  lift() { return this.hero ? Math.max(0, -parseFloat(getComputedStyle(this.el).top) || 0) : 0; }

  // The rectangle moment i is about, the box it is framed in, and the dissolve under it. Moment -1 is the opening's
  // full screen: on a wide screen the stage's foot is the screen's edge until the reader moves, so nothing dissolves.
  frameOf(i) {
    if (i < 0 && this.hero) {
      const tall = this.lift() > 0;
      return { rect: this.hero.view, box: this.size(-1), fade: tall ? 0 : this.fade, top: 0 };
    }
    return { rect: this.rects()[Math.max(0, i)], box: this.size(Math.max(0, i)), fade: this.opts.fade, top: this.lift() };
  }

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
    const whole = this.plate ? inflate(this.main, 0.02) : this.win;
    let last = whole;
    return this.moments.map((m) => {
      const r = (phone && m.phone) || m.view;
      if (r === 'hold') return last;
      last = r === 'whole' ? whole : r;
      return last;
    });
  }

  // The pixels of the sheet's main window that moment i's view puts on this screen.
  need(i) {
    const f = this.frameOf(i);
    const v = viewFor(f.box, this.win, f.rect, { ...this.opts, fade: f.fade, cap: this.cap });
    return this.main.w * v.s * density();
  }

  // The file on the stage now, if it is one of the scene's.
  // With a srcset the browser's own choice is currentSrc; before it has chosen, the src.
  showing() { const at = this.img.currentSrc || this.img.src; return this.files.find((f) => new URL(f.src, location.href).href === at) ?? null; }

  // The files to show. `full` is the smallest that holds the closest view of the scene at this screen's density; it
  // sets the zoom cap, so the views are the same whichever file is showing. The image starts as the smallest file
  // that holds the view the reader is on, which on a slow connection is the difference between a sheet that draws and
  // one that never arrives, and is raised to `full` afterwards (upgrade). It never goes down.
  pickFile(i) {
    const all = this.moments.map((m, k) => k);
    if (this.hero) all.push(-1);
    const most = Math.max(...all.map((k) => { const f = this.frameOf(k); return viewFor(f.box, this.win, f.rect, { ...this.opts, fade: f.fade }).s; }));
    this.full = this.files.find((f) => f.w >= this.main.w * most * density()) ?? this.files[this.files.length - 1];
    this.cap = capFor(this.full.w, this.main.w);
    const first = this.files.find((f) => f.w >= this.need(i)) ?? this.full;
    // A file the browser has already chosen and is fetching stays if it holds two thirds of what the view needs: the
    // sharper one is swapped in by upgrade() once it is in, without a blink. Replacing it at once threw away a download
    // already under way and held up the first sheet on a slow connection (task 23).
    const now = this.showing();
    if (!now || now.w < first.w * 0.66) {
      this.img.removeAttribute('srcset');
      this.img.removeAttribute('sizes');
      this.img.src = first.src;
      this.img.addEventListener('load', schedule, { once: true });
    }
  }

  // Raise the image to the file the closest view needs: fetched and decoded aside, then swapped in, so the sheet never
  // blinks. Not while the sheet's drawing files are still coming (they come first), unless the reader has already
  // moved to a view the image on the stage cannot hold.
  upgrade(now = false) {
    const cur = this.showing();
    if (this.lifting || !this.full || !cur || cur.w >= this.full.w || !this.img.complete) return;
    if (!now && this.inkState === 'wait') return;
    // Not until the reader first moves: earlier, the sharper file competed with the first one on a slow connection, and
    // any swap before the reader's first input counts as the page's largest picture arriving late (task 23: a swap 6s
    // after load measured as an 11s LCP). A view that needs more than the file holds still raises it at once (go()).
    if (!now && !settled) return;
    this.lifting = true;
    const file = this.full, im = new Image();
    im.onload = () => {
      const swap = () => { this.lifting = false; if (this.full === file) this.img.src = file.src; };
      // decode() can wait indefinitely in a background tab: the swap happens at most 600ms after the load.
      Promise.race([im.decode().catch(() => {}), new Promise((r) => setTimeout(r, 600))]).then(swap);
    };
    im.onerror = () => { this.lifting = false; };
    im.src = file.src;
  }

  target(i) {
    const f = this.frameOf(i);
    const v = viewFor(f.box, this.win, f.rect, { ...this.opts, fade: f.fade, cap: this.cap });
    // The opening's full screen hangs from the top of its rectangle (the title's paper) rather than centring it.
    if (i < 0 && this.hero) v.ty = Math.max(f.box.h - (this.win.y + this.win.h) * v.s, Math.min(v.ty, -f.rect.y * v.s));
    if (dev && v.s > CAP + 1e-6) console.error(`Stage ${this.leaf.dataset.sheet}: scale ${v.s.toFixed(3)} is above the ${CAP} cap`);
    return { ...v, ty: v.ty + f.top, rect: f.rect };
  }

  static css(v) { return `translate(${v.tx}px, ${v.ty}px) scale(${v.s})`; }

  // Start the camera at a moment with no animation: on load, and on resize.
  place(i) {
    // The camera's styles first: a painting's box is only inset once they apply, and the view is measured from it.
    this.el.classList.add('camera');
    this.pickFile(i);
    this.active = i;
    this.view = this.target(i);
    this.anim?.cancel();
    this.cam.style.transform = Stage.css(this.view);
    this.el.classList.add('camera');
    this.el.classList.toggle('full', i < 0);
    this.frame(this.view);
    this.setMarks(i, 0, true);
    this.tools();
  }

  go(i) {
    if (i === this.active) return;
    this.inkMoment(this.active, i);
    if (this.showing() && this.showing().w < this.need(i)) this.upgrade(true);
    const from = this.current();
    const to = this.target(i);
    this.active = i;
    this.view = to;
    this.el.classList.toggle('full', i < 0);
    this.tools();
    this.anim?.cancel();
    this.cam.style.transform = Stage.css(to);
    if (still || !from) { this.frame(to); this.setMarks(i, 0, !from); return; }
    // Duration: 900ms plus 0.25ms per screen pixel travelled, capped at 1400ms (docs/nine/03-design.md, "Motion").
    const stage = this.size(i);
    const a = centreOf(from, stage), b = centreOf(to, stage);
    const travel = Math.hypot((a.x - b.x) * Math.max(from.s, to.s), (a.y - b.y) * Math.max(from.s, to.s));
    const duration = Math.min(1400, 900 + 0.25 * travel);
    const frames = [{ transform: Stage.css(from) }];
    // A long way at high zoom rushes past: pull back to show both places, then go in.
    if (travel > 1.5 * stage.w && from.rect && to.rect) {
      const f = this.frameOf(i);
      const mid = viewFor(f.box, this.win, union(from.rect, to.rect), { ...this.opts, fade: f.fade, cap: this.cap });
      frames.push({ transform: Stage.css({ ...mid, ty: mid.ty + f.top }), offset: 0.45 });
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
    // While an unpaced sheet is blank or drawing, its marks wait: a ring round bare paper points at nothing. They are
    // drawn when the sheet is (endInk).
    const held = !this.drawing?.paced && (['wait', 'ready', 'running'].includes(this.inkState) || (this.inkState === 'frozen' && forced < 1));
    const want = new Set(held ? [] : this.moments[i]?.marks ?? []);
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

  // How far a paced scene's drawing has gone once moment i is read: the furthest `draw` up to it.
  drawTarget(i) {
    let t = 0;
    for (let k = 0; k <= i && k < this.moments.length; k++) if (this.moments[k].draw != null) t = Math.max(t, this.moments[k].draw);
    return t;
  }

  // The blank and the order map for the view the sheet draws in (the moment the reader is on), within the texture
  // cap: the blank at three quarters of the pixels that view shows (it is only paper, and is gone once the ink is
  // down), the order at half of them, as it is built. Never the size of the closest view.
  inkFiles(i) {
    const need = this.need(i);
    const pick = (list, n) => {
      const ok = list.filter((f) => f.w <= textureCap());
      const pool = ok.length ? ok : list.slice(0, 1);
      return (pool.find((f) => f.w >= n) ?? pool[pool.length - 1]).src;
    };
    return { blank: pick(this.drawing.blank, need * 0.75), order: pick(this.drawing.order, need / 2) };
  }

  // Lay the blank over the sheet before the reader reaches it. Not when the sheet was drawn earlier in this visit,
  // with reduced motion, without WebGL, or when the reader arrives past the first moment of an unpaced scene.
  prepareInk(i) {
    const c = this.drawing;
    if (!c || this.inkState !== null) return;
    if (c.still || !canDraw() || (forced === null && (still || drawn.has(c.key) || (i > 0 && !c.paced)))) {
      this.inkState = 'off';
      this.el.classList.remove('ink-wait');
      this.emit('off');
      return;
    }
    this.el.classList.add('ink-wait');
    this.inkState = 'wait';
    this.setMarks(i, 0, true);
    const from = c.paced && i > 0 ? this.drawTarget(i - 1) : 0;
    this.img.loading = 'eager';
    this.img.fetchPriority = 'high';
    const p = play(this.cam, { ...this.inkFiles(i), from, after: this.img, under: this.img, onframe: (t) => this.pace(t), software });
    this.ink = p;
    p.finished.then(() => this.endInk(p));
    p.ready.then((ok) => {
      if (!ok || this.ink !== p) return;
      if (forced !== null) { p.seek(forced); this.inkState = 'frozen'; this.setMarks(this.active, 0, true); } else this.inkState = 'ready';
      this.leaf.classList.toggle('pacing', !!c.paced);
      this.pace(p.t);
      // The canvas comes in over the paper, and only then is the image beneath it shown.
      const cv = this.cam.querySelector('.stage-ink');
      const show = () => { if (this.ink === p) this.el.classList.remove('ink-wait'); };
      if (cv) cv.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250 }).finished.then(show, show); else show();
      this.trigger();
      schedule();
    });
  }

  endInk(p) {
    if (this.ink !== p) return;
    this.ink = null;
    clearTimeout(this.inkTimer);
    this.inkTimer = 0;
    // The files did not come in time, or WebGL failed: the sheet is simply there, and stays so for this visit.
    // Taken away before it ran (the reader left first): it may be laid again when the reader comes back.
    this.inkState = p.failed ? 'off' : this.inkState === 'wait' || this.inkState === 'ready' ? null : 'done';
    this.el.classList.remove('ink-wait');
    this.leaf.classList.remove('pacing');
    if (this.view) this.setMarks(this.active, 0, false);
    this.emit(this.inkState === 'done' ? 'done' : 'off');
    schedule();
  }

  // Tells the page what the sheet's drawing is doing: 'running', 'done', or 'off' (it will not draw, or it gave up).
  // The opening (src/scripts/opening.js) times its title from it.
  emit(state) { this.leaf.dispatchEvent(new CustomEvent('dimmi:ink', { detail: { state, hurried: !!this.hurried } })); }

  // The reader moved, pressed a key or tapped while the opening was drawing: finish in 400ms, never make them wait.
  hurry() {
    if (this.hurried) return;
    if (this.inkState === 'running') { this.hurried = true; this.ink.skip(400); }
    else if (this.inkState === 'wait' || this.inkState === 'ready') this.hurried = true;
  }

  // A block of his handwriting turned round in place, and back (docs/nine/04-interface.md, "Mirror and read"): the
  // same pixels, mirrored, inside the block's own rectangle, in 400ms. Under it while it turns lies the same part of
  // the blank sheet, so the reader sees paper, not the ink twice. Not before the sheet has been drawn.
  turn(h) {
    if (['wait', 'ready', 'running'].includes(this.inkState)) return;
    const face = h.querySelector('.hand-face'), under = h.querySelector('.hand-under');
    const on = h.getAttribute('aria-pressed') !== 'true';
    if (on) {
      const x = parseFloat(h.style.left), y = parseFloat(h.style.top);
      const pos = `${this.main.x - x}px ${this.main.y - y}px`, size = `${this.main.w}px ${this.main.h}px`;
      face.style.backgroundImage = `url("${this.img.currentSrc || this.img.src}")`;
      for (const el of [face, under]) { el.style.backgroundPosition = pos; el.style.backgroundSize = size; }
      const blank = this.blankFor();
      if (blank) under.style.backgroundImage = `url("${blank}")`;
    }
    h.setAttribute('aria-pressed', String(on));
    h.classList.add('turned');
    this.english(h, on);
    face.getAnimations().forEach((a) => a.cancel());
    const a = face.animate([{ transform: `rotateY(${on ? 0 : 180}deg)` }, { transform: `rotateY(${on ? 180 : 0}deg)` }], { duration: still ? 0 : 400, easing: EASE, fill: 'forwards' });
    // The blank is needed only while the block is edge on; once turned, the mirrored pixels cover their rectangle.
    under.style.visibility = 'visible';
    a.finished.then(() => {
      if (!on && h.getAttribute('aria-pressed') === 'false') { h.classList.remove('turned'); a.cancel(); }
      if (on) under.style.visibility = 'hidden';
    }, () => {});
  }

  // Turned round, a block's English appears in the column, as his words with the Richter number, in the moment being
  // read, unless that moment already gives those words. Turned back, it goes.
  english(h, on) {
    const en = this.leaf.querySelector(`.hand-en[data-hand="${h.dataset.hand}"]`);
    if (!en) return;
    if (!on) { en.hidden = true; return; }
    const m = this.moments[Math.max(0, this.active)]?.el;
    const words = en.querySelector('.words').textContent.slice(0, 60);
    if (!m || m.textContent.includes(words)) return;
    m.appendChild(en);
    en.hidden = false;
  }

  // The blocks of his handwriting in the view on screen now.
  handsInView() {
    const v = this.view;
    if (!v || !this.hands.length) return [];
    const lift = this.active < 0 ? 0 : this.lift();
    const r = { x: -v.tx / v.s, y: (lift - v.ty) / v.s, w: this.el.clientWidth / v.s, h: (this.el.clientHeight - lift) / v.s };
    return this.hands.filter((h) => {
      const x = parseFloat(h.style.left), y = parseFloat(h.style.top), w = parseFloat(h.style.width), hh = parseFloat(h.style.height);
      return x < r.x + r.w && x + w > r.x && y < r.y + r.h && y + hh > r.y;
    });
  }

  // The "mirror" control is offered only while handwriting that can turn is in view.
  tools() {
    const t = this.el.querySelector('.mirror-tool');
    if (t) t.hidden = this.view?.rect && this.handsInView().length === 0;
  }

  // The blank of this sheet at a size the browser has most likely fetched already (the one the drawing used).
  blankFor() {
    if (!this.drawing) return null;
    try { return this.inkFiles(Math.max(0, this.active)).blank; } catch { return this.drawing.blank[0]?.src ?? null; }
  }

  // Start drawing when the stage is pinned and at least 60% of it is on screen. If the reader gets there before the
  // blank and order have loaded, they have 2.5 seconds more, counted from when the reader is there and the scan is in;
  // after that the sheet is simply there. Until the scan is in, giving up would show nothing but the same bare paper.
  trigger() {
    if (this.inkState !== 'ready' && this.inkState !== 'wait') return;
    const r = this.el.getBoundingClientRect();
    const seen = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
    if (r.top > 1 || seen < 0.6 * (r.height - (this.active < 0 ? 0 : this.lift()))) return;
    if (this.inkState === 'wait') {
      const p = this.ink;
      if (this.inkTimer || this.scanWait === p) return;
      const start = () => {
        if (this.ink !== p || this.inkTimer) return;
        this.inkTimer = setTimeout(() => { if (this.ink === p && this.inkState === 'wait') p.fail(); }, 2500);
      };
      if (this.img.complete && this.img.naturalWidth) start();
      else {
        this.scanWait = p;
        this.img.addEventListener('load', start, { once: true });
        this.img.addEventListener('error', () => { if (this.ink === p) p.fail(); }, { once: true });
      }
      return;
    }
    this.inkState = 'running';
    remember(this.drawing.key);
    const c = this.drawing, p = this.ink, i = Math.max(0, this.active);
    // The opening's sheet stays blank for 0.4s before the first stroke, and finishes at once if the reader has
    // already moved, pressed or tapped.
    if (c.paced) { const to = this.drawTarget(i); if (to > p.t) p.to(to, (to - p.t) * c.time); }
    else if (i > 0 || this.hurried || (c.hero && this.active >= 0)) p.skip(400);
    else p.to(1, c.time, c.hero ? 400 : 0);
    this.emit('running');
  }

  // The reader moved from moment a to moment b while the sheet was drawing. Unpaced: finish in 400ms. Paced: go on to
  // the new moment's point at the same pace, or in 400ms if the reader jumped past a moment.
  inkMoment(a, b) {
    if (this.inkState !== 'running') return;
    const c = this.drawing, p = this.ink;
    if (!c.paced) { if (b > 0 || (c.hero && b >= 0)) { this.hurried = !!c.hero || this.hurried; p.skip(400); } return; }
    const to = this.drawTarget(b);
    if (to > p.t) p.to(to, b - a > 1 ? 400 : (to - p.t) * c.time);
  }

  // His words keep pace with his hand: in a paced scene each piece of a moment's English appears when its share of
  // that moment's writing is done.
  pace(t) {
    if (!this.drawing?.paced) return;
    this.moments.forEach((m, k) => {
      if (!m.pieces.length) return;
      const a = k > 0 ? this.drawTarget(k - 1) : 0, b = m.draw ?? a;
      m.pieces.forEach((el, j) => el.classList.toggle('shown', t >= a + (b - a) * (j + 1) / m.pieces.length - 1e-4));
    });
  }

  // The one block of handwriting that turns by itself (docs/nine/08-chapters/6-his-words.md, `back-try`): a moment
  // with `autoturn` names a block. If the reader stays on that moment for 4 seconds with the sheet pinned and drawn,
  // the block turns round, holds for 3 seconds, and turns back. Once per visit, and never if the reader turned it
  // first, never with reduced motion. Moving off the moment cancels it.
  autoturn() {
    const m = this.moments[this.active];
    const id = m?.autoturn;
    if (this.autoAt !== id) { clearTimeout(this.autoTimer); this.autoTimer = 0; this.autoAt = id; }
    if (!id || still || this.autoTimer || drawn.has(`turn:${id}`)) return;
    const h = this.hands.find((x) => x.dataset.hand === id);
    if (!h) return;
    this.autoTimer = setTimeout(() => {
      this.autoTimer = 0;
      const here = this.moments[this.active]?.autoturn === id && this.pinned();
      if (!here || ['wait', 'ready', 'running'].includes(this.inkState) || h.getAttribute('aria-pressed') === 'true') { schedule(); return; }
      remember(`turn:${id}`);
      this.turn(h);
      setTimeout(() => { if (h.getAttribute('aria-pressed') === 'true') this.turn(h); }, 3000);
    }, 4000);
  }

  // The ink leaves the sheet (docs/nine/08-chapters/7-after.md, `end-blank`): from the moment marked `undraw` on, the
  // drawing runs backwards over 3 seconds, the last stroke first, until only his paper is left. The only time anything
  // un-draws. With reduced motion the blank paper simply fades in over 150ms. Back above that moment, the ink returns in
  // 600ms, so the sheet is never left blank behind the reader.
  undraw() {
    const k = this.moments.findIndex((m) => m.undraw);
    if (k < 0 || !this.drawing || !canDraw()) return;
    const want = this.active >= k;
    if (want === !!this.blanked) return;
    this.blanked = want;
    // Bare paper has nothing to open whole: the sheet's controls go with the ink.
    this.el.classList.toggle('blanked', want);
    const p = this.unink;
    if (!p) {
      if (!want) return;
      const q = play(this.cam, { ...this.inkFiles(this.active), from: 1, after: this.img, under: this.img, keep: true, software });
      this.unink = q;
      q.ready.then((ok) => {
        if (!ok || this.unink !== q) return;
        if (!this.blanked) return;
        if (still) { q.seek(0); this.cam.querySelector('.stage-ink')?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150 }); }
        else q.run(0, 3000);
      });
      return;
    }
    if (p.done) return;
    p.run(want ? 0 : 1, still ? 0 : want ? 3000 : 600);
  }

  // Pinned: the stage sits at its sticky top (the opening's is negative).
  pinned() {
    const top = parseFloat(getComputedStyle(this.el).top) || 0;
    return Math.abs(this.el.getBoundingClientRect().top - top) < 1.5;
  }

  // The hand-off between sheets (docs/nine/01-concept.md): a mark tagged `handoff` that is showing when its sheet
  // scrolls away stays where it was on screen while the next sheet arrives, then fades. While the sheet is pinned, the
  // place of the mark is noted; the moment the sheet leaves upwards, a copy is laid at that place, over the stage area,
  // clipped to it. Never with reduced motion.
  handoff() {
    if (still) return;
    const m = [...this.marks.values()].find((k) => k.handoff && k.on);
    if (this.pinned()) {
      if (this.handed) { this.handed.remove(); this.handed = null; }
      // Back on this sheet: its own mark shows again where the copy took its place.
      if (this.handHidden) { this.handHidden.el.style.visibility = ''; this.handHidden = null; }
      const svg = this.el.querySelector('.stage-marks');
      if (m && svg && (!m.anim || m.anim.playState !== 'running')) {
        // The part of the stage on screen (the opening's stage reaches above it), and the mark layer within it.
        const s = this.el.getBoundingClientRect(), b = svg.getBoundingClientRect(), lift = this.lift();
        const top = s.top + lift;
        this.handAt = { m, y: scrollY, stage: { left: s.left, top, w: s.width, h: s.height - lift }, svg: { left: b.left - s.left, top: b.top - top, w: b.width, h: b.height } };
      } else this.handAt = null;
      return;
    }
    if (!this.handAt || this.handed || this.el.getBoundingClientRect().top > 0) return;
    const { m: mark, y, stage, svg } = this.handAt;
    this.handAt = null;
    // A jump, not a scroll (a key over many screens, a link): the reader did not see the sheet leave, so nothing stays.
    if (Math.abs(scrollY - y) > innerHeight || this.el.getBoundingClientRect().bottom < 0) return;
    const box = document.createElement('div');
    box.className = 'handoff';
    box.setAttribute('aria-hidden', 'true');
    Object.assign(box.style, { left: `${stage.left}px`, top: `${stage.top}px`, width: `${stage.w}px`, height: `${stage.h}px` });
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    g.setAttribute('class', 'stage-marks');
    g.setAttribute('viewBox', this.el.querySelector('.stage-marks').getAttribute('viewBox'));
    Object.assign(g.style, { left: `${svg.left}px`, top: `${svg.top}px`, width: `${svg.w}px`, height: `${svg.h}px` });
    const p = mark.el.cloneNode(true);
    p.removeAttribute('data-mark');
    p.style.stroke = getComputedStyle(mark.el).stroke;
    g.appendChild(p);
    box.appendChild(g);
    document.body.appendChild(box);
    this.handed = box;
    // One ring, not two: the sheet slides away without it, and the copy stays where the reader saw it.
    mark.el.style.visibility = 'hidden';
    this.handHidden = mark;
    handoffs.add({ box, owner: this, from: y, born: performance.now(), fading: false });
    // If the reader stops between the sheets, the copy still goes.
    setTimeout(schedule, HOLD_MAX + 50);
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

// The active moment of a stage, from the reading line. Before the scene pins, its first moment. The opening's stage is
// at moment -1, the full screen, until the reader has moved at all.
function activeOf(st) {
  if (st.hero && st.leaf.getBoundingClientRect().top > -2) return -1;
  const stageH = st.el.clientHeight - st.lift();
  const line = stageH + (innerHeight - stageH) * 0.3;
  let i = 0;
  st.moments.forEach((m, k) => { if (m.el.getBoundingClientRect().top <= line) i = k; });
  return i;
}

// Only stages on screen or ahead of the reader (within two screens below) are worked on, and only they keep a
// composited layer and show their image (site.css): a stage the reader has passed, or one above a chapter opened by
// its address, fetches nothing until the reader comes back to it.
function near(st) {
  const r = st.leaf.getBoundingClientRect();
  return r.bottom > 0 && r.top < innerHeight * 2;
}

// Hand-off copies on screen. Each holds until the next sheet is pinned (or for HOLD_MAX at most), stays 700ms more,
// then fades over 900ms. A jump of more than a screen and a half takes it away at once, so a fast scroll leaves none.
const handoffs = new Set();
const HOLD_MAX = 2500;
function tend() {
  const now = performance.now();
  for (const h of handoffs) {
    const gone = () => { h.box.remove(); handoffs.delete(h); if (h.owner.handed === h.box) h.owner.handed = null; };
    if (!h.box.isConnected) { handoffs.delete(h); continue; }
    if (Math.abs(scrollY - h.from) > innerHeight * 1.5) { gone(); continue; }
    if (h.fading) continue;
    const arrived = stages.some((s) => s !== h.owner && s.el.classList.contains('near') && s.pinned());
    if (arrived || now - h.born > HOLD_MAX) {
      h.fading = true;
      h.box.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 900, delay: 700, fill: 'forwards' }).finished.then(gone, () => {});
    }
  }
}

function update() {
  for (const st of stages) {
    const close = near(st);
    st.el.classList.toggle('near', close);
    if (close || st.handAt) st.handoff();
    if (!close) {
      // Out of reach the sheet is simply there: a drawing the reader left is finished, a waiting blank is taken off.
      if (st.ink && st.inkState !== 'frozen') st.ink.destroy();
      continue;
    }
    if (!st.view) st.place(activeOf(st));
    else st.go(activeOf(st));
    st.prepareInk(st.active);
    st.trigger();
    st.upgrade();
    st.autoturn();
    st.undraw();
  }
  tend();
  // While a sheet near the reader is still coming (its scan, or its blank and order), the paper tiles of the leaves
  // wait (src/scripts/paper.js): they are grain on a flat tone that is already there, and must not take its bandwidth.
  const now = stages.some((st) => st.el.classList.contains('near') && (st.inkState === 'wait' || (st.img.getAttribute('src') && !st.img.complete)));
  if (now !== busy) { busy = now; dispatchEvent(new CustomEvent('dimmi:busy', { detail: busy })); }
}
let busy = false;

// Whether sharper files may be fetched yet (Stage.upgrade): after the reader's first move.
let settled = false;
const settle = () => { if (settled) return; settled = true; schedule(); };
for (const ev of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(ev, settle, { once: true, passive: true });
addEventListener('scroll', () => { if (scrollY > 2) settle(); }, { passive: true });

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

// His handwriting turns round on a tap, a click, Enter or Space (it is a button), or M while it is on the stage.
for (const st of stages) for (const h of st.hands) {
  // A block the reader has turned once never turns by itself.
  h.addEventListener('click', () => { remember(`turn:${h.dataset.hand}`); st.turn(h); });
  // The blank under a turning block is fetched before the first turn, when the reader comes near it.
  const warm = () => { const b = st.blankFor(); if (b) new Image().src = b; };
  h.addEventListener('pointerenter', warm, { once: true });
  h.addEventListener('focus', warm, { once: true });
}
addEventListener('keydown', (e) => {
  if (e.key !== 'm' && e.key !== 'M') return;
  if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('input, textarea, select, [contenteditable]')) return;
  const st = stages.find((s) => s.hands.length && s.el.classList.contains('near') && s.el.getBoundingClientRect().bottom > 0 && s.el.getBoundingClientRect().top <= 1);
  if (st) mirror(st);
});
// M and the "mirror" control turn the blocks in view, or the first block if none is.
function mirror(st) {
  const inView = st.handsInView();
  for (const h of inView.length ? inView : st.hands.slice(0, 1)) st.turn(h);
}
for (const st of stages) st.el.querySelector('.mirror-tool')?.addEventListener('click', () => mirror(st));

// A chapter's address is placed when the document is parsed (src/layouts/Base.astro), after this runs. Until then the
// page is still at the top of the book, and a first look now would fetch the opening's sheet and its drawing, which the
// reader never sees: on a slow connection that held up the sheet they landed on by several seconds (task 23).
// (This module runs before DOMContentLoaded, and `load` above is the backstop.)
if (document.documentElement.classList.contains('opening-at')) document.addEventListener('DOMContentLoaded', schedule, { once: true });
else update();
// For screenshots and tests: the stage of a scene, by its sheet id.
window.__stages = stages;
export { stages };
