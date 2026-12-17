'use client'

import { useEffect, useRef, useState } from 'react'

/** Struktur minimal animasi Lottie JSON yang valid. */
type AnimationData = Record<string, unknown> & { layers?: unknown }

type LottieInstance = {
  play: () => void
  pause: () => void
  setSpeed: (speed: number) => void
  goToAndStop: (frame: number, isFrame: boolean) => void
  destroy: () => void
}

/**
 * Pemain animasi Lottie (lottie-web).
 * - Loop dengan kecepatan lambat dan elegan (0.6x).
 * - Berhenti otomatis saat elemen tidak terlihat (lazy).
 * - prefers-reduced-motion: tampilkan frame statis pertama.
 * - Data animasi dapat diberikan langsung atau lewat URL (media CMS).
 */
export default function LottiePlayer({
  animationData,
  animationUrl,
  className,
}: {
  animationData?: AnimationData | null
  animationUrl?: string | null
  className?: string
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const instanceRef = useRef<LottieInstance | null>(null)
  const [loadedData, setLoadedData] = useState<AnimationData | null>(animationData ?? null)

  useEffect(() => {
    let active = true

    if (!loadedData && animationUrl) {
      fetch(animationUrl)
        .then((response) => {
          if (!response.ok) throw new Error('gagal memuat lottie')
          return response.json()
        })
        .then((json: unknown) => {
          if (!active) return
          setLoadedData(json as AnimationData)
        })
        .catch(() => {
          if (!active) return
          setLoadedData(null)
        })
    }

    return () => {
      active = false
    }
  }, [animationUrl, loadedData])

  useEffect(() => {
    const container = containerRef.current
    if (!container || !loadedData) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let cancelled = false

    const load = async () => {
      try {
        const lottie = (await import('lottie-web')).default
        if (cancelled || !containerRef.current) return

        const instance = lottie.loadAnimation({
          container: containerRef.current,
          renderer: 'svg',
          loop: true,
          autoplay: false,
          animationData: loadedData,
        })

        instance.setSpeed(0.6)
        instanceRef.current = instance

        if (reducedMotion) {
          instance.goToAndStop(0, true)
          return
        }

        const observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                instance.play()
              } else {
                instance.pause()
              }
            }
          },
          { threshold: 0.1 },
        )

        observer.observe(containerRef.current)
      } catch {
        // gagal memuat animasi — biarkan container kosong
      }
    }

    void load()

    return () => {
      cancelled = true
      if (instanceRef.current) {
        instanceRef.current.destroy()
        instanceRef.current = null
      }
    }
  }, [loadedData])

  if (!animationData && !animationUrl) return null

  return (
    <div
      ref={containerRef}
      className={className}
      aria-hidden="true"
      style={{ pointerEvents: 'none' }}
    />
  )
}
