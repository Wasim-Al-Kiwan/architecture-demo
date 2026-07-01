export const siteSettings = {
  brandName: "Atelier Forma",
  authorName: "Wasim Al-Kiwan",
  email: "wasimalkiwan@gmail.com",
  phone: "0940963799",
  whatsapp: "963940963799",
  website: "https://wasimalkiwan.com",
  websiteDisplay: "wasimalkiwan.com",
  whatsappMessage: {
    en: "Hello Wasim, I saw the architecture studio demo and I would like to discuss a custom version for my office.",
    ar: "مرحبا وسيم، شاهدت ديمو موقع مكاتب العمارة والتصميم الداخلي وأرغب بمناقشة نسخة مخصصة لمكتبي.",
  },
  demoAuthor: "Wasim Al-Kiwan",
};

export function getWhatsAppUrl(locale: string): string {
  const message =
    siteSettings.whatsappMessage[locale as "en" | "ar"] ??
    siteSettings.whatsappMessage.en;
  return `https://wa.me/${siteSettings.whatsapp}?text=${encodeURIComponent(message)}`;
}
