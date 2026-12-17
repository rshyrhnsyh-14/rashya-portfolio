import Link from 'next/link'

import Reveal from '@/components/fx/Reveal'
import type { CtaSection } from '@/components/blocks/types'

/** CTA — panel glass dengan satu ajakan tindakan. */
export default function CtaBlock({ section }: { section: CtaSection }) {
  if (!section.heading) return null

  return (
    <section className="relative py-20 sm:py-28">
      <div className="container-rashya">
        <Reveal>
          <div className="glass relative overflow-hidden rounded-[28px] px-8 py-14 text-center sm:px-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 -top-24 h-48 bg-[radial-gradient(ellipse_at_center,rgba(120,153,135,0.14),transparent_70%)]"
            />
            <h2 className="font-display text-3xl font-bold text-text sm:text-4xl">
              {section.heading}
            </h2>
            {section.text && (
              <p className="mx-auto mt-4 max-w-xl text-muted">{section.text}</p>
            )}
            {section.buttonLabel && (
              <Link
                href={section.buttonHref ?? '#contact'}
                className="mt-9 inline-flex items-center rounded-full bg-accent px-7 py-3 text-sm font-semibold text-bg transition-all duration-300 hover:bg-accent-2"
              >
                {section.buttonLabel}
              </Link>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
