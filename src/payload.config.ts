import { postgresAdapter } from '@payloadcms/db-postgres'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Articles } from './collections/Articles'
import { Certificates } from './collections/Certificates'
import { ContactMessages } from './collections/ContactMessages'
import { Education } from './collections/Education'
import { Experiences } from './collections/Experiences'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Projects } from './collections/Projects'
import { Skills } from './collections/Skills'
import { Users } from './collections/Users'

import { s3DiagEndpoint } from './endpoints/s3Diag'

import { AboutProfile } from './globals/AboutProfile'
import { ContactSettings } from './globals/ContactSettings'
import { FooterSettings } from './globals/FooterSettings'
import { HomepageSettings } from './globals/HomepageSettings'
import { NavigationSettings } from './globals/NavigationSettings'
import { SeoSettings } from './globals/SeoSettings'
import { SiteSettings } from './globals/SiteSettings'
import { SocialLinks } from './globals/SocialLinks'
import { ThemeSettings } from './globals/ThemeSettings'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

/**
 * Pemisahan koneksi database (mengikuti dokumentasi Supabase):
 *
 * - RUNTIME (Vercel serverless): DATABASE_URL → Transaction pooler (port 6543).
 *   Transaction pooler tidak mendukung prepared statements — driver pg yang
 *   dipakai Payload (via drizzle) mengirim query sebagai unnamed/simple
 *   statement sehingga tetap kompatibel.
 * - MIGRASI (dijalankan manual dari mesin lokal, TIDAK saat build):
 *   MIGRATION_DATABASE_URL → Session pooler (port 5432) atau Direct connection.
 *   Payload CLI menyetel PAYLOAD_MIGRATING=true pada semua perintah migrasi
 *   (payload migrate, migrate:create, migrate:status, migrate:down), sehingga
 *   proses migrasi otomatis memakai koneksi khusus migrasi bila tersedia.
 *
 * JANGAN mengisi MIGRATION_DATABASE_URL di Vercel — variabel ini hanya untuk
 * mesin lokal (lihat docs/DATABASE_SETUP.md).
 */
const databaseUrl = process.env.DATABASE_URL ?? ''
const migrationDatabaseUrl = process.env.MIGRATION_DATABASE_URL ?? ''
// Deteksi mode migrasi: (1) PAYLOAD_DB_ROLE eksplisit dari npm script,
// (2) PAYLOAD_MIGRATING dari Payload CLI, (3) argv saat `payload migrate*`.
// CATATAN: PAYLOAD_MIGRATING baru disetel SETELAH config dimuat oleh CLI,
// sehingga argv/role eksplisit adalah sinyal yang paling andal.
const isMigrating =
  process.env.PAYLOAD_DB_ROLE === 'migrate' ||
  process.env.PAYLOAD_MIGRATING === 'true' ||
  process.argv.some((arg) => arg === 'migrate' || arg.startsWith('migrate:'))

const effectiveUrl =
  isMigrating && migrationDatabaseUrl.startsWith('postgres')
    ? migrationDatabaseUrl
    : databaseUrl
const isPostgres = effectiveUrl.startsWith('postgres')

if (isMigrating && !isPostgres) {
  throw new Error(
    '[RASHYA] Perintah migrasi membutuhkan koneksi PostgreSQL.\n' +
      'Isi MIGRATION_DATABASE_URL di .env.local (Session pooler port 5432 atau\n' +
      'Direct connection Supabase), atau set DATABASE_URL bila hanya tersedia\n' +
      'satu koneksi. Panduan: docs/DATABASE_SETUP.md — LANGKAH 4 (Migrasi).',
  )
}

if (!isPostgres) {
  console.warn(
    '\n[PERINGATAN] DATABASE_URL PostgreSQL belum diset.\n' +
      'Memakai SQLite lokal untuk development saja: rashya-dev.db\n' +
      'Ini NORMAL saat development lokal. Production (Vercel) wajib mengisi\n' +
      'DATABASE_URL (Transaction pooler 6543); migrasi dari mesin lokal memakai\n' +
      'MIGRATION_DATABASE_URL (Session pooler 5432 / Direct).\n' +
      'Panduan: docs/DATABASE_SETUP.md\n',
  )
}

/**
 * Database adapter:
 * - Production / Supabase: PostgreSQL dengan pool kecil sesuai rekomendasi
 *   Supabase untuk serverless (default 1 koneksi per instance; naikkan
 *   DB_POOL_MAX bila terbukti antre). TLS aktif (setara sslmode=require);
 *   DATABASE_SSL=false hanya untuk PostgreSQL lokal tanpa TLS (pengujian).
 * - Migrasi dijalankan MANUAL (npm run db:migrate dari mesin lokal dengan
 *   MIGRATION_DATABASE_URL) — TIDAK pada build command Vercel, sehingga
 *   database production tidak pernah berubah otomatis saat deploy
 *   (lihat docs/DEPLOYMENT_GUIDE.md — bagian Migrasi & Rollback).
 * - Development lokal (tanpa Supabase): SQLite agar proyek tetap bisa
 *   dijalankan biaya Rp0.
 */
