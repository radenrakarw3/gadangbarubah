import { Fragment } from "react";
import PublicPageLayout from "@/components/PublicPageLayout";
import PageHero from "@/components/PageHero";
import SEOHead from "@/components/SEOHead";
import { COMPANY } from "@/lib/siteContent";
import { useSiteText } from "@/lib/siteText";

const SECTIONS = [1, 2, 3, 4] as const;

export default function TermsPage() {
  const { t } = useSiteText();
  const vars = { phone: COMPANY.phoneDisplay, address: t("global.company.address") };

  return (
    <PublicPageLayout>
      <SEOHead pageKey="terms" />

      <PageHero title={t("legal.terms.title")} subtitle={t("legal.updated")} />

      <div className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="max-w-3xl mx-auto prose prose-neutral prose-headings:font-serif prose-headings:text-brand">

          {SECTIONS.map((n) => (
            <Fragment key={n}>
              <h2>{t(`legal.terms.${n}.heading`)}</h2>
              <p className="whitespace-pre-line">{t(`legal.terms.${n}.body`, vars)}</p>
            </Fragment>
          ))}
        </div>
      </div>
    </PublicPageLayout>
  );
}
