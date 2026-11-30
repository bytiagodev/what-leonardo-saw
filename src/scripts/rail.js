// Where the reader is, and everything that follows it (docs/nine/04-interface.md).
//
// The book is a list of stops in reading order: the top of the opening, every chapter mark, every moment, every
// hinge, the foot. The active stop is the last one whose top has passed the reading line (for a moment under a
// pinned sheet, the same line the camera uses in src/scripts/stage.js). From it:
//   - the address: /chapter#m-moment, kept with replaceState as the reader moves, pushState for a jump
//   - the title of the document
//   - the rail: the open chapter's circle in chalk, its ticks, the current one longer, the scene's name beside it
//   - the year line in the top line (src/content/index.js, yearLine), carried forward where a leaf sets none
//   - on phones, the corner mark: the chapter's numeral and how far through it the reader is
//   - the reading mark: the last moment reached, offered on the opening as "Carry on from ..."
// And the keys: Down, Space, Page Down, J for the next stop; Up, Shift+Space, Page Up, K for the one before; Right
// and Left for scenes; 0 to 7 for the parts; Home and End for the start and end of the chapter; Escape to close.
// Scrolling stays native: the keys only scroll the document, 500ms, or at once for a long way (a long smooth scroll
// would fly past sheets and set them drawing).

