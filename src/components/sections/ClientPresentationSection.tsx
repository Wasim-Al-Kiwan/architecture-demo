"use client";

import Button from "@/components/ui/Button";
import ImageWithFallback from "@/components/ui/ImageWithFallback";
import { images } from "@/lib/images";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

export default function ClientPresentationSection() {
  const t = useTranslations("clientPresentation");

  return (
    <section className="section-padding border-y border-border overflow-hidden bg-surface/15">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="label mb-4">{t("label")}</p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-[2.5rem] text-light leading-[1.15] mb-5">
              {t("title")}
            </h2>
            <p className="prose-body text-base md:text-lg mb-8 max-w-lg">
              {t("text")}
            </p>
            <Button href="/presentation" size="lg">
              {t("cta")}
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative aspect-[4/3] overflow-hidden border border-border"
          >
            <ImageWithFallback
              src={images.presentation.client}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-6 start-6 end-6 p-4 border border-gold/20 bg-background/60 backdrop-blur-sm">
              <p className="text-xs text-muted mb-1">{t("label")}</p>
              <p className="text-sm text-light font-serif">{t("title")}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
