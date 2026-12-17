import { motion } from 'framer-motion';

interface Props {
  id: string;
  children: string;
  /** Japanese for the idea behind the section; decoration only. */
  kanji: string;
  intro?: string;
}

export default function SectionHeading({ id, children, kanji, intro }: Props) {
  return (
    <div className="relative mb-14 lg:mb-20">
      <span aria-hidden="true" className="pointer-events-none absolute -top-16 right-0 select-none font-jp text-[clamp(7rem,18vw,15rem)] leading-none text-chakra/45">
        {kanji}
      </span>
      <motion.h2
        id={id}
        initial={{ opacity: 0, y: 34, filter: 'blur(10px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-80px 0px' }}
        transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
        className="relative max-w-4xl text-balance text-[clamp(2rem,5.2vw,4.25rem)] font-semibold uppercase leading-[1.08]"
      >
        {children}
      </motion.h2>
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-80px 0px' }}
        transition={{ duration: 1, delay: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
        className="relative mt-6 flex origin-left items-center"
      >
        <span className="h-0.5 w-28 bg-crimson" />
        <span className="ml-1.5 size-2 rotate-45 border border-death" />
      </motion.div>
      {intro && <p className="relative mt-6 max-w-[58ch] text-ash">{intro}</p>}
    </div>
  );
}
