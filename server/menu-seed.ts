import { storage } from "./storage";

/** Foto menu awal ikut dalam build (public/menu-seed), jadi tidak hilang saat redeploy. */
const PHOTO = {
  rendang: "/menu-seed/rendang.webp",
  hidangan: "/menu-seed/hidangan.webp",
  hotplate: "/menu-seed/hotplate.webp",
  minuman: "/menu-seed/minuman.webp",
  /** Belum ada foto yang sesuai: kartu tampil tanpa foto sampai admin mengunggahnya. */
  kosong: "/uploads/menu/belum-ada-foto",
} as const;

export async function seedMenuIfEmpty(): Promise<void> {
  try {
    const existing = await storage.getMenuCategories();
    if (existing.length > 0) return;


    const andalan = await storage.createMenuCategory({
      nameId: "Menu Andalan",
      nameEn: "Signature Dishes",
      slug: "menu-andalan",
      sortOrder: 0,
      isActive: true,
    });

    const minuman = await storage.createMenuCategory({
      nameId: "Minuman",
      nameEn: "Beverages",
      slug: "minuman",
      sortOrder: 1,
      isActive: true,
    });

    const paket = await storage.createMenuCategory({
      nameId: "Paket",
      nameEn: "Packages",
      slug: "paket",
      sortOrder: 2,
      isActive: true,
    });

    const items = [
      {
        categoryId: andalan.id,
        nameId: "Tunjang Hotplate",
        nameEn: "Tunjang Hotplate",
        descriptionId: "Tunjang sapi empuk disajikan di hotplate dengan bumbu khas Minang.",
        descriptionEn: "Tender beef shank served on a hotplate with signature Minang spices.",
        imagePath: PHOTO.hotplate,
        tag: "Andalan",
        isFeatured: true,
        sortOrder: 0,
      },
      {
        categoryId: andalan.id,
        nameId: "Dendeng Bakar",
        nameEn: "Grilled Dendeng",
        descriptionId: "Dendeng sapi bakar renyah dengan cita rasa gurih khas Padang.",
        descriptionEn: "Crispy grilled beef dendeng with classic Padang flavor.",
        imagePath: PHOTO.hidangan,
        tag: "Andalan",
        isFeatured: true,
        sortOrder: 1,
      },
      {
        categoryId: andalan.id,
        nameId: "Rendang Daging",
        nameEn: "Beef Rendang",
        descriptionId: "Daging empuk dengan bumbu rempah khas Minang, dimasak hingga meresap sempurna.",
        descriptionEn: "Tender beef slow-cooked in rich Minang spices until perfectly absorbed.",
        imagePath: PHOTO.rendang,
        tag: "Terlaris",
        isFeatured: true,
        sortOrder: 2,
      },
      {
        categoryId: andalan.id,
        nameId: "Ayam Pop",
        nameEn: "Ayam Pop",
        descriptionId: "Ayam kampung lembut dengan kuah kaldu bening khas Padang.",
        descriptionEn: "Soft free-range chicken with clear Padang-style broth.",
        imagePath: PHOTO.kosong,
        tag: "Andalan",
        isFeatured: false,
        sortOrder: 3,
      },
      {
        categoryId: andalan.id,
        nameId: "Gulai Kambing",
        nameEn: "Goat Gulai",
        descriptionId: "Gulai kambing beraroma rempah, cocok untuk pecinta cita rasa kuat.",
        descriptionEn: "Aromatic goat gulai for lovers of bold Minang flavors.",
        imagePath: PHOTO.kosong,
        tag: "Favorit",
        isFeatured: false,
        sortOrder: 4,
      },
      {
        categoryId: andalan.id,
        nameId: "Dendeng Balado",
        nameEn: "Dendeng Balado",
        descriptionId: "Dendeng renyah dengan sambal balado pedas gurih.",
        descriptionEn: "Crispy dendeng with spicy and savory balado sambal.",
        imagePath: PHOTO.kosong,
        tag: "Andalan",
        isFeatured: false,
        sortOrder: 5,
      },
      {
        categoryId: minuman.id,
        nameId: "Es Tebak",
        nameEn: "Es Tebak",
        descriptionId: "Es khas Minang dengan tebak yang kenyal, manis dan segar.",
        descriptionEn: "A sweet, refreshing Minang iced dessert with chewy tebak.",
        imagePath: PHOTO.minuman,
        tag: "Favorit",
        isFeatured: true,
        sortOrder: 0,
      },
      {
        categoryId: paket.id,
        nameId: "Nasi Tumpeng",
        nameEn: "Nasi Tumpeng",
        descriptionId: "Paket lengkap 10–15 porsi untuk acara spesial keluarga dan kantor.",
        descriptionEn: "Complete package for 10–15 servings, ideal for family and office events.",
        imagePath: PHOTO.kosong,
        tag: "Katering",
        isFeatured: false,
        sortOrder: 0,
      },
      {
        categoryId: paket.id,
        nameId: "Menu Saji Gadang",
        nameEn: "Saji Gadang Menu",
        descriptionId: "Paket praktis siap saji untuk dibawa pulang atau acara kecil.",
        descriptionEn: "Ready-to-serve package for takeaway or small gatherings.",
        imagePath: PHOTO.kosong,
        tag: "Bawa Pulang",
        isFeatured: false,
        sortOrder: 1,
      },
    ];

    for (const item of items) {
      await storage.createMenuItem(
        {
          categoryId: item.categoryId,
          nameId: item.nameId,
          nameEn: item.nameEn,
          descriptionId: item.descriptionId,
          descriptionEn: item.descriptionEn,
          tag: item.tag,
          isFeatured: item.isFeatured,
          isActive: true,
          sortOrder: item.sortOrder,
        },
        item.imagePath,
      );
    }

    console.log("Menu seed: data awal berhasil ditambahkan");
  } catch (error) {
    console.error("Menu seed error:", error);
  }
}
