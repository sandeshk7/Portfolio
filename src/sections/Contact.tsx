import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail } from 'lucide-react';
import { profile } from '../content';
import MoonScene from '../components/MoonScene';
import Reveal from '../components/Reveal';
import Seal from '../components/Seal';
import SealButton from '../components/SealButton';
import SectionHeading from '../components/SectionHeading';
import SocialLinks from '../components/SocialLinks';

export default function Contact() {
  const [sealed, setSealed] = useState(false);
  const section = useRef<HTMLElement>(null);
  const near = useInView(section, { once: true, margin: '600px 0px' });

  return (
    <section ref={section} id="contact" aria-labelledby="contact-title" className="section overflow-hidden bg-void max-lg:pb-[31rem]">
      {/* Beside the text on wide screens, below it on narrow ones. */}
      <div className="absolute bottom-0 left-0 right-0 h-[34rem] max-lg:[mask-image:linear-gradient(to_bottom,transparent,#000_35%)] lg:-right-[12%] lg:h-full lg:left-[34%] lg:[mask-image:linear-gradient(to_right,transparent,#000_30%)]">{near && <MoonScene open instant presence={0.8} centre={0.5} />}</div>
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-void),transparent_12rem)] lg:bg-[linear-gradient(to_bottom,var(--color-void),rgb(8_7_11/0.25)_25%,rgb(8_7_11/0.6)_75%,var(--color-void))]" />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[17rem] left-1/2 -mb-[min(54vw,13rem)] -ml-[min(54vw,13rem)] size-[min(108vw,26rem)] lg:bottom-auto lg:left-[73%] lg:top-1/2 lg:mb-0 lg:-ml-[min(60vw,26rem)] lg:-mt-[min(60vw,26rem)] lg:size-[min(120vw,52rem)]"
        initial={false}
        animate={sealed
          ? { scale: [1, 1.2, 0.96, 1], rotate: 360, opacity: 1, color: '#F2EDF5' }
          : { scale: 1, rotate: 0, opacity: 0.5, color: '#B5122A' }}
        transition={{ duration: sealed ? 1.8 : 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      >
        {/* A ring of script round the moon; the whole seal closes over it once the mail button is pressed. */}
        <Seal className="absolute inset-0 size-full [mask-image:radial-gradient(closest-side,transparent_77%,#000_78%)]" />
        <motion.div className="size-full" initial={false} animate={{ opacity: sealed ? 0.9 : 0 }} transition={{ duration: 0.8 }}>
          <Seal className="size-full" mark="封" />
        </motion.div>
      </motion.div>
      <div className="shell relative">
        <SectionHeading id="contact-title" kanji="終" intro="Have something in mind? Let's build it together.">
          Before the seal closes...
        </SectionHeading>
        <Reveal>
          <SealButton href={`mailto:${profile.email}`} onClick={() => setSealed(true)} className="min-h-16 px-10 text-base">
            <Mail aria-hidden="true" className="size-5" /> Email me
          </SealButton>
          <p role="status" className="mt-4 min-h-14 max-w-[44ch] text-ghost">
            {sealed && 'Your email app should now be open. If it is not, write to the address below.'}
          </p>
          <p className="mt-4 text-ash">Or write to me directly</p>
          <a href={`mailto:${profile.email}`} className="mt-1 inline-flex min-h-11 items-center break-all text-lg font-semibold transition-colors hover:text-phantom sm:text-2xl">
            {profile.email}
          </a>
          <SocialLinks className="mt-8" />
        </Reveal>
      </div>
    </section>
  );
}
