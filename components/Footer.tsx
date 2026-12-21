import { PERSONAL_INFO, SOCIAL_LINKS } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="border-t border-line/70 py-10 text-sm text-faint">
      <div className="mx-auto flex max-w-page flex-col gap-4 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} {PERSONAL_INFO.name} · {PERSONAL_INFO.location}
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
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
