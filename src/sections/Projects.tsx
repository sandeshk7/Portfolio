import { ArrowUpRight } from 'lucide-react';
import { projects, type Project } from '../content';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

const NUMERALS = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];

/** Seal-like brackets on all four corners. */
function Corners() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 text-death">
      {['left-0 top-0', 'right-0 top-0 rotate-90', 'bottom-0 right-0 rotate-180', 'bottom-0 left-0 -rotate-90'].map((place) => (
        <svg key={place} viewBox="0 0 40 40" className={`absolute size-10 ${place}`} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M1 39V9l8-8h30" />
          <path d="M7 24V11l4-4h13" strokeWidth="1" />
        </svg>
      ))}
    </div>
  );
}

const Stack = ({ items }: { items: string[] }) => (
  <ul aria-label="Built with" className="flex flex-wrap gap-2">
    {items.map((item) => <li key={item} className="badge">{item}</li>)}
  </ul>
);

const Number = ({ n }: { n: number }) => (
  <p className="text-sm text-seal">Forbidden technique <span className="ml-1 font-jp text-xl leading-none">{NUMERALS[n]}</span></p>
);

function Links({ name, demo, repo }: Pick<Project, 'name' | 'demo' | 'repo'>) {
  const style = 'inline-flex min-h-11 items-center gap-1.5 border-b border-crimson font-semibold transition-colors hover:border-phantom hover:text-phantom';
  const away = (href: string) => (href.startsWith('#') ? {} : { target: '_blank', rel: 'noopener noreferrer' });
  if (!demo && !repo) return null;
  return (
    <p className="flex gap-6">
      {demo && <a href={demo} {...away(demo)} className={style}>Live demo<span className="sr-only"> of {name}</span> <ArrowUpRight aria-hidden="true" className="size-4" /></a>}
      {repo && <a href={repo} {...away(repo)} className={style}>GitHub<span className="sr-only"> repository for {name}</span> <ArrowUpRight aria-hidden="true" className="size-4" /></a>}
    </p>
  );
}

function ProjectCard({ project, n, wide }: { project: Project; n: number; wide: boolean }) {
  return (
    <article className="card lift group h-full overflow-hidden">
      <Corners />
      <div className={`relative aspect-[16/10] overflow-hidden ${wide ? 'lg:aspect-[21/9]' : ''}`}>
        <img
          src={project.image}
          alt={project.imageAlt}
          width={1280}
          height={800}
          loading="lazy"
          decoding="async"
          className="size-full object-cover object-top transition duration-700 group-focus-within:scale-105 group-hover:scale-105"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-shadow via-shadow/10 to-transparent" />
        {/* Hidden until pointed at on devices that hover; always open on touch. */}
        <div className="absolute inset-0 hidden items-end bg-void/85 p-8 opacity-0 transition duration-500 group-focus-within:opacity-100 group-hover:opacity-100 pointer-fine:flex">
          <div className="translate-y-5 space-y-5 transition duration-500 group-focus-within:translate-y-0 group-hover:translate-y-0">
            <p>{project.description}</p>
            <Stack items={project.stack} />
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 p-8 pt-5">
        <div>
          <Number n={n} />
          <h3 className="mt-1 text-2xl font-semibold uppercase">{project.name}</h3>
        </div>
        <div className="space-y-4 pointer-fine:hidden">
          <p className="text-ash">{project.description}</p>
          <Stack items={project.stack} />
        </div>
        <Links {...project} />
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section overflow-hidden bg-void">
      <div className="shell relative">
        <SectionHeading id="projects-title" kanji="禁">Techniques I have mastered</SectionHeading>
        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project, i) => {
            // A card left alone on its row takes the full width.
            const wide = i === projects.length - 1 && i % 2 === 0;
            return (
              <Reveal key={project.name} delay={(i % 2) * 0.12} className={wide ? 'lg:col-span-2' : ''}>
                <ProjectCard project={project} n={i} wide={wide} />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
