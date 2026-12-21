import Image from 'next/image';
import { PERSONAL_INFO } from '@/lib/data';

const LINKS = [
  { label: 'Email', href: `mailto:${PERSONAL_INFO.email}` },
  { label: 'GitHub', href: PERSONAL_INFO.github },
  { label: 'LinkedIn', href: PERSONAL_INFO.linkedin },
  { label: 'Résumé', href: PERSONAL_INFO.resumeUrl },
];

export default function Intro() {
  return (
    <section id="top" className="mx-auto max-w-5xl px-5 pb-14 pt-14 sm:px-8 sm:pt-20">
      <div className="flex flex-col-reverse gap-10 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-2xl">
          <h1 className="font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            {PERSONAL_INFO.name}
          </h1>
          <p className="mt-2 text-base text-muted">
            {PERSONAL_INFO.role} · {PERSONAL_INFO.location}
          </p>
          <p className="mt-6 text-lg leading-relaxed text-ink">{PERSONAL_INFO.headline}</p>

          <div className="mt-6 space-y-4 leading-relaxed text-muted">
            {PERSONAL_INFO.about.slice(1).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="font-medium text-accent underline-offset-4 hover:underline"
                >
                  {link.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative h-40 w-32 shrink-0 overflow-hidden rounded-md border border-line bg-subtle sm:h-52 sm:w-44">
          <Image
            src="/profile.png"
            alt="Portrait of Rehmat Ali"
            fill
            priority
            sizes="(max-width: 640px) 128px, 176px"
            className="object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
}
