# Database di Railway

Website memakai Postgres Railway lewat variabel `RAILWAY_DATABASE_URL` = `${{Postgres.DATABASE_URL}}`.
`DATABASE_URL` masih berisi alamat database lama (Neon). **Jangan dihapus** sebelum datanya selesai disalin.

## Akun admin
Isi di Railway, layanan `gadangbarubah`, tab Variables (minimal 12 karakter, semuanya berbeda):

- `SEED_ADMIN_PASSWORD` untuk `admin`
- `SEED_PASSWORD_ADMIN_CIKARANG` untuk `reservasi_cikarang`
- `SEED_PASSWORD_ADMIN_BINTARO` untuk `reservasi_bintaro`

Akun dibuat otomatis saat server menyala. Akun yang sudah ada tidak diubah, jadi setelah ketiganya bisa login, variabelnya boleh dihapus.
Semua akun masuk lewat `/admin/login`.

## Menyalin data lama
Setelah database lama bisa dibuka lagi:

`SOURCE_DATABASE_URL=<lama> DATABASE_URL=<baru> npm run db:copy -- --merge`

`--merge` menjaga reservasi dan artikel baru. Database lama hanya dibaca. Script berhenti kalau jumlah baris tidak cocok.

## Memeriksa
`/api/health` harus menjawab `{"success":true,"database":true}`.

WhatsApp tidak memakai layanan pengirim otomatis. Setelah mengisi form, pelanggan langsung diarahkan ke chat WhatsApp admin outlet. Dari panel admin, tombol **Kirim WA** membuka chat pelanggan dengan pesan yang sudah terisi sesuai status.
