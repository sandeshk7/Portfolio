/**
 * The footer scroll in Three.js, faced straight on. The paper is wound into a roll at its right
 * edge; as the visitor scrolls the footer into view the roll travels left and the paper
 * unwinds, and scrolling back up winds it again. On the paper, lines of script radiate from a
 * circle that holds the turning Eight Trigrams Seal. The HTML passed in (the links) is laid
 * over the paper where the scene leaves room, and only once the scroll is open.
 * It stops when off screen, and shows the scroll open and still while motion is off (lib/motion.ts).
 */
import * as THREE from 'three';
import { spikes } from '../lib/sealShape';
import { calm } from '../lib/motion';

const PHANTOM = '#a66cff';
const FONT = '"Noto Serif JP Seal", "Noto Serif JP", serif';
// Only characters the site's cut-down Japanese font carries (the ring in Seal.tsx).
const SCRIPT = [...'屍鬼封尽死神魂印闇影終始心眼霊界呪縛解禁契約刻命'];

/** The roll's core, and how much each wound layer of paper adds to it. */
// Thick paper on a stout core, so the roll reads as a real scroll.
const CORE = 14, THICK = 3.2;
const SEGMENTS = 320;
// Faced straight on: no lean back.
const TILT = 0;
const BORDER = 12;

export interface ScrollScene {
  destroy(): void;
}

interface Plan {
  w: number; h: number;
  seal: { x: number; y: number; r: number };
}

/** How far out from the seal's centre its clear heart reaches, where the links sit, as a share of its radius. */
export const HEART = 0.55;

/** Where things sit on the paper, in px from its top-left corner: the seal in the middle, as large as the borders allow. */
function plan(w: number, h: number): Plan {
  // Room inside the borders for the rope that binds the seal, as well as the seal itself.
  const r = Math.min(h / 2 - BORDER - 24, w * 0.4);
  return { w, h, seal: { x: w / 2, y: h / 2, r } };
}

/** The paper's face: dark ground, red borders, and rays of script from the circle. */
function paintPaper(p: Plan, scale: number) {
  const { w, h, seal } = p;
  const c = document.createElement('canvas');
  c.width = Math.round(w * scale);
  c.height = Math.round(h * scale);
  const g = c.getContext('2d')!;
  g.scale(scale, scale);

  const wash = g.createRadialGradient(seal.x, seal.y, 0, seal.x, seal.y, Math.max(w, h) * 0.7);
  wash.addColorStop(0, '#221a2c');
  wash.addColorStop(1, '#0f0c13');
  g.fillStyle = wash;
  g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(166,108,255,0.03)';
  for (let x = 0; x < w; x += 4) g.fillRect(x, 0, 1, h);

  // Rays of script, clipped to inside the borders.
  g.save();
  g.beginPath();
  g.rect(BORDER + 6, BORDER + 6, w - BORDER * 2 - 12, h - BORDER * 2 - 12);
  g.clip();
  g.fillStyle = 'rgba(166,108,255,0.78)';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const size = Math.max(9, Math.min(13, seal.r * 0.11));
  g.font = `900 ${size}px ${FONT}`;
  const rays = 28, reach = Math.hypot(w, h);
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2 + 0.06;
    g.save();
    g.translate(seal.x, seal.y);
    g.rotate(a);
    // Alternate rays start a little further out, as a brush would leave them.
    for (let d = seal.r + 16 + (i % 2) * size, n = 0; d < reach; d += size * 1.15, n++) {
      g.save();
      g.translate(d, 0);
      g.rotate(Math.PI / 2);
      g.fillText(SCRIPT[(i * 5 + n * 3) % SCRIPT.length], 0, 0);
      g.restore();
    }
    g.restore();
  }
  g.restore();

  // A faint circle under the rope that binds the seal, like the groove it has worn in the paper.
  g.strokeStyle = 'rgba(166,108,255,0.35)';
  g.lineWidth = 2;
  g.beginPath();
  g.arc(seal.x, seal.y, seal.r + 6, 0, Math.PI * 2);
  g.stroke();

  // Red borders, top and bottom, with a thin purple rule inside them.
  g.fillStyle = '#6e0b1f';
  g.fillRect(0, 0, w, BORDER);
  g.fillRect(0, h - BORDER, w, BORDER);
  g.fillStyle = 'rgba(166,108,255,0.45)';
  g.fillRect(0, BORDER + 3, w, 1);
  g.fillRect(0, h - BORDER - 4, w, 1);
  return c;
}

