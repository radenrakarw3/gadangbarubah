interface SEOConfig {
  title: string;
  description: string;
  keywords?: string;
  path: string;
  ogType?: string;
  noIndex?: boolean;
  /** Path gambar pratinjau; default /og-image.jpg */
  image?: string;
}

export const createSEOConfig = (config: SEOConfig) => {
  const baseUrl = "https://gadangbarubahindonesia.id";
  const siteName = "Gadang Barubah Restaurant";
  
  return {
    title: config.title,
    description: config.description,
    keywords: config.keywords || "gadang barubah, rumah makan padang, nasi padang unggulan, restoran padang, gadangbarubahindonesia",
    canonical: `${baseUrl}${config.path}`,
    ogTitle: config.title,
    ogDescription: config.description,
    ogUrl: `${baseUrl}${config.path}`,
    ogType: config.ogType || "website",
    ogSiteName: siteName,
    twitterTitle: config.title,
    twitterDescription: config.description,
    noIndex: config.noIndex || false,
    image: `${baseUrl}${config.image ?? "/og-image.jpg"}`,
    hasDefaultImage: !config.image,
  };
};

export const pageSEOConfigs = {
  home: createSEOConfig({
    title: "Gadang Barubah - Rumah Makan Padang Indonesia",
    description: "Restoran Padang modern di Cikarang dan Bintaro. Nikmati rendang, gulai, dan nasi Padang autentik. Reservasi meja, VIP room, dan katering bisa langsung dari website.",
    keywords: "gadang barubah, gadangbarubah, gadangbarubahindonesia.id, gadangbarubahindonesia, rumah makan padang, nasi padang enak, restoran padang unggulan, gadang barubah indonesia, restoran padang cikarang, restoran padang bintaro, rendang enak, gulai padang, masakan minang autentik",
    path: "/",
    ogType: "restaurant"
  }),
  
  services: createSEOConfig({
    title: "Layanan Unggulan Gadang Barubah - Outlet, Delivery, Catering & Reservasi",
    description: "Jelajahi layanan lengkap Gadang Barubah: lokasi outlet, delivery nasi padang, catering event, dan reservasi meja VIP.",
    keywords: "layanan gadang barubah, delivery nasi padang, catering padang, reservasi meja padang, outlet padang unggulan, gadang barubah services, layanan restoran padang",
    path: "/uni"
  }),
  
  outlet: createSEOConfig({
    title: "Lokasi Outlet Gadang Barubah - Restoran Padang",
    description: "Alamat, jam buka, dan foto outlet Gadang Barubah di Pollux Mall Cikarang dan Bintaro. Tersedia VIP room untuk acara Anda.",
    keywords: "outlet gadang barubah, restoran padang, outlet padang, lokasi gadang barubah, vip room padang, rumah makan mewah, tempat makan padang",
    path: "/services/outlet"
  }),
  
  delivery: createSEOConfig({
    title: "Delivery Gadang Barubah - Nasi Padang Antar ke Rumah",
    description: "Pesan nasi padang, rendang, dan gulai Gadang Barubah dengan layanan delivery. Cita rasa autentik Minang diantar langsung ke rumah Anda.",
    keywords: "delivery gadang barubah, pesan nasi padang online, antar makanan padang, delivery rendang, pesan gulai online, layanan antar makanan padang",
    path: "/services/delivery"
  }),
  
  kemitraan: createSEOConfig({
    title: "Kemitraan Gadang Barubah - Catering Acara & Corporate B2B",
    description: "Hub kemitraan Gadang Barubah: buffet acara, mealbox (Saji Gadang), snacks, dan sewa venue untuk kebutuhan acara dan bisnis Anda.",
    keywords: "kemitraan gadang barubah, catering acara padang, mealbox saji gadang, kemitraan catering corporate, sewa venue padang, kemitraan b2b restoran",
    path: "/kemitraan",
  }),
  
  catering: createSEOConfig({
    title: "Catering Event Gadang Barubah - Layanan Katering Padang",
    description: "Layanan catering Gadang Barubah untuk acara pernikahan, corporate event, dan gathering. Menu Padang autentik untuk acara istimewa Anda.",
    keywords: "catering gadang barubah, katering padang, catering pernikahan padang, catering event makanan padang, layanan katering, menu catering padang",
    path: "/catering",
  }),

  notFound: createSEOConfig({
    title: "Halaman Tidak Ditemukan - Gadang Barubah",
    description: "Halaman yang Anda cari tidak ditemukan. Kembali ke beranda untuk menjelajahi layanan dan hidangan Gadang Barubah.",
    keywords: "404, halaman tidak ditemukan, gadang barubah",
    path: "/404",
    noIndex: true
  }),

  about: createSEOConfig({
    title: "Tentang Kami - Gadang Barubah",
    description: "Kenali cerita Gadang Barubah, rumah makan Padang berkelas yang mengangkat warisan kuliner Minang. Outlet di Pollux Mall Cikarang dan Bintaro.",
    keywords: "about gadang barubah, tentang gadang barubah, rumah makan padang berkelas, outlet padang cikarang, outlet padang bintaro",
    path: "/about",
  }),

  menu: createSEOConfig({
    title: "Menu Gadang Barubah - Signature Nasi Padang & Masakan Minang",
    description: "Lihat menu signature Gadang Barubah: rendang, ayam pop, gulai, nasi tumpeng, dan menu digital lengkap dengan harga terbaru.",
    keywords: "menu gadang barubah, menu nasi padang, rendang, ayam pop, menu digital padang",
    path: "/menu",
  }),

  whatsOn: createSEOConfig({
    title: "What's On - Berita & Artikel Gadang Barubah",
    description: "Update terbaru, tips kuliner, dan artikel seputar Gadang Barubah Indonesia — catering, reservasi, dan outlet.",
    keywords: "berita gadang barubah, artikel padang, what's on gadang barubah",
    path: "/whats-on",
  }),

  faq: createSEOConfig({
    title: "FAQ - Pertanyaan Umum Gadang Barubah",
    description: "Jawaban pertanyaan umum seputar jam operasional, delivery, reservasi meja, dan catering Gadang Barubah.",
    keywords: "faq gadang barubah, reservasi meja, jam buka gadang barubah",
    path: "/faq",
  }),

  reservation: createSEOConfig({
    title: "Reservasi Meja - Gadang Barubah Cikarang & Bintaro",
    description: "Pesan meja reguler atau VIP room di Gadang Barubah. Isi form reservasi online dan tim kami konfirmasi via WhatsApp.",
    keywords: "reservasi gadang barubah, booking meja padang, vip room cikarang, reservasi restoran, reservasi bintaro",
    path: "/reservasi",
  }),

  career: createSEOConfig({
    title: "Karir - Bergabung dengan Gadang Barubah",
    description: "Lowongan dan peluang karir di Gadang Barubah Indonesia. Kirim lamaran ke tim Public Relation kami.",
    keywords: "karir gadang barubah, lowongan kerja restoran padang, career gadang barubah",
    path: "/career",
  }),

  terms: createSEOConfig({
    title: "Terms and Conditions - Gadang Barubah Indonesia",
    description: "Syarat dan ketentuan penggunaan website dan layanan reservasi Gadang Barubah Indonesia.",
    path: "/terms",
    noIndex: true,
  }),

  privacy: createSEOConfig({
    title: "Privacy Policy - Gadang Barubah Indonesia",
    description: "Kebijakan privasi Gadang Barubah Indonesia terkait data reservasi dan penggunaan website.",
    path: "/privacy",
    noIndex: true,
  }),
};

