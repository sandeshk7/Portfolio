import { useEffect, useRef } from 'react';

const COLOURS = ['#e32636', '#a66cff', '#99919f', '#b5122a'];

/** Ash and sparks drifting up behind the whole page. */
export default function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!, ctx = canvas.getContext('2d')!;
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0, height = 0, frame = 0, last = 0;
    const make = (anywhere: boolean) => ({
      x: Math.random() * width,
      y: anywhere ? Math.random() * height : height + 10,
      size: 0.6 + Math.random() * 1.7,
      rise: 8 + Math.random() * 26,
      sway: Math.random() * 6.28,
      colour: COLOURS[Math.floor(Math.random() * COLOURS.length)],
      alpha: 0.15 + Math.random() * 0.5,
    });
    let motes: ReturnType<typeof make>[] = [];

    const resize = () => {
      width = canvas.width = innerWidth;
      height = canvas.height = innerHeight;
      motes = Array.from({ length: width < 700 ? 18 : 48 }, () => make(true));
    };
    const tick = (now: number) => {
      const dt = Math.max(0, Math.min((now - last) / 1000, 0.05));
      last = now;
      ctx.clearRect(0, 0, width, height);
      motes.forEach((m, i) => {
        m.y -= m.rise * dt;
        m.sway += dt * 0.7;
        m.x += Math.sin(m.sway) * 9 * dt;
        if (m.y < -10) motes[i] = make(false);
        ctx.globalAlpha = m.alpha * (0.7 + 0.3 * Math.sin(m.sway * 3));
        ctx.fillStyle = m.colour;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.size, 0, 6.28);
        ctx.fill();
      });
      frame = requestAnimationFrame(tick);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      ctx.clearRect(0, 0, width, height);
      if (calm.matches || document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    resize();
    update();
    addEventListener('resize', resize);
    document.addEventListener('visibilitychange', update);
    calm.addEventListener('change', update);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', update);
      calm.removeEventListener('change', update);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-20 size-full opacity-70" />;
}
