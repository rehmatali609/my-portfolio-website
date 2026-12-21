import type { ReactNode } from 'react';

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
  aside?: ReactNode;
};

/** Two-column section: a small label on the left, content on the right. */
export default function Section({ id, title, children, aside }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-line py-14 sm:py-16">
      <div className="mx-auto grid max-w-5xl gap-6 px-5 sm:px-8 md:grid-cols-[11rem_1fr] md:gap-10">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-muted">{title}</h2>
          {aside && <div className="mt-2 text-sm text-muted">{aside}</div>}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
