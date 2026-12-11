import type { APIRoute } from 'astro';
import { allPosts, paperLabel, postPath, typeLabel } from '../lib/posts';

/**
 * The search index, generated at build time.
 * Kept small on purpose: only the fields a reader would actually type.
 */
export const GET: APIRoute = async () => {
  const posts = await allPosts();

  const index = posts.map((post) => {
    const d = post.data;
    return {
      title: d.title,
      summary: d.summary,
      url: postPath(post),
      paper: d.gs_paper,
      paperLabel: paperLabel(d.gs_paper),
      topics: d.topics,
      stages: d.exam_stage,
      type: d.type,
      typeName: typeLabel(d.type, d.language),
      lang: d.language,
      date: d.date.toISOString().slice(0, 10),
      year: d.date.getFullYear(),
      tags: d.tags,
      sample: d.sample,
    };
  });

  return new Response(JSON.stringify(index), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
