import type { Metadata } from 'next'

import Reveal from '@/components/fx/Reveal'
import ArticleCard, { type ArticleCardData } from '@/components/ui/ArticleCard'
import EmptyState from '@/components/ui/EmptyState'
import SectionHeading from '@/components/ui/SectionHeading'
import { getPublishedArticles } from '@/lib/queries'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Journal',
  description: 'Artikel, catatan, dan tulisan.',
  alternates: { canonical: '/articles' },
}

export default async function ArticlesIndexPage() {
  const result = await getPublishedArticles(50)
  const articles = (result?.docs ?? []) as unknown as ArticleCardData[]

  return (
    <div className="container-rashya pb-24 pt-40">
      <SectionHeading kicker="Journal" title="Semua Artikel" />

      <div className="mt-14">
        {articles.length === 0 ? (
          <EmptyState
            title="Belum ada artikel yang dipublikasikan"
            description="Artikel akan tampil di sini setelah ditulis dan dipublikasikan melalui CMS."
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article, index) => (
              <Reveal key={String(article.id)} delay={Math.min(index * 0.06, 0.4)}>
                <ArticleCard article={article} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
