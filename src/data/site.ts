/**
 * One place for the facts about the publication itself.
 * Change these here and they update the footer, the feed, the sitemap and the
 * structured data at once.
 */
export const site = {
  name: 'Next Chapter Brief',
  shortName: 'NCB',
  tagline: {
    en: 'Understand the policy. Write the next chapter.',
    hi: 'नीति को समझो, अगला अध्याय लिखो।',
  },
  description: {
    en: 'An independent, bilingual publication that reads Indian policy, research and the news, and explains what it means for the UPSC Civil Services syllabus.',
    hi: 'एक स्वतंत्र, द्विभाषी प्रकाशन जो भारतीय नीति, शोध और समाचार पढ़कर बताता है कि यूपीएससी सिविल सेवा पाठ्यक्रम के लिए उसका क्या अर्थ है।',
  },
  author: 'Next Chapter Brief',
  email: 'singhsmahaveer0@gmail.com',
  /**
   * Set this to your newsletter provider's form endpoint (Buttondown, Substack,
   * Mailchimp and the like) and the signup form appears automatically.
   * Left empty, the block falls back to an email subscribe link — no third party,
   * no silent data collection.
   */
  newsletterUrl: '',
  ogImage: '/brand/og.png',
};

export type Site = typeof site;
