import Image from 'next/image';
import { ArrowUpRight, Github } from 'lucide-react';
import Section from './Section';
import Reveal from './Reveal';
import { PERSONAL_INFO, PROJECTS } from '@/lib/data';
import type { Project } from '@/lib/types';

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {tags.map((tag) => (
        <li key={tag} className="rounded-full border border-line bg-raised/60 px-2.5 py-0.5 font-mono text-[11px] text-muted">
          {tag}
        </li>
      ))}
    </ul>
  );
}

function StatusBadge({ project }: { project: Project }) {
  if (!project.status) return null;
  const ongoing = project.status === 'In progress';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.12em] ${
        ongoing ? 'border-accent/50 bg-accent/10 text-accent' : 'border-line text-muted'
      }`}
    >
      <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${ongoing ? 'animate-pulse bg-accent motion-reduce:animate-none' : 'bg-faint'}`} />
      {project.status}
    </span>
  );
}

function Links({ project }: { project: Project }) {
  if (!project.githubUrl && !project.liveUrl) return null;
  return (
    <div className="flex flex-wrap gap-3">
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary px-4 py-2"
          aria-label={`${project.title} source code on GitHub`}
        >
          <Github aria-hidden className="h-4 w-4" /> Code
        </a>
      )}
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary px-4 py-2">
          Live demo <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
        </a>
      )}
    </div>
  );
}

/** Project figure; generated diagrams have separate light and dark versions. */
function Figure({ project }: { project: Project }) {
  if (!project.image) return null;
  const framedLight = project.imageTheme === 'light';
  const img = (src: string, className = '') => (
    <Image
      src={src}
      alt={project.imageAlt ?? project.title}
      fill
      sizes="(max-width: 1200px) 100vw, 1100px"
      className={`object-contain transition-transform duration-500 group-hover:scale-[1.01] ${className}`}
    />
  );
  return (
    <a
      href={project.image}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open full-size figure: ${project.imageAlt ?? project.title}`}
      className={`block p-5 sm:p-8 ${framedLight ? 'bg-[#f4f4f1]' : 'bg-raised/60'}`}
    >
      <span className="relative block h-56 w-full sm:h-80 lg:h-[26rem]">
      {project.imageDark ? (
        <>
          {img(project.imageDark, '[.light_&]:hidden')}
          {img(project.image, 'hidden [.light_&]:block')}
        </>
      ) : (
        img(project.image)
      )}
      </span>
    </a>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <article className="card card-hover group overflow-hidden" aria-labelledby={`${project.id}-title`}>
      <div className="border-b border-line">
        <Figure project={project} />
      </div>
      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge project={project} />
            {project.award && <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">{project.award}</span>}
            {project.period && <span className="font-mono text-[11px] text-faint">{project.period}</span>}
          </div>
          <div>
            <h3 id={`${project.id}-title`} className="font-display text-3xl leading-tight text-ink sm:text-4xl">
              {project.title}
            </h3>
            <p className="mt-1.5 text-muted">{project.tagline}</p>
            {project.team && <p className="mt-1 text-xs text-faint">{project.team}</p>}
            {project.statusNote && <p className="mt-2 text-sm text-accent">{project.statusNote}</p>}
          </div>
          <dl className="space-y-4 text-sm leading-relaxed">
            {project.problem && (
              <div>
                <dt className="font-medium text-ink">Problem</dt>
                <dd className="mt-1 text-muted">{project.problem}</dd>
              </div>
            )}
            <div>
              <dt className="font-medium text-ink">What it does</dt>
              <dd className="mt-1 text-muted">{project.description}</dd>
            </div>
          </dl>
        </div>

        <div className="flex flex-col gap-5 text-sm leading-relaxed">
          {project.implementation && (
            <div>
              <p className="font-medium text-ink">Implementation</p>
              <ul className="mt-2 space-y-1.5 text-muted">
                {project.implementation.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-faint" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {project.results && (
            <div className="rounded-xl border border-line bg-raised/60 p-4">
              <p className="font-medium text-ink">Results</p>
              <p className="mt-1 text-muted">{project.results}</p>
            </div>
          )}
          <div className="mt-auto space-y-4 pt-1">
            <Tags tags={project.tags} />
            <Links project={project} />
          </div>
        </div>
      </div>
    </article>
  );
}

function CompactProject({ project }: { project: Project }) {
  return (
    <article className="card card-hover flex h-full flex-col gap-3 p-5">
      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge project={project} />
        {project.award && <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">{project.award}</span>}
      </div>
      <div>
        <h3 className="font-semibold text-ink">{project.title}</h3>
        <p className="text-sm text-muted">{project.tagline}</p>
      </div>
      <p className="text-sm leading-relaxed text-muted">{project.description}</p>
      <p className="mt-auto pt-1 font-mono text-[11px] text-faint">{project.tags.join(' · ')}</p>
    </article>
  );
}

export default function Projects() {
  const featured = PROJECTS.filter((p) => p.featured);
  const more = PROJECTS.filter((p) => !p.featured);

  return (
    <Section
      id="projects"
      eyebrow="Selected work"
      title="Projects"
      intro="From generative AI and flight control to cloud infrastructure and radar signal processing. Results are shown only where they were measured."
    >
      <div className="space-y-8">
        {featured.map((project) => (
          <Reveal key={project.id}>
            <FeaturedProject project={project} />
          </Reveal>
        ))}
      </div>

      {more.length > 0 && (
        <Reveal className="mt-12">
          <details className="group">
            <summary className="card card-hover flex cursor-pointer list-none items-center justify-between px-6 py-4 text-sm text-ink [&::-webkit-details-marker]:hidden">
              <span>
                More projects <span className="text-faint">({more.length})</span>
              </span>
              <span aria-hidden className="font-mono text-lg leading-none text-muted transition-transform duration-300 group-open:rotate-45">
                +
              </span>
            </summary>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((project) => (
                <CompactProject key={project.id} project={project} />
              ))}
            </div>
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
