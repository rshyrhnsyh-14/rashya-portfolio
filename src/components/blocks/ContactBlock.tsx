import { Mail, MapPin, Phone } from 'lucide-react'

import Reveal from '@/components/fx/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import ContactForm from '@/components/blocks/ContactForm'
import type { HeadingSection } from '@/components/blocks/types'
import { getContactSettings } from '@/lib/queries'

const availabilityLabels: Record<string, string> = {
  open_to_work: 'Open to Work',
  open_to_freelance: 'Open to Freelance',
  busy: 'Busy',
  not_available: 'Not Available',
}

/** Contact — info kontak + form (pesan tersimpan di CMS, tanpa email provider). */
export default async function ContactBlock({ section }: { section: HeadingSection }) {
  const settings = (await getContactSettings()) as Record<string, unknown> | null

  if (!settings) return null

  const email = typeof settings.email === 'string' ? settings.email : ''
  const phone = typeof settings.phone === 'string' ? settings.phone : ''
  const location = typeof settings.location === 'string' ? settings.location : ''
  const availabilityStatus =
    typeof settings.availabilityStatus === 'string' ? settings.availabilityStatus : ''
  const customLabel =
    typeof settings.customAvailabilityLabel === 'string'
      ? settings.customAvailabilityLabel
      : ''
  const showForm = settings.showContactForm !== false
  const formNote = typeof settings.formNote === 'string' ? settings.formNote : ''

  const availabilityLabel =
    availabilityStatus === 'custom' ? customLabel : (availabilityLabels[availabilityStatus] ?? '')

  const hasInfo = Boolean(email || phone || location || availabilityLabel)
  if (!hasInfo && !showForm) return null

  const infoRows = [
    { icon: Mail, label: 'Email', value: email, href: email ? `mailto:${email}` : null },
    { icon: Phone, label: 'Phone', value: phone, href: phone ? `tel:${phone}` : null },
    { icon: MapPin, label: 'Location', value: location, href: null },
  ].filter((row) => row.value)

  return (
    <section id="contact" className="relative bg-bg-secondary py-24 sm:py-32">
      <div className="container-rashya">
        <SectionHeading kicker="Hubungi" title={section.heading ?? 'Contact'} />

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          {/* Info */}
          <Reveal>
            <div className="flex flex-col gap-6">
              {availabilityLabel && (
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-accent">
                  <span aria-hidden="true" className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                  </span>
                  {availabilityLabel}
                </span>
              )}

              {infoRows.length > 0 && (
                <ul className="flex flex-col gap-4">
                  {infoRows.map((row) => {
                    const Icon = row.icon

                    return (
                      <li key={row.label}>
                        <a
                          href={row.href ?? undefined}
                          className={`flex items-center gap-4 rounded-xl border border-border/60 bg-surface px-5 py-4 transition-colors duration-300 ${
                            row.href ? 'hover:border-accent/50' : 'cursor-default'
                          }`}
                        >
                          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-bg text-accent">
                            <Icon size={15} />
                          </span>
                          <span>
                            <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                              {row.label}
                            </span>
                            <span className="text-sm text-text">{row.value}</span>
                          </span>
                        </a>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>
          </Reveal>

          {/* Form */}
          {showForm && (
            <Reveal delay={0.15}>
              <ContactForm note={formNote} />
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
