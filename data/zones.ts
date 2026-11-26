import { unsplash } from "./photos";
import type { Zone } from "./types";

export const zones: Zone[] = [
  {
    slug: "light-plaza",
    title: { ar: "ساحة الضوء", en: "Light Plaza" },
    excerpt: {
      ar: "المنصة الكبيرة، والحفلات التي تُرى من آخر الساحة.",
      en: "The main stage, and concerts that read from the far edge of the square.",
    },
    description: {
      ar: "ساحة الضوء هي قلب الموسم: منصة واسعة، مسارات دخول واضحة، وإضاءة تُبنى حول لحظة واحدة لا حول الضجيج. هنا تُقام حفلات الافتتاح والختام، مع مناطق وقوف منظمة ومقاعد قريبة من المنصة.",
      en: "Light Plaza is the heart of the season: a wide stage, clear entry paths, and lighting built around one moment. Opening and closing nights happen here, with organized standing areas and seats close to the stage.",
    },
    image: unsplash("photo-1492684223066-81342ee5ff30"),
    imageAlt: {
      ar: "جمهور في ساحة ليلية مضاءة",
      en: "A crowd in a lit night plaza",
    },
  },
  {
    slug: "taste-arcade",
    title: { ar: "رواق المذاق", en: "Taste Arcade" },
    excerpt: {
      ar: "موائد طويلة، تذوّق قصير، وسوق يبقى مفتوحًا حتى آخر الليل.",
      en: "Long tables, short tastings, and a market that stays open late.",
    },
    description: {
      ar: "رواق المذاق يجمع المائدة المغلقة وسوق النكهات المفتوح. كل مسار طعام له توقيت، وكل طبق يُقدَّم كتفصيلة لا كحشد. الدخول للتذوق المنظم، والأطباق الإضافية تُطلب داخل الرواق.",
      en: "Taste Arcade holds both the closed table and the open flavor market. Every food path has a time, and every plate is served as a detail. Entry covers the organized tasting; extra dishes are ordered inside.",
    },
    image: unsplash("photo-1504674900247-0877df9cc836"),
    imageAlt: {
      ar: "مائدة طعام مضاءة بعناية",
      en: "A carefully lit dining table",
    },
  },
  {
    slug: "motion-field",
    title: { ar: "ميدان الحركة", en: "Motion Field" },
    excerpt: {
      ar: "سباقات الصباح، وملاعب العائلة بعد العصر.",
      en: "Morning races, and family pitches after late afternoon.",
    },
    description: {
      ar: "ميدان الحركة مضمار وملاعب قصيرة في مكان واحد. السباقات لها توقيت ونقاط ماء، وأيام العائلة لها ملاعب منفصلة حسب العمر. الحركة هنا منظمة كي تبقى اللحظة رياضية لا مزدحمة.",
      en: "Motion Field is a track and short pitches in one place. Races are timed and watered, and family days use separate pitches by age. Movement stays organized so the moment stays athletic.",
    },
    image: unsplash("photo-1452626038306-9aae5e071dd3"),
    imageAlt: {
      ar: "عداء على مضمار في ضوء النهار",
      en: "A runner on a track in daylight",
    },
  },
  {
    slug: "family-garden",
    title: { ar: "حديقة العائلة", en: "Family Garden" },
    excerpt: {
      ar: "فوانيس، حكايات، وساعة أولى أهدأ للصغار.",
      en: "Lanterns, stories, and a quieter first hour for children.",
    },
    description: {
      ar: "حديقة العائلة مسار خارجي بلا مفاجآت حادة. ساعة الافتتاح أخفض صوتًا، والورش لمجموعات صغيرة، والمواد مشمولة في التذكرة. المكان مهيأ لعربات الأطفال مع ممرات عريضة.",
      en: "Family Garden is an outdoor path without sharp surprises. The opening hour is quieter, workshops stay in small groups, and materials are included. Wide paths leave room for strollers.",
    },
    image: unsplash("photo-1533174072545-7a4b6ad7a6c3"),
    imageAlt: {
      ar: "حديقة ليلية بأضواء دافئة",
      en: "A night garden with warm lights",
    },
  },
  {
    slug: "moment-stage",
    title: { ar: "مسرح اللحظة", en: "Moment Stage" },
    excerpt: {
      ar: "قاعة جلوس، صوت قريب، وبرنامج لا يطيل بعد الجملة الأخيرة.",
      en: "A seated hall, close sound, and a program that ends on the last phrase.",
    },
    description: {
      ar: "مسرح اللحظة قاعة جلوس للعروض التي تُسمع عن قرب: الأوتار، العود، والأمسيات الهادئة. المقاعد مرقمة، والأبواب تُغلق عند البداية، والبرنامج مكتوب بالدقيقة.",
      en: "Moment Stage is a seated hall for music heard up close: strings, oud, and quieter evenings. Seats are numbered, doors close at the start, and the program is timed to the minute.",
    },
    image: unsplash("photo-1503095396549-807759245b35"),
    imageAlt: {
      ar: "مقاعد مسرح حمراء قبل رفع الستار",
      en: "Red theater seats before curtain",
    },
  },
  {
    slug: "hospitality-majlis",
    title: { ar: "مجلس الضيافة", en: "Hospitality Majlis" },
    excerpt: {
      ar: "استقبال رسمي، مائدة طويلة، وبروتوكول هادئ.",
      en: "A formal reception, a long table, and quiet protocol.",
    },
    description: {
      ar: "مجلس الضيافة للمناسبات التي تبدأ من الاستقبال لا من المسرح: وفود، عشاء مغلق، ووضع التفاصيل في خدمة الضيف. العدد محدود، والدعوة مرتبطة بالمقعد.",
      en: "Hospitality Majlis is for occasions that start at the reception, not the stage: delegations, closed dinners, and details placed in the guest's service. Capacity is limited and the seat is the invitation.",
    },
    image: unsplash("photo-1511578314322-379afb476865"),
    imageAlt: {
      ar: "قاعة استقبال رسمية مضاءة",
      en: "A lit formal reception hall",
    },
  },
];
