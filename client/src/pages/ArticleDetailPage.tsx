import { articlePrint } from "@/lib/ukiran";
import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import PublicPageLayout from "@/components/PublicPageLayout";
import SEOHead from "@/components/SEOHead";
import { isPersistedFilePath } from "@/lib/media-path";
import { createSEOConfig } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useSiteLanguage } from "@/lib/language";
import { useSiteText } from "@/lib/siteText";
import {
  articleCategory,
  articleContent,
  articleExcerpt,
  articleTitle,
  formatArticleDate,
  normalizeArticleSlug,
  whatsOnDetailQueryKey,
  whatsOnPublicQueryOptions,
} from "@/lib/whats-on";
import type { WhatsOnArticle } from "@shared/schema";

interface ArticleDetailPageProps {
  articleSlug: string;
}

export default function ArticleDetailPage({ articleSlug }: ArticleDetailPageProps) {
  const { lang } = useSiteLanguage();
  const { t } = useSiteText();
  const slug = normalizeArticleSlug(articleSlug);

  const { data, isLoading, isError, error, refetch } = useQuery<{ success: boolean; article: WhatsOnArticle }>({
    queryKey: whatsOnDetailQueryKey(slug),
    enabled: Boolean(slug),
    ...whatsOnPublicQueryOptions,
  });

  const article = data?.article;

  if (isLoading) {
    return (
      <PublicPageLayout>
        <SEOHead pageKey="whatsOn" />
        <div className="px-4 py-20 text-center text-muted-foreground">
          {t("whatsOn.detail.loading")}
        </div>
      </PublicPageLayout>
    );
  }

  if (isError && !error.message.startsWith("404")) {
    return (
      <PublicPageLayout>
        <SEOHead pageKey="whatsOn" />
        <div className="px-4 py-20 text-center">
          <h1 className="mb-4 font-serif text-2xl">
            {lang === "ID" ? "Artikel belum bisa dibuka" : "This article can't be opened right now"}
          </h1>
          <Button variant="etiketGaris" onClick={() => refetch()}>
            {lang === "ID" ? "Coba lagi" : "Try again"}
          </Button>
        </div>
      </PublicPageLayout>
    );
  }

  if (isError || !article) {
    return (
      <PublicPageLayout>
        <SEOHead pageKey="notFound" />
        <div className="px-4 py-20 text-center">
          <h1 className="text-2xl font-serif mb-4">
            {t("whatsOn.detail.notFound")}
          </h1>
          <Link href="/whats-on">
            <Button variant="etiketGaris">
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t("whatsOn.detail.backToList")}
            </Button>
          </Link>
        </div>
      </PublicPageLayout>
    );
  }

  const seo = createSEOConfig({
    title: `${articleTitle(article, lang)} - Gadang Barubah`,
    description: articleExcerpt(article, lang),
    path: `/whats-on/${article.slug}`,
    ogType: "article",
    image: isPersistedFilePath(article.imagePath) ? article.imagePath ?? undefined : undefined,
  });

  const paragraphs = articleContent(article, lang)
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <PublicPageLayout>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <link rel="canonical" href={seo.canonical} />
        <meta property="og:title" content={seo.ogTitle} />
        <meta property="og:description" content={seo.ogDescription} />
        <meta property="og:url" content={seo.ogUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content={seo.image} />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <article className="px-4 sm:px-6 lg:px-8 py-10">
        <div className="max-w-3xl mx-auto">
          <Link href="/whats-on">
            <Button variant="ghost" size="sm" className="mb-6">
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t("whatsOn.detail.back")}
            </Button>
          </Link>

          <img
            src={article.imagePath || articlePrint(`${article.categoryId} ${article.titleId}`)}
              alt=""
              className="mb-8 foto-etiket aspect-[8/5] w-full object-cover"
            />

          <p className="text-sm text-muted-foreground mb-2">
            {articleCategory(article, lang)}, {formatArticleDate(article.publishedAt, lang)}
          </p>
          <h1 className="mb-6 text-balance font-serif text-4xl leading-tight text-brand sm:text-5xl">
            {articleTitle(article, lang)}
          </h1>

          <div className="prose prose-neutral dark:prose-invert max-w-none">
            <p className="text-xl leading-relaxed mb-7">
              {articleExcerpt(article, lang)}
            </p>
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-[17px] leading-[1.75] text-foreground/85 mb-5">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </article>
    </PublicPageLayout>
  );
}
