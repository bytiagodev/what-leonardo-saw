// A ball on a table under a round lamp. For every point on the table the shader works out how much of the
// lamp the ball hides, which is all a soft shadow is, and hatches the paper by that much.
// The view has no vanishing point, so a place on the screen and a place in the scene convert by hand.
export const TILT = 0.34, DEPTH = 1.1; // how far the view looks down; how far the lamp stands in front of the ball

const FRAG = `precision highp float;
uniform vec2 size; uniform vec2 mid; uniform float unit; uniform vec4 lamp; uniform float dpr;
const float T = ${TILT};
const vec3 INK = vec3(.051,.102,.133), WHITE = vec3(.961,.976,.973);

// The part of the lamp's disc (radius a) hidden by the ball's disc (radius b), their centres d apart, all as angles.
float hidden(float a, float b, float d) {
  if (d >= a + b) return 0.;
  if (d <= abs(a - b)) return a <= b ? 1. : (b * b) / (a * a);
  float x = (d*d + a*a - b*b) / (2.*d*a), y = (d*d + b*b - a*a) / (2.*d*b);
  float k = .5 * sqrt(max(0., (a+b-d)*(d+a-b)*(d-a+b)*(d+a+b)));
  return (a*a*acos(clamp(x,-1.,1.)) + b*b*acos(clamp(y,-1.,1.)) - k) / (3.14159 * a * a);
}

float strokes(vec2 p, vec2 n, float gap, float dark) {
  p += .9 * vec2(sin(p.y * .031 + p.x * .013), sin(p.x * .027));
  float d = abs(fract(dot(p, n) / gap) - .5) * gap, w = dark * gap * .5;
  return dark < .02 ? 0. : (1. - smoothstep(w - .55, w + .55, d)) * smoothstep(.02, .1, dark);
}

// Darkness in three passes, the first slanting as a left-handed man slants it.
float hatch(vec2 p, float k) {
  float a = strokes(p, vec2(.74, .67), 6.4, min(.52, k * .62));
  float b = strokes(p, vec2(.95, .31), 6.9, .4 * smoothstep(.45, 1., k));
  float c = strokes(p, vec2(.45, .89), 5.6, .3 * smoothstep(.78, 1.08, k));
  return max(a, max(b, c));
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, gl_FragCoord.y) / dpr, q = (px - mid) / unit;
  vec3 up = vec3(0., cos(T), -sin(T)), into = vec3(0., -sin(T), -cos(T));
  vec3 o = vec3(q.x, 0., 0.) + up * q.y - into * 30., c = vec3(0., 1., 0.), L = lamp.xyz;
  float R = lamp.w, ink = 0., white = 0.;

  vec3 oc = o - c;
  float b = dot(oc, into), disc = b * b - dot(oc, oc) + 1.;
  float rim = length(oc - into * b); // distance from the middle of the ball, on screen
  if (disc > 0.) {
    vec3 p = o + into * (-b - sqrt(disc)), n = p - c, l = L - p;
    float far = length(l), s = clamp(R / far, .002, .98), h = dot(n, l) / far;
    float e = h > s ? h : h < -s ? 0. : (h + s) * (h + s) / (4. * s);
    float back = .13 * max(0., -n.y) + .05; // light thrown up from the table
    float dark = 1. - pow(min(1., e + back), .75);
    ink = hatch(px, dark * 1.12);
    white = strokes(px, vec2(.74, .67), 5., .75 * smoothstep(.72, 1., e));
    ink *= 1. - white;
  } else {
    float t = o.y / sin(T);
    vec3 p = o + into * t, l = L - p, m = c - p;
    float dl = length(l), dm = length(m);
    float k = hidden(asin(min(.999, R / dl)), asin(min(.999, 1. / dm)), acos(clamp(dot(l, m) / (dl * dm), -1., 1.)));
    if (dl < dm) k = 0.;
    k *= clamp(1.25 - .055 * length(p.xz), 0., 1.);
    ink = hatch(px, k * 1.02);
  }
  ink = max(ink, 1. - smoothstep(.5, 1.3, abs(rim - 1.) * unit));

  // The lamp itself.
  vec2 at = vec2(L.x, L.y * cos(T) - L.z * sin(T));
  float r = length(q - at) - R, glow = 1. - smoothstep(-.6, .6, r * unit);
  vec4 col = vec4(INK, 1.) * ink;
  col = mix(col, vec4(WHITE, 1.), white);
  col = mix(col, vec4(WHITE, 1.), glow);
  col = mix(col, vec4(INK, 1.), 1. - smoothstep(.4, 1.3, abs(r) * unit));
  gl_FragColor = col;
}`;

export function lampOn(canvas) {
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false });
  if (!gl) return null;
  const make = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, make(gl.VERTEX_SHADER, 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }'));
  gl.attachShader(prog, make(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(prog, 0, 'p');
  gl.vertexAttribPointer(gl.getAttribLocation(prog, 'p'), 2, gl.FLOAT, false, 0, 0);
  const u = (n) => gl.getUniformLocation(prog, n);
  return ({ w, h, mid, unit, x, y, r }) => {
    const dpr = Math.min(2, devicePixelRatio || 1), W = Math.round(w * dpr), H = Math.round(h * dpr);
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    gl.viewport(0, 0, W, H);
    gl.uniform2f(u('size'), w, h);
    gl.uniform2f(u('mid'), mid[0], h - mid[1]);
    gl.uniform1f(u('unit'), unit);
    gl.uniform1f(u('dpr'), dpr);
    gl.uniform4f(u('lamp'), x, y, DEPTH, r);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}
