"use client";

import Button from "@/components/ui/Button";
import SectionTitle from "@/components/ui/SectionTitle";
import { homeServices } from "@/data/services";
import { tString } from "@/lib/utils";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";

export default function ServicesPreview() {
  const t = useTranslations("servicesPreview");
  const locale = useLocale();

  return (
    <section className="section-padding">
      <div className="container-wide">
        <SectionTitle label={t("label")} title={t("title")} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border border border-border">
          {homeServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="group p-8 md:p-10 bg-background hover:bg-surface/40 transition-colors duration-500"
            >
              <span className="font-serif text-3xl text-gold/25 group-hover:text-gold/50 transition-colors mb-5 block">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-serif text-xl md:text-2xl text-light mb-3 group-hover:text-gold transition-colors duration-300">
                {tString(service.title, locale)}
              </h3>
              <p className="text-muted text-sm leading-relaxed max-w-md">
                {tString(service.description, locale)}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button href="/services" variant="outline" size="lg">
            {t("viewAll")}
          </Button>
        </div>
      </div>
    </section>
  );
}
