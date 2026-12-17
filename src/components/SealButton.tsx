import type { PointerEvent, ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const LOOK = {
  primary: 'border-crimson bg-crimson text-ghost hover:bg-death',
  secondary: 'border-crimson bg-void/50 text-ghost hover:border-phantom',
};

interface Props {
  children: ReactNode;
  look?: keyof typeof LOOK;
  href: string;
  onClick?: () => void;
  className?: string;
}

/** A link that looks like a button and leans towards the pointer. */
export default function SealButton({ children, look = 'primary', href, onClick, className = '' }: Props) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const spring = { stiffness: 220, damping: 16 };
  const shared = {
    style: { x: useSpring(x, spring), y: useSpring(y, spring) },
    whileHover: { scale: 1.03 },
    whileTap: { scale: 0.98 },
    onPointerMove: (e: PointerEvent<HTMLElement>) => {
      if (e.pointerType !== 'mouse') return;
      const box = e.currentTarget.getBoundingClientRect();
      x.set((e.clientX - box.left - box.width / 2) * 0.22);
      y.set((e.clientY - box.top - box.height / 2) * 0.3);
    },
    onPointerLeave: () => {
      x.set(0);
      y.set(0);
    },
    className: `inline-flex min-h-13 items-center justify-center gap-3 rounded-[2px] border px-7 text-sm font-semibold uppercase tracking-[0.12em] transition-[background-color,border-color,box-shadow] duration-300 hover:shadow-[0_0_34px_-2px_rgb(113_56_168/0.95)] ${LOOK[look]} ${className}`,
  };
  return <motion.a href={href} onClick={onClick} {...shared}>{children}</motion.a>;
}
