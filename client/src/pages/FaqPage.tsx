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

      <PageHero photo="page.faq" title={t("faq.title")} subtitle={t("faq.subtitle")} />

      <div className="page-body">
        <FaqSection />
      </div>
    </PublicPageLayout>
  );
}
