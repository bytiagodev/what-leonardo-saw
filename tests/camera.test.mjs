// Unit tests for the camera of a look. Run: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { along, between, fit, lengthOf } from '../src/scripts/camera.js';

const stage = { w: 1440, h: 900 };
const whole = fit(stage, [100, 100, 1800, 1300]), near = fit(stage, [400, 200, 300, 200]);
const stops = [{ view: whole, hold: 0.2, move: 0.6 }, { view: near, hold: 0.3, move: 0.5 }, { view: whole, hold: 0.2 }];

test('a view fits its rectangle and never passes the cap', () => {
  assert.ok(whole.s * 1800 <= 1440.001 && whole.s * 1300 <= 900.001);
  assert.equal(near.s, 1.5);
});

test('the journey starts and ends whole, and rests at each stop', () => {
  const end = lengthOf(stops);
  assert.ok(Math.abs(end - 1.8) < 1e-9);
  for (const u of [-1, 0, 0.1, 0.2, end - 0.19, end, end + 3]) assert.deepEqual(along(stops, u).view, whole);
  assert.deepEqual(along(stops, 0.95).view, near);
});

test('nothing jumps: a small step of scrolling is a small step of the camera', () => {
  let last = along(stops, 0).view;
  for (let u = 0; u <= 1.8; u += 0.005) {
    const v = along(stops, u).view;
    assert.ok(Math.abs(v.s / last.s - 1) < 0.05, `scale at ${u}`);
    assert.ok(Math.hypot(v.x - last.x, v.y - last.y) < 30, `place at ${u}`);
    last = v;
  }
});

test('zooming in keeps one point of the sheet still on screen', () => {
  const at = (v, x) => (x - v.x) * v.s;
  // The still point solves at(whole, x) = at(near, x).
  const x = (near.x * near.s - whole.x * whole.s) / (near.s - whole.s);
  for (const t of [0.2, 0.5, 0.8]) assert.ok(Math.abs(at(between(whole, near, t), x) - at(whole, x)) < 0.01);
});
