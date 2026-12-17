import Link from 'next/link'

import BlockRenderer from '@/components/blocks/BlockRenderer'
import type { HomePageSection } from '@/components/blocks/types'
import EmptyState from '@/components/ui/EmptyState'
import { getHomepageSettings, getSiteSettings } from '@/lib/queries'

export const dynamic = 'force-dynamic'

/**
 * Homepage — seluruh konten berasal dari Homepage Settings (CMS).
 * Website lahir dengan konten kosong: bila belum ada section yang
 * aktif, pengunjung melihat empty state yang dirancang.
 */
export default async function HomePage() {
  const [homepageSettings, siteSettings] = await Promise.all([
    getHomepageSettings(),
    getSiteSettings(),
  ])

  const sections = Array.isArray(homepageSettings?.sections)
    ? (homepageSettings.sections as HomePageSection[])
    : []

  const activeSections = sections.filter((section) => section.enabled !== false)
  const siteName =
    typeof siteSettings?.siteName === 'string' && siteSettings.siteName
      ? siteSettings.siteName
      : 'RASHYA'
  const monogram =
    typeof siteSettings?.monogram === 'string' && siteSettings.monogram ? siteSettings.monogram : 'R'
  const tagline = typeof siteSettings?.tagline === 'string' ? siteSettings.tagline : ''

  if (activeSections.length === 0) {
    return (
      <div className="hero-fallback-bg flex min-h-[100svh] flex-col items-center justify-center gap-8 px-6 text-center">
        <span
          aria-hidden="true"
          className="glass flex h-24 w-24 items-center justify-center rounded-3xl font-display text-4xl font-extrabold text-accent"
        >
          {monogram}
        </span>
        <div>
          <h1 className="font-display text-4xl font-extrabold tracking-[0.18em] text-text sm:text-5xl">
            {siteName}
          </h1>
          {tagline && <p className="mt-4 text-muted">{tagline}</p>}
        </div>
        <EmptyState
          title="Website sedang dalam persiapan"
          description="Konten akan segera tampil di sini. Masuk ke dashboard CMS (/admin) untuk menambahkan section, mengisi konten, lalu publikasikan."
        />
        <p className="text-sm text-muted/70">
          Sudah administrator?{' '}
          <Link href="/admin" className="text-accent underline-offset-4 hover:underline">
            Buka dashboard
          </Link>
        </p>
      </div>
    )
  }

  return <BlockRenderer sections={sections} siteName={siteName} monogram={monogram} />
}
