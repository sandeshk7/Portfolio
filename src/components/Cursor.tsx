import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useCalm } from '../lib/motion';

/** Chakra light that trails the pointer: a small ring, and a wide glow on the page. */
export default function Cursor() {
  const [active, setActive] = useState(false);
  const [hot, setHot] = useState(false);
  const still = useCalm();
  const x = useMotionValue(-400), y = useMotionValue(-400);
  const ring = { stiffness: 420, damping: 34 }, glow = { stiffness: 70, damping: 22 };
  const rx = useSpring(x, ring), ry = useSpring(y, ring), gx = useSpring(x, glow), gy = useSpring(y, glow);

  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches || still) {
      setActive(false);
      return;
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      x.set(e.clientX);
      y.set(e.clientY);
      setActive(true);
      setHot(!!(e.target as Element).closest?.('a, button, input, textarea, canvas'));
    };
    addEventListener('pointermove', move, { passive: true });
    return () => removeEventListener('pointermove', move);
  }, [x, y, still]);

  if (!active) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      <motion.div style={{ x: gx, y: gy }} className="absolute -left-72 -top-72 size-[36rem] bg-[radial-gradient(closest-side,rgb(113_56_168/0.16),transparent)]" />
      <motion.div style={{ x: rx, y: ry }} className="absolute left-0 top-0">
        <span className={`absolute -left-4 -top-4 size-8 rounded-full border transition duration-300 ${hot ? 'scale-150 border-death shadow-[0_0_18px_rgb(227_38_54/0.8)]' : 'border-phantom/60 shadow-[0_0_14px_rgb(166_108_255/0.5)]'}`} />
      </motion.div>
    </div>
  );
}
