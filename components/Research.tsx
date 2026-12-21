import Section from './Section';
import Reveal from './Reveal';
import { RESEARCH } from '@/lib/data';

export default function Research() {
  return (
    <Section
      id="research"
      eyebrow="Undergraduate research"
      title="Research"
      intro="Security and reliability of embedded software, studied where it actually runs: at the binary level."
    >
      <Reveal>
        <article className="card relative overflow-hidden" aria-labelledby="research-project-title">
          <div aria-hidden className="absolute inset-y-0 left-0 w-1 bg-accent" />

          {/* Header */}
          <div className="border-b border-line p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/50 bg-accent/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                <span aria-hidden className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent motion-reduce:animate-none" />
                {RESEARCH.status}
              </span>
              <span className="font-mono text-xs text-faint">{RESEARCH.period}</span>
            </div>
            <h3 id="research-project-title" className="mt-5 max-w-3xl font-display text-3xl leading-tight text-ink sm:text-[2.6rem]">
              {RESEARCH.title}
            </h3>
            <dl className="mt-6 grid gap-5 text-sm sm:grid-cols-2 lg:max-w-3xl">
              <div>
                <dt className="text-faint">Affiliation</dt>
                <dd className="mt-1 text-ink">{RESEARCH.collaborators}</dd>
              </div>
              <div>
                <dt className="text-faint">Supervisors</dt>
                <dd className="mt-1 text-ink">{RESEARCH.supervisors}</dd>
              </div>
            </dl>
          </div>

          {/* Body */}
          <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1.15fr_1fr]">
            <div className="space-y-9">
              <section aria-labelledby="research-overview">
                <h4 id="research-overview" className="eyebrow">Overview</h4>
                <p className="mt-3 leading-relaxed text-muted">{RESEARCH.overview}</p>
              </section>
              <section aria-labelledby="research-objectives">
                <h4 id="research-objectives" className="eyebrow">Objectives</h4>
                <ol className="mt-4 space-y-3">
                  {RESEARCH.objectives.map((objective, i) => (
                    <li key={objective} className="flex gap-4 leading-relaxed text-muted">
                      <span className="mt-0.5 font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</span>
                      <span>{objective}</span>
                    </li>
                  ))}
                </ol>
              </section>
              <section aria-labelledby="research-areas">
                <h4 id="research-areas" className="eyebrow">Research areas</h4>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {RESEARCH.areas.map((area) => (
                    <li key={area} className="rounded-full border border-line bg-raised px-3 py-1 text-sm text-ink">
                      {area}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <div className="space-y-9">
              <section aria-labelledby="research-approach">
                <h4 id="research-approach" className="eyebrow">Technical approach</h4>
                <ol className="relative mt-4 space-y-4 border-l border-line pl-6">
                  {RESEARCH.phases.map((phase, i) => (
                    <li key={phase.phase} className="relative">
                      <span aria-hidden className="absolute -left-[30.5px] top-1 flex h-3 w-3 items-center justify-center rounded-full border-2 border-surface bg-accent" />
                      <p className="font-mono text-xs text-faint">Phase {i + 1}</p>
                      <p className="mt-1 font-medium text-ink">{phase.phase}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">{phase.details}</p>
                    </li>
                  ))}
                </ol>
              </section>
              <section aria-labelledby="research-tools">
                <h4 id="research-tools" className="eyebrow">Tools and technologies</h4>
                <p className="mt-3 text-ink">{RESEARCH.tools.join(' · ')}</p>
              </section>
            </div>
          </div>
        </article>
      </Reveal>
    </Section>
  );
}
