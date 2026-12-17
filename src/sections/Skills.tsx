import { natures, type Nature } from '../content';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

function NatureCard({ kanji, style, field, icon: Icon, skills }: Nature) {
  return (
    <article className="card lift group h-full overflow-hidden p-7">
      <span
        aria-hidden="true"
        className="absolute -right-3 -top-5 select-none font-jp text-[9.5rem] leading-none transition duration-700 text-maroon/70 group-hover:text-crimson/60 group-hover:drop-shadow-[0_0_26px_rgb(227_38_54/0.8)]"
      >
        {kanji}
      </span>
      <div className="relative">
        <Icon aria-hidden="true" strokeWidth={1.5} className="size-8 transition-colors duration-500 text-ghost group-hover:text-phantom" />
        <h3 className="mt-14">
          <span className="block text-2xl font-semibold uppercase">{style}</span>
          <span className="text-ash">{field}</span>
        </h3>
        <ul className="mt-6 grid gap-x-6 grid-cols-[repeat(auto-fit,minmax(min(100%,13rem),1fr))] border-t border-maroon pt-3">
          {skills.map(({ name, icon: SkillIcon }) => (
            <li key={name} className="flex items-center gap-3 py-2">
              <SkillIcon aria-hidden="true" strokeWidth={1.5} className="size-5 shrink-0 text-ash transition-colors duration-500 group-hover:text-death" />
              {name}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section overflow-hidden bg-gradient-to-b from-void via-shadow to-void">
      <div className="shell relative">
        <SectionHeading id="skills-title" kanji="術" intro="Each nature is a different kind of work, from the first prototype to the interface on top.">
          The five chakra natures
        </SectionHeading>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-12">
          {natures.map((nature, i) => (
            <Reveal key={nature.kanji} delay={(i % 3) * 0.1} className={i < 2 ? 'lg:col-span-6' : 'lg:col-span-4 md:max-lg:last:col-span-2'}>
              <NatureCard {...nature} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
