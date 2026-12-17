# RASHYA Portfolio

Website portofolio personal dengan headless CMS — dibangun dengan Next.js,
Payload CMS, dan Supabase PostgreSQL, di-deploy ke Vercel dengan biaya **Rp0**.

## Karakter Website

- Dark Premium Interactive Portfolio (Obsidian × Oxidized Jade)
- Liquid Glass, Vanta.js NET di hero, Rough Notation, animasi Lottie
- Seluruh konten dikelola lewat dashboard CMS di `/admin` — tanpa menyentuh kode
- Lahir dengan **konten kosong**: section tanpa konten tidak tampil ke pengunjung

## Tech Stack

| Lapisan | Teknologi |
| --- | --- |
| Frontend | Next.js 16 (App Router), React 19, TypeScript strict, Tailwind CSS 4, Motion, Lucide Icons |
| CMS | Payload CMS 3 (Admin Panel, Collections, Globals, Draft & Publish, Trash & Restore, Access Control) |
| Database | Supabase PostgreSQL (adapter resmi `@payloadcms/db-postgres`) |
| Media | Supabase Storage via protokol S3 (`@payloadcms/storage-s3`) |
| Deployment | GitHub + Vercel Hobby |

> **Catatan database lokal**: bila `DATABASE_URL` belum diisi, proyek otomatis
> memakai SQLite lokal (`rashya-dev.db`) **khusus development** agar bisa
> dijalankan tanpa biaya. Production (Vercel) selalu memakai Supabase PostgreSQL.

## Dokumentasi

| File | Isi |
| --- | --- |
| [docs/DATABASE_SETUP.md](docs/DATABASE_SETUP.md) | Membuat project Supabase Free, connection string, storage |
| [docs/CMS_GUIDE.md](docs/CMS_GUIDE.md) | Panduan dashboard CMS: collections, page builder, publish |
| [docs/DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md) | Menghubungkan GitHub → Vercel, environment variables, migrasi |
| [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md) | Error umum dan solusinya |
| [docs/PROJECT_ARCHITECTURE.md](docs/PROJECT_ARCHITECTURE.md) | Struktur folder dan arsitektur kode |
| [docs/DESIGN_SPECIFICATION.md](docs/DESIGN_SPECIFICATION.md) | Design system Obsidian × Oxidized Jade |

## Menjalankan di Lokal (Windows PowerShell)

```powershell
# 1. Masuk ke folder proyek
cd C:\path\ke\rashya-portfolio

# 2. Pasang dependencies (sekali saja)
npm install

# 3. Salin contoh environment lalu isi PAYLOAD_SECRET
copy .env.example .env.local
# Buka .env.local, isi PAYLOAD_SECRET dengan string acak panjang, contoh:
#   PAYLOAD_SECRET=string-acak-panjang-minimal-32-karakter

# 4. Jalankan server development
npm run dev
```

Buka `http://localhost:3000` untuk website dan `http://localhost:3000/admin`
untuk dashboard CMS. Pada pembukaan pertama `/admin`, buat akun administrator
pertama Anda — setelah itu pendaftaran admin publik otomatis ditutup.

## Perintah Penting

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Server development dengan hot reload |
| `npm run build` | Production build |
| `npm run start` | Menjalankan hasil production build |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Pemeriksaan TypeScript strict |
| `npm run db:migrate:create "nama"` | Membuat file migrasi dari perubahan skema |
| `npm run db:migrate` | Menjalankan migrasi ke database |
| `npm run generate:types` | Regenerasi tipe TypeScript dari skema CMS |
| `npm run generate:importmap` | Regenerasi import map komponen admin kustom |

## Keamanan

- Pendaftaran administrator publik ditutup setelah admin pertama dibuat.
- Password di-hash mekanisme resmi Payload; percobaan login dibatasi 5x
  dengan masa kunci 10 menit.
- Tidak ada secret di client-side; `.env` tidak pernah masuk repository.
- Contact form: validasi server-side, rate limiting per-IP, honeypot anti-spam.
- Halaman `/admin` tidak diindeks mesin pencari (`robots.txt`).
