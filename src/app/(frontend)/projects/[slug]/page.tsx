import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'

import Reveal from '@/components/fx/Reveal'
import EmptyState from '@/components/ui/EmptyState'
import { getCurrentUser, getProjectBySlug, resolveMediaUrl } from '@/lib/queries'

export const dynamic = 'force-dynamic'

interface PageProps {
  params: Promise<{ slug: string }>
}

/** Preview draft: admin yang login bisa melihat konten draft. */
async function loadProject(slug: string) {
  const user = await getCurrentUser()
  const draft = Boolean(user)
  return getProjectBySlug(slug, draft)
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const project = await getProjectBySlug(slug)

  if (!project) return { title: 'Proyek tidak ditemukan' }

  const data = project as unknown as {
    title?: string
    shortDescription?: string
    seo?: { metaTitle?: string; metaDescription?: string; ogImage?: { url?: string } | null }
    thumbnail?: { url?: string } | null
  }

  const title = data.seo?.metaTitle || data.title || 'Proyek'
  const description = data.seo?.metaDescription || data.shortDescription || undefined
  const ogImage = data.seo?.ogImage?.url ?? data.thumbnail?.url ?? undefined

  return {
    title,
    description,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      title,
      description,
      images: ogImage ? [{ url: ogImage }] : undefined,
    },
  }
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params
  const project = await loadProject(slug)

  if (!project) notFound()

  const data = project as unknown as {
    id: number | string
    title?: string
    slug?: string
    shortDescription?: string
    detailedDescription?: string
    category?: string
    projectUrl?: string
    repositoryUrl?: string
    _status?: string
    thumbnail?: { url?: string; alt?: string } | null
    gallery?: Array<{ url?: string; alt?: string } | number | string> | null
    technologies?: Array<{ name?: string }> | null
  }

  const thumbnailUrl = resolveMediaUrl(data.thumbnail as never)
  const technologies = (data.technologies ?? []).map((tech) => tech.name).filter(Boolean)

  // Proyek draft hanya boleh terlihat oleh admin (dicek saat query)
  if (data._status === 'draft') {
    // user sudah diverifikasi login di loadProject; jika draft lolos berarti admin
  }

  return (
    <div className="container-rashya pb-24 pt-40">
      <Reveal>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft size={15} /> Semua Proyek
        </Link>
      </Reveal>

      <Reveal delay={0.1}>
        <header className="mt-10">
          {data.category && (
            <p className="kicker mb-4">{data.category}</p>
          )}
          <h1 className="max-w-4xl font-display text-4xl font-extrabold leading-tight text-text sm:text-5xl">
            {data.title}
          </h1>
          {data.shortDescription && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              {data.shortDescription}
            </p>
          )}

          {(data.projectUrl || data.repositoryUrl) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {data.projectUrl && (
                <a
                  href={data.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-bg transition-all duration-300 hover:bg-accent-2"
                >
                  Lihat Proyek <ArrowUpRight size={15} />
                </a>
              )}
              {data.repositoryUrl && (
                <a
                  href={data.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-muted transition-all duration-300 hover:border-accent hover:text-accent"
                >
                  Repository <ArrowUpRight size={15} />
                </a>
              )}
            </div>
          )}

          {technologies.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-border/60 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>
          )}
        </header>
      </Reveal>

      {thumbnailUrl && (
        <Reveal delay={0.2}>
          <div className="relative mt-14 aspect-[16/9] overflow-hidden rounded-2xl border border-border">
            <Image
              src={thumbnailUrl}
              alt={data.title ?? 'Thumbnail proyek'}
              fill
              sizes="(max-width: 1200px) 100vw, 1152px"
              className="object-cover"
              priority
            />
          </div>
        </Reveal>
      )}

      {data.detailedDescription ? (
        <Reveal delay={0.25}>
          <div className="mt-14 max-w-3xl">
            <p className="whitespace-pre-line leading-relaxed text-muted">
              {data.detailedDescription}
            </p>
          </div>
        </Reveal>
      ) : (
        <div className="mt-14 max-w-3xl">
          <EmptyState
            title="Deskripsi lengkap belum diisi"
            description="Tambahkan detailed description melalui CMS untuk melengkapi halaman proyek ini."
          />
        </div>
      )}

      {Array.isArray(data.gallery) && data.gallery.length > 0 && (
        <Reveal delay={0.3}>
          <div className="mt-16">
            <h2 className="kicker mb-8">Gallery</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {data.gallery.map((item, index) => {
                const url = resolveMediaUrl(item as never)
                if (!url) return null

                return (
                  <div
                    key={`gallery-${index}`}
                    className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border/70"
                  >
                    <Image
                      src={url}
                      alt={data.title ?? 'Galeri proyek'}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                )
              })}
            </div>
          </div>
        </Reveal>
      )}
    </div>
  )
}
