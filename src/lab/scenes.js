// What the fluid can be asked to show. Every scene works in CSS pixels and has the same four methods:
// size(w, h), set(message), tick(steps) and draw(ctx).
import { Flow } from './flow.js';
import { Strands } from './strands.js';
import { Valve, HINGE } from './valve.js';

const INK = '#0d1a22', WHITE = '#f5f9f8';
const PENS = [
  { color: 'rgba(13,26,34,.8)', width: 0.7 },
  { color: 'rgba(13,26,34,.88)', width: 1.15 },
  { color: INK, width: 1.8 },
  { color: WHITE, width: 1.7 },
];
const LEAD = 14; // cells of stream before it reaches the picture
const PAD = 10; // rows of stream above and below the picture, so that its edges never run dry

function inside(shape, x, y) {
  if (shape.r != null && shape.x2 == null) return Math.hypot(x - shape.x, y - shape.y) < shape.r;
  if (shape.x2 != null) { // a bar
    const dx = shape.x2 - shape.x, dy = shape.y2 - shape.y;
    const t = Math.min(1, Math.max(0, ((x - shape.x) * dx + (y - shape.y) * dy) / (dx * dx + dy * dy || 1)));
    return Math.hypot(x - shape.x - t * dx, y - shape.y - t * dy) < shape.r;
  }
  let hit = false; // a polygon
  for (let i = 0, p = shape.poly, j = p.length - 1; i < p.length; j = i++) {
    const [ax, ay] = p[i], [bx, by] = p[j];
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) hit = !hit;
  }
  return hit;
}

// A stream with things standing in it.
export class Stream {
  constructor({ dir = 'auto', cells = 34000, spread = 1.25, ink = false } = {}) {
    this.ink = ink; // draw the things that stand in it
    this.want = dir;
    this.cells = cells;
    this.spread = spread; // cells between one thread and the next
    this.shapes = [];
    this.mask = null;
    this.steps = [2, 5];
  }

  size(w, h) {
    this.w = w;
    this.h = h;
    this.dir = this.want === 'auto' ? (w < h * 0.85 ? 'down' : 'right') : this.want;
    const along = this.dir === 'right' ? w : h, across = this.dir === 'right' ? h : w;
    this.cs = Math.max(4.5, Math.sqrt((w * h) / this.cells));
    const nx = Math.ceil(along / this.cs) + LEAD + 6, ny = Math.ceil(across / this.cs) + PAD * 2;
    this.flow = new Flow(nx, ny);
    const n = Math.round(ny / this.spread), seeds = [];
    for (let i = 0; i < n; i++) {
      const r = ((i * 7919) % 101) / 101;
      seeds.push({ x: 0.5, y: 0.5 + (i * (ny - 2)) / (n - 1), tone: r < 0.16 ? 3 : r < 0.5 ? 0 : r < 0.82 ? 1 : 2 });
    }
    this.threads = new Strands(this.flow, seeds, { gap: 1.4, max: 900, loose: Math.round(this.cells / 60) });
    this.threads.lay();
    this.stand();
  }

  place = (x, y, out) => {
    const a = (x - 0.5 - LEAD) * this.cs, b = (y + 0.5 - PAD) * this.cs;
    if (this.dir === 'right') { out[0] = a; out[1] = b; }
    else if (this.dir === 'down') { out[0] = b; out[1] = a; }
    else { out[0] = b; out[1] = this.h - a; }
  };

  stand() {
    if (!this.flow) return;
    const p = [0, 0], { mask, shapes } = this;
    this.flow.setSolid((x, y) => {
      if (x < 4) return false;
      this.place(x, y, p);
      if (mask) {
        const i = Math.floor(p[0] * mask.k), j = Math.floor(p[1] * mask.k);
        if (i >= 0 && j >= 0 && i < mask.w && j < mask.h && mask.data[j * mask.w + i] > 110) return true;
      }
      return shapes.some((s) => inside(s, p[0], p[1]));
    });
  }

  set(m) {
    if (m.steps) this.steps = m.steps;
    if (m.canopy) this.canopy = m.canopy;
    if (m.mask) this.mask = m.mask;
    if (m.shapes) this.shapes = m.shapes;
    if (m.mask || m.shapes) this.stand();
  }

  tick(n) {
    for (let i = 0; i < n; i++) this.flow.step();
    this.threads.move(n);
  }

  draw(ctx) {
    this.threads.draw(ctx, PENS, this.place);
    if (this.canopy) this.tent(ctx);
    if (!this.ink) return;
    ctx.fillStyle = ctx.strokeStyle = INK;
    ctx.lineCap = 'round';
    for (const s of this.shapes) {
      if (s.x2 != null) { ctx.lineWidth = s.r * 2; ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x2, s.y2); ctx.stroke(); }
    }
  }
}

// The valve at the mouth of the aorta, with grass seed in the stream.
export class Heart {
  constructor() {
    this.steps = [8, 30];
    this.still = 60;
    this.valve = new Valve();
    this.seeds = Array.from({ length: 620 }, () => this.sow({}, true));
    this.clock = 0;
    this.alone = true; // it beats by itself until someone takes over
  }

  sow(s, anywhere) {
    const { flow, nx, cy } = this.valve;
    for (let k = 0; k < 40; k++) {
      s.x = anywhere ? 1 + Math.random() * (nx - 3) : 1 + Math.random() * 3;
      s.y = cy + (Math.random() - 0.5) * (anywhere ? 60 : 25);
      if (!flow.solid[Math.round(s.y) * nx + Math.round(s.x)]) break;
    }
    s.trail = [];
    return s;
  }

