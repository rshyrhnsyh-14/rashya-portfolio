import type { Access, PayloadRequest } from 'payload'

/**
 * Hanya administrator yang sudah login.
 * Dipakai untuk operasi tulis di seluruh collections.
 */
export const authenticated: Access = ({ req }) => Boolean(req.user)

/**
 * Public boleh membaca konten berstatus `published`,
 * administrator boleh membaca semuanya (termasuk draft).
 * Dipakai untuk collections yang mengaktifkan draft.
 */
export const authenticatedOrPublished: Access = ({ req }) => {
  if (req.user) return true

  return {
    _status: {
      equals: 'published',
    },
  }
}

/**
 * Collection users: user pertama boleh dibuat oleh siapa saja
 * (bootstrap administrator pertama), setelah itu hanya admin.
 * Ini menonaktifkan pendaftaran admin publik secara permanen.
 * Catatan: harus sync-return Promise<boolean> karena collection auth.
 */
export const firstUserOrAuthenticated = async ({
  req,
}: {
  req: PayloadRequest
}): Promise<boolean> => {
  const totalUsers = await req.payload.count({ collection: 'users', overrideAccess: true })

  if (totalUsers.totalDocs === 0) return true

  return Boolean(req.user)
}
