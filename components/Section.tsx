import type { ReactNode } from 'react';
import Reveal from './Reveal';

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
};

export default function Section({ id, eyebrow, title, intro, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-16 border-t border-line/70 py-20 sm:py-28">
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <Reveal className="mb-10 max-w-2xl sm:mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
          <h2 id={`${id}-title`} className="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">
            {title}
          </h2>
          {intro && <div className="mt-4 text-base leading-relaxed text-muted">{intro}</div>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
