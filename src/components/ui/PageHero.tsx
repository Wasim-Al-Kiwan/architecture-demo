"use client";

import { motion } from "framer-motion";

interface PageHeroProps {
  label?: string;
  title: string;
  subtitle?: string;
}

export default function PageHero({ label, title, subtitle }: PageHeroProps) {
  return (
    <section className="relative pt-28 pb-12 md:pt-36 md:pb-16 section-padding border-b border-border">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          {label && (
            <div className="flex items-center gap-4 mb-5">
              <span className="editorial-rule" />
              <p className="label">{label}</p>
            </div>
          )}
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] text-light leading-[1.12]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 text-muted text-base md:text-lg leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
