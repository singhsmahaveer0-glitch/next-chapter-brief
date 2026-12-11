import type { Post } from './posts';

/** Structured data for a post, typed to what the piece actually is. */
export function articleSchema(post: Post, url: string, siteName: string) {
  const type =
    post.data.type === 'news-brief'
      ? 'NewsArticle'
      : post.data.type === 'research'
        ? 'ScholarlyArticle'
        : 'Article';

  return {
    '@context': 'https://schema.org',
    '@type': type,
    headline: post.data.title,
    description: post.data.summary,
    datePublished: post.data.date.toISOString(),
    dateModified: (post.data.updated ?? post.data.date).toISOString(),
    inLanguage: post.data.language === 'hi' ? 'hi-IN' : 'en-IN',
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    author: { '@type': 'Person', name: post.data.author ?? siteName },
    publisher: { '@type': 'Organization', name: siteName },
    keywords: post.data.tags.join(', '),
    articleSection: post.data.gs_paper.toUpperCase(),
    ...(post.data.type === 'research' && post.data.research?.journal
      ? { isPartOf: { '@type': 'Periodical', name: post.data.research.journal } }
      : {}),
  };
}
