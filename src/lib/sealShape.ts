/** Brush outlines for the Eight Trigrams Seal: a heavy spiral inside a broken ring of script with eight spikes. */

/** A brush stroke as points of [across, outward, width]. Width 0 is a point. */
type Stroke = [number, number, number][];

const RING = 119;
const fix = (n: number) => n.toFixed(1);

/** Turns a stroke into an outline, bending it round the ring. */
function outline(stroke: Stroke, flip: number) {
  const pts = stroke.map(([x, y, w]) => {
    const a = (x * flip) / RING, r = RING + y;
    return [r * Math.sin(a), -r * Math.cos(a), w * 0.68];
  });
  const side = (s: number) => pts.map(([x, y, w], i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [x - ((b[1] - a[1]) / len) * w * s, y + ((b[0] - a[0]) / len) * w * s];
  });
  // Corners are softened a little, as ink does, while both ends stay sharp.
  const soft = (line: number[][]) => line.slice(1, -1).map((p, i) => {
    const before = line[i], after = line[i + 2], k = 0.3;
    const mix = (q: number[]) => `${fix(p[0] + (q[0] - p[0]) * k)} ${fix(p[1] + (q[1] - p[1]) * k)}`;
    return `L${mix(before)}Q${fix(p[0])} ${fix(p[1])} ${mix(after)}`;
  }).join('');
  const end = pts[pts.length - 1];
  return `M${fix(pts[0][0])} ${fix(pts[0][1])}${soft(side(1))}L${fix(end[0])} ${fix(end[1])}${soft(side(-1).reverse())}Z`;
}

// Each spike: wings that hug the ring, then characters stacked to a point.
const SPIKES: Stroke[][] = [
  [
    [[-43, 3, 0], [-33, 1, 5], [-24, 6, 7], [-16, 4, 7], [-11, 14, 6], [-15, 33, 0]],
    [[40, 0, 0], [30, 5, 5], [20, 2, 7], [12, 9, 7], [13, 28, 0]],
    [[-7, 8, 0], [1, 17, 7], [-4, 30, 6], [5, 38, 5], [9, 33, 0]],
    [[-12, 37, 0], [-3, 43, 6], [10, 41, 5], [6, 52, 5], [-7, 51, 0]],
    [[9, 55, 0], [0, 60, 6], [-9, 57, 0]],
    [[7, 80, 0], [1, 69, 6], [-3, 62, 4], [-11, 72, 0]],
    [[-29, 10, 0], [-24, 14, 5], [-22, 22, 0]],
  ],
  [
    [[-42, 0, 0], [-31, 5, 6], [-21, 1, 7], [-13, 8, 6], [-12, 24, 0]],
    [[43, 4, 0], [34, 0, 5], [25, 6, 7], [15, 3, 8], [9, 14, 6], [14, 32, 0]],
    [[-9, 10, 0], [5, 19, 8], [-8, 31, 7], [7, 41, 8], [-5, 53, 7], [4, 63, 6], [-2, 84, 0]],
    [[-15, 30, 0], [-12, 38, 5], [-15, 46, 0]],
    [[11, 47, 0], [8, 55, 5], [12, 65, 0]],
    [[24, 12, 0], [21, 17, 5], [24, 24, 0]],
  ],
  [
    [[-44, 2, 0], [-35, 5, 5], [-26, 0, 6], [-17, 6, 8], [-10, 4, 6], [-6, 17, 0]],
    [[42, 2, 0], [31, 0, 6], [22, 7, 7], [14, 5, 6], [15, 21, 0]],
    [[9, 8, 0], [4, 17, 8], [-5, 24, 6], [-11, 37, 6], [-3, 50, 6], [8, 43, 5], [7, 30, 5], [-3, 24, 0]],
    [[-5, 51, 0], [3, 59, 6], [-3, 67, 5], [5, 75, 7], [1, 87, 0]],
    [[-17, 15, 0], [-15, 23, 5], [-20, 31, 0]],
    [[14, 49, 0], [11, 56, 4], [14, 63, 0]],
  ],
  [
    [[-41, 3, 0], [-32, 0, 6], [-22, 6, 7], [-14, 2, 6], [-9, 11, 0]],
    [[44, 0, 0], [33, 5, 6], [23, 1, 7], [15, 7, 7], [17, 25, 0]],
    [[-17, 9, 0], [-9, 20, 7], [-10, 39, 7], [1, 21, 7], [4, 43, 8], [13, 31, 0]],
    [[-13, 51, 0], [-4, 46, 5], [5, 52, 7], [-3, 62, 6], [4, 70, 5], [-5, 86, 0]],
    [[10, 57, 0], [8, 64, 5], [12, 73, 0]],
    [[-28, 10, 0], [-23, 15, 5], [-24, 25, 0]],
  ],
];

/** One path for each of the eight spikes, clockwise. The second half mirrors the first so no neighbours match. */
export const spikes = Array.from({ length: 8 }, (_, i) => SPIKES[i % 4].map((s) => outline(s, i < 4 ? 1 : -1)).join(''));

const TURNS = 2.04, STEPS = 140, INNER = 33, OUTER = 94;
/** How much of the spiral is its rounded start. */
const TIP = 0.02;
const steps = [...Array.from({ length: 8 }, (_, i) => TIP * (i / 8) ** 2), ...Array.from({ length: STEPS + 1 }, (_, i) => TIP + (1 - TIP) * (i / STEPS))];
const at = (t: number, shift = 0) => {
  const a = t * TURNS * Math.PI * 2 - 0.2, r = INNER + t * (OUTER - INNER) + shift;
  return `${fix(r * Math.cos(a))} ${fix(r * Math.sin(a))}`;
};
// Full and even through the turns, round where the brush lands, drawn out to a point where it lifts.
const brush = (t: number) => (7.6 + 1.2 * Math.sin(t * 9)) * Math.sqrt(1 - Math.max(0, 1 - t / TIP) ** 2) * Math.min(1, (1 - t) * 6.5) ** 0.8;

export const spiral = `M${[...steps.map((t) => at(t, brush(t))), ...steps.map((t) => at(t, -brush(t))).reverse()].join('L')}Z`;
export const spiralLine = `M${steps.map((t) => at(t)).join('L')}`;
