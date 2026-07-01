"use client";

import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import StudioCta from "@/components/ui/StudioCta";
import { getWhatsAppUrl, siteSettings } from "@/data/settings";
import { useLocale, useTranslations } from "next-intl";

export default function ContactPage() {
  const t = useTranslations("contact");
  const locale = useLocale();
  const whatsappUrl = getWhatsAppUrl(locale);

  const contactItems = [
    {
      key: "whatsapp",
      label: t("whatsapp"),
      value: siteSettings.phone,
      href: whatsappUrl,
      external: true as const,
    },
    {
      key: "email",
      label: t("email"),
      value: siteSettings.email,
      href: `mailto:${siteSettings.email}`,
      external: false as const,
    },
    {
      key: "phone",
      label: t("phone"),
      value: siteSettings.phone,
      href: `tel:${siteSettings.phone}`,
      external: false as const,
    },
    {
      key: "website",
      label: t("website"),
      value: siteSettings.websiteDisplay,
      href: siteSettings.website,
      external: true as const,
    },
  ];

  return (
    <>
      <PageHero label={t("label")} title={t("title")} subtitle={t("subtitle")} />

      <section className="section-padding !pt-8">
        <div className="container-wide space-y-12 md:space-y-16">
          <div className="max-w-2xl">
            <p className="prose-body">{t("intro")}</p>
            <p className="text-muted text-sm mt-4 leading-relaxed">{t("note")}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
            {contactItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="group p-6 md:p-8 border border-border bg-surface/20 hover:border-gold/35 transition-colors"
              >
                <p className="label mb-3 !text-[0.625rem]">{item.label}</p>
                <p className="text-light group-hover:text-gold transition-colors text-sm md:text-base">
                  {item.value}
                </p>
              </a>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button href={whatsappUrl} external size="lg">
              {t("whatsapp")}
            </Button>
            <Button href={`mailto:${siteSettings.email}`} external variant="secondary" size="lg">
              {t("email")}
            </Button>
          </div>

          <StudioCta compact />
        </div>
      </section>
    </>
  );
}
