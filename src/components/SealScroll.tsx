import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { ScrollScene } from '../scroll3d/scene';
import { spikes, spiral } from '../lib/sealShape';

// Ink in the site's phantom purple, so the scroll reads as part of the dark theme.
const INK = '#a66cff';
// Only characters the site's cut-down Japanese font already carries (the ring in Seal.tsx).
const SCRIPT = [...'屍鬼封尽死神魂印闇影終始心眼霊界呪縛解禁契約刻命'];

// Column heights, in characters, for the two blocks of script: stepped up and down like a written formula.
const BLOCKS = [
  [3, 3, 7, 7, 4, 4, 9, 9, 5, 5, 3, 3, 6, 6],
  [4, 4, 8, 8, 3, 3, 6, 6, 10, 10, 5, 5, 3, 3],
];

/** One block of dense brushed script: vertical columns of small characters of uneven height. */
function ScriptBlock({ heights, seed }: { heights: number[]; seed: number }) {
  return (
    <div aria-hidden="true" className="flex items-center gap-px font-jp text-[9px] leading-[1.05] opacity-70 sm:text-[10px]" style={{ color: INK }}>
      {heights.map((h, col) => (
        <span key={col} className="[writing-mode:vertical-rl]">
          {Array.from({ length: h }, (_, row) => SCRIPT[(seed * 7 + col * 5 + row * 3) % SCRIPT.length]).join('')}
        </span>
      ))}
    </div>
  );
}

/** A small square with a dot off each side. */
function SquareMark() {
  return (
    <svg viewBox="-20 -20 40 40" className="size-8 shrink-0" fill={INK} aria-hidden="true">
      <rect x="-7" y="-7" width="14" height="14" fill="none" stroke={INK} strokeWidth="2.5" />
      <circle cy="-15" r="2.6" />
      <circle cy="15" r="2.6" />
      <circle cx="-15" r="2.6" />
      <circle cx="15" r="2.6" />
    </svg>
  );
}

/** The seal drawn on the scroll: the brushed spiral, a ring of tiny script and eight spikes. The viewBox is just wide enough for the spike tips, so the seal can fill the scroll edge to edge. */
function SpiralSeal({ className }: { className?: string }) {
  const ring = Array.from({ length: 44 }, (_, i) => SCRIPT[(i * 7) % SCRIPT.length]);
  return (
    <svg viewBox="-213 -213 426 426" className={className} fill={INK} aria-hidden="true">
      <path d={spiral} />
      {[150, 128].map((r, k) => (
        <g key={r} fontFamily="var(--font-jp)" fontSize={k ? 17 : 19} textAnchor="middle">
          {ring.map((c, i) => <text key={i} transform={`rotate(${(i / ring.length) * 360 + k * 4}) translate(0 -${r})`}>{c}</text>)}
        </g>
      ))}
      {spikes.map((d, i) => <path key={i} d={d} transform={`rotate(${22.5 + i * 45})`} />)}
    </svg>
  );
}


// A low band: room for the row of link seals and little more.
const HEIGHT = 'h-[9.6rem] md:h-[10.4rem] lg:h-[12rem]';

/** The footer scroll in Three.js: it unrolls as the footer scrolls into view. Whatever is passed in (the row of link seals) sits in the middle of the paper once it is open. */
export default function SealScroll({ children }: { children: ReactNode }) {
  const host = useRef<HTMLDivElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const [flat, setFlat] = useState(false);

  useEffect(() => {
    let scene: ScrollScene | null = null, gone = false;
    // Three.js (about 130 KB compressed) is fetched only once the footer is within a screen or so
    // of view, so it never competes with the hero for the first load.
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      import('../scroll3d/scene').then(({ mountScrollScene }) => {
        if (gone || !host.current || !overlay.current) return;
        scene = mountScrollScene(host.current, overlay.current);
        if (!scene) setFlat(true);
      }).catch(() => setFlat(true));
    }, { rootMargin: '150% 0px' });
    near.observe(host.current!);
    return () => { gone = true; near.disconnect(); scene?.destroy(); };
  }, []);

  if (flat) return <FlatScroll>{children}</FlatScroll>;

  return (
    <div ref={host} className={`relative mx-auto w-full max-w-6xl ${HEIGHT}`}>
      {/* The row of link seals. The scene pins it to the middle of the paper, shrinks it a little if the paper is too narrow, and shows it once the roll has passed. */}
      <div ref={overlay} inert className="absolute left-1/2 top-1/2 w-max -translate-x-1/2 -translate-y-1/2 opacity-0">
        {children}
      </div>
    </div>
  );
}

/** Without WebGL: the same scroll, drawn flat in SVG and CSS. */
function FlatScroll({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto flex w-full max-w-6xl items-stretch drop-shadow-[0_0_40px_rgb(113_56_168/0.25)]">
      <Roller />
      <div className="relative flex flex-1 items-center justify-center gap-6 border-y border-chakra bg-[radial-gradient(ellipse_at_center,var(--color-charcoal),var(--color-shadow)_70%)] px-4 py-2 xl:justify-between md:px-8">
        {/* Faint fibres in the paper. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-60 [background:repeating-linear-gradient(90deg,transparent_0_3px,rgb(166_108_255/0.03)_3px_4px)]" />
        <SpiralSeal className="relative hidden size-32 shrink-0 animate-[turn_40s_linear_infinite] drop-shadow-[0_0_10px_rgb(166_108_255/0.5)] xl:block" />
        <div className="relative hidden items-center gap-4 2xl:flex">
          <SquareMark />
          <ScriptBlock heights={BLOCKS[0].slice(0, 8)} seed={1} />
        </div>
        <div className="relative shrink-0 py-2">{children}</div>
        <div className="relative hidden items-center gap-4 2xl:flex">
          <ScriptBlock heights={BLOCKS[1].slice(0, 8)} seed={2} />
          <SquareMark />
        </div>
        <SpiralSeal className="relative hidden size-32 shrink-0 animate-[turn_40s_linear_infinite_reverse] drop-shadow-[0_0_10px_rgb(166_108_255/0.5)] xl:block" />
      </div>
      <Roller />
    </div>
  );
}

function Roller() {
  return (
    <div aria-hidden="true" className="relative z-10 -my-3 w-4 shrink-0 rounded-full border border-maroon bg-[linear-gradient(90deg,var(--color-void),var(--color-maroon)_45%,var(--color-void))] sm:w-5" />
  );
}
