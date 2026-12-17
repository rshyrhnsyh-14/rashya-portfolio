import Reveal from '@/components/fx/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import type { HeadingSection } from '@/components/blocks/types'
import { formatRange } from '@/lib/format'
import { getEducations } from '@/lib/queries'

interface EducationData {
  id: number | string
  institution?: string | null
  degree?: string | null
  fieldOfStudy?: string | null
  description?: string | null
  startDate?: string | null
  endDate?: string | null
}

/** Education — riwayat pendidikan dengan layout baris editorial. */
export default async function EducationBlock({ section }: { section: HeadingSection }) {
  const result = await getEducations()
  if (!result || result.docs.length === 0) return null

  const educations = result.docs as unknown as EducationData[]

  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="container-rashya">
        <SectionHeading kicker="Pendidikan" title={section.heading ?? 'Education'} />

        <ul className="mt-14 flex flex-col divide-y divide-border/60 border-y border-border/60">
          {educations.map((education, index) => (
            <li key={String(education.id)}>
              <Reveal delay={Math.min(index * 0.08, 0.35)}>
                <div className="grid gap-3 py-8 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-text sm:text-xl">
                      {education.institution}
                    </h3>
                    <p className="mt-1.5 text-sm text-accent">
                      {[education.degree, education.fieldOfStudy].filter(Boolean).join(' — ')}
                    </p>
                    {education.description && (
                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                        {education.description}
                      </p>
                    )}
                  </div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted sm:text-right">
                    {formatRange(education.startDate, education.endDate)}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
