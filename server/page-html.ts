import { createSEOConfig, generateSEOTags, getSEOConfigByPath } from "@shared/seo";
import type { WhatsOnArticle } from "@shared/schema";
import { storage } from "./storage";

const SITE = "https://gadangbarubahindonesia.id";

/** Gambar pratinjau: foto unggahan admin atau gambar bawaan artikel */
const shareImage = (path: string | null) =>
  path && /^\/(api\/files|artikel)\//.test(path) ? path : undefined;

/** Data terstruktur artikel untuk Google */
function articleJsonLd(article: WhatsOnArticle) {
  const url = `${SITE}/whats-on/${article.slug}`;
  const publisher = { "@id": `${SITE}/#organization` };
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#artikel`,
        headline: article.titleId,
        description: article.excerptId,
        image: `${SITE}${shareImage(article.imagePath) ?? "/og-image.jpg"}`,
        datePublished: `${article.publishedAt}T00:00:00+07:00`,
        dateModified: article.updatedAt.toISOString(),
        inLanguage: "id-ID",
        articleSection: article.categoryId,
        mainEntityOfPage: url,
        author: publisher,
        publisher,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Beranda", item: SITE },
          { "@type": "ListItem", position: 2, name: "Kabar Terkini", item: `${SITE}/whats-on` },
          { "@type": "ListItem", position: 3, name: article.titleId, item: url },
        ],
      },
    ],
  };
  return `\n    <script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
}

const PRIVATE_PATHS = /^\/(admin|kelola-reservasi|cek-reservasi|cek-inquiry)(\/|$)/;

async function resolvePage(
  path: string,
): Promise<{ status: number; seo: ReturnType<typeof createSEOConfig>; jsonLd?: string }> {
  const article = /^\/whats-on\/([^/]+)\/?$/.exec(path);
  if (article) {
    try {
      const slug = decodeURIComponent(article[1]);
      const row = await storage.getWhatsOnArticleBySlug(slug, true);
      if (!row) return { status: 404, seo: getSEOConfigByPath("/404") };
      return {
        status: 200,
        seo: createSEOConfig({
          title: `${row.titleId} - Gadang Barubah`,
          description: row.excerptId,
          path: `/whats-on/${row.slug}`,
          ogType: "article",
          image: shareImage(row.imagePath),
        }),
        jsonLd: articleJsonLd(row),
      };
    } catch (error) {
      // Database sedang gangguan: halaman tetap dibuka, client menampilkan pesannya
      console.error("[seo] gagal memuat artikel:", error);
      return { status: 200, seo: getSEOConfigByPath("/whats-on") };
    }
  }

  const seo = getSEOConfigByPath(path);
  if (PRIVATE_PATHS.test(path)) {
    return {
      status: 200,
      seo: createSEOConfig({
        title: "Gadang Barubah",
        description: "Halaman layanan Gadang Barubah.",
        path,
        noIndex: true,
      }),
    };
  }
  return { status: seo.canonical.endsWith("/404") ? 404 : 200, seo };
}

/** Isi judul, deskripsi, dan gambar pratinjau di HTML awal supaya terbaca Google dan WhatsApp. */
export async function renderPageHtml(template: string, path: string) {
  const { status, seo, jsonLd = "" } = await resolvePage(path);
  const tags = generateSEOTags(seo);
  const html = template
    .replace("<!--ssr-helmet-title-->", () => tags.title)
    .replace("<!--ssr-helmet-meta-->", () => tags.meta)
    .replace("<!--ssr-helmet-link-->", () => tags.link + jsonLd);
  return { status, html };
}
