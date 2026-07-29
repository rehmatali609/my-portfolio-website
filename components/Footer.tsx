import { Cpu } from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="py-8 border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-neutral-600 dark:text-neutral-400 text-xs font-mono">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-2">
          <Cpu className="w-4 h-4 text-amber-500" />
          <span>
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. Built with Next.js 14 & Tailwind CSS.
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-amber-500 transition-colors"
          >
            GitHub
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-amber-500 transition-colors"
          >
            LinkedIn
          </a>
          {SOCIAL_LINKS.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-500 transition-colors"
            >
              {s.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
