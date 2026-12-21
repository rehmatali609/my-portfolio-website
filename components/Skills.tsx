import Section from './Section';
import Reveal from './Reveal';
import { SKILL_CATEGORIES } from '@/lib/data';

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Toolbox"
      title="Technical skills"
      intro={
        <span className="inline-flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <span className="inline-flex items-center gap-2">
            <span aria-hidden className="h-2 w-2 rounded-full bg-accent" /> Hands-on: used in a listed project, role or research
          </span>
          <span className="inline-flex items-center gap-2">
            <span aria-hidden className="h-2 w-2 rounded-full border border-faint" /> Familiar: coursework or introductory use
          </span>
        </span>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((group, i) => (
          <Reveal key={group.category} delay={i * 60} className="h-full">
            <section className="card card-hover h-full p-6 sm:p-7" aria-labelledby={`skills-${i}`}>
              <h3 id={`skills-${i}`} className="eyebrow">
                {group.category}
              </h3>
              <ul className="mt-4 space-y-2">
                {group.skills.map((skill) => (
                  <li key={skill.name} className="flex items-center gap-2.5 text-[15px]">
                    <span
                      aria-hidden
                      className={`h-2 w-2 shrink-0 rounded-full ${skill.level === 'hands-on' ? 'bg-accent' : 'border border-faint'}`}
                    />
                    <span className={skill.level === 'hands-on' ? 'text-ink' : 'text-muted'}>{skill.name}</span>
                    <span className="sr-only">({skill.level === 'hands-on' ? 'hands-on' : 'familiar'})</span>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
