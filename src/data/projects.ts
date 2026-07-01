import type { LocalizedList, LocalizedString } from "@/lib/utils";
import {
  projectAfter,
  projectBefore,
  projectCover,
  projectGalleryImage,
  projectHero,
} from "@/lib/images";

export type ProjectCategory =
  | "residential"
  | "commercial"
  | "hospitality"
  | "landscape";

export interface Project {
  slug: string;
  featured: boolean;
  category: ProjectCategory;
  coverImage: string;
  heroImage: string;
  gallery: string[];
  area: string;
  year: number;
  title: LocalizedString;
  location: LocalizedString;
  shortDescription: LocalizedString;
  services: LocalizedList;
  overview: LocalizedString;
  challenge: LocalizedString;
  solution: LocalizedString;
  materials: LocalizedList;
  hasBeforeAfter?: boolean;
  beforeImage?: string;
  afterImage?: string;
}

type ProjectInput = Omit<
  Project,
  "coverImage" | "heroImage" | "gallery" | "beforeImage" | "afterImage"
> & {
  galleryNumbers: number[];
};

function buildProject(input: ProjectInput): Project {
  const { galleryNumbers, hasBeforeAfter, ...rest } = input;
  const { slug } = rest;

  return {
    ...rest,
    coverImage: projectCover(slug),
    heroImage: projectHero(slug),
    gallery: [
      projectHero(slug),
      ...galleryNumbers.map((n) => projectGalleryImage(slug, n)),
    ],
    beforeImage: hasBeforeAfter ? projectBefore(slug) : undefined,
    afterImage: hasBeforeAfter ? projectAfter(slug) : undefined,
  };
}

