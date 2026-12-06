/**
 * Resolves public asset URLs for both the platform preview (base './')
 * and GitHub Pages deployment (base '/noxaevents/').
 */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL;
  const prefix = base === './' || base === '/' ? '/' : base;
  return `${prefix}${path}`;
}
