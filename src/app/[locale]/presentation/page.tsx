import Button from "@/components/ui/Button";
import ImageWithFallback from "@/components/ui/ImageWithFallback";
import PageHero from "@/components/ui/PageHero";
import SectionTitle from "@/components/ui/SectionTitle";
import StudioCta from "@/components/ui/StudioCta";
import { images } from "@/lib/images";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function PresentationPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "presentationPage" });

  const beforeItems = t.raw("before.items") as string[];
  const afterItems = t.raw("after.items") as string[];
  const benefitItems = t.raw("benefits.items") as string[];
  const includeItems = t.raw("includes.items") as Record<string, string>;

  return (
    <>
      <PageHero label={t("label")} title={t("title")} subtitle={t("subtitle")} />

      <section className="section-padding !pt-0 !pb-12 md:!pb-16">
        <div className="container-wide grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="relative aspect-[16/10] overflow-hidden border border-border">
            <ImageWithFallback
              src={images.presentation.client}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="relative aspect-[16/10] overflow-hidden border border-border">
            <ImageWithFallback
              src={images.presentation.beforeAfter}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="section-padding !pt-0 !pb-12 md:!pb-16">
        <div className="container-wide">
          <div className="border border-gold/20 bg-surface/30 p-6 md:p-10 max-w-4xl">
            <p className="prose-body text-base md:text-lg">{t("heroValue")}</p>
          </div>
        </div>
      </section>

      <section className="section-padding !pt-0">
        <div className="container-wide space-y-16 md:space-y-24">
          <div className="max-w-3xl">
            <span className="editorial-rule mb-5 block" />
            <h2 className="font-serif text-3xl md:text-4xl text-light mb-5">
              {t("why.title")}
            </h2>
            <p className="prose-body">{t("why.text")}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <div className="p-8 md:p-10 border border-border bg-background/40">
              <p className="label mb-2">{t("before.title")}</p>
              <h3 className="font-serif text-xl md:text-2xl text-muted mb-8">
                {t("before.subtitle")}
              </h3>
              <ul className="space-y-4">
                {beforeItems.map((item) => (
                  <li key={item} className="flex gap-3 text-muted text-sm leading-relaxed">
                    <span className="text-red-400/50 shrink-0 mt-0.5">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 md:p-10 border border-gold/30 bg-gradient-to-br from-gold/8 to-transparent">
              <p className="label mb-2">{t("after.title")}</p>
              <h3 className="font-serif text-xl md:text-2xl text-light mb-8">
                {t("after.subtitle")}
              </h3>
              <ul className="space-y-4">
                {afterItems.map((item) => (
                  <li key={item} className="flex gap-3 text-beige/85 text-sm leading-relaxed">
                    <span className="text-gold shrink-0 mt-0.5">+</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <StudioCta namespace="studioCta" compact />

          <div>
            <SectionTitle title={t("includes.title")} />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
              {Object.entries(includeItems).map(([key, label], i) => (
                <div
                  key={key}
                  className="p-4 md:p-5 border border-border hover:border-gold/30 transition-colors bg-surface/20"
                >
                  <span className="text-gold/40 font-serif text-lg block mb-2">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-beige/85 text-xs md:text-sm leading-relaxed">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <SectionTitle title={t("benefits.title")} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {benefitItems.map((item, index) => (
                <div
                  key={item}
                  className="flex gap-5 p-6 border border-border bg-background/30"
                >
                  <span className="font-serif text-3xl text-gold/30 shrink-0 leading-none">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-beige/85 text-sm md:text-base leading-relaxed pt-1">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border border-border overflow-hidden">
            <div className="p-8 md:p-12 bg-surface/30">
              <p className="label mb-4">{t("comparison.left")}</p>
              <div className="grid grid-cols-3 gap-2 opacity-40">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div
                    key={i}
                    className="aspect-square bg-muted/15 border border-border/40"
                  />
                ))}
              </div>
              <p className="text-muted text-xs mt-4">{t("comparison.leftCaption")}</p>
            </div>
            <div className="p-8 md:p-12 bg-gold/5 border-t md:border-t-0 md:border-s border-border">
              <p className="label mb-4">{t("comparison.right")}</p>
              <div className="space-y-2">
                <div className="h-20 md:h-24 bg-background/50 border border-gold/20" />
                <div className="grid grid-cols-3 gap-2">
                  <div className="h-10 md:h-12 bg-background/35 border border-border" />
                  <div className="h-10 md:h-12 bg-background/35 border border-border" />
                  <div className="h-10 md:h-12 bg-background/35 border border-border" />
                </div>
                <div className="h-6 md:h-8 bg-gold/10 border border-gold/20 w-2/3" />
              </div>
              <p className="text-gold/70 text-xs mt-4">{t("comparison.rightCaption")}</p>
            </div>
          </div>

          <div className="border border-border p-8 md:p-12 text-center max-w-3xl mx-auto">
            <h3 className="font-serif text-2xl md:text-3xl text-light mb-4">
              {t("midCta.title")}
            </h3>
            <p className="text-muted mb-8 leading-relaxed">{t("midCta.text")}</p>
            <Button href="/contact" size="lg">
              {t("cta")}
            </Button>
          </div>

          <StudioCta />
        </div>
      </section>
    </>
  );
}
