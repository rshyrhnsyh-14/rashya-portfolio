import type { GlobalConfig } from 'payload'

import { contentBlocks } from '@/blocks'

/**
 * Homepage Settings — page builder untuk halaman depan.
 * Tambah, urutkan, aktifkan/nonaktifkan section sesuai kebutuhan.
 * Section tanpa konten tidak akan tampil ke pengunjung.
 */
export const HomepageSettings: GlobalConfig = {
  slug: 'homepage-settings',
  admin: {
    group: 'Configuration',
    description:
      'Atur seluruh section homepage di sini. Urutan daftar = urutan tampil di website.',
  },
  fields: [
    {
      name: 'sections',
      type: 'blocks',
      label: 'Homepage Sections',
      blocks: contentBlocks,
    },
  ],
}
