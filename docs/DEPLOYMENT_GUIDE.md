# DEPLOYMENT GUIDE — GitHub + Vercel

Panduan men-deploy RASHYA Portfolio ke Vercel Hobby (gratis) dengan
database Supabase. Dokumen ini merevisi panduan lama: **migrasi database
tidak dijalankan otomatis saat build** dan **Preview deployment tidak
menunjuk database production**.

## LANGKAH 1 — Source Code di GitHub

Repository `rshyrhnsyh-14/rashya-portfolio` sudah berisi seluruh source
code (termasuk migrasi awal yang sudah diamankan). Untuk update cukup
push ke branch `main`.

Verifikasi secret tidak ikut ter-push:

```powershell
cd rashya-portfolio
git status
# Pastikan .env, .env.local, *.db, dan folder /media TIDAK muncul
```

File tersebut sudah diblokir `.gitignore`.

## LANGKAH 2 — Prasyarat Database (WAJIB SEBELUM deploy pertama)

1. Selesaikan `docs/DATABASE_SETUP.md` — termasuk **LANGKAH 4
   (migrasi diterapkan manual ke Supabase)** dan verifikasinya.
2. Jangan deploy sebelum `npm run db:migrate:status` menunjukkan
   migrasi sudah Ran = Yes pada database production.
3. Perkembangan normal: `npm run dev` lokal berjalan dengan SQLite
   (peringatan DATABASE_URL adalah kondisi normal dev lokal).

> Alasan: dengan migrasi manual, tabel production harus sudah siap
> sebelum aplikasi online pertama kali. Build Vercel **tidak** mengubah
> database — semua halaman frontend berjalan `force-dynamic`, sehingga
> build pun tidak membutuhkan koneksi database.

## LANGKAH 3 — Buat Project di Vercel

1. Buka `https://vercel.com` dan login.
2. **Add New → Project** → pilih repository **rashya-portfolio** →
   **Import**. (Jika tidak muncul: **Adjust GitHub App Permissions**.)
3. Di form **Configure Project**:
   - **Framework Preset**: Next.js (terdeteksi otomatis).
   - **Build Command**: biarkan default —
     ```
     npm run build
     ```
     **JANGAN** memakai `npm run db:migrate && npm run build` (pola
     panduan lama yang sudah dibatalkan). Migrasi production diterapkan
     manual dari mesin lokal agar database tidak pernah berubah secara
     otomatis setiap kali deploy, dan agar setiap Preview build tidak
     menyentuh database production.
   - **Install Command**: default (`npm install`; akan otomatis memakai
     lockfile bila nanti tersedia).
4. **Jangan** klik Deploy dulu — isi environment variables (Langkah 4)
   dan pastikan migrasi sudah diterapkan (Langkah 2).

## LANGKAH 4 — Environment Variables di Vercel

| Nama | Environments | Catatan |
| --- | --- | --- |
| `DATABASE_URL` | **Production** | Transaction pooler (port 6543). **Jangan diisi untuk Preview** — lihat Isolasi Preview. |
| `PAYLOAD_SECRET` | Production (Preview: nilai acak terpisah) | Buat baru di PowerShell: `[Convert]::ToBase64String((1..48 | ForEach-Object { Get-Random -Maximum 256 }))` |
| `NEXT_PUBLIC_SITE_URL` | Production | URL Vercel Anda, contoh `https://rashya-portfolio.vercel.app` |
| `S3_ENDPOINT` | Production | `https://<project-ref>.supabase.co/storage/v1/s3` |
| `S3_REGION` | Production | contoh `ap-southeast-1` |
| `S3_BUCKET` | Production | `rashya-media` |
| `S3_ACCESS_KEY_ID` | Production | dari Supabase S3 access keys |
| `S3_SECRET_ACCESS_KEY` | Production | dari Supabase S3 access keys |
| `S3_PUBLIC_URL` | Production | `https://<project-ref>.supabase.co/storage/v1/object/public/rashya-media` |

Aturan penting:

