// A tree grown by Leonardo's rule: where a branch divides, the wood is shared out and none is lost.
export function random(seed) {
  let s = (seed * 48271) % 2147483647 || 1;
  return () => (s = (s * 48271) % 2147483647) / 2147483647;
}

// share: the wood in the branches after each fork, as a part of the wood below it. 1 is the rule.
export function grow(seed) {
  const rand = random(seed), limbs = [];
  const limb = (x, y, angle, area, from, level, main) => {
    const r = Math.sqrt(area), len = (0.2 + 0.07 * rand()) * Math.pow(r, 0.62) * (level ? 1 : 1.25);
    const bend = (rand() - 0.5) * 0.35, a1 = angle + bend * 0.5, a2 = angle - bend * 0.5;
    const mx = x + Math.sin(a1) * len * 0.5, my = y + Math.cos(a1) * len * 0.5;
    const ex = mx + Math.sin(a2) * len * 0.5, ey = my + Math.cos(a2) * len * 0.5;
    const l = { x, y, mx, my, ex, ey, area, from, to: from + len, level, main, end: false };
    limbs.push(l);
    if (area < 0.0032) { l.end = true; return; }
    const big = 0.5 + 0.24 * rand(), three = level > 0 && rand() < 0.2;
    const parts = three ? [big * 0.8, (1 - big) * 0.9, 1 - big * 0.8 - (1 - big) * 0.9] : [big, 1 - big];
    const side = rand() < 0.5 ? -1 : 1, wide = 0.95 + 0.35 * rand();
    parts.forEach((p, i) => {
      const lean = i === 0 ? -side * wide * (1 - p) * 0.75 : (i === 1 ? side : -side) * wide * (1 - p) * 0.95;
      let a = a2 + lean;
      a -= a * 0.1; // branches turn up towards the light
      limb(ex, ey, a, area * p, l.to, level + 1, main && i === 0);
    });
  };
  limb(0, 0, (rand() - 0.5) * 0.1, 1, 0, 0, true);
  const reach = Math.min(...limbs.filter((l) => l.end).map((l) => l.to));
  const xs = limbs.flatMap((l) => [l.x, l.ex]), ys = limbs.flatMap((l) => [l.y, l.ey]);
  return { limbs, reach: reach * 0.995, left: Math.min(...xs), right: Math.max(...xs), top: Math.max(...ys) };
}

export const wood = (l, share) => l.area * Math.pow(share, l.level);

// Every branch met at one distance from the root, thickest first, with its area of wood. The trunk is 1.
export function cut(tree, at, share = 1) {
  return tree.limbs.filter((l) => l.from <= at && at < l.to).map((l) => ({ limb: l, t: (at - l.from) / (l.to - l.from), area: wood(l, share) })).sort((a, b) => b.area - a.area);
}

export function along(l, t) {
  const u = 1 - t;
  // through the bend: two straight halves, rounded
  const cx = 2 * l.mx - (l.x + l.ex) / 2, cy = 2 * l.my - (l.y + l.ey) / 2;
  const x = u * u * l.x + 2 * u * t * cx + t * t * l.ex, y = u * u * l.y + 2 * u * t * cy + t * t * l.ey;
  const dx = u * (cx - l.x) + t * (l.ex - cx), dy = u * (cy - l.y) + t * (l.ey - cy), n = Math.hypot(dx, dy) || 1;
  return { x, y, dx: dx / n, dy: dy / n };
}
