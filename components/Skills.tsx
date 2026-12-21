import Section from './Section';
import { RELEVANT_COURSES, SKILL_CATEGORIES } from '@/lib/data';

export default function Skills() {
  const rows = [...SKILL_CATEGORIES, { category: 'Coursework', skills: RELEVANT_COURSES }];
  return (
    <Section id="skills" title="Skills">
      <dl className="space-y-4">
        {rows.map((row) => (
          <div key={row.category} className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
            <dt className="text-sm font-medium text-ink sm:pt-0.5">{row.category}</dt>
            <dd className="leading-relaxed text-muted">{row.skills.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