const root = document.documentElement;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ease = (k) => 1 - Math.pow(1 - k, 3);
const local = {
  get(k) { try { return JSON.parse(localStorage.getItem(k) ?? 'null'); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
const session = {
  get(k) { try { return JSON.parse(sessionStorage.getItem(k) ?? 'null'); } catch { return null; } },
  set(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

const parts = [...document.querySelectorAll('.part[data-part]')];
const lastPart = parts[parts.length - 1]?.dataset.part;
const titles = JSON.parse(document.querySelector('#book-titles')?.textContent ?? '{}');
const pathOf = (slug) => (slug === 'opening' ? '/' : `/${slug}`);
const here = () => (location.pathname.replace(/\/$/, '') || '/') + location.hash;

const rail = document.querySelector('.rail');
const label = rail?.querySelector('.rail-label');
const corner = document.querySelector('.corner');
const contents = document.querySelector('#contents');
const yearEl = document.querySelector('.top .year');
const top = document.querySelector('.top');

// The stops, in reading order, each with its part, its leaf and its year line.
const stops = [{ kind: 'top', el: null, leaf: document.querySelector('.leaf'), part: 'opening', year: '' }];
for (const el of document.querySelectorAll('.leaf-mark, .leaf-hinge, .moment, .leaf-foot')) {
  const kind = el.classList.contains('moment') ? 'moment' : el.classList.contains('leaf-mark') ? 'mark' : el.classList.contains('leaf-hinge') ? 'hinge' : 'foot';
  const leaf = kind === 'moment' ? el.closest('.leaf') : el;
  // A mark is read from its question and a hinge from its sentence, not from the paper above them.
  const probe = kind === 'mark' ? el.querySelector('.question') ?? el : kind === 'hinge' ? el.querySelector('.hinge-line') ?? el : el;
  stops.push({ kind, el, leaf, probe, part: el.closest('.part')?.dataset.part ?? lastPart, stage: kind === 'moment' ? leaf.querySelector(':scope > .stage') : null });
}
// Where a text moment is placed, as a share of the screen from the top, and how far past that it becomes the one read.
const TEXT_AT = 0.14, TEXT_SLACK = 40;
// A year line set by a moment, else by its leaf; where neither sets one, the last one stands.
let carry = '';
for (const s of stops) {
  if (s.kind === 'top') continue;
  const own = s.el.getAttribute('data-year') ?? (s.kind === 'moment' ? s.leaf.getAttribute('data-year') : null);
  if (own !== null) carry = own;
  s.year = carry;
}
// The first moment of each scene, for Right and Left.
const firstOfScene = new Set(stops.filter((s, i) => s.kind === 'moment' && stops[i - 1]?.leaf !== s.leaf).map((s) => s));

// How much of a pinned stage is on screen: the opening's reaches above the screen once pinned.
const shown = (stage) => stage.offsetHeight + Math.min(0, parseFloat(getComputedStyle(stage).top) || 0);

// Where the document is scrolled to when a stop is the one being read.
function placeOf(s) {
  if (s.kind === 'top') return 0;
  const r = s.el.getBoundingClientRect(), y = r.top + scrollY;
  let at;
  if (s.kind === 'moment') at = s.stage ? y - shown(s.stage) : y - innerHeight * TEXT_AT;
  else if (s.kind === 'hinge') { const p = s.probe.getBoundingClientRect(); at = p.top + scrollY + p.height / 2 - innerHeight / 2; }
  else at = y;
  return Math.max(0, Math.min(at, root.scrollHeight - innerHeight));
}

// The stop being read now.
function activeIndex() {
  if (innerHeight + scrollY >= root.scrollHeight - 8) return stops.length - 1;
  let a = 0;
  for (let i = 1; i < stops.length; i++) {
    const s = stops[i];
    // A leaf wholly above the screen holds stops already passed, one far below holds none yet: its own box says so,
    // without laying out what is inside it (leaves off screen are skipped by content-visibility, site.css).
    const lr = s.leaf.getBoundingClientRect();
    if (lr.bottom < 0) { a = i; continue; }
    if (lr.top > innerHeight * 1.5) break;
    const t = s.probe.getBoundingClientRect().top;
    if (t > innerHeight * 1.5) break;
    let line;
    if (s.kind === 'moment') { const h = s.stage ? shown(s.stage) : 0; line = s.stage ? h + (innerHeight - h) * 0.3 : innerHeight * TEXT_AT + TEXT_SLACK; }
    else if (s.kind === 'mark') line = innerHeight * 0.45;
    else line = innerHeight * 0.5;
    if (t <= line) a = i;
  }
  return a;
}

// The colours of the leaf being read, for everything that sits over the page: it takes its ink from the paper under it.
function paint(leaf) {
  if (!leaf) return;
  const cs = getComputedStyle(leaf);
  for (const k of ['--ink', '--chalk', '--paper', '--paper-tile']) root.style.setProperty(`--ui${k.slice(1)}`, cs.getPropertyValue(k));
}

const reached = new Set(local.get('dimmi:reached') ?? []);
const marked = new Set(session.get('dimmi:marked') ?? []);
let current = -1, labelTimer = 0;

function setRail(s) {
  if (!rail) return;
  for (const li of rail.querySelectorAll('.rail-part')) {
    li.classList.toggle('open', li.dataset.part === s.part);
    li.classList.toggle('read', reached.has(li.dataset.part));
  }
  rail.querySelectorAll('.tick.on, .rail-scene.current').forEach((el) => el.classList.remove('on', 'current'));
  const tick = s.kind === 'moment' ? rail.querySelector(`.tick[data-m="${s.el.id}"]:not(.scene-tick)`) : null;
  if (tick) {
    tick.classList.add('on');
    tick.closest('.rail-scene').classList.add('current');
  }
  // The scene's name beside its tick, for 2 seconds after each move.
  const name = s.kind === 'moment' ? s.leaf.dataset.name : '';
  if (label) {
    label.textContent = name ?? '';
    if (tick && name) {
      label.style.top = `${tick.getBoundingClientRect().top - rail.getBoundingClientRect().top + tick.offsetHeight / 2}px`;
      // Not where it would print over the stage's "whole sheet" and "mirror" (task 24: the Arundel pages at 1440).
      const lr = label.getBoundingClientRect();
      const clash = [...document.querySelectorAll('.stage.near .stage-tools')].some((t) => {
        const r = t.getBoundingClientRect();
        return r.width && r.left < lr.right + 12 && r.right > lr.left - 12 && r.top < lr.bottom + 6 && r.bottom > lr.top - 6;
      });
      label.classList.toggle('shown', !clash);
      clearTimeout(labelTimer);
      labelTimer = setTimeout(() => label.classList.remove('shown'), 2000);
    } else label.classList.remove('shown');
  }
}

// The corner mark on phones: the numeral, and the ring filled as far as the reader has come through the chapter.
function setCorner(s, i) {
  if (!corner) return;
  const li = rail?.querySelector(`.rail-part[data-part="${s.part}"]`);
  corner.querySelector('.corner-num').textContent = li?.querySelector('.rail-num')?.textContent.replace(/\.\s*$/, '') ?? '';
  const mine = stops.filter((x) => x.part === s.part);
  const k = mine.indexOf(stops[i]);
  const f = s.part === 'opening' || mine.length < 2 ? 0 : k / (mine.length - 1);
  corner.querySelector('.done').style.strokeDashoffset = String(1 - f);
  if (contents) contents.querySelectorAll('[data-part]').forEach((li2) => li2.classList.toggle('open', li2.dataset.part === s.part));
}

// The first time in a visit that a chapter's mark is reached, its compass circle is drawn on the leaf and on the rail.
function compass(s) {
  if (s.part === 'opening' || marked.has(s.part)) return;
  marked.add(s.part);
  session.set('dimmi:marked', [...marked]);
  if (still) return;
  const mark = document.querySelector(`#${CSS.escape(s.part)} .leaf-mark`);
  const li = rail?.querySelector(`.rail-part[data-part="${s.part}"]`);
  for (const el of [mark, li]) if (el) { el.classList.remove('drawing'); void el.offsetWidth; el.classList.add('drawing'); }
}

function setYear(text) {
  if (!yearEl || yearEl.textContent === text) return;
  yearEl.textContent = text;
}

// The reading mark: the last moment of a chapter the reader reached.
function remember(s) {
  if (s.kind !== 'moment' || s.part === 'opening') return;
  local.set('dimmi:place', { url: pathOf(s.part) + '#' + s.el.id, name: s.leaf.dataset.name ?? '' });
}

let pushing = false;
function follow() {
  const i = activeIndex();
  if (i === current) return;
  current = i;
  const s = stops[i];
  const url = pathOf(s.part) + (s.kind === 'moment' ? `#${s.el.id}` : '');
  if (here() !== url && !opening) history.replaceState(history.state, '', url);
  if (titles[s.part]) document.title = titles[s.part];
  if (s.part !== 'opening' && !reached.has(s.part) && s.part !== undefined) { reached.add(s.part); local.set('dimmi:reached', [...reached]); }
  if (s.kind === 'mark') compass(s);
  paint(s.leaf);
  setRail(s);
  setCorner(s, i);
  setYear(s.year ?? '');
  remember(s);
  if (i > 0) root.classList.remove('carry-on');
}

// The top line keeps out of the way of text: over a text leaf whose words reach the top of the screen it fades, over a
// sheet or bare paper it stays.
function clearTop() {
  if (!top) return;
  // The line itself and a strip just under it: words passing close beneath it collide as much as words behind it.
  // Points every tenth of the width: a short line at the column's start (a deep passage's link) fell between four.
  let hidden = false;
  const xs = [24, ...Array.from({ length: 9 }, (_, k) => innerWidth * (k + 1) / 10)];
  for (const y of [top.offsetHeight / 2 + 4, top.offsetHeight + 14]) {
    for (const x of xs) {
      const under = document.elementsFromPoint(x, y).find((el) => !el.closest('.top, .rail, .corner, .hint, .carry'));
      if (under?.closest('.col') && !under.closest('.stage') && under.closest('p, h2, h3, li, blockquote, summary, footer, .question, .heading')) { hidden = true; break; }
    }
    if (hidden) break;
  }
  top.classList.toggle('under', hidden);
}

// The opening runs before the address is touched: while it is still in its first screen, the address stays as it was.
let opening = scrollY < 2 && !location.hash && (location.pathname === '/' || location.pathname === '');
let queued = false;
const frame = () => { queued = false; if (scrollY > 2) opening = false; follow(); clearTop(); };
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(frame); } }, { passive: true });
addEventListener('resize', () => { current = -1; frame(); });
addEventListener('load', () => { current = -1; frame(); });

// Moving: smoothly over a short way, at once over a long one. The reader's own wheel or touch takes over.
let anim = 0, aim = null;
function scrollToY(y) {
  cancelAnimationFrame(anim);
  anim = 0;
  const from = scrollY, d = y - from;
  if (still || Math.abs(d) > innerHeight * 2.5 || Math.abs(d) < 1) { aim = null; scrollTo(0, y); return; }
  aim = y;
  const t0 = performance.now();
  const step = (now) => {
    const k = Math.min(1, (now - t0) / 500);
    scrollTo(0, from + d * ease(k));
    if (k < 1) anim = requestAnimationFrame(step); else { anim = 0; aim = null; }
  };
  anim = requestAnimationFrame(step);
}
for (const type of ['wheel', 'touchstart']) addEventListener(type, () => { if (anim) { cancelAnimationFrame(anim); anim = 0; aim = null; } }, { passive: true });

const go = (s, push = false) => {
  if (!s) return;
  if (push) history.pushState(null, '', pathOf(s.part) + (s.kind === 'moment' ? `#${s.el.id}` : ''));
  opening = false;
  scrollToY(placeOf(s));
};
const from = () => (aim ?? scrollY);
// A stop less than 60px from where the reader is would look like a key that did nothing: the next one is taken.
const STEP = 60;
const next = (list = stops) => list.find((s) => placeOf(s) > from() + STEP) ?? (list === stops ? stops.find((s) => placeOf(s) > from() + 4) : null);
const prev = (list = stops) => [...list].reverse().find((s) => placeOf(s) < from() - STEP) ?? (from() > 4 ? stops[0] : null);
const scenes = () => stops.filter((s) => s.kind !== 'moment' || firstOfScene.has(s));
const partStop = (slug) => (slug === 'opening' ? stops[0] : stops.find((s) => s.part === slug && s.kind === 'mark'));

// Links to a part of the book, or to a moment in it, move within the document.
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]');
  if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin) return;
  const slug = url.pathname === '/' ? 'opening' : url.pathname.replace(/^\/|\/$/g, '');
  if (!parts.some((p) => p.dataset.part === slug)) return;
  const id = decodeURIComponent(url.hash.slice(1));
  const target = id ? stops.find((s) => s.el?.id === id) : partStop(slug);
  if (!target) return;
  e.preventDefault();
  closeContents(false);
  go(target, true);
});

