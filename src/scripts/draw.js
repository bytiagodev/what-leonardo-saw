// The sheet draws itself (docs/engine-notes.md, "The player").
// A canvas lies over the stage image, in the same place inside the camera layer, so it moves with the camera. It
// holds the blank (the sheet with his ink taken out) and uncovers the image beneath wherever the order map says the
// ink has arrived: alpha = smoothstep(t - edge, t, order). Order 255 means the blank is the scan there: never drawn.
// The real image is an ordinary <img>, so if anything fails the reader sees the finished sheet.
//
// With `ink` in place of `blank` (the lifted sheets, scripts/build-lift.mjs) the canvas holds his ink alone, with
// nothing behind it, and shows it wherever its time has come: ink * (1 - smoothstep(t - edge, t, order)). The image
// beneath must then be hidden until `finished`, or the ink would lie on itself. `size` is the canvas in device
// pixels, so the drawing and the image that follows it are the same size on screen.
//
//   const p = play(host, { blank, order, from, after, onframe })   or   play(host, { ink, order, size })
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
//   software: true                                 allow a software-rendered context (the check tools' ?draw=, headless)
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
  vec4 b = texture2D(blank, v);
  a *= b.a;
  gl_FragColor = vec4(b.rgb * a, a);
}`;

const FRAG_INK = `precision mediump float;
uniform sampler2D blank; uniform sampler2D order; uniform float t; varying vec2 v;
void main() {
  gl_FragColor = texture2D(blank, v) * (1.0 - smoothstep(t - ${EDGE}, t, texture2D(order, v).r));
}`;

// Whether this browser can run the player at all. Asked once. A feature test, not a trial context: creating and
// losing a WebGL context only to ask cost half a second on a slow phone at load (task 23), and the player creates
// its own anyway, falling back to the finished sheet if that fails.
// Refused once (software rendering), it is not asked again: every margin drawing would cost another context.
let support = null, refused = false;
export function canDraw() {
  if (support !== null) return support;
  support = typeof WebGLRenderingContext !== 'undefined' && typeof createImageBitmap === 'function';
  return support;
}

// The largest texture to upload: 2048 on phones.
export function textureCap() { return innerWidth < 768 ? 2048 : 4096; }

// Fetched, then decoded off the main thread into a bitmap, so the upload to the GPU does not decode a large image in
// the middle of another sheet's drawing (a 150 to 250ms frame). No colour conversion: the order map's values are
// times, and a colour profile applied to them would move them.
async function load(src, signal, premultiplyAlpha = 'none') {
  const res = await fetch(src, { signal, priority: 'high' });
  if (!res.ok) throw new Error(`${src}: ${res.status}`);
  const blob = await res.blob();
  return createImageBitmap(blob, { premultiplyAlpha, colorSpaceConversion: 'none' });
}

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  // Not asked for its status here: asking waits for the compile. A failure shows at the link.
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

export function play(host, { blank, ink = null, size = null, order, from = 0, after = null, under = null, onframe = null, keep = false, software = false }) {
  // Time 0 is ink there from the start (a `paper` region): it shows from the first frame, so t starts past the edge.
  // From 1 or more the sheet starts finished (the epilogue's un-drawing).
  let t = from >= 1 ? END : Math.max(from, EDGE * 1.01), gl = null, canvas = null, texs = [], raf = 0, run = null, gone = false, failed = false;
  const abort = new AbortController();
  let images = null;
  let finish;
  const finished = new Promise((r) => { finish = r; });

  const render = () => {
    if (!gl) return;
    if (!gl.program || gl.isContextLost()) return; // not set up yet, or the page is being left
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
    // A context refused before any texture (software rendering) is simply dropped: losing it took 300ms in software.
    if (gl && texs.length) {
      const g = gl, x = texs;
      const free = () => { for (const tex of x) g.deleteTexture(tex); g.getExtension('WEBGL_lose_context')?.loseContext(); };
      if (window.requestIdleCallback) requestIdleCallback(free, { timeout: 400 }); else setTimeout(free, 200);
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
    if (!canDraw() || (refused && !software)) { failed = true; destroy(); return false; }
    // The context first, before anything is fetched. A browser that would draw in software (no graphics acceleration)
    // gets none: there the drawing ran at a few frames a second and cost half a second of blocked page at load, so the
    // sheet is simply shown, and its drawing files are never downloaded (task 23).
    canvas = document.createElement('canvas');
    canvas.className = 'stage-ink';
    canvas.setAttribute('aria-hidden', 'true');
    gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: true, failIfMajorPerformanceCaveat: !software });
    // The flag is not always honoured (a browser started with software rendering allowed): the renderer's name says.
    if (gl && !software) {
      const info = gl.getExtension('WEBGL_debug_renderer_info');
      const name = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
      if (/swiftshader|llvmpipe|software|basic render/i.test(name)) { refused = failed = true; destroy(); return false; }
    }
    if (!gl) { refused ||= !software; failed = true; destroy(); return false; }
    // `under` is the image the blank covers: it must be there before any ink is uncovered.
    const scan = under && !(under.complete && under.naturalWidth) ? new Promise((resolve, reject) => { under.addEventListener('load', resolve, { once: true }); under.addEventListener('error', reject, { once: true }); }) : null;
    try { images = await Promise.all([ink ? load(ink, abort.signal, 'premultiply') : load(blank, abort.signal), load(order, abort.signal), scan]); }
    catch { failed = true; destroy(); return false; }
    // The scan decoded before the drawing starts, so its first paint is not a long frame in the middle of it.
    // decode() can hang in a background tab, hence the limit.
    if (under?.decode) await Promise.race([under.decode().catch(() => {}), new Promise((r) => setTimeout(r, 600))]);
    if (gone) return false;
    canvas.width = size?.[0] ?? images[0].width;
    canvas.height = size?.[1] ?? images[0].height;
    // The setup is spread over several short tasks rather than one long one (task 23: on a fast machine with a good
    // graphics card it was a single 650ms task): the shaders compile in parallel and are waited for a frame at a time,
    // and each texture is uploaded in a task of its own.
    const breathe = () => new Promise((r) => setTimeout(r, 0));
    try {
      const prog = gl.createProgram();
      gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, ink ? FRAG_INK : FRAG));
      gl.linkProgram(prog);
      const parallel = gl.getExtension('KHR_parallel_shader_compile');
      // Polled on a short timer, not on frames: a throttled tab (3 frames a second) would hold the setup for seconds.
      if (parallel) while (!gl.getProgramParameter(prog, parallel.COMPLETION_STATUS_KHR)) { await new Promise((r) => setTimeout(r, 16)); if (gone) return false; }
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
      await breathe();
      if (gone) return false;
      gl.useProgram(prog);
      gl.program = prog;
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, 'p');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      texs = [texture(gl, images[0], 0)];
      await breathe();
      if (gone) return false;
      texs.push(texture(gl, images[1], 1));
      await breathe();
      if (gone) return false;
      images.forEach((b) => b?.close?.());
      images = null;
      gl.uniform1i(gl.getUniformLocation(prog, 'blank'), 0);
      gl.uniform1i(gl.getUniformLocation(prog, 'order'), 1);
      gl.disable(gl.BLEND);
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
