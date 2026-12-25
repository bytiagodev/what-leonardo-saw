// A two-dimensional fluid, solved with the lattice Boltzmann method (D2Q9, one relaxation
// time, Smagorinsky eddy viscosity so that it stays stable when the flow gets rough).
// Flow always runs towards +x. A view that wants it to run upwards turns the picture, not the solver.

// Directions: 0 rest, 1 E, 2 N(+y), 3 W, 4 S(-y), 5 NE, 6 NW, 7 SW, 8 SE.
const W0 = 4 / 9, W1 = 1 / 9, W2 = 1 / 36;

export class Flow {
  constructor(nx, ny, { u0 = 0.07, viscosity = 0.006, walls = false } = {}) {
    this.nx = nx;
    this.ny = ny;
    this.u0 = u0;
    this.viscosity = viscosity;
    this.walls = walls; // true: the top and bottom rows are solid. false: open water.
    const n = nx * ny;
    this.f = Array.from({ length: 9 }, () => new Float32Array(n));
    this.g = Array.from({ length: 9 }, () => new Float32Array(n));
    this.rho = new Float32Array(n).fill(1);
    this.ux = new Float32Array(n);
    this.uy = new Float32Array(n);
    this.solid = new Uint8Array(n);
    this.near = new Uint8Array(n); // 1 where a neighbour is solid, so that open water skips the checks
    for (let c = 0; c < n; c++) this.fill(c, 1, u0, 0);
    this.setSolid(() => false);
  }

  // Put a cell at equilibrium with the given density and velocity.
  fill(c, rho, ux, uy, into = this.f) {
    const q = 1 - 1.5 * (ux * ux + uy * uy);
    const a = rho * W1, b = rho * W2, p = ux + uy, m = uy - ux;
    into[0][c] = rho * W0 * q;
    into[1][c] = a * (q + 3 * ux + 4.5 * ux * ux);
    into[3][c] = a * (q - 3 * ux + 4.5 * ux * ux);
    into[2][c] = a * (q + 3 * uy + 4.5 * uy * uy);
    into[4][c] = a * (q - 3 * uy + 4.5 * uy * uy);
    into[5][c] = b * (q + 3 * p + 4.5 * p * p);
    into[7][c] = b * (q - 3 * p + 4.5 * p * p);
    into[6][c] = b * (q + 3 * m + 4.5 * m * m);
    into[8][c] = b * (q - 3 * m + 4.5 * m * m);
    this.rho[c] = rho;
    this.ux[c] = ux;
    this.uy[c] = uy;
  }

  // test(x, y) says whether a cell is solid. Cells that open up again start from still water.
  setSolid(test) {
    const { nx, ny, solid, near } = this;
    for (let y = 0; y < ny; y++) {
      for (let x = 0; x < nx; x++) {
        const c = y * nx + x;
        const s = (this.walls && (y === 0 || y === ny - 1)) || test(x, y) ? 1 : 0;
        if (solid[c] && !s) this.fill(c, 1, 0, 0);
        if (s) this.ux[c] = this.uy[c] = 0;
        solid[c] = s;
      }
    }
    near.fill(0);
    for (let y = 0; y < ny; y++) {
      for (let x = 0; x < nx; x++) {
        if (!solid[y * nx + x]) continue;
        for (let j = Math.max(0, y - 1); j <= Math.min(ny - 1, y + 1); j++)
          for (let i = Math.max(0, x - 1); i <= Math.min(nx - 1, x + 1); i++) near[j * nx + i] = 1;
      }
    }
  }

