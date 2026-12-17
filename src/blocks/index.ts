import type { Block, Field } from 'payload'

/**
 * Page builder RASHYA — block-based.
 * Setiap block bisa: ditambah, dihapus, diurutkan, diaktifkan/dinonaktifkan.
 * Urutan item di field `sections` menentukan urutan tampil di website.
 */

/** Pengaturan tampilan umum untuk semua block. */
const displaySettings: Field[] = [
  {
    name: 'enabled',
    type: 'checkbox',
    label: 'Enabled',
    defaultValue: true,
    admin: {
      position: 'sidebar',
      description: 'Nonaktifkan untuk menyembunyikan section ini tanpa menghapus isinya.',
    },
  },
]

export const heroBlock: Block = {
  slug: 'hero',
  labels: { singular: 'Hero', plural: 'Hero' },
  fields: [
    ...displaySettings,
    {
      name: 'kicker',
      type: 'text',
      label: 'Kicker',
      admin: { description: 'Label kecil di atas judul. Contoh: Personal Portfolio' },
    },
    {
      name: 'title',
      type: 'text',
      label: 'Title',
      required: true,
      admin: { description: 'Judul besar hero. Kata "Rashya" akan otomatis diberi highlight.' },
    },
    {
      name: 'annotatedWord',
      type: 'text',
      label: 'Highlighted Word',
      admin: {
        description: 'Kata di dalam judul yang diberi efek garis highlight. Kosongkan untuk otomatis.',
      },
    },
    {
      name: 'subtitle',
      type: 'textarea',
      label: 'Subtitle',
      maxLength: 400,
    },
    {
      name: 'primaryCtaLabel',
      type: 'text',
      label: 'Primary Button Label',
    },
    {
      name: 'primaryCtaHref',
      type: 'text',
      label: 'Primary Button Link',
      admin: { description: 'Contoh: #projects atau /pages/kontak' },
    },
    {
      name: 'secondaryCtaLabel',
      type: 'text',
      label: 'Secondary Button Label',
    },
    {
      name: 'secondaryCtaHref',
      type: 'text',
      label: 'Secondary Button Link',
    },
  ],
}

export const aboutBlock: Block = {
  slug: 'about',
  labels: { singular: 'About', plural: 'About' },
  fields: [...displaySettings],
}

export const projectsBlock: Block = {
  slug: 'projects',
  labels: { singular: 'Projects', plural: 'Projects' },
  fields: [
    ...displaySettings,
    { name: 'heading', type: 'text', label: 'Heading', defaultValue: 'Featured Projects' },
    {
      name: 'limit',
      type: 'number',
      label: 'Max Projects',
      defaultValue: 6,
      admin: { description: 'Jumlah maksimal proyek featured yang ditampilkan.' },
    },
    {
      name: 'showViewAll',
      type: 'checkbox',
      label: 'Show "View All" Link',
      defaultValue: true,
    },
  ],
}

export const skillsBlock: Block = {
  slug: 'skills',
  labels: { singular: 'Skills', plural: 'Skills' },
  fields: [
    ...displaySettings,
    { name: 'heading', type: 'text', label: 'Heading', defaultValue: 'Skills' },
  ],
}

export const experienceBlock: Block = {
  slug: 'experience',
  labels: { singular: 'Experience', plural: 'Experience' },
  fields: [
    ...displaySettings,
    { name: 'heading', type: 'text', label: 'Heading', defaultValue: 'Experience' },
  ],
}

export const educationBlock: Block = {
  slug: 'education',
  labels: { singular: 'Education', plural: 'Education' },
  fields: [
    ...displaySettings,
    { name: 'heading', type: 'text', label: 'Heading', defaultValue: 'Education' },
  ],
}

export const certificatesBlock: Block = {
  slug: 'certificates',
  labels: { singular: 'Certificates', plural: 'Certificates' },
  fields: [
    ...displaySettings,
    { name: 'heading', type: 'text', label: 'Heading', defaultValue: 'Certificates' },
  ],
}

export const featuresBlock: Block = {
  slug: 'features',
  labels: { singular: 'Features', plural: 'Features' },
  fields: [
    ...displaySettings,
    { name: 'heading', type: 'text', label: 'Heading', defaultValue: 'Features' },
    {
      name: 'items',
      type: 'array',
      label: 'Feature Items',
      fields: [
        { name: 'title', type: 'text', label: 'Title', required: true },
        { name: 'description', type: 'textarea', label: 'Description', maxLength: 300 },
        {
          name: 'lottie',
          type: 'upload',
          label: 'Lottie Animation (JSON)',
          relationTo: 'media',
          admin: {
            description:
              'Upload file JSON animasi Lottie sebagai media. Akan diputar loop dengan kecepatan lambat.',
          },
        },
      ],
    },
  ],
}

export const articlesBlock: Block = {
  slug: 'articles',
  labels: { singular: 'Articles', plural: 'Articles' },
  fields: [
    ...displaySettings,
    { name: 'heading', type: 'text', label: 'Heading', defaultValue: 'Journal' },
    {
      name: 'limit',
      type: 'number',
      label: 'Max Articles',
      defaultValue: 3,
    },
    {
      name: 'showViewAll',
      type: 'checkbox',
      label: 'Show "View All" Link',
      defaultValue: true,
    },
  ],
}

export const contactBlock: Block = {
  slug: 'contact',
  labels: { singular: 'Contact', plural: 'Contact' },
  fields: [
    ...displaySettings,
    { name: 'heading', type: 'text', label: 'Heading', defaultValue: 'Contact' },
  ],
}

export const textBlock: Block = {
  slug: 'text',
  labels: { singular: 'Text', plural: 'Text' },
  fields: [
    ...displaySettings,
    { name: 'heading', type: 'text', label: 'Heading' },
    { name: 'content', type: 'richText', label: 'Content', required: true },
  ],
}

export const ctaBlock: Block = {
  slug: 'cta',
  labels: { singular: 'CTA', plural: 'CTA' },
  fields: [
    ...displaySettings,
    { name: 'heading', type: 'text', label: 'Heading', required: true },
    { name: 'text', type: 'textarea', label: 'Text', maxLength: 300 },
    { name: 'buttonLabel', type: 'text', label: 'Button Label' },
    { name: 'buttonHref', type: 'text', label: 'Button Link' },
  ],
}

/** Semua block yang tersedia untuk Homepage Settings dan Pages. */
export const contentBlocks: Block[] = [
  heroBlock,
  aboutBlock,
  projectsBlock,
  skillsBlock,
  experienceBlock,
  educationBlock,
  certificatesBlock,
  featuresBlock,
  articlesBlock,
  contactBlock,
  textBlock,
  ctaBlock,
]
