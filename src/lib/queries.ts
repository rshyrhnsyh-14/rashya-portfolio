import { headers as getHeaders } from 'next/headers'
import { cache } from 'react'
import { getPayload, type Payload } from 'payload'

import config from '@/payload.config'

/**
 * Instance Payload per-request (memoized) + query helpers tahan gagal.
 * Jika database belum siap, website tetap tampil dengan empty state
 * alih-alih error 500 — penting saat setup pertama.
 */

export const getPayloadClient = cache(async (): Promise<Payload | null> => {
  try {
    const payloadConfig = await config
    return await getPayload({ config: payloadConfig })
  } catch (error) {
    console.warn('[queries] Payload belum bisa dijalankan:', (error as Error).message)
    return null
  }
})

export const getCurrentUser = cache(async () => {
  const payload = await getPayloadClient()
  if (!payload) return null

  try {
    const heads = await getHeaders()
    const { user } = await payload.auth({ headers: heads })
    return user ?? null
  } catch {
    return null
  }
})

async function safeQuery<T>(fn: (payload: Payload) => Promise<T>): Promise<T | null> {
  const payload = await getPayloadClient()
  if (!payload) return null

  try {
    return await fn(payload)
  } catch (error) {
    console.warn('[queries] Query gagal:', (error as Error).message)
    return null
  }
}

/* ---------- Media helper ---------- */

export interface MediaAsset {
  id?: number | string
  url?: string | null
  alt?: string | null
  caption?: string | null
  width?: number | null
  height?: number | null
  mimeType?: string | null
}

export function resolveMediaUrl(
  media: string | number | MediaAsset | null | undefined,
): string | null {
  if (!media) return null
  if (typeof media === 'number') return null // hanya ID (depth 0) — tidak ada URL
  if (typeof media === 'string') return media
  return media.url ?? null
}

/* ---------- Globals ---------- */

export async function getSiteSettings(): Promise<Record<string, unknown> | null> {
  return safeQuery((payload) =>
    payload.findGlobal({ slug: 'site-settings', depth: 0 }).then(
      (result) => result as unknown as Record<string, unknown>,
    ),
  )
}

export async function getThemeSettings(): Promise<Record<string, unknown> | null> {
  return safeQuery((payload) =>
    payload.findGlobal({ slug: 'theme-settings', depth: 0 }).then(
      (result) => result as unknown as Record<string, unknown>,
    ),
  )
}

export async function getNavigationSettings(): Promise<Record<string, unknown> | null> {
  return safeQuery((payload) =>
    payload.findGlobal({ slug: 'navigation-settings', depth: 0 }).then(
      (result) => result as unknown as Record<string, unknown>,
    ),
  )
}

export async function getFooterSettings(): Promise<Record<string, unknown> | null> {
  return safeQuery((payload) =>
    payload.findGlobal({ slug: 'footer-settings', depth: 0 }).then(
      (result) => result as unknown as Record<string, unknown>,
    ),
  )
}

export async function getSocialLinks(): Promise<Record<string, unknown> | null> {
  return safeQuery((payload) =>
    payload.findGlobal({ slug: 'social-links', depth: 0 }).then(
      (result) => result as unknown as Record<string, unknown>,
    ),
  )
}

export async function getSeoSettings(): Promise<Record<string, unknown> | null> {
  return safeQuery((payload) =>
    payload.findGlobal({ slug: 'seo-settings', depth: 1 }).then(
      (result) => result as unknown as Record<string, unknown>,
    ),
  )
}

export async function getContactSettings(): Promise<Record<string, unknown> | null> {
  return safeQuery((payload) =>
    payload.findGlobal({ slug: 'contact-settings', depth: 0 }).then(
      (result) => result as unknown as Record<string, unknown>,
    ),
  )
}

export async function getAboutProfile(): Promise<Record<string, unknown> | null> {
  return safeQuery((payload) =>
    payload.findGlobal({ slug: 'about-profile', depth: 1 }).then(
      (result) => result as unknown as Record<string, unknown>,
    ),
  )
}

export async function getHomepageSettings(): Promise<Record<string, unknown> | null> {
  return safeQuery((payload) =>
    payload.findGlobal({ slug: 'homepage-settings', depth: 1 }).then(
      (result) => result as unknown as Record<string, unknown>,
    ),
  )
}

/* ---------- Collections ---------- */

export async function getFeaturedProjects(limit = 6, draft = false) {
  return safeQuery((payload) =>
    payload.find({
      collection: 'projects',
      depth: 1,
      limit,
      draft,
      where: { featured: { equals: true } },
      sort: 'displayOrder',
    }),
  )
}

export async function getAllProjects(draft = false) {
  return safeQuery((payload) =>
    payload.find({
      collection: 'projects',
      depth: 1,
      limit: 100,
      draft,
      where: { _status: { equals: 'published' } },
      sort: 'displayOrder',
    }),
  )
}

export async function getProjectBySlug(slug: string, draft = false) {
  return safeQuery(async (payload) => {
    const result = await payload.find({
      collection: 'projects',
      depth: 1,
      limit: 1,
      draft,
      where: { slug: { equals: slug } },
    })
    return result.docs[0] ?? null
  })
}

export async function getPublishedArticles(limit = 10, draft = false) {
  return safeQuery((payload) =>
    payload.find({
      collection: 'articles',
      depth: 1,
      limit,
      draft,
      where: { _status: { equals: 'published' } },
      sort: '-publishedDate',
    }),
  )
}

export async function getArticleBySlug(slug: string, draft = false) {
  return safeQuery(async (payload) => {
    const result = await payload.find({
      collection: 'articles',
      depth: 1,
      limit: 1,
      draft,
      where: { slug: { equals: slug } },
    })
    return result.docs[0] ?? null
  })
}

export async function getPageBySlug(slug: string, draft = false) {
  return safeQuery(async (payload) => {
    const result = await payload.find({
      collection: 'pages',
      depth: 1,
      limit: 1,
      draft,
      where: { slug: { equals: slug } },
    })
    return result.docs[0] ?? null
  })
}

export async function getSkills() {
  return safeQuery((payload) =>
    payload.find({ collection: 'skills', depth: 0, limit: 100, sort: 'displayOrder' }),
  )
}

export async function getExperiences() {
  return safeQuery((payload) =>
    payload.find({ collection: 'experiences', depth: 1, limit: 50, sort: 'displayOrder' }),
  )
}

export async function getEducations() {
  return safeQuery((payload) =>
    payload.find({ collection: 'education', depth: 0, limit: 50, sort: '-startDate' }),
  )
}

export async function getCertificates() {
  return safeQuery((payload) =>
    payload.find({ collection: 'certificates', depth: 1, limit: 50, sort: '-issueDate' }),
  )
}
