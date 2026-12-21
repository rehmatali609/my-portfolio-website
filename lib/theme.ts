export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'theme';

/**
 * Runs before first paint (inlined in <head>): applies the saved theme, or the OS preference when
 * nothing is saved, so there is no flash of the wrong theme. Also enables scroll-reveal styles.
 */
export const themeInitScript = `(function(){try{var k='${THEME_STORAGE_KEY}',t=localStorage.getItem(k);if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}var d=document.documentElement;d.classList.remove('light','dark');d.classList.add(t,'reveal-on')}catch(e){document.documentElement.classList.add('dark')}})();`;

export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.remove('light', 'dark');
  root.classList.add(theme);
}
