// The sheet draws itself (docs/nine/06-engine-drawing.md, "The player").
// A canvas lies over the stage image, in the same place inside the camera layer, so it moves with the camera. It
// holds the blank (the sheet with his ink taken out) and uncovers the image beneath wherever the order map says the
// ink has arrived: alpha = smoothstep(t - edge, t, order). Order 255 means the blank is the scan there: never drawn.
// The real image is an ordinary <img>, so if anything fails the reader sees the finished sheet.
//
//   const p = play(host, { blank, order, from, after, onframe })
//                                                  host: the element the canvas goes in (.stage-cam), just after
//                                                  `after` (the image), so the chalk marks stay above it
//   await p.ready                                  true once the first frame is on screen, false if it never will be
//   p.to(target, ms, delay = 0)                    run t to target over ms, linearly, from wherever it is,
//                                                  starting after `delay` ms (the opening's blank paper first)
//   p.skip(ms = 400)                               finish from wherever it is
//   p.seek(t)                                      set t at once
//   p.finished                                     resolves when t reaches the end and the canvas is gone
//   p.failed                                       true if the files did not load in time or WebGL failed
//   p.destroy()                                    remove the canvas and free the textures now
//   p.fail()                                       give up: the same, and `failed` is set (the caller's 2.5s limit)
//   p.run(target, ms)                              with `keep: true`, run t to target in either direction; the canvas
//                                                  stays at the end (the epilogue: the ink leaves the sheet)

const EDGE = 0.012;
const END = 1 + EDGE;

const VERT = `attribute vec2 p; varying vec2 v;
void main() { v = vec2(0.5 + 0.5 * p.x, 0.5 - 0.5 * p.y); gl_Position = vec4(p, 0.0, 1.0); }`;
const FRAG = `precision mediump float;
uniform sampler2D blank; uniform sampler2D order; uniform float t; varying vec2 v;
void main() {
  float o = texture2D(order, v).r;
  float a = o > 0.998 ? 0.0 : smoothstep(t - ${EDGE}, t, o);
  gl_FragColor = vec4(texture2D(blank, v).rgb * a, a);
}`;

// Whether this browser can run the player at all. Asked once.
let support = null;
export function canDraw() {
  if (support !== null) return support;
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl');
    support = !!gl && typeof createImageBitmap === 'function';
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch { support = false; }
  return support;
}

// The largest texture to upload: 2048 on phones (docs/nine/06-engine-drawing.md, "Performance budget").
export function textureCap() { return innerWidth < 768 ? 2048 : 4096; }

// Fetched, then decoded off the main thread into a bitmap, so the upload to the GPU does not decode a large image in
// the middle of another sheet's drawing (a 150 to 250ms frame). No colour conversion: the order map's values are
// times, and a colour profile applied to them would move them.
async function load(src, signal) {
  const res = await fetch(src, { signal, priority: 'high' });
  if (!res.ok) throw new Error(`${src}: ${res.status}`);
  const blob = await res.blob();
  return createImageBitmap(blob, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
}

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
  return s;
}

function texture(gl, img, unit) {
  const tex = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return tex;
}

