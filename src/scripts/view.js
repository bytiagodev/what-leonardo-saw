// The view calculation for the stage (docs/nine/05-engine-stage.md, "The view calculation"). Pure: no DOM.
// Everything is in the scan's ORIGINAL pixels except the stage and the result, which are in CSS pixels.
//
//   viewFor(stage, main, rect, options) -> { s, tx, ty }
//
//   stage: { w, h }            the stage's size on screen
//   main:  { x, y, w, h }      the sheet's window inside its own edges; nothing outside it is ever shown
//   rect:  { x, y, w, h }      what must be fully visible
//   options.cap                the largest scale allowed (default 1.5: never above 1.5 times native)
//   options.fade               share of the stage height taken by the dissolve at its foot (default 0.14):
//                              the rectangle is centred in the stage above it
//
// The screen position of an original pixel (X, Y) is (tx + X * s, ty + Y * s).

export const CAP = 1.5;

export function viewFor(stage, main, rect, { cap = CAP, fade = 0.14, cover: covers = true } = {}) {
  const SW = stage.w, SH = stage.h;
  // 1. The scale at which the rectangle just fits in the stage above the dissolve.
  let s = Math.min(SW / rect.w, (SH * (1 - fade)) / rect.h);
  // 2 and 3. The sheet's window always covers the stage, unless covering it would break the cap: then the sheet
  // is simply smaller than the stage and paper shows round it. The cap always wins. A painting (`cover: false`)
  // need not cover: it is shown whole as a picture with paper round it, and only fills the stage when the view
  // moves in.
  const cover = covers ? Math.max(SW / main.w, SH / main.h) : 0;
  s = Math.min(Math.max(s, cover), cap);
  // 4. Centre the rectangle, vertically in the part of the stage above the dissolve.
  let tx = SW / 2 - (rect.x + rect.w / 2) * s;
  let ty = (SH * (1 - fade)) / 2 - (rect.y + rect.h / 2) * s;
  // 5. Keep the window's edges outside the stage. Where the window is smaller than the stage, centre it.
  tx = clamp1(tx, SW, main.x, main.w, s);
  ty = clamp1(ty, SH, main.y, main.h, s);
  return { s, tx, ty };
}

function clamp1(t, S, m0, mw, s) {
  const size = mw * s;
  if (size <= S) return (S - size) / 2 - m0 * s;
  const lo = S - (m0 + mw) * s; // the window's far edge sits on the stage's far edge
  const hi = -m0 * s;           // the window's near edge sits on the stage's near edge
  return Math.min(hi, Math.max(lo, t));
}

// The largest scale a file of `fileWidth` pixels can be shown at, when it holds the window `mainWidth` wide.
export function capFor(fileWidth, mainWidth, cap = CAP) {
  return Math.min(cap, (cap * fileWidth) / mainWidth);
}

// The smallest rectangle holding both, for the pull-back in the middle of a long move.
export function union(a, b) {
  const x = Math.min(a.x, b.x), y = Math.min(a.y, b.y);
  return { x, y, w: Math.max(a.x + a.w, b.x + b.w) - x, h: Math.max(a.y + a.h, b.y + b.h) - y };
}

// Where the centre of the stage falls on the sheet for a view, in original pixels.
export function centreOf(view, stage) {
  return { x: (stage.w / 2 - view.tx) / view.s, y: (stage.h / 2 - view.ty) / view.s };
}
