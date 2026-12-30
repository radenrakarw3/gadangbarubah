import lapau from "@assets/ukiran/lapau.webp";
import PublicPageLayout from "@/components/PublicPageLayout";
import PageHero from "@/components/PageHero";
import SEOHead from "@/components/SEOHead";
import FaqSection from "@/components/FaqSection";
import { useSiteText } from "@/lib/siteText";

export default function FaqPage() {
  const { t } = useSiteText();

  return (
    <PublicPageLayout>
      <SEOHead pageKey="faq" />

      <PageHero print={lapau} title={t("faq.title")} subtitle={t("faq.subtitle")} />

      <div className="page-body">
        <FaqSection />
      </div>
    </PublicPageLayout>
  );
}