export function play(host, { blank, order, from = 0, after = null, under = null, onframe = null, keep = false }) {
  // Time 0 is ink there from the start (a `paper` region): it shows from the first frame, so t starts past the edge.
  // From 1 or more the sheet starts finished (the epilogue's un-drawing).
  let t = from >= 1 ? END : Math.max(from, EDGE * 1.01), gl = null, canvas = null, texs = [], raf = 0, run = null, gone = false, failed = false;
  const abort = new AbortController();
  let images = null;
  let finish;
  const finished = new Promise((r) => { finish = r; });

  const render = () => {
    if (!gl) return;
    gl.uniform1f(gl.getUniformLocation(gl.program, 't'), t);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    onframe?.(t);
  };

  const destroy = () => {
    if (gone) return;
    gone = true;
    cancelAnimationFrame(raf);
    canvas?.remove();
    // Freeing the textures and the context takes tens of milliseconds: done when the browser is idle, not in a frame.
    if (gl) {
      const g = gl, x = texs;
      const free = () => { for (const tex of x) g.deleteTexture(tex); g.getExtension('WEBGL_lose_context')?.loseContext(); };
      if (window.requestIdleCallback) requestIdleCallback(free, { timeout: 2000 }); else setTimeout(free, 200);
    }
    // Given up while loading: stop the downloads, so the scan beneath gets the connection.
    abort.abort();
    images?.forEach((b) => b?.close?.());
    gl = null;
    finish();
  };

  const tick = (now) => {
    raf = 0;
    if (gone || !run) return;
    const k = run.ms > 0 ? Math.min(1, Math.max(0, (now - run.start) / run.ms)) : now >= run.start ? 1 : 0;
    t = run.from + (run.to - run.from) * k;
    render();
    if (k < 1) { raf = requestAnimationFrame(tick); return; }
    run = null;
    if (t >= END && !keep) destroy();
  };

  const to = (target, ms, delay = 0) => {
    target = Math.min(END, Math.max(t, target >= 1 ? END : target));
    run = { from: t, to: target, ms: Math.max(0, ms), start: performance.now() + delay };
    if (!raf && !gone) raf = requestAnimationFrame(tick);
  };

  const ready = (async () => {
    if (!canDraw()) return false;
    // `under` is the image the blank covers: it must be there before any ink is uncovered.
    const scan = under && !(under.complete && under.naturalWidth) ? new Promise((resolve, reject) => { under.addEventListener('load', resolve, { once: true }); under.addEventListener('error', reject, { once: true }); }) : null;
    try { images = await Promise.all([load(blank, abort.signal), load(order, abort.signal), scan]); }
    catch { failed = true; destroy(); return false; }
    // The scan decoded before the drawing starts, so its first paint is not a long frame in the middle of it.
    // decode() can hang in a background tab, hence the limit.
    if (under?.decode) await Promise.race([under.decode().catch(() => {}), new Promise((r) => setTimeout(r, 600))]);
    if (gone) return false;
    canvas = document.createElement('canvas');
    canvas.className = 'stage-ink';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.width = images[0].width;
    canvas.height = images[0].height;
    gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: true });
    if (!gl) { failed = true; destroy(); return false; }
    try {
      const prog = gl.createProgram();
      gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
      gl.useProgram(prog);
      gl.program = prog;
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, 'p');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      texs = [texture(gl, images[0], 0), texture(gl, images[1], 1)];
      images.forEach((b) => b?.close?.());
      images = null;
      gl.uniform1i(gl.getUniformLocation(prog, 'blank'), 0);
      gl.uniform1i(gl.getUniformLocation(prog, 'order'), 1);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      render();
    } catch (e) {
      if (import.meta.env?.DEV) console.error('draw:', e);
      failed = true;
      destroy();
      return false;
    }
    host.insertBefore(canvas, after ? after.nextSibling : null);
    // The first frame is drawn before the canvas is shown, so the reader never sees it empty.
    await new Promise((r) => requestAnimationFrame(r));
    return !gone;
  })();

  return {
    ready,
    finished,
    get t() { return t; },
    get done() { return gone; },
    get failed() { return failed; },
    to,
    skip(ms = 400) { to(END, ms); },
    // Either way, for a player made with `keep`: back towards blank paper, or forward to the finished sheet.
    run(target, ms) {
      target = target >= 1 ? END : Math.max(EDGE * 1.01, target);
      run = { from: t, to: target, ms: Math.max(0, ms), start: performance.now() };
      if (!raf && !gone) raf = requestAnimationFrame(tick);
    },
    seek(v) { run = null; t = v >= 1 ? END : Math.max(EDGE * 1.01, v); render(); },
    destroy,
    fail() { if (!gone) { failed = true; destroy(); } },
  };
}
