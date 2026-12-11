/**
 * The UPSC Civil Services syllabus taxonomy.
 *
 * This is the spine of the whole site: every post will be tagged to one of these
 * papers and topics in Phase 3, and every hub page is generated from this file.
 * Add a topic here and its hub page, chip and filter appear everywhere automatically.
 */

export type Lang = 'en' | 'hi';
export type Stage = 'prelims' | 'mains' | 'essay' | 'interview';

export interface Bi {
  en: string;
  hi: string;
}

export interface Topic {
  slug: string;
  name: Bi;
  blurb: Bi;
  subs: Bi[];
}

export interface Paper {
  slug: string;
  code: string;
  name: Bi;
  subtitle: Bi;
  blurb: Bi;
  stages: Stage[];
  topics: Topic[];
}

export const stages: { id: Stage; name: Bi }[] = [
  { id: 'prelims', name: { en: 'Prelims', hi: 'प्रारंभिक' } },
  { id: 'mains', name: { en: 'Mains', hi: 'मुख्य' } },
  { id: 'essay', name: { en: 'Essay', hi: 'निबंध' } },
  { id: 'interview', name: { en: 'Interview', hi: 'साक्षात्कार' } },
];

export const stageNotes: Record<Stage, Bi> = {
  prelims: {
    en: 'Two objective papers. Paper I draws on GS1–GS3 plus current affairs; Paper II (CSAT) is qualifying at 33%.',
    hi: 'दो वस्तुनिष्ठ पत्र। पत्र I में सामान्य अध्ययन I–III और समसामयिकी आते हैं; पत्र II (सीसैट) 33% के साथ अर्हकारी है।',
  },
  mains: {
    en: 'Nine papers. The four General Studies papers carry 250 marks each, alongside Essay and the optional.',
    hi: 'नौ पत्र। चारों सामान्य अध्ययन पत्रों में से प्रत्येक 250 अंक का है, साथ में निबंध और वैकल्पिक विषय।',
  },
  essay: {
    en: 'One paper, 250 marks, two essays. Judged on structure, range of reference and clarity rather than information.',
    hi: 'एक पत्र, 250 अंक, दो निबंध। मूल्यांकन संरचना, संदर्भ-विस्तार और स्पष्टता पर होता है, केवल सूचना पर नहीं।',
  },
  interview: {
    en: '275 marks. Questions follow your DAF and run across the whole syllabus, so breadth matters more than depth here.',
    hi: '275 अंक। प्रश्न आपके डीएएफ़ से चलते हैं और पूरे पाठ्यक्रम में फैले होते हैं, इसलिए यहाँ विस्तार गहराई से अधिक मायने रखता है।',
  },
};

