import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { journey } from '../content';
import SectionHeading from '../components/SectionHeading';

export default function Experience() {
  const path = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: path, offset: ['start 75%', 'end 60%'] });
  const length = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id="experience" aria-labelledby="experience-title" className="section overflow-hidden bg-gradient-to-b from-void via-chakra/35 to-void">
      <div className="shell relative">
        <SectionHeading id="experience-title" kanji="道">My journey</SectionHeading>
        <ol ref={path} className="relative max-w-4xl space-y-8 pl-14 sm:pl-20">
          <span aria-hidden="true" className="absolute bottom-4 left-5 top-4 w-px bg-maroon sm:left-7" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: length }}
            className="absolute bottom-4 left-5 top-4 -ml-px w-[3px] origin-top bg-death shadow-[0_0_16px_2px_rgb(227_38_54/0.75)] sm:left-7"
          />
          {journey.map(({ date, title, text }) => (
            <motion.li
              key={title}
              className="relative border border-phantom/20 bg-shadow/70 p-7 sm:p-9"
              initial={{ opacity: 0, x: 50, boxShadow: '0 0 0px 0px rgba(166, 108, 255, 0)' }}
              whileInView={{ opacity: 1, x: 0, boxShadow: ['0 0 0px 0px rgba(166, 108, 255, 0)', '0 0 60px 2px rgba(166, 108, 255, 0.55)', '0 0 30px -12px rgba(166, 108, 255, 0.5)'] }}
              viewport={{ once: true, margin: '-120px 0px' }}
              transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1], boxShadow: { duration: 1.6 } }}
            >
              <svg aria-hidden="true" viewBox="-20 -20 40 40" fill="none" className="absolute -left-14 top-7 size-10 sm:-left-[4.5rem]">
                <circle r="18" className="fill-void stroke-death" strokeWidth="1.5" />
                <path d="M0-13 13 0 0 13-13 0Z" className="stroke-death" strokeWidth="1.2" />
                <circle r="4.500" className="fill-death" />
              </svg>
              <p className="text-sm text-ember">{date}</p>
              <h3 className="mt-2 text-balance text-2xl font-semibold uppercase">{title}</h3>
              <p className="mt-3 max-w-[60ch] text-ash">{text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
