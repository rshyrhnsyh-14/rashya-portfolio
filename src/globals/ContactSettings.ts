import type { GlobalConfig } from 'payload'

/** Pengaturan section Contact. Pesan masuk disimpan di CMS, tanpa email provider. */
export const ContactSettings: GlobalConfig = {
  slug: 'contact-settings',
  admin: {
    group: 'Configuration',
    description: 'Info kontak yang tampil di website dan pengaturan contact form.',
  },
  fields: [
    { name: 'email', type: 'email', label: 'Public Email' },
    { name: 'phone', type: 'text', label: 'Phone', maxLength: 40 },
    { name: 'location', type: 'text', label: 'Location', maxLength: 120 },
    {
      name: 'availabilityStatus',
      type: 'select',
      label: 'Availability Status',
      options: [
        { label: 'Open to Work', value: 'open_to_work' },
        { label: 'Open to Freelance', value: 'open_to_freelance' },
        { label: 'Busy', value: 'busy' },
        { label: 'Not Available', value: 'not_available' },
        { label: 'Custom', value: 'custom' },
      ],
    },
    {
      name: 'customAvailabilityLabel',
      type: 'text',
      label: 'Custom Availability Label',
      maxLength: 80,
      admin: { condition: (data) => data?.availabilityStatus === 'custom' },
    },
    {
      name: 'showContactForm',
      type: 'checkbox',
      label: 'Show Contact Form',
      defaultValue: true,
      admin: { description: 'Form menyimpan pesan langsung ke CMS (tanpa layanan email berbayar).' },
    },
    {
      name: 'formNote',
      type: 'text',
      label: 'Form Note',
      maxLength: 200,
      admin: { description: 'Catatan kecil di atas form. Contoh: Biasa membalas dalam 1–2 hari.' },
    },
  ],
}
