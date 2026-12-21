import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import Section from './Section';
import Reveal from './Reveal';
import { PERSONAL_INFO, PROJECTS } from '@/lib/data';
import type { Project } from '@/lib/types';

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {tags.map((tag) => (
        <li key={tag} className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-muted">
          {tag}
        </li>
      ))}
    </ul>
  );
}

function CodeLink({ project }: { project: Project }) {
  if (!project.githubUrl && !project.liveUrl) return null;
  return (
    <div className="flex gap-4 text-sm">
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-accent hover:underline"
          aria-label={`Source code for ${project.title}`}
        >
          Code <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
        </a>
      )}
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-accent hover:underline">
          Live <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
        </a>
      )}
    </div>
  );
}

function Meta({ project }: { project: Project }) {
  const label = project.status ?? project.award;
  if (!label) return null;
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
      {label}
    </span>
  );
}

/** Large card with a figure; used for projects that have a real diagram or screenshot. */
function VisualCard({ project, wide }: { project: Project; wide?: boolean }) {
  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-faint ${
        wide ? 'lg:grid lg:grid-cols-[1.05fr_1fr]' : ''
      }`}
    >
      <div
        className={`relative flex items-center justify-center border-b border-line p-4 sm:p-6 ${
          project.imageTheme === 'light' ? 'bg-[#f4f4f1]' : 'bg-[#141618]'
        } ${wide ? 'lg:order-2 lg:border-b-0 lg:border-l' : ''}`}
      >
        <a href={project.image} target="_blank" rel="noopener noreferrer" className="block w-full" aria-label={`Open full-size figure for ${project.title}`}>
        <Image
          src={project.image!}
          alt={project.imageAlt ?? project.title}
          width={1200}
          height={660}
          sizes={wide ? '(max-width: 1024px) 100vw, 560px' : '(max-width: 1024px) 100vw, 560px'}
          className="h-auto max-h-80 w-full object-contain transition-transform duration-500 group-hover:scale-[1.015]"
        />
        </a>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6 sm:p-8">
        <Meta project={project} />
        <div>
          <h3 className="font-display text-3xl leading-tight text-ink">{project.title}</h3>
          <p className="mt-1.5 text-sm text-muted">{project.tagline}</p>
          {project.team && <p className="mt-1 text-sm text-faint">{project.team}</p>}
        </div>
        <p className="leading-relaxed text-muted">{project.description}</p>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-2">
          <Tags tags={project.tags} />
          <CodeLink project={project} />
        </div>
      </div>
    </article>
  );
}

/** Compact card for projects without a figure. */
function TextCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col gap-4 rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-faint">
      <Meta project={project} />
      <div>
        <h3 className="text-lg font-semibold text-ink">{project.title}</h3>
        <p className="mt-1 text-sm text-muted">{project.tagline}</p>
      </div>
      <p className="text-sm leading-relaxed text-muted">{project.description}</p>
      <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-1">
        <Tags tags={project.tags.slice(0, 4)} />
        <CodeLink project={project} />
      </div>
    </article>
  );
}

export default function Projects() {
  const featured = PROJECTS.filter((p) => p.featured);
  const [lead, ...rest] = featured;
  const visual = rest.filter((p) => p.image);
  const text = rest.filter((p) => !p.image);
  const more = PROJECTS.filter((p) => !p.featured);

  return (
    <Section
      id="projects"
      eyebrow="Selected work"
      title="Projects"
      intro="Research-driven engineering across flight control, machine learning, cloud infrastructure and signal processing."
    >
      <div className="space-y-6">
        {lead && (
          <Reveal>
            <VisualCard project={lead} wide />
          </Reveal>
        )}
        <div className="grid gap-6 lg:grid-cols-2">
          {visual.map((project, i) => (
            <Reveal key={project.id} delay={i * 80}>
              <VisualCard project={project} />
            </Reveal>
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {text.map((project, i) => (
            <Reveal key={project.id} delay={i * 80}>
              <TextCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>

      {more.length > 0 && (
        <Reveal className="mt-10">
          <details className="group rounded-2xl border border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between px-6 py-4 text-sm text-ink [&::-webkit-details-marker]:hidden">
              <span>More projects ({more.length})</span>
              <span aria-hidden className="font-mono text-muted transition-transform group-open:rotate-45">+</span>
            </summary>
            <ul className="divide-y divide-line border-t border-line">
              {more.map((project) => (
                <li key={project.id} className="grid gap-1 px-6 py-5 md:grid-cols-[14rem_1fr] md:gap-8">
                  <div>
                    <p className="font-medium text-ink">{project.title}</p>
                    {project.award && <p className="mt-0.5 text-xs text-accent">{project.award}</p>}
                  </div>
                  <div>
                    <p className="text-sm leading-relaxed text-muted">{project.description}</p>
                    <p className="mt-2 font-mono text-[11px] text-faint">{project.tags.join(' · ')}</p>
                  </div>
                </li>
              ))}
            </ul>
          </details>
          <a
            href={PERSONAL_INFO.linkedinProjectsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1 text-sm text-muted hover:text-ink"
          >
            All projects on LinkedIn <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
          </a>
        </Reveal>
      )}
    </Section>
  );
}