/** The seal, drawn from the same spike outlines as the intro, with a ring of script, round an open heart for the links. */
function paintSeal(px: number, blur = 0) {
  const c = document.createElement('canvas');
  c.width = c.height = px;
  const g = c.getContext('2d')!;
  if (blur) g.filter = `blur(${blur}px)`;
  g.translate(px / 2, px / 2);
  g.scale(px / 426, px / 426);
  // The heart, where the spiral would be: left open to the paper, with a ring round it for the links.
  const heart = 213 * HEART;
  g.strokeStyle = PHANTOM;
  g.lineWidth = 4;
  g.beginPath();
  g.arc(0, 0, heart, 0, Math.PI * 2);
  g.stroke();
  g.fillStyle = PHANTOM;
  spikes.forEach((d, i) => {
    g.save();
    g.rotate(((22.5 + i * 45) * Math.PI) / 180);
    g.fill(new Path2D(d));
    g.restore();
  });
  const ring = Array.from({ length: 40 }, (_, i) => SCRIPT[(i * 7) % SCRIPT.length]);
  g.textAlign = 'center';
  g.font = `900 19px ${FONT}`;
  ring.forEach((ch, i) => {
    g.save();
    g.rotate((i / ring.length) * Math.PI * 2);
    g.fillText(ch, 0, -146);
    g.restore();
  });
  return c;
}

function texture(canvas: HTMLCanvasElement) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** One strand of the rope: it circles the seal at radius `ring`, coiling round that circle `turns` times. */
class Strand extends THREE.Curve<THREE.Vector3> {
  constructor(private ring: number, private size: number, private turns: number, private phase: number) {
    super();
  }

  getPoint(t: number, out = new THREE.Vector3()) {
    const a = t * Math.PI * 2, b = a * this.turns + this.phase, r = this.ring + this.size * Math.cos(b);
    // Lifted so the coil rests on the paper rather than sinking into it.
    return out.set(r * Math.cos(a), r * Math.sin(a), this.size * (1 + Math.sin(b)));
  }
}

