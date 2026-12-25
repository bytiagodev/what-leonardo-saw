// Puts a fluid scene on a canvas. It starts when the canvas comes near the screen and stops when it leaves.
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

export function fluid(canvas, name, { options, onsize, onreport } = {}) {
  const env = { dpr: Math.min(2, devicePixelRatio || 1), calm };
  let send = null, waiting = [], size = [0, 0];
  const say = (m) => (send ? send(m) : waiting.push(m));

  const measure = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h || (w === size[0] && Math.abs(h - size[1]) < 2)) return;
    size = [w, h];
    say({ size });
    onsize?.(w, h, say);
  };

  const start = () => {
    if (canvas.transferControlToOffscreen && window.Worker) {
      const worker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
      const off = canvas.transferControlToOffscreen();
      worker.onmessage = (e) => onreport?.(e.data);
      worker.postMessage({ start: name, canvas: off, options, ...env }, [off]);
      send = (m) => worker.postMessage(m);
      waiting.splice(0).forEach(send);
    } else {
      import('./runner.js').then(({ Runner }) => {
        const r = new Runner(canvas, name, options, env, (m) => onreport?.(m));
        send = (m) => r.message(m);
        waiting.splice(0).forEach(send);
      });
    }
    new ResizeObserver(measure).observe(canvas);
    measure();
  };

  let begun = false;
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !begun) { begun = true; start(); }
    if (begun) say({ run: e.isIntersecting });
  }, { rootMargin: '25% 0px' }).observe(canvas);

  return say;
}
