import { motion, useScroll, useTransform } from 'framer-motion';

/** Scroll progress as a seal closing around its character. Pressing it returns to the top. */
export default function SealMeter() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.04], [0, 1]);
  const glow = useTransform(scrollYProgress, [0.9, 1], ['rgb(153 145 159)', 'rgb(227 38 54)']);

  return (
    <motion.a
      href="#home"
      aria-label="Back to top"
      style={{ opacity }}
      className="fixed bottom-6 right-6 z-30 hidden size-14 rounded-full bg-void/80 lg:block"
    >
      <svg viewBox="-30 -30 60 60" fill="none" className="size-full">
        <circle r="26" className="stroke-maroon" strokeWidth="2" />
        <motion.circle r="26" transform="rotate(-90)" className="stroke-death" strokeWidth="2.5" style={{ pathLength: scrollYProgress }} />
        <path d="M0-30v8M0 22v8M-30 0h8M22 0h8" className="stroke-void" strokeWidth="3" />
        <motion.text y="8" fontFamily="var(--font-jp)" fontSize="22" textAnchor="middle" style={{ fill: glow }}>封</motion.text>
      </svg>
    </motion.a>
  );
}
