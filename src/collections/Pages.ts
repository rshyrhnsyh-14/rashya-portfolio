import type { CollectionConfig } from 'payload'

import { authenticatedOrPublished } from '@/lib/access'
import { contentBlocks } from '@/blocks'
import { seoFields } from '@/fields/seo'
import { slugField } from '@/fields/slug'

export const Pages: CollectionConfig = {
  slug: 'pages',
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
    description: 'Halaman tambahan dengan page builder (block-based), contoh: /pages/tentang-saya.',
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
      name: 'sections',
      type: 'blocks',
      label: 'Sections / Blocks',
      blocks: contentBlocks,
      required: true,
    },
    {
      name: 'publishedDate',
      type: 'date',
      label: 'Published Date',
      admin: {
        position: 'sidebar',
        date: {
          pickerAppearance: 'dayOnly',
        },
      },
    },
    ...seoFields,
  ],
}
