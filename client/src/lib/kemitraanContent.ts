/** Konten halaman /kemitraan — hub kemitraan operasional B2B. Teks: shared/site-texts/kemitraan.ts */

import eventCorporateImg from "@assets/DSC07220_1758565473982.jpg";
import eventWeddingImg from "@assets/DSC03081_1758567885552.jpg";
import eventFestivalImg from "@assets/DSC07140_1758564407964.jpg";
import eventGatheringImg from "@assets/DSC03388_1758567885565.jpg";
import eventPrivateImg from "@assets/DSC03165_1758566711557.jpg";
import eventOutdoorImg from "@assets/DSC07168_1758564588951.jpg";
import { FROZEN_FOOD_LINKTREE } from "@/lib/siteContent";

/** Portofolio acara — placeholder foto; ganti dengan aset event kemitraan nyata nanti */
export const KEMITRAAN_GALLERY_FEATURED = { id: "corp", image: eventCorporateImg } as const;

export const KEMITRAAN_GALLERY_ITEMS = [
  { id: "wedding", image: eventWeddingImg },
  { id: "festival", image: eventFestivalImg },
  { id: "gathering", image: eventGatheringImg },
  { id: "private", image: eventPrivateImg },
  { id: "outdoor", image: eventOutdoorImg },
] as const;

export const KEMITRAAN_SERVICES = [
  { id: "buffet", cateringType: "buffet" as const },
  { id: "mealbox", cateringType: "saji-gadang" as const },
  { id: "snackbox", cateringType: "snack-box" as const },
  { id: "stall", cateringType: "stall" as const },
  {
    id: "rental-room",
    cateringType: "rental-room" as const,
    externalHref: FROZEN_FOOD_LINKTREE,
  },
  { id: "home-delivery", cateringType: "home-delivery" as const },
] as const;

export const KEMITRAAN_PROCESS_STEPS = [1, 2, 3, 4] as const;
