"use client";

import Button from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";
import { getWhatsAppUrl, siteSettings } from "@/data/settings";
import { useLocale, useTranslations } from "next-intl";

const navItems = [
  { key: "home", href: "/" },
  { key: "projects", href: "/projects" },
  { key: "services", href: "/services" },
  { key: "presentation", href: "/presentation" },
  { key: "contact", href: "/contact" },
] as const;

export default function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const locale = useLocale();
  const whatsappUrl = getWhatsAppUrl(locale);

  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="section-padding !py-14 md:!py-16">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
            <div className="lg:col-span-2">
              <Link href="/" className="inline-block mb-4">
                <span className="font-serif text-2xl text-light">
                  Atelier <span className="text-gold">Forma</span>
                </span>
              </Link>
              <p className="text-muted text-sm leading-relaxed max-w-md mb-4">
                {t("demoNotice")}
              </p>
              <p className="text-muted/70 text-xs leading-relaxed max-w-md">
                {t("demoConcept")}
              </p>
            </div>

            <div>
              <h3 className="text-light text-sm tracking-widest uppercase mb-5">
                {t("quickLinks")}
              </h3>
              <ul className="space-y-3">
                {navItems.map((item) => (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      className="text-muted hover:text-gold text-sm transition-colors"
                    >
                      {tNav(item.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-light text-sm tracking-widest uppercase mb-5">
                {t("contact")}
              </h3>
              <div className="space-y-4">
                <Button
                  href={whatsappUrl}
                  external
                  variant="secondary"
                  className="w-full !text-xs"
                >
                  WhatsApp · {siteSettings.phone}
                </Button>
                <a
                  href={`mailto:${siteSettings.email}`}
                  className="block text-muted hover:text-gold text-sm transition-colors"
                >
                  {siteSettings.email}
                </a>
                <a
                  href={siteSettings.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-muted hover:text-gold text-sm transition-colors"
                >
                  {siteSettings.websiteDisplay}
                </a>
                <p className="text-muted/60 text-xs pt-2">{siteSettings.authorName}</p>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between gap-4 text-xs text-muted/60">
            <p>© {new Date().getFullYear()} Atelier Forma. {t("rights")}</p>
            <p>{siteSettings.authorName}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
