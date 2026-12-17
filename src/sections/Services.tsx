import { services } from '../content';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section overflow-hidden bg-void">
      <div className="shell relative">
        <SectionHeading id="services-title" kanji="忍">My special techniques</SectionHeading>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ kanji, title, text, icon: Icon }, i) => (
            <li key={title} className="min-w-0">
              <Reveal delay={i * 0.08} className="h-full">
                <div className="card lift group flex h-full flex-col p-6">
                  <span aria-hidden="true" className="relative grid size-16 place-items-center">
                    <svg viewBox="-32 -32 64 64" fill="none" className="absolute inset-0 text-crimson transition duration-700 group-hover:rotate-90 group-hover:text-phantom">
                      <path d="M-12-30h24l18 18v24L12 30h-24l-18-18v-24z" stroke="currentColor" strokeWidth="1.5" />
                      <circle r="23" stroke="currentColor" strokeDasharray="2 5" />
                    </svg>
                    <Icon strokeWidth={1.5} className="size-6 transition-colors duration-500 group-hover:text-phantom" />
                  </span>
                  <h3 className="mt-8 text-xl font-semibold uppercase leading-tight">{title}</h3>
                  <p className="mt-3 text-base text-ash">{text}</p>
                  <span aria-hidden="true" className="mt-auto self-end pt-6 font-jp text-3xl leading-none text-maroon transition-colors duration-500 group-hover:text-crimson">{kanji}</span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
