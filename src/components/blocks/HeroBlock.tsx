import Link from 'next/link'
import { ArrowDown } from 'lucide-react'

import Reveal from '@/components/fx/Reveal'
import RoughNotationMark from '@/components/fx/RoughNotationMark'
import VantaNet from '@/components/fx/VantaNet'
import type { HeroSection } from '@/components/blocks/types'

/**
 * Hero — section paling penting.
 * Split layout editorial, Vanta.js NET di background, Rough Notation
 * menyorot kata brand satu kali saat pertama tampil.
 */
export default function HeroBlock({
  section,
  siteName = 'Rashya',
  monogram = 'R',
}: {
  section: HeroSection
  siteName?: string
  monogram?: string
}) {
  const title = (section.title ?? '').trim()
  const words = title.split(/\s+/).filter(Boolean)

  const annotatedTarget = (section.annotatedWord ?? '').trim() || siteName

  // Temukan kata di judul yang cocok dengan target highlight (case-insensitive)
  const annotatedIndex = words.findIndex(
    (word) => word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '') === annotatedTarget.toLowerCase(),
  )
  const fallbackIndex = words.length > 1 ? words.length - 1 : 0

  return (
    <section
      id="hero"
      className="hero-fallback-bg relative flex min-h-[100svh] items-center overflow-hidden"
    >
      <VantaNet className="absolute inset-0 z-0" />

      {/* Overlay gradasi agar teks selalu terbaca */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-b from-bg/40 via-transparent to-bg"
      />

      <div className="container-rashya relative z-[2] grid gap-14 pb-24 pt-36 lg:grid-cols-[1.25fr_0.75fr] lg:items-center lg:gap-8">
        {/* Kolom kiri — tipografi */}
        <div>
          {section.kicker && (
            <Reveal>
              <p className="kicker mb-6">{section.kicker}</p>
            </Reveal>
          )}

          <Reveal delay={0.1}>
            <h1 className="font-display text-[clamp(2.8rem,7vw,5.4rem)] font-extrabold leading-[1.02] tracking-tight text-text">
              {words.map((word, index) =>
                index === (annotatedIndex >= 0 ? annotatedIndex : fallbackIndex) ? (
                  <RoughNotationMark key={`${word}-${index}`} color="#789987" type="underline">
                    {word}
                  </RoughNotationMark>
                ) : (
                  <span key={`${word}-${index}`}>{word} </span>
                ),
              )}
            </h1>
          </Reveal>

          {section.subtitle && (
            <Reveal delay={0.2}>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {section.subtitle}
              </p>
            </Reveal>
          )}

          {(section.primaryCtaLabel || section.secondaryCtaLabel) && (
            <Reveal delay={0.3}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                {section.primaryCtaLabel && (
                  <Link
                    href={section.primaryCtaHref ?? '#projects'}
                    className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-bg transition-all duration-300 hover:bg-accent-2 hover:shadow-[0_0_28px_rgba(178,154,115,0.25)]"
                  >
                    {section.primaryCtaLabel}
                    <ArrowDown
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-y-0.5"
                    />
                  </Link>
                )}
                {section.secondaryCtaLabel && (
                  <Link
                    href={section.secondaryCtaHref ?? '#contact'}
                    className="inline-flex items-center rounded-full border border-border px-6 py-3 text-sm font-medium text-muted transition-all duration-300 hover:border-accent hover:text-accent"
                  >
                    {section.secondaryCtaLabel}
                  </Link>
                )}
              </div>
            </Reveal>
          )}
        </div>

        {/* Kolom kanan — komposisi monogram glass */}
        <Reveal delay={0.35} className="hidden lg:block">
          <div className="relative ml-auto flex h-[420px] w-full max-w-[360px] flex-col justify-between">
            <div className="glass flex aspect-square items-center justify-center rounded-[28px]">
              <span
                aria-hidden="true"
                className="font-display text-[7rem] font-extrabold text-accent/85"
              >
                {monogram}
              </span>
            </div>
            <p className="mt-6 text-right font-mono text-[11px] uppercase tracking-[0.3em] text-muted/80">
              {siteName} — Portfolio
            </p>
          </div>
        </Reveal>
      </div>

      {/* Indikator scroll */}
      <div aria-hidden="true" className="absolute bottom-8 left-1/2 z-[2] -translate-x-1/2">
        <div className="h-10 w-px overflow-hidden bg-border">
          <div className="h-1/2 w-px animate-bounce bg-accent/80" />
        </div>
      </div>
    </section>
  )
}
