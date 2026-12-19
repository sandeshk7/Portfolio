import { ArrowUp } from 'lucide-react';
import { profile } from '../content';
import SealScroll from '../components/SealScroll';
import SocialLinks from '../components/SocialLinks';

export default function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden bg-void">
      <div className="shell relative pb-6 pt-4">
        <SealScroll>
          <SocialLinks ink className="justify-center" />
        </SealScroll>
      </div>
      <div className="shell relative flex flex-wrap items-center justify-between gap-4 pb-8 text-sm text-ash lg:pr-20">
        <p>© {new Date().getFullYear()} {profile.name}. The soul behind the seal.</p>
        <a href="#home" className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-phantom">Back to top <ArrowUp aria-hidden="true" className="size-4" /></a>
      </div>
    </footer>
  );
}
