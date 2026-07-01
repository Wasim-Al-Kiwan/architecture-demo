"use client";

import ImageWithFallback from "@/components/ui/ImageWithFallback";
import { Link } from "@/i18n/navigation";
import type { Project } from "@/data/projects";
import { cn, tString } from "@/lib/utils";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";

interface ProjectCardProps {
  project: Project;
  index?: number;
  variant?: "default" | "featured";
}

export default function ProjectCard({
  project,
  index = 0,
  variant = "default",
}: ProjectCardProps) {
  const locale = useLocale();
  const t = useTranslations("projects");
  const tFeatured = useTranslations("featuredProjects");
  const isFeatured = variant === "featured";
  const number = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: index * 0.06 }}
      className={cn(isFeatured && "lg:col-span-2")}
    >
      <Link
        href={`/projects/${project.slug}`}
        className={cn(
          "group block",
          isFeatured && "lg:grid lg:grid-cols-2 lg:gap-10 lg:items-center"
        )}
      >
        <div
          className={cn(
            "relative overflow-hidden border border-border group-hover:border-gold/35 transition-colors duration-500",
            isFeatured ? "aspect-[16/10] lg:aspect-[5/4] mb-5 lg:mb-0" : "aspect-[3/4] mb-5"
          )}
        >
          <ImageWithFallback
            src={project.coverImage}
            alt={tString(project.title, locale)}
            fill
            className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
            sizes={
              isFeatured
                ? "(max-width: 1024px) 100vw, 66vw"
                : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            }
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/55 via-transparent to-transparent pointer-events-none" />
          <span className="absolute top-4 start-4 font-serif text-3xl text-light/20 group-hover:text-gold/40 transition-colors">
            {number}
          </span>
          <div className="absolute bottom-0 inset-x-0 p-4 flex justify-between items-end gap-4">
            <span className="label !text-[0.625rem]">{t(project.category)}</span>
            <span className="text-muted text-xs tabular-nums">{project.year}</span>
          </div>
        </div>

        <div className={cn(isFeatured && "lg:py-4")}>
          <h3
            className={cn(
              "font-serif text-light group-hover:text-gold transition-colors duration-300 mb-2",
              isFeatured ? "text-2xl md:text-3xl lg:text-4xl" : "text-xl md:text-2xl"
            )}
          >
            {tString(project.title, locale)}
          </h3>
          <p className="text-muted text-sm mb-3">
            {tString(project.location, locale)}
            <span className="mx-2 text-border">·</span>
            {project.area}
          </p>
          <p
            className={cn(
              "text-beige/70 leading-relaxed mb-4",
              isFeatured ? "text-sm md:text-base line-clamp-3" : "text-sm line-clamp-2"
            )}
          >
            {tString(project.shortDescription, locale)}
          </p>
          <span className="inline-flex items-center gap-2 text-gold text-xs tracking-[0.15em] uppercase group-hover:gap-3 transition-all duration-300">
            {tFeatured("viewProject")}
            <span aria-hidden>{locale === "ar" ? "←" : "→"}</span>
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
