import { motion } from 'framer-motion';
import { about, profile } from '../content';
import Portrait from '../components/Portrait';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section overflow-hidden bg-void">
      <div className="shell relative">
        <SectionHeading id="about-title" kanji="魂">The soul behind the power</SectionHeading>
        <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,5fr)_1px_minmax(0,6fr)] lg:gap-14">
          <Reveal>
            <Portrait />
            <p className="mt-12 flex items-center justify-center gap-3 text-center text-sm text-ember">
              <motion.span
                aria-hidden="true"
                className="size-2 shrink-0 rotate-45 bg-death shadow-[0_0_12px_2px_rgb(227_38_54/0.7)]"
                animate={{ opacity: [1, 0.25, 1] }}
                transition={{ duration: 2.4, repeat: Infinity }}
              />
              <span className="uppercase">Soul identified — {profile.name}</span>
            </p>
          </Reveal>
          <motion.div
            aria-hidden="true"
            className="hidden h-full origin-top bg-gradient-to-b from-transparent via-death to-transparent shadow-[0_0_18px_2px_rgb(227_38_54/0.55)] lg:block"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-120px 0px' }}
            transition={{ duration: 1.4, ease: [0.2, 0.8, 0.2, 1] }}
          />
          <Reveal delay={0.15}>
            <div className="space-y-5 text-ash">
              {about.paragraphs.map((text, i) => <p key={text} className={i === 0 ? 'text-xl leading-relaxed text-ghost' : 'max-w-[60ch]'}>{text}</p>)}
            </div>
            <blockquote className="mt-10 text-balance text-2xl leading-snug text-phantom sm:text-3xl">{about.philosophy}</blockquote>
            <dl className="mt-10 grid gap-x-8 border-t border-maroon sm:grid-cols-3">
              {about.facts.map(([term, value, href]) => (
                <div key={term} className="border-b border-maroon py-4 sm:border-0">
                  <dt className="text-sm text-ash">{term}</dt>
                  <dd className="font-semibold">
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" className="underline decoration-phantom/50 underline-offset-4 transition-colors hover:text-phantom hover:decoration-phantom">{value}</a>
                    ) : value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
