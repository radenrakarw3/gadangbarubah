# Pindah database ke Postgres Railway

Kode ini memakai driver Postgres biasa, jadi bisa jalan dengan database lama (Neon) maupun Postgres Railway.

1. Paket Railway sudah dibayar (30 Des 2026).
2. **PostgreSQL** di proyek Gadang-Barubah sudah dibuat (30 Des 2026), masih kosong.
3. Simpan `DATABASE_URL` lama sebagai `SOURCE_DATABASE_URL`. Jangan dihapus sebelum data selesai disalin.
4. Setelah database lama bisa dibuka lagi, salin datanya:
   `SOURCE_DATABASE_URL=<lama> DATABASE_URL=<baru> npm run db:copy`
   Kalau database baru sudah menerima reservasi, tambahkan `-- --merge` supaya data baru tidak hilang.
   Database lama hanya dibaca. Script berhenti kalau jumlah baris tidak cocok.
5. Di layanan website, isi `DATABASE_URL` dengan `${{Postgres.DATABASE_URL}}`, lalu deploy.
6. Buka `/api/health`. Hasil yang benar: `{"success":true,"database":true}`.
   Tabel dibuat otomatis saat server pertama menyala, jadi `npx tsx server/seed.ts` dan `npm run db:seed-staff` dijalankan sesudahnya, bukan sebelumnya.
7. Tes satu reservasi, satu inquiry katering, dan login setiap admin.
8. Ganti semua password admin. Password bawaan pernah tersimpan di repo ini.

WhatsApp tidak memakai layanan pengirim otomatis. Setelah mengisi form, pelanggan langsung diarahkan ke chat WhatsApp admin outlet. Dari panel admin, tombol **Kirim WA** membuka chat pelanggan dengan pesan yang sudah terisi sesuai status.
