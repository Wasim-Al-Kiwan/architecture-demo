"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface CaseStudyBlockProps {
  number: string;
  title: string;
  children: ReactNode;
  className?: string;
}

export default function CaseStudyBlock({
  number,
  title,
  children,
  className,
}: CaseStudyBlockProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5 }}
      className={cn("border-t border-border pt-10 md:pt-12", className)}
    >
      <div className="flex gap-6 md:gap-10">
        <span className="font-serif text-4xl md:text-5xl text-gold/25 shrink-0 leading-none">
          {number}
        </span>
        <div className="flex-1 min-w-0">
          <h2 className="font-serif text-2xl md:text-3xl text-light mb-4 md:mb-5">
            {title}
          </h2>
          <div className="prose-body">{children}</div>
        </div>
      </div>
    </motion.article>
  );
}
