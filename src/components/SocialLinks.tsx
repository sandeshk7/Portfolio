import { socials, type Social } from '../content';
import { spikes } from '../lib/sealShape';

// Lucide no longer carries brand marks, so these are the brands' own outlines.
const PATHS: Record<Social, string> = {
  GitHub: 'M12 .297a12 12 0 0 0-3.793 23.387c.6.113.82-.258.82-.577v-2.234c-3.338.726-4.042-1.416-4.042-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.930 0-1.310.465-2.380 1.235-3.220-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.300 1.230a11.500 11.500 0 0 1 6 0c2.280-1.552 3.285-1.230 3.285-1.230.645 1.653.24 2.873.12 3.176.765.84 1.230 1.910 1.230 3.220 0 4.610-2.805 5.625-5.475 5.920.42.36.81 1.096.81 2.220v3.293c0 .319.21.694.825.576A12 12 0 0 0 12 .297z',
  LinkedIn: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  WhatsApp: 'M20.52 3.48A11.88 11.88 0 0 0 12.05 0C5.46 0 .1 5.36.1 11.95c0 2.11.55 4.17 1.6 5.98L.03 24l6.22-1.63a11.9 11.9 0 0 0 5.8 1.48h.01c6.59 0 11.95-5.36 11.95-11.95a11.87 11.87 0 0 0-3.49-8.42zM12.06 21.8h-.01a9.86 9.86 0 0 1-5.02-1.37l-.36-.21-3.69.97.99-3.6-.23-.37A9.88 9.88 0 1 1 12.06 21.8zm5.42-7.39c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z',
  Facebook: 'M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.025 1.792-4.697 4.533-4.697 1.313 0 2.688.235 2.688.235v2.971H15.83c-1.491 0-1.956.931-1.956 1.887v2.264h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z',
  Instagram: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849s-.012 3.584-.069 4.849c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.645.069-4.849.069s-3.584-.012-4.849-.069c-3.259-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849s.013-3.583.07-4.849c.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z',
};

const LOOK = {
  plain: 'size-12 rounded-[2px] border border-maroon text-ash hover:border-phantom hover:text-phantom hover:shadow-[0_0_24px_-4px_rgb(166_108_255/0.8)]',
  large: 'size-16 rounded-2xl border border-phantom/15 bg-chakra/25 text-ash/80 backdrop-blur-sm hover:border-phantom hover:text-phantom hover:shadow-[0_0_24px_-4px_rgb(166_108_255/0.8)]',
};

export default function SocialLinks({ className = '', large = false }: { className?: string; large?: boolean }) {
  const look = large ? LOOK.large : LOOK.plain;
  return (
    <ul className={`flex ${large ? 'flex-wrap gap-4' : 'flex-wrap gap-3'} ${className}`}>
      {socials.filter((s) => s.href).map(({ name, href }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Sandesh on ${name}`}
            title={name}
            className={`grid place-items-center transition duration-300 ${look}`}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className={large ? 'size-7' : 'size-5'} aria-hidden="true"><path d={PATHS[name]} /></svg>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** A small seal behind each link: a dark disc with a rim, and the seal's spikes round it. */
function LinkSeal({ className }: { className: string }) {
  return (
    <svg viewBox="-100 -100 200 200" aria-hidden="true" className={`absolute inset-0 size-full drop-shadow-[0_0_10px_rgb(166_108_255/0.45)] ${className}`}>
      <circle r="98" fill="#0f0c13" fillOpacity="0.94" stroke="#a66cff" strokeOpacity="0.55" strokeWidth="2" />
      <circle r="91" fill="none" stroke="#6e0b1f" strokeWidth="4" />
      <g fill="#a66cff" fillOpacity="0.45" transform="scale(0.45)">
        {spikes.map((d, i) => <path key={i} d={d} transform={`rotate(${22.5 + i * 45})`} />)}
      </g>
      <circle r="58" fill="none" stroke="#a66cff" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="3 5" />
    </svg>
  );
}

/**
 * The links in a row, each in a turning seal of its own, all the same size. Only the seal turns
 * (neighbours in opposite directions); the link in its heart holds still, so it is easy to hit.
 * The links are at least 44px across.
 */
export function SocialSeals({ className = '' }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-2.5 sm:gap-12 md:gap-16 lg:gap-24 ${className}`}>
      {socials.filter((s) => s.href).map(({ name, href }, i) => (
        <li key={name} className="relative grid size-13 shrink-0 place-items-center md:size-28 lg:size-34">
          <LinkSeal className={i % 2 ? 'animate-[turn_30s_linear_infinite_reverse]' : 'animate-[turn_30s_linear_infinite]'} />
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Sandesh on ${name}`}
            title={name}
            className="relative grid size-11 place-items-center rounded-full border-2 border-phantom bg-phantom text-void shadow-[0_0_16px_-2px_rgb(166_108_255/0.7)] transition-[background-color,border-color,box-shadow,scale] duration-300 hover:scale-110 hover:border-ghost hover:bg-ghost hover:shadow-[0_0_28px_0_rgb(166_108_255/0.9)] focus-visible:scale-110 md:size-15 lg:size-17"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="size-6 md:size-8 lg:size-9" aria-hidden="true"><path d={PATHS[name]} /></svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
