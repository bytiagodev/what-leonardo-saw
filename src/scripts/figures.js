// The drawings in the margins: each one's ink arrives, once, when it comes into view (src/scripts/draw.js). At most
// four are drawn at a time, and one that has been scrolled past while it waited is simply there. Without WebGL, or with reduced motion, they are simply there.
import { play } from './draw.js';

if (document.documentElement.classList.contains('moving')) {
  const waiting = [];
  let busy = 0;
  const next = async () => {
    if (busy >= 4 || !waiting.length) return;
    const el = waiting.shift(), r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) { el.classList.add('drawn'); next(); return; }
    busy++;
    const host = el.querySelector('.fig-in'), img = host.querySelector('img');
    const { ink, order } = JSON.parse(el.dataset.fig);
    const w = Math.round(Math.min(img.clientWidth * Math.min(devicePixelRatio || 1, 2), 1400));
    const p = play(host, { ink, order, after: img, size: [w, Math.round((w * img.clientHeight) / img.clientWidth)] });
    const late = setTimeout(() => p.fail(), 3000);
    p.finished.then(() => { el.classList.add('drawn'); busy--; next(); });
    if (await p.ready) p.to(1, 1600);
    clearTimeout(late);
    next();
  };
  const io = new IntersectionObserver((list) => {
    for (const e of list) if (e.isIntersecting) {
      io.unobserve(e.target);
      // Already above the screen, after a jump: nothing to watch.
      if (e.boundingClientRect.bottom < 0) e.target.classList.add('drawn'); else { waiting.push(e.target); next(); }
    }
  }, { rootMargin: '9999px 0px -12% 0px' });
  for (const el of document.querySelectorAll('.fig')) io.observe(el);
  document.documentElement.classList.add('figures');
}
