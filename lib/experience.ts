import type { ExperienceItem } from './types';

/**
 * Reverse-chronological order: ongoing roles first (most recent start first, with any `pinLast` role
 * placed at the end of that group), then completed roles by end date, most recent first.
 */
export function sortExperience(items: ExperienceItem[]): ExperienceItem[] {
  const desc = (a = '', b = '') => b.localeCompare(a);
  const ongoing = items
    .filter((i) => !i.end)
    .sort((a, b) => Number(!!a.pinLast) - Number(!!b.pinLast) || desc(a.start, b.start));
  const completed = items.filter((i) => i.end).sort((a, b) => desc(a.end, b.end) || desc(a.start, b.start));
  return [...ongoing, ...completed];
}
