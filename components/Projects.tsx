import Image from 'next/image';
import Section from './Section';
import { PERSONAL_INFO, PROJECTS } from '@/lib/data';
import type { Project } from '@/lib/types';

function ProjectLinks({ project }: { project: Project }) {
  if (!project.githubUrl && !project.liveUrl) return null;
  return (
    <div className="flex gap-4 text-sm">
      {project.githubUrl && (
        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-accent hover:underline">
          Code ↗
        </a>
      )}
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-accent hover:underline">
          Live ↗
        </a>
      )}
    </div>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <p className="text-sm text-muted">
      {tags.join(' · ')}
    </p>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <article className="rounded-lg border border-line bg-card p-5 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-serif text-2xl font-semibold text-ink">{project.title}</h3>
        {project.period && <span className="text-sm text-muted">{project.period}</span>}
      </div>
      <p className="mt-1 text-ink">{project.tagline}</p>
      {project.team && <p className="mt-1 text-sm text-muted">{project.team}</p>}

      <p className="mt-4 leading-relaxed text-muted">{project.description}</p>

      {project.highlights && (
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-line-strong">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}

      {project.image && (
        <figure className="mt-6 overflow-hidden rounded-md border border-line bg-white">
          <Image
            src={project.image}
            alt={project.imageAlt ?? project.title}
            width={1584}
            height={946}
            sizes="(max-width: 768px) 100vw, 720px"
            className="h-auto w-full"
          />
        </figure>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <Tags tags={project.tags} />
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

function ProjectRow({ project }: { project: Project }) {
  return (
    <article className="py-6 first:pt-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-lg font-semibold text-ink">{project.title}</h3>
        {project.award && <span className="text-sm text-accent">{project.award.replace(' @ ', ', ')}</span>}
      </div>
      <p className="text-sm text-muted">{project.tagline}</p>
      <p className="mt-3 leading-relaxed text-muted">{project.description}</p>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <Tags tags={project.tags} />
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

export default function Projects() {
  const withImages = PROJECTS.filter((p) => p.image);
  const others = PROJECTS.filter((p) => !p.image);

  return (
    <Section
      id="projects"
      title="Projects"
      aside={
        <a href={PERSONAL_INFO.linkedinProjectsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-ink hover:underline">
          More on LinkedIn ↗
        </a>
      }
    >
      <div className="space-y-6">
        {withImages.map((project) => (
          <FeaturedProject key={project.id} project={project} />
        ))}
      </div>
      <div className="mt-10 divide-y divide-line">
        {others.map((project) => (
          <ProjectRow key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}
