/**
 * Dashboard Overview Widget — data nyata dari database (Local API).
 * Tampil di beranda admin sebagai widget dashboard bawaan Payload.
 *
 * Statistik dihitung langsung dari database; tidak ada angka fiktif.
 */
import Link from 'next/link'
import React from 'react'
import { getPayload } from 'payload'
import type { CollectionSlug } from 'payload'
import config from '@payload-config'

type CollectionStat = {
  slug: CollectionSlug
  label: string
  total: number
}

async function safeCount(collection: CollectionSlug): Promise<number> {
  try {
    const payload = await getPayload({ config })
    const result = await payload.count({ collection, overrideAccess: true })
    return result.totalDocs
  } catch {
    return -1
  }
}

async function safeDraftCount(collection: CollectionSlug): Promise<number> {
  try {
    const payload = await getPayload({ config })
    const result = await payload.count({
      collection,
      where: { _status: { equals: 'draft' } },
      overrideAccess: true,
    })
    return result.totalDocs
  } catch {
    return -1
  }
}

async function recentItems(): Promise<
  Array<{ collection: string; title: string; updatedAt: string; href: string }>
> {
  try {
    const payload = await getPayload({ config })
    const slugs: CollectionSlug[] = ['projects', 'articles', 'pages']

    const results = await Promise.all(
      slugs.map((collection) =>
        payload
          .find({
            collection,
            limit: 3,
            depth: 0,
            sort: '-updatedAt',
            overrideAccess: true,
          })
          .catch(() => null),
      ),
    )

    const items: Array<{ collection: string; title: string; updatedAt: string; href: string }> = []

    for (let index = 0; index < results.length; index += 1) {
      const result = results[index]
      if (!result) continue

      const collection = slugs[index]

      for (const doc of result.docs) {
        const title = (doc as { title?: string }).title ?? '(tanpa judul)'
        items.push({
          collection,
          title,
          updatedAt: String((doc as { updatedAt?: string }).updatedAt ?? ''),
          href: `/admin/collections/${collection}/${doc.id}`,
        })
      }
    }

    items.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())

    return items.slice(0, 6)
  } catch {
    return []
  }
}

export const OverviewWidget = async () => {
  const contentSlugs: Array<[CollectionSlug, string]> = [
    ['projects', 'Projects'],
    ['articles', 'Articles'],
    ['pages', 'Pages'],
    ['skills', 'Skills'],
    ['experiences', 'Experiences'],
    ['education', 'Education'],
    ['certificates', 'Certificates'],
    ['contact-messages', 'Messages'],
  ]

  const stats: CollectionStat[] = await Promise.all(
    contentSlugs.map(async ([slug, label]) => ({
      slug,
      label,
      total: await safeCount(slug),
    })),
  )

  const [projectDrafts, articleDrafts, pageDrafts] = await Promise.all([
    safeDraftCount('projects'),
    safeDraftCount('articles'),
    safeDraftCount('pages'),
  ])

  const recent = await recentItems()

  const cardStyle: React.CSSProperties = {
    background: 'var(--theme-elevation-50)',
    border: '1px solid var(--theme-elevation-100)',
    borderRadius: 'var(--style-radius-m, 8px)',
    padding: '16px',
  }

  const labelStyle: React.CSSProperties = {
    fontSize: 12,
    color: 'var(--theme-text-muted, var(--theme-elevation-400))',
  }

  const numberStyle: React.CSSProperties = {
    fontSize: 26,
    fontWeight: 700,
    lineHeight: 1.2,
    color: 'var(--theme-text)',
  }

  const statValue = (value: number) => (value < 0 ? '—' : value)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Content Summary</h2>
        <p style={{ fontSize: 12, color: 'var(--theme-elevation-400)' }}>
          Statistik langsung dari database website.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
          gap: 10,
        }}
      >
        {stats.map((stat) => (
          <Link
            key={stat.slug}
            href={`/admin/collections/${stat.slug}`}
            style={{ ...cardStyle, textDecoration: 'none' }}
          >
            <div style={labelStyle}>{stat.label}</div>
            <div style={numberStyle}>{statValue(stat.total)}</div>
          </Link>
        ))}
      </div>

      <div>
        <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Draft Content</h3>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {[
            { label: 'Project drafts', value: projectDrafts, href: 'projects' },
            { label: 'Article drafts', value: articleDrafts, href: 'articles' },
            { label: 'Page drafts', value: pageDrafts, href: 'pages' },
          ].map((d) => (
            <div key={d.label} style={cardStyle}>
              <div style={labelStyle}>{d.label}</div>
              <div style={{ ...numberStyle, fontSize: 20 }}>{statValue(d.value)}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Recent Updates</h3>
        {recent.length === 0 ? (
          <p style={{ fontSize: 12, color: 'var(--theme-elevation-400)' }}>
            Belum ada konten. Mulai dengan membuat proyek atau artikel pertama Anda.
          </p>
        ) : (
          <ul
            style={{
              listStyle: 'none',
              margin: 0,
              padding: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
            }}
          >
            {recent.map((item, index) => (
              <li key={`${item.collection}-${index}`} style={{ fontSize: 13 }}>
                <Link href={item.href} style={{ textDecoration: 'none' }}>
                  <strong>{item.title}</strong>
                  <span style={labelStyle}> — {new Date(item.updatedAt).toLocaleString('id-ID')}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Quick Actions</h3>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {[
            { label: '+ New Project', href: '/admin/collections/projects/create' },
            { label: '+ New Article', href: '/admin/collections/articles/create' },
            { label: 'Edit Homepage', href: '/admin/globals/homepage-settings' },
            { label: 'Site Settings', href: '/admin/globals/site-settings' },
            { label: 'Media Library', href: '/admin/collections/media' },
          ].map((action) => (
            <Link
              key={action.href}
              href={action.href}
              style={{
                ...cardStyle,
                padding: '8px 14px',
                fontSize: 13,
                textDecoration: 'none',
                fontWeight: 600,
                color: 'var(--theme-text)',
              }}
            >
              {action.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
