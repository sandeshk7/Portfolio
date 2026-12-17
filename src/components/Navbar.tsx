import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { sections } from '../content';
import { useActiveSection } from '../lib/useActiveSection';
import Monogram from './Monogram';

const ids = sections.map((s) => s.id);

export default function Navbar() {
  const active = useActiveSection(ids);
  const [menu, setMenu] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    if (!menu) return;
    const close = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setMenu(false);
      button.current?.focus();
    };
    const wide = matchMedia('(min-width: 64rem)');
    const widen = () => setMenu(false);
    document.body.style.overflow = 'hidden';
    addEventListener('keydown', close);
    wide.addEventListener('change', widen);
    return () => {
      document.body.style.overflow = '';
      removeEventListener('keydown', close);
      wide.removeEventListener('change', widen);
    };
  }, [menu]);

  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-crimson/60 bg-void/60 backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between">
        <a href="#home" aria-label="Sandesh Khatiwada, home" className="transition hover:drop-shadow-[0_0_10px_rgb(166_108_255/0.9)]">
          <Monogram className="size-11" />
        </a>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                  className={`group relative flex h-16 items-center px-5 text-sm font-medium uppercase tracking-[0.12em] transition-colors hover:text-ghost ${active === id ? 'text-ghost' : 'text-ash'}`}
                >
                  {label}
                  <span className="absolute inset-x-5 bottom-0 h-px origin-left scale-x-0 bg-phantom shadow-[0_0_12px_2px_rgb(166_108_255/0.8)] transition-transform duration-300 group-hover:scale-x-100" />
                  {active === id && (
                    <motion.span
                      layoutId="active-seal"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      className="absolute -bottom-[5px] left-1/2 -ml-[5px] size-2.5 rotate-45 border border-death bg-crimson shadow-[0_0_14px_3px_rgb(227_38_54/0.7)]"
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          ref={button}
          type="button"
          aria-expanded={menu}
          aria-controls="menu"
          aria-label={menu ? 'Close menu' : 'Open menu'}
          onClick={() => setMenu(!menu)}
          className="grid size-11 place-items-center text-ghost lg:hidden"
        >
          {menu ? <X /> : <Menu />}
        </button>
      </div>
      <motion.div style={{ scaleX: scrollYProgress }} className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-death lg:hidden" />
      <AnimatePresence>
        {menu && (
          <motion.nav
            id="menu"
            aria-label="Main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto bg-void/97 lg:hidden"
          >
            <ul className="shell py-8">
              {sections.map(({ id, label }, i) => (
                <motion.li key={id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                  <a
                    href={`#${id}`}
                    onClick={() => setMenu(false)}
                    className={`block border-b border-maroon py-4 text-2xl uppercase ${active === id ? 'text-death' : 'text-ghost'}`}
                  >
                    {label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
