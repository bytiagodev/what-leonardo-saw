// Big type standing in a stream, with a post to drag. The page opens with one of these and ends with another.
import { fluid } from './fluid.js';
import { grip, put, clamp } from './grip.js';
import { letters } from './letters.js';

export async function standing(box, words) {
  const post = box.querySelector('.grip'), half = post.offsetWidth / 2, R = 24;
  let at = null;
  await document.fonts.ready;
  const say = fluid(box.querySelector('canvas'), 'stream', {
    options: { dir: 'right' }, // along the lines of type, so that they part it and do not dam it
    onsize(w, h, say) {
      at ??= { x: post.offsetLeft + half, y: post.offsetTop + half };
      say({ mask: letters(box, words) });
      to(at.x, at.y);
    },
  });
  function to(x, y) {
    at = { x: clamp(x, R, box.clientWidth - R), y: clamp(y, R, box.clientHeight - R) };
    put(post, at.x, at.y);
    say({ shapes: [{ ...at, r: R }] });
  }
  grip(post, { move: to, nudge: (dx, dy) => to(at.x + dx * 16, at.y + dy * 16) });
}
