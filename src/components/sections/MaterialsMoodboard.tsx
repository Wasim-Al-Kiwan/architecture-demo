"use client";

import ImageWithFallback from "@/components/ui/ImageWithFallback";
import SectionTitle from "@/components/ui/SectionTitle";
import { materials } from "@/data/materials";
import { cn, tString } from "@/lib/utils";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";

export default function MaterialsMoodboard() {
  const t = useTranslations("materials");
  const locale = useLocale();

  return (
    <section className="section-padding border-t border-border">
      <div className="container-wide">
        <SectionTitle
          label={t("label")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <div className="grid grid-cols-2 md:grid-cols-6 gap-2 md:gap-3">
          {materials.map((material, index) => (
            <motion.div
              key={material.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className={cn(
                "relative overflow-hidden group border border-border",
                index === 0 && "col-span-2 md:col-span-3 row-span-2 aspect-[4/3] md:aspect-auto md:min-h-[320px]",
                index !== 0 && "aspect-square md:col-span-1"
              )}
            >
              <ImageWithFallback
                src={material.image}
                alt={tString(material.name, locale)}
                fill
                className="object-cover transition-transform duration-[800ms] group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 20vw"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent pointer-events-none"
              />
              <div className="absolute inset-x-0 bottom-0 p-3 md:p-4 border-t border-border/50 bg-background/40 backdrop-blur-[2px]">
                <span className="text-light text-xs md:text-sm font-serif">
                  {tString(material.name, locale)}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
