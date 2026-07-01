"use client";

import SectionTitle from "@/components/ui/SectionTitle";
import { testimonials } from "@/data/testimonials";
import { tString } from "@/lib/utils";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";

export default function Testimonials() {
  const t = useTranslations("testimonials");
  const locale = useLocale();

  return (
    <section className="section-padding">
      <div className="container-wide">
        <SectionTitle label={t("label")} title={t("title")} align="center" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((item, index) => (
            <motion.blockquote
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="flex flex-col p-8 border border-border bg-surface/20 h-full"
            >
              <span className="font-serif text-4xl text-gold/20 leading-none mb-4">
                &ldquo;
              </span>
              <p className="text-beige/85 text-sm md:text-[0.9375rem] leading-relaxed flex-1 mb-8">
                {tString(item.quote, locale)}
              </p>
              <footer className="border-t border-border pt-5">
                <p className="text-light text-sm">{tString(item.name, locale)}</p>
                <p className="text-muted text-xs mt-1 leading-relaxed">
                  {tString(item.role, locale)}
                  <span className="text-border mx-1">·</span>
                  {tString(item.company, locale)}
                </p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
