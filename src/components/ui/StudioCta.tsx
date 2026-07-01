"use client";

import Button from "@/components/ui/Button";
import { getWhatsAppUrl, siteSettings } from "@/data/settings";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";

interface StudioCtaProps {
  namespace?: "finalCta" | "studioCta";
  className?: string;
  compact?: boolean;
}

export default function StudioCta({
  namespace = "studioCta",
  className,
  compact = false,
}: StudioCtaProps) {
  const t = useTranslations(namespace);
  const locale = useLocale();
  const whatsappUrl = getWhatsAppUrl(locale);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65 }}
      className={cn(
        "relative overflow-hidden border border-gold/25 bg-gradient-to-br from-surface-elevated/90 to-background",
        compact ? "p-8 md:p-10" : "p-10 md:p-14 lg:p-16",
        className
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(199,167,108,0.1),transparent_55%)]" />
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        <div className={cn("max-w-xl", compact && "max-w-lg")}>
          <p className="label mb-4">{t("label")}</p>
          <h2
            className={cn(
              "font-serif text-light leading-tight mb-3",
              compact ? "text-2xl md:text-3xl" : "text-3xl md:text-4xl"
            )}
          >
            {t("title")}
          </h2>
          <p className="text-muted text-sm md:text-base leading-relaxed">
            {t("subtitle")}
          </p>
          <p className="text-muted/70 text-xs mt-4">{siteSettings.authorName}</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <Button href={whatsappUrl} external size={compact ? "md" : "lg"}>
            {t("whatsapp")}
          </Button>
          <Button href="/contact" variant="secondary" size={compact ? "md" : "lg"}>
            {t("contact")}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