  step() {
    const { nx, ny, solid, near, rho, ux, uy, u0 } = this;
    const [f0, f1, f2, f3, f4, f5, f6, f7, f8] = this.f;
    const [g0, g1, g2, g3, g4, g5, g6, g7, g8] = this.g;
    const tau0 = 3 * this.viscosity + 0.5;

    for (let y = 1; y < ny - 1; y++) {
      for (let c = y * nx + 1, end = y * nx + nx - 1; c < end; c++) {
        if (solid[c]) continue;
        const w = c - 1, e = c + 1, s = c - nx, n = c + nx;
        let a1 = f1[w], a2 = f2[s], a3 = f3[e], a4 = f4[n];
        let a5 = f5[s - 1], a6 = f6[s + 1], a7 = f7[n + 1], a8 = f8[n - 1];
        const a0 = f0[c];
        if (near[c]) {
          if (solid[w]) a1 = f3[c];
          if (solid[s]) a2 = f4[c];
          if (solid[e]) a3 = f1[c];
          if (solid[n]) a4 = f2[c];
          if (solid[s - 1]) a5 = f7[c];
          if (solid[s + 1]) a6 = f8[c];
          if (solid[n + 1]) a7 = f5[c];
          if (solid[n - 1]) a8 = f6[c];
        }
        const r = a0 + a1 + a2 + a3 + a4 + a5 + a6 + a7 + a8;
        let vx = (a1 + a5 + a8 - a3 - a6 - a7) / r;
        let vy = (a2 + a5 + a6 - a4 - a7 - a8) / r;
        const v2 = vx * vx + vy * vy;
        if (v2 > 0.09) { const l = 0.3 / Math.sqrt(v2); vx *= l; vy *= l; } // the method breaks down above this
        rho[c] = r;
        ux[c] = vx;
        uy[c] = vy;

        const q = 1 - 1.5 * (vx * vx + vy * vy);
        const a = r * W1, b = r * W2, p = vx + vy, m = vy - vx;
        const xx = 4.5 * vx * vx, yy = 4.5 * vy * vy, pp = 4.5 * p * p, mm = 4.5 * m * m;
        const e0 = r * W0 * q;
        const e1 = a * (q + 3 * vx + xx), e3 = a * (q - 3 * vx + xx);
        const e2 = a * (q + 3 * vy + yy), e4 = a * (q - 3 * vy + yy);
        const e5 = b * (q + 3 * p + pp), e7 = b * (q - 3 * p + pp);
        const e6 = b * (q + 3 * m + mm), e8 = b * (q - 3 * m + mm);

        // The strain in the fluid, from the part that is out of equilibrium, thickens it where it shears.
        const d5 = a5 - e5, d6 = a6 - e6, d7 = a7 - e7, d8 = a8 - e8;
        const diag = d5 + d6 + d7 + d8;
        const sxx = a1 - e1 + a3 - e3 + diag;
        const syy = a2 - e2 + a4 - e4 + diag;
        const sxy = d5 + d7 - d6 - d8;
        const S = Math.sqrt(sxx * sxx + syy * syy + 2 * sxy * sxy);
        const k = 1 / (0.5 * (tau0 + Math.sqrt(tau0 * tau0 + (0.36 * S) / r)));

        g0[c] = a0 + k * (e0 - a0);
        g1[c] = a1 + k * (e1 - a1);
        g2[c] = a2 + k * (e2 - a2);
        g3[c] = a3 + k * (e3 - a3);
        g4[c] = a4 + k * (e4 - a4);
        g5[c] = a5 - k * d5;
        g6[c] = a6 - k * d6;
        g7[c] = a7 - k * d7;
        g8[c] = a8 - k * d8;
      }
    }

    // In at the left, out at the right. In open water the inlet holds the pressure even: whatever stands
    // in the way may slow the stream, and it must not dam it.
    const g = this.g;
    for (let y = 0; y < ny; y++) {
      const c = y * nx;
      if (!solid[c]) this.fill(c, this.walls ? rho[c + 1] || 1 : 1, this.inflow ? this.inflow(y) : u0, 0, g);
      const o = c + nx - 1;
      if (!solid[o]) for (let i = 0; i < 9; i++) g[i][o] = g[i][o - 1];
      ux[o] = ux[o - 1];
      uy[o] = uy[o - 1];
    }
    if (!this.walls) {
      for (let x = 0; x < nx; x++) {
        this.fill(x, 1, u0, 0, g);
        this.fill((ny - 1) * nx + x, 1, u0, 0, g);
      }
    }
    this.g = this.f;
    this.f = g;
  }

  // Velocity between the cells, for anything carried along by the fluid.
  sample(x, y, out) {
    const { nx, ny, ux, uy } = this;
    if (x < 0) x = 0; else if (x > nx - 1.001) x = nx - 1.001;
    if (y < 0) y = 0; else if (y > ny - 1.001) y = ny - 1.001;
    const i = x | 0, j = y | 0, a = x - i, b = y - j, c = j * nx + i;
    const w00 = (1 - a) * (1 - b), w10 = a * (1 - b), w01 = (1 - a) * b, w11 = a * b;
    out[0] = ux[c] * w00 + ux[c + 1] * w10 + ux[c + nx] * w01 + ux[c + nx + 1] * w11;
    out[1] = uy[c] * w00 + uy[c + 1] * w10 + uy[c + nx] * w01 + uy[c + nx + 1] * w11;
  }
}
