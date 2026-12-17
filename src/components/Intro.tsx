import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import EightTrigramSeal, { SEAL_TIME } from './EightTrigramSeal';

/** Darkness, then the Eight Trigrams Seal is drawn as it spins, locks and breaks open. Any key, tap or scroll skips it. */
export default function Intro({ onDone }: { onDone: () => void }) {
  const [shown, setShown] = useState(true);
  const [ready, setReady] = useState(false);

  // Preparing the hero behind this screen holds up the browser, so stay dark until its first frames are through.
  useEffect(() => {
    let timer = 0;
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        timer = window.setTimeout(() => setReady(true), 60);
      });
    });
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const end = () => {
      setShown(false);
      onDone();
    };
    const timer = ready ? setTimeout(end, SEAL_TIME * 1000) : undefined;
    const events = ['pointerdown', 'keydown', 'wheel', 'touchmove'] as const;
    events.forEach((e) => addEventListener(e, end, { passive: true, once: true }));
    return () => {
      clearTimeout(timer);
      events.forEach((e) => removeEventListener(e, end));
    };
  }, [onDone, ready]);

  return (
    <AnimatePresence>
      {shown && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-40 grid place-items-center bg-void"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {ready && <motion.div
            className="absolute size-[min(120vw,56rem)] bg-[radial-gradient(closest-side,rgb(113_56_168/0.5),rgb(74_7_21/0.25)_55%,transparent)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.5, 0.5, 1] }}
            transition={{ duration: SEAL_TIME, times: [0, 0.3, 0.75, 0.9] }}
          />}
          <motion.div
            className="relative size-[min(86vw,74svh,36rem)] text-death drop-shadow-[0_0_16px_rgb(227_38_54/0.75)]"
            exit={{ scale: 1.9 }}
            transition={{ duration: 0.8, ease: [0.3, 0, 0.2, 1] }}
          >
            {/* Turns about its own centre, apart from the scaling above, so it never leaves its place. */}
            <motion.div className="size-full" animate={{ rotate: 360 }} transition={{ duration: 3.2, ease: 'linear', repeat: Infinity }}>
              {ready && <EightTrigramSeal className="block size-full" />}
            </motion.div>
          </motion.div>
          <p className="absolute bottom-6 text-sm text-ash">Press any key or tap to enter</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
