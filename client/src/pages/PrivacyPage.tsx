import { Fragment } from "react";
import PublicPageLayout from "@/components/PublicPageLayout";
import PageHero from "@/components/PageHero";
import SEOHead from "@/components/SEOHead";
import { COMPANY } from "@/lib/siteContent";
import { useSiteText } from "@/lib/siteText";

const SECTIONS = [1, 2, 3, 4, 5] as const;

export default function PrivacyPage() {
  const { t } = useSiteText();
  const vars = { phone: COMPANY.phoneDisplay, company: t("global.company.name") };

  return (
    <PublicPageLayout>
      <SEOHead pageKey="privacy" />

      <PageHero title={t("legal.privacy.title")} subtitle={t("legal.updated")} />

      <div className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="max-w-3xl mx-auto prose prose-neutral prose-headings:font-serif prose-headings:text-brand">

          {SECTIONS.map((n) => (
            <Fragment key={n}>
              <h2>{t(`legal.privacy.${n}.heading`)}</h2>
              <p className="whitespace-pre-line">{t(`legal.privacy.${n}.body`, vars)}</p>
            </Fragment>
          ))}
        </div>
      </div>
    </PublicPageLayout>
  );
}
