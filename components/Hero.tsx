import Image from 'next/image';
import { ArrowUpRight, Download, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '@/lib/data';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Faint engineering grid, masked so it fades out at the edges */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(rgb(var(--line))_1px,transparent_1px),linear-gradient(90deg,rgb(var(--line))_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_30%_20%,black,transparent_70%)]"
      />
      <div className="relative mx-auto grid max-w-page items-center gap-12 px-5 pb-20 pt-14 sm:px-8 sm:pb-28 sm:pt-20 md:grid-cols-[1fr_15rem] md:gap-10 lg:grid-cols-[1fr_20rem] lg:gap-16">
        <div className="fade-up">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">{PERSONAL_INFO.role}</p>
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

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
            >
              <Download aria-hidden className="h-4 w-4" />
              Résumé
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm text-ink transition-colors hover:border-faint"
            >
              Selected work
            </a>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full px-3 py-2.5 text-sm text-muted transition-colors hover:text-ink"
            >
              GitHub <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full px-3 py-2.5 text-sm text-muted transition-colors hover:text-ink"
            >
              LinkedIn <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="fade-up mx-auto w-full max-w-[15rem] [animation-delay:120ms] md:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-surface">
            <Image
              src="/profile.png"
              alt="Portrait of Rehmat Ali"
              fill
              priority
              sizes="(max-width: 1024px) 15rem, 20rem"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
