import { useState } from 'react';
import { Mail } from 'lucide-react';
import { profile } from '../content';
import Reveal from '../components/Reveal';
import SealButton from '../components/SealButton';
import SectionHeading from '../components/SectionHeading';

export default function Contact() {
  const [sealed, setSealed] = useState(false);

  return (
    <section id="contact" aria-labelledby="contact-title" className="section overflow-hidden bg-void !pt-[clamp(4rem,8vw,6rem)] !pb-6">
      <div className="shell relative">
        <SectionHeading id="contact-title" kanji="終" intro="Have something in mind? Let's build it together.">
          Before the seal closes...
        </SectionHeading>
        <Reveal>
          <SealButton href={`mailto:${profile.email}`} onClick={() => setSealed(true)} className="min-h-16 px-10 text-base">
            <Mail aria-hidden="true" className="size-5" /> Email me
          </SealButton>
          <p role="status" className="mt-4 min-h-14 max-w-[44ch] text-ghost">
            {sealed && `Your email app should now be open. If it is not, write to ${profile.email}.`}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
