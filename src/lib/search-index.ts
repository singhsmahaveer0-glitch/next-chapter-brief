import { allPosts, paperLabel, postPath, typeLabel } from './posts';

export interface IndexEntry {
  title: string;
  summary: string;
  url: string;
  paper: string;
  paperLabel: string;
  topics: string[];
  stages: string[];
  type: string;
  typeName: string;
  lang: string;
  date: string;
  year: number;
  tags: string[];
  sample: boolean;
}

/** Builds the reader-facing index used by search and by the saved list. */
export async function buildIndex(lang: 'en' | 'hi'): Promise<IndexEntry[]> {
  const posts = (await allPosts()).filter((p) => p.data.language === lang);
  return posts.map((post) => {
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
      typeName: typeLabel(d.type, lang),
      lang: d.language,
      date: d.date.toISOString().slice(0, 10),
      year: d.date.getFullYear(),
      tags: d.tags,
      sample: d.sample,
    };
  });
}

/** Escapes a JSON payload for safe inlining inside a <script> block. */
export function inlineJson(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