export function mountScrollScene(host: HTMLElement, overlay: HTMLElement): ScrollScene | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    return null;
  }
  // Follows the site's motion toggle (lib/motion.ts) and can change while the page is open.
  let still = calm.matches;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.domElement.setAttribute('aria-hidden', 'true');
  renderer.domElement.className = 'absolute inset-0 size-full';
  host.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 1, 20000);
  const rig = new THREE.Group();
  rig.rotation.x = TILT;
  scene.add(rig);

  scene.add(new THREE.AmbientLight('#ffffff', 0.9));
  const key = new THREE.DirectionalLight('#f2edf5', 2.2);
  key.position.set(-400, 300, 700);
  scene.add(key);
  const glowLight = new THREE.PointLight(PHANTOM, 2.5, 0, 0);
  rig.add(glowLight);

  // The paper: one geometry, its face painted in front and plain maroon behind (seen on the roll).
  const geo = new THREE.PlaneGeometry(1, 1, SEGMENTS, 1);
  const faceMat = new THREE.MeshStandardMaterial({ roughness: 0.92, side: THREE.FrontSide });
  const backMat = new THREE.MeshStandardMaterial({ color: '#3a0a16', roughness: 0.6, metalness: 0.1, side: THREE.BackSide });
  rig.add(new THREE.Mesh(geo, faceMat), new THREE.Mesh(geo, backMat));

  // The core the paper winds on, with lacquered red end caps.
  const capMat = new THREE.MeshStandardMaterial({ color: '#7a0d22', roughness: 0.3, metalness: 0.4 });
  const knobMat = new THREE.MeshStandardMaterial({ color: '#100d14', roughness: 0.4, metalness: 0.6, emissive: '#29153f', emissiveIntensity: 0.8 });
  const roll = new THREE.Group();
  const caps = [-1, 1].map(() => new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 40), capMat));
  const knobs = [-1, 1].map(() => new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 24), knobMat));
  // The rod itself, seen once the paper is all unwound off it.
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 32), capMat);
  roll.add(rod, ...caps, ...knobs);
  rig.add(roll);

  // The seal, with a soft blurred copy behind it for the glow.
  const sealMat = new THREE.MeshBasicMaterial({ transparent: true, toneMapped: false, depthWrite: false });
  const haloMat = new THREE.MeshBasicMaterial({ transparent: true, toneMapped: false, depthWrite: false, blending: THREE.AdditiveBlending });
  const seal = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), sealMat);
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), haloMat);
  rig.add(halo, seal);

  // The rope that binds the seal: two strands twisted round each other, laid in a ring round it.
  const ropeMat = new THREE.MeshStandardMaterial({ color: '#8f1a2c', roughness: 0.75, metalness: 0.05, emissive: '#29153f', emissiveIntensity: 0.5, transparent: true });
  const rope = new THREE.Group();
  rig.add(rope);
  /** Rebuilds the rope's strands to fit a seal of radius `ring`. */
  const knot = (ring: number) => {
    rope.children.forEach((m) => (m as THREE.Mesh).geometry.dispose());
    rope.clear();
    const strand = Math.max(3, ring * 0.026);
    const turns = Math.round((Math.PI * 2 * ring) / (strand * 6));
    [0, Math.PI].forEach((phase) => {
      rope.add(new THREE.Mesh(new THREE.TubeGeometry(new Strand(ring, strand, turns, phase), turns * 12, strand * 1.1, 8, true), ropeMat));
    });
  };

  let p: Plan | null = null;
  /** How much paper was last laid out, so a settled scroll is not re-laid every frame. */
  let laid = -1;
  let open = still ? 1 : 0, target = still ? 1 : 0;
  const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
  const anchor = new THREE.Vector3();

  const paintSealTextures = () => {
    sealMat.map?.dispose();
    haloMat.map?.dispose();
    sealMat.map = texture(paintSeal(1024));
    haloMat.map = texture(paintSeal(512, 10));
    sealMat.needsUpdate = haloMat.needsUpdate = true;
  };

  const resize = () => {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Far enough back that the host's own plane shows exactly w by h pixels.
    camera.position.set(0, 0, h / 2 / Math.tan((camera.fov * Math.PI) / 360));
    camera.updateProjectionMatrix();

    const paperW = w - 2 * Math.min(28, w * 0.04) - CORE * 4, paperH = h * 0.8;
    // The links sit in the seal's heart, so the overlay is scaled to fit that circle once it is measured.
    p = plan(paperW, paperH);
    // The icons are round, so the corners of their block can reach the ring without them touching it.
    const fit = (p.seal.r * HEART * 2 * 1.04) / Math.hypot(overlay.offsetWidth, overlay.offsetHeight);
    overlay.style.scale = String(Math.min(1.8, fit));
    faceMat.map?.dispose();
    faceMat.map = texture(paintPaper(p, Math.min(devicePixelRatio, 2)));
    faceMat.needsUpdate = true;

    // A shade thinner than the innermost wind of paper, so the two never fight for the same pixels.
    rod.scale.set(CORE - 1, paperH, CORE - 1);
    caps.forEach((c, i) => { c.position.y = (i ? 1 : -1) * (paperH / 2 + 3); });
    knobs.forEach((k, i) => { k.position.y = (i ? 1 : -1) * (paperH / 2 + 10); });
    const s = p.seal.r * 2 * 0.98;
    seal.scale.set(s, s, 1);
    halo.scale.set(s * 1.06, s * 1.06, 1);
    knot(p.seal.r + 6);
    laid = -1;
    draw(performance.now() / 1000);
  };

  /** Lays the paper out flat up to `shown` px in from its right edge, and winds the rest round the roll to its left. */
  const wind = (shown: number) => {
    if (!p) return;
    const { w, h } = p, x0 = -w / 2;
    const B = THICK / Math.PI;
    const rest = w - shown;
    const outer = Math.sqrt(CORE * CORE + B * rest);
    const cx = w / 2 - shown, cz = outer;
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const cols = SEGMENTS + 1;
    for (let i = 0; i < cols; i++) {
      const s = (i / SEGMENTS) * w;
      let x: number, z: number;
      const d = w - s;
      if (d <= shown) {
        x = x0 + s; z = 0;
      } else {
        // On a spiral that tightens towards the core: radius from the paper used, angle in closed form.
        const u = d - shown, r = Math.sqrt(Math.max(CORE * CORE, outer * outer - B * u)), a = (2 * (outer - r)) / B;
        x = cx - r * Math.sin(a);
        z = cz - r * Math.cos(a);
      }
      // Row 0 is the top edge, row 1 the bottom.
      pos.setXYZ(i, x, h / 2, z);
      pos.setXYZ(i + cols, x, -h / 2, z);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    // The texture's u runs along the paper, which PlaneGeometry already gives it.

    roll.position.set(cx, 0, cz);
    caps.forEach((c) => c.scale.set(outer + 2, 6, outer + 2));
    knobs.forEach((k) => k.scale.set(CORE * 0.9, 10, CORE * 0.9));

    // The seal, and the links in its heart, show once the roll has passed it.
    const sx = x0 + p.seal.x, sy = h / 2 - p.seal.y;
    const clear = clamp((shown - (w - p.seal.x + p.seal.r)) / 60);
    seal.position.set(sx, sy, 0.6);
    halo.position.set(sx, sy, 0.4);
    rope.position.set(sx, sy, 0);
    ropeMat.opacity = clear;
    rope.visible = clear > 0;
    sealMat.opacity = clear;
    haloMat.opacity = clear * 0.8;
    glowLight.position.set(sx, sy, p.seal.r * 0.8);
    glowLight.intensity = clear * 2.6;

    const show = clear;
    overlay.style.opacity = String(show);
    overlay.style.pointerEvents = show > 0.9 ? 'auto' : 'none';
    overlay.toggleAttribute('inert', show < 0.9);
    anchor.set(sx, sy, 1);
  };

  const place = () => {
    // Pin the links to the seal's heart, wherever the pointer's tilt has carried it.
    rig.updateMatrixWorld();
    const v = anchor.clone().applyMatrix4(rig.matrixWorld).project(camera);
    overlay.style.left = `${((v.x + 1) / 2) * host.clientWidth}px`;
    overlay.style.top = `${((1 - v.y) / 2) * host.clientHeight}px`;
  };

  const progress = () => {
    // Shut while the footer is still below the fold; open once all of it is on screen.
    const r = host.getBoundingClientRect();
    return clamp((innerHeight - r.top - r.height * 0.15) / (r.height * 0.95));
  };

  const draw = (t: number) => {
    if (!p) return;
    if (!still) {
      open += (target - open) * 0.09;
      if (Math.abs(target - open) < 0.0005) open = target;
      seal.rotation.z = halo.rotation.z = -t * ((Math.PI * 2) / 40);
      tilt.x += (tilt.tx - tilt.x) * 0.06;
      tilt.y += (tilt.ty - tilt.y) * 0.06;
      rig.rotation.set(TILT + tilt.x, tilt.y, 0);
    }
    // Ease the unwinding so the roll slows as it lays the last of the paper down.
    const e = 1 - (1 - open) ** 2;
    // Re-lay the paper only when it has moved: once open and settled, each frame just turns the seal.
    const shown = e * p.w;
    if (shown !== laid) {
      wind(shown);
      laid = shown;
    }
    place();
    renderer.render(scene, camera);
  };

  const onScroll = () => { if (!still) target = progress(); };
  const onPointer = (e: PointerEvent) => {
    if (still) return;
    const r = host.getBoundingClientRect();
    tilt.ty = ((e.clientX - r.left) / r.width - 0.5) * 0.08;
    tilt.tx = ((e.clientY - r.top) / r.height - 0.5) * 0.05;
  };
  const onLeave = () => { tilt.tx = tilt.ty = 0; };
  addEventListener('scroll', onScroll, { passive: true });
  host.addEventListener('pointermove', onPointer);
  host.addEventListener('pointerleave', onLeave);

  let frame = 0, visible = false;
  const start = performance.now();
  const loop = () => {
    frame = requestAnimationFrame(loop);
    draw((performance.now() - start) / 1000);
  };
  /** Runs the scene while it is on screen with motion on; with motion off, lays it open and still. */
  const update = () => {
    cancelAnimationFrame(frame);
    still = calm.matches;
    if (still) {
      open = target = 1;
      tilt.x = tilt.y = tilt.tx = tilt.ty = 0;
      rig.rotation.set(TILT, 0, 0);
      draw((performance.now() - start) / 1000);
    } else if (visible) {
      onScroll();
      loop();
    }
  };
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    update();
  });
  io.observe(host);
  calm.addEventListener('change', update);

  const ro = new ResizeObserver(resize);
  ro.observe(host);
  ro.observe(overlay);
  paintSealTextures();
  resize();
  // The script needs the Japanese font; paint again once it has loaded.
  document.fonts.load(`900 20px ${FONT}`).then(() => { paintSealTextures(); resize(); }).catch(() => {});

  return {
    destroy() {
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      removeEventListener('scroll', onScroll);
      calm.removeEventListener('change', update);
      host.removeEventListener('pointermove', onPointer);
      host.removeEventListener('pointerleave', onLeave);
      scene.traverse((o) => { if (o instanceof THREE.Mesh) o.geometry.dispose(); });
      [faceMat, backMat, capMat, knobMat, sealMat, haloMat, ropeMat].forEach((m) => { m.map?.dispose(); m.dispose(); });
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
