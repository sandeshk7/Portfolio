import { useEffect, useRef } from 'react';
import { animate, motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useCalm } from '../lib/motion';
import { profile } from '../content';
import Seal from './Seal';

// Traced over public/portrait.webp, in its own 900 by 985 units. A different picture needs these redrawn.
const EYES = [
  {
    open: 'M371 309.500C376 305 382 301 390 299.500C400 298 411 299 417 303C421 305.500 425 308 427.500 310.500C420 311 410 311.500 404 313C396 315 384 315 378 312.500Z',
    iris: [395.5, 301.5, 13.6],
    lid: 'M361 313C368 305 378 296.500 392 294C404 293 417 298 429 310.500C420 314.500 408 317 396 317C382 317 370 315 361 313Z',
    lash: 'M358 313C369 316 383 317.200 396 316.800C408 316.400 420 314.500 430 310C421 317 409 320 396 320.300C382 320.500 369 318 358 313Z',
    skin: ['#c98861', '#bf7a55', '#8a5138'],
  },
  {
    open: 'M491.500 309.800C495 305 500 301.500 508 299.500C518 297.800 530 298 537 300C542 302.500 545.500 306 548.500 308.800C543 311.500 536 313.300 528 313.500C520 313.800 516 311.500 511 310.500C504 310 497 310.200 491.500 309.800Z',
    iris: [522.4, 300.6, 13.4],
    lid: 'M490 310.500C500 298 513 293.300 526 294C540 295.500 552 304 561 312.500C550 315.500 536 317 524 317C510 317 498 314 490 310.500Z',
    lash: 'M489 310C498 314.300 511 316.400 524 316.800C537 317 551 315.800 564 312.500C552 318 538 320.500 524 320.300C510 320 498 317 489 310Z',
    skin: ['#8f563b', '#c58059', '#dd9d71'],
  },
] as const;

const LID_TOP = 294;
const EMBERS = [[12, 5.5, 0], [24, 7, 2.4], [39, 6, 4.1], [58, 7.5, 1.2], [73, 5.8, 3.3], [88, 6.6, 0.7]];

