import type { CollectionConfig } from 'payload'

import { authenticated } from '@/lib/access'

/**
 * Pesan yang masuk melalui contact form website.
 *
 * - create DITUTUP untuk publik. Pesan hanya dibuat oleh route handler
 *   server-side (/api/contact) yang memvalidasi input dan menerapkan
 *   rate limiting, kemudian memanggil Local API dengan overrideAccess.
 * - Hanya administrator yang dapat membaca/mengelola pesan.
 */
export const ContactMessages: CollectionConfig = {
  slug: 'contact-messages',
  access: {
    create: () => false,
    read: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  admin: {
    useAsTitle: 'subject',
    group: 'System',
    description: 'Pesan masuk dari contact form. Tidak butuh layanan email pihak ketiga.',
  },
  timestamps: true,
  fields: [
    {
      name: 'senderName',
      type: 'text',
      label: 'Sender Name',
      required: true,
      maxLength: 100,
    },
    {
      name: 'email',
      type: 'email',
      label: 'Email',
      required: true,
    },
    {
      name: 'subject',
      type: 'text',
      label: 'Subject',
      maxLength: 150,
    },
    {
      name: 'message',
      type: 'textarea',
      label: 'Message',
      required: true,
      maxLength: 5000,
    },
    {
      name: 'read',
      type: 'checkbox',
      label: 'Read Status',
      defaultValue: false,
      admin: {
        position: 'sidebar',
      },
    },
  ],
}
