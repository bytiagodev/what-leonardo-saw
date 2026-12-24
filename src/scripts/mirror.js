// The mirror on his page. Inside its frame the writing beneath is turned the right way round, about the mirror's own
// upright middle, and drawn at one and a half times the scan at most: on a phone, where the page is smaller, it also
// enlarges. Its lower lip says in English what the line nearest its middle says. Two small marks on the frame show
// which line that is. Dragged with a mouse or a finger, or moved with the arrow keys: up and down go line by line.
const page = document.querySelector('[data-page]');
if (page) {
  const { window: win, lines, margin, chalk, chalkX, other } = JSON.parse(page.dataset.page);
  const mirror = page.querySelector('.mirror'), glass = mirror.querySelector('.glass'), img = glass.querySelector('img');
  const lip = mirror.querySelector('.lip'), says = lip.querySelector('p');
  mirror.hidden = false;
  document.documentElement.classList.add('mirrored');

  // The middle of the mirror, in the scan's pixels. It starts on the first lines about the boy.
  let at = { x: win.x + win.w / 2, y: 62, first: true }, k = 1, m = 1, half = 0, range = null, stay = null;

  const nearest = (list, y) => list.reduce((a, l) => (Math.abs(l.y - y) < Math.abs(a.y - y) ? l : a));
  function reading() {
    const { x, y } = at;
    // The red list is read only when enough of it is in the glass.
    const red = Math.min(x + half, chalkX[1]) - Math.max(x - half, chalkX[0]) > 75;
    if (y >= other.below || (y > 338 && !red)) return { text: other.text };
    if (y > 338) return { text: nearest(chalk, y).text, chalk: true };
    const beside = y >= margin.from && y <= margin.to;
    // The four words, when they can be seen in the glass: alone under a small mirror or the middle of a large one.
    const seen = beside && x + half > margin.x + 14;
    if (seen && (x >= margin.x || half < win.w / 3)) return { text: margin.text };
    return { text: nearest(lines, y).text, more: seen ? margin.text : '' };
  }

  function show() {
    const gw = glass.clientWidth, gh = glass.clientHeight;
    mirror.style.transform = `translate(${Math.min(stay.x1, Math.max(stay.x0, (at.x - win.x) * k - mirror.offsetWidth / 2)).toFixed(1)}px, ${((at.y - win.y) * k - glass.offsetHeight / 2).toFixed(1)}px)`;
    // A point d to the right of the middle is seen d to the left of it.
    img.style.transform = `translate(${(gw / 2 + (at.x - win.x) * m).toFixed(1)}px, ${(gh / 2 - (at.y - win.y) * m).toFixed(1)}px) scaleX(-1)`;
    const r = reading(), text = r.more ? `${r.text}\n${r.more}` : r.text;
    if (says.textContent !== text) { says.textContent = text; says.classList.toggle('chalk', !!r.chalk); }
  }

  function move(x, y) {
    at = { x: Math.min(range.x1, Math.max(range.x0, x)), y: Math.min(range.y1, Math.max(range.y0, y)) };
    show();
  }

  function layout() {
    k = page.clientWidth / win.w;
    m = k > 1.2 ? k : 1.25;
    img.style.width = `${win.w * m}px`;
    // The lip is as tall as its longest text, so the mirror never changes size in the hand.
    const now = says.textContent;
    says.style.minHeight = '';
    let most = 0;
    half = glass.clientWidth / m / 2;
    const both = half >= win.w / 3;
    for (const t of [...lines.map((l) => (both && l.y >= margin.from && l.y <= margin.to ? `${l.text}\n${margin.text}` : l.text)), margin.text, other.text]) { says.textContent = t; most = Math.max(most, says.offsetHeight); }
    says.style.minHeight = `${most}px`;
    says.textContent = now;
    // The frame may hang over the edge of the page, but not over the edge of the screen. There it stops, and what it
    // shows goes on sliding, so on a phone every part of the page can still be read.
    const left = page.getBoundingClientRect().left;
    stay = { x0: 7 - left, x1: document.documentElement.clientWidth - 7 - left - mirror.offsetWidth };
    // A small mirror starts where the lines start: at the right, since he wrote from right to left.
    if (at.first) at = { x: both ? at.x : win.x + win.w - half - 24, y: at.y };
    range = { x0: win.x + Math.min(half, 60), x1: win.x + win.w - 12, y0: lines[0].y, y1: win.y + win.h - 24 };
    move(at.x, at.y);
  }

  let held = null;
  mirror.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    held = { id: e.pointerId, x: e.clientX, y: e.clientY, from: at };
    mirror.setPointerCapture(e.pointerId);
    mirror.classList.add('held');
  });
  mirror.addEventListener('pointermove', (e) => {
    if (held?.id === e.pointerId) move(held.from.x + (e.clientX - held.x) / k, held.from.y + (e.clientY - held.y) / k);
  });
  const drop = () => { held = null; mirror.classList.remove('held'); };
  mirror.addEventListener('pointerup', drop);
  mirror.addEventListener('pointercancel', drop);

  // Every height worth stopping at. Beside the red list, its lines; otherwise the brown ones.
  mirror.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const rows = [...lines, ...chalk].map((l) => l.y).concat(other.below + 14, range.y1);
    if (e.key === 'ArrowDown') move(at.x, rows.find((y) => y > at.y + 1) ?? range.y1);
    else if (e.key === 'ArrowUp') move(at.x, rows.findLast((y) => y < at.y - 1) ?? range.y0);
    else if (e.key === 'ArrowLeft') move(at.x - 14, at.y);
    else if (e.key === 'ArrowRight') move(at.x + 14, at.y);
    else return;
    e.preventDefault();
    mirror.scrollIntoView({ block: 'nearest' });
  });

  layout();
  addEventListener('resize', layout);
  document.fonts?.ready.then(layout);
}