/** The drawn portrait, alive: it breathes, blinks and watches the pointer, lit from behind. */
export default function Portrait() {
  const frame = useRef<HTMLDivElement>(null);
  const irises = useRef<(SVGGElement | null)[]>([]);
  const lids = useRef<(SVGGElement | null)[]>([]);
  const seen = useInView(frame);
  const still = useCalm();

  // Where it is looking, -1 to 1 each way.
  const lookX = useMotionValue(0), lookY = useMotionValue(0);
  const eyeX = useSpring(lookX, { stiffness: 260, damping: 26 }), eyeY = useSpring(lookY, { stiffness: 260, damping: 26 });
  const headX = useSpring(lookX, { stiffness: 60, damping: 18 }), headY = useSpring(lookY, { stiffness: 60, damping: 18 });
  const x = useTransform(headX, [-1, 1], [-9, 9]), y = useTransform(headY, [-1, 1], [-5, 5]);
  const rotateY = useTransform(headX, [-1, 1], [-7, 7]), rotateX = useTransform(headY, [-1, 1], [4, -4]);
  const lightX = useTransform(headX, [-1, 1], [8, -8]), lightY = useTransform(headY, [-1, 1], [5, -5]);

  useEffect(() => {
    if (!seen || still) return;
    const lid = (shut: number) => lids.current.forEach((el) => {
      el?.setAttribute('transform', `translate(0 ${LID_TOP}) scale(1 ${shut}) translate(0 ${-LID_TOP})`);
      el?.setAttribute('opacity', shut > 0.02 ? '1' : '0');
    });
    const aim = () => irises.current.forEach((el) => el?.setAttribute('transform', `translate(${eyeX.get() * 6.5} ${eyeY.get() * 2})`));
    const stops = [eyeX.on('change', aim), eyeY.on('change', aim)];

    let moved = -Infinity;
    const follow = (e: PointerEvent) => {
      const box = frame.current!.getBoundingClientRect();
      const dx = e.clientX - box.left - box.width / 2, dy = e.clientY - box.top - box.height * 0.32;
      moved = performance.now();
      lookX.set(Math.max(-1, Math.min(1, dx / 420)));
      lookY.set(Math.max(-1, Math.min(1, dy / 320)));
    };
    addEventListener('pointermove', follow, { passive: true });
    addEventListener('pointerdown', follow, { passive: true });

    let timer = 0, blink: ReturnType<typeof animate> | undefined;
    const next = () => {
      timer = window.setTimeout(() => {
        const twice = Math.random() < 0.2;
        blink = animate(0, twice ? [0, 1, 0, 1, 0] : [0, 1, 1, 0], { duration: twice ? 0.5 : 0.24, ease: 'easeInOut', onUpdate: lid });
        // With no pointer to watch, as on a phone, it glances about instead.
        if (performance.now() - moved > 4000) {
          const away = Math.random() < 0.6;
          lookX.set(away ? Math.random() * 1.4 - 0.7 : 0);
          lookY.set(away ? Math.random() * 0.6 - 0.3 : 0);
        }
        next();
      }, 1800 + Math.random() * 2800);
    };
    next();
    return () => {
      clearTimeout(timer);
      blink?.stop();
      lid(0);
      stops.forEach((stop) => stop());
      removeEventListener('pointermove', follow);
      removeEventListener('pointerdown', follow);
    };
  }, [seen, still, eyeX, eyeY, lookX, lookY]);

  return (
    <div ref={frame} className="relative mx-auto aspect-square w-full max-w-lg">
      {/* A soft light behind the head, so the dark hair and shirt stand clear of the dark. */}
      <motion.div
        aria-hidden="true"
        style={{ x: lightX, y: lightY }}
        className="absolute inset-0 rounded-full bg-[radial-gradient(closest-side,rgb(227_38_54/0.6),rgb(181_18_42/0.32)_50%,rgb(74_7_21/0.28)_80%,rgb(74_7_21/0.1))]"
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <Seal round className="absolute inset-0 size-full text-death/70" />
      {/* In front of the seal: its outer circle trims the shoulders, while the head is free to rise past it. */}
      <div className="absolute inset-x-0 -top-[20%] bottom-0 overflow-hidden rounded-[0_0_50%_50%/0_0_41.67%_41.67%] [perspective:900px]">
        {EMBERS.map(([left, duration, delay]) => (
          <motion.span
            key={left}
            aria-hidden="true"
            style={{ left: `${left}%` }}
            className="absolute bottom-0 size-1 rounded-full bg-death shadow-[0_0_10px_2px_rgb(227_38_54/0.9)]"
            initial={{ opacity: 0 }}
            animate={{ y: [0, -480], x: [0, 14, -10, 6], opacity: [0, 1, 0.8, 0] }}
            transition={{ duration, delay, repeat: Infinity, ease: 'linear' }}
          />
        ))}

        <motion.div style={{ x, y, rotateX, rotateY }} className="absolute bottom-[-1%] left-[3%] w-[94%] origin-bottom">
          <motion.div
            className="relative origin-bottom"
            animate={{ scaleY: [1, 1.012, 1], scaleX: [1, 1.005, 1] }}
            transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <img src={profile.photo} alt="" width={900} height={985} className="absolute inset-0 size-full [filter:drop-shadow(0_0_9px_rgb(227_38_54/0.6))]" />
            <svg viewBox="0 0 900 985" role="img" aria-label={`Illustrated portrait of ${profile.name}`} className="relative block w-full">
              <image href={profile.photo} width="900" height="985" />
              {EYES.map(({ open, iris: [cx, cy, r], lid, lash, skin }, i) => (
                <g key={i}>
                  <clipPath id={`eye-${i}`}><path d={open} /></clipPath>
                  <clipPath id={`iris-${i}`}><circle cx={cx} cy={cy} r={r} /></clipPath>
                  <linearGradient id={`white-${i}`} x2="0" y2="1">
                    <stop offset="0.45" stopColor="#6d5c56" />
                    <stop offset="0.75" stopColor="#c0b0a8" />
                  </linearGradient>
                  <linearGradient id={`skin-${i}`}>
                    {skin.map((colour, n) => <stop key={colour} offset={n / 2} stopColor={colour} />)}
                  </linearGradient>
                  <g clipPath={`url(#eye-${i})`}>
                    <circle cx={cx} cy={cy} r={r + 0.8} fill={`url(#white-${i})`} />
                    <g ref={(el) => { irises.current[i] = el; }}>
                      <image href={profile.photo} width="900" height="985" clipPath={`url(#iris-${i})`} />
                    </g>
                  </g>
                  <g ref={(el) => { lids.current[i] = el; }} opacity="0" data-lid="">
                    <path d={lid} fill={`url(#skin-${i})`} />
                    <path d={lash} fill="#120b0a" />
                  </g>
                </g>
              ))}
            </svg>
          </motion.div>
        </motion.div>

        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-void/85 to-transparent" />
      </div>
    </div>
  );
}
