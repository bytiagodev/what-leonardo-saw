import test from 'node:test';
import assert from 'node:assert/strict';
import { scenes } from '../src/lab/scenes.js';

const SIDE = 6; // cells to a side of the squares searched for ink

// The share of open water with no thread in it, away from the edges.
function bare({ flow, threads }) {
  const { nx, ny, solid } = flow, across = Math.ceil(nx / SIDE), down = Math.ceil(ny / SIDE), ink = new Uint8Array(across * down);
  for (const t of [...threads.threads, ...threads.spare]) for (let i = 0; i < t.n; i++) ink[((t.a[i * 2 + 1] / SIDE) | 0) * across + ((t.a[i * 2] / SIDE) | 0)] = 1;
  let open = 0, dry = 0;
  for (let j = 2; j < down - 2; j++) for (let i = 3; i < across - 1; i++) {
    if (solid[(j * SIDE + 3) * nx + i * SIDE + 3]) continue;
    open++;
    if (!ink[j * across + i]) dry++;
  }
  return dry / open;
}

test('threads keep covering the water behind four lines of words on a phone', () => {
  const stream = scenes.stream({ dir: 'right', cells: 14000 });
  stream.size(390, 794);
  const words = [[80, 290], [150, 280], [220, 275], [290, 175]].map(([y, x]) => ({ poly: [[24, y], [x, y], [x, y + 52], [24, y + 52]] }));
  stream.set({ shapes: [...words, { x: 281, y: 667, r: 24 }] });
  let worst = 0;
  for (let i = 1; i <= 800; i++) {
    stream.tick(5);
    if (i % 40 === 0) worst = Math.max(worst, bare(stream));
  }
  assert.ok(worst < 0.06, `${(worst * 100).toFixed(1)}% of the water ran bare`);
});
