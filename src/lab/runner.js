// Runs one scene on one canvas, in a worker where the browser allows it and on the page where it does not.
import { scenes } from './scenes.js';

export class Runner {
  constructor(canvas, name, options, { dpr, calm }, post) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.scene = scenes[name](options);
    this.scene.post = post;
    this.dpr = dpr;
    this.calm = calm;
    this.on = false;
    this.n = this.scene.steps[1];
    this.cost = 8;
    this.last = 0;
    this.next = globalThis.requestAnimationFrame ? (f) => requestAnimationFrame(f) : (f) => setTimeout(() => f(performance.now()), 16);
  }

  message(m) {
    if (m.size) {
      const [w, h] = m.size;
      this.canvas.width = Math.round(w * this.dpr);
      this.canvas.height = Math.round(h * this.dpr);
      this.scene.size(w, h);
      this.ready = true;
    }
    this.scene.set(m);
    if ('run' in m && m.run !== this.on) {
      this.on = m.run;
      if (this.on && !this.calm) this.next(this.loop);
    }
    if (!this.on && !this.calm && this.ready && (m.size || m.shapes || m.mask)) this.show(); // stopped, and still in its place
    // With reduced motion the scene settles out of sight, and only the result is shown.
    if (this.calm && this.ready && this.on) {
      clearTimeout(this.settle);
      this.show();
      this.settle = setTimeout(() => {
        for (let i = 0; i < (this.scene.still ?? 260); i++) this.scene.tick(this.scene.steps[1]);
        this.show();
      }, 120);
    }
  }

  show() {
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.ctx.clearRect(0, 0, this.scene.w, this.scene.h);
    this.scene.draw(this.ctx);
  }

  loop = (now) => {
    if (!this.on) return;
    this.next(this.loop);
    if (!this.ready || now - this.last < 13) return;
    this.last = now;
    const t = performance.now();
    this.scene.tick(Math.round(this.n));
    this.show();
    // Do less per frame on a slow machine: the water runs slower and the page stays smooth.
    this.cost += (performance.now() - t - this.cost) * 0.1;
    const [low, high] = this.scene.steps;
    if (this.n > high) this.n = high;
    if (this.cost > 14 && this.n > low) this.n -= 0.1;
    else if (this.cost < 11 && this.n < high) this.n += 0.05;
  };
}
