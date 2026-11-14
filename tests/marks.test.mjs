// Unit tests for chalk mark shapes. Run: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ringPath } from '../src/scripts/marks.js';

const points = (d) => d.replace(/[ML]/g, ' ').trim().split(/\s+/).map(Number).reduce((a, v, i, all) => (i % 2 ? a : [...a, [v, all[i + 1]]]), []);

test('a ring is the same on every load, and different for another id', () => {
  const ring = { cx: 515, cy: 1222, rx: 350, ry: 178, turn: -3 };
  assert.equal(ringPath('gears', ring), ringPath('gears', ring));
  assert.notEqual(ringPath('gears', ring), ringPath('other', ring));
});

test('a ring starts upper left, goes round, and overshoots its start', () => {
  const ring = { cx: 0, cy: 0, rx: 100, ry: 60, turn: 0 };
  const p = points(ringPath('t', ring));
  assert.ok(p[0][0] < 0 && p[0][1] < 0, 'starts at about ten o clock');
  // The second point is clockwise from the first on screen (y down): moving up and to the right.
  assert.ok(p[1][1] < p[0][1], 'goes clockwise');
  const last = p[p.length - 1];
  assert.ok(last[0] > p[0][0], 'ends past its start');
});

test('a ring stays close to its ellipse: within 6% of the radii', () => {
  const ring = { cx: 0, cy: 0, rx: 100, ry: 60, turn: 0 };
  for (const [x, y] of points(ringPath('t', ring))) {
    const r = Math.hypot(x / 100, y / 60);
    assert.ok(r > 0.94 && r < 1.06, `point at ${r.toFixed(3)} of the radius`);
  }
});
