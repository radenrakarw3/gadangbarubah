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

      <PageHero title={t("faq.title")} subtitle={t("faq.subtitle")} />

      <div className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <FaqSection />
      </div>
    </PublicPageLayout>
  );
}
