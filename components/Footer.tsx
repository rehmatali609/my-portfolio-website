import { PERSONAL_INFO, SOCIAL_LINKS } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="border-t border-line py-8 text-sm text-muted">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} {PERSONAL_INFO.name}
        </p>
        <ul className="flex flex-wrap gap-x-4 gap-y-1">
          {SOCIAL_LINKS.map((s) => (
            <li key={s.name}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
                {s.name.replace(' (Twitter)', '')}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
