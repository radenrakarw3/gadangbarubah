/**
 * Foto yang bisa diganti dari admin. `size` adalah ukuran file yang diminta ke tim marketing;
 * perbandingannya sama dengan tempat tampilnya, jadi foto dengan ukuran itu tidak terpotong.
 */
type MediaSlot = {
  key: string;
  group: "Beranda" | "Halaman" | "Layanan katering";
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
  { key: "page.menu", group: "Halaman", label: "Menu", width: 1600, height: 1200 },
  { key: "page.about", group: "Halaman", label: "Tentang Kami", width: 1600, height: 1200 },
  { key: "page.outlet", group: "Halaman", label: "Lokasi outlet", width: 1600, height: 1200 },
  { key: "page.reservasi", group: "Halaman", label: "Reservasi", width: 1600, height: 1200 },
  { key: "page.catering", group: "Halaman", label: "Katering", width: 1600, height: 1200 },
  { key: "page.kemitraan", group: "Halaman", label: "Kemitraan", width: 1600, height: 1200 },
  { key: "page.delivery", group: "Halaman", label: "Delivery", width: 1600, height: 1200 },
  { key: "page.kabar", group: "Halaman", label: "Kabar Terkini", width: 1600, height: 1200 },
  { key: "page.karir", group: "Halaman", label: "Karir", width: 1600, height: 1200 },
  { key: "page.layanan", group: "Halaman", label: "Semua layanan", width: 1600, height: 1200 },
  { key: "service.mealbox", group: "Layanan katering", label: "Mealbox (Saji Gadang)", width: 1200, height: 1200, note: "Objek utama di tengah. Di beranda versi komputer, sisi kiri dan kanan ikut terpotong." },
  { key: "service.buffet", group: "Layanan katering", label: "Buffet", width: 1200, height: 1200, note: "Objek utama di tengah. Di beranda versi komputer, sisi kiri dan kanan ikut terpotong." },
  { key: "service.snackbox", group: "Layanan katering", label: "Snack", width: 1200, height: 1200, note: "Objek utama di tengah. Di beranda versi komputer, sisi kiri dan kanan ikut terpotong." },
  { key: "service.rental-room", group: "Layanan katering", label: "Frozen Food", width: 1200, height: 1200, note: "Objek utama di tengah. Di beranda versi komputer, sisi kiri dan kanan ikut terpotong." },
  { key: "service.stall", group: "Layanan katering", label: "Stall", width: 1200, height: 1200, note: "Objek utama di tengah. Di beranda versi komputer, sisi kiri dan kanan ikut terpotong." },
  { key: "service.home-delivery", group: "Layanan katering", label: "Home Delivery", width: 1200, height: 1200, note: "Objek utama di tengah. Di beranda versi komputer, sisi kiri dan kanan ikut terpotong." },
] as const satisfies readonly MediaSlot[];

export type SiteMediaKey = (typeof SITE_MEDIA_CATALOG)[number]["key"];

export function isSiteMediaKey(value: string): value is SiteMediaKey {
  return SITE_MEDIA_CATALOG.some((item) => item.key === value);
}
