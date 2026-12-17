import type { GlobalConfig } from 'payload'

/** Identitas dasar website — satu-satunya konten awal yang boleh terisi. */
export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  admin: {
    group: 'Configuration',
    description: 'Identitas dasar website: nama, monogram, dan tagline.',
  },
  fields: [
    {
      name: 'siteName',
      type: 'text',
      label: 'Site Name',
      defaultValue: 'RASHYA',
      required: true,
    },
    {
      name: 'monogram',
      type: 'text',
      label: 'Monogram Letter',
      defaultValue: 'R',
      maxLength: 2,
      required: true,
      admin: { description: 'Satu huruf untuk logo. Contoh: R' },
    },
    {
      name: 'tagline',
      type: 'text',
      label: 'Tagline',
      maxLength: 120,
    },
    {
      name: 'siteDescription',
      type: 'textarea',
      label: 'Site Description',
      maxLength: 320,
      admin: { description: 'Dipakai sebagai meta description bawaan.' },
    },
  ],
}