export const papers: Paper[] = [
  {
    slug: 'gs1',
    code: 'GS I',
    name: { en: 'General Studies I', hi: 'सामान्य अध्ययन I' },
    subtitle: {
      en: 'History, Art & Culture, Geography, Society',
      hi: 'इतिहास, कला एवं संस्कृति, भूगोल, समाज',
    },
    blurb: {
      en: 'The past and the ground beneath it: how India was governed, built, believed and divided, and how its society is changing now.',
      hi: 'अतीत और उसकी ज़मीन: भारत कैसे शासित, निर्मित और विभाजित हुआ, और उसका समाज आज कैसे बदल रहा है।',
    },
    stages: ['prelims', 'mains', 'interview'],
    topics: [
      {
        slug: 'history',
        name: { en: 'History', hi: 'इतिहास' },
        blurb: {
          en: 'From the earliest settlements to the first decades after independence.',
          hi: 'आरंभिक बस्तियों से लेकर स्वतंत्रता के बाद के पहले दशकों तक।',
        },
        subs: [
          { en: 'Ancient India', hi: 'प्राचीन भारत' },
          { en: 'Medieval India', hi: 'मध्यकालीन भारत' },
          { en: 'Modern India and the freedom struggle', hi: 'आधुनिक भारत एवं स्वतंत्रता संग्राम' },
          { en: 'Post-independence India', hi: 'स्वतंत्रता के बाद का भारत' },
          { en: 'World history', hi: 'विश्व इतिहास' },
        ],
      },
      {
        slug: 'art-culture',
        name: { en: 'Art & Culture', hi: 'कला एवं संस्कृति' },
        blurb: {
          en: 'Architecture, sculpture, performance and text — and what they say about the societies that made them.',
          hi: 'वास्तुकला, मूर्तिकला, प्रदर्शन और साहित्य — और ये अपने समाजों के बारे में क्या बताते हैं।',
        },
        subs: [
          { en: 'Architecture', hi: 'वास्तुकला' },
          { en: 'Sculpture and painting', hi: 'मूर्तिकला एवं चित्रकला' },
          { en: 'Classical and folk arts', hi: 'शास्त्रीय एवं लोक कलाएँ' },
          { en: 'Literature', hi: 'साहित्य' },
          { en: 'Religion and philosophy', hi: 'धर्म एवं दर्शन' },
        ],
      },
      {
        slug: 'geography',
        name: { en: 'Geography', hi: 'भूगोल' },
        blurb: {
          en: 'Physical processes, resources, and the human map laid over them.',
          hi: 'भौतिक प्रक्रियाएँ, संसाधन, और उनके ऊपर बना मानवीय नक़्शा।',
        },
        subs: [
          { en: 'Physical geography', hi: 'भौतिक भूगोल' },
          { en: 'Resources and minerals', hi: 'संसाधन एवं खनिज' },
          { en: 'Human and economic geography', hi: 'मानव एवं आर्थिक भूगोल' },
          { en: 'World geography', hi: 'विश्व भूगोल' },
          { en: 'Map-based questions', hi: 'मानचित्र-आधारित प्रश्न' },
        ],
      },
      {
        slug: 'society',
        name: { en: 'Indian Society', hi: 'भारतीय समाज' },
        blurb: {
          en: 'Diversity, inequality, migration and the pressures of a young, urbanising population.',
          hi: 'विविधता, असमानता, प्रवासन और युवा, शहरीकृत होती आबादी का दबाव।',
        },
        subs: [
          { en: 'Diversity of Indian society', hi: 'भारतीय समाज की विविधता' },
          { en: 'Social empowerment', hi: 'सामाजिक सशक्तीकरण' },
          { en: 'Poverty and development issues', hi: 'गरीबी एवं विकास के मुद्दे' },
          { en: 'Urbanisation', hi: 'शहरीकरण' },
          { en: 'Globalisation and its effects', hi: 'वैश्वीकरण और उसके प्रभाव' },
        ],
      },
    ],
  },
  {
    slug: 'gs2',
    code: 'GS II',
    name: { en: 'General Studies II', hi: 'सामान्य अध्ययन II' },
    subtitle: {
      en: 'Polity, Governance, Social Justice, International Relations',
      hi: 'राजव्यवस्था, शासन, सामाजिक न्याय, अंतरराष्ट्रीय संबंध',
    },
    blurb: {
      en: 'How the Indian state is built, how it delivers, whom it protects, and how it deals with the world.',
      hi: 'भारतीय राज्य कैसे बना है, कैसे काम करता है, किसकी रक्षा करता है, और दुनिया से कैसे व्यवहार करता है।',
    },
    stages: ['prelims', 'mains', 'interview'],
    topics: [
      {
        slug: 'polity',
        name: { en: 'Polity & Constitution', hi: 'राजव्यवस्था एवं संविधान' },
        blurb: {
          en: 'The Constitution, its institutions, and the arguments that keep them in tension.',
          hi: 'संविधान, उसकी संस्थाएँ, और वे बहसें जो उनके बीच तनाव बनाए रखती हैं।',
        },
        subs: [
          { en: 'Constitution and its features', hi: 'संविधान एवं उसकी विशेषताएँ' },
          { en: 'Union and State structure', hi: 'संघ एवं राज्य संरचना' },
          { en: 'Federalism and devolution', hi: 'संघवाद एवं शक्ति-हस्तांतरण' },
          { en: 'Parliament and legislature', hi: 'संसद एवं विधायिका' },
          { en: 'Judiciary', hi: 'न्यायपालिका' },
          { en: 'Constitutional and statutory bodies', hi: 'संवैधानिक एवं सांविधिक निकाय' },
          { en: 'Local government', hi: 'स्थानीय शासन' },
        ],
      },
      {
        slug: 'governance',
        name: { en: 'Governance', hi: 'शासन' },
        blurb: {
          en: 'Delivery, transparency, accountability and the machinery that carries policy to the citizen.',
          hi: 'वितरण, पारदर्शिता, जवाबदेही और वह तंत्र जो नीति को नागरिक तक पहुँचाता है।',
        },
        subs: [
          { en: 'Good governance', hi: 'सुशासन' },
          { en: 'Transparency and accountability', hi: 'पारदर्शिता एवं जवाबदेही' },
          { en: 'e-Governance', hi: 'ई-गवर्नेंस' },
          { en: 'Civil services', hi: 'सिविल सेवाएँ' },
          { en: 'RTI and grievance redress', hi: 'सूचना का अधिकार एवं शिकायत निवारण' },
        ],
      },
      {
        slug: 'social-justice',
        name: { en: 'Social Justice', hi: 'सामाजिक न्याय' },
        blurb: {
          en: 'Welfare schemes and the questions of who is covered, who is missed, and why.',
          hi: 'कल्याणकारी योजनाएँ और यह प्रश्न कि कौन शामिल है, कौन छूट रहा है, और क्यों।',
        },
        subs: [
          { en: 'Welfare schemes', hi: 'कल्याणकारी योजनाएँ' },
          { en: 'Health', hi: 'स्वास्थ्य' },
          { en: 'Education', hi: 'शिक्षा' },
          { en: 'Vulnerable sections', hi: 'वंचित वर्ग' },
          { en: 'Women and children', hi: 'महिला एवं बाल' },
        ],
      },
      {
        slug: 'international-relations',
        name: { en: 'International Relations', hi: 'अंतरराष्ट्रीय संबंध' },
        blurb: {
          en: 'Neighbours, partners, groupings and the institutions India works through.',
          hi: 'पड़ोसी, साझेदार, समूह और वे संस्थाएँ जिनके माध्यम से भारत काम करता है।',
        },
        subs: [
          { en: 'India and its neighbours', hi: 'भारत और उसके पड़ोसी' },
          { en: 'Bilateral relations', hi: 'द्विपक्षीय संबंध' },
          { en: 'Global groupings', hi: 'वैश्विक समूह' },
          { en: 'International institutions', hi: 'अंतरराष्ट्रीय संस्थाएँ' },
          { en: 'Diaspora', hi: 'प्रवासी भारतीय' },
        ],
      },
    ],
  },
  {
    slug: 'gs3',
    code: 'GS III',
    name: { en: 'General Studies III', hi: 'सामान्य अध्ययन III' },
    subtitle: {
      en: 'Economy, Agriculture, Science & Tech, Environment, Disaster Management, Internal Security',
      hi: 'अर्थव्यवस्था, कृषि, विज्ञान एवं प्रौद्योगिकी, पर्यावरण, आपदा प्रबंधन, आंतरिक सुरक्षा',
    },
    blurb: {
      en: 'The material base: how India earns, grows, feeds itself, builds technology and secures its territory.',
      hi: 'भौतिक आधार: भारत कैसे कमाता है, बढ़ता है, अपना भरण-पोषण करता है, तकनीक बनाता है और अपनी सीमाएँ सुरक्षित रखता है।',
    },
    stages: ['prelims', 'mains', 'interview'],
    topics: [
      {
        slug: 'economy',
        name: { en: 'Economy', hi: 'अर्थव्यवस्था' },
        blurb: {
          en: 'Growth, fiscal and monetary policy, banking and the shape of inclusion.',
          hi: 'वृद्धि, राजकोषीय एवं मौद्रिक नीति, बैंकिंग और समावेशन का स्वरूप।',
        },
        subs: [
          { en: 'Growth and development', hi: 'वृद्धि एवं विकास' },
          { en: 'Budget and fiscal policy', hi: 'बजट एवं राजकोषीय नीति' },
          { en: 'Monetary policy and banking', hi: 'मौद्रिक नीति एवं बैंकिंग' },
          { en: 'Capital markets', hi: 'पूँजी बाज़ार' },
          { en: 'Inclusive growth', hi: 'समावेशी विकास' },
        ],
      },
      {
        slug: 'agriculture',
        name: { en: 'Agriculture', hi: 'कृषि' },
        blurb: {
          en: 'Irrigation, procurement, subsidies and the politics of the food supply chain.',
          hi: 'सिंचाई, खरीद, सब्सिडी और खाद्य आपूर्ति शृंखला की राजनीति।',
        },
        subs: [
          { en: 'Irrigation', hi: 'सिंचाई' },
          { en: 'Food processing', hi: 'खाद्य प्रसंस्करण' },
          { en: 'MSP and subsidies', hi: 'न्यूनतम समर्थन मूल्य एवं सब्सिडी' },
          { en: 'Public distribution system', hi: 'सार्वजनिक वितरण प्रणाली' },
          { en: 'Land and credit', hi: 'भूमि एवं ऋण' },
        ],
      },
      {
        slug: 'science-tech',
        name: { en: 'Science & Technology', hi: 'विज्ञान एवं प्रौद्योगिकी' },
        blurb: {
          en: 'Space, biotech, computing and energy — with the policy questions each one raises.',
          hi: 'अंतरिक्ष, जैव प्रौद्योगिकी, कंप्यूटिंग और ऊर्जा — और हर एक से जुड़े नीतिगत प्रश्न।',
        },
        subs: [
          { en: 'Space', hi: 'अंतरिक्ष' },
          { en: 'Biotechnology', hi: 'जैव प्रौद्योगिकी' },
          { en: 'IT and AI', hi: 'सूचना प्रौद्योगिकी एवं एआई' },
          { en: 'Intellectual property', hi: 'बौद्धिक संपदा' },
          { en: 'Energy and new technology', hi: 'ऊर्जा एवं नई प्रौद्योगिकी' },
        ],
      },
      {
        slug: 'environment',
        name: { en: 'Environment', hi: 'पर्यावरण' },
        blurb: {
          en: 'Conservation law, pollution, climate commitments and the trade-offs they impose.',
          hi: 'संरक्षण कानून, प्रदूषण, जलवायु प्रतिबद्धताएँ और उनसे बने समझौते।',
        },
        subs: [
          { en: 'Conservation', hi: 'संरक्षण' },
          { en: 'Pollution', hi: 'प्रदूषण' },
          { en: 'Climate change', hi: 'जलवायु परिवर्तन' },
          { en: 'Environmental impact assessment', hi: 'पर्यावरणीय प्रभाव आकलन' },
          { en: 'Biodiversity', hi: 'जैव विविधता' },
        ],
      },
      {
        slug: 'disaster-management',
        name: { en: 'Disaster Management', hi: 'आपदा प्रबंधन' },
        blurb: {
          en: 'The disaster cycle, the institutions that run it, and what actually changes after an event.',
          hi: 'आपदा चक्र, उसे चलाने वाली संस्थाएँ, और घटना के बाद वास्तव में क्या बदलता है।',
        },
        subs: [
          { en: 'Disaster cycle', hi: 'आपदा चक्र' },
          { en: 'Institutional framework', hi: 'संस्थागत ढाँचा' },
          { en: 'Mitigation and preparedness', hi: 'शमन एवं तैयारी' },
        ],
      },
      {
        slug: 'internal-security',
        name: { en: 'Internal Security', hi: 'आंतरिक सुरक्षा' },
        blurb: {
          en: 'Insurgency, cyber threats, borders and the money that moves under all three.',
          hi: 'उग्रवाद, साइबर खतरे, सीमाएँ और उन तीनों के नीचे बहता धन।',
        },
        subs: [
          { en: 'Extremism and terrorism', hi: 'उग्रवाद एवं आतंकवाद' },
          { en: 'Cyber security', hi: 'साइबर सुरक्षा' },
          { en: 'Border management', hi: 'सीमा प्रबंधन' },
          { en: 'Money laundering', hi: 'धनशोधन' },
        ],
      },
    ],
  },
  {
    slug: 'gs4',
    code: 'GS IV',
    name: { en: 'General Studies IV', hi: 'सामान्य अध्ययन IV' },
    subtitle: {
      en: 'Ethics, Integrity, Aptitude',
      hi: 'नीतिशास्त्र, सत्यनिष्ठा, अभिरुचि',
    },
    blurb: {
      en: 'The only paper that asks what you would do, not what you know — and marks the reasoning behind the answer.',
      hi: 'एकमात्र पत्र जो पूछता है कि आप क्या करेंगे, यह नहीं कि आप क्या जानते हैं — और उत्तर के पीछे के तर्क पर अंक देता है।',
    },
    stages: ['mains', 'interview'],
    topics: [
      {
        slug: 'ethics-human-interface',
        name: { en: 'Ethics & Human Interface', hi: 'नीतिशास्त्र एवं मानवीय संबंध' },
        blurb: {
          en: 'What ethics is, and how it shows up in the decisions of a public servant.',
          hi: 'नीतिशास्त्र क्या है, और लोक सेवक के निर्णयों में वह कैसे दिखता है।',
        },
        subs: [
          { en: 'Essence and determinants of ethics', hi: 'नीतिशास्त्र का सार एवं निर्धारक' },
          { en: 'Consequences and virtue', hi: 'परिणाम एवं सद्गुण' },
          { en: 'Ethics in public administration', hi: 'लोक प्रशासन में नैतिकता' },
          { en: 'Ethics in private and international relations', hi: 'निजी एवं अंतरराष्ट्रीय संबंधों में नैतिकता' },
        ],
      },
      {
        slug: 'attitude',
        name: { en: 'Attitude', hi: 'अभिवृत्ति' },
        blurb: {
          en: 'How attitudes form, how they shift, and why they predict behaviour imperfectly.',
          hi: 'अभिवृत्ति कैसे बनती है, कैसे बदलती है, और व्यवहार का अपूर्ण संकेत क्यों देती है।',
        },
        subs: [
          { en: 'Content, structure and function', hi: 'सामग्री, संरचना एवं कार्य' },
          { en: 'Moral and political attitudes', hi: 'नैतिक एवं राजनीतिक अभिवृत्ति' },
          { en: 'Influence on thought and behaviour', hi: 'विचार एवं व्यवहार पर प्रभाव' },
        ],
      },
      {
        slug: 'aptitude-values',
        name: { en: 'Aptitude & Foundational Values', hi: 'अभिरुचि एवं आधारभूत मूल्य' },
        blurb: {
          en: 'Integrity, impartiality, objectivity and the values a civil service is supposed to hold.',
          hi: 'सत्यनिष्ठा, निष्पक्षता, वस्तुनिष्ठता और वे मूल्य जो सिविल सेवा से अपेक्षित हैं।',
        },
        subs: [
          { en: 'Integrity and honesty', hi: 'सत्यनिष्ठा एवं ईमानदारी' },
          { en: 'Impartiality and objectivity', hi: 'निष्पक्षता एवं वस्तुनिष्ठता' },
          { en: 'Empathy and compassion', hi: 'सहानुभूति एवं करुणा' },
          { en: 'Dedication to public service', hi: 'लोक सेवा के प्रति समर्पण' },
        ],
      },
      {
        slug: 'emotional-intelligence',
        name: { en: 'Emotional Intelligence', hi: 'भावनात्मक बुद्धिमत्ता' },
        blurb: {
          en: 'Concepts, utility and the practical uses of reading a room correctly.',
          hi: 'अवधारणाएँ, उपयोगिता और स्थिति को सही पढ़ने का व्यावहारिक लाभ।',
        },
        subs: [
          { en: 'Concepts and components', hi: 'अवधारणा एवं घटक' },
          { en: 'Application in administration', hi: 'प्रशासन में अनुप्रयोग' },
          { en: 'Case studies', hi: 'प्रकरण अध्ययन' },
        ],
      },
      {
        slug: 'thinkers',
        name: { en: 'Thinkers & Philosophers', hi: 'विचारक एवं दार्शनिक' },
        blurb: {
          en: 'Indian and Western thinkers, and the idea worth borrowing from each.',
          hi: 'भारतीय एवं पाश्चात्य विचारक, और हर एक से लेने योग्य विचार।',
        },
        subs: [
          { en: 'Indian thinkers', hi: 'भारतीय विचारक' },
          { en: 'Western thinkers', hi: 'पाश्चात्य विचारक' },
          { en: 'Public administration thinkers', hi: 'लोक प्रशासन के विचारक' },
        ],
      },
      {
        slug: 'probity',
        name: { en: 'Probity in Governance', hi: 'शासन में सत्यनिष्ठा' },
        blurb: {
          en: 'Corruption, codes of conduct, and the machinery meant to prevent both.',
          hi: 'भ्रष्टाचार, आचार संहिता, और उन्हें रोकने के लिए बना तंत्र।',
        },
        subs: [
          { en: 'Corruption in public life', hi: 'सार्वजनिक जीवन में भ्रष्टाचार' },
          { en: 'Codes of ethics and conduct', hi: 'आचार संहिता' },
          { en: 'Right to information and transparency', hi: 'सूचना का अधिकार एवं पारदर्शन' },
          { en: 'Work culture and service delivery', hi: 'कार्य संस्कृति एवं सेवा वितरण' },
        ],
      },
    ],
  },
  {
    slug: 'essay',
    code: 'Essay',
    name: { en: 'Essay Paper', hi: 'निबंध पत्र' },
    subtitle: {
      en: 'Themes, structure and practice',
      hi: 'विषय, संरचना और अभ्यास',
    },
    blurb: {
      en: 'One paper, two essays, 250 marks. The reading here is about building an argument, not collecting facts.',
      hi: 'एक पत्र, दो निबंध, 250 अंक। यहाँ पढ़ाई तर्क बनाने की है, तथ्य जमा करने की नहीं।',
    },
    stages: ['mains', 'essay'],
    topics: [
      {
        slug: 'essay-practice',
        name: { en: 'Essay Practice', hi: 'निबंध अभ्यास' },
        blurb: {
          en: 'How essays are marked, and how to plan one in the first ten minutes.',
          hi: 'निबंध पर अंक कैसे दिए जाते हैं, और पहले दस मिनट में योजना कैसे बनाएँ।',
        },
        subs: [
          { en: 'Structure and marking', hi: 'संरचना एवं मूल्यांकन' },
          { en: 'Philosophical themes', hi: 'दार्शनिक विषय' },
          { en: 'Contemporary issues', hi: 'समसामयिक मुद्दे' },
          { en: 'Quotes and thinkers', hi: 'उद्धरण एवं विचारक' },
        ],
      },
    ],
  },
  {
    slug: 'csat',
    code: 'CSAT',
    name: { en: 'Prelims Paper II (CSAT)', hi: 'प्रारंभिक पत्र II (सीसैट)' },
    subtitle: {
      en: 'Aptitude, reasoning and comprehension',
      hi: 'अभिरुचि, तर्क और समझ',
    },
    blurb: {
      en: 'Qualifying at 33%. Cheap to secure with steady practice, and the paper most candidates lose on a single bad section.',
      hi: '33% पर अर्हकारी। नियमित अभ्यास से सुरक्षित, और वही पत्र जिसमें सबसे अधिक अभ्यर्थी एक कमज़ोर खंड पर हारते हैं।',
    },
    stages: ['prelims'],
    topics: [
      {
        slug: 'comprehension',
        name: { en: 'Comprehension', hi: 'गद्यांश की समझ' },
        blurb: {
          en: 'Reading a passage for its argument rather than its facts.',
          hi: 'गद्यांश को तथ्यों के बजाय उसके तर्क के लिए पढ़ना।',
        },
        subs: [
          { en: 'Main idea', hi: 'मुख्य विचार' },
          { en: 'Inference', hi: 'निष्कर्ष निकालना' },
          { en: 'Tone and assumption', hi: 'लहजा एवं पूर्वधारणा' },
        ],
      },
      {
        slug: 'reasoning',
        name: { en: 'Logical Reasoning', hi: 'तार्किक क्षमता' },
        blurb: {
          en: 'Series, arrangements, syllogisms and the arithmetic of the everyday.',
          hi: 'शृंखला, व्यवस्थापन, न्याय-वाक्य और रोज़मर्रा का अंकगणित।',
        },
        subs: [
          { en: 'Series and patterns', hi: 'शृंखला एवं प्रतिरूप' },
          { en: 'Arrangements and puzzles', hi: 'व्यवस्थापन एवं पहेली' },
          { en: 'Syllogisms', hi: 'न्याय-वाक्य' },
        ],
      },
      {
        slug: 'numeracy',
        name: { en: 'Basic Numeracy', hi: 'आधारभूत संख्यात्मक क्षमता' },
        blurb: {
          en: 'Class 10 arithmetic and data interpretation, under time pressure.',
          hi: 'कक्षा 10 का अंकगणित और आँकड़ों की व्याख्या, समय के दबाव में।',
        },
        subs: [
          { en: 'Percentages and ratios', hi: 'प्रतिशत एवं अनुपात' },
          { en: 'Time, speed and work', hi: 'समय, गति एवं कार्य' },
          { en: 'Data interpretation', hi: 'आँकड़ों की व्याख्या' },
        ],
      },
      {
        slug: 'decision-making',
        name: { en: 'Decision Making', hi: 'निर्णय क्षमता' },
        blurb: {
          en: 'The section that carries no negative marking, and is still routinely under-attempted.',
          hi: 'वह खंड जिसमें ऋणात्मक अंकन नहीं है, और फिर भी अक्सर छोड़ दिया जाता है।',
        },
        subs: [
          { en: 'Administrative dilemmas', hi: 'प्रशासनिक दुविधाएँ' },
          { en: 'Ethical trade-offs', hi: 'नैतिक समझौते' },
        ],
      },
    ],
  },
];

export function getPaper(slug: string): Paper | undefined {
  return papers.find((p) => p.slug === slug);
}

export function getTopic(paperSlug: string, topicSlug: string): Topic | undefined {
  return getPaper(paperSlug)?.topics.find((t) => t.slug === topicSlug);
}

export function papersForStage(stage: Stage): Paper[] {
  return papers.filter((p) => p.stages.includes(stage));
}

export function topicCount(paper: Paper): number {
  return paper.topics.length;
}
