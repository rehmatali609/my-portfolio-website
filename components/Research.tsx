import Section from './Section';
import Reveal from './Reveal';
import { RESEARCH } from '@/lib/data';

export default function Research() {
  return (
    <Section id="research" eyebrow="Undergraduate research" title="Research">
      <Reveal>
        <article className="relative overflow-hidden rounded-2xl border border-line bg-surface">
          <div aria-hidden className="absolute inset-y-0 left-0 w-1 bg-accent" />
          <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">{RESEARCH.collaborators}</p>
              <h3 className="mt-4 font-display text-3xl leading-tight text-ink sm:text-4xl">{RESEARCH.title}</h3>
              <p className="mt-5 leading-relaxed text-muted">{RESEARCH.overview}</p>
              <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
                {RESEARCH.supervisors && (
                  <div>
                    <dt className="text-faint">Supervisors</dt>
                    <dd className="mt-1 text-ink">{RESEARCH.supervisors}</dd>
                  </div>
                )}
                {RESEARCH.period && (
                  <div>
                    <dt className="text-faint">Period</dt>
                    <dd className="mt-1 text-ink">{RESEARCH.period}</dd>
                  </div>
                )}
              </dl>
              {RESEARCH.focus && (
                <ul className="mt-7 flex flex-wrap gap-2" aria-label="Focus areas">
                  {RESEARCH.focus.map((item) => (
                    <li key={item} className="rounded-full border border-accent/40 bg-accent/5 px-3 py-1 text-sm text-ink">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <ol className="space-y-4">
              {RESEARCH.phases.map((phase, i) => (
                <li key={phase.phase} className="rounded-xl border border-line bg-raised/60 p-5">
                  <p className="font-mono text-xs text-faint">Phase {i + 1}</p>
                  <p className="mt-1 font-medium text-ink">{phase.phase.replace(/^Phase \d+:\s*/, '')}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{phase.details}</p>
                </li>
              ))}
            </ol>
          </div>
        </article>
      </Reveal>
    </Section>
  );
}
