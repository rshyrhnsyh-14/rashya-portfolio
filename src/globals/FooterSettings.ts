import type { GlobalConfig } from 'payload'

export const FooterSettings: GlobalConfig = {
  slug: 'footer-settings',
  admin: {
    group: 'Configuration',
    description: 'Isi footer website.',
  },
  fields: [
    {
      name: 'copyrightLine',
      type: 'text',
      label: 'Copyright Line',
      maxLength: 160,
      admin: { description: 'Kosongkan untuk memakai format bawaan: © {tahun} {nama website}' },
    },
    {
      name: 'footerNote',
      type: 'text',
      label: 'Footer Note',
      maxLength: 200,
    },
    {
      name: 'links',
      type: 'array',
      label: 'Extra Links',
      fields: [
        { name: 'label', type: 'text', label: 'Label', required: true, maxLength: 60 },
        { name: 'href', type: 'text', label: 'Link', required: true },
      ],
    },
  ],
}
