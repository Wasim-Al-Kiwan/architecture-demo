import type { LocalizedString } from "@/lib/utils";

export interface Service {
  id: string;
  icon: string;
  title: LocalizedString;
  description: LocalizedString;
}

export const homeServices: Service[] = [
  {
    id: "interior-portfolio",
    icon: "◈",
    title: {
      en: "Interior Design Portfolio",
      ar: "معرض التصميم الداخلي",
    },
    description: {
      en: "Present residential and commercial interiors with editorial layouts that highlight materiality and spatial flow.",
      ar: "اعرض التصاميم السكنية والتجارية بتخطيطات تحريرية تُبرز الملمس والتدفق المكاني.",
    },
  },
  {
    id: "architectural-showcase",
    icon: "◇",
    title: {
      en: "Architectural Project Showcase",
      ar: "عرض المشاريع المعمارية",
    },
    description: {
      en: "Structure your architecture portfolio with case studies that communicate concept, context, and execution.",
      ar: "نظّم معرض أعمالك المعمارية بدراسات حالة توصل المفهوم والسياق والتنفيذ.",
    },
  },
  {
    id: "case-studies",
    icon: "◆",
    title: {
      en: "Project Case Studies",
      ar: "دراسات حالة المشاريع",
    },
    description: {
      en: "Transform project photos into persuasive narratives with challenge, solution, and materials sections.",
      ar: "حوّل صور المشاريع إلى سرد مقنع بأقسام التحدي والحل والمواد.",
    },
  },
  {
    id: "client-presentation",
    icon: "○",
    title: {
      en: "Client Presentation Pages",
      ar: "صفحات عرض للعملاء",
    },
    description: {
      en: "Share polished project pages with clients to build trust before the first meeting ends.",
      ar: "شارك صفحات مشاريع منسّقة مع العملاء لبناء الثقة قبل انتهاء اللقاء الأول.",
    },
  },
];

export const pageServices: Service[] = [
  {
    id: "portfolio-website",
    icon: "◈",
    title: {
      en: "Portfolio Website Design",
      ar: "تصميم موقع معرض أعمال",
    },
    description: {
      en: "A bespoke digital presence crafted for architecture and interior design studios who need to impress from the first scroll.",
      ar: "حضور رقمي مخصص لمكاتب العمارة والتصميم الداخلي التي تحتاج لإبهار العميل من أول لحظة.",
    },
  },
  {
    id: "case-study-pages",
    icon: "◇",
    title: {
      en: "Project Case Study Pages",
      ar: "صفحات دراسات حالة",
    },
    description: {
      en: "Detailed project pages with overview, challenge, solution, gallery, and materials — ready to share with clients.",
      ar: "صفحات مشاريع مفصلة تشمل نظرة عامة وتحدي وحل ومعرض ومواد — جاهزة للمشاركة مع العملاء.",
    },
  },
  {
    id: "interior-gallery",
    icon: "◆",
    title: {
      en: "Interior Design Gallery",
      ar: "معرض التصميم الداخلي",
    },
    description: {
      en: "Curated image galleries with category filters, optimized for showcasing finishes, furniture, and spatial compositions.",
      ar: "معارض صور منسّقة مع فلاتر تصنيف، مُحسّنة لعرض التشطيبات والأثاث والتكوينات المكانية.",
    },
  },
  {
    id: "architecture-showcase",
    icon: "○",
    title: {
      en: "Architecture Project Showcase",
      ar: "عرض المشاريع المعمارية",
    },
    description: {
      en: "Present facades, plans context, and built environments with the gravitas your architectural work deserves.",
      ar: "اعرض الواجهات والسياق والبيئات المبنية بالوقار الذي تستحقه أعمالك المعمارية.",
    },
  },
  {
    id: "presentation-pages",
    icon: "◎",
    title: {
      en: "Client Presentation Pages",
      ar: "صفحات عرض للعملاء",
    },
    description: {
      en: "Dedicated presentation flows that help studios explain design value during pitches and follow-up conversations.",
      ar: "مسارات عرض مخصصة تساعد المكاتب على شرح قيمة التصميم أثناء العروض والمتابعات.",
    },
  },
  {
    id: "whatsapp-integration",
    icon: "◉",
    title: {
      en: "WhatsApp & Contact Integration",
      ar: "تكامل واتساب والتواصل",
    },
    description: {
      en: "Direct inquiry paths via WhatsApp, email, and contact forms — lowering friction for potential clients.",
      ar: "مسارات تواصل مباشرة عبر واتساب والبريد ونماذج الاتصال — لتقليل العوائق أمام العملاء المحتملين.",
    },
  },
  {
    id: "bilingual-experience",
    icon: "◐",
    title: {
      en: "Arabic / English Website Experience",
      ar: "تجربة موقع عربي / إنجليزي",
    },
    description: {
      en: "Full bilingual support with proper RTL layout for Arabic and polished English — essential for Gulf region studios.",
      ar: "دعم ثنائي اللغة كامل مع تخطيط RTL للعربية وإنجليزية راقية — ضروري لمكاتب منطقة الخليج.",
    },
  },
  {
    id: "fast-customization",
    icon: "◑",
    title: {
      en: "Fast Customization",
      ar: "تخصيص سريع",
    },
    description: {
      en: "Swap studio name, logo, colors, projects, and services without rebuilding from scratch.",
      ar: "استبدل اسم المكتب والشعار والألوان والمشاريع والخدمات دون إعادة البناء من الصفر.",
    },
  },
];

export const designProcessSteps = [
  {
    id: "discovery",
    number: "01",
    title: { en: "Discovery", ar: "الاستكشاف" },
    description: {
      en: "Understanding your studio identity, target clients, and project portfolio priorities.",
      ar: "فهم هوية مكتبك والعملاء المستهدفين وأولويات معرض المشاريع.",
    },
  },
  {
    id: "concept",
    number: "02",
    title: { en: "Concept", ar: "المفهوم" },
    description: {
      en: "Defining visual direction, typography, and layout language aligned with your brand.",
      ar: "تحديد الاتجاه البصري والخطوط ولغة التخطيط بما يتماشى مع علامتك.",
    },
  },
  {
    id: "visualization",
    number: "03",
    title: { en: "Visualization", ar: "التصوّر" },
    description: {
      en: "Structuring projects into compelling case studies with photography and narrative flow.",
      ar: "تنظيم المشاريع في دراسات حالة مقنعة مع التصوير والتسلسل السردي.",
    },
  },
  {
    id: "delivery",
    number: "04",
    title: { en: "Delivery", ar: "التسليم" },
    description: {
      en: "Launching a polished, responsive website ready to share with clients and partners.",
      ar: "إطلاق موقع منسّق ومتجاوب جاهز للمشاركة مع العملاء والشركاء.",
    },
  },
];
