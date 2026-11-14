// Unit tests for the stage's view calculation. Run: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { viewFor, capFor, union, CAP } from '../src/scripts/view.js';

const near = (a, b, msg) => assert.ok(Math.abs(a - b) < 1e-6, `${msg}: ${a} is not ${b}`);
const onScreen = (v, X, Y) => ({ x: v.tx + X * v.s, y: v.ty + Y * v.s });

// The armoured vehicle: scan 2500 x 1794, main window 140, 125, 2100, 1470. A 1440 x 558 stage.
const stage = { w: 1440, h: 558 };
const main = { x: 140, y: 125, w: 2100, h: 1470 };

test('the whole window covers the stage and its edges stay outside it', () => {
  const v = viewFor(stage, main, main);
  near(v.s, Math.max(1440 / 2100, 558 / 1470), 'scale is the cover scale');
  const tl = onScreen(v, main.x, main.y), br = onScreen(v, main.x + main.w, main.y + main.h);
  assert.ok(tl.x <= 1e-6 && tl.y <= 1e-6, 'top left of the window is at or beyond the stage corner');
  assert.ok(br.x >= 1440 - 1e-6 && br.y >= 558 - 1e-6, 'bottom right of the window is at or beyond the stage corner');
});

test('a rectangle in the middle fits above the dissolve', () => {
  const r = { x: 1060, y: 900, w: 960, h: 520 };
  const v = viewFor(stage, main, r);
  const a = onScreen(v, r.x, r.y), b = onScreen(v, r.x + r.w, r.y + r.h);
  assert.ok(a.x >= -1e-6 && b.x <= 1440 + 1e-6 && a.y >= -1e-6, 'the rectangle is on the stage');
  assert.ok(b.y <= 558 * 0.86 + 1e-6, 'its foot is above the dissolve');
});

test('the cap: a tiny rectangle is never shown above 1.5 times native', () => {
  const v = viewFor(stage, main, { x: 500, y: 1200, w: 40, h: 30 });
  near(v.s, CAP, 'scale stops at the cap');
});

test('the cap from the file: a 1200 pixel file of a 2100 pixel window', () => {
  const cap = capFor(1200, 2100);
  near(cap, (1.5 * 1200) / 2100, 'cap scales with the file');
  const v = viewFor(stage, main, { x: 500, y: 1200, w: 40, h: 30 }, { cap });
  near(v.s, cap, 'scale stops at the file cap');
});

test('the floor: a rectangle larger than the stage still covers it, no paper shows', () => {
  const v = viewFor(stage, main, { x: 140, y: 125, w: 2100, h: 400 });
  assert.ok(v.s >= Math.max(1440 / 2100, 558 / 1470) - 1e-9);
});

for (const [name, r] of Object.entries({
  'top left': { x: 140, y: 125, w: 300, h: 200 },
  'top right': { x: 1940, y: 125, w: 300, h: 200 },
  'bottom left': { x: 140, y: 1395, w: 300, h: 200 },
  'bottom right': { x: 1940, y: 1395, w: 300, h: 200 },
})) {
  test(`the clamp: a rectangle in the ${name} corner keeps the window edges off the stage`, () => {
    const v = viewFor(stage, main, r);
    const tl = onScreen(v, main.x, main.y), br = onScreen(v, main.x + main.w, main.y + main.h);
    assert.ok(tl.x <= 1e-6 && tl.y <= 1e-6 && br.x >= 1440 - 1e-6 && br.y >= 558 - 1e-6, 'no window edge inside the stage');
    const a = onScreen(v, r.x, r.y), b = onScreen(v, r.x + r.w, r.y + r.h);
    assert.ok(a.x >= -1e-6 && b.x <= 1440 + 1e-6 && a.y >= -1e-6 && b.y <= 558 + 1e-6, 'the rectangle is still in view');
  });
}

test('a scan smaller than the stage is centred at the cap, with paper round it', () => {
  // The Golden Horn notebook: window 10, 10, 764, 512 on a 1920 x 900 stage. At 1.5 it is 1146 x 768.
  const small = { x: 10, y: 10, w: 764, h: 512 };
  const big = { w: 1920, h: 900 };
  const v = viewFor(big, small, small);
  near(v.s, CAP, 'scale is the cap');
  const tl = onScreen(v, small.x, small.y), br = onScreen(v, small.x + small.w, small.y + small.h);
  near(tl.x, 1920 - br.x, 'centred across');
  near(tl.y, 900 - br.y, 'centred down');
});

test('a painting is shown whole with paper round it, and its edges never come inside when the view moves in', () => {
  // The Mona Lisa: 7854 x 11498 on a 1440 x 558 stage, with a margin round the whole picture.
  const pic = { x: 0, y: 0, w: 7854, h: 11498 };
  const m = 0.06 * 11498;
  const whole = viewFor(stage, pic, { x: -m, y: -m, w: 7854 + 2 * m, h: 11498 + 2 * m }, { cover: false });
  assert.ok(11498 * whole.s < 558 * 0.86, 'the whole picture fits above the dissolve');
  const tl = onScreen(whole, 0, 0), br = onScreen(whole, 7854, 11498);
  near(tl.x, 1440 - br.x, 'centred across');
  const face = viewFor(stage, pic, { x: 2800, y: 1600, w: 1900, h: 2200 }, { cover: false });
  const a = onScreen(face, 0, 0);
  assert.ok(a.x <= 1e-6 || onScreen(face, 7854, 0).x <= 1440, 'no picture edge pulled inside unless the picture is narrower than the stage');
});

test('union holds both rectangles', () => {
  assert.deepEqual(union({ x: 40, y: 800, w: 320, h: 230 }, { x: 140, y: 1820, w: 520, h: 440 }), { x: 40, y: 800, w: 620, h: 1460 });
});
