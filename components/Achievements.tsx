'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, Trophy, Users } from 'lucide-react';
import Section from './Section';
import Reveal from './Reveal';
import { AWARDS, CERTIFICATES_SHOWN_ELSEWHERE, CERTIFICATIONS, FEATURED_PROOFS, PERSONAL_INFO } from '@/lib/data';

const INITIAL_CERTS = 8;

/** Courses and technical certificates first; school-era and general participation certificates after. */
const CATEGORY_ORDER = ['AI & Data Science', 'Technical & Workshops', 'Hackathons & Competitions', 'Design & Media', 'Leadership & Soft Skills'];

function issueYear(date?: string) {
  const m = date?.match(/(\d{4})/);
  return m ? Number(m[1]) : 0;
}

export default function Achievements() {
  const [showAll, setShowAll] = useState(false);
  const competitions = AWARDS.filter((a) => a.group === 'competition');
  const leadership = AWARDS.filter((a) => a.group === 'leadership');

  const certs = CERTIFICATIONS.filter((c) => !CERTIFICATES_SHOWN_ELSEWHERE.includes(c.id)).sort(
    (a, b) =>
      CATEGORY_ORDER.indexOf(a.category ?? '') - CATEGORY_ORDER.indexOf(b.category ?? '') || issueYear(b.date) - issueYear(a.date),
  );
  const visibleCerts = showAll ? certs : certs.slice(0, INITIAL_CERTS);

  return (
    <Section id="achievements" eyebrow="Recognition" title="Achievements and certifications">
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal className="h-full">
          <section className="card h-full p-6 sm:p-8" aria-labelledby="competitions-title">
            <div className="flex items-center gap-3">
              <Trophy aria-hidden className="h-4 w-4 text-accent" />
              <h3 id="competitions-title" className="eyebrow">
                Competitions
              </h3>
            </div>
            <p className="mt-4 font-display text-3xl text-ink">Three-time hackathon winner</p>
            <ul className="mt-5 space-y-4">
              {competitions.map((award) => (
                <li key={award.title} className="border-l-2 border-accent/60 pl-4">
                  <p className="font-medium text-ink">{award.title}</p>
                  <p className="text-sm text-muted">{award.subtitle}</p>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        <Reveal delay={80} className="h-full">
          <section className="card h-full p-6 sm:p-8" aria-labelledby="leadership-title">
            <div className="flex items-center gap-3">
              <Users aria-hidden className="h-4 w-4 text-accent" />
              <h3 id="leadership-title" className="eyebrow">
                Leadership
              </h3>
            </div>
            <ul className="mt-5 space-y-4">
              {leadership.map((award) => (
                <li key={award.title} className="border-l-2 border-line pl-4">
                  <p className="font-medium text-ink">{award.title}</p>
                  <p className="text-sm text-muted">{award.subtitle}</p>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
      </div>

      <Reveal className="mt-6">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5" role="list" aria-label="Award photos">
          {FEATURED_PROOFS.map((proof) => (
            <figure key={proof.id} role="listitem">
              <a href={proof.image} target="_blank" rel="noopener noreferrer" className="card block overflow-hidden">
                <Image
                  src={proof.image}
                  alt={proof.subtitle}
                  width={480}
                  height={360}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 220px"
                  className="aspect-[4/3] h-auto w-full object-cover transition duration-500 hover:scale-[1.03]"
                />
              </a>
              <figcaption className="mt-2 text-xs leading-snug text-muted">
                {proof.title} · {proof.date}
              </figcaption>
            </figure>
          ))}
        </div>
      </Reveal>

      <Reveal className="mt-6">
        <section className="card p-6 sm:p-8" aria-labelledby="certs-title">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h3 id="certs-title" className="eyebrow">
              Certifications
            </h3>
            <a
              href={PERSONAL_INFO.linkedinCertificationsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-muted hover:text-ink"
            >
              Credentials on LinkedIn <ArrowUpRight aria-hidden className="h-3 w-3" />
            </a>
          </div>
          <ul className="mt-4 grid gap-x-10 md:grid-cols-2">
            {visibleCerts.map((cert) => (
              <li key={cert.id} className="flex items-baseline justify-between gap-4 border-b border-line py-3">
                <div>
                  <p className="text-sm text-ink">{cert.title}</p>
                  <p className="text-xs text-muted">{cert.issuer}</p>
                </div>
                {cert.date && <p className="shrink-0 font-mono text-[11px] text-faint">{cert.date.replace('Issued ', '')}</p>}
              </li>
            ))}
          </ul>
          {certs.length > INITIAL_CERTS && (
            <button onClick={() => setShowAll(!showAll)} className="mt-4 text-sm text-accent hover:underline" aria-expanded={showAll}>
              {showAll ? 'Show fewer' : `Show all ${certs.length} certificates`}
            </button>
          )}
        </section>
      </Reveal>
    </Section>
  );
}
