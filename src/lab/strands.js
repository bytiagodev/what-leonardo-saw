// Threads of ink let go into a flow. Each thread leaves one fixed point and is carried off, so it
// bends round whatever stands in the way and rolls up in the eddies behind it.
// The threads are what Leonardo drew when he drew water.

const v = [0, 0];

export class Strands {
  // seeds: [{ x, y, w, tone }] in cells. gap: the longest step along a thread before it gets a new point.
  constructor(flow, seeds, { gap = 1.5, max = 900 } = {}) {
    this.flow = flow;
    this.gap = gap;
    this.max = max;
    this.threads = seeds.map((s) => ({ ...s, n: 1, a: new Float32Array(max * 2), b: new Float32Array(max * 2) }));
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
    const { flow, gap, max } = this;
    const { nx, ny } = flow;
    const g2 = gap * gap;
    for (const t of this.threads) {
      const { a, b } = t;
      let n = 1, lx = t.x, ly = t.y;
      b[0] = lx;
      b[1] = ly;
      for (let i = 0; i < t.n && n < max - 4; i++) {
        let x = a[i * 2], y = a[i * 2 + 1];
        flow.sample(x, y, v);
        flow.sample(x + v[0] * steps * 0.5, y + v[1] * steps * 0.5, v);
        x += v[0] * steps;
        y += v[1] * steps;
        if (x > nx - 2 || y < 0 || y > ny - 1) { if (x > nx - 2) { b[n * 2] = x; b[n * 2 + 1] = y; n++; } break; }
        const dx = x - lx, dy = y - ly, d2 = dx * dx + dy * dy;
        if (i > 0 && d2 < g2 * 0.12) continue; // too close to the last one to matter
        if (d2 > g2 * 4) {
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
      t.n = n;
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
      for (const t of this.threads) {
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
