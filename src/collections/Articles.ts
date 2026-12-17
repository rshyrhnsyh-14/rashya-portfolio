import type { CollectionConfig } from 'payload'

import { authenticatedOrPublished } from '@/lib/access'
import { seoFields } from '@/fields/seo'
import { slugField } from '@/fields/slug'

export const Articles: CollectionConfig = {
  slug: 'articles',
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
    description: 'Artikel / journal. Konten menggunakan rich text editor Lexical.',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Title',
      required: true,
    },
    slugField,
    {
      name: 'excerpt',
      type: 'textarea',
      label: 'Excerpt',
      maxLength: 300,
      admin: {
        description: 'Ringkasan singkat untuk daftar artikel.',
      },
    },
    {
      name: 'content',
      type: 'richText',
      label: 'Content',
      required: true,
    },
    {
      name: 'coverImage',
      type: 'upload',
      label: 'Cover Image',
      relationTo: 'media',
    },
    {
      name: 'category',
      type: 'text',
      label: 'Category',
    },
    {
      name: 'tags',
      type: 'array',
      label: 'Tags',
      fields: [
        {
          name: 'tag',
          type: 'text',
          label: 'Tag',
          required: true,
        },
      ],
    },
    {
      name: 'author',
      type: 'text',
      label: 'Author',
      admin: {
        description: 'Nama penulis yang tampil di artikel.',
      },
    },
    {
      name: 'publishedDate',
      type: 'date',
      label: 'Published Date',
      admin: {
        date: {
          pickerAppearance: 'dayOnly',
        },
      },
    },
    ...seoFields,
  ],
}
