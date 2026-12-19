/**
 * The Infinite Tsukuyomi behind the opening and the final seal: a red moon that is
 * an eye, the God Tree with its sleepers, smoke and flame, in one fragment shader.
 * It renders below full size, stops when off screen, and draws a single still when
 * the visitor prefers reduced motion.
 */
import { paintTree, soften } from './paint';
import { calm } from '../lib/motion';

const VERTEX = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }';

const FRAGMENT = `
precision highp float;
uniform vec2 res; uniform float time, reveal, presence, height; uniform vec2 point;
uniform sampler2D tree0, glow;

const vec3 VOID = vec3(0.031, 0.027, 0.043);
const vec3 CRIMSON = vec3(0.71, 0.07, 0.165);
const vec3 DEATH = vec3(0.89, 0.149, 0.212);
const vec3 SPIRIT = vec3(0.443, 0.22, 0.659);
const vec3 PHANTOM = vec3(0.651, 0.424, 1.0);
const vec3 GHOST = vec3(0.949, 0.929, 0.961);

float hash(vec2 p) { p = fract(p * vec2(0.10317, 0.11369) + 0.0713); p += dot(p, p.yx + 33.337); return fract((p.x + p.y) * p.x * 7.137); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= 0.5; }
  return v;
}

/** The eye on the moon: ripples, with three tomoe riding each of three rings. 1 where it is black. */
float eye(vec2 q, float spin) {
  float len = length(q), ang = atan(q.y, q.x), px = 0.006;
  float mark = smoothstep(0.1 + px, 0.1 - px, len);
  for (int i = 0; i < 3; i++) {
    float k = float(i), ring = 0.3 + k * 0.235;
    mark = max(mark, smoothstep(0.011 + px, 0.011 - px, abs(len - ring)));
    // Fold the circle into three, so one tomoe is drawn three times.
    float turn = ang - spin * (mod(k, 2.0) < 0.5 ? 1.0 : -0.7) - k * 1.05;
    float a = mod(turn, 2.0944) - 0.6;
    float size = 0.083 + k * 0.006;
    vec2 head = vec2(len * cos(a) - ring, len * sin(a));
    mark = max(mark, smoothstep(size + px, size - px, length(head)));
    // The tail sweeps along the ring, its outer edge level with the head, to a curved point.
    float reach = 0.112 / ring + 0.065, along = clamp(a / reach, 0.0, 1.0);
    float tail = size * mix(1.0, 0.03, pow(along, 0.72));
    vec2 off = vec2((a - along * reach) * len, len - ring - (size - tail) * (1.0 + 0.22 * along * along));
    mark = max(mark, smoothstep(tail + px, tail - px, length(off)));
  }
  return mark;
}

void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * res) / res.y;
  float aspect = res.x / res.y;
  float low = p.y + 0.5;
  float radius = min(0.3, aspect * 0.4);

  // Smoke, in two slow layers.
  vec2 q = p * 1.7;
  float warp = fbm(q + vec2(time * 0.03, -time * 0.05));
  float smoke = fbm(q * 1.4 + warp * 1.8 + vec2(-time * 0.02, -time * 0.07));
  vec3 col = VOID;
  col += SPIRIT * 0.42 * smoothstep(0.42, 0.95, smoke) * (0.35 + 0.65 * (1.0 - low));
  col += CRIMSON * 0.34 * smoothstep(0.5, 0.95, warp) * smoothstep(0.9, 0.0, abs(p.x) * 0.9);

  // The moon, and the light it pours over everything.
  vec2 moon = p - point * 0.006 - vec2(0.0, 0.5 - height);
  float d = length(moon) / radius;
  float rise = smoothstep(0.0, 0.5, reveal);
  vec2 way = normalize(moon + 0.0001);
  float shafts = fbm(way * 4.0 + time * 0.04) * fbm(way * 9.0 - time * 0.03);
  float outside = smoothstep(0.985, 1.01, d);
  col += DEATH * exp(-max(d - 1.0, 0.0) * 2.6) * outside * 0.5 * rise;
  col += mix(DEATH, GHOST, 0.2) * shafts * 1.5 * exp(-max(d - 1.0, 0.0) * 0.9) * outside * smoothstep(0.3, 0.8, reveal);
  float craters = fbm(moon * 9.0 / radius * 0.3 + 3.0);
  float bulge = sqrt(max(0.0, 1.0 - d * d));
  vec3 face = mix(CRIMSON * 0.5, DEATH * 1.06, bulge) * (0.72 + 0.5 * craters);
  face += DEATH * 0.35 * smoothstep(0.55, 0.0, d);
  // It spins as it opens, then settles into a slow turn.
  float opening = smoothstep(0.3, 0.95, reveal);
  float mark = eye(moon / radius, time * 0.12 + (1.0 - opening) * (1.0 - opening) * 7.0) * smoothstep(0.3, 0.6, reveal);
  face = mix(face, VOID * 0.9, mark * 0.96);
  face += mix(DEATH, GHOST, 0.35) * smoothstep(0.93, 1.0, d) * 0.5;
  col = mix(col, face, smoothstep(1.0, 0.988, d) * rise);

  // The God Tree reaches in from both edges; the right side is larger and lower, so they do not match.
  float right = step(0.0, p.x), span = clamp(aspect * 0.52, 0.46, 0.92) * mix(1.0, 1.1, right);
  vec2 sway = vec2(sin(time * 0.35 + p.y * 3.0), cos(time * 0.3 + p.x * 4.0)) * 0.0022;
  vec2 shift = p - point * vec2(0.016, 0.01) + sway;
  vec2 uv = vec2((aspect * 0.5 - abs(shift.x)) / span + 0.02, (0.5 - shift.y) / span - mix(0.03, 0.09, right));
  float inside = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0) * smoothstep(0.02, 0.14, abs(p.x));
  vec4 tree = texture2D(tree0, uv) * inside;
  float soft = texture2D(glow, uv).r * inside;
  float drift = fbm(p * 3.0 + vec2(0.0, -time * 0.12));
  float appear = smoothstep(drift - 0.12, drift + 0.14, smoothstep(0.15, 0.85, reveal) * 1.25 - 0.1);
  float near = exp(-max(d - 1.0, 0.0) * 0.8);
  vec3 bark = VOID * 0.6 + mix(SPIRIT, GHOST, 0.45) * pow(tree.g, 1.3) * 0.6;
  bark = mix(bark, bark * vec3(1.5, 0.5, 0.55), near * 0.8);
  bark += DEATH * smoothstep(0.95, 0.4, soft) * (0.12 + tree.g) * near * 0.95;
  col = mix(col, bark, tree.r * appear * presence);

  // Purple flame along the floor.
  vec2 up = vec2(p.x * 3.4, p.y * 1.5 - time * 0.34);
  float tongue = fbm(up + vec2(fbm(up * 1.3 + 4.0) * 1.1, 0.0));
  float fire = smoothstep(low * 1.25 + 0.16, low * 1.25 + 0.62, tongue) * 0.85 * smoothstep(0.1, 0.8, reveal);
  col += mix(SPIRIT, PHANTOM, fire * fire) * fire * 0.9;

  col *= 1.0 - 0.5 * smoothstep(0.5, 1.25, length(p * vec2(0.85, 1.0)));
  col *= smoothstep(0.0, 0.3, reveal);
  col += (hash(gl_FragCoord.xy + fract(time) * 61.0) - 0.5) * 0.022;
  gl_FragColor = vec4(col, 1.0);
}`;

