import type { Field } from 'payload'

/**
 * Reusable SEO fields untuk collections yang membutuhkan metadata halaman.
 */
export const seoFields: Field[] = [
  {
    type: 'collapsible',
    label: 'SEO',
    admin: {
      description:
        'Metadata untuk mesin pencari dan preview sosial media. Kosongkan untuk memakai judul dan deskripsi bawaan.',
    },
    fields: [
      {
        name: 'metaTitle',
        type: 'text',
        label: 'Meta Title',
        admin: {
          description: 'Maksimal 60 karakter agar tidak terpotong di hasil pencarian.',
        },
      },
      {
        name: 'metaDescription',
        type: 'textarea',
        label: 'Meta Description',
        maxLength: 320,
        admin: {
          description: 'Maksimal 160 karakter direkomendasikan.',
        },
      },
      {
        name: 'ogImage',
        type: 'upload',
        label: 'Open Graph Image',
        relationTo: 'media',
        admin: {
          description: 'Gambar preview saat link dibagikan (ideal 1200×630px).',
        },
      },
    ],
  },
]
