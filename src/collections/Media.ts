import type { CollectionConfig } from 'payload'
import path from 'path'
import { fileURLToPath } from 'url'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

/**
 * Media Library website.
 *
 * Development (tanpa S3): file tersimpan di folder /media lokal —
 * di-serving lewat /api/media/file/<filename>.
 * Production (Vercel + Supabase): plugin @payloadcms/storage-s3
 * otomatis mengambil alih penyimpanan ke Supabase Storage.
 */
export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,
  },
  admin: {
    group: 'System',
    description: 'Seluruh gambar dan file website, termasuk animasi Lottie (JSON).',
  },
  upload: {
    staticDir: path.resolve(dirname, '../../media'),
    imageSizes: [
      {
        name: 'thumbnail',
        width: 400,
        height: 400,
        position: 'centre',
      },
      {
        name: 'card',
        width: 900,
        height: 600,
        position: 'centre',
      },
      {
        name: 'large',
        width: 1600,
        height: undefined,
        position: 'centre',
      },
    ],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      label: 'Alternative Text',
      required: true,
      admin: {
        description: 'Deskripsi gambar untuk aksesibilitas dan SEO.',
      },
    },
    {
      name: 'caption',
      type: 'text',
      label: 'Caption',
    },
  ],
}
