# DEPLOYMENT GUIDE — GitHub + Vercel

Panduan menyimpan source code ke GitHub dan men-deploy ke Vercel Hobby
(gratis) dengan database Supabase.

## LANGKAH 1 — Simpan Source Code ke GitHub

Repository GitHub `rashya-portfolio` sudah dibuat dan berisi seluruh source
code (repository private). Untuk update berikutnya cukup push ke branch `main`.

Verifikasi secret tidak ikut ter-push:

```powershell
cd rashya-portfolio
git status
# Pastikan .env, .env.local, *.db, dan folder /media TIDAK muncul di daftar
```

File-file tersebut sudah diblokir oleh `.gitignore`.

## LANGKAH 2 — Selesaikan Setup Supabase

Ikuti `docs/DATABASE_SETUP.md` sampai selesai (database + storage + kredensial
S3 + migrasi awal). Jangan lanjut sebelum `npm run dev` lokal berjalan tanpa
peringatan database.

## LANGKAH 3 — Buat Project di Vercel

1. Buka `https://vercel.com` dan login.
2. Klik **Add New → Project**.
3. Di daftar repository, cari **rashya-portfolio** → klik **Import**.
   (Jika tidak muncul, klik **Adjust GitHub App Permissions** dan beri akses
   ke repository tersebut.)
4. Di form **Configure Project**:
   - **Framework Preset**: Next.js (terdeteksi otomatis).
   - **Build Command** — GANTI menjadi:
     ```
     npm run db:migrate && npm run build
     ```
     Perintah ini menjalankan migrasi database sebelum build, sehingga tabel
     production selalu ter-update secara aman (tanpa reset).
5. **Jangan** klik Deploy dulu — isi environment variables dulu (Langkah 4).

## LANGKAH 4 — Environment Variables di Vercel

Di halaman konfigurasi project, buka bagian **Environment Variables** dan
tambahkan satu per satu (lihat nilai di `docs/DATABASE_SETUP.md` Langkah 5):

| Nama | Environments |
| --- | --- |
| `DATABASE_URL` | Production, Preview, Development |
| `PAYLOAD_SECRET` | Production, Preview, Development |
| `NEXT_PUBLIC_SITE_URL` | Production (isi URL Vercel Anda, contoh `https://rashya-portfolio.vercel.app`) |
| `S3_ENDPOINT` | Production, Preview |
| `S3_REGION` | Production, Preview |
| `S3_BUCKET` | Production, Preview |
| `S3_ACCESS_KEY_ID` | Production, Preview |
| `S3_SECRET_ACCESS_KEY` | Production, Preview |
| `S3_PUBLIC_URL` | Production, Preview |

Catatan keamanan:
- Nilai dimasukkan langsung di dashboard Vercel — jangan dikirim ke chat.
- `PAYLOAD_SECRET` boleh berbeda dari lokal; buat yang baru dan acak.
- Jangan aktifkan spending limits/upgrade apa pun — semuanya pakai paket gratis.

## LANGKAH 5 — Deploy Pertama

1. Klik **Deploy** dan tunggu build selesai (±2–4 menit).
2. Jika build gagal, buka **Build Logs**, baca errornya, dan lihat
   `docs/TROUBLESHOOTING.md`.
3. Jika berhasil, klik **Visit** — website terbuka di `*.vercel.app`.

## LANGKAH 6 — Verifikasi Production

1. Buka URL production — halaman kosong yang dirancang (empty state) harus tampil.
2. Buka `https://<url>/admin` — buat **administrator pertama** Anda
   (email + password privat). Setelah ini pendaftaran publik tertutup.
3. Uji alur CMS di production:
   - Upload satu gambar ke Media → pastikan tersimpan di Supabase Storage.
   - Buat satu Project (centang Featured) → **Publish**.
   - Buka **Homepage Settings** → tambah block Hero + Projects → Save.
   - Muat ulang homepage production → section tampil dengan konten Anda.
   - Kirim pesan lewat contact form → cek muncul di Contact Messages.
4. Periksa `/robots.txt` dan `/sitemap.xml` — keduanya harus terisi.
5. Uji versi mobile (DevTools → device toolbar 390px): navigasi hamburger,
   hero tidak terpotong, form nyaman dioperasikan.

## Update Selanjutnya

Setiap `git push` ke `main` otomatis men-deploy production (Git integration).
Untuk percobaan, buat branch — Vercel membuat **Preview Deployment** otomatis
dengan URL terpisah.

## Setelah URL Aktif

Isi `NEXT_PUBLIC_SITE_URL` dengan URL final (misal sudah ganti nama project di
Vercel) lalu redeploy agar canonical URL, sitemap, dan OG tag akurat.
