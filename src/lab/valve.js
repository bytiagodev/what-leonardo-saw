// A slice through the valve at the mouth of the aorta: a pipe, two flaps on hinges, and the bulge behind
// each flap. The heart pumps in beats. Nothing here is told to close the flaps: they swing on the
// difference in pressure between their two faces, which the fluid works out.
import { Flow } from './flow.js';

export const HALF = 13; // half the width of the pipe, in cells
export const HINGE = 28; // where the flaps are fixed
export const LEAF = 17; // their length
export const DEEPEST = 18; // how far the wall can stand back behind them

const DAMP = 0.985, GAIN = 0.0042; // how heavy the flaps are, and how hard the pressure pushes them
const PUSH = 0.085, DRAW = -0.03; // how fast the heart sends blood out, and draws it back
const REST = 0.97; // the pressure in a resting heart, a little under the vessel's, so that the flaps stay shut
const LEAST = 420; // steps that the shortest squeeze lasts: enough to open the flaps

export class Valve {
  constructor({ depth = 11 } = {}) {
    this.nx = 136;
    this.ny = 2 * (HALF + DEEPEST) + 9;
    this.cy = (this.ny - 1) / 2;
    this.depth = depth;
    this.flow = new Flow(this.nx, this.ny, { u0: 0, viscosity: 0.008, walls: true });
    this.open = 0; // 0 shut, 1 flat against the stream
    this.speed = 0;
    this.held = false; // is the heart being squeezed?
    this.due = 0; // steps still owed to a short squeeze
    this.inside = 1; // the pressure in the heart, smoothed
    this.flow.inflow = () => this.drive;
    this.drive = 0;
    this.set();
  }

  // Half the width of the vessel at x.
  wall(x) {
    const out = HALF + 5;
    if (x < HINGE) return HALF;
    const s = (x - HINGE) / 36;
    if (s < 1) return Math.max(HALF, out + this.depth * Math.pow(Math.sin(Math.PI * Math.pow(s, 0.72)), 0.8) - 5 * (1 - s));
    return out;
  }

  // A flap from hinge to tip, on the lower side. t runs from 0 to 1.
  leaf(t, open = this.open) {
    const a = 1.12 * (1 - open) + 0.02 * open; // angle from the stream
    const sag = 2.6 * (1 - open) + 0.6 * open;
    const x = HINGE + t * LEAF * Math.cos(a) + sag * Math.sin(Math.PI * t) * Math.sin(a);
    const y = HALF - t * LEAF * Math.sin(a) + sag * Math.sin(Math.PI * t) * Math.cos(a) * 0.4;
    return [x, Math.max(0.35, y)];
  }

  set() {
    const { nx, ny, cy } = this;
    const m = new Uint8Array(nx * ny);
    for (let i = 0; i <= 60; i++) {
      const [x, y] = this.leaf(i / 60);
      for (const s of [-1, 1]) {
        const X = x, Y = cy + s * y;
        for (let b = Math.floor(Y - 0.9); b <= Y + 0.9; b++) for (let a = Math.floor(X - 0.9); a <= X + 0.9; a++)
          if (a >= 0 && b >= 0 && a < nx && b < ny && Math.hypot(a - X, b - Y) < 1) m[b * nx + a] = 1;
      }
    }
    this.flow.setSolid((x, y) => m[y * nx + x] || Math.abs(y - cy) > this.wall(x));
    this.setAt = this.open;
  }

  squeeze(on) {
    if (on && !this.held) this.due = LEAST;
    this.held = on;
  }

  // While it is squeezed the heart pushes. Let go, and it draws back until the flaps are shut. Then it
  // settles at its resting pressure: if it went on drawing, the vacuum would hold the flaps shut against
  // the next squeeze.
  pump() {
    const { flow, nx, cy } = this;
    this.inside += (flow.rho[Math.round(cy) * nx + 12] - this.inside) * 0.02;
    let want, haste;
    if (this.held || this.due > 0) { want = PUSH; haste = 0.0035; }
    else if (this.open > 0.05 || this.drive > -DRAW) { want = DRAW; haste = 0.01; }
    else { want = Math.max(DRAW, Math.min(-DRAW, (REST - this.inside) * 0.1)); haste = 0.015; }
    if (this.due > 0) this.due--;
    this.drive += (want - this.drive) * haste;
  }

  pressure() {
    // Outward push on the flap: the stream's side minus the bulge's side, at points along it.
    const { flow, cy, nx } = this;
    let push = 0, n = 0;
    for (const t of [0.35, 0.5, 0.65, 0.8, 0.95]) {
      const [x, y] = this.leaf(t), [x2, y2] = this.leaf(Math.min(1, t + 0.05)), [x1, y1] = this.leaf(t - 0.05);
      const l = Math.hypot(x2 - x1, y2 - y1) || 1, px = -(y2 - y1) / l, py = (x2 - x1) / l; // towards the wall
      for (const s of [-1, 1]) {
        const at = (k) => { const X = Math.round(x + px * k), Y = Math.round(cy + s * (y + py * k)); const c = Y * nx + X; return flow.solid[c] ? null : flow.rho[c]; };
        const inner = at(-3) ?? at(-2.2), outer = at(3) ?? at(2.4) ?? at(1.8);
        if (inner == null || outer == null) continue;
        push += (inner - outer) * t;
        n++;
      }
    }
    return n ? push / n : 0;
  }

  step(n = 1) {
    for (let i = 0; i < n; i++) {
      this.pump();
      this.flow.step();
      const p = this.pressure();
      this.push = (this.push ?? 0) * 0.98 + p * 0.02;
      this.speed = this.speed * DAMP + this.push * GAIN;
      this.open += this.speed;
      if (this.open < 0) { this.open = 0; this.speed = 0; }
      if (this.open > 1) { this.open = 1; this.speed = 0; }
      if (Math.abs(this.open - this.setAt) > 0.035) this.set();
    }
  }
}
