import { memo } from "react";
import heroFacade from "@assets/hero-facade_1781246285353.webp";
import PageHero from "@/components/PageHero";
import { useSiteText } from "@/lib/siteText";
import { scrollToKemitraanInquiry } from "@/lib/kemitraanSelection";

function KemitraanHeroSection() {
  const { t } = useSiteText();

  return (
    <PageHero
      image={heroFacade}
      eyebrow={t("kemitraan.hero.eyebrow")}
      title={t("kemitraan.hero.headline")}
      subtitle={t("kemitraan.hero.subheadline")}
    >
      <button type="button" onClick={() => scrollToKemitraanInquiry()} className="btn-brand-light">
        {t("kemitraan.hero.cta")}
      </button>
    </PageHero>
  );
}

export default memo(KemitraanHeroSection);
