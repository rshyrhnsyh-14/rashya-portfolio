import Image from 'next/image'

import Reveal from '@/components/fx/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import type { HeadingSection } from '@/components/blocks/types'
import { formatRange } from '@/lib/format'
import { getExperiences, resolveMediaUrl } from '@/lib/queries'

interface ExperienceData {
  id: number | string
  position?: string | null
  organization?: string | null
  description?: string | null
  startDate?: string | null
  endDate?: string | null
  currentlyActive?: boolean | null
  media?: string | number | { url?: string | null; alt?: string | null } | null
}

/** Experience — timeline pengalaman organisasi / pekerjaan. */
export default async function ExperienceBlock({ section }: { section: HeadingSection }) {
  const result = await getExperiences()
  if (!result || result.docs.length === 0) return null

  const experiences = result.docs as unknown as ExperienceData[]

  return (
    <section id="experience" className="relative bg-bg-secondary py-24 sm:py-32">
      <div className="container-rashya">
        <SectionHeading kicker="Perjalanan" title={section.heading ?? 'Experience'} />

        <div className="relative mt-14">
          {/* Garis timeline */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[7px] top-2 w-px bg-gradient-to-b from-accent/60 via-border to-transparent sm:left-[9px]"
          />

          <ul className="flex flex-col gap-12">
            {experiences.map((experience, index) => {
              const mediaUrl = resolveMediaUrl(experience.media)

              return (
                <li key={String(experience.id)}>
                  <Reveal delay={Math.min(index * 0.08, 0.4)}>
                    <div className="relative pl-10 sm:pl-14">
                      {/* Titik timeline */}
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 sm:h-[19px] sm:w-[19px] ${
                          experience.currentlyActive
                            ? 'border-accent bg-accent/40 shadow-[0_0_12px_rgba(120,153,135,0.6)]'
                            : 'border-border bg-bg'
                        }`}
                      />

                      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                        <h3 className="font-display text-xl font-semibold text-text">
                          {experience.position}
                        </h3>
                        <p className="text-sm font-medium text-accent">{experience.organization}</p>
                      </div>

                      <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.18em] text-muted">
                        {formatRange(
                          experience.startDate,
                          experience.endDate,
                          experience.currentlyActive,
                        )}
                      </p>

                      {experience.description && (
                        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
                          {experience.description}
                        </p>
                      )}

                      {mediaUrl && (
                        <div className="mt-5 h-36 w-72 overflow-hidden rounded-xl border border-border/70">
                          <Image
                            src={mediaUrl}
                            alt={experience.position ?? 'Media pengalaman'}
                            width={576}
                            height={288}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      )}
                    </div>
                  </Reveal>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
