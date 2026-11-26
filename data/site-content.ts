import type { FaqItem, Partner, Pillar, StatItem } from "./types";

export const pillars: Pillar[] = [
  {
    title: { ar: "فعاليات تُذكَر", en: "Events that stay" },
    body: {
      ar: "تجارب تُصمَّم لتُذكَر، لا لتُنفَّذ فقط.",
      en: "Experiences designed to be remembered, not only delivered.",
    },
  },
  {
    title: { ar: "مناسبات خاصة ورسمية", en: "Private and formal" },
    body: {
      ar: "من حفل الافتتاح إلى استقبال الوفود، بالمقعد والاسم.",
      en: "From the opening night to receiving delegations, with a seat and a name.",
    },
  },
  {
    title: { ar: "من الفكرة إلى التنفيذ", en: "From idea to running order" },
    body: {
      ar: "فريق واحد يملك المفهوم والتصميم والتشغيل والضيافة.",
      en: "One team holds the idea, the design, the operation, and the hospitality.",
    },
  },
];

export const aboutCopy = {
  ar: "نقدّم في غين حلولًا متكاملة لتنظيم المعارض والمؤتمرات والفعاليات، من ابتكار الفكرة إلى تنفيذها، مع إدارة التفاصيل وصناعة تجربة تليق بالضيف.",
  en: "Gheen plans exhibitions, conferences, and events from the first idea through the night itself, holding the details and shaping an experience worthy of the guest.",
};

export const stats: StatItem[] = [
  { id: "services", value: 6, label: { ar: "خدمات", en: "Services" } },
  { id: "kinds", value: 6, label: { ar: "أنواع فعاليات", en: "Event types" } },
  { id: "partners", value: 6, label: { ar: "شركاء تشغيل", en: "Operating partners" } },
];

export const partners: Partner[] = [
  { name: { ar: "أفق", en: "Ufuq" }, field: { ar: "إضاءة", en: "Lighting" } },
  { name: { ar: "خط", en: "Khatt" }, field: { ar: "إنتاج", en: "Production" } },
  { name: { ar: "مذاق", en: "Madhaq" }, field: { ar: "ضيافة", en: "Hospitality" } },
  { name: { ar: "نبض", en: "Nabd" }, field: { ar: "صوت", en: "Sound" } },
  { name: { ar: "واحة", en: "Waha" }, field: { ar: "تجهيز", en: "Staging" } },
  { name: { ar: "مدار", en: "Madar" }, field: { ar: "تنقل", en: "Movement" } },
];

export const faq: FaqItem[] = [
  {
    id: "book",
    question: { ar: "كيف أحجز تذكرة؟", en: "How do I book a ticket?" },
    answer: {
      ar: "اختر الفعالية وعدد التذاكر ونوع المقعد، ثم أدخل بياناتك وأكد الطلب. تحصل على رقم مرجعي في آخر خطوة.",
      en: "Choose the event, the number of tickets, and the seat type, then enter your details and confirm. The last step gives you a reference number.",
    },
  },
  {
    id: "pay",
    question: { ar: "هل يُخصم المبلغ الآن؟", en: "Is the amount charged now?" },
    answer: {
      ar: "لا. هذه النسخة تسجّل طلب الحجز ولا تفتح عملية دفع ولا تصدر تذكرة مدفوعة. التأكيد الحقيقي يتم عند ربط نظام التذاكر.",
      en: "No. This version records a booking request. It does not take payment and does not issue a paid ticket. Confirmation comes when ticketing is connected.",
    },
  },
  {
    id: "change",
    question: { ar: "هل أستطيع تعديل العدد بعد الإرسال؟", en: "Can I change the quantity after sending?" },
    answer: {
      ar: "قبل التأكيد نعم، من خطوة الملخص. بعد صدور الرقم المرجعي، التعديل يتم عبر صفحة التواصل مع ذكر الرقم.",
      en: "Before confirmation, yes, from the summary step. After the reference is issued, changes go through the contact page with that number.",
    },
  },
  {
    id: "family",
    question: { ar: "هل فعاليات العائلة مناسبة للأطفال؟", en: "Are family events suitable for children?" },
    answer: {
      ar: "حديقة الفوانيس وورشة الحكاية ويوم الملعب مُعدّة للحضور العائلي. ورشة الحكاية يُفضَّل فيها مرافق من عمر ستة أعوام. تفاصيل كل فعالية مكتوبة في صفحتها.",
      en: "Lantern Garden, Story Workshop, and Match Day are planned for families. Story Workshop is best with a companion from age six. Each event page states the detail.",
    },
  },
  {
    id: "access",
    question: { ar: "هل المواقع مهيأة للحركة؟", en: "Is the site set up for step-free access?" },
    answer: {
      ar: "الممرات الرئيسية في المناطق الست عريضة، وفي حديقة العائلة مسار للعربات. إن احتجت مقعدًا قريبًا أو ممرًا بلا درج، اذكر ذلك في الملاحظات عند الحجز.",
      en: "Main paths in the six zones are wide, and Family Garden has a stroller route. If you need a close seat or a step-free path, write it in the booking notes.",
    },
  },
  {
    id: "where",
    question: { ar: "أين تقام الفعاليات؟", en: "Where do the events take place?" },
    answer: {
      ar: "كلها في موقع الموسم في الرياض، موزعة على ست مناطق: ساحة الضوء، رواق المذاق، ميدان الحركة، حديقة العائلة، مسرح اللحظة، ومجلس الضيافة.",
      en: "All of them are at the season site in Riyadh, across six zones: Light Plaza, Taste Arcade, Motion Field, Family Garden, Moment Stage, and Hospitality Majlis.",
    },
  },
];
