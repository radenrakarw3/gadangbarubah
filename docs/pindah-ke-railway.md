# Pindah database ke Postgres Railway

Kode ini memakai driver Postgres biasa, jadi bisa jalan dengan database lama (Neon) maupun Postgres Railway.

1. Pilih paket Railway dan lunasi tagihan. Database baru tidak bisa dibuat selama trial habis.
2. Tambah **PostgreSQL** di proyek Gadang-Barubah.
3. Simpan `DATABASE_URL` lama sebagai `SOURCE_DATABASE_URL`. Jangan dihapus sebelum data selesai disalin.
4. Setelah database lama bisa dibuka lagi, salin datanya:
   `SOURCE_DATABASE_URL=<lama> DATABASE_URL=<baru> npm run db:copy`
   Database lama hanya dibaca. Script berhenti kalau jumlah baris tidak cocok.
5. Di layanan website, isi `DATABASE_URL` dengan `${{Postgres.DATABASE_URL}}`, lalu deploy.
6. Buka `/api/health`. Hasil yang benar: `{"success":true,"database":true}`.
7. Tes satu reservasi, satu inquiry katering, dan login setiap admin.
8. Ganti semua password admin. Password bawaan pernah tersimpan di repo ini.

Notifikasi WhatsApp baru jalan setelah `STARSENDER_API_KEY` dan nomor staf diisi (lihat `.env.example`).
