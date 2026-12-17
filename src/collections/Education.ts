import type { CollectionConfig } from 'payload'

import { authenticated } from '@/lib/access'

export const Education: CollectionConfig = {
  slug: 'education',
  defaultSort: 'displayOrder',
  access: {
    read: authenticated,
    update: authenticated,
    create: authenticated,
    delete: authenticated,
  },
  trash: true,
  admin: {
    useAsTitle: 'institution',
    group: 'Profile',
    description: 'Riwayat pendidikan untuk section Education.',
  },
  fields: [
    {
      name: 'institution',
      type: 'text',
      label: 'Institution',
      required: true,
    },
    {
      name: 'degree',
      type: 'text',
      label: 'Degree',
      required: true,
    },
    {
      name: 'fieldOfStudy',
      type: 'text',
      label: 'Field of Study',
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Description',
      maxLength: 800,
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
        date: {
          pickerAppearance: 'monthOnly',
        },
      },
    },
    {
      name: 'displayOrder',
      type: 'number',
      label: 'Display Order',
      defaultValue: 0,
    },
  ],
}