  size(w, h) {
    this.w = w;
    this.h = h;
    this.up = w < h * 1.1;
    const { nx, ny } = this.valve;
    this.k = this.up ? Math.max(h / (nx - 3), (w * 0.94) / ny) : Math.max(w / (nx - 3), h / ny);
  }

  place(x, y) {
    const { k, w, h, valve } = this;
    return this.up ? [w / 2 + (y - valve.cy) * k, h - (x - 1) * k] : [(x - 1) * k, h / 2 + (y - valve.cy) * k];
  }

  set(m) {
    if (!('squeeze' in m)) return;
    if (this.alone) this.valve.squeeze(false); // so that the first press counts as a new one, even in mid-beat
    this.alone = false;
    this.valve.squeeze(m.squeeze);
    this.clock = 0;
  }

  tick(n) {
    const { valve } = this;
    this.clock += n;
    if (!this.alone && !valve.held && this.clock > 14000) { this.alone = true; this.clock = 0; }
    if (this.alone) valve.squeeze(this.clock % 5600 < 1900);
    valve.step(n);
    const v = [0, 0], { flow, nx, ny } = valve;
    for (const s of this.seeds) {
      for (let i = 0; i < n; i += 10) {
        flow.sample(s.x, s.y, v);
        s.x += v[0] * 10;
        s.y += v[1] * 10;
      }
      s.trail.push(s.x, s.y);
      const far = Math.hypot(s.x - s.trail[0], s.y - s.trail[1]);
      if (s.trail.length > 32 || far > 11) s.trail.splice(0, far > 15 ? 4 : 2);
      const c = Math.round(s.y) * nx + Math.round(s.x);
      if (s.x > nx - 3) this.sow(s, false);
      else if (s.x < 0.6 || s.y < 1 || s.y > ny - 2 || flow.solid[c]) this.sow(s, s.x > HINGE || Math.random() < 0.3);
    }
  }

  draw(ctx) {
    const { valve, k } = this, line = (pts) => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(...this.place(x, y)) : ctx.moveTo(...this.place(x, y)))); };
    ctx.lineCap = ctx.lineJoin = 'round';
    for (const side of [-1, 1]) {
      // the wall, hatched as he hatched it
      const edge = [];
      for (let x = -2; x < valve.nx; x += 0.5) edge.push([x, valve.cy + side * (valve.wall(x) + 0.5)]);
      ctx.strokeStyle = INK;
      ctx.lineWidth = Math.max(2.5, k * 0.42);
      line(edge);
      ctx.stroke();
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      for (let i = 4; i < edge.length; i += 2) {
        const [x, y] = edge[i], len = 2.6 + 1.5 * Math.sin(i * 1.7) * Math.sin(i * 0.31);
        ctx.moveTo(...this.place(x, y));
        ctx.lineTo(...this.place(x + len * 0.9, y + side * len));
      }
      ctx.stroke();
    }
    ctx.strokeStyle = WHITE;
    ctx.lineWidth = Math.max(1.3, k * 0.17);
    ctx.beginPath();
    for (const s of this.seeds) {
      const tr = s.trail;
      if (!tr.length) continue;
      ctx.moveTo(...this.place(tr[0], tr[1]));
      for (let i = 2; i < tr.length; i += 2) ctx.lineTo(...this.place(tr[i], tr[i + 1]));
      ctx.lineTo(...this.place(s.x + 0.12, s.y));
    }
    ctx.stroke();
    ctx.strokeStyle = INK;
    for (const side of [-1, 1]) {
      ctx.lineWidth = k * 1.05;
      line(Array.from({ length: 21 }, (_, i) => { const [x, y] = valve.leaf(i / 20); return [x, valve.cy + side * y]; }));
      ctx.stroke();
    }
  }
}

// Leonardo's tent: four sides of linen on a square frame, with a pole down the middle.
Stream.prototype.tent = function (ctx) {
  const { x, top, base, half, scale } = this.canopy, dip = half * 0.16;
  const corner = [[x - half, base], [x - half * 0.18, base + dip], [x + half, base], [x + half * 0.18, base - dip]];
  const line = (...p) => { ctx.beginPath(); p.forEach((q, i) => (i ? ctx.lineTo(...q) : ctx.moveTo(...q))); ctx.stroke(); };
  ctx.strokeStyle = INK;
  ctx.lineJoin = ctx.lineCap = 'round';
  ctx.lineWidth = 0.9;
  // the shaded side, hatched downwards from left to right, as a left-handed man hatches
  for (let i = 1; i < 26; i++) {
    const t = i / 26, a = [x + (corner[1][0] - x) * t, top + (corner[1][1] - top) * t], b = [x + half * t, top + (base - top) * t];
    line(a, [a[0] + (b[0] - a[0]) * 0.42, a[1] + (b[1] - a[1]) * 0.42 + half * 0.05 * t]);
  }
  ctx.lineWidth = Math.max(2.2, scale * 0.07);
  line([x, top], corner[0], corner[1], corner[2], [x, top], corner[1]);
  ctx.lineWidth = Math.max(1.6, scale * 0.05);
  line([x, base], [x, base + scale * 0.75]);
  ctx.lineWidth = 0.9;
  for (const c of [corner[0], corner[1], corner[2]]) line(c, [x, base + scale * 0.75]);
};

export const scenes = { stream: (o) => new Stream(o), heart: () => new Heart() };
