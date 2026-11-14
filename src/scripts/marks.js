// Chalk marks, as paths in the scan's original pixels (docs/nine/05-engine-stage.md, "Marks drawing";
// docs/nine/03-design.md, "Chalk marks"). Pure: used at build time by Scene.astro and by the tests.
//
// A ring is one stroke, the way a hand draws a circle: it starts at about ten o'clock, goes round clockwise, and
// runs on past its start by 5 to 8% with a slightly larger radius, so it does not close neatly. Its radii wobble
// by 1 to 2%, seeded by the mark's id, so the same ring is drawn on every load.

// A small seeded random generator (mulberry32) from a string.
function seeded(text) {
  let h = 1779033703 ^ text.length;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 3432918353), h = (h << 13) | (h >>> 19);
  let a = h >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (v) => Math.round(v * 10) / 10;

export function ringPath(id, { cx, cy, rx, ry, turn = -3 }) {
  const rnd = seeded(id);
  const start = (210 * Math.PI) / 180;              // about ten o'clock, in screen coordinates (y runs down)
  const over = 0.05 + rnd() * 0.03;                 // overshoot past the start: 5 to 8% of a turn
  const end = start + 2 * Math.PI * (1 + over);
  // Two slow waves in the radius, 1 to 2% deep, at seeded phases.
  const w1 = 0.01 + rnd() * 0.01, p1 = rnd() * 2 * Math.PI;
  const w2 = 0.006 + rnd() * 0.006, p2 = rnd() * 2 * Math.PI;
  const rot = (turn * Math.PI) / 180, cos = Math.cos(rot), sin = Math.sin(rot);
  const steps = 96, pts = [];
  for (let i = 0; i <= steps; i++) {
    const f = i / steps, a = start + (end - start) * f;
    // The last stretch, past the start, swings a little wider, as a closing hand does.
    const grow = 1 + Math.max(0, (a - start - 2 * Math.PI) / (2 * Math.PI * over)) * 0.035;
    const k = (1 + w1 * Math.sin(a * 2 + p1) + w2 * Math.sin(a * 3 + p2)) * grow;
    const x = rx * k * Math.cos(a), y = ry * k * Math.sin(a);
    pts.push(`${r1(cx + x * cos - y * sin)} ${r1(cy + x * sin + y * cos)}`);
  }
  return `M ${pts[0]} L ${pts.slice(1).join(' ')}`;
}

// The path of any mark. Kinds: ring, under (a line with a slight sag), tick, or a hand-drawn `path`.
export function markPath(mark) {
  if (mark.path) return mark.path;
  if (mark.ring) return ringPath(mark.id, mark.ring);
  if (mark.under) {
    const { x1, y1, x2, y2 } = mark.under, sag = Math.hypot(x2 - x1, y2 - y1) * 0.02;
    return `M ${x1} ${y1} Q ${r1((x1 + x2) / 2)} ${r1((y1 + y2) / 2 + sag)} ${x2} ${y2}`;
  }
  if (mark.tick) {
    // A short check, `size` times 48 original pixels wide.
    const { x, y, size = 1 } = mark.tick, k = size;
    return `M ${x - 18 * k} ${y - 6 * k} L ${x} ${y + 10 * k} L ${x + 30 * k} ${y - 26 * k}`;
  }
  throw new Error(`Mark ${mark.id} has no shape`);
}

// How long a mark takes to draw (docs/nine/03-design.md, "Motion").
export const drawTime = (mark) => (mark.ring || mark.path ? 700 : 350);
