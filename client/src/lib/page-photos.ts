import type { SiteMediaKey } from "@shared/site-media";
import { mediaUrl, useSiteMediaMap } from "@/lib/site-media";
import about from "@assets/about-interior_1781246285353.jpg";
import menu from "@assets/DSC07140_1758564407964.jpg";
import bendi from "@assets/ukiran/bendi.webp";
import facade from "@assets/hero-facade_1781246285353.webp";
import communalTable from "@assets/DSC03214_1758567860387.jpg";
import rendangBox from "@assets/DSC02799_1758569186868.jpg";
import bintaroBar from "@assets/outlet-bintaro-3_1781246285353.jpg";
import bintaroHall from "@assets/outlet-bintaro-4_1781246285353.jpg";
import cikarangBar from "@assets/DSC03165_1758566711557.jpg";
import family from "@assets/DSC05515_1758567860387.jpg";
import waiter from "@assets/DSC04478_1758567860387.jpg";
import buffet from "@assets/catering-buffet_1781246285353.jpg";
import mealbox from "@assets/Nasi Box_1758628102653.jpg";
import snack from "@assets/DSC07168_1758564588951.jpg";
import stall from "@assets/DSC05600_1758565473997.jpg";
import homeDelivery from "@assets/DSC07153_1758564588952.jpg";
import randang from "@assets/ukiran/randang.webp";
import manatiang from "@assets/ukiran/manatiang-piriang.webp";
import lapau from "@assets/ukiran/lapau.webp";
import tumpeng from "@assets/ukiran/nasi-tumpeng.webp";
import nasiBox from "@assets/ukiran/nasi-box.webp";
import gulai from "@assets/ukiran/gulai-kambing.webp";
import waiterTable from "@assets/DSC02371_1758564588950.jpg";
import tableDrinks from "@assets/DSC02436_1758564588903.jpg";
import cikarangFront from "@assets/DSC07220_1758567803910.jpg";
import bintaro1 from "@assets/outlet-bintaro-1_1781246285353.jpg";
import vipRoom from "@assets/DSC03262_1758567860387.jpg";
import poster from "@assets/DSC03147_1758567860387.jpg";
import menuBook from "@assets/DSC03155_1758567860387.jpg";
import booth from "@assets/DSC03081_1758567885552.jpg";
import street from "@assets/DSC03078_1758567885565.jpg";
import counter from "@assets/DSC03388_1758567885565.jpg";
import corporate from "@assets/DSC07220_1758565473982.jpg";
import cikarangGallery2 from "@assets/outlet-cikarang-2_1781246285353.jpg";
import cikarangGallery3 from "@assets/outlet-cikarang-3_1781246285353.jpg";
import cikarangGallery4 from "@assets/outlet-cikarang-4_1781246285353.jpg";
import bintaroGallery2 from "@assets/outlet-bintaro-2_1781246285353.jpg";
import bintaroGallery3 from "@assets/outlet-bintaro-3_1781246285353.jpg";
import bintaroGallery4 from "@assets/outlet-bintaro-4_1781246285353.jpg";
import bintaroGallery5 from "@assets/outlet-bintaro-5_1781246285353.jpg";
import bintaroGallery6 from "@assets/outlet-bintaro-6_1781246285353.jpg";

/** Foto bawaan. Admin bisa menggantinya lewat "Foto website" dengan kunci yang sama. */
const DEFAULT_PHOTOS = {
  "page.about": about,
  "page.menu": menu,
  "page.kemitraan": facade,
  "page.catering": communalTable,
  "page.delivery": bendi,
  "page.outlet": bintaroBar,
  "page.reservasi": bintaroHall,
  "page.layanan": cikarangBar,
  "page.kabar": family,
  "page.karir": waiter,
  "service.mealbox": mealbox,
  "service.buffet": buffet,
  "service.snackbox": snack,
  "service.rental-room": rendangBox,
  "service.stall": stall,
  "service.home-delivery": homeDelivery,
  "home.about": about,
  "page.faq": lapau,
  "about.story": snack,
  "about.philosophy": randang,
  "about.table.1": waiterTable,
  "about.table.2": tableDrinks,
  "outlet.cikarang.photo": cikarangFront,
  "outlet.bintaro.photo": bintaro1,
  "outlet.vip": vipRoom,
  "reservasi.side": manatiang,
  "catering.package.1": tumpeng,
  "catering.package.2": nasiBox,
  "catering.package.3": gulai,
  "catering.why": buffet,
  "kemitraan.why": manatiang,
  "kemitraan.form": buffet,
  "kemitraan.gallery.corp": corporate,
  "kemitraan.gallery.wedding": booth,
  "kemitraan.gallery.festival": menu,
  "kemitraan.gallery.gathering": counter,
  "kemitraan.gallery.private": cikarangBar,
  "kemitraan.gallery.outdoor": snack,
  "outlet.cikarang.gallery.2": cikarangGallery2,
  "outlet.cikarang.gallery.3": cikarangGallery3,
  "outlet.cikarang.gallery.4": cikarangGallery4,
  "outlet.bintaro.gallery.2": bintaroGallery2,
  "outlet.bintaro.gallery.3": bintaroGallery3,
  "outlet.bintaro.gallery.4": bintaroGallery4,
  "outlet.bintaro.gallery.5": bintaroGallery5,
  "outlet.bintaro.gallery.6": bintaroGallery6,
  "outlet.atmosphere.1": cikarangFront,
  "outlet.atmosphere.2": cikarangBar,
  "outlet.atmosphere.3": poster,
  "outlet.atmosphere.4": family,
  "outlet.atmosphere.5": waiter,
  "outlet.atmosphere.6": menuBook,
  "outlet.atmosphere.7": communalTable,
  "outlet.atmosphere.8": vipRoom,
  "outlet.atmosphere.9": booth,
  "outlet.atmosphere.10": street,
  "outlet.atmosphere.11": counter,
} satisfies Partial<Record<SiteMediaKey, string>>;

export type PagePhotoKey = keyof typeof DEFAULT_PHOTOS;

export function usePagePhotos() {
  const { data } = useSiteMediaMap();
  return (key: PagePhotoKey) => mediaUrl(data?.data, key, DEFAULT_PHOTOS[key]);
}
