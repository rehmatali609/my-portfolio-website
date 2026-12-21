import { GraduationCap } from 'lucide-react';
import Section from './Section';
import Reveal from './Reveal';
import { ACADEMIC_RECOGNITION, EDUCATION, RELEVANT_COURSES, SCHOLARSHIPS } from '@/lib/data';

export default function Education() {
  const edu = EDUCATION[0];
  return (
    <Section id="education" eyebrow="Academic background" title="Education">
      <Reveal>
        <article className="card overflow-hidden" aria-labelledby="degree-title">
          <div className="flex flex-col gap-6 border-b border-line p-6 sm:flex-row sm:items-start sm:justify-between sm:p-10">
            <div className="flex gap-5">
              <span aria-hidden className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line bg-raised text-accent sm:inline-flex">
                <GraduationCap className="h-6 w-6" />
              </span>
              <div>
                <h3 id="degree-title" className="font-display text-3xl leading-tight text-ink sm:text-4xl">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-muted">{edu.institution}</p>
              </div>
            </div>
            <dl className="flex shrink-0 gap-8 text-sm sm:text-right">
              <div>
                <dt className="text-faint">Batch</dt>
                <dd className="mt-1 font-mono text-ink">{edu.period}</dd>
              </div>
              <div>
                <dt className="text-faint">Status</dt>
                <dd className="mt-1 text-ink">{edu.expected}</dd>
              </div>
            </dl>
          </div>

          <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1.2fr_1fr]">
            <section aria-labelledby="coursework-title">
              <h4 id="coursework-title" className="eyebrow">Relevant coursework</h4>
              <ul className="mt-4 grid gap-x-6 gap-y-2 text-sm text-muted sm:grid-cols-2">
                {RELEVANT_COURSES.map((course) => (
                  <li key={course} className="flex gap-2.5">
                    <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-faint" />
                    {course}
                  </li>
                ))}
              </ul>
            </section>

            <div className="space-y-8">
              <section aria-labelledby="scholarships-title">
                <h4 id="scholarships-title" className="eyebrow">Scholarships</h4>
                <ul className="mt-4 space-y-4">
                  {SCHOLARSHIPS.map((item) => (
                    <li key={item.title} className="rounded-xl border border-line bg-raised/50 p-4">
                      <p className="font-medium text-ink">{item.title}</p>
                      <p className="mt-0.5 text-sm text-muted">{item.detail}</p>
                    </li>
                  ))}
                </ul>
              </section>
              <section aria-labelledby="recognition-title">
                <h4 id="recognition-title" className="eyebrow">Academic recognition</h4>
                <ul className="mt-4 space-y-3">
                  {ACADEMIC_RECOGNITION.map((item) => (
                    <li key={item.title}>
                      <p className="font-medium text-ink">{item.title}</p>
                      <p className="text-sm text-muted">{item.detail}</p>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </article>
      </Reveal>
    </Section>
  );
}
