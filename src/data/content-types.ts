import type { Bi } from './syllabus';

export type ContentTypeId =
  | 'news-brief'
  | 'editorial'
  | 'policy'
  | 'report'
  | 'research'
  | 'explainer';

export interface ContentTypeMeta {
  id: ContentTypeId;
  route: string;
  name: Bi;
  dek: Bi;
}

/** The six kinds of piece that carry content. Compilations are generated, not written. */
export const contentTypes: ContentTypeMeta[] = [
  {
    id: 'news-brief',
    route: 'briefs',
    name: { en: 'News Briefs', hi: 'समाचार ब्रीफ़' },
    dek: {
      en: 'A dated brief: why it is in the news, the facts that matter for Prelims, the Mains angle, and the source.',
      hi: 'तिथि-युक्त ब्रीफ़: खबर में क्यों है, प्रारंभिक के तथ्य, मुख्य परीक्षा का दृष्टिकोण, और स्रोत।',
    },
  },
  {
    id: 'editorial',
    route: 'opinion',
    name: { en: 'Editorial & Opinion', hi: 'संपादकीय एवं विचार' },
    dek: {
      en: 'A third-party editorial summarised fairly, or the author\u2019s own argument, clearly labelled as opinion.',
      hi: 'किसी और का संपादकीय निष्पक्ष सारांश, या लेखक का अपना तर्क \u2014 स्पष्ट रूप से विचार के रूप में चिह्नित।',
    },
  },
  {
    id: 'policy',
    route: 'policy',
    name: { en: 'Policy Tracker', hi: 'नीति ट्रैकर' },
    dek: {
      en: 'Schemes and bills with their ministry, status, objectives, official document and the questions still open.',
      hi: 'योजनाएँ और विधेयक \u2014 मंत्रालय, स्थिति, उद्देश्य, आधिकारिक दस्तावेज़ और अनुत्तरित प्रश्नों के साथ।',
    },
  },
  {
    id: 'report',
    route: 'reports',
    name: { en: 'Reports & Indices', hi: 'रिपोर्ट एवं सूचकांक' },
    dek: {
      en: 'Who published it, what it measures, where India stands, and which findings actually matter.',
      hi: 'किसने प्रकाशित किया, क्या मापता है, भारत कहाँ है, और कौन-से निष्कर्ष वास्तव में मायने रखते हैं।',
    },
  },
  {
    id: 'research',
    route: 'research',
    name: { en: 'Research Notes', hi: 'शोध नोट्स' },
    dek: {
      en: 'A journal article read for you: findings, limitations, relevance for the exam, and a citation you can copy.',
      hi: 'शोध-पत्र आपके लिए पढ़ा गया: निष्कर्ष, सीमाएँ, परीक्षा के लिए प्रासंगिकता, और कॉपी करने योग्य उद्धरण।',
    },
  },
  {
    id: 'explainer',
    route: 'explainers',
    name: { en: 'Explainers', hi: 'व्याख्या' },
    dek: {
      en: 'The background a news item assumes you already have, with a table of contents and sources.',
      hi: 'वह पृष्ठभूमि जो खबर मान लेती है कि आपके पास पहले से है \u2014 विषय-सूची और स्रोतों के साथ।',
    },
  },
];

export function typeByRoute(route: string): ContentTypeMeta | undefined {
  return contentTypes.find((t) => t.route === route);
}

export function typeById(id: string): ContentTypeMeta | undefined {
  return contentTypes.find((t) => t.id === id);
}

export function routeForType(id: ContentTypeId): string {
  return typeById(id)?.route ?? 'briefs';
}
