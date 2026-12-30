# Panduan desain Gadang Barubah

Semua halaman memakai bagian yang sama. Pakai komponen di bawah, jangan membuat versi baru.

## Logo
- Selalu lewat `BrandLogo`: mahkota dengan tulisan Gadang Barubah di bawahnya. Jangan memakai mahkota saja.
- Tinggi minimal 56px supaya tulisannya terbaca. Pengecualian: ikon kecil di tab browser (`favicon.png`).
- Jangan mengubah warna, memiringkan, atau memberi bayangan pada logo.

## Warna (`tailwind.config.ts`)
| Nama | Kode | Dipakai untuk |
|---|---|---|
| `brand` | #590000 | judul, tombol utama |
| `brand-dark` | #300505 | header, footer, bagian gelap |
| `brand-orange` | #F47C20 | garis bawah judul, ikon, link di latar gelap |
| `brand-copper` | #C46828 | aksen kecil |
| `brand-cream` | #FFEEDD | tombol di latar gelap |
| `brand-sand` | #F5EBE6 | latar bagian selang-seling |

Jangan menulis kode hex langsung di komponen.

## Huruf
- `font-serif` (Cormorant Garamond) untuk judul, `font-sans` (Inter) untuk teks lain.
- Kedua font disimpan di website sendiri (paket `@fontsource`), bukan Google Fonts.
- Isian form minimal 16px di HP supaya iPhone tidak zoom sendiri.

## Komponen
- `PageHero`: kepala setiap halaman dalam, dengan foto atau motif songket.
- `SectionHeading`: judul bagian. `tone="dark"` untuk latar marun.
- `.btn-brand` di latar terang, `.btn-brand-light` di latar gelap. Tinggi minimal 44px.
- `.songket`: motif latar untuk bagian marun. Isi di dalamnya diberi `relative`.
- `PublicPageLayout`: header dan footer semua halaman publik.

## Foto
- Makanan, outlet, dan orang: hanya foto asli dari klien.
- Gambar AI hanya untuk hiasan seperti motif, tidak untuk menu atau tempat.

## Teks
- Teks halaman diambil dari `shared/site-texts` supaya bisa diubah lewat admin.
