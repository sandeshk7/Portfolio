import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Intro from './components/Intro';
import Navbar from './components/Navbar';
import Cursor from './components/Cursor';
import Particles from './components/Particles';
import SealMeter from './components/SealMeter';
import MotionToggle from './components/MotionToggle';
import { calm, useCalm } from './lib/motion';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Services from './sections/Services';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

export default function App() {
  // The opening plays on every load, except while motion is off (the toggle, or the system setting until one is chosen).
  const [skipped] = useState(() => calm.matches);
  const still = useCalm();
  const [open, setOpen] = useState(skipped);
  const finish = useCallback(() => setOpen(true), []);

  return (
    <MotionConfig reducedMotion={still ? 'always' : 'never'}>
      <a href="#main" className="fixed left-4 top-4 z-50 -translate-y-24 bg-crimson px-4 py-2 focus:translate-y-0">Skip to content</a>
      {!skipped && <Intro onDone={finish} />}
      <Particles />
      <Cursor />
      <Navbar />
      <main id="main" className="relative z-10">
        <Hero open={open} instant={skipped} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Services />
        <Contact />
      </main>
      <Footer />
      {/* The floating controls, in a landmark of their own so screen readers can find them. */}
      <aside aria-label="Page controls">
        <SealMeter />
        <MotionToggle />
      </aside>
    </MotionConfig>
  );
}
