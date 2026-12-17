import { ArrowUp } from 'lucide-react';
import { profile } from '../content';
import Monogram from '../components/Monogram';
import Seal from '../components/Seal';
import SocialLinks from '../components/SocialLinks';

export default function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-crimson/60 bg-void">
      <Seal className="pointer-events-none absolute -bottom-72 left-1/2 w-[40rem] -translate-x-1/2 text-chakra" />
      <div className="shell relative py-16">
        <div className="flex flex-col items-center gap-6 text-center">
          <Monogram className="size-16" />
          <p className="text-balance text-xl uppercase tracking-[0.06em] sm:text-2xl">Crafted in shadow. Powered by creativity.</p>
          <SocialLinks className="justify-center" />
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 text-sm text-ash lg:pr-20">
          <p>© {new Date().getFullYear()} {profile.name}. The soul behind the seal.</p>
          <a href="#home" className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-phantom">Back to top <ArrowUp aria-hidden="true" className="size-4" /></a>
        </div>
      </div>
    </footer>
  );
}
