import type { GlobalConfig } from 'payload'

/**
 * Navigation Settings.
 * Jika kosong, navigasi dibuat otomatis dari section homepage yang aktif.
 */
export const NavigationSettings: GlobalConfig = {
  slug: 'navigation-settings',
  admin: {
    group: 'Configuration',
    description:
      'Link navigasi utama. Kosongkan untuk memakai navigasi otomatis dari section homepage.',
  },
  fields: [
    {
      name: 'links',
      type: 'array',
      label: 'Navigation Links',
      fields: [
        { name: 'label', type: 'text', label: 'Label', required: true, maxLength: 40 },
        {
          name: 'href',
          type: 'text',
          label: 'Link',
          required: true,
          admin: { description: 'Anchor internal (#projects) atau path (/articles, /pages/tentang)' },
        },
      ],
    },
  ],
}
