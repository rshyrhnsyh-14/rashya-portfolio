import Image from 'next/image'
import { ArrowUpRight, MapPin } from 'lucide-react'

import Reveal from '@/components/fx/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import { getAboutProfile, resolveMediaUrl } from '@/lib/queries'

/**
 * About — konten diambil dari global "about-profile".
 * Bila profil belum diisi sama sekali, section disembunyikan dari pengunjung.
 */
export default async function AboutBlock() {
  const profile = (await getAboutProfile()) as Record<string, unknown> | null

  if (!profile) return null

  const fullName = typeof profile.fullName === 'string' ? profile.fullName : ''
  const role = typeof profile.role === 'string' ? profile.role : ''
  const location = typeof profile.location === 'string' ? profile.location : ''
  const shortBio = typeof profile.shortBio === 'string' ? profile.shortBio : ''
  const resumeUrl = typeof profile.resumeUrl === 'string' ? profile.resumeUrl : ''
  const portraitUrl = resolveMediaUrl(profile.portrait as never)
  const highlights = Array.isArray(profile.highlights)
    ? (profile.highlights as Array<{ text?: string | null }>).map((h) => h.text ?? '').filter(Boolean)
    : []

  const hasContent = Boolean(fullName || shortBio || portraitUrl)
  if (!hasContent) return null

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="container-rashya">
        <SectionHeading kicker="Tentang Saya" title="About" />

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Portrait */}
          {portraitUrl && (
            <Reveal>
              <div className="relative mx-auto w-full max-w-md lg:mx-0">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-[28px] border border-border/60 bg-surface/40"
                />
                <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] border border-border">
                  <Image
                    src={portraitUrl}
                    alt={fullName ? `Foto ${fullName}` : 'Foto profil'}
                    fill
                    sizes="(max-width: 1024px) 90vw, 420px"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>
          )}

          {/* Teks */}
          <div className={portraitUrl ? '' : 'lg:col-span-2'}>
            <Reveal delay={0.15}>
              {fullName && (
                <h3 className="font-display text-3xl font-bold text-text sm:text-4xl">
                  {fullName}
                </h3>
              )}
              {role && <p className="mt-2 text-lg text-accent">{role}</p>}
              {location && (
                <p className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-muted">
                  <MapPin size={13} /> {location}
                </p>
              )}
              {shortBio && (
                <p className="mt-6 max-w-2xl leading-relaxed text-muted">{shortBio}</p>
              )}
            </Reveal>

            {highlights.length > 0 && (
              <Reveal delay={0.25}>
                <ul className="mt-8 flex flex-col gap-3">
                  {highlights.map((text, index) => (
                    <li key={`${text}-${index}`} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span className="text-sm leading-relaxed text-text/90">{text}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}

            {resumeUrl && (
              <Reveal delay={0.35}>
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-9 inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-text transition-all duration-300 hover:border-accent hover:text-accent"
                >
                  Lihat Resume <ArrowUpRight size={15} />
                </a>
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
