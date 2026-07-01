"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface SectionTitleProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: "start" | "center";
  className?: string;
}

export default function SectionTitle({
  label,
  title,
  subtitle,
  align = "start",
  className,
}: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "mb-10 md:mb-14",
        align === "center" && "text-center",
        className
      )}
    >
      {label && (
        <div
          className={cn(
            "flex items-center gap-4 mb-5",
            align === "center" && "justify-center"
          )}
        >
          <span className="editorial-rule shrink-0" />
          <p className="label">{label}</p>
        </div>
      )}
      <h2
        className={cn(
          "font-serif text-[1.75rem] md:text-4xl lg:text-[2.75rem] text-light leading-[1.15]",
          align === "center" && "mx-auto max-w-3xl"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 text-muted text-base md:text-lg max-w-2xl leading-relaxed",
            align === "center" && "mx-auto"
          )}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