export const projects: Project[] = [
  buildProject({
    slug: "villa-interior",
    featured: true,
    category: "residential",
    galleryNumbers: [1, 2, 3],
    area: "620 m²",
    year: 2025,
    title: {
      en: "Villa Interior",
      ar: "تصميم داخلي لفيلا",
    },
    location: {
      en: "Palm Jumeirah, Dubai",
      ar: "نخلة جميرا، دبي",
    },
    shortDescription: {
      en: "A serene luxury villa where warm materials and sculptural lighting define every room.",
      ar: "فيلا فاخرة هادئة حيث تُعرّف المواد الدافئة والإضاءة التشكيلية كل غرفة.",
    },
    services: {
      en: [
        "Interior Design",
        "FF&E Specification",
        "Lighting Design",
        "Material Selection",
      ],
      ar: [
        "تصميم داخلي",
        "تحديد الأثاث والتشطيبات",
        "تصميم الإضاءة",
        "اختيار المواد",
      ],
    },
    overview: {
      en: "This private villa interior reimagines contemporary Gulf living through a lens of calm luxury. The design balances open entertaining zones with intimate family spaces, using a restrained palette of travertine, walnut, and brushed brass.",
      ar: "أعاد هذا التصميم الداخلي للفيلا الخاصة تخيّل الحياة الخليجية المعاصرة من خلال فخامة هادئة. يوازن التصميم بين مناطق الاستقبال المفتوحة والمساحات العائلية الحميمة، باستخدام لوحة ألوان مقيدة من الترافرتين والجوز والنحاس المصقول.",
    },
    challenge: {
      en: "The client requested a home that felt grand yet livable, with seamless transitions between formal and casual areas without visual clutter.",
      ar: "طلب العميل منزلاً يبدو فخماً وقابلاً للمعيشة في آن واحد، مع انتقالات سلسة بين المناطق الرسمية واليومية دون ازدحام بصري.",
    },
    solution: {
      en: "We introduced a central axis of light and material continuity, anchoring each zone with custom joinery and layered ambient lighting that shifts mood from day to evening.",
      ar: "قدّمنا محوراً مركزياً من الضوء واستمرارية المواد، مع تثبيت كل منطقة بتفاصيل نجارة مخصصة وإضاءة محيطة متعددة الطبقات تغيّر الأجواء من النهار إلى المساء.",
    },
    materials: {
      en: ["Travertine", "Walnut Wood", "Linen Fabric", "Brushed Brass"],
      ar: ["ترافرتين", "خشب الجوز", "قماش الكتان", "نحاس مصقول"],
    },
    hasBeforeAfter: true,
  }),
  buildProject({
    slug: "modern-apartment",
    featured: true,
    category: "residential",
    galleryNumbers: [1, 2],
    area: "185 m²",
    year: 2024,
    title: {
      en: "Modern Apartment",
      ar: "شقة عصرية",
    },
    location: {
      en: "Downtown Dubai",
      ar: "وسط مدينة دبي",
    },
    shortDescription: {
      en: "An urban apartment refined with editorial proportions and city-view framing.",
      ar: "شقة حضرية مُنعّمة بمقاييس تحريرية وإطارات تُبرز إطلالة المدينة.",
    },
    services: {
      en: ["Interior Design", "Space Planning", "Custom Furniture"],
      ar: ["تصميم داخلي", "تخطيط المساحات", "أثاث مخصص"],
    },
    overview: {
      en: "Designed for a young professional couple, this apartment maximizes natural light and panoramic views while maintaining a gallery-like sense of order.",
      ar: "صُممت هذه الشقة لزوجين شابين مهنيين، وتعظّم الضوء الطبيعي والإطلالات البانورامية مع الحفاظ على إحساس معرضي بالترتيب.",
    },
    challenge: {
      en: "Limited floor area required multifunctional zones without compromising the premium feel expected in a flagship tower residence.",
      ar: "تطلّبت المساحة المحدودة مناطق متعددة الاستخدام دون التنازل عن الإحساس الفاخر المتوقع في مسكن ببرج راقٍ.",
    },
    solution: {
      en: "Sliding partitions, integrated storage walls, and a monolithic kitchen island create fluid circulation and a sense of spaciousness.",
      ar: "أقسام منزلقة وجدران تخزين مدمجة وجزيرة مطبخ أحادية الشكل تخلق تداولاً سلساً وإحساساً بالاتساع.",
    },
    materials: {
      en: ["White Oak", "Marble", "Smoked Glass", "Leather"],
      ar: ["بلوط أبيض", "رخام", "زجاج مدخّن", "جلد"],
    },
  }),
  buildProject({
    slug: "restaurant-design",
    featured: true,
    category: "hospitality",
    galleryNumbers: [1],
    area: "340 m²",
    year: 2024,
    title: {
      en: "Restaurant Design",
      ar: "تصميم مطعم",
    },
    location: {
      en: "Jeddah, Saudi Arabia",
      ar: "جدة، المملكة العربية السعودية",
    },
    shortDescription: {
      en: "A hospitality concept blending Levantine warmth with contemporary dining theatre.",
      ar: "مفهوم ضيافة يمزج دفء المطبخ الشامي مع مسرحية الطعام المعاصرة.",
    },
    services: {
      en: [
        "Concept Design",
        "Interior Architecture",
        "Brand Integration",
      ],
      ar: ["تصميم المفهوم", "عمارة داخلية", "دمج الهوية البصرية"],
    },
    overview: {
      en: "This restaurant concept transforms a street-level space into an immersive dining destination with layered textures, intimate booths, and a signature bar focal point.",
      ar: "يحوّل مفهوم هذا المطعم مساحة على مستوى الشارع إلى وجهة طعام غامرة بطبقات من الملمس والأجنحة الحميمة وبار مميز كمحور بصري.",
    },
    challenge: {
      en: "The brief called for high turnover capacity while preserving an exclusive atmosphere suitable for evening gatherings.",
      ar: "تطلّب المشروع قدرة استيعاب عالية مع الحفاظ على أجواء حصرية مناسبة للتجمعات المسائية.",
    },
    solution: {
      en: "Zoning through ceiling height variation, acoustic panels, and curated lighting scenes allows the space to shift from lively lunch service to intimate dinner ambiance.",
      ar: "تسمح تقسيمات الارتفاع والألواح الصوتية ومشاهد الإضاءة المنسّقة للمساحة بالتحول من خدمة غداء حيوية إلى أجواء عشاء حميمة.",
    },
    materials: {
      en: ["Terrazzo", "Tanned Leather", "Handmade Tile", "Patinated Metal"],
      ar: ["تيرازو", "جلد مدبوغ", "بلاط يدوي", "معدن مُعتق"],
    },
    hasBeforeAfter: true,
  }),
  buildProject({
    slug: "office-space",
    featured: true,
    category: "commercial",
    galleryNumbers: [1],
    area: "1,200 m²",
    year: 2025,
    title: {
      en: "Office Space",
      ar: "مساحة مكتبية",
    },
    location: {
      en: "Abu Dhabi, UAE",
      ar: "أبوظبي، الإمارات",
    },
    shortDescription: {
      en: "A corporate headquarters designed for focus, collaboration, and brand presence.",
      ar: "مقر شركات مصمم للتركيز والتعاون وحضور العلامة التجارية.",
    },
    services: {
      en: [
        "Workplace Strategy",
        "Interior Design",
        "Wayfinding",
        "Furniture Procurement",
      ],
      ar: [
        "استراتيجية بيئة العمل",
        "تصميم داخلي",
        "توجيه بصري",
        "توريد الأثاث",
      ],
    },
    overview: {
      en: "This office environment reflects a forward-thinking corporate culture with hospitality-inspired reception, flexible meeting suites, and wellness-oriented break areas.",
      ar: "يعكس هذا المكتب ثقافة مؤسسية متقدمة مع استقبال مستوحى من الضيافة وقاعات اجتماعات مرنة ومناطق استراحة تركز على الرفاهية.",
    },
    challenge: {
      en: "The leadership team needed a workspace that impresses international clients while supporting hybrid work patterns.",
      ar: "احتاج فريق القيادة مساحة عمل تُبهر العملاء الدوليين وتدعم أنماط العمل الهجين في آن واحد.",
    },
    solution: {
      en: "A clear visitor journey, bookable collaboration pods, and acoustic zoning create a professional yet adaptable workplace.",
      ar: "مسار واضح للزوار ووحدات تعاون قابلة للحجز وتقسيمات صوتية تخلق بيئة عمل مهنية وقابلة للتكيّف.",
    },
    materials: {
      en: ["Concrete", "Ash Wood", "Acoustic Felt", "Steel"],
      ar: ["خرسانة", "خشب الدردار", "لباد صوتي", "فولاذ"],
    },
  }),
  buildProject({
    slug: "retail-showroom",
    featured: true,
    category: "commercial",
    galleryNumbers: [1],
    area: "280 m²",
    year: 2024,
    title: {
      en: "Retail Showroom",
      ar: "صالة عرض تجارية",
    },
    location: {
      en: "Riyadh, Saudi Arabia",
      ar: "الرياض، المملكة العربية السعودية",
    },
    shortDescription: {
      en: "A luxury retail environment where product display becomes spatial storytelling.",
      ar: "بيئة تجزئة فاخرة حيث يصبح عرض المنتج سرداً مكانياً.",
    },
    services: {
      en: ["Retail Design", "Display Strategy", "Lighting Design"],
      ar: ["تصميم تجزئة", "استراتيجية العرض", "تصميم الإضاءة"],
    },
    overview: {
      en: "This showroom elevates a premium home accessories brand through curated vignettes, material contrasts, and a procession of discovery.",
      ar: "ترفع هذه الصالة علامة إكسسوارات منزلية فاخرة عبر مشاهد منسّقة وتباينات مواد ومسار اكتشاف متدرج.",
    },
    challenge: {
      en: "The brand needed to communicate craftsmanship and exclusivity within a compact retail footprint.",
      ar: "احتاجت العلامة إلى إيصال الحرفية والحصرية ضمن مساحة تجزئة مدمجة.",
    },
    solution: {
      en: "Rotating display plinths, mirrored depth illusions, and tactile material walls guide visitors through a memorable brand narrative.",
      ar: "قواعد عرض دوّارة ووهم عمق بالمرايا وجدران مواد ملموسة توجّه الزوار عبر سرد علامة لا يُنسى.",
    },
    materials: {
      en: ["Limestone", "Bronze", "Velvet", "Plaster"],
      ar: ["حجر جيري", "برونز", "مخمل", "جص"],
    },
  }),
  buildProject({
    slug: "landscape-concept",
    featured: true,
    category: "landscape",
    galleryNumbers: [1],
    area: "4,500 m²",
    year: 2025,
    title: {
      en: "Landscape Concept",
      ar: "مفهوم تنسيق حدائق",
    },
    location: {
      en: "Al Ain, UAE",
      ar: "العين، الإمارات",
    },
    shortDescription: {
      en: "A desert-responsive landscape concept balancing shade, water, and native planting.",
      ar: "مفهوم تنسيق يتجاوب مع الصحراء ويوازن بين الظل والماء والزراعة المحلية.",
    },
    services: {
      en: ["Landscape Concept", "Hardscape Design", "Planting Strategy"],
      ar: ["مفهوم تنسيق", "تصميم الأسطح الصلبة", "استراتيجية الزراعة"],
    },
    overview: {
      en: "This residential landscape concept creates a sequence of shaded courtyards, reflective pools, and drought-tolerant gardens suited to the Gulf climate.",
      ar: "يخلق مفهوم التنسيق هذا تسلسلاً من الأفنية المظللة والبرك العاكسة وحدائق تتحمل الجفاف ومناسبة لمناخ الخليج.",
    },
    challenge: {
      en: "Extreme heat and water conservation requirements demanded a design that feels lush without excessive irrigation.",
      ar: "فرضت الحرارة الشديدة ومتطلبات ترشيد المياه تصميماً يبدو خصباً دون ري مفرط.",
    },
    solution: {
      en: "Micro-climate pockets, permeable paving, and native ghaf trees establish shade hierarchy and sustainable outdoor living.",
      ar: "جيوب مناخية صغيرة ورصف نفاذ وأشجار غاف محلية تُنشئ تسلسل ظل ومعيشة خارجية مستدامة.",
    },
    materials: {
      en: ["Desert Stone", "Teak Decking", "Gravel", "Native Planting"],
      ar: ["حجر صحراوي", "تيك للأسطح", "حصى", "زراعة محلية"],
    },
  }),
  buildProject({
    slug: "boutique-hotel",
    featured: false,
    category: "hospitality",
    galleryNumbers: [1],
    area: "2,800 m²",
    year: 2023,
    title: {
      en: "Boutique Hotel",
      ar: "فندق بوتيك",
    },
    location: {
      en: "Muscat, Oman",
      ar: "مسقط، عُمان",
    },
    shortDescription: {
      en: "A boutique hotel lobby and guest suites inspired by coastal geology and Omani craft.",
      ar: "ردهة وغرف ضيافة مستوحاة من جيولوجيا الساحل والحرف العُمانية.",
    },
    services: {
      en: ["Hospitality Design", "Guest Room Concepts", "Art Direction"],
      ar: ["تصميم ضيافة", "مفاهيم غرف الضيوف", "إخراج فني"],
    },
    overview: {
      en: "This boutique hotel project channels the textures of Oman's coastline into a hospitality experience that feels locally rooted yet internationally refined.",
      ar: "يحوّل مشروع الفندق البوتيك ملمس سواحل عُمان إلى تجربة ضيافة محلية الجذور وعالمية الرقي.",
    },
    challenge: {
      en: "The property needed a distinctive identity in a competitive hospitality market with a modest renovation budget.",
      ar: "احتاج العقار هوية مميزة في سوق ضيافة تنافسي بميزانية تجديد محدودة.",
    },
    solution: {
      en: "Strategic material upgrades, custom lighting, and locally sourced artisan pieces deliver maximum impact with focused investment.",
      ar: "ترقيات مواد استراتيجية وإضاءة مخصصة وقطع حرفية محلية تُحقق أثراً أقصى باستثمار مركّز.",
    },
    materials: {
      en: ["Sandstone", "Rattan", "Linen", "Copper"],
      ar: ["حجر رملي", "روطان", "كتان", "نحاس"],
    },
  }),
  buildProject({
    slug: "penthouse-suite",
    featured: false,
    category: "residential",
    galleryNumbers: [1],
    area: "420 m²",
    year: 2023,
    title: {
      en: "Penthouse Suite",
      ar: "جناح بنتهاوس",
    },
    location: {
      en: "Doha, Qatar",
      ar: "الدوحة، قطر",
    },
    shortDescription: {
      en: "A sky-level residence with panoramic glazing and gallery-quality interiors.",
      ar: "مسكن على ارتفاع السماء بواجهات زجاجية بانورامية وتصميم داخلي بجودة المعارض.",
    },
    services: {
      en: ["Interior Design", "Art Curation", "Terrace Design"],
      ar: ["تصميم داخلي", "تنسيق فني", "تصميم التراس"],
    },
    overview: {
      en: "Perched above the city skyline, this penthouse suite celebrates vertical living with double-height living spaces and a private rooftop terrace.",
      ar: "يطل هذا البنتهاوس على أفق المدينة ويحتفي بالعيش الرأسي بمساحات معيشة بارتفاع مزدوج وتراس علوي خاص.",
    },
    challenge: {
      en: "Expansive glazing created glare and thermal challenges that threatened comfort and artwork preservation.",
      ar: "خلقت الواجهات الزجاجية الواسعة تحديات وهج وحرارية هددت الراحة وحفظ الأعمال الفنية.",
    },
    solution: {
      en: "Automated sheer layers, UV-filter glazing films, and strategic art placement transform the light into a design asset.",
      ar: "طبقات شفافة آلية وأفلام زجاجية ووضع استراتيجي للفن يحوّل الضوء إلى عنصر تصميمي.",
    },
    materials: {
      en: ["Onyx", "Ebony", "Silk", "Chrome"],
      ar: ["أونيكس", "أبنوس", "حرير", "كروم"],
    },
  }),
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getProjectsByCategory(category: ProjectCategory): Project[] {
  return projects.filter((p) => p.category === category);
}

export const projectCategories: ProjectCategory[] = [
  "residential",
  "commercial",
  "hospitality",
  "landscape",
];
