# DATABASE SETUP — Supabase PostgreSQL

Panduan langkah demi langkah membuat database gratis di Supabase dan
menghubungkannya ke Payload CMS. Ikuti urutannya, jangan dilewati.

## LANGKAH 1 — Buat Akun & Project Supabase

1. Buka `https://supabase.com`.
2. Klik **Sign Up** (bisa memakai akun GitHub).
3. Setelah masuk, klik **New Project**.
4. Isi form:
   - **Name**: `rashya-portfolio`
   - **Database Password**: buat password kuat. **Simpan password ini** —
     tidak bisa dilihat lagi setelah dibuat.
   - **Region**: pilih `Singapore (ap-southeast-1)` — paling dekat dengan Indonesia.
   - **Plan**: biarkan **Free**.
5. Klik **Create New Project** dan tunggu ±2 menit hingga provisioning selesai.
6. Pastikan berhasil: halaman dashboard project muncul tanpa error.

## LANGKAH 2 — Ambil Connection String (Transaction Pooler)

Untuk Vercel serverless, gunakan **Transaction pooler** (port 6543):

1. Di dashboard Supabase, klik tombol **Connect** di bagian atas.
2. Pilih tab **Transaction pooler / Serverless**.
3. Salin connection string yang formatnya seperti:
   `postgresql://postgres.<project-ref>:<password>@aws-0-ap-southeast-1.pooler.supabase.com:6543/postgres`
4. Ganti bagian `<password>` (jika ada) dengan password database Anda.
5. Tambahkan parameter di belakangnya agar aman untuk pooling:
   ```
   ?pgbouncer=true&connection_limit=1&sslmode=require
   ```
6. Nilai final (contoh):
   ```
   DATABASE_URL=postgresql://postgres.abcd1234:PASSWORDBAIK@aws-0-ap-southeast-1.pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1&sslmode=require
   ```
7. **Uji koneksi** sebelum lanjut — di folder proyek, jalankan:
   ```powershell
   npm run dev
   ```
   Jika console **tidak** menampilkan peringatan
   `[PERINGATAN] DATABASE_URL PostgreSQL belum diset`, berarti Payload sudah
   terhubung ke Supabase dan tabel otomatis dibuat. Kalau muncul error
   koneksi, periksa kembali password dan pastikan port-nya 6543.

> Jika berbasis IPv4 diperlukan (biasanya tidak), alternatifnya Session pooler
> (port 5432) dari dialog Connect — formatnya sama.

## LANGKAH 3 — Siapkan Supabase Storage (S3-compatible)

1. Di sidebar dashboard, klik **Storage**.
2. Klik **New bucket**.
3. Isi:
   - **Bucket name**: `rashya-media`
   - **Public bucket**: **AKTIFKAN** (agar gambar tampil di website).
4. Klik **Create**.
5. Pastikan berhasil: bucket muncul di daftar dengan ikon publik.

## LANGKAH 4 — Buat Kredensial S3

1. Buka **Project Settings** (ikon gerigi) → **Storage**.
2. Cari bagian **S3 access keys** → klik **Create new key**.
3. Beri nama `rashya-vercel`, lalu **Create**.
4. Salin **Access Key ID** dan **Secret Access Key** ke tempat aman —
   secret hanya ditampilkan sekali.

## LANGKAH 5 — Kumpulkan Semua Nilai Environment

Dari dashboard Supabase, lengkapi variabel berikut di `.env.local` (lokal)
dan nanti di Vercel (lihat DEPLOYMENT_GUIDE.md):

| Variabel | Nilai / Cara mengambil |
| --- | --- |
| `DATABASE_URL` | Connection string Transaction pooler (Langkah 2) |
| `PAYLOAD_SECRET` | String acak panjang. PowerShell: `[Convert]::ToBase64String((1..48 | ForEach-Object { Get-Random -Maximum 256 }))` |
| `NEXT_PUBLIC_SITE_URL` | URL production, contoh `https://rashya-portfolio.vercel.app` (isi setelah deploy pertama) |
| `S3_ENDPOINT` | `https://<project-ref>.supabase.co/storage/v1/s3` (project-ref lihat Settings → General) |
| `S3_REGION` | `ap-southeast-1` (region project) |
| `S3_BUCKET` | `rashya-media` |
| `S3_ACCESS_KEY_ID` | Dari Langkah 4 |
| `S3_SECRET_ACCESS_KEY` | Dari Langkah 4 |
| `S3_PUBLIC_URL` | `https://<project-ref>.supabase.co/storage/v1/object/public/rashya-media` |

## LANGKAH 6 — Buat Migrasi Awal & Uji Upload

1. Dengan `DATABASE_URL` sudah terisi, buat migrasi pertama:
   ```powershell
   npm run db:migrate:create "initial schema"
   npm run db:migrate
   ```
   Hasil yang diharapkan: console menampilkan migrasi berjalan tanpa error.
2. Commit file migrasi yang muncul di `src/migrations/` ke Git (lihat
   DEPLOYMENT_GUIDE.md langkah migrasi di Vercel).
3. Uji upload media: buka `/admin` → **Media** → upload satu gambar.
4. Verifikasi: file muncul di Supabase → Storage → `rashya-media/media/…`.
5. Uji hapus: hapus media dari dashboard, pastikan hilang dari bucket.

## Keamanan

- Jangan pernah membagikan `DATABASE_URL` atau secret di chat/publik.
- Payload menangani autentikasi dashboard; **jangan** memakai Supabase anon
  key untuk mengakses tabel Payload dari browser.
- Kredensial S3 hanya hidup di server (env), tidak pernah ke client.
