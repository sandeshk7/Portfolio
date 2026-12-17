import { motion } from 'framer-motion';
import { profile } from '../content';
import Seal from './Seal';

/** A photo when there is one; otherwise a figure seen from behind, facing the eclipse. */
export default function Portrait() {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
      <div className="absolute -inset-[9%] grid place-items-center text-crimson/50">
        <Seal className="w-full" />
      </div>
      <div className="absolute inset-[7%] overflow-hidden bg-shadow [clip-path:polygon(16%_0,84%_0,100%_13%,100%_87%,84%_100%,16%_100%,0_87%,0_13%)]">
        {profile.photo ? (
          <img src={profile.photo} alt={profile.name} loading="lazy" className="size-full object-cover" />
        ) : (
          <svg viewBox="0 0 400 500" className="size-full" role="img" aria-label="Drawn portrait: a hooded figure seen from behind, facing a red eclipse" preserveAspectRatio="xMidYMid slice">
            <defs>
              <radialGradient id="dusk" cx="50%" cy="38%" r="70%">
                <stop offset="0" stopColor="#4A0715" />
                <stop offset="0.55" stopColor="#29153F" />
                <stop offset="1" stopColor="#08070B" />
              </radialGradient>
              <linearGradient id="cloak" x1="0" x2="1">
                <stop offset="0" stopColor="#17131D" />
                <stop offset="0.5" stopColor="#0b090f" />
                <stop offset="1" stopColor="#17131D" />
              </linearGradient>
              <filter id="soft"><feGaussianBlur stdDeviation="9" /></filter>
            </defs>
            <rect width="400" height="500" fill="url(#dusk)" />
            <circle cx="200" cy="185" r="126" fill="none" stroke="#E32636" strokeWidth="16" opacity="0.75" filter="url(#soft)" />
            <circle cx="200" cy="185" r="124" fill="#12060b" stroke="#E32636" strokeWidth="2.500" />
            <text x="200" y="130" textAnchor="middle" fontFamily="var(--font-jp)" fontSize="40" fill="#B5122A">魂</text>
            <path d="M200 148c-41 0-62 34-61 76 0 18 5 30-3 44-34 14-84 31-100 78-12 40-18 100-20 154h368c-2-54-8-114-20-154-16-47-66-64-100-78-8-14-3-26-3-44 1-42-20-76-61-76z" fill="url(#cloak)" stroke="#E32636" strokeWidth="1.800" />
            <path d="M200 148c-14 30-16 70-12 112m12-112c16 30 20 70 10 112M136 268c20 22 44 32 64 32s44-10 64-32M200 300c-6 60-8 130-4 200M108 290c-14 60-20 140-18 210M292 290c14 60 20 140 18 210" fill="none" stroke="#7138A8" strokeWidth="1.500" opacity="0.7" />
            <g stroke="#A66CFF" fill="none" strokeWidth="1.600" opacity="0.8">
              <circle cx="200" cy="385" r="40" />
              <circle cx="200" cy="385" r="33" strokeDasharray="3 7" />
            </g>
            <text x="200" y="399" textAnchor="middle" fontFamily="var(--font-jp)" fontSize="38" fill="#F2EDF5">封</text>
          </svg>
        )}
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 h-24 bg-gradient-to-b from-transparent to-phantom/25"
          initial={{ top: '-25%' }}
          whileInView={{ top: '110%' }}
          viewport={{ once: true, margin: '-120px 0px' }}
          transition={{ duration: 1.8, delay: 0.4, ease: 'easeInOut' }}
        />
      </div>
    </div>
  );
}
