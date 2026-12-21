import Section from './Section';
import Reveal from './Reveal';
import { EDUCATION, RELEVANT_COURSES, SCHOLARSHIPS } from '@/lib/data';

export default function Education() {
  return (
    <Section id="education" eyebrow="Academic background" title="Education and scholarships">
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
          {EDUCATION.map((edu) => (
            <div key={edu.degree}>
              <p className="font-mono text-xs text-faint">{edu.period}</p>
              <h3 className="mt-2 font-display text-3xl text-ink">{edu.degree}</h3>
              <p className="mt-1 text-muted">{edu.institution}</p>
            </div>
          ))}
          <h4 className="mt-8 font-mono text-xs uppercase tracking-[0.16em] text-accent">Relevant coursework</h4>
          <ul className="mt-4 grid gap-x-6 gap-y-2 text-sm text-muted sm:grid-cols-2">
            {RELEVANT_COURSES.map((course) => (
              <li key={course}>{course}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={100} className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">Scholarships and recognition</h3>
          <ul className="mt-5 space-y-5">
            {SCHOLARSHIPS.map((item) => (
              <li key={item.title}>
                <p className="font-medium text-ink">{item.title}</p>
                <p className="text-sm text-muted">{item.detail}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
