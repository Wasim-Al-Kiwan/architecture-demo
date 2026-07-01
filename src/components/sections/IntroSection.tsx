"use client";

import SectionTitle from "@/components/ui/SectionTitle";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

export default function IntroSection() {
  const t = useTranslations("intro");

  return (
    <section className="section-padding border-b border-border bg-surface/20">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <SectionTitle label={t("label")} title={t("title")} className="!mb-0" />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 lg:pt-12"
          >
            <p className="prose-body text-base md:text-lg lg:text-xl mb-8">
              {t("text")}
            </p>
            <p className="text-muted text-sm border-s-2 border-gold/40 ps-4 leading-relaxed">
              {t("note")}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
