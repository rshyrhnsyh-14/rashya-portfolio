import type { CollectionConfig } from 'payload'

import { authenticated } from '@/lib/access'

export const Experiences: CollectionConfig = {
  slug: 'experiences',
  defaultSort: 'displayOrder',
  access: {
    read: authenticated,
    update: authenticated,
    create: authenticated,
    delete: authenticated,
  },
  trash: true,
  admin: {
    useAsTitle: 'position',
    group: 'Profile',
    description: 'Pengalaman organisasi / pekerjaan yang ditampilkan di section Experience.',
  },
  fields: [
    {
      name: 'position',
      type: 'text',
      label: 'Position',
      required: true,
    },
    {
      name: 'organization',
      type: 'text',
      label: 'Organization',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Description',
      maxLength: 1000,
    },
    {
      name: 'startDate',
      type: 'date',
      label: 'Start Date',
      required: true,
      admin: {
        date: {
          pickerAppearance: 'monthOnly',
        },
      },
    },
    {
      name: 'endDate',
      type: 'date',
      label: 'End Date',
      admin: {
        condition: (_data, siblingData) => !siblingData?.currentlyActive,
        date: {
          pickerAppearance: 'monthOnly',
        },
      },
    },
    {
      name: 'currentlyActive',
      type: 'checkbox',
      label: 'Currently Active',
      defaultValue: false,
    },
    {
      name: 'media',
      type: 'upload',
      label: 'Media',
      relationTo: 'media',
    },
    {
      name: 'displayOrder',
      type: 'number',
      label: 'Display Order',
      defaultValue: 0,
    },
  ],
}
