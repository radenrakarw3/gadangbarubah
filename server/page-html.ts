import { createSEOConfig, generateSEOTags, getSEOConfigByPath } from "@shared/seo";
import { storage } from "./storage";

const PRIVATE_PATHS = /^\/(admin|kelola-reservasi|cek-reservasi|cek-inquiry)(\/|$)/;

async function resolvePage(path: string) {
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
          image: row.imagePath?.startsWith("/api/files/") ? row.imagePath : undefined,
        }),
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
  const { status, seo } = await resolvePage(path);
  const tags = generateSEOTags(seo);
  const html = template
    .replace("<!--ssr-helmet-title-->", () => tags.title)
    .replace("<!--ssr-helmet-meta-->", () => tags.meta)
    .replace("<!--ssr-helmet-link-->", () => tags.link);
  return { status, html };
}
