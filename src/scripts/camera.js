// The camera of a look: pure, no DOM (tests/camera.test.mjs). Everything is in the scan's pixels except the stage,
// which is in CSS pixels. A view is { s, x, y }: the scale, and the point of the sheet at the middle of the stage.
// The ink lies on the same paper as the page, so a view may reach past the sheet's edges.

export const CAP = 1.5; // never above 1.5 times native

/** The view that fits `rect` [x, y, w, h] in the stage, no larger than the cap. */
export function fit(stage, [x, y, w, h], cap = CAP) {
  return { s: Math.min(stage.w / w, stage.h / h, cap), x: x + w / 2, y: y + h / 2 };
}

const ease = (t) => t * t * t * (t * (t * 6 - 15) + 10);

/** Between two views. The scale changes by equal ratios, and the point kept still is the same all the way. */
export function between(a, b, t) {
  const k = ease(Math.min(1, Math.max(0, t)));
  const s = a.s * (b.s / a.s) ** k;
  const f = Math.abs(b.s / a.s - 1) < 0.02 ? k : (1 / a.s - 1 / s) / (1 / a.s - 1 / b.s);
  return { s, x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f };
}

/**
 * Where the camera is after `u` screens of scrolling. `stops`: [{ view, hold, move }], where `hold` is how long it
 * rests there and `move` how long it takes to reach the next one, both in screens.
 * Returns { view, at }: `at` is the stop (2.4 is on the way from the third to the fourth).
 */
export function along(stops, u) {
  let p = Math.max(0, u);
  for (let i = 0; i < stops.length - 1; i++) {
    const { view, hold, move } = stops[i];
    if (p <= hold) return { view, at: i };
    p -= hold;
    if (p < move) return { view: between(view, stops[i + 1].view, p / move), at: i + p / move };
    p -= move;
  }
  return { view: stops[stops.length - 1].view, at: stops.length - 1 };
}

/** The length of the whole journey, in screens. */
export function lengthOf(stops) {
  return stops.reduce((a, s, i) => a + s.hold + (i < stops.length - 1 ? s.move : 0), 0);
}