const db = isPostgres
  ? postgresAdapter({
      pool: {
        connectionString: effectiveUrl,
        // WAJIB >= 2: Payload membuka transaksi drizzle lalu menjalankan
        // query nested di pool yang sama — dengan max 1, query nested
        // menunggu koneksi yang sedang memegang transaksi → DEADLOCK
        // (terbukti lewat E2E sandbox 2026-12-18: create user pertama
        // menggantung selamanya, terpecahkan dengan DB_POOL_MAX=5).
        // Supabase Transaction Pooler memultiplex koneksi di belakangnya,
        // jadi 5 per instance aman untuk Supabase + Vercel serverless.
        max: Number(process.env.DB_POOL_MAX ?? 5),
        ssl:
          process.env.DATABASE_SSL === 'false'
            ? undefined
            : { rejectUnauthorized: false },
      },
      push: false,
    })
  : sqliteAdapter({
      client: {
        url: process.env.SQLITE_PATH ?? 'file:./rashya-dev.db',
      },
    })

/**
 * Supabase Storage melalui protokol S3-compatible (@payloadcms/storage-s3).
 * Plugin hanya aktif ketika S3_BUCKET diset — di development lokal, media
 * otomatis jatuh ke penyimpanan disk lokal (khusus development).
 *
 * requestChecksumCalculation/responseChecksumValidation = WHEN_REQUIRED:
 * AWS SDK v3 (sejak ~v3.729, Januari 2025) mengirim checksum CRC32 otomatis
 * (header x-amz-checksum-crc32 atau trailer streaming) pada SETIAP PutObject.
 * Supabase Storage TIDAK mendukung header checksum tersebut (lihat halaman
 * "S3 compatibility" di docs Supabase: x-amz-checksum-* & Content-MD5 tidak
 * didukung pada PutObject) — header yang ditandatangani SigV4 tapi diubah/
 * dibuang di tengah jalan membuat Supabase menolak dengan 403
 * SignatureDoesNotMatch, APA PUN kredensialnya. Karena itu checksum klien
 * dimatikan (hanya dihitung bila server eksplisit memintanya).
 */
const storagePlugin = s3Storage({
  enabled: Boolean(process.env.S3_BUCKET),
  collections: {
    media: {
      prefix: 'media',
      disablePayloadAccessControl: true,
      generateFileURL: ({ filename, prefix }) => {
        const base = (process.env.S3_PUBLIC_URL ?? '').replace(/\/$/, '')
        return `${base}/${prefix}/${filename}`
      },
    },
  },
  bucket: process.env.S3_BUCKET ?? '',
  config: {
    credentials: {
      accessKeyId: process.env.S3_ACCESS_KEY_ID ?? '',
      secretAccessKey: process.env.S3_SECRET_ACCESS_KEY ?? '',
    },
    region: process.env.S3_REGION ?? 'auto',
    endpoint: process.env.S3_ENDPOINT ?? undefined,
    forcePathStyle: true,
    requestChecksumCalculation: 'WHEN_REQUIRED',
    responseChecksumValidation: 'WHEN_REQUIRED',
  },
})

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      title: 'RASHYA CMS',
      description: 'Dashboard pengelolaan konten website portofolio RASHYA',
    },
    components: {
      graphics: {
        Logo: { path: '@/admin/graphics.tsx', exportName: 'Logo' },
        Icon: { path: '@/admin/graphics.tsx', exportName: 'Icon' },
      },
    },
    dashboard: {
      widgets: [
        {
          slug: 'rashya-overview',
          Component: { path: '@/admin/widgets/OverviewWidget.tsx', exportName: 'OverviewWidget' },
        },
      ],
    },
  },
  collections: [
    Users,
    Media,
    Projects,
    Skills,
    Experiences,
    Education,
    Certificates,
    Articles,
    Pages,
    ContactMessages,
  ],
  globals: [
    SiteSettings,
    HomepageSettings,
    AboutProfile,
    NavigationSettings,
    FooterSettings,
    SocialLinks,
    ThemeSettings,
    SeoSettings,
    ContactSettings,
  ],
  endpoints: [s3DiagEndpoint],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db,
  sharp,
  plugins: [storagePlugin],
  graphQL: { disable: true },
  cors: process.env.NEXT_PUBLIC_SITE_URL ? [process.env.NEXT_PUBLIC_SITE_URL] : [],
  csrf: process.env.NEXT_PUBLIC_SITE_URL ? [process.env.NEXT_PUBLIC_SITE_URL] : [],
})
