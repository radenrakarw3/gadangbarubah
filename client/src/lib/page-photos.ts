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
} satisfies Partial<Record<SiteMediaKey, string>>;

export type PagePhotoKey = keyof typeof DEFAULT_PHOTOS;

export function usePagePhotos() {
  const { data } = useSiteMediaMap();
  return (key: PagePhotoKey) => mediaUrl(data?.data, key, DEFAULT_PHOTOS[key]);
}
