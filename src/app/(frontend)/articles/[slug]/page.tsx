import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'

import Reveal from '@/components/fx/Reveal'
import RichTextRenderer from '@/components/richtext/RichTextRenderer'
import { formatFullDate } from '@/lib/format'
import { getArticleBySlug, getCurrentUser, resolveMediaUrl } from '@/lib/queries'

export const dynamic = 'force-dynamic'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticleBySlug(slug)

  if (!article) return { title: 'Artikel tidak ditemukan' }

  const data = article as unknown as {
    title?: string
    excerpt?: string
    seo?: { metaTitle?: string; metaDescription?: string; ogImage?: { url?: string } | null }
    coverImage?: { url?: string } | null
  }

  const title = data.seo?.metaTitle || data.title || 'Artikel'
  const description = data.seo?.metaDescription || data.excerpt || undefined
  const ogImage = data.seo?.ogImage?.url ?? data.coverImage?.url ?? undefined

  return {
    title,
    description,
    alternates: { canonical: `/articles/${slug}` },
    openGraph: {
      title,
      description,
      images: ogImage ? [{ url: ogImage }] : undefined,
      type: 'article',
    },
  }
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const { slug } = await params
  const user = await getCurrentUser()
  const article = await getArticleBySlug(slug, Boolean(user))

  if (!article) notFound()

  const data = article as unknown as {
    title?: string
    excerpt?: string
    content?: unknown
    author?: string
    category?: string
    publishedDate?: string
    tags?: Array<{ tag?: string }> | null
    coverImage?: { url?: string; alt?: string } | null
  }

  const coverUrl = resolveMediaUrl(data.coverImage as never)
  const tags = (data.tags ?? []).map((tag) => tag.tag).filter(Boolean)

  return (
    <div className="container-rashya pb-24 pt-40">
      <Reveal>
        <Link
          href="/articles"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft size={15} /> Semua Artikel
        </Link>
      </Reveal>

      <Reveal delay={0.1}>
        <header className="mx-auto mt-10 max-w-3xl text-center">
          <p className="kicker mb-4">
            {[data.category, data.publishedDate ? formatFullDate(data.publishedDate) : '', data.author]
              .filter(Boolean)
              .join(' · ')}
          </p>
          <h1 className="font-display text-4xl font-extrabold leading-tight text-text sm:text-5xl">
            {data.title}
          </h1>
          {data.excerpt && <p className="mt-6 text-lg text-muted">{data.excerpt}</p>}
        </header>
      </Reveal>

      {coverUrl && (
        <Reveal delay={0.2}>
          <div className="relative mx-auto mt-14 aspect-[16/9] max-w-4xl overflow-hidden rounded-2xl border border-border">
            <Image
              src={coverUrl}
              alt={data.title ?? 'Cover artikel'}
              fill
              sizes="(max-width: 1200px) 100vw, 900px"
              className="object-cover"
              priority
            />
          </div>
        </Reveal>
      )}

      <Reveal delay={0.25}>
        <div className="mx-auto mt-14 max-w-3xl">
          <RichTextRenderer data={data.content} />
        </div>
      </Reveal>

      {tags.length > 0 && (
        <Reveal delay={0.3}>
          <div className="mx-auto mt-14 max-w-3xl">
            <h2 className="kicker mb-5">Tags</h2>
            <ul className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-border/60 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      )}
    </div>
  )
}
