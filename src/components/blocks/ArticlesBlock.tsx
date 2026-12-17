import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import Reveal from '@/components/fx/Reveal'
import ArticleCard, { type ArticleCardData } from '@/components/ui/ArticleCard'
import SectionHeading from '@/components/ui/SectionHeading'
import type { HeadingSection } from '@/components/blocks/types'
import { getPublishedArticles } from '@/lib/queries'

/** Articles — artikel terbaru yang sudah dipublikasikan. */
export default async function ArticlesBlock({ section }: { section: HeadingSection }) {
  const limit = section.limit ?? 3
  const result = await getPublishedArticles(limit)

  if (!result || result.docs.length === 0) return null

  const articles = result.docs as unknown as ArticleCardData[]

  return (
    <section id="articles" className="relative bg-bg-secondary py-24 sm:py-32">
      <div className="container-rashya">
        <SectionHeading kicker="Journal" title={section.heading ?? 'Journal'} />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, index) => (
            <Reveal key={String(article.id)} delay={Math.min(index * 0.08, 0.4)}>
              <ArticleCard article={article} />
            </Reveal>
          ))}
        </div>

        {section.showViewAll !== false && (
          <Reveal delay={0.2}>
            <div className="mt-12 flex justify-center">
              <Link
                href="/articles"
                className="group inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-muted transition-all duration-300 hover:border-accent hover:text-accent"
              >
                Semua Artikel
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
