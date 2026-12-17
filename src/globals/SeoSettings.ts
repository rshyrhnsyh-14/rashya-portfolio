import type { GlobalConfig } from 'payload'

export const SeoSettings: GlobalConfig = {
  slug: 'seo-settings',
  admin: {
    group: 'Configuration',
    description: 'SEO bawaan website (dipakai jika halaman tidak punya SEO sendiri).',
  },
  fields: [
    { name: 'defaultTitle', type: 'text', label: 'Default Title', maxLength: 80 },
    {
      name: 'defaultDescription',
      type: 'textarea',
      label: 'Default Description',
      maxLength: 320,
    },
    {
      name: 'ogImage',
      type: 'upload',
      label: 'Default OG Image',
      relationTo: 'media',
      admin: { description: 'Gambar preview default saat link dibagikan (ideal 1200×630px).' },
    },
    {
      name: 'twitterHandle',
      type: 'text',
      label: 'Twitter / X Handle',
      admin: { description: 'Contoh: @rashya — tanpa link.' },
    },
  ],
}
