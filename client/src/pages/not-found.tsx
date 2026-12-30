import emptyPlate from "@assets/ukiran/selesai-makan.webp";
import { Link } from "wouter";
import PageHero from "@/components/PageHero";
import PublicPageLayout from "@/components/PublicPageLayout";
import SEOHead from "@/components/SEOHead";
import { useSiteText } from "@/lib/siteText";

export default function NotFound() {
  const { t, lang } = useSiteText();

  return (
    <PublicPageLayout className="bg-brand-dark">
      <SEOHead pageKey="notFound" />
      <PageHero print={emptyPlate} title={t("notFound.title")} subtitle={t("notFound.description")}>
        <Link href="/" className="btn-brand-light">
          {lang === "ID" ? "Kembali ke beranda" : "Back to home"}
        </Link>
      </PageHero>
    </PublicPageLayout>
  );
}
