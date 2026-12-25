// Turns text on the page into something the stream has to go round: a small picture of where the ink is.
const K = 0.25;

export function letters(box, { shapes = [], blocks = [] }) {
  const b = box.getBoundingClientRect();
  const c = document.createElement('canvas');
  c.width = Math.ceil(b.width * K);
  c.height = Math.ceil(b.height * K);
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.scale(K, K);
  ctx.textBaseline = 'alphabetic';

  // Big type stands in the water letter by letter.
  for (const el of shapes) {
    const s = getComputedStyle(el), size = parseFloat(s.fontSize);
    ctx.font = `${s.fontWeight} ${size}px ${s.fontFamily}`;
    ctx.letterSpacing = s.letterSpacing === 'normal' ? '0px' : s.letterSpacing;
    const m = ctx.measureText('H');
    for (const [text, r] of lines(el)) {
      const base = r.top - b.top + r.height / 2 + (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2;
      ctx.fillText(text, r.left - b.left, base);
    }
  }
  // Small type is a raft: one plank to a line.
  for (const el of blocks) for (const [, r] of lines(el)) ctx.fillRect(r.left - b.left - 14, r.top - b.top - 3, r.width + 28, r.height + 6);

  const px = ctx.getImageData(0, 0, c.width, c.height).data, data = new Uint8Array(c.width * c.height);
  for (let i = 0; i < data.length; i++) data[i] = px[i * 4 + 3];
  return { k: K, w: c.width, h: c.height, data };
}

// The text of an element as it is broken into lines on screen.
function lines(el) {
  const out = [], walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), range = document.createRange();
  let at = null;
  while (walk.nextNode()) {
    const t = walk.currentNode;
    for (const w of t.data.matchAll(/\S+/g)) {
      range.setStart(t, w.index);
      range.setEnd(t, w.index + w[0].length);
      const r = range.getBoundingClientRect();
      if (!r.width) continue;
      if (at && Math.abs(r.top - at[1].top) < r.height * 0.4) {
        at[0] += ' ' + w[0];
        at[1] = { left: at[1].left, top: at[1].top, height: at[1].height, width: r.right - at[1].left };
      } else out.push((at = [w[0], { left: r.left, top: r.top, width: r.width, height: r.height }]));
    }
  }
  return out;
}
