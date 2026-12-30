# Panduan desain Gadang Barubah

Bahannya diambil dari restorannya: foto asli, marun dan oranye seragam, poster cukil kayu di dinding.
Yang harus terlihat adalah makanan dan tempatnya, bukan hiasan website.

## Jangan dipakai
- Foto palsu buatan AI untuk makanan, orang, atau tempat. Gambar baru hanya boleh bergaya cukil kayu (lihat Ukiran).
- Deretan kartu kotak dengan ikon di atas judul.
- Garis pendek di bawah judul, tulisan kecil huruf besar di atas judul, nomor 01/02/03 sebagai hiasan.
- Angka besar untuk pamer ("500+", "24 jam") kecuali klien memberi datanya.
- Lapisan gelap di atas foto, bayangan kartu, sudut sangat bulat, panah di ujung tombol.

## Logo
- Selalu lewat `BrandLogo`: mahkota dengan tulisan Gadang Barubah. Tinggi minimal 56px.
- Pengecualian: ikon kecil di tab browser.

## Warna
`brand` #590000 untuk judul dan tombol, `brand-dark` #300505 untuk header, pembuka halaman, dan footer.
`brand-orange` #F47C20 hanya untuk garis bawah link. Latar isi putih, selang-seling dengan `brand-sand` #F4F2F1.
`#F7E7CF` (krem tinta) untuk tombol di latar gelap.

## Huruf
- `font-serif` = Marcellus, bentuknya dekat dengan tulisan di logo. Hanya satu ketebalan, jangan ditebalkan.
- `font-sans` = Hanken Grotesk untuk teks lain. Isian form minimal 16px di HP.

## Susunan
- `PageHero`: judul kiri, foto 4:3 utuh di kanan (di HP foto di bawah judul).
- `SectionHeading` rata kiri. `.page-body` untuk lebar dan jarak isi halaman.
- Hal sejenis ditulis sebagai daftar bergaris atau foto dengan keterangan di bawahnya.
- `.btn-brand`, `.btn-brand-light`, `.btn-outline`, `.btn-outline-light`, `.text-link`.

## Bentuk etiket
Tombol, kartu, dan foto memakai satu bentuk: sudut melengkung ke dalam dengan garis ganda, seperti label kemasan jadul.
Kelasnya `.btn-*`, `.etiket`, `.etiket-marun`, `.foto-etiket`. Kartu hanya untuk paket, form, dan kontak.

## Ukiran
Gambar cukil kayu di `attached_assets/ukiran`, mengikuti poster di dinding outlet Cikarang.
Tiga tinta: marun #300505, oranye #F47C20, krem #F7E7CF. Dipakai kalau belum ada foto asli, dan arak-arakan di atas footer.
Bangunan, pakaian, dan alat harus benar secara Minang: gonjong, tingkuluak, dulang, bendi, rantang.

## Foto
Hanya foto asli dari klien. Daftar tempat dan ukurannya ada di `shared/site-media.ts` dan tampil di admin > Foto website.

## Admin
Semua halaman memakai `AdminShell`. Pakai kata sehari-hari, tombol minimal 44px, satu tugas per halaman.
Data yang gagal dibuka harus memakai `AdminLoadError`, jangan ditampilkan sebagai kosong.
