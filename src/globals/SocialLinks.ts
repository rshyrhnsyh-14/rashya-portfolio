import type { GlobalConfig } from 'payload'

const platforms = [
  { label: 'GitHub', value: 'github' },
  { label: 'LinkedIn', value: 'linkedin' },
  { label: 'Instagram', value: 'instagram' },
  { label: 'X / Twitter', value: 'twitter' },
  { label: 'Dribbble', value: 'dribbble' },
  { label: 'YouTube', value: 'youtube' },
  { label: 'Email', value: 'email' },
  { label: 'Website', value: 'globe' },
]

export const SocialLinks: GlobalConfig = {
  slug: 'social-links',
  admin: {
    group: 'Configuration',
    description: 'Icon sosial media di footer.',
  },
  fields: [
    {
      name: 'items',
      type: 'array',
      label: 'Social Links',
      fields: [
        { name: 'platform', type: 'select', label: 'Platform', options: platforms, required: true },
        { name: 'url', type: 'text', label: 'URL', required: true },
        {
          name: 'label',
          type: 'text',
          label: 'Label',
          maxLength: 60,
          admin: { description: 'Teks alternatif untuk aksesibilitas. Contoh: GitHub saya' },
        },
      ],
    },
  ],
}
