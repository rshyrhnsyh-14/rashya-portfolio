import { APIError } from 'payload'
import type { CollectionConfig } from 'payload'
import path from 'path'
import { fileURLToPath } from 'url'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

/**
 * Validasi upload (master spec keamanan):
 * - Whitelist MIME types: gambar bitmap + Lottie JSON. SVG SENGAJA tidak
 *   diizinkan (SVG dapat menyimpan <script> → vektor XSS saat disajikan
 *   dari storage publik). Jika suatu saat SVG dibutuhkan, gunakan icon set
 *   dari kode, bukan upload admin.
 * - Ukuran maksimum file divalidasi server-side via hook (Payload core
 *   belum menyediakan opsi maxFileSize pada upload config).
 */
const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'application/json', // animasi Lottie
]

const MAX_FILE_SIZE_MB = 50
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024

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
    mimeTypes: ALLOWED_MIME_TYPES,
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
  hooks: {
    beforeChange: [
      ({ req }) => {
        if (req.file && req.file.size > MAX_FILE_SIZE_BYTES) {
          throw new APIError(`Ukuran file melebihi batas ${MAX_FILE_SIZE_MB} MB.`, 413)
        }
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
