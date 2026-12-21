import { ArrowUpRight, FileText, Mail, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '@/lib/data';
import PortraitWindow from './PortraitWindow';

export default function Hero() {
  return (
    <section id="top" tabIndex={-1} aria-label="Introduction" className="relative overflow-hidden outline-none">
      {/* Faint engineering grid, masked so it fades out at the edges */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(rgb(var(--line))_1px,transparent_1px),linear-gradient(90deg,rgb(var(--line))_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_30%_20%,black,transparent_70%)]"
      />
      <div className="relative mx-auto grid max-w-page items-center gap-14 px-5 pb-20 pt-14 sm:px-8 sm:pb-28 sm:pt-20 md:grid-cols-[1fr_17rem] md:gap-10 lg:grid-cols-[1fr_21rem] lg:gap-20">
        <div className="fade-up">
          <p className="eyebrow">{PERSONAL_INFO.role}</p>
          <h1 className="mt-4 font-display text-6xl leading-[0.95] text-ink sm:text-7xl lg:text-8xl">{PERSONAL_INFO.name}</h1>
          <p className="mt-6 max-w-2xl text-xl leading-snug text-ink sm:text-2xl">{PERSONAL_INFO.headline}</p>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted">{PERSONAL_INFO.intro}</p>

          <ul className="mt-7 flex flex-col gap-2 text-sm text-muted sm:flex-row sm:flex-wrap sm:gap-x-6">
            <li className="flex items-center gap-2">
              <span aria-hidden className="h-2 w-2 rounded-full bg-accent" />
              {PERSONAL_INFO.availability}
            </li>
            <li className="flex items-center gap-2">
              <MapPin aria-hidden className="h-4 w-4 text-faint" />
              {PERSONAL_INFO.location}
            </li>
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href={PERSONAL_INFO.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <FileText aria-hidden className="h-4 w-4" />
              Résumé
            </a>
            <a href="#research" className="btn-secondary">
              Research
            </a>
            <a href="#projects" className="btn-secondary">
              Projects
            </a>
          </div>

          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm" aria-label="Profiles">
            <li>
              <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-muted hover:text-ink">
                GitHub <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
              </a>
            </li>
            <li>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-muted hover:text-ink">
                LinkedIn <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
              </a>
            </li>
            <li>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="inline-flex items-center gap-1.5 text-muted hover:text-ink">
                <Mail aria-hidden className="h-3.5 w-3.5" /> Email
              </a>
            </li>
          </ul>
        </div>

        <PortraitWindow />
      </div>
    </section>
  );
}
