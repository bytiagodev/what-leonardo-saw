// Threads of ink let go into a flow. Each thread leaves one fixed point and is carried off, so it
// bends round whatever stands in the way and rolls up in the eddies behind it.
// The threads are what Leonardo drew when he drew water.

const v = [0, 0];
const SHORT = 240; // the most points in a spare thread
const BLOCK = 7; // cells to a side, when looking for empty water

export class Strands {
  // seeds: [{ x, y, w, tone }] in cells. gap: the longest step along a thread before it gets a new point.
  constructor(flow, seeds, { gap = 1.5, max = 900, loose = 0 } = {}) {
    this.flow = flow;
    this.gap = gap;
    this.max = max;
    this.threads = seeds.map((s) => ({ ...s, n: 1, a: new Float32Array(max * 2), b: new Float32Array(max * 2) }));
    // Spare threads. Each is let go wherever the water has run empty, and stops after a while.
    this.spare = Array.from({ length: loose }, (_, i) => ({ x: 0, y: 0, tone: [0, 1, 0, 3, 2, 1, 0][i % 7], n: 0, left: 0, a: new Float32Array(SHORT * 2), b: new Float32Array(SHORT * 2) }));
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
      const { a, b } = t, max = b.length / 2, tied = t.left === undefined || t.left-- > 0;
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

  // Every few steps, look for blocks of water with no thread in them and start one there.
  fillGaps() {
    if (!this.spare.length || this.turn++ % 6) return;
    const { seen, across, flow } = this, down = seen.length / across;
    seen.fill(0);
    for (const t of [...this.threads, ...this.spare]) for (let i = 0; i < t.n; i += 2) seen[((t.a[i * 2 + 1] / BLOCK) | 0) * across + ((t.a[i * 2] / BLOCK) | 0)] = 1;
    let more = 4;
    for (const t of this.spare) {
      if (t.n) continue;
      if (!more--) break;
      for (let k = 0; k < 24; k++) {
        const i = (Math.random() * across) | 0, j = (Math.random() * down) | 0;
        if (seen[j * across + i]) continue;
        const x = (i + Math.random()) * BLOCK, y = (j + Math.random()) * BLOCK, c = (y | 0) * flow.nx + (x | 0);
        if (x > flow.nx - 4 || y > flow.ny - 2 || flow.solid[c] || flow.near[c]) continue;
        seen[j * across + i] = 1;
        t.x = t.a[0] = x;
        t.y = t.a[1] = y;
        t.n = 1;
        t.left = 160 + Math.random() * 260;
        break;
      }
    }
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
        let down = false, px = 0, py = 0;
        for (let i = 0; i < t.n; i++) {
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
