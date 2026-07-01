import type { LocalizedString } from "@/lib/utils";

export interface Testimonial {
  id: string;
  name: LocalizedString;
  role: LocalizedString;
  company: LocalizedString;
  quote: LocalizedString;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: { en: "Layla Al-Mansouri", ar: "ليلى المنصوري" },
    role: { en: "Principal Designer", ar: "مصممة رئيسية" },
    company: { en: "Studio Noor Interiors", ar: "ستوديو نور للتصميم الداخلي" },
    quote: {
      en: "Our clients finally understand the depth of our design process. Sharing a project page before a meeting changed how we pitch our work.",
      ar: "أصبح عملاؤنا يفهمون أخيراً عمق منهجيتنا في التصميم. مشاركة صفحة مشروع قبل الاجتماع غيّرت طريقة عرضنا لأعمالنا.",
    },
  },
  {
    id: "2",
    name: { en: "Omar Khalid", ar: "عمر خالد" },
    role: { en: "Founding Partner", ar: "شريك مؤسس" },
    company: { en: "Khalid Architecture", ar: "خليل للعمارة" },
    quote: {
      en: "The bilingual experience was essential for our Gulf clientele. The website feels as refined as the spaces we design.",
      ar: "كانت التجربة ثنائية اللغة ضرورية لعملائنا في الخليج. الموقع يبدو بنفس رقي المساحات التي نصممها.",
    },
  },
  {
    id: "3",
    name: { en: "Sara Benali", ar: "سارة بنعلي" },
    role: { en: "Creative Director", ar: "مديرة إبداعية" },
    company: { en: "Maison Benali", ar: "ميزون بنعلي" },
    quote: {
      en: "We replaced scattered Instagram folders with structured case studies. The difference in client confidence was immediate.",
      ar: "استبدلنا مجلدات إنستغرام المتفرقة بدراسات حالة منظمة. كان الفرق في ثقة العملاء فورياً.",
    },
  },
];
