// Threads of ink let go into a flow. Each thread leaves one fixed point and is carried off, so it
// bends round whatever stands in the way and rolls up in the eddies behind it.
// The threads are what Leonardo drew when he drew water.

const v = [0, 0];
const SHORT = 240; // the most points in a spare thread
const BLOCK = 3; // cells to a side, when looking for empty water
const GROW = 40; // how many moves a spare thread takes to be drawn, and to go

export class Strands {
  // seeds: [{ x, y, w, tone }] in cells. gap: the longest step along a thread before it gets a new point.
  constructor(flow, seeds, { gap = 1.5, max = 900, loose = 0 } = {}) {
    this.flow = flow;
    this.gap = gap;
    this.max = max;
    this.threads = seeds.map((s) => ({ ...s, n: 1, a: new Float32Array(max * 2), b: new Float32Array(max * 2) }));
    // Spare threads. Each is laid along the current wherever the water has run empty, and goes after a while.
    this.spare = Array.from({ length: loose }, (_, i) => ({ x: 0, y: 0, tone: [0, 1, 0, 3, 2, 1, 0][i % 7], n: 0, age: 0, left: 0, a: new Float32Array(SHORT * 2), b: new Float32Array(SHORT * 2) }));
    this.across = Math.ceil(flow.nx / BLOCK);
    this.seen = new Uint8Array(this.across * Math.ceil(flow.ny / BLOCK));
    this.turn = 0;
    for (const t of this.threads) { t.a[0] = t.x; t.a[1] = t.y; }
  }

  // Start with straight threads right across, as still, even water would leave them.
  lay(length = this.flow.nx) {
    for (const t of this.threads) {
      let n = 0;
      for (let x = t.x; x < length && n < this.max; x += this.gap, n++) { t.a[n * 2] = x; t.a[n * 2 + 1] = t.y; }
      t.n = n;
    }
  }

  move(steps) {
    this.fillGaps();
    const { flow, gap } = this;
    const { nx, ny } = flow;
    const g2 = gap * gap;
    for (const t of [...this.threads, ...this.spare]) {
      if (!t.n) continue;
      const { a, b } = t, max = b.length / 2, tied = t.left === undefined;
      if (!tied) { t.age++; if (t.left-- <= 0) { t.n = 0; continue; } }
      let n = 0, lx = -99, ly = -99;
      if (tied) { b[0] = lx = t.x; b[1] = ly = t.y; n = 1; }
      for (let i = 0; i < t.n && n < max - 4; i++) {
        let x = a[i * 2], y = a[i * 2 + 1];
        flow.sample(x, y, v);
        flow.sample(x + v[0] * steps * 0.5, y + v[1] * steps * 0.5, v);
        x += v[0] * steps;
        y += v[1] * steps;
        if (x > nx - 2 || y < 0 || y > ny - 1) { if (x > nx - 2) { b[n * 2] = x; b[n * 2 + 1] = y; n++; } break; }
        const dx = x - lx, dy = y - ly, d2 = dx * dx + dy * dy;
        if (n && i > 0 && d2 < g2 * 0.12) continue; // too close to the last one to matter
        if (n && d2 > g2 * 4) {
          const k = Math.min(3, Math.floor(Math.sqrt(d2) / gap));
          for (let j = 1; j < k; j++) { b[n * 2] = lx + (dx * j) / k; b[n * 2 + 1] = ly + (dy * j) / k; n++; }
        }
        b[n * 2] = x;
        b[n * 2 + 1] = y;
        n++;
        lx = x;
        ly = y;
      }
      t.a = b;
      t.b = a;
      t.n = n < 2 && !tied ? 0 : n;
    }
  }

