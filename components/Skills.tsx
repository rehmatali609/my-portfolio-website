import Section from './Section';
import Reveal from './Reveal';
import { SKILL_CATEGORIES } from '@/lib/data';

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Toolbox" title="Technical skills">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((group, i) => (
          <Reveal key={group.category} delay={i * 60} className="h-full rounded-2xl border border-line bg-surface p-6 sm:p-7">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">{group.category}</h3>
            <p className="mt-4 leading-relaxed text-ink">{group.skills.join(', ')}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
