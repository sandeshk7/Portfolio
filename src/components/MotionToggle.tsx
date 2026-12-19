import { Pause, Play } from 'lucide-react';
import { setMotion, useCalm } from '../lib/motion';

/** Turns every animation on the page on or off: the 3D scenes, particles, cursor glow and CSS motion. The choice is remembered. */
export default function MotionToggle() {
  const still = useCalm();
  return (
    <button
      type="button"
      onClick={() => setMotion(still)}
      aria-pressed={!still}
      title={still ? 'Turn motion on' : 'Turn motion off'}
      className="fixed bottom-6 left-6 z-30 inline-flex min-h-11 items-center gap-2 rounded-full border border-phantom/40 bg-void/80 px-4 text-sm text-ghost backdrop-blur-sm transition-colors hover:border-phantom hover:text-phantom"
    >
      {still ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}
      Motion {still ? 'off' : 'on'}
    </button>
  );
}
