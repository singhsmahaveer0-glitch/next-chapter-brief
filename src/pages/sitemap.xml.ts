import type { APIRoute } from 'astro';
import { allPosts } from '../lib/posts';
import { routeForType } from '../data/content-types';
import { contentTypes } from '../data/content-types';
import { papers } from '../data/syllabus';
import { seriesList } from '../data/series';

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export const GET: APIRoute = async ({ site }) => {
  const origin = site ?? new URL('https://nextchapterbrief.com');
  const abs = (path: string) => new URL(`${BASE}${path}`, origin).href;

  const staticPaths = [
    '/',
    '/syllabus',
    '/compilations',
    '/series',
    '/prep',
    '/prep/mcqs',
    '/prep/questions',
    '/saved',
    '/search',
    '/about',
    '/corrections',
    '/disclosure',
    '/contact',
  ];

  const typePaths = contentTypes.map((type) => `/${type.route}`);
  const paperPaths = papers.map((paper) => `/syllabus/${paper.slug}`);
  const topicPaths = papers.flatMap((paper) =>
    paper.topics.map((topic) => `/syllabus/${paper.slug}/${topic.slug}`),
  );
  const seriesPaths = seriesList.map((series) => `/series/${series.slug}`);

  const posts = await allPosts();
  const postPaths = posts.map((post) => ({
    path:
      post.data.language === 'hi'
        ? `/hi/${routeForType(post.data.type)}/${post.id}`
        : `/${routeForType(post.data.type)}/${post.id}`,
    lastmod: (post.data.updated ?? post.data.date).toISOString().slice(0, 10),
  }));

  const today = new Date().toISOString().slice(0, 10);

  const plain = [
    ...staticPaths,
    ...typePaths,
    ...paperPaths,
    ...topicPaths,
    ...seriesPaths,
  ];

  const urls = [
    ...plain.map((path) => ({ loc: abs(path), lastmod: today })),
    ...plain.map((path) => ({ loc: abs(`/hi${path === '/' ? '/' : path}`), lastmod: today })),
    ...postPaths.map((entry) => ({ loc: abs(entry.path), lastmod: entry.lastmod })),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${entry.lastmod}</lastmod>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
