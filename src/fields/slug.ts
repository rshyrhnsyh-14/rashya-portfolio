import type { Field } from 'payload'

/**
 * Slug dengan validasi format (huruf kecil, angka, tanda hubung).
 * Keunikan ditangani lewat opsi `unique: true` pada collection.
 */
export const slugField: Field = {
  name: 'slug',
  type: 'text',
  label: 'Slug',
  required: true,
  unique: true,
  index: true,
  admin: {
    description: 'URL dibentuk dari slug ini. Contoh: proyek-toko-online',
  },
  validate: (value: unknown) => {
    if (typeof value !== 'string' || value.length === 0) {
      return 'Slug wajib diisi'
    }

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) {
      return 'Slug hanya boleh berisi huruf kecil, angka, dan tanda hubung (contoh: proyek-saya)'
    }

    return true
  },
}
