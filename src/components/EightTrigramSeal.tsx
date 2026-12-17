import { motion } from 'framer-motion';
import { spikes, spiral, spiralLine } from '../lib/sealShape';

/** Seconds from the first stroke until the seal has locked. */
export const SEAL_TIME = 2.3;

const LOCK = 1.65;

/** The Eight Trigrams Seal, performed once: the spiral is brushed, eight spikes of script strike round it, it locks. Intro.tsx spins it. */
export default function EightTrigramSeal({ className }: { className?: string }) {
  return (
    <svg viewBox="-210 -210 420 420" className={className} overflow="visible" aria-hidden="true">
      <mask id="spiral-brush" maskUnits="userSpaceOnUse" x="-115" y="-115" width="230" height="230">
        <motion.path
          d={spiralLine}
          fill="none"
          stroke="#fff"
          strokeWidth="24"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.95, ease: [0.5, 0, 0.3, 1] }}
        />
      </mask>
      <path d={spiral} fill="currentColor" mask="url(#spiral-brush)" />

      {spikes.map((d, i) => (
        <g key={d} transform={`rotate(${22.5 + i * 45})`}>
          <motion.path
            d={d}
            fill="currentColor"
            initial={{ opacity: 0, y: -46, scale: 1.4 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.75 + i * 0.09, duration: 0.22, ease: [0.5, 0, 0.9, 0.6] }}
          />
        </g>
      ))}

      {/* The shock as it locks. */}
      <motion.circle
        r="200"
        fill="none"
        stroke="var(--color-phantom)"
        strokeWidth="5"
        initial={{ opacity: 0, scale: 0.35 }}
        animate={{ opacity: [0, 0.9, 0], scale: [0.35, 1, 1.35] }}
        transition={{ delay: LOCK + 0.3, duration: 0.65, ease: 'easeOut' }}
      />
    </svg>
  );
}
