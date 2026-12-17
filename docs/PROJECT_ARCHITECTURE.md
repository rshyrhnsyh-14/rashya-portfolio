# PROJECT ARCHITECTURE

Dokumen ini menjelaskan struktur kode dan arsitektur RASHYA Portfolio agar
mudah dikembangkan dalam jangka panjang oleh satu administrator.

## 1. Gambaran Besar

```
┌─────────────┐     ┌──────────────────────────────┐
│  Pengunjung  │────▶│  Next.js (Vercel, SSR/ISR)   │
└─────────────┘     │  • Halaman publik (frontend) │
                    │  • /admin (Payload Admin UI) │
                    └──────────┬───────────────────┘
                               │ Local API (server-side)
                    ┌──────────▼───────────┐
                    │  Payload CMS 3       │
                    │  Collections+Globals │
                    │  Access Control      │
                    │  Draft/Publish/Trash │
                    └───────┬──────────────┘
                            │ Drizzle (postgres adapter)
                 ┌──────────▼──────────┐   ┌─────────────────────┐
                 │ Supabase PostgreSQL │   │ Supabase Storage    │
                 │ (data konten)       │   │ (media, via S3 API) │
                 └─────────────────────┘   └─────────────────────┘
```

- **Frontend publik** adalah Server Components yang membaca data lewat
  **Payload Local API** (bukan HTTP) — cepat, tanpa round-trip, access control
  tetap dievaluasi.
- **Dashboard admin** (`/admin`) dilayani oleh `@payloadcms/next` di dalam
  aplikasi Next.js yang sama — satu deployment.
- **Rate limit + honeypot** melindungi `/api/contact` (route handler kustom).

## 2. Struktur Folder

```
rashya-portfolio/
├── docs/                      # Dokumentasi pengguna (Bahasa Indonesia)
├── src/
│   ├── payload.config.ts      # Konfigurasi utama Payload (DB, storage, admin)
│   ├── app/
│   │   ├── (frontend)/        # Website publik (group route)
│   │   │   ├── layout.tsx     # <html>, font, nav, footer, metadata SEO
│   │   │   ├── page.tsx       # Homepage — render block dari CMS
│   │   │   ├── projects/      # Index + detail proyek
│   │   │   ├── articles/      # Index + detail artikel
│   │   │   ├── pages/[slug]/  # Halaman custom dari collection Pages
│   │   │   ├── globals.css    # Design system (Tailwind 4 @theme)
│   │   │   └── opengraph-image.tsx
│   │   ├── (payload)/         # Route admin Payload (jangan diubah manual)
│   │   │   ├── layout.tsx
│   │   │   ├── admin/[[...segments]]/page.tsx
│   │   │   ├── admin/importMap.js   # Generated — jangan edit manual
│   │   │   ├── api/[...slug]/route.ts # REST API Payload
│   │   │   └── custom.scss    # Branding admin (warna, logo)
│   │   ├── api/contact/route.ts # Contact form (validasi+rate limit)
│   │   ├── robots.ts, sitemap.ts, icon.svg
│   ├── collections/           # 10 collections (skema konten)
│   ├── globals/               # 9 globals (pengaturan situs)
│   ├── blocks/                # Definisi block page-builder
│   ├── components/
│   │   ├── blocks/            # Renderer tiap jenis section
│   │   ├── layout/            # SiteNav, SiteFooter, LoadingScreen
│   │   ├── fx/                # VantaNet, RoughNotationMark, Reveal, LottiePlayer
│   │   ├── ui/                # SectionHeading, kartu, EmptyState
│   │   └── richtext/          # Renderer Lexical
│   ├── admin/                 # Komponen admin kustom (logo, widget overview)
│   ├── fields/                # Field reusable (slug, SEO)
│   ├── lib/                   # access, queries, rate-limit, format, cn
│   ├── migrations/            # Migrasi database (generated + committed)
│   ├── assets/                # Aset bawaan (Lottie default original)
│   └── types/                 # Deklarasi tipe vendor
├── .env.example               # Daftar variabel env (tanpa nilai rahasia)
├── next.config.ts             # withPayload, images, turbopack
├── eslint.config.mjs          # Flat config (next/core-web-vitals + TS)
└── package.json
```

## 3. Alur Konten (Satu Sumber Kebenaran)

1. Administrator mengisi konten di `/admin`.
2. Payload menyimpan ke Supabase PostgreSQL (+ tabel versi untuk draft).
3. Media diupload ke Supabase Storage via adapter S3.
4. Halaman publik membaca data server-side (Local API).
5. Section tanpa konten / draft tidak pernah dirender ke publik.

## 4. Keputusan Arsitektur Penting

| Keputusan | Alasan |
| --- | --- |
| Payload Local API di server, bukan REST publik | Menghindari ekspos data, lebih cepat, access control konsisten |
| `authenticatedOrPublished` di collection draft | Draft otomatis tersembunyi dari publik tanpa query manual |
| Block-based homepage + Pages | Fleksibel mengubah urutan/section dari CMS, komponen reusable |
| Tipe struktural renderer (`components/blocks/types.ts`) | Renderer mandiri dari tipe generated; stabil saat skema berkembang |
| Adapter DB kondisional (postgres / sqlite) | Bisa dikembangkan lokal biaya Rp0; production tetap PostgreSQL |
| Storage S3 kondisional (Supabase / disk lokal) | Serverless Vercel butuh penyimpanan eksternal; lokal praktis |
| Migrasi via build command Vercel | Skema production ter-update aman tanpa reset data |
| Rate limit in-memory + honeypot | Tanpa layanan berbayar; memadai untuk situs personal |

## 5. Konvensi Kode

- TypeScript strict; tanpa `any` yang tidak perlu.
- Komponen server secara default; `'use client'` hanya untuk interaksi
  (nav, efek, form).
- Nama file komponen PascalCase, utilitas kebab-case.
- Konten **tidak pernah** hardcoded di komponen — semua dari CMS.
- Setiap efek interaktif wajib menghormati `prefers-reduced-motion`.

## 6. Ekstensibilitas (Ide Lanjutan)

- Collection baru: buat file di `src/collections/`, daftarkan di
  `payload.config.ts`, jalankan `npm run generate:types`.
- Block baru: definisikan di `src/blocks/index.ts` + renderer di
  `components/blocks/`, tambahkan case di `BlockRenderer.tsx`.
- Role editor (multi-user): perluas field `role` Users + Access Control
  per collection.
