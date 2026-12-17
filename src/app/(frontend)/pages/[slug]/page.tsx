import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import BlockRenderer from '@/components/blocks/BlockRenderer'
import type { HomePageSection } from '@/components/blocks/types'
import { getCurrentUser, getPageBySlug, getSiteSettings } from '@/lib/queries'

export const dynamic = 'force-dynamic'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const page = await getPageBySlug(slug)

  if (!page) return { title: 'Halaman tidak ditemukan' }

  const data = page as unknown as {
    title?: string
    seo?: { metaTitle?: string; metaDescription?: string; ogImage?: { url?: string } | null }
  }

  return {
    title: data.seo?.metaTitle || data.title || 'Halaman',
    description: data.seo?.metaDescription || undefined,
    alternates: { canonical: `/pages/${slug}` },
    openGraph: {
      title: data.seo?.metaTitle || data.title || 'Halaman',
      images: data.seo?.ogImage?.url ? [{ url: data.seo.ogImage.url }] : undefined,
    },
  }
}

/** Halaman custom dari collection Pages (page builder). */
export default async function CustomPage({ params }: PageProps) {
  const { slug } = await params
  const user = await getCurrentUser()
  const page = await getPageBySlug(slug, Boolean(user))

  if (!page) notFound()

  const data = page as unknown as { sections?: HomePageSection[] | null; title?: string }
  const [siteSettings] = await Promise.all([getSiteSettings()])

  const siteName =
    typeof siteSettings?.siteName === 'string' && siteSettings.siteName ? siteSettings.siteName : 'RASHYA'
  const monogram =
    typeof siteSettings?.monogram === 'string' && siteSettings.monogram ? siteSettings.monogram : 'R'

  const sections = data.sections ?? []

  if (sections.length === 0) {
    notFound()
  }

  return (
    <div className="pt-24">
      <BlockRenderer sections={sections} siteName={siteName} monogram={monogram} />
    </div>
  )
}
