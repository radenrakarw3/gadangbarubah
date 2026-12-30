/** Tipe layanan catering — dipakai form, API, dan notifikasi */
export const CATERING_INQUIRY_TYPES = [
  "saji-gadang",
  "snack-box",
  "buffet",
  "stall",
  "rental-room",
  "home-delivery",
  "tumpeng",
] as const;

export type CateringInquiryType = (typeof CATERING_INQUIRY_TYPES)[number];

export const CATERING_INQUIRY_TYPE_LABELS: Record<CateringInquiryType, string> = {
  "saji-gadang": "Mealbox (Saji Gadang)",
  "snack-box": "Snacks",
  buffet: "Buffet",
  stall: "Stall",
  "rental-room": "Frozen Food",
  "home-delivery": "Home Delivery Service",
  tumpeng: "Nasi Tumpeng",
};

/** Asal form: "acara" = form beranda/katering, "kemitraan" = halaman /kemitraan */
export const CATERING_INQUIRY_SOURCES = ["acara", "kemitraan"] as const;
export type CateringInquirySource = (typeof CATERING_INQUIRY_SOURCES)[number];

export const CATERING_INQUIRY_STATUSES = ["pending", "contacted", "closed"] as const;
export type CateringInquiryStatus = (typeof CATERING_INQUIRY_STATUSES)[number];

export type CateringInquiryMessageInput = {
  nama: string;
  noWhatsApp: string;
  tanggalEvent: string;
  eventDetail: string;
  lokasiEvent: string;
  tipeLayanan: CateringInquiryType;
  pax: number;
};

export function cateringTypeLabel(tipe: CateringInquiryType | string): string {
  return CATERING_INQUIRY_TYPE_LABELS[tipe as CateringInquiryType] ?? tipe;
}

/** Sapaan WhatsApp siap kirim untuk calon pelanggan katering. */
export function buildCateringFollowUpMessage(inquiry: {
  nama: string;
  tipeLayanan: string;
  tanggalEvent: string;
  pax: number;
}): string {
  return (
    `Halo ${inquiry.nama}, terima kasih sudah menghubungi *Gadang Barubah*.\n\n` +
    `Kami sudah menerima permintaan ${cateringTypeLabel(inquiry.tipeLayanan)} untuk ` +
    `${inquiry.pax} orang pada ${inquiry.tanggalEvent}. Boleh kami bantu detail menu dan penawarannya?`
  );
}
