"use client";

import type { Project } from "@/data/projects";
import { tArray, tString } from "@/lib/utils";
import { useLocale, useTranslations } from "next-intl";

interface ProjectMetaProps {
  project: Project;
}

export default function ProjectMeta({ project }: ProjectMetaProps) {
  const locale = useLocale();
  const t = useTranslations("projects");
  const tDetail = useTranslations("projectDetail");

  const items = [
    { label: t("category"), value: t(project.category) },
    { label: t("location"), value: tString(project.location, locale) },
    { label: t("area"), value: project.area },
    { label: t("year"), value: String(project.year) },
  ];

  return (
    <div className="border border-border bg-surface/40">
      <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-border rtl:divide-x-reverse">
        {items.map((item) => (
          <div key={item.label} className="p-5 md:p-6">
            <p className="label mb-2 !text-[0.625rem]">{item.label}</p>
            <p className="text-light text-sm md:text-base leading-snug">{item.value}</p>
          </div>
        ))}
      </div>
      <div className="p-5 md:p-6 border-t border-border">
        <p className="label mb-3 !text-[0.625rem]">{tDetail("services")}</p>
        <div className="flex flex-wrap gap-2">
          {tArray(project.services, locale).map((service) => (
            <span
              key={service}
              className="text-xs text-beige/90 border border-border px-3 py-1.5 bg-background/40"
            >
              {service}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
