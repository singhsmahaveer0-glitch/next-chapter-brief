import { defineConfig } from 'astro/config';

/**
 * Deployment target: GitHub Pages, as a *project* site, so the whole app lives
 * under a sub-path rather than the domain root.
 *
 *   live URL: https://singhsmahaveer0-glitch.github.io/next-chapter-brief/
 *
 * When you move to your own domain (nextchapterbrief.com), build with:
 *   SITE_URL=https://nextchapterbrief.com BASE_PATH=/ npm run build
 * and the links and canonical URLs follow automatically.
 */
const site = process.env.SITE_URL ?? 'https://singhsmahaveer0-glitch.github.io';
const base = process.env.BASE_PATH ?? '/next-chapter-brief';

export default defineConfig({
  site,
  base,
  outDir: process.env.OUT_DIR ?? 'dist',
});
