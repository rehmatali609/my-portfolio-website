import Section from './Section';
import { RESEARCH } from '@/lib/data';

export default function Research() {
  return (
    <Section id="research" title="Research">
      <h3 className="font-serif text-2xl font-semibold text-ink">{RESEARCH.title}</h3>
      <p className="mt-1 text-sm text-muted">{RESEARCH.collaborators}</p>
      <p className="mt-4 leading-relaxed text-muted">{RESEARCH.overview}</p>
      <ol className="mt-6 space-y-5">
        {RESEARCH.phases.map((phase) => (
          <li key={phase.phase}>
            <p className="font-medium text-ink">{phase.phase}</p>
            <p className="mt-1 leading-relaxed text-muted">{phase.details}</p>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-sm text-muted">{RESEARCH.tags.join(' · ')}</p>
    </Section>
  );
}
