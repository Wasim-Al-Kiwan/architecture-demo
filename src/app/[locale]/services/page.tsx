import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import SectionTitle from "@/components/ui/SectionTitle";
import StudioCta from "@/components/ui/StudioCta";
import { pageServices } from "@/data/services";
import { tString } from "@/lib/utils";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "servicesPage" });

  return (
    <>
      <PageHero label={t("label")} title={t("title")} subtitle={t("subtitle")} />

      <section className="section-padding !pt-8">
        <div className="container-wide space-y-16 md:space-y-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border border border-border">
            {pageServices.map((service, index) => (
              <div
                key={service.id}
                className="p-8 md:p-10 bg-background hover:bg-surface/30 transition-colors"
              >
                <span className="font-serif text-3xl text-gold/25 mb-4 block">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-serif text-xl md:text-2xl text-light mb-3">
                  {tString(service.title, locale)}
                </h3>
                <p className="text-muted text-sm leading-relaxed max-w-md">
                  {tString(service.description, locale)}
                </p>
              </div>
            ))}
          </div>

          <div className="border border-gold/25 p-8 md:p-12 lg:p-14 bg-gradient-to-br from-surface/50 to-background">
            <SectionTitle
              label={t("customization.label")}
              title={t("customization.title")}
              align="center"
              className="!mb-8"
            />
            <p className="text-beige/80 max-w-2xl mx-auto leading-relaxed text-center mb-8">
              {t("customization.text")}
            </p>
            <div className="flex justify-center">
              <Button href="/contact" size="lg">
                {t("customization.label")}
              </Button>
            </div>
          </div>

          <StudioCta />
        </div>
      </section>
    </>
  );
}
