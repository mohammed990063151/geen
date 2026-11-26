import type { Localized } from "./types";

export type CompanyCard = {
  id: string;
  title: Localized;
  body: Localized;
  image: string;
  imageAlt: Localized;
};

export const services: CompanyCard[] = [
  {
    id: "audiovisual",
    title: { ar: "السمعيات والبصريات", en: "Audiovisuals" },
    body: {
      ar: "صوت وإضاءة وشاشات تُضبط على حجم القاعة والمناسبة، لا على قائمة جاهزة.",
      en: "Sound, light, and screens set to the room and the occasion, not to a stock list.",
    },
    image: "/gallery/stage-blue.jpg",
    imageAlt: { ar: "مسرح بشاشات زرقاء وإضاءة حية", en: "A stage with blue screens and live lighting" },
  },
  {
    id: "construction",
    title: { ar: "تنفيذ الفعالية", en: "Event construction" },
    body: {
      ar: "منصة وهيكل ومسار حركة تُبنى قبل وصول أول ضيف، وتُفك بعد آخر لحظة.",
      en: "A stage, a structure, and a path of movement built before the first guest and cleared after the last moment.",
    },
    image: "/gallery/stage-najdi.jpg",
    imageAlt: { ar: "منصة خارجية بواجهة نجدية وشاشات واسعة", en: "An outdoor stage with a Najdi facade and wide screens" },
  },
  {
    id: "design",
    title: { ar: "تصميم الفعالية", en: "Event design" },
    body: {
      ar: "مفهوم بصري واحد يمتد من الدعوة حتى آخر لقطة على المسرح.",
      en: "One visual idea that runs from the invitation to the last frame on stage.",
    },
    image: "/gallery/stage-gold.jpg",
    imageAlt: { ar: "منصة ليلية بأقواس مضيئة وجمهور", en: "A night stage with lit arches and an audience" },
  },
  {
    id: "crowd",
    title: { ar: "إدارة الحشود", en: "Crowd management" },
    body: {
      ar: "دخول ومسارات ومواقف تُحسب بعدد الحضور، لا بالتخمين.",
      en: "Entry, routes, and holding points counted for the audience, not guessed.",
    },
    image: "/gallery/ensemble.jpg",
    imageAlt: { ar: "صف من المؤدين على المسرح", en: "A line of performers on stage" },
  },
  {
    id: "documentation",
    title: { ar: "التوثيق", en: "Documentation" },
    body: {
      ar: "تصوير وتسجيل يُبقي الليلة بعد انطفاء الإضاءة.",
      en: "Photography and recording that keep the night after the lights go down.",
    },
    image: "/gallery/performer.jpg",
    imageAlt: { ar: "مؤدٍ على المسرح يحمل الميكروفون", en: "A performer on stage holding a microphone" },
  },
  {
    id: "hospitality",
    title: { ar: "الضيافة", en: "Hospitality" },
    body: {
      ar: "استقبال وترتيب جلوس وخدمة تليق بالمناسبة وبمن حضرها.",
      en: "Welcome, seating, and service worthy of the occasion and the people in it.",
    },
    image: "/gallery/stage-calligraphy.jpg",
    imageAlt: { ar: "منصة بفرقة موسيقية وشاشة خلفية", en: "A stage with a musical ensemble and a backdrop screen" },
  },
];

export const eventTypes: CompanyCard[] = [
  {
    id: "founding",
    title: { ar: "يوم التأسيس", en: "Founding Day" },
    body: {
      ar: "منصات وفرق وعروض تُحيي المناسبة بهوية المكان.",
      en: "Stages, ensembles, and shows that mark the day in the character of the place.",
    },
    image: "/gallery/stage-najdi.jpg",
    imageAlt: { ar: "حفل على منصة بواجهة معمارية", en: "A celebration on a stage with an architectural facade" },
  },
  {
    id: "launch",
    title: { ar: "حفلات الإطلاق", en: "Launches" },
    body: {
      ar: "إضاءة وشاشة وتوقيت يُظهر المنتج أو الاسم في لحظة واحدة.",
      en: "Light, screen, and timing that reveal a product or a name in one moment.",
    },
    image: "/gallery/stage-blue.jpg",
    imageAlt: { ar: "منصة إطلاق بإضاءة زرقاء", en: "A launch stage in blue light" },
  },
  {
    id: "exhibition",
    title: { ar: "المعارض والمؤتمرات", en: "Exhibitions and conferences" },
    body: {
      ar: "قاعة، مسار زائر، ومنصة كلمة تُدار كتجربة واحدة.",
      en: "A hall, a visitor path, and a speaking stage run as one experience.",
    },
    image: "/gallery/stage-gold.jpg",
    imageAlt: { ar: "قاعة عرض ليلية بجمهور", en: "A night venue with an audience" },
  },
  {
    id: "gathering",
    title: { ar: "التجمع السنوي", en: "Annual gathering" },
    body: {
      ar: "برنامج يجمّع الفريق أو الضيوف حول لحظة واحدة مرتبة.",
      en: "A program that gathers a team or guests around one ordered moment.",
    },
    image: "/gallery/stage-calligraphy.jpg",
    imageAlt: { ar: "تجمع على منصة مع فرقة", en: "A gathering on stage with an ensemble" },
  },
  {
    id: "national",
    title: { ar: "اليوم الوطني", en: "National Day" },
    body: {
      ar: "عرض جماعي ومنصة تسع الاحتفال دون أن تضيع التفصيلة.",
      en: "A group performance and a stage large enough for the celebration, still held in detail.",
    },
    image: "/gallery/ensemble.jpg",
    imageAlt: { ar: "عرض جماعي بالثوب الأبيض", en: "A group performance in white thobes" },
  },
  {
    id: "eid",
    title: { ar: "الأعياد", en: "Eid celebrations" },
    body: {
      ar: "أمسية غناء وضيافة تُقام بمقياس الضيوف لا بمقياس الموسم.",
      en: "An evening of music and hospitality scaled to the guests, not to a generic season.",
    },
    image: "/gallery/performer.jpg",
    imageAlt: { ar: "مؤدٍ في أمسية غنائية", en: "A performer at an evening concert" },
  },
];
