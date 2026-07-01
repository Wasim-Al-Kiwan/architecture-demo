"use client";

import Button from "@/components/ui/Button";
import { images } from "@/lib/images";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";

const HERO_SRC = images.hero;
const HERO_ALT =
  "Luxury modern architecture and interior design with warm natural light";

const stats = [
  { valueKey: "stat1Value", labelKey: "stat1" },
  { valueKey: "stat2Value", labelKey: "stat2" },
  { valueKey: "stat3Value", labelKey: "stat3" },
] as const;

export default function HeroSection() {
  const t = useTranslations("hero");
  const locale = useLocale();
  const isRtl = locale === "ar";
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section className="relative min-h-[100svh] flex items-end md:items-center overflow-hidden">
      <div className="absolute inset-0 z-0 min-h-[100svh]">
        {!imageFailed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={HERO_SRC}
            alt={HERO_ALT}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover scale-105"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div
            className="absolute inset-0 bg-gradient-to-br from-[#1a1a16] via-[#242019] to-[#141412]"
            role="img"
            aria-label={HERO_ALT}
          />
        )}
      </div>

      <div className="absolute inset-0 z-10 pointer-events-none grain" aria-hidden>
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0C]/70 via-[#0E0E0C]/20 to-transparent" />
        <div
          className={cn(
            "absolute inset-0",
            isRtl
              ? "bg-gradient-to-l from-[#0E0E0C]/80 via-[#0E0E0C]/45 to-transparent"
              : "bg-gradient-to-r from-[#0E0E0C]/80 via-[#0E0E0C]/45 to-transparent"
          )}
        />
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      </div>

      <div className="relative z-20 w-full container-wide section-padding !pb-24 md:!pb-0 !pt-28 md:!pt-32">
        <div
          className={cn(
            "max-w-4xl rounded-2xl border border-white/10",
            "bg-[rgba(14,14,12,0.22)] md:bg-[rgba(14,14,12,0.18)]",
            "px-5 py-8 sm:px-8 sm:py-10 md:px-10 md:py-12"
          )}
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-wrap items-center gap-3 mb-8 md:mb-10"
          >
            <span className="label drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]">
              {t("eyebrow")}
            </span>
            <span className="hidden sm:block w-px h-3 bg-border/80" />
            <span className="text-beige/80 text-xs drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]">
              {t("badge")}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-[2.125rem] leading-[1.12] sm:text-5xl md:text-6xl lg:text-[4.25rem] text-[#F7F3EA] mb-6 md:mb-8 drop-shadow-[0_3px_18px_rgba(0,0,0,0.55)]"
          >
            {t("headline")}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.35 }}
            className="text-beige/90 text-base md:text-lg max-w-xl mb-10 md:mb-12 leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]"
          >
            {t("subtitle")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4"
          >
            <Button href="/projects" size="lg">
              {t("ctaProjects")}
            </Button>
            <Button
              href="/contact"
              variant="secondary"
              size="lg"
              className="bg-[rgba(14,14,12,0.55)] backdrop-blur-[2px] border-white/25 text-[#F7F3EA] hover:bg-[rgba(14,14,12,0.72)] hover:border-gold/50 hover:text-gold shadow-[0_4px_20px_rgba(0,0,0,0.35)]"
            >
              {t("ctaCustom")}
            </Button>
          </motion.div>
        </div>

        {/* <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-12 md:mt-16 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-3xl"
        >
          {stats.map((stat) => (
            <div key={stat.labelKey}>
              <p className="font-serif text-2xl md:text-3xl text-[#F7F3EA] mb-1 drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
                {t(stat.valueKey)}
              </p>
              <p className="text-beige/75 text-xs md:text-sm leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]">
                {t(stat.labelKey)}
              </p>
            </div>
          ))}
        </motion.div> */}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-6 md:bottom-10 end-6 md:end-12 z-20 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-beige/70 text-[0.625rem] tracking-[0.2em] uppercase [writing-mode:vertical-rl] rotate-180 drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]">
          {t("scroll")}
        </span>
        <motion.div
          animate={{ scaleY: [1, 0.4, 1] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          className="w-px h-10 bg-gold/40 origin-top"
        />
      </motion.div>
    </section>
  );
}
