import type { GlobalConfig } from 'payload'

/** Profil pribadi — konten section About. Kosong = section disembunyikan. */
export const AboutProfile: GlobalConfig = {
  slug: 'about-profile',
  admin: {
    group: 'Configuration',
    description: 'Profil untuk section About. Isi minimal satu field agar section tampil.',
  },
  fields: [
    { name: 'fullName', type: 'text', label: 'Full Name', maxLength: 120 },
    { name: 'role', type: 'text', label: 'Role / Title', maxLength: 120 },
    { name: 'location', type: 'text', label: 'Location', maxLength: 120 },
    {
      name: 'shortBio',
      type: 'textarea',
      label: 'Short Bio',
      maxLength: 600,
      admin: { description: 'Ditampilkan di section About homepage.' },
    },
    {
      name: 'longBio',
      type: 'richText',
      label: 'Long Bio',
      admin: { description: 'Versi lengkap untuk halaman profil yang lebih detail.' },
    },
    { name: 'portrait', type: 'upload', label: 'Portrait Photo', relationTo: 'media' },
    {
      name: 'resumeUrl',
      type: 'text',
      label: 'Resume URL',
      admin: { description: 'Link CV/resume (Google Drive, Notion, dsb.)' },
    },
    {
      name: 'highlights',
      type: 'array',
      label: 'Highlights',
      fields: [{ name: 'text', type: 'text', label: 'Text', required: true, maxLength: 200 }],
    },
  ],
}
