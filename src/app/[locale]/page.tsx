import ClientPresentationSection from "@/components/sections/ClientPresentationSection";
import DesignProcess from "@/components/sections/DesignProcess";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import FinalCta from "@/components/sections/FinalCta";
import HeroSection from "@/components/sections/HeroSection";
import IntroSection from "@/components/sections/IntroSection";
import MaterialsMoodboard from "@/components/sections/MaterialsMoodboard";
import ServicesPreview from "@/components/sections/ServicesPreview";
import Testimonials from "@/components/sections/Testimonials";
import { setRequestLocale } from "next-intl/server";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <HeroSection />
      <IntroSection />
      <ServicesPreview />
      <FeaturedProjects />
      <ClientPresentationSection />
      <DesignProcess />
      <MaterialsMoodboard />
      <Testimonials />
      <FinalCta />
    </>
  );
}