  // Every few steps, look for blocks of water with no thread in them and lay one through each.
  fillGaps() {
    if (!this.spare.length || this.turn++ % 4) return;
    const { seen, across, flow } = this, down = seen.length / across;
    seen.fill(0);
    for (const t of [...this.threads, ...this.spare]) for (let i = 0; i < t.n; i++) seen[((t.a[i * 2 + 1] / BLOCK) | 0) * across + ((t.a[i * 2] / BLOCK) | 0)] = 1;
    // The middle of a wide gap comes before the edge of a narrow one.
    const wide = [], narrow = [];
    for (let j = 1; j < down - 1; j++) for (let i = 1; i < across - 1; i++) {
      const at = j * across + i;
      if (!seen[at]) (seen[at - 1] || seen[at + 1] || seen[at - across] || seen[at + across] ? narrow : wide).push(at);
    }
    let more = 16, tries = 90;
    for (const t of this.spare) {
      if (t.n) continue;
      while (more && tries-- > 0) {
        const dry = wide.length ? wide : narrow;
        if (!dry.length) return;
        const at = dry.splice((Math.random() * dry.length) | 0, 1)[0];
        if (seen[at]) continue;
        const x = ((at % across) + Math.random()) * BLOCK, y = (((at / across) | 0) + Math.random()) * BLOCK, c = (y | 0) * flow.nx + (x | 0);
        if (x > flow.nx - 4 || y > flow.ny - 2 || flow.solid[c] || flow.near[c]) continue;
        if (this.follow(t, x, y)) { more--; break; }
      }
      if (!more || tries <= 0) return;
    }
  }

  // Lay a thread through a point, up and down the current as it runs now, until it meets other threads.
  follow(t, x, y) {
    const { seen, across, flow, gap } = this, { nx, ny, solid } = flow, sides = [];
    for (const way of [-1, 1]) {
      const pts = [];
      let px = x, py = y, met = 0;
      while (pts.length < SHORT * 0.7) {
        flow.sample(px, py, v);
        const speed = Math.hypot(v[0], v[1]);
        if (speed < 0.0006) break;
        px += (way * gap * v[0]) / speed;
        py += (way * gap * v[1]) / speed;
        if (px < 1 || px > nx - 3 || py < 1 || py > ny - 2 || solid[(py | 0) * nx + (px | 0)]) break;
        met = seen[((py / BLOCK) | 0) * across + ((px / BLOCK) | 0)] ? met + 1 : 0;
        if (met > 5) break;
        pts.push(px, py);
      }
      sides.push(pts);
    }
    const [up, on] = sides;
    let n = 0;
    for (let i = up.length - 2; i >= 0; i -= 2) { t.a[n * 2] = up[i]; t.a[n * 2 + 1] = up[i + 1]; n++; }
    t.a[n * 2] = x; t.a[n * 2 + 1] = y; n++;
    for (let i = 0; i < on.length; i += 2) { t.a[n * 2] = on[i]; t.a[n * 2 + 1] = on[i + 1]; n++; }
    if (n < 14) return false;
    for (let i = 0; i < n; i++) seen[((t.a[i * 2 + 1] / BLOCK) | 0) * across + ((t.a[i * 2] / BLOCK) | 0)] = 1;
    t.n = n;
    t.age = 0;
    t.left = 420 + Math.random() * 500;
    return true;
  }

  // place(x, y, out) turns cells into pixels. Threads with the same pen are drawn together.
  draw(ctx, pens, place) {
    const p = [0, 0], { solid, nx, ny } = this.flow;
    ctx.lineJoin = ctx.lineCap = 'round';
    pens.forEach((pen, tone) => {
      ctx.strokeStyle = pen.color;
      ctx.lineWidth = pen.width;
      ctx.beginPath();
      for (const t of [...this.threads, ...this.spare]) {
        if (t.tone !== tone || t.n < 3) continue;
        const { a } = t;
        // A spare thread is drawn outwards from its middle, and goes the same way.
        const part = t.left === undefined ? 1 : Math.min(1, t.age / GROW, t.left / GROW), from = Math.floor((t.n * (1 - part)) / 2), to = t.n - from;
        let down = false, px = 0, py = 0;
        for (let i = from; i < to; i++) {
          const x = a[i * 2], y = a[i * 2 + 1];
          // Whatever stands in the stream hides the ink that was there before it.
          if (solid[Math.min(ny - 1, (y + 0.5) | 0) * nx + Math.min(nx - 1, (x + 0.5) | 0)]) { down = false; continue; }
          place(x, y, p);
          if (down) ctx.quadraticCurveTo(px, py, (px + p[0]) / 2, (py + p[1]) / 2);
          else ctx.moveTo(p[0], p[1]);
          down = true;
          px = p[0];
          py = p[1];
        }
      }
      ctx.stroke();
    });
  }
}
