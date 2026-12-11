import { getCollection, type CollectionEntry } from 'astro:content';
import { contentTypes, routeForType } from '../data/content-types';
import type { ContentTypeId } from '../data/content-types';
import { papers } from '../data/syllabus';
import { url } from './url';

export type Post = CollectionEntry<'posts'>;

const newestFirst = (a: Post, b: Post) => b.data.date.valueOf() - a.data.date.valueOf();

export async function allPosts(): Promise<Post[]> {
  return (await getCollection('posts')).sort(newestFirst);
}

export async function postsIn(lang: 'en' | 'hi'): Promise<Post[]> {
  return (await allPosts()).filter((p) => p.data.language === lang);
}

export async function postsOfType(lang: 'en' | 'hi', type: ContentTypeId): Promise<Post[]> {
  return (await postsIn(lang)).filter((p) => p.data.type === type);
}

export function postPath(post: Post): string {
  const route = routeForType(post.data.type);
  const path = post.data.language === 'hi' ? `/hi/${route}/${post.id}` : `/${route}/${post.id}`;
  return url(path);
}

export function paperLabel(slug: string): string {
  return papers.find((p) => p.slug === slug)?.code ?? slug.toUpperCase();
}

/** "December 2026" — used for the monthly compilations. */
export function monthKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

export function monthLabel(date: Date, lang: 'en' | 'hi'): string {
  const months = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July',
         'August', 'September', 'October', 'November', 'December'],
    hi: ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई',
         'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'],
  };
  return `${months[lang][date.getMonth()]} ${date.getFullYear()}`;
}

/** Groups posts into [{ key, label, posts }], newest month first. */
export function groupByMonth(posts: Post[], lang: 'en' | 'hi') {
  const map = new Map<string, Post[]>();
  for (const post of posts) {
    const key = monthKey(post.data.date);
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(post);
  }
  return [...map.entries()]
    .sort((a, b) => (a[0] < b[0] ? 1 : -1))
    .map(([key, list]) => ({
      key,
      label: monthLabel(list[0].data.date, lang),
      posts: list,
    }));
}

/** Rough reading time from the raw Markdown body. */
export function readingTime(body: string | undefined, fallback = 4): number {
  if (!body) return fallback;
  const words = body.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

function citationYear(post: Post): number {
  return post.data.date.getFullYear();
}

function authorOf(post: Post): string {
  return post.data.author ?? 'Next Chapter Brief';
}

/** APA-style reference, for the copy button. */
export function apaCitation(post: Post, siteUrl = ''): string {
  const year = citationYear(post);
  const month = post.data.date.getMonth() + 1;
  const day = post.data.date.getDate();
  return `${authorOf(post)}. (${year}, ${month} ${day}). ${post.data.title}. Next Chapter Brief. ${siteUrl}${postPath(post)}`;
}

/** BibTeX entry, for the copy button. */
export function bibtexCitation(post: Post): string {
  const year = citationYear(post);
  const key = `${post.id.split('/').pop()?.replace(/[^a-zA-Z0-9]/g, '') ?? 'entry'}${year}`;
  return [
    `@misc{${key},`,
    `  author       = {${authorOf(post)}},`,
    `  title        = {${post.data.title}},`,
    `  year         = {${year}},`,
    `  howpublished = {Next Chapter Brief},`,
    `  note         = {${paperLabel(post.data.gs_paper)} · ${post.data.type}},`,
    `}`,
  ].join('\n');
}

export function typeLabel(id: ContentTypeId, lang: 'en' | 'hi'): string {
  return contentTypes.find((t) => t.id === id)?.name[lang] ?? id;
}

/* re-exported so components can import route helpers from one place */
export { routeForType, typeById, typeByRoute } from '../data/content-types';
