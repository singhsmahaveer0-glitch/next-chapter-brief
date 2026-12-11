import type { Bi } from './syllabus';

export interface Series {
  slug: string;
  name: Bi;
  dek: Bi;
}

/** A series groups posts that are meant to be read in order. */
export const seriesList: Series[] = [
  {
    slug: 'essay-craft',
    name: { en: 'Essay Craft', hi: 'निबंध कौशल' },
    dek: {
      en: 'How the essay paper is judged, and how to build an argument that survives three hours and a tired examiner.',
      hi: 'निबंध पत्र का मूल्यांकन कैसे होता है, और ऐसा तर्क कैसे बनाएँ जो तीन घंटे और थके परीक्षक के बाद भी टिके।',
    },
  },
  {
    slug: 'budget-basics',
    name: { en: 'Budget Basics', hi: 'बजट की बुनियाद' },
    dek: {
      en: 'How the Union Budget is built, what the fiscal rules bind, and how to read the documents it produces.',
      hi: 'केंद्रीय बजट कैसे बनता है, राजकोषीय नियम किससे बाँधते हैं, और उसके दस्तावेज़ कैसे पढ़ें।',
    },
  },
];

export function getSeries(slug: string): Series | undefined {
  return seriesList.find((s) => s.slug === slug);
}
