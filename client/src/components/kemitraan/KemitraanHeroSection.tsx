import { memo } from "react";
import PageHero from "@/components/PageHero";
import { useSiteText } from "@/lib/siteText";
import { scrollToKemitraanInquiry } from "@/lib/kemitraanSelection";

function KemitraanHeroSection() {
  const { t } = useSiteText();

  return (
    <PageHero
      photo="page.kemitraan"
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
