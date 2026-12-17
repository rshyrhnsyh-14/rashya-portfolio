import Image from 'next/image'
import Link from 'next/link'
import { resolveMediaUrl, type MediaAsset } from '@/lib/queries'
import { formatFullDate } from '@/lib/format'

export interface ArticleCardData {
  id: number | string
  title?: string | null
  slug?: string | null
  excerpt?: string | null
  category?: string | null
  publishedDate?: string | null
  coverImage?: string | number | MediaAsset | null
}

/** Kartu artikel untuk block Articles dan halaman index. */
export default function ArticleCard({ article }: { article: ArticleCardData }) {
  const coverUrl = resolveMediaUrl(article.coverImage)

  return (
    <Link
      href={`/articles/${article.slug ?? ''}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-surface transition-all duration-500 hover:border-accent/50 hover:shadow-[0_18px_50px_rgba(0,0,0,0.4)]"
    >
      {coverUrl && (
        <div className="relative aspect-[16/9] overflow-hidden bg-bg-secondary">
          <Image
            src={coverUrl}
            alt={article.title ?? 'Cover artikel'}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col gap-2.5 p-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
          {[article.category, article.publishedDate ? formatFullDate(article.publishedDate) : '']
            .filter(Boolean)
            .join(' · ')}
        </p>
        <h3 className="font-display text-xl font-semibold leading-snug text-text transition-colors duration-300 group-hover:text-accent">
          {article.title}
        </h3>
        {article.excerpt && (
          <p className="line-clamp-3 text-sm leading-relaxed text-muted">{article.excerpt}</p>
        )}
        <span className="mt-auto pt-4 text-sm font-medium text-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          Baca selengkapnya →
        </span>
      </div>
    </Link>
  )
}
