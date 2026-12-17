import Reveal from '@/components/fx/Reveal'
import RichTextRenderer from '@/components/richtext/RichTextRenderer'
import type { TextSection } from '@/components/blocks/types'

/** Custom text block — konten bebas dengan rich text editor. */
export default function TextBlock({ section }: { section: TextSection }) {
  if (!section.content) return null

  return (
    <section className="relative py-20 sm:py-28">
      <div className="container-rashya">
        <Reveal>
          <div className="mx-auto max-w-3xl">
            {section.heading && (
              <h2 className="mb-8 font-display text-3xl font-bold text-text">
                {section.heading}
              </h2>
            )}
            <RichTextRenderer data={section.content} />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
