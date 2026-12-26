import test from 'node:test';
import assert from 'node:assert/strict';
import { Flow } from '../src/lab/flow.js';
import { Valve } from '../src/lab/valve.js';
import { fall } from '../src/lab/fall.js';
import { grow, cut } from '../src/lab/tree.js';
import { drive, drawn, mended } from '../src/lab/car.js';

test('a post in the stream sheds eddies and the flow stays finite', () => {
  const f = new Flow(160, 80);
  f.setSolid((x, y) => Math.hypot(x - 40, y - 41) < 7);
  let up = 0, down = 0;
  for (let i = 0; i < 5000; i++) {
    f.step();
    const v = f.uy[40 * 160 + 75];
    assert.ok(Number.isFinite(v));
    if (i > 2500) { up = Math.max(up, v); down = Math.min(down, v); }
  }
  assert.ok(up > 0.005 && down < -0.005, `the wake should swing both ways: ${up} ${down}`);
});

test('the flaps open when the heart squeezes and shut when it lets go', () => {
  const v = new Valve();
  for (let beat = 0; beat < 2; beat++) {
    let widest = 0;
    v.held = true;
    for (let i = 0; i < 1900; i++) { v.step(); widest = Math.max(widest, v.open); }
    v.held = false;
    let shut = false;
    for (let i = 0; i < 3700; i++) { v.step(); if (widest > 0.5 && v.open < 0.05) shut = true; }
    assert.ok(widest > 0.9, `opens: ${widest}`);
    assert.ok(shut && v.open < 0.05, `shuts and stays shut: ${v.open}`);
  }
});

// Steps held, steps at rest, and how many times over. A fast machine takes 1800 steps a second, a slow one 480.
for (const [name, hold, rest, beats] of [
  ['quick presses', 540, 540, 8],
  ['taps', 60, 1200, 5],
  ['presses with a short rest', 1080, 900, 5],
  ['long holds', 9000, 900, 2],
]) {
  test(`every squeeze opens the flaps, and they stay open until it ends: ${name}`, () => {
    const v = new Valve();
    for (let beat = 1; beat <= beats; beat++) {
      let widest = 0, least = 1, shut = false;
      v.squeeze(true);
      for (let i = 0; i < hold; i++) {
        v.step();
        widest = Math.max(widest, v.open);
        if (i > 700) least = Math.min(least, v.open);
      }
      v.squeeze(false);
      for (let i = 0; i < rest; i++) {
        v.step();
        widest = Math.max(widest, v.open);
        if (widest > 0.5 && v.open < 0.05) shut = true;
        else if (shut) assert.ok(v.open < 0.2, `beat ${beat} opens again by itself: ${v.open}`);
      }
      assert.ok(widest > 0.5, `beat ${beat} opens: ${widest}`);
      assert.ok(least > 0.3, `beat ${beat} stays open while held: ${least}`);
      assert.ok(shut, `beat ${beat} shuts`);
    }
  });
}

test('the flow turns back in the bulge while the heart squeezes', () => {
  const v = new Valve();
  v.held = true;
  let back = 0;
  for (let i = 0; i < 1900; i++) {
    v.step();
    for (let y = 1; y < v.cy - 17; y++) for (let x = 45; x < 60; x++) back = Math.min(back, v.flow.ux[y * v.nx + x]);
  }
  assert.ok(back < -0.01, `reverse flow by the wall: ${back}`);
});

test('twelve braccia of linen bring a man down at about eight metres a second', () => {
  const f = fall(12);
  assert.ok(Math.abs(f.side - 7) < 0.01);
  assert.ok(f.speed > 7.5 && f.speed < 8.5, String(f.speed));
  assert.ok(f.drop > 3 && f.drop < 3.6, String(f.drop));
  assert.ok(fall(4).speed > fall(8).speed);
});

test('cut anywhere, the branches add up to the trunk, unless the rule is broken', () => {
  for (let seed = 1; seed < 40; seed++) {
    const t = grow(seed);
    for (const at of [0, 0.2, 0.5, 0.8, 0.999]) {
      const sum = cut(t, at * t.reach).reduce((a, c) => a + c.area, 0);
      assert.ok(Math.abs(sum - 1) < 1e-9, `tree ${seed} at ${at}: ${sum}`);
    }
    assert.ok(cut(t, 0.9 * t.reach, 0.8).reduce((a, c) => a + c.area, 0) < 0.8);
  }
});

test('the car as drawn goes nowhere, and with one gear moved it rolls forwards', () => {
  assert.equal(drive(drawn, 1), 0);
  assert.ok(drive(mended, 1) > 0);
});

test('a stream half blocked near its mouth, as the title blocks it on a phone, never blows up', () => {
  const lines = [[25, 42], [44, 60], [62, 78], [108, 130], [160, 192]];
  const f = new Flow(95, 205);
  f.setSolid((x, y) => x >= 4 && x < 86 && lines.some(([a, b]) => y >= a && y < b));
  for (let i = 0; i < 6000; i++) f.step();
  let thin = 9, thick = 0;
  for (let c = 0; c < f.rho.length; c++) if (!f.solid[c]) { thin = Math.min(thin, f.rho[c]); thick = Math.max(thick, f.rho[c]); }
  assert.ok(thin > 0.6 && thick < 1.4, `density from ${thin} to ${thick}`);
});
