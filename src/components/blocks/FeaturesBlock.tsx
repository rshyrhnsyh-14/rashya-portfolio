import { Sparkles } from 'lucide-react'

import LottiePlayer from '@/components/fx/LottiePlayer'
import Reveal from '@/components/fx/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import type { FeaturesSection } from '@/components/blocks/types'
import { resolveMediaUrl, type MediaAsset } from '@/lib/queries'

/**
 * Features dengan dukungan animasi Lottie (JSON dari Media Library).
 * Tanpa animasi, item memakai ikon sederhana — tidak ada dekorasi kosong.
 */
export default async function FeaturesBlock({ section }: { section: FeaturesSection }) {
  const items = section.items ?? []
  if (items.length === 0) return null

  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="container-rashya">
        <SectionHeading kicker="Layanan & Fitur" title={section.heading ?? 'Features'} />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => {
            const lottieMedia = item.lottie as MediaAsset | string | number | null
            const lottieUrl = resolveMediaUrl(lottieMedia)

            return (
              <Reveal key={item.id ?? `feature-${index}`} delay={Math.min(index * 0.09, 0.45)}>
                <article className="flex h-full flex-col items-start gap-4 rounded-2xl border border-border/70 bg-surface p-7 transition-colors duration-500 hover:border-accent/50">
                  {lottieUrl ? (
                    <div className="h-28 w-28">
                      <LottiePlayer animationUrl={lottieUrl} className="h-full w-full" />
                    </div>
                  ) : (
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-border/60 bg-bg text-accent">
                      <Sparkles size={18} />
                    </span>
                  )}

                  <div>
                    <h3 className="font-display text-lg font-semibold text-text">{item.title}</h3>
                    {item.description && (
                      <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                    )}
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
