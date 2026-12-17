import { useRef, useState, type FormEvent } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Send } from 'lucide-react';
import { profile } from '../content';
import { sendMessage, type Message } from '../lib/sendMessage';
import MoonScene from '../components/MoonScene';
import Reveal from '../components/Reveal';
import Seal from '../components/Seal';
import SealButton from '../components/SealButton';
import SectionHeading from '../components/SectionHeading';
import SocialLinks from '../components/SocialLinks';

type State = 'idle' | 'sending' | 'sent' | 'drafted' | 'failed';

const NOTES: Record<State, string> = {
  idle: '',
  sending: 'Sealing your message…',
  sent: 'The seal is closed. Your message is on its way.',
  drafted: 'Your email app should now be open with the message ready to send. If it is not, write to the address on this page.',
  failed: 'The message could not be sent. Please try again, or write to the address on this page.',
};

const FIELDS = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name', placeholder: 'Your name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', placeholder: 'you@example.com' },
  { name: 'subject', label: 'Subject', type: 'text', autoComplete: 'off', placeholder: 'What is it about?' },
];

export default function Contact() {
  const [state, setState] = useState<State>('idle');
  const section = useRef<HTMLElement>(null);
  const near = useInView(section, { once: true, margin: '600px 0px' });
  const sealed = state === 'sent' || state === 'drafted';

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as unknown as Message;
    setState('sending');
    try {
      const result = await sendMessage(data);
      setState(result);
      if (result === 'sent') form.reset();
    } catch {
      setState('failed');
    }
  };

  return (
    <section ref={section} id="contact" aria-labelledby="contact-title" className="section overflow-hidden bg-void">
      <div className="absolute inset-y-0 left-0 right-0 lg:-right-[12%] lg:left-[34%] lg:[mask-image:linear-gradient(to_right,transparent,#000_30%)]">{near && <MoonScene open instant presence={0.8} centre={0.5} />}</div>
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_bottom,var(--color-void),rgb(8_7_11/0.25)_25%,rgb(8_7_11/0.6)_75%,var(--color-void))]" />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 lg:left-[73%] -ml-[min(60vw,26rem)] -mt-[min(60vw,26rem)] size-[min(120vw,52rem)]"
        initial={false}
        animate={sealed
          ? { scale: [1, 1.2, 0.96, 1], rotate: 360, opacity: 1, color: '#F2EDF5' }
          : { scale: state === 'sending' ? 0.94 : 1, rotate: 0, opacity: 0.5, color: '#B5122A' }}
        transition={{ duration: sealed ? 1.8 : 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      >
        {/* A ring of script round the moon; the whole seal closes over it once a message is sent. */}
        <Seal className="absolute inset-0 size-full [mask-image:radial-gradient(closest-side,transparent_77%,#000_78%)]" />
        <motion.div className="size-full" initial={false} animate={{ opacity: sealed ? 0.9 : 0 }} transition={{ duration: 0.8 }}>
          <Seal className="size-full" mark="封" />
        </motion.div>
      </motion.div>
      <div className="shell relative">
        <SectionHeading id="contact-title" kanji="終" intro="Have something in mind? Let's build it together.">
          Before the seal closes...
        </SectionHeading>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-20">
          <Reveal>
            <form onSubmit={submit} className="grid gap-5 border border-crimson/50 bg-void/90 p-6 shadow-[0_0_70px_-20px_rgb(181_18_42/0.8)] sm:grid-cols-2 sm:p-10">
              {FIELDS.map(({ label, ...field }) => (
                <label key={field.name} className={`grid gap-2 text-sm font-medium ${field.name === 'subject' ? 'sm:col-span-2' : ''}`}>
                  {label}
                  <input {...field} required maxLength={200} className="field text-base font-normal" />
                </label>
              ))}
              <label className="grid gap-2 text-sm font-medium sm:col-span-2">
                Message
                <textarea name="message" required rows={6} maxLength={4000} placeholder="Tell me what you want to build" className="field resize-y text-base font-normal" />
              </label>
              <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
                <SealButton disabled={state === 'sending'}>Send message <Send aria-hidden="true" className="size-4" /></SealButton>
                <p role="status" className={`min-w-0 flex-1 basis-56 text-base ${state === 'failed' ? 'text-ember' : 'text-ghost'}`}>{NOTES[state]}</p>
              </div>
            </form>
          </Reveal>
          <Reveal delay={0.15} className="self-end">
            <p className="text-ash">Or write to me directly</p>
            <a href={`mailto:${profile.email}`} className="mt-2 flex min-h-11 items-center gap-3 break-all text-lg font-semibold transition-colors hover:text-phantom">
              <Mail aria-hidden="true" className="size-5 shrink-0 text-death" /> {profile.email}
            </a>
            <SocialLinks className="mt-8" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
