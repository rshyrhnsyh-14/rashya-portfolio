import type { CollectionConfig } from 'payload'

import { authenticated } from '@/lib/access'

export const Skills: CollectionConfig = {
  slug: 'skills',
  defaultSort: 'displayOrder',
  access: {
    read: ({ req }) => {
      if (req.user) return true

      // Publik hanya melihat skill yang "visible"
      return {
        visible: {
          equals: true,
        },
      }
    },
    update: authenticated,
    create: authenticated,
    delete: authenticated,
  },
  trash: true,
  admin: {
    useAsTitle: 'name',
    group: 'Profile',
    description: 'Keahlian yang ditampilkan di section Skills.',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Skill Name',
      required: true,
    },
    {
      name: 'category',
      type: 'text',
      label: 'Category',
      required: true,
      admin: {
        description: 'Grup keahlian. Contoh: Frontend, Backend, Design, Tools.',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Description',
      maxLength: 400,
    },
    {
      name: 'icon',
      type: 'text',
      label: 'Icon',
      admin: {
        description:
          'Nama ikon Lucide (opsional). Contoh: code, palette, database, figma. Kosongkan jika tidak perlu.',
      },
    },
    {
      name: 'proficiencyLabel',
      type: 'text',
      label: 'Proficiency Label',
      admin: {
        description:
          'Label keahlian dalam bentuk kata, bukan angka fiktif. Contoh: "Harian", "Familiar", "Advanced".',
      },
    },
    {
      name: 'displayOrder',
      type: 'number',
      label: 'Display Order',
      defaultValue: 0,
    },
    {
      name: 'visible',
      type: 'checkbox',
      label: 'Visible on Website',
      defaultValue: true,
    },
  ],
}
