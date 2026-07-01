"use client";

import ProjectCard from "@/components/projects/ProjectCard";
import Button from "@/components/ui/Button";
import SectionTitle from "@/components/ui/SectionTitle";
import { getFeaturedProjects } from "@/data/projects";
import { useTranslations } from "next-intl";

export default function FeaturedProjects() {
  const t = useTranslations("featuredProjects");
  const projects = getFeaturedProjects();

  return (
    <section className="section-padding border-t border-border">
      <div className="container-wide">
        <SectionTitle label={t("label")} title={t("title")} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 md:gap-y-14">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              variant={index === 0 ? "featured" : "default"}
            />
          ))}
        </div>

        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button href="/projects" variant="secondary" size="lg">
            {t("viewAll")}
          </Button>
        </div>
      </div>
    </section>
  );
}
