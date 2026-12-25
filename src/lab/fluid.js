// Puts a fluid scene on a canvas. It starts when the canvas comes near the screen and stops when it leaves.
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// One button stops every stream on the page. Taking hold of anything red in the water lets it run again.
const scenes = new Set();
let still = false;
export function hold(on) {
  if (still === on) return;
  still = on;
  for (const run of scenes) run();
  dispatchEvent(new CustomEvent('water', { detail: on }));
}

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

  let begun = false, near = false;
  const run = () => begun && say({ run: near && !still });
  scenes.add(run);
  canvas.parentElement.addEventListener('pointerdown', (e) => { if (e.target.closest('.grip')) hold(false); });
  canvas.parentElement.addEventListener('keydown', (e) => { if (e.target.closest('.grip') && /^(Arrow|Home|End|Enter| )/.test(e.key)) hold(false); });
  new IntersectionObserver(([e]) => {
    near = e.isIntersecting;
    if (near && !begun) { begun = true; start(); }
    run();
  }, { rootMargin: '25% 0px' }).observe(canvas);

  return say;
}