// The contents leaf on phones: opened by the corner mark, closed by Escape, a tap outside it, or a swipe down.
function openContents() {
  if (!contents) return;
  contents.hidden = false;
  corner.setAttribute('aria-expanded', 'true');
  requestAnimationFrame(() => contents.classList.add('up'));
  (contents.querySelector('[data-part].open > a') ?? contents.querySelector('a'))?.focus({ preventScroll: true });
}
function closeContents(focus = true) {
  if (!contents || contents.hidden) return;
  contents.classList.remove('up');
  corner.setAttribute('aria-expanded', 'false');
  const done = () => { contents.hidden = true; };
  if (still) done(); else setTimeout(done, 300);
  if (focus) corner.focus({ preventScroll: true });
}
corner?.addEventListener('click', () => (contents.hidden ? openContents() : closeContents()));
contents?.addEventListener('click', (e) => { if (!e.target.closest('.contents-leaf')) closeContents(); });
let touchY = null;
contents?.addEventListener('touchstart', (e) => { touchY = e.touches[0].clientY; }, { passive: true });
contents?.addEventListener('touchend', (e) => {
  const leaf = contents.querySelector('.contents-leaf');
  if (touchY !== null && e.changedTouches[0].clientY - touchY > 80 && leaf.scrollTop <= 0) closeContents();
  touchY = null;
}, { passive: true });

