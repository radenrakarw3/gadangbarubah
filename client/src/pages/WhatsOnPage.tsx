import { articlePrint } from "@/lib/ukiran";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import PublicPageLayout from "@/components/PublicPageLayout";
import PageHero from "@/components/PageHero";
import SEOHead from "@/components/SEOHead";
import { useSiteLanguage } from "@/lib/language";
import {
  articleCategory,
  articleExcerpt,
  articleTitle,
  formatArticleDate,
  whatsOnListQueryKey,
  whatsOnPublicQueryOptions,
} from "@/lib/whats-on";
import type { WhatsOnArticle } from "@shared/schema";
import { contactByKey } from "@/lib/siteContent";

export default function WhatsOnPage() {
  const { lang } = useSiteLanguage();
  const pr = contactByKey("pr");

  const { data, isLoading, isError } = useQuery<{ success: boolean; articles: WhatsOnArticle[] }>({
    queryKey: whatsOnListQueryKey(),
    ...whatsOnPublicQueryOptions,
  });

  const articles = data?.articles ?? [];

  return (
    <PublicPageLayout>
      <SEOHead pageKey="whatsOn" />

      <PageHero photo="page.kabar" title={lang === "ID" ? "Kabar Terkini" : "What's On"} subtitle={lang === "ID"
                ? "Berita, tips kuliner, dan update terbaru seputar Gadang Barubah Indonesia."
                : "News, culinary tips, and latest updates from Gadang Barubah Indonesia."} />

      <div className="page-body">
        <div className="max-w-none space-y-10">

          {isLoading ? (
            <p className="text-muted-foreground">
              {lang === "ID" ? "Memuat artikel..." : "Loading articles..."}
            </p>
          ) : isError ? (
            <p className="text-destructive">
              {lang === "ID" ? "Gagal memuat artikel." : "Failed to load articles."}
            </p>
          ) : articles.length === 0 ? (
            <p className="text-muted-foreground">
              {lang === "ID"
                ? "Belum ada artikel. Nantikan kabar terbaru dari kami."
                : "No articles yet. Stay tuned for updates."}
            </p>
          ) : (
            <ul className="border-t border-brand">
              {articles.map((article) => (
                <li key={article.id} className="border-b border-border">
                  <Link href={`/whats-on/${article.slug}`} className="group grid gap-5 py-7 sm:grid-cols-[1fr_260px] sm:gap-10">
                    <div className="order-2 sm:order-1">
                      <h2 className="font-serif text-2xl leading-snug text-brand underline-offset-4 group-hover:underline">
                        {articleTitle(article, lang)}
                      </h2>
                      <p className="mt-2 max-w-[60ch] leading-relaxed text-foreground/80">{articleExcerpt(article, lang)}</p>
                      <p className="mt-3 text-[15px] text-muted-foreground">
                        {articleCategory(article, lang)}, {formatArticleDate(article.publishedAt, lang)}
                      </p>
                    </div>
                    <img
                      src={article.imagePath || articlePrint(`${article.categoryId} ${article.titleId}`)}
                        alt=""
                        className="order-1 aspect-[8/5] w-full object-cover sm:order-2"
                        loading="lazy"
                      />
                  </Link>
                </li>
              ))}
            </ul>
          )}

          <p className="text-muted-foreground">
            {lang === "ID" ? "Kerja sama media dan pers:" : "Media and press:"}{" "}
            <a href={`https://wa.me/${pr.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-link">
              WhatsApp {pr.display}
            </a>
          </p>
        </div>
      </div>
    </PublicPageLayout>
  );
}
