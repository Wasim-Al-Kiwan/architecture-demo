import Button from "@/components/ui/Button";
import ImageWithFallback from "@/components/ui/ImageWithFallback";
import StudioCta from "@/components/ui/StudioCta";
import CaseStudyBlock from "@/components/projects/CaseStudyBlock";
import ProjectGallery from "@/components/projects/ProjectGallery";
import ProjectMeta from "@/components/projects/ProjectMeta";
import { getProjectBySlug, projects } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import { tArray, tString } from "@/lib/utils";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return projects.flatMap((project) =>
    ["en", "ar"].map((locale) => ({
      locale,
      slug: project.slug,
    }))
  );
}

export default async function ProjectDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const t = await getTranslations({ locale, namespace: "projectDetail" });
  const tProjects = await getTranslations({ locale, namespace: "projects" });

  const title = tString(project.title, locale);
  const materials = tArray(project.materials, locale);

  return (
    <>
      <section className="relative min-h-[55vh] md:min-h-[68vh] mt-16 md:mt-20 flex items-end">
        <ImageWithFallback
          src={project.heroImage}
          alt={title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/35 to-transparent" />
        <div className="relative z-10 w-full section-padding !pb-10 md:!pb-14">
          <div className="container-wide">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-muted hover:text-gold text-xs tracking-wide mb-6 transition-colors"
            >
              {locale === "ar" ? "→" : "←"} {t("backToProjects")}
            </Link>
            <p className="label mb-3">{tProjects(project.category)}</p>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-light max-w-4xl leading-[1.1]">
              {title}
            </h1>
            <p className="mt-4 text-muted text-sm md:text-base">
              {tString(project.location, locale)}
              <span className="mx-2 text-border">·</span>
              {project.area}
              <span className="mx-2 text-border">·</span>
              {project.year}
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding !pt-10 md:!pt-14">
        <div className="container-wide space-y-14 md:space-y-20">
          <ProjectMeta project={project} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-8 space-y-2">
              <CaseStudyBlock number="01" title={t("overview")}>
                <p>{tString(project.overview, locale)}</p>
              </CaseStudyBlock>

              <CaseStudyBlock number="02" title={t("challenge")}>
                <p>{tString(project.challenge, locale)}</p>
              </CaseStudyBlock>

              <CaseStudyBlock number="03" title={t("solution")}>
                <p>{tString(project.solution, locale)}</p>
              </CaseStudyBlock>
            </div>

            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28 border border-border p-6 md:p-8 bg-surface/30">
                <p className="label mb-5">{t("materials")}</p>
                <ul className="space-y-4">
                  {materials.map((material) => (
                    <li
                      key={material}
                      className="flex items-center justify-between gap-4 text-sm border-b border-border pb-4 last:border-0 last:pb-0"
                    >
                      <span className="text-beige/90">{material}</span>
                      <span className="w-8 h-px bg-gold/50 shrink-0" />
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>

          <div>
            <div className="flex items-center gap-4 mb-8">
              <span className="editorial-rule" />
              <h2 className="font-serif text-2xl md:text-3xl text-light">
                {t("gallery")}
              </h2>
            </div>
            <ProjectGallery images={project.gallery} title={title} />
          </div>

          {project.hasBeforeAfter && project.beforeImage && project.afterImage && (
            <div>
              <div className="flex items-center gap-4 mb-8">
                <span className="editorial-rule" />
                <h2 className="font-serif text-2xl md:text-3xl text-light">
                  {t("beforeAfter")}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { key: "before", src: project.beforeImage },
                  { key: "after", src: project.afterImage },
                ].map(({ key, src }) => (
                  <div key={key}>
                    <p className="label mb-3">
                      {t(key as "before" | "after")}
                    </p>
                    <div className="relative aspect-[4/3] overflow-hidden border border-border">
                      <ImageWithFallback
                        src={src}
                        alt={`${title} — ${t(key as "before" | "after")}`}
                        fill
                        className="object-cover"
                        sizes="50vw"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="border border-gold/25 p-8 md:p-12 text-center bg-surface/20">
            <p className="label mb-4">{t("ctaTitle")}</p>
            <h2 className="font-serif text-2xl md:text-3xl text-light mb-4 max-w-2xl mx-auto">
              {t("ctaSubtitle")}
            </h2>
            <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
              <Button href="/contact" size="lg">
                {t("cta")}
              </Button>
              <Button href="/presentation" variant="secondary" size="lg">
                {t("seePresentation")}
              </Button>
            </div>
          </div>

          <StudioCta compact />
        </div>
      </section>
    </>
  );
}