addEventListener('keydown', (e) => {
  if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.target;
  if (t.closest?.('input, textarea, select, [contenteditable="true"]')) return;
  if (contents && !contents.hidden) { if (e.key === 'Escape') { e.preventDefault(); closeContents(); } return; }
  // Space and Enter on a button, a link or a passage's summary keep their own meaning.
  if ((e.key === ' ' || e.key === 'Enter') && t.closest?.('button, a[href], summary')) return;
  let s;
  switch (e.key) {
    case 'ArrowDown': case 'PageDown': case 'j': case 'J': s = next(); break;
    case ' ': s = e.shiftKey ? prev() : next(); break;
    case 'ArrowUp': case 'PageUp': case 'k': case 'K': s = prev(); break;
    case 'ArrowRight': s = next(scenes()); break;
    case 'ArrowLeft': s = prev(scenes()); break;
    case 'Home': case 'End': {
      const part = stops[Math.max(0, current)].part, mine = stops.filter((x) => x.part === part);
      s = e.key === 'Home' ? mine[0] : mine[mine.length - 1];
      break;
    }
    case '0': case '1': case '2': case '3': case '4': case '5': case '6': case '7': {
      const p = parts[Number(e.key)];
      if (p) { e.preventDefault(); go(partStop(p.dataset.part), true); }
      return;
    }
    case 'Escape': return;
    default: return;
  }
  e.preventDefault();
  if (s) go(s);
});

// Deep passages (docs/nine/04-interface.md, "Deep passages"). "Close" at the end shuts the passage and keeps its
// opening line where it was on screen, so the reader is not thrown down the page. An open passage shows on the rail as a
// longer, hollow tick.
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.deep-close-btn');
  if (!btn) return;
  const d = btn.closest('details'), summary = d.querySelector('summary');
  d.open = false;
  const r = summary.getBoundingClientRect();
  if (r.top < 0 || r.top > innerHeight) scrollTo(0, scrollY + r.top - innerHeight * 0.3);
  summary.focus({ preventScroll: true });
});
document.addEventListener('toggle', (e) => {
  const d = e.target;
  if (!(d instanceof HTMLDetailsElement)) return;
  const m = d.closest('.moment');
  const tick = m && rail?.querySelector(`.tick[data-m="${m.id}"]:not(.scene-tick)`);
  if (tick) tick.classList.toggle('deep', !!m.querySelector('details[open]'));
}, true);

// On a return to the opening, one line offers the place the reader last reached.
const place = local.get('dimmi:place');
// Two places hold it: on the sheet under the phrase (wide screens), and on the paper under the phrase (phones).
const carryEls = [...document.querySelectorAll('.carry')];
if (carryEls.length && place?.url && opening) {
  const name = (place.name || 'where you were').replace(/^(The|A|An) /, (w) => w.toLowerCase());
  for (const el of carryEls) {
    const a = el.querySelector('a');
    a.href = place.url;
    a.textContent = `Carry on from ${name}`;
    el.hidden = false;
  }
  root.classList.add('carry-on');
}

frame();
// For tests: the stops and where each is read from.
window.__rail = { stops, placeOf, activeIndex };
