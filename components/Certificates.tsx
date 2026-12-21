'use client';

import { useState } from 'react';
import Section from './Section';
import { CERTIFICATIONS, PERSONAL_INFO } from '@/lib/data';

const INITIAL_COUNT = 8;

export default function Certificates() {
  const [showAll, setShowAll] = useState(false);
  // Highlighted certificates first, original order kept within each group.
  const sorted = [...CERTIFICATIONS].sort((a, b) => Number(!!b.highlight) - Number(!!a.highlight));
  const visible = showAll ? sorted : sorted.slice(0, INITIAL_COUNT);

  return (
    <Section
      id="certifications"
      title="Certificates"
      aside={
        <a href={PERSONAL_INFO.linkedinCertificationsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-ink hover:underline">
          Credentials on LinkedIn ↗
        </a>
      }
    >
      <ul className="divide-y divide-line">
        {visible.map((cert) => (
          <li key={cert.id} className="flex flex-col gap-0.5 py-3 first:pt-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
            <div>
              <p className="text-ink">{cert.title}</p>
              <p className="text-sm text-muted">{cert.issuer}</p>
            </div>
            {cert.date && <p className="shrink-0 text-sm text-muted">{cert.date.replace('Issued ', '')}</p>}
          </li>
        ))}
      </ul>
      {sorted.length > INITIAL_COUNT && (
        <button onClick={() => setShowAll(!showAll)} className="mt-4 text-sm font-medium text-accent hover:underline">
          {showAll ? 'Show fewer' : `Show all ${sorted.length}`}
        </button>
      )}
    </Section>
  );
}
