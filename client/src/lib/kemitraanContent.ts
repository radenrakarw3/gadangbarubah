/** Konten halaman /kemitraan — hub kemitraan operasional B2B. Teks: shared/site-texts/kemitraan.ts */

import { FROZEN_FOOD_LINKTREE } from "@/lib/siteContent";

/** Urutan galeri. Fotonya diatur dari admin (kunci `kemitraan.gallery.*`). */
export const KEMITRAAN_GALLERY = ["corp", "wedding", "festival", "gathering", "private", "outdoor"] as const;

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
