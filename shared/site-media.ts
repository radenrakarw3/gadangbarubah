/**
 * Foto yang bisa diganti dari admin. `size` adalah ukuran file yang diminta ke tim marketing;
 * perbandingannya sama dengan tempat tampilnya, jadi foto dengan ukuran itu tidak terpotong.
 */
type MediaSlot = {
  key: string;
  group:
    | "Beranda"
    | "Foto atas tiap halaman"
    | "Layanan katering"
    | "Paket dan info katering"
    | "Tentang Kami"
    | "Lokasi outlet"
    | "Galeri outlet Cikarang (beranda)"
    | "Galeri outlet Bintaro (beranda)"
    | "Suasana outlet"
    | "Kemitraan";
  label: string;
  width: number;
  height: number;
  note?: string;
};

export const SITE_MEDIA_CATALOG = [
  { key: "hero.main", group: "Beranda", label: "Foto pembuka beranda", width: 2560, height: 1440, note: "Di HP yang tampil hanya sepertiga bagian tengah, jadi taruh objek utama di tengah." },
  { key: "outlet.cikarang.cover", group: "Beranda", label: "Outlet Cikarang", width: 1080, height: 1920 },
  { key: "outlet.bintaro.cover", group: "Beranda", label: "Outlet Bintaro", width: 1080, height: 1920 },
  { key: "outlet.puri-indah.cover", group: "Beranda", label: "Outlet Puri Indah (segera hadir)", width: 1080, height: 1920 },
  { key: "outlet.fourth.cover", group: "Beranda", label: "Outlet ke-4 (segera hadir)", width: 1080, height: 1920 },
  { key: "home.about", group: "Beranda", label: "Foto di samping cerita Gadang Barubah", width: 1600, height: 1400, note: "Di HP bagian atas dan bawah ikut terpotong." },
  { key: "page.menu", group: "Foto atas tiap halaman", label: "Menu", width: 1600, height: 1200 },
  { key: "page.about", group: "Foto atas tiap halaman", label: "Tentang Kami", width: 1600, height: 1200 },
  { key: "page.outlet", group: "Foto atas tiap halaman", label: "Lokasi outlet", width: 1600, height: 1200 },
  { key: "page.reservasi", group: "Foto atas tiap halaman", label: "Reservasi", width: 1600, height: 1200 },
  { key: "page.catering", group: "Foto atas tiap halaman", label: "Katering", width: 1600, height: 1200 },
  { key: "page.kemitraan", group: "Foto atas tiap halaman", label: "Kemitraan", width: 1600, height: 1200 },
  { key: "page.delivery", group: "Foto atas tiap halaman", label: "Delivery", width: 1600, height: 1200 },
  { key: "page.kabar", group: "Foto atas tiap halaman", label: "Kabar Terkini", width: 1600, height: 1200 },
  { key: "page.karir", group: "Foto atas tiap halaman", label: "Karir", width: 1600, height: 1200 },
  { key: "page.layanan", group: "Foto atas tiap halaman", label: "Semua layanan", width: 1600, height: 1200 },
  { key: "page.faq", group: "Foto atas tiap halaman", label: "FAQ", width: 1600, height: 1200 },
  { key: "service.mealbox", group: "Layanan katering", label: "Mealbox (Saji Gadang)", width: 1200, height: 1200, note: "Objek utama di tengah. Di beranda versi komputer, sisi kiri dan kanan ikut terpotong." },
  { key: "service.buffet", group: "Layanan katering", label: "Buffet", width: 1200, height: 1200, note: "Objek utama di tengah. Di beranda versi komputer, sisi kiri dan kanan ikut terpotong." },
  { key: "service.snackbox", group: "Layanan katering", label: "Snack", width: 1200, height: 1200, note: "Objek utama di tengah. Di beranda versi komputer, sisi kiri dan kanan ikut terpotong." },
  { key: "service.rental-room", group: "Layanan katering", label: "Frozen Food", width: 1200, height: 1200, note: "Objek utama di tengah. Di beranda versi komputer, sisi kiri dan kanan ikut terpotong." },
  { key: "service.stall", group: "Layanan katering", label: "Stall", width: 1200, height: 1200, note: "Objek utama di tengah. Di beranda versi komputer, sisi kiri dan kanan ikut terpotong." },
  { key: "service.home-delivery", group: "Layanan katering", label: "Home Delivery", width: 1200, height: 1200, note: "Objek utama di tengah. Di beranda versi komputer, sisi kiri dan kanan ikut terpotong." },
  { key: "catering.package.1", group: "Paket dan info katering", label: "Paket Pernikahan", width: 1600, height: 1000 },
  { key: "catering.package.2", group: "Paket dan info katering", label: "Paket Corporate", width: 1600, height: 1000 },
  { key: "catering.package.3", group: "Paket dan info katering", label: "Paket Arisan/Gathering", width: 1600, height: 1000 },
  { key: "catering.why", group: "Paket dan info katering", label: "Mengapa pilih catering kami", width: 1200, height: 1500, note: "Di HP bagian atas dan bawah ikut terpotong." },
  { key: "about.story", group: "Tentang Kami", label: "Cerita Kami", width: 1200, height: 1500 },
  { key: "about.philosophy", group: "Tentang Kami", label: "Filosofi Kami", width: 1600, height: 1200 },
  { key: "about.table.1", group: "Tentang Kami", label: "Di Meja Kami, foto kiri", width: 1000, height: 1500 },
  { key: "about.table.2", group: "Tentang Kami", label: "Di Meja Kami, foto kanan", width: 1000, height: 1500 },
  { key: "outlet.cikarang.photo", group: "Lokasi outlet", label: "Kartu Cikarang", width: 1500, height: 1000, note: "Tampil juga di halaman Tentang Kami." },
  { key: "outlet.bintaro.photo", group: "Lokasi outlet", label: "Kartu Bintaro", width: 1500, height: 1000, note: "Tampil juga di halaman Tentang Kami." },
  { key: "outlet.vip", group: "Lokasi outlet", label: "VIP Private Room", width: 1500, height: 1000 },
  { key: "reservasi.side", group: "Lokasi outlet", label: "Di samping form reservasi", width: 1200, height: 1500, note: "Hanya tampil di komputer." },
  { key: "outlet.cikarang.gallery.2", group: "Galeri outlet Cikarang (beranda)", label: "Foto 2", width: 1920, height: 1080, note: "Di HP yang tampil hanya bagian tengah, jadi taruh objek utama di tengah." },
  { key: "outlet.cikarang.gallery.3", group: "Galeri outlet Cikarang (beranda)", label: "Foto 3", width: 1920, height: 1080, note: "Di HP yang tampil hanya bagian tengah, jadi taruh objek utama di tengah." },
  { key: "outlet.cikarang.gallery.4", group: "Galeri outlet Cikarang (beranda)", label: "Foto 4", width: 1920, height: 1080, note: "Di HP yang tampil hanya bagian tengah, jadi taruh objek utama di tengah." },
  { key: "outlet.bintaro.gallery.2", group: "Galeri outlet Bintaro (beranda)", label: "Foto 2", width: 1920, height: 1080, note: "Di HP yang tampil hanya bagian tengah, jadi taruh objek utama di tengah." },
  { key: "outlet.bintaro.gallery.3", group: "Galeri outlet Bintaro (beranda)", label: "Foto 3", width: 1920, height: 1080, note: "Di HP yang tampil hanya bagian tengah, jadi taruh objek utama di tengah." },
  { key: "outlet.bintaro.gallery.4", group: "Galeri outlet Bintaro (beranda)", label: "Foto 4", width: 1920, height: 1080, note: "Di HP yang tampil hanya bagian tengah, jadi taruh objek utama di tengah." },
  { key: "outlet.bintaro.gallery.5", group: "Galeri outlet Bintaro (beranda)", label: "Foto 5", width: 1920, height: 1080, note: "Di HP yang tampil hanya bagian tengah, jadi taruh objek utama di tengah." },
  { key: "outlet.bintaro.gallery.6", group: "Galeri outlet Bintaro (beranda)", label: "Foto 6", width: 1920, height: 1080, note: "Di HP yang tampil hanya bagian tengah, jadi taruh objek utama di tengah." },
  { key: "outlet.atmosphere.1", group: "Suasana outlet", label: "Foto 1: Eksterior Modern", width: 1500, height: 1000 },
  { key: "outlet.atmosphere.2", group: "Suasana outlet", label: "Foto 2: Interior Berkelas", width: 1500, height: 1000 },
  { key: "outlet.atmosphere.3", group: "Suasana outlet", label: "Foto 3: VIP Private Room", width: 1500, height: 1000 },
  { key: "outlet.atmosphere.4", group: "Suasana outlet", label: "Foto 4: Suasana Bersantap", width: 1500, height: 1000 },
  { key: "outlet.atmosphere.5", group: "Suasana outlet", label: "Foto 5: Pelayanan Prima", width: 1500, height: 1000 },
  { key: "outlet.atmosphere.6", group: "Suasana outlet", label: "Foto 6: Menu Berkualitas", width: 1500, height: 1000 },
  { key: "outlet.atmosphere.7", group: "Suasana outlet", label: "Foto 7: Family Dining", width: 1500, height: 1000 },
  { key: "outlet.atmosphere.8", group: "Suasana outlet", label: "Foto 8: Elegant Atmosphere", width: 1500, height: 1000 },
  { key: "outlet.atmosphere.9", group: "Suasana outlet", label: "Foto 9: Booth Seating", width: 1500, height: 1000 },
  { key: "outlet.atmosphere.10", group: "Suasana outlet", label: "Foto 10: Lokasi Strategis", width: 1500, height: 1000 },
  { key: "outlet.atmosphere.11", group: "Suasana outlet", label: "Foto 11: Buffet Counter", width: 1500, height: 1000 },
  { key: "kemitraan.gallery.corp", group: "Kemitraan", label: "Suasana & hidangan, foto 1", width: 1500, height: 1000 },
  { key: "kemitraan.gallery.wedding", group: "Kemitraan", label: "Suasana & hidangan, foto 2", width: 1500, height: 1000 },
  { key: "kemitraan.gallery.festival", group: "Kemitraan", label: "Suasana & hidangan, foto 3", width: 1500, height: 1000 },
  { key: "kemitraan.gallery.gathering", group: "Kemitraan", label: "Suasana & hidangan, foto 4", width: 1500, height: 1000 },
  { key: "kemitraan.gallery.private", group: "Kemitraan", label: "Suasana & hidangan, foto 5", width: 1500, height: 1000 },
  { key: "kemitraan.gallery.outdoor", group: "Kemitraan", label: "Suasana & hidangan, foto 6", width: 1500, height: 1000 },
  { key: "kemitraan.why", group: "Kemitraan", label: "Mengapa bermitra", width: 1600, height: 1200 },
  { key: "kemitraan.form", group: "Kemitraan", label: "Di samping form kemitraan", width: 1200, height: 1600, note: "Di HP bagian atas dan bawah ikut terpotong." },
] as const satisfies readonly MediaSlot[];

export type SiteMediaKey = (typeof SITE_MEDIA_CATALOG)[number]["key"];

export function isSiteMediaKey(value: string): value is SiteMediaKey {
  return SITE_MEDIA_CATALOG.some((item) => item.key === value);
}