export interface Scene {
  /** Starts the reveal; instant skips it. */
  begin(instant?: boolean): void;
  destroy(): void;
}

export function mountScene(canvas: HTMLCanvasElement, { presence = 1, centre }: { presence?: number; centre?: number } = {}): Scene | null {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const art = paintTree(), soft = soften(art);
  let at: Record<string, WebGLUniformLocation | null> = {};
  // Nothing is drawn until the shader is built; see build().
  let ready = false, alive = true;
  const parallel = gl.getExtension('KHR_parallel_shader_compile');

  /**
   * Starts compiling the shader and returns at once. The shader is large, and asking whether it
   * linked forces the browser to finish compiling on the spot, which froze the page for hundreds of
   * milliseconds. With KHR_parallel_shader_compile we poll each frame until the GPU process is done;
   * without it we still wait a frame, so the work lands in its own task, away from page start-up.
   */
  const build = () => {
    ready = false;
    const program = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    const wait = () => {
      if (!alive || gl.isContextLost()) return;
      if (parallel && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
        requestAnimationFrame(wait);
        return;
      }
      if (!setup(program)) return;
      ready = true;
      resize();
      update();
    };
    requestAnimationFrame(wait);
  };

  const setup = (program: WebGLProgram) => {
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;
    gl.useProgram(program);
    at = Object.fromEntries(['res', 'time', 'reveal', 'presence', 'height', 'point', 'tree0', 'glow'].map((n) => [n, gl.getUniformLocation(program, n)]));
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const p = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(p);
    gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    [art, soft].forEach((image, unit) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    });
    gl.uniform1i(at.tree0, 0);
    gl.uniform1i(at.glow, 1);
    gl.uniform1f(at.presence, presence);
    return true;
  };

  let frame = 0, last = 0, time = 8, reveal = 0, started = false, visible = false, slow = 0, quality = 1;
  const point = { x: 0, y: 0, tx: 0, ty: 0 };

  const draw = () => {
    if (!ready) return;
    gl.uniform2f(at.res, canvas.width, canvas.height);
    gl.uniform1f(at.time, time);
    gl.uniform1f(at.reveal, reveal);
    // How far down the moon sits. On a phone it rises to clear the name.
    gl.uniform1f(at.height, centre ?? (canvas.width < canvas.height * 0.8 ? 0.265 : 0.365));
    gl.uniform2f(at.point, point.x, point.y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    // Enough pixels for the eye to stay crisp, few enough for a phone.
    const scale = Math.min(devicePixelRatio || 1, 1.5) * quality;
    const cap = Math.min(1, Math.sqrt((w < 700 ? 420_000 : 1_300_000) * quality / (w * h * scale * scale)));
    canvas.width = Math.round(w * scale * cap);
    canvas.height = Math.round(h * scale * cap);
    gl.viewport(0, 0, canvas.width, canvas.height);
    draw();
  };
  const tick = (now: number) => {
    const gap = Math.max(0, (now - last) / 1000), dt = Math.min(gap, 0.05);
    last = now;
    time += dt;
    if (started) reveal = Math.min(1, reveal + dt / 2.2);
    point.x += (point.tx - point.x) * Math.min(1, dt * 3);
    point.y += (point.ty - point.y) * Math.min(1, dt * 3);
    // Drop resolution if this machine cannot keep up.
    slow = gap > 0.03 && gap < 0.5 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 40 && quality > 0.4) {
      quality *= 0.7;
      slow = 0;
      resize();
    }
    draw();
    frame = requestAnimationFrame(tick);
  };
  const update = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    if (calm.matches) {
      reveal = 1;
      draw();
    } else if (visible && !document.hidden) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };
  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    point.tx = (e.clientX / innerWidth) * 2 - 1;
    point.ty = 1 - (e.clientY / innerHeight) * 2;
  };
  const lost = (e: Event) => {
    e.preventDefault();
    cancelAnimationFrame(frame);
  };
  const restored = () => build();

  const sizes = new ResizeObserver(resize);
  const views = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  sizes.observe(canvas);
  views.observe(canvas);
  addEventListener('pointermove', move, { passive: true });
  document.addEventListener('visibilitychange', update);
  calm.addEventListener('change', update);
  canvas.addEventListener('webglcontextlost', lost);
  canvas.addEventListener('webglcontextrestored', restored);
  build();

  return {
    begin(instant) {
      started = true;
      if (instant) {
        reveal = 1;
        draw();
      }
    },
    destroy() {
      alive = false;
      cancelAnimationFrame(frame);
      sizes.disconnect();
      views.disconnect();
      removeEventListener('pointermove', move);
      document.removeEventListener('visibilitychange', update);
      calm.removeEventListener('change', update);
      canvas.removeEventListener('webglcontextlost', lost);
      canvas.removeEventListener('webglcontextrestored', restored);
    },
  };
}
