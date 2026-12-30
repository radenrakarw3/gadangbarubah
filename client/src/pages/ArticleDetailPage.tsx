import { ArticleBody } from "@/lib/article-body";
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
  whatsOnListQueryKey,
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

  const { data: listData } = useQuery<{ success: boolean; articles: WhatsOnArticle[] }>({
    queryKey: whatsOnListQueryKey(),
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

  // Tiga artikel lain: topik yang sama didahulukan
  const related = (listData?.articles ?? [])
    .filter((other) => other.slug !== article.slug)
    .sort((a, b) => Number(b.categoryId === article.categoryId) - Number(a.categoryId === article.categoryId))
    .slice(0, 3);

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
            <ArticleBody content={articleContent(article, lang)} />
          </div>
          <div className="mt-12 flex flex-wrap gap-3 border-t border-border pt-8">
            <Link href="/reservasi" className="btn-brand">
              {t("global.nav.reserveNow")}
            </Link>
            <Link href="/menu" className="btn-outline">
              {t("home.signature.viewFullMenu")}
            </Link>
          </div>
        </div>

        {related.length > 0 ? (
          <section className="mx-auto mt-16 max-w-[1200px]">
            <h2 className="mb-6 font-serif text-3xl text-brand">{t("whatsOn.detail.related")}</h2>
            <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-3">
              {related.map((other) => (
                <li key={other.id}>
                  <Link href={`/whats-on/${other.slug}`} className="group block">
                    <img
                      src={other.imagePath || articlePrint(`${other.categoryId} ${other.titleId}`)}
                      alt=""
                      className="foto-etiket aspect-[8/5] w-full object-cover"
                      loading="lazy"
                    />
                    <h3 className="mt-4 font-serif text-xl leading-snug text-brand underline-offset-4 group-hover:underline">
                      {articleTitle(other, lang)}
                    </h3>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
    </PublicPageLayout>
  );
}
