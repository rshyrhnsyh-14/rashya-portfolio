import type { MetadataRoute } from 'next'

import { getAllProjects, getPublishedArticles } from '@/lib/queries'

/**
 * Sitemap dinamis: halaman utama + proyek dan artikel yang dipublikasikan.
 * Jika database belum siap, sitemap tetap valid berisi halaman utama.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, '')

  const entries: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}/`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${siteUrl}/projects`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/articles`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
  ]

  try {
    const [projects, articles] = await Promise.all([getAllProjects(), getPublishedArticles(100)])

    for (const project of projects?.docs ?? []) {
      const data = project as unknown as { slug?: string; updatedAt?: string }
      if (!data.slug) continue
      entries.push({
        url: `${siteUrl}/projects/${data.slug}`,
        lastModified: data.updatedAt ? new Date(data.updatedAt) : undefined,
        priority: 0.7,
      })
    }

    for (const article of articles?.docs ?? []) {
      const data = article as unknown as { slug?: string; updatedAt?: string }
      if (!data.slug) continue
      entries.push({
        url: `${siteUrl}/articles/${data.slug}`,
        lastModified: data.updatedAt ? new Date(data.updatedAt) : undefined,
        priority: 0.6,
      })
    }
  } catch {
    // database belum siap — kembalikan sitemap dasar saja
  }

  return entries
}
