"use client";

import ProjectCard from "@/components/projects/ProjectCard";
import PageHero from "@/components/ui/PageHero";
import StudioCta from "@/components/ui/StudioCta";
import { projects, projectCategories, type ProjectCategory } from "@/data/projects";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";

export default function ProjectsPage() {
  const t = useTranslations("projects");
  const [active, setActive] = useState<ProjectCategory | "all">("all");

  const filtered = useMemo(
    () =>
      active === "all"
        ? projects
        : projects.filter((p) => p.category === active),
    [active]
  );

  const filters: (ProjectCategory | "all")[] = ["all", ...projectCategories];

  return (
    <>
      <PageHero label={t("label")} title={t("title")} subtitle={t("subtitle")} />

      <section className="section-padding !pt-8">
        <div className="container-wide space-y-12">
          <div className="flex flex-wrap gap-2">
            {filters.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                className={cn(
                  "px-4 py-2 text-xs tracking-[0.12em] uppercase border transition-all duration-300",
                  active === cat
                    ? "border-gold text-gold bg-gold/8"
                    : "border-border text-muted hover:border-gold/35 hover:text-beige"
                )}
              >
                {t(cat)}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <p className="text-muted text-center py-20">{t("noResults")}</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {filtered.map((project, index) => (
                <ProjectCard key={project.slug} project={project} index={index} />
              ))}
            </div>
          )}

          <StudioCta compact />
        </div>
      </section>
    </>
  );
}
