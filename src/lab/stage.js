// A canvas that is drawn only when something changes.
export function stage(canvas, paint) {
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, due = false;
  const draw = (now) => {
    due = false;
    if (!w) return;
    const dpr = Math.min(2, devicePixelRatio || 1);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    if (paint(ctx, w, h, now)) ask();
  };
  const ask = () => { if (!due) { due = true; requestAnimationFrame(draw); } };
  new ResizeObserver(() => {
    const dpr = Math.min(2, devicePixelRatio || 1);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ask();
  }).observe(canvas);
  return ask;
}

// Runs once, the first time an element is well inside the window.
export function whenSeen(el, run) {
  const eye = new IntersectionObserver(([e]) => { if (e.isIntersecting) { eye.disconnect(); run(); } }, { threshold: 0.35 });
  eye.observe(el);
}