export function getSEOConfigByPath(path: string) {
  // Normalize path: remove trailing slash, convert to lowercase
  const normalizedPath = path.toLowerCase().replace(/\/$/, '') || '/';
  
  // Route mapping logic
  if (normalizedPath === '/') return pageSEOConfigs.home;
  if (normalizedPath === '/about') return pageSEOConfigs.about;
  if (normalizedPath === '/menu') return pageSEOConfigs.menu;
  if (normalizedPath === '/whats-on' || normalizedPath.startsWith('/whats-on/')) return pageSEOConfigs.whatsOn;
  if (normalizedPath === '/faq') return pageSEOConfigs.faq;
  if (normalizedPath === '/terms') return pageSEOConfigs.terms;
  if (normalizedPath === '/privacy') return pageSEOConfigs.privacy;
  if (normalizedPath === '/catering') return pageSEOConfigs.catering;
  if (normalizedPath === '/kemitraan') return pageSEOConfigs.kemitraan;
  if (normalizedPath === '/reservasi') return pageSEOConfigs.reservation;
  if (normalizedPath === '/career') return pageSEOConfigs.career;
  if (normalizedPath === '/uni') return pageSEOConfigs.services;
  if (normalizedPath === '/services/outlet') return pageSEOConfigs.outlet;
  if (normalizedPath === '/services/delivery') return pageSEOConfigs.delivery;
  if (normalizedPath === '/services/partnership') return pageSEOConfigs.kemitraan;
  if (normalizedPath === '/services/catering') return pageSEOConfigs.catering;
  
  // Default fallback
  return pageSEOConfigs.notFound;
}

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

/** Tag untuk HTML awal. `data-rh` membuat react-helmet-async menggantinya, bukan menggandakannya. */
export function generateSEOTags(seo: ReturnType<typeof createSEOConfig>) {
  const robots = seo.noIndex
    ? "noindex, nofollow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
  const name = (key: string, value: string) =>
    `<meta data-rh="true" name="${key}" content="${escapeHtml(value)}" />`;
  const property = (key: string, value: string) =>
    `<meta data-rh="true" property="${key}" content="${escapeHtml(value)}" />`;

  return {
    title: `<title>${escapeHtml(seo.title)}</title>`,
    meta: [
      name("description", seo.description),
      name("keywords", seo.keywords),
      name("robots", robots),
      name("google-site-verification", "Hj02LNi5KT_Oe-sk6tap41PMAU-bGPe77yPcdNs0pBc"),
      property("og:title", seo.ogTitle),
      property("og:description", seo.ogDescription),
      property("og:url", seo.ogUrl),
      property("og:type", seo.ogType),
      property("og:site_name", seo.ogSiteName),
      property("og:image", seo.image),
      ...(seo.hasDefaultImage
        ? [property("og:image:width", "1200"), property("og:image:height", "630")]
        : []),
      property("og:locale", "id_ID"),
      name("twitter:card", "summary_large_image"),
      name("twitter:title", seo.twitterTitle),
      name("twitter:description", seo.twitterDescription),
      name("twitter:image", seo.image),
    ].join("\n    "),
    link: `<link data-rh="true" rel="canonical" href="${escapeHtml(seo.canonical)}" />`,
  };
}
