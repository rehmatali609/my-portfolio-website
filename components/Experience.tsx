import { ArrowUpRight } from 'lucide-react';
import Section from './Section';
import Reveal from './Reveal';
import { EXPERIENCES, PERSONAL_INFO } from '@/lib/data';
import { sortExperience } from '@/lib/experience';

export default function Experience() {
  const items = sortExperience(EXPERIENCES);

  return (
    <Section id="experience" eyebrow="Roles and responsibilities" title="Experience" intro="Current roles first, then past roles from most recent.">
      <ol className="relative ml-1.5 border-l border-line">
        {items.map((item) => {
          const current = !item.end;
          return (
            <li key={item.id} className="relative pb-12 pl-8 last:pb-0 sm:pl-10">
              <Reveal className="timeline-item relative grid gap-2 md:grid-cols-[11rem_1fr] md:gap-10">
                <span
                  aria-hidden
                  className={`timeline-dot absolute -left-[38.5px] top-1.5 sm:-left-[46.5px] h-3 w-3 rounded-full border-2 border-bg ${current ? 'bg-accent' : 'bg-faint'}`}
                />
                <div className="md:pt-0.5">
                  <p className="font-mono text-xs text-faint">{item.period}</p>
                  {current && (
                    <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-accent/50 bg-accent/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                      Current
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-ink">{item.role}</h3>
                  <p className="text-muted">
                    {item.organization}
                    {item.location ? <span className="text-faint"> · {item.location}</span> : null}
                  </p>
                  {item.supervisors && <p className="mt-0.5 text-sm text-faint">Supervised by {item.supervisors}</p>}
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-faint" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
      <a
        href={PERSONAL_INFO.linkedinExperienceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 inline-flex items-center gap-1 text-sm text-muted hover:text-ink"
      >
        Full history on LinkedIn <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
      </a>
    </Section>
  );
}
