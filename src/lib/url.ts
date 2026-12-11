/**
 * Every internal link and asset path goes through here.
 *
 * Astro's BASE_URL is "/" locally and "/next-chapter-brief/" on GitHub Pages,
 * so nothing in the markup may hardcode a leading "/" on its own.
 */

const RAW_BASE = import.meta.env.BASE_URL || '/';
export const BASE = RAW_BASE.endsWith('/') ? RAW_BASE.slice(0, -1) : RAW_BASE;

/** A path under the site base, e.g. url('/brand/mark.png') */
export function url(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${BASE}${clean}`;
}

/** A page route for a given language, e.g. page('/briefs', 'hi') -> /repo/hi/briefs */
export function page(path: string, lang: 'en' | 'hi' = 'en'): string {
  const routed = lang === 'hi' ? (path === '/' ? '/hi/' : `/hi${path}`) : path;
  return url(routed);
}
