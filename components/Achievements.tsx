'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import Section from './Section';
import Reveal from './Reveal';
import { AWARDS, CERTIFICATIONS, FEATURED_PROOFS, PERSONAL_INFO } from '@/lib/data';

const INITIAL_CERTS = 6;

export default function Achievements() {
  const [showAll, setShowAll] = useState(false);
  // Scholarships are listed under Education, so they are left out here.
  const awards = AWARDS.filter((a) => !/scholarship|intellectual excellence/i.test(a.title));
  const certs = [...CERTIFICATIONS].sort((a, b) => Number(!!b.highlight) - Number(!!a.highlight));
  const visibleCerts = showAll ? certs : certs.slice(0, INITIAL_CERTS);

  return (
    <Section id="achievements" eyebrow="Recognition" title="Achievements and certifications">
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">Awards</h3>
          <ul className="mt-5 space-y-5">
            {awards.map((award) => (
              <li key={award.title}>
                <p className="font-medium text-ink">{award.title}</p>
                <p className="text-sm text-muted">{award.subtitle}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {FEATURED_PROOFS.map((proof, i) => (
              <Reveal key={proof.id} delay={i * 60}>
                <figure>
                  <a
                    href={proof.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block overflow-hidden rounded-xl border border-line bg-surface"
                  >
                    <Image
                      src={proof.image}
                      alt={proof.subtitle}
                      width={480}
                      height={360}
                      sizes="(max-width: 640px) 50vw, 180px"
                      className="aspect-[4/3] h-auto w-full object-cover opacity-90 transition duration-500 hover:scale-[1.03] hover:opacity-100"
                    />
                  </a>
                  <figcaption className="mt-2 text-xs leading-snug text-muted">
                    {proof.title} · {proof.date}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <Reveal delay={100} className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">Certifications</h3>
            <a
              href={PERSONAL_INFO.linkedinCertificationsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-muted hover:text-ink"
            >
              Verify on LinkedIn <ArrowUpRight aria-hidden className="h-3 w-3" />
            </a>
          </div>
          <ul className="mt-4 divide-y divide-line">
            {visibleCerts.map((cert) => (
              <li key={cert.id} className="flex items-baseline justify-between gap-4 py-3">
                <div>
                  <p className="text-sm text-ink">{cert.title}</p>
                  <p className="text-xs text-muted">{cert.issuer}</p>
                </div>
                {cert.date && <p className="shrink-0 font-mono text-[11px] text-faint">{cert.date.replace('Issued ', '')}</p>}
              </li>
            ))}
          </ul>
          {certs.length > INITIAL_CERTS && (
            <button
              onClick={() => setShowAll(!showAll)}
              className="mt-3 text-sm text-accent hover:underline"
              aria-expanded={showAll}
            >
              {showAll ? 'Show fewer' : `Show all ${certs.length}`}
            </button>
          )}
        </Reveal>
      </div>

    </Section>
  );
}
