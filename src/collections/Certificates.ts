import type { CollectionConfig } from 'payload'

import { authenticated } from '@/lib/access'

export const Certificates: CollectionConfig = {
  slug: 'certificates',
  access: {
    read: authenticated,
    update: authenticated,
    create: authenticated,
    delete: authenticated,
  },
  trash: true,
  admin: {
    useAsTitle: 'name',
    group: 'Profile',
    description: 'Sertifikat kelulusan, pelatihan, atau kompetensi.',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Certificate Name',
      required: true,
    },
    {
      name: 'issuer',
      type: 'text',
      label: 'Issuer',
      required: true,
    },
    {
      name: 'credentialId',
      type: 'text',
      label: 'Credential ID',
    },
    {
      name: 'credentialUrl',
      type: 'text',
      label: 'Credential URL',
      validate: (value: unknown) => {
        if (!value) return true
        if (typeof value !== 'string' || !/^https?:\/\/.+/.test(value)) {
          return 'Masukkan URL lengkap yang diawali http:// atau https://'
        }
        return true
      },
    },
    {
      name: 'issueDate',
      type: 'date',
      label: 'Issued Date',
      required: true,
      admin: {
        date: {
          pickerAppearance: 'dayOnly',
        },
      },
    },
    {
      name: 'expirationDate',
      type: 'date',
      label: 'Expiration Date',
      admin: {
        description: 'Kosongkan jika sertifikat tidak memiliki masa berlaku.',
        date: {
          pickerAppearance: 'dayOnly',
        },
      },
    },
    {
      name: 'image',
      type: 'upload',
      label: 'Certificate Image',
      relationTo: 'media',
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Description',
      maxLength: 600,
    },
  ],
}
