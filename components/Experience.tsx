import { ArrowUpRight } from 'lucide-react';
import Section from './Section';
import Reveal from './Reveal';
import { EXPERIENCES, PERSONAL_INFO } from '@/lib/data';

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/** Sort key from the start of a period string such as "Jul 2026 – Aug 2026" or "2023 – Present". */
function startKey(period: string) {
  const match = period.match(/(?:([A-Za-z]{3})\s+)?(\d{4})/);
  if (!match) return 0;
  const month = match[1] ? MONTHS.indexOf(match[1].toLowerCase()) : 0;
  return Number(match[2]) * 12 + Math.max(month, 0);
}

export default function Experience() {
  const items = [...EXPERIENCES].sort((a, b) => startKey(b.period) - startKey(a.period));

  return (
    <Section id="experience" eyebrow="Roles and responsibilities" title="Experience">
      <ol className="relative ml-1 border-l border-line">
        {items.map((item) => (
          <li key={item.id} className="relative pb-12 pl-8 last:pb-0 sm:pl-10">
            <span aria-hidden className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full border-2 border-bg bg-accent" />
            <Reveal className="grid gap-2 md:grid-cols-[11rem_1fr] md:gap-10">
              <p className="font-mono text-xs text-faint md:pt-1.5">{item.period.split(' · ')[0]}</p>
              <div>
                <h3 className="text-lg font-semibold text-ink">{item.role}</h3>
                <p className="text-muted">
                  {item.organization.replace(' · Part-time', '')}
                  {item.location ? ` · ${item.location.replace(' · Remote', ', remote')}` : ''}
                </p>
                {item.supervisors && <p className="mt-0.5 text-sm text-faint">Supervised by {item.supervisors}</p>}
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span aria-hidden className="mt-2 h-px w-3 shrink-0 bg-faint" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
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
