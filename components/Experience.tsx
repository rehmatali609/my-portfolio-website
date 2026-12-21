import Section from './Section';
import { EXPERIENCES, PERSONAL_INFO } from '@/lib/data';

export default function Experience() {
  return (
    <Section
      id="experience"
      title="Experience"
      aside={
        <a href={PERSONAL_INFO.linkedinExperienceUrl} target="_blank" rel="noopener noreferrer" className="hover:text-ink hover:underline">
          Full history on LinkedIn ↗
        </a>
      }
    >
      <ol className="space-y-10">
        {EXPERIENCES.map((item) => (
          <li key={item.id} className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
            <p className="text-sm text-muted sm:pt-0.5">{item.period.split(' · ')[0]}</p>
            <div>
              <h3 className="font-semibold text-ink">{item.role}</h3>
              <p className="text-muted">
                {item.organization.replace(' · Part-time', '')}
                {item.location ? `, ${item.location.replace(' · Remote', ' (remote)')}` : ''}
              </p>
              {item.supervisors && <p className="text-sm text-muted">Supervised by {item.supervisors}</p>}
              <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed text-muted marker:text-line-strong">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