1. **`MIGRATION_DATABASE_URL` TIDAK diisi di Vercel** — variabel ini
   hanya untuk mesin lokal (dipakai `npm run db:migrate*`).
2. `DATABASE_URL` hanya untuk Production. Jika suatu saat Preview
   menginginkan database, gunakan **project Supabase terpisah** untuk
   Preview (jangan production yang sama tanpa isolasi).
3. Nilai dimasukkan langsung di dashboard Vercel — jangan dikirim ke
   chat. `PAYLOAD_SECRET` boleh berbeda dari lokal.
4. `DB_POOL_MAX` opsional (default 1 sesuai rekomendasi Supabase untuk
   serverless); `DATABASE_SSL` tidak perlu diset di Vercel (TLS default
   aktif).

## LANGKAH 5 — Isolasi Preview Deployment

Preview deployment tidak boleh menyentuh database production. Pilih
satu:

- **Opsi A (praktis, direkomendasikan saat ini)**: matikan Preview
  Deployments — Project Settings → Git → **Preview Deployments:
  Disabled**. Setiap push ke branch tetap bisa dites di lokal.
- **Opsi B (nanti, jika preview berkonten perlu)**: buat **project
  Supabase kedua** khusus Preview (Free tier mengizinkan dua project),
  terapkan migrasi ke sana dari mesin lokal, lalu isi environment
  variables versi Preview (DATABASE_URL transaction pooler project
  kedua, dst.) di tab Preview.

Jangan pernah mengisi `DATABASE_URL` Preview dengan connection string
database production.

## LANGKAH 6 — Deploy Pertama

1. Klik **Deploy** dan tunggu build selesai (±2–4 menit).
2. Jika build gagal: buka **Build Logs**, bandingkan dengan
   `docs/TROUBLESHOOTING.md`.
3. Jika berhasil: klik **Visit** — halaman kosong yang dirancang
   (empty state) tampil.

## LANGKAH 7 — Verifikasi Production

1. Buka `https://<url>/admin` → buat **administrator pertama**
   (email + password privat). Setelah ini pendaftaran publik tertutup.
2. Uji alur CMS di production:
   - Upload satu gambar ke Media → pastikan tersimpan di Supabase
     Storage (`rashya-media/media/…`) dan tampil.
   - Buat satu Project (centang Featured) → **Publish**.
   - **Homepage Settings** → tambah block Hero + Projects → Save.
   - Muat ulang homepage production → section tampil.
   - Kirim pesan lewat contact form → muncul di Contact Messages.
3. Periksa `/robots.txt` dan `/sitemap.xml` — keduanya terisi.
4. Uji versi mobile (DevTools → device toolbar 390px).
5. Setelah URL final: isi `NEXT_PUBLIC_SITE_URL` lalu redeploy agar
   canonical URL, sitemap, dan OG tag akurat.

## Migrasi untuk Rilis Berikutnya

Alur setiap perubahan schema (dari mesin lokal):

```powershell
# 1. Buat migrasi dari perubahan collection (diff terhadap snapshot)
npm run db:migrate:create "deskripsi perubahan"

# 2. Uji migrasi baru di DB lokal/temporer (jangan langsung ke production)

# 3. Commit file migrasi + snapshot .json + index.ts, push ke GitHub

# 4. Terapkan manual ke production
npm run db:migrate:status   # cek dulu
npm run db:migrate          # terapkan
npm run db:migrate:status   # verifikasi
```

- `payload migrate:create` membandingkan schema dengan snapshot migrasi
  terakhir (`src/migrations/*.json`) — file snapshot **wajib** ikut
  di-commit.
- Rollback dan larangan dijalankan mengikuti `docs/DATABASE_SETUP.md`
  LANGKAH 4 poin 5.

## Update Selanjutnya

Setiap `git push` ke `main` men-deploy production (Git integration) —
**tanpa** mengubah database, karena migrasi selalu manual. Untuk
percobaan, gunakan branch dengan pengaturan Preview sesuai LANGKAH 5.
