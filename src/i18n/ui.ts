export const languages = { en: 'English', hi: 'हिन्दी' } as const;
export type Lang = keyof typeof languages;

export const ui: Record<Lang, Record<string, string>> = {
  en: {
    siteName: 'Next Chapter Brief',
    tagline: 'Understand the policy. Write the next chapter.',
    skipToContent: 'Skip to content',
    navLabel: 'Primary',
    navHome: 'Home',
    navBriefs: 'News Briefs',
    navPolicy: 'Policy Tracker',
    navExplainer: 'Explainers',
    navSyllabus: 'Syllabus',
    navAbout: 'About',
    menuOpen: 'Open menu',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    langSwitch: 'Read in Hindi',
    langSwitchShort: 'हिन्दी',
    heroEyebrow: 'Independent · Evidence-based · Non-partisan',
    heroTitle: 'Policy, decoded for the UPSC syllabus.',
    heroLede:
      'Next Chapter Brief reads the news, the journals and the government\u2019s own paperwork, then explains what it means for your syllabus \u2014 in plain language, with sources you can check yourself.',
    heroPrimary: 'Browse by syllabus',
    heroSecondary: 'Read the latest brief',
    heroStages: 'Prelims · Mains · Essay · Interview',
    findHeading: 'What you will find here',
    findLede: 'Every piece is tagged to the syllabus, so you can read it once and revise it later.',
    cardBriefsTitle: 'News Briefs',
    cardBriefsText:
      'A dated brief of 150\u2013250 words: why it is in the news, the facts that matter for Prelims, the Mains angle, and the source link.',
    cardPolicyTitle: 'Policy Tracker',
    cardPolicyText:
      'Each scheme and bill: the ministry, its current status, the objectives, the official PDF, and the questions it still leaves open.',
    cardResearchTitle: 'Research Notes',
    cardResearchText:
      'Journal articles read for you \u2014 findings, limitations, and a plain note on why the paper matters for the exam.',
    footerBlurb:
      'An independent publication on Indian policy, read through the UPSC syllabus. No coaching affiliation, no sponsored content.',
    footerSections: 'Sections',
    footerSite: 'The site',
    footerAbout: 'About',
    footerCorrections: 'Corrections policy',
    footerDisclosure: 'Funding & disclosure',
    footerContact: 'Contact',
    footerRights: 'All original writing is the author\u2019s own. Third-party work is summarised and linked, never reproduced.',
    placeholderTitle: 'This section is being built',
    placeholderText:
      'You are looking at the Phase 1 skeleton: design system, page frame, header, footer and the language toggle. The sections themselves arrive in the next phases.',
    placeholderBack: 'Back to the home page',
  },
  hi: {
    siteName: 'Next Chapter Brief',
    tagline: 'नीति को समझो, अगला अध्याय लिखो।',
    skipToContent: 'मुख्य सामग्री पर जाएँ',
    navLabel: 'मुख्य मेन्यू',
    navHome: 'मुख्य पृष्ठ',
    navBriefs: 'समाचार ब्रीफ़',
    navPolicy: 'नीति ट्रैकर',
    navExplainer: 'व्याख्या',
    navSyllabus: 'पाठ्यक्रम',
    navAbout: 'परिचय',
    menuOpen: 'मेन्यू खोलें',
    themeToDark: 'गहरे रंग में देखें',
    themeToLight: 'हल्के रंग में देखें',
    langSwitch: 'Read in English',
    langSwitchShort: 'English',
    heroEyebrow: 'स्वतंत्र · प्रमाण-आधारित · निष्पक्ष',
    heroTitle: 'यूपीएससी पाठ्यक्रम के लिए नीति, सरल भाषा में।',
    heroLede:
      'Next Chapter Brief समाचार, शोध-पत्रों और सरकारी दस्तावेज़ों को पढ़कर बताता है कि आपके पाठ्यक्रम के लिए उसका क्या अर्थ है \u2014 सरल भाषा में, और ऐसे स्रोतों के साथ जिन्हें आप स्वयं जाँच सकें।',
    heroPrimary: 'पाठ्यक्रम के अनुसार देखें',
    heroSecondary: 'नवीनतम ब्रीफ़ पढ़ें',
    heroStages: 'प्रारंभिक · मुख्य · निबंध · साक्षात्कार',
    findHeading: 'यहाँ आपको क्या मिलेगा',
    findLede: 'हर लेख पाठ्यक्रम से जुड़ा होता है, इसलिए एक बार पढ़िए और बाद में दोहराइए।',
    cardBriefsTitle: 'समाचार ब्रीफ़',
    cardBriefsText:
      '150\u2013250 शब्दों का तिथि-युक्त ब्रीफ़: खबर में क्यों है, प्रारंभिक के लिए कौन-से तथ्य, मुख्य परीक्षा का दृष्टिकोण, और स्रोत का लिंक।',
    cardPolicyTitle: 'नीति ट्रैकर',
    cardPolicyText:
      'हर योजना और विधेयक: मंत्रालय, वर्तमान स्थिति, उद्देश्य, आधिकारिक पीडीएफ़, और वे प्रश्न जो अभी अनुत्तरित हैं।',
    cardResearchTitle: 'शोध नोट्स',
    cardResearchText:
      'शोध-पत्र आपके लिए पढ़े गए \u2014 निष्कर्ष, सीमाएँ, और सरल भाषा में यह कि वह पत्र परीक्षा के लिए क्यों महत्वपूर्ण है।',
    footerBlurb:
      'भारतीय नीति पर एक स्वतंत्र प्रकाशन, यूपीएससी पाठ्यक्रम की नज़र से। कोई कोचिंग संबद्धता नहीं, कोई प्रायोजित सामग्री नहीं।',
    footerSections: 'अनुभाग',
    footerSite: 'साइट',
    footerAbout: 'परिचय',
    footerCorrections: 'सुधार नीति',
    footerDisclosure: 'वित्तपोषण एवं हित-प्रकटीकरण',
    footerContact: 'संपर्क',
    footerRights:
      'सभी मौलिक लेखन लेखक का अपना है। अन्य लेखकों की सामग्री सारांशित और लिंक की जाती है, उसकी पूरी प्रतिलिपि नहीं बनाई जाती।',
    placeholderTitle: 'यह अनुभाग बन रहा है',
    placeholderText:
      'आप चरण 1 का ढाँचा देख रहे हैं: डिज़ाइन सिस्टम, पेज ढाँचा, हेडर, फुटर और भाषा टॉगल। अनुभाग स्वयं अगले चरणों में बनेंगे।',
    placeholderBack: 'मुख्य पृष्ठ पर लौटें',
  },
};

export function useTranslations(lang: Lang) {
  return ui[lang];
}
