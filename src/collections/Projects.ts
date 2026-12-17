import type { CollectionConfig } from 'payload'

import { authenticatedOrPublished } from '@/lib/access'
import { seoFields } from '@/fields/seo'
import { slugField } from '@/fields/slug'

export const Projects: CollectionConfig = {
  slug: 'projects',
  defaultSort: 'displayOrder',
  access: {
    read: authenticatedOrPublished,
    update: authenticatedOrPublished,
    create: authenticatedOrPublished,
    delete: authenticatedOrPublished,
  },
  trash: true,
  versions: {
    drafts: {
      validate: true,
    },
  },
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    description: 'Portofolio proyek. Aktifkan "Featured" untuk menampilkan proyek di homepage.',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Project Name',
      required: true,
    },
    slugField,
    {
      name: 'shortDescription',
      type: 'textarea',
      label: 'Short Description',
      maxLength: 280,
      required: true,
      admin: {
        description: 'Ringkasan singkat untuk kartu proyek di homepage.',
      },
    },
    {
      name: 'detailedDescription',
      type: 'textarea',
      label: 'Detailed Description',
      admin: {
        description: 'Penjelasan lengkap proyek untuk halaman detail.',
      },
    },
    {
      name: 'thumbnail',
      type: 'upload',
      label: 'Thumbnail',
      relationTo: 'media',
    },
    {
      name: 'gallery',
      type: 'upload',
      label: 'Gallery',
      relationTo: 'media',
      hasMany: true,
    },
    {
      name: 'category',
      type: 'text',
      label: 'Project Category',
      admin: {
        description: 'Contoh: Web Development, UI/UX Design, Mobile App.',
      },
    },
    {
      name: 'technologies',
      type: 'array',
      label: 'Technologies',
      fields: [
        {
          name: 'name',
          type: 'text',
          label: 'Technology',
          required: true,
        },
      ],
    },
    {
      name: 'projectUrl',
      type: 'text',
      label: 'Project URL',
      validate: (value: unknown) => {
        if (!value) return true
        if (typeof value !== 'string' || !/^https?:\/\/.+/.test(value)) {
          return 'Masukkan URL lengkap yang diawali http:// atau https://'
        }
        return true
      },
    },
    {
      name: 'repositoryUrl',
      type: 'text',
      label: 'Repository URL',
      validate: (value: unknown) => {
        if (!value) return true
        if (typeof value !== 'string' || !/^https?:\/\/.+/.test(value)) {
          return 'Masukkan URL lengkap yang diawali http:// atau https://'
        }
        return true
      },
    },
    {
      name: 'featured',
      type: 'checkbox',
      label: 'Featured',
      defaultValue: false,
      admin: {
        description: 'Tampilkan di section Featured Projects pada homepage.',
      },
    },
    {
      name: 'displayOrder',
      type: 'number',
      label: 'Display Order',
      defaultValue: 0,
      admin: {
        description: 'Urutan tampil. Angka kecil ditampilkan lebih dulu.',
      },
    },
    ...seoFields,
  ],
}
