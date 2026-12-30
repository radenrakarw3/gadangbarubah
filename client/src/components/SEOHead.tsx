import { Helmet } from "react-helmet-async";
import { pageSEOConfigs } from "@/lib/seo";

interface SEOHeadProps {
  pageKey: keyof typeof pageSEOConfigs;
}

/** Judul & meta per halaman. Data restoran (JSON-LD) ada di client/index.html. */
export default function SEOHead({ pageKey }: SEOHeadProps) {
  const seo = pageSEOConfigs[pageKey];
  const robots = seo.noIndex
    ? "noindex, nofollow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

  return (
    <Helmet>
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <meta name="keywords" content={seo.keywords} />
      <meta name="robots" content={robots} />
      <meta name="google-site-verification" content="Hj02LNi5KT_Oe-sk6tap41PMAU-bGPe77yPcdNs0pBc" />
      <link rel="canonical" href={seo.canonical} />
      <meta property="og:title" content={seo.ogTitle} />
      <meta property="og:description" content={seo.ogDescription} />
      <meta property="og:url" content={seo.ogUrl} />
      <meta property="og:type" content={seo.ogType} />
      <meta property="og:site_name" content={seo.ogSiteName} />
      <meta property="og:image" content={seo.image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content="id_ID" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seo.twitterTitle} />
      <meta name="twitter:description" content={seo.twitterDescription} />
      <meta name="twitter:image" content={seo.image} />
    </Helmet>
  );
}
