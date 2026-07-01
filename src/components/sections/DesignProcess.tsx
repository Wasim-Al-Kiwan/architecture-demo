"use client";

import SectionTitle from "@/components/ui/SectionTitle";
import { designProcessSteps } from "@/data/services";
import { tString } from "@/lib/utils";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";

export default function DesignProcess() {
  const t = useTranslations("designProcess");
  const locale = useLocale();

  return (
    <section className="section-padding bg-surface/20 border-y border-border">
      <div className="container-wide">
        <SectionTitle label={t("label")} title={t("title")} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {designProcessSteps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="relative border-t border-gold/30 pt-6"
            >
              <span className="label !text-[0.625rem] mb-4 block">{step.number}</span>
              <h3 className="font-serif text-xl text-light mb-3">
                {tString(step.title, locale)}
              </h3>
              <p className="text-muted text-sm leading-relaxed">
                {tString(step.description, locale)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
