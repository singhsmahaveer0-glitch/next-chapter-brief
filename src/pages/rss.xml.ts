import type { APIRoute } from 'astro';
import { allPosts, paperLabel, typeLabel } from '../lib/posts';
import { routeForType } from '../data/content-types';
import { site } from '../data/site';

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = async ({ site: astroSite }) => {
  const origin = astroSite ?? new URL('https://nextchapterbrief.com');
  const abs = (path: string) => new URL(`${BASE}${path}`, origin).href;

  const posts = (await allPosts()).slice(0, 30);

  const items = posts
    .map((post) => {
      const path =
        post.data.language === 'hi'
          ? `/hi/${routeForType(post.data.type)}/${post.id}`
          : `/${routeForType(post.data.type)}/${post.id}`;
      const url = abs(path);
      const category = `${paperLabel(post.data.gs_paper)} · ${typeLabel(post.data.type, post.data.language)}`;
      return `    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${post.data.date.toUTCString()}</pubDate>
      <category>${escapeXml(category)}</category>
      <description>${escapeXml(post.data.summary)}</description>
    </item>`;
    })
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(site.name)}</title>
    <link>${abs('/')}</link>
    <description>${escapeXml(site.description.en)}</description>
    <language>en-in</language>
    <atom:link href="${abs('/rss.xml')}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};
