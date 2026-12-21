import Section from './Section';
import { RECOMMENDATIONS } from '@/lib/data';

export default function Recommendations() {
  return (
    <Section id="recommendations" title="References">
      <div className="space-y-8">
        {RECOMMENDATIONS.map((rec) => (
          <figure key={rec.id}>
            <blockquote className="border-l-2 border-line-strong pl-4 font-serif text-lg leading-relaxed text-ink">
              {rec.text.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </blockquote>
            <figcaption className="mt-2 pl-4 text-sm text-muted">
              <span className="font-medium text-ink">{rec.name}</span>, {rec.role.split(' | ').pop()?.replace('@', 'at ')}
              <span className="block">Via LinkedIn, {rec.dateAndRelation.split(',').slice(0, 2).join(',')}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
