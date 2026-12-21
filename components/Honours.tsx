import Image from 'next/image';
import Section from './Section';
import { AWARDS, FEATURED_PROOFS } from '@/lib/data';

export default function Honours() {
  return (
    <Section id="honours" title="Honours">
      <ul className="space-y-3">
        {AWARDS.map((award) => (
          <li key={award.title} className="leading-relaxed">
            <span className="font-medium text-ink">{award.title}</span>
            <span className="text-muted"> — {award.subtitle}</span>
          </li>
        ))}
      </ul>

      <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-3">
        {FEATURED_PROOFS.map((proof) => (
          <figure key={proof.id}>
            <a href={proof.image} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-md border border-line bg-subtle">
              <Image
                src={proof.image}
                alt={proof.subtitle}
                width={600}
                height={400}
                sizes="(max-width: 1024px) 50vw, 240px"
                className="aspect-[3/2] h-auto w-full object-cover transition-opacity hover:opacity-90"
              />
            </a>
            <figcaption className="mt-2 text-sm leading-snug text-muted">
              {proof.title}, {proof.date}
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
