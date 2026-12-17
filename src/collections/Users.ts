import type { CollectionConfig, PayloadRequest } from 'payload'

/**
 * Administrator utama website.
 *
 * Keamanan:
 * - User pertama boleh dibuat lewat /admin (bootstrap), setelah itu
 *   pendaftaran admin baru ditutup untuk publik (lihat access.create).
 * - Tidak ada default password; password dibuat saat bootstrap pertama.
 * - Percobaan login dibatasi (maxLoginAttempts) dengan masa kunci akun.
 */

const authenticatedBoolean = async ({ req }: { req: PayloadRequest }): Promise<boolean> =>
  Boolean(req.user)

const firstUserOrAuthenticated = async ({ req }: { req: PayloadRequest }): Promise<boolean> => {
  const totalUsers = await req.payload.count({ collection: 'users', overrideAccess: true })

  if (totalUsers.totalDocs === 0) return true

  return Boolean(req.user)
}

export const Users: CollectionConfig = {
  slug: 'users',
  auth: {
    maxLoginAttempts: 5,
    lockTime: 1000 * 60 * 10,
    tokenExpiration: 60 * 60 * 24 * 7,
  },
  access: {
    create: firstUserOrAuthenticated,
    read: authenticatedBoolean,
    update: authenticatedBoolean,
    delete: authenticatedBoolean,
    admin: authenticatedBoolean,
  },
  admin: {
    useAsTitle: 'email',
    group: 'System',
    description:
      'Administrator website. User pertama dibuat sekali saja melalui halaman /admin; setelah itu pendaftaran publik ditutup.',
  },
  fields: [
    {
      name: 'fullName',
      type: 'text',
      label: 'Nama Lengkap',
    },
    {
      name: 'role',
      type: 'select',
      label: 'Role',
      defaultValue: 'administrator',
      options: [
        { label: 'Administrator', value: 'administrator' },
        { label: 'Editor', value: 'editor' },
      ],
      admin: {
        description: 'Pada tahap awal hanya ada satu administrator utama.',
      },
    },
  ],
}
