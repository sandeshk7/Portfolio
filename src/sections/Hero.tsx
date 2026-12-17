import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { profile } from '../content';
import MoonScene from '../components/MoonScene';
import SealButton from '../components/SealButton';

/** The name, one letter at a time, rising out of smoke. */
function Title({ open }: { open: boolean }) {
  let n = 0;
  return (
    <h1 aria-label={profile.name} className="text-[clamp(2.5rem,11.5vw,5.5rem)] lg:text-[clamp(3.5rem,6.6vw,6.75rem)] font-bold uppercase leading-[0.98] tracking-[0.01em] [text-shadow:0_4px_40px_rgb(8_7_11/0.9)]">
      {profile.name.split(' ').map((word) => (
        <span key={word} aria-hidden="true" className="inline-block whitespace-nowrap not-last:mr-[0.26em]">
          {[...word].map((letter, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={{ opacity: 0, y: '0.5em', filter: 'blur(16px)' }}
              animate={open ? { opacity: 1, y: 0, filter: 'blur(0px)' } : undefined}
              transition={{ duration: 0.9, delay: 0.55 + n++ * 0.035, ease: [0.2, 0.8, 0.2, 1] }}
            >
              {letter}
            </motion.span>
          ))}
        </span>
      ))}
    </h1>
  );
}

export default function Hero({ open, instant }: { open: boolean; instant: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const sceneY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: open ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.9, delay, ease: [0.2, 0.8, 0.2, 1] as const },
  });

  return (
    <section ref={ref} id="home" className="relative flex min-h-svh flex-col justify-end overflow-hidden bg-void pt-[max(15rem,39svh)] lg:pt-[max(17rem,48svh)]">
      <motion.div style={{ y: sceneY }} className="absolute inset-0">
        <MoonScene open={open} instant={instant} />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_46%_at_50%_84%,rgb(8_7_11/0.92)_35%,transparent),linear-gradient(to_top,var(--color-void),transparent_16%)]" />
      <motion.div style={{ y: textY, opacity }} className="shell relative pb-6 sm:pb-10 text-center">
        <Title open={open} />
        <motion.p {...enter(1.15)} className="mt-5 text-sm font-semibold uppercase tracking-[0.22em] text-ember sm:text-base">
          {profile.roles.map((role, i) => (
            <span key={role} className="inline-block">
              {i > 0 && <span aria-hidden="true" className="mx-3 text-muted max-xs:hidden">|</span>}
              {role}
            </span>
          ))}
        </motion.p>
        <motion.p {...enter(1.3)} className="mx-auto mt-6 text-balance text-lg uppercase leading-snug tracking-[0.06em] sm:text-2xl">
          {profile.tagline.map((line) => <span key={line} className="inline-block px-1.5">{line}</span>)}
        </motion.p>
        <motion.p {...enter(1.45)} className="mx-auto mt-4 max-w-[56ch] text-balance text-ash">{profile.intro}</motion.p>
        <motion.div {...enter(1.6)} className="mt-6 flex flex-wrap justify-center gap-3 sm:mt-8 sm:gap-4">
          <SealButton href="#about">Enter my domain <ArrowDown className="size-4" /></SealButton>
          <SealButton href="#projects" look="secondary">Explore my work</SealButton>
        </motion.div>
      </motion.div>
    </section>
  );
}
