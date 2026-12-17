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

const databaseUrl = process.env.DATABASE_URL ?? ''
const isPostgres = databaseUrl.startsWith('postgres')

if (!isPostgres) {
  console.warn(
    '\n[PERINGATAN] DATABASE_URL PostgreSQL belum diset.\n' +
      'Memakai SQLite lokal untuk development saja: rashya-dev.db\n' +
      'Untuk production (Vercel), wajib mengisi DATABASE_URL Supabase.\n' +
      'Panduan: docs/DATABASE_SETUP.md\n',
  )
}

/**
 * Database adapter:
 * - Production / Supabase: PostgreSQL dengan connection pool sesuai Vercel serverless.
 *   Migrasi dijalankan lewat build command Vercel: `npm run db:migrate && npm run build`
 *   (lihat docs/DEPLOYMENT_GUIDE.md).
 * - Development lokal (tanpa Supabase): SQLite agar proyek tetap bisa dijalankan biaya Rp0.
 */
const db = isPostgres
  ? postgresAdapter({
      pool: {
        connectionString: databaseUrl,
        max: Number(process.env.DB_POOL_MAX ?? 5),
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
