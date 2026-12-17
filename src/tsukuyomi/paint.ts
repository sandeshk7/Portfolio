/**
 * Paints one side of the God Tree onto a canvas as data for the shader, not as a
 * picture: red marks where the tree and its cocoons are, green how light each part is.
 * Branches enter from the left edge; the shader mirrors them for the right.
 */
type Pt = readonly [number, number];

const SIZE = 1024;

function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

const ink = (light: number, alpha = 1) => `rgba(255, ${Math.round(Math.max(0, Math.min(255, light)))}, 0, ${alpha})`;

export function paintTree(): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = SIZE;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, SIZE, SIZE);
  ctx.scale(SIZE / 1000, SIZE / 1000);
  ctx.lineCap = 'round';
  const random = seeded(41);
  const between = (a: number, b: number) => a + random() * (b - a);

  const curve = (a: Pt, b: Pt, c: Pt, t: number): Pt => {
    const u = 1 - t;
    return [u * u * a[0] + 2 * u * t * b[0] + t * t * c[0], u * u * a[1] + 2 * u * t * b[1] + t * t * c[1]];
  };
  /** A limb that tapers to a point, with grain along it and twigs growing from it. */
  const limb = (a: Pt, b: Pt, c: Pt, width: number, depth: number) => {
    const left: Pt[] = [], right: Pt[] = [];
    for (let i = 0; i <= 26; i++) {
      const t = i / 26, [x, y] = curve(a, b, c, t), [x2, y2] = curve(a, b, c, t + 0.01);
      const len = Math.hypot(x2 - x, y2 - y) || 1;
      const w = (width / 2) * (1 - t) ** 0.8 * (1 + 0.14 * Math.sin(t * 23 + a[1])) + 0.8;
      left.push([x - ((y2 - y) / len) * w, y + ((x2 - x) / len) * w]);
      right.push([x + ((y2 - y) / len) * w, y - ((x2 - x) / len) * w]);
    }
    ctx.beginPath();
    [...left, ...right.slice().reverse()].forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.fillStyle = ink(16);
    ctx.fill();
    for (let g = 0; g < width / 6; g++) {
      const k = random();
      ctx.beginPath();
      left.slice(0, 20).forEach(([x, y], i) => {
        const px = x + (right[i][0] - x) * k, py = y + (right[i][1] - y) * k;
        if (i) ctx.lineTo(px, py);
        else ctx.moveTo(px, py);
      });
      ctx.lineWidth = between(1, 3);
      ctx.strokeStyle = ink(between(30, 100), 0.6);
      ctx.stroke();
    }
    if (depth === 0) return;
    const twigs = depth === 2 ? 5 : 3;
    for (let i = 0; i < twigs; i++) {
      const t = 0.28 + (i / twigs) * 0.64, p = curve(a, b, c, t), q = curve(a, b, c, t + 0.02);
      const angle = Math.atan2(q[1] - p[1], q[0] - p[0]) + (i % 2 ? 1 : -1) * between(0.45, 0.95);
      const reach = width * between(2.2, 3.4) * (1.1 - t * 0.5);
      limb(p, [p[0] + Math.cos(angle) * reach * 0.6, p[1] + Math.sin(angle) * reach * 0.6], [p[0] + Math.cos(angle + 0.3) * reach, p[1] + Math.sin(angle + 0.3) * reach], width * (1 - t) ** 0.8 * 0.62 + 4, depth - 1);
    }
  };

  limb([-40, 560], [190, 250], [660, 96], 120, 2);
  limb([-40, 800], [150, 560], [400, 440], 84, 2);
  limb([-40, 260], [120, 120], [330, 10], 66, 1);

  /** A sleeper wrapped in cloth, hung by a cord. */
  const cocoon = (x: number, from: number, drop: number, size: number) => {
    const y = from + drop;
    ctx.save();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = ink(90);
    ctx.beginPath();
    ctx.moveTo(x + between(-6, 6), from);
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.translate(x, y);
    ctx.scale(size, size);
    ctx.beginPath();
    // Hung upright: cord, head, shoulders, then tapering to the feet.
    ctx.moveTo(0, -6);
    ctx.bezierCurveTo(16, -4, 18, 22, 13, 32);
    ctx.bezierCurveTo(30, 42, 29, 82, 19, 118);
    ctx.bezierCurveTo(14, 142, 8, 156, 0, 164);
    ctx.bezierCurveTo(-8, 156, -14, 142, -19, 118);
    ctx.bezierCurveTo(-29, 82, -30, 42, -13, 32);
    ctx.bezierCurveTo(-18, 22, -16, -4, 0, -6);
    const cloth = ctx.createLinearGradient(-28, 0, 28, 0);
    cloth.addColorStop(0, ink(24));
    cloth.addColorStop(0.62, ink(84));
    cloth.addColorStop(1, ink(190));
    ctx.fillStyle = cloth;
    ctx.fill();
    ctx.clip();
    for (let i = 0; i < 15; i++) {
      const h = -2 + i * 11.5, tilt = (i % 2 ? 1 : -1) * between(5, 12);
      ctx.beginPath();
      ctx.moveTo(-32, h - tilt);
      ctx.quadraticCurveTo(0, h + 9, 32, h + tilt);
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = ink(6, 0.85);
      ctx.stroke();
      ctx.translate(0, 2);
      ctx.strokeStyle = ink(200, 0.35);
      ctx.lineWidth = 0.9;
      ctx.stroke();
      ctx.translate(0, -2);
    }
    ctx.restore();
  };
  cocoon(70, 480, 60, 1.25);
  cocoon(196, 330, 110, 1.05);
  cocoon(318, 235, 60, 0.82);
  cocoon(438, 170, 120, 0.7);
  cocoon(560, 125, 60, 0.52);
  cocoon(150, 640, 70, 0.95);
  cocoon(285, 505, 90, 0.72);
  return canvas;
}

/** A soft copy, used for rim light. Shrinking and stretching blurs it in every browser. */
export function soften(source: HTMLCanvasElement): HTMLCanvasElement {
  let from = source;
  for (const size of [256, 96, 128]) {
    const next = document.createElement('canvas');
    next.width = next.height = size;
    const ctx = next.getContext('2d')!;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(from, 0, 0, size, size);
    from = next;
  }
  return from;
}
