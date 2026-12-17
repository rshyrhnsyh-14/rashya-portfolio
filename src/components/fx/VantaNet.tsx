'use client'

import { useEffect, useRef } from 'react'

type VantaEffectLike = { destroy: () => void }

type VantaGlobal = {
  THREE?: unknown
  VANTA?: {
    NET?: (options: Record<string, unknown>) => VantaEffectLike
  }
}

/**
 * Vanta.js NET background untuk hero.
 *
 * Aturan implementasi:
 * - Dynamic import: three + vanta hanya dimuat saat komponen ini dipasang di hero.
 * - Hanya berjalan ketika hero terlihat (IntersectionObserver).
 * - Fallback CSS: ketika WebGL tidak tersedia atau prefers-reduced-motion,
 *   komponen tidak melakukan inisialisasi apa pun — gradasi fallback
 *   dari section hero (hero-fallback-bg) otomatis terlihat.
 */
export default function VantaNet({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const effectRef = useRef<VantaEffectLike | null>(null)
  const initingRef = useRef(false)
  const unavailableRef = useRef(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let cancelled = false

    const supportsWebGL = (): boolean => {
      try {
        const canvas = document.createElement('canvas')
        return Boolean(canvas.getContext('webgl') ?? canvas.getContext('experimental-webgl'))
      } catch {
        return false
      }
    }

    if (reducedMotion || !supportsWebGL()) {
      // Tidak init apa pun — fallback CSS hero yang tampil
      unavailableRef.current = true
      return
    }

    const destroyEffect = () => {
      if (effectRef.current) {
        try {
          effectRef.current.destroy()
        } catch {
          // efek mungkin sudah hancur
        }
        effectRef.current = null
      }
    }

    const initEffect = async () => {
      if (cancelled || effectRef.current || initingRef.current || unavailableRef.current) return
      initingRef.current = true

      try {
        const w = window as unknown as VantaGlobal

        const threeModule = await import('three')
        w.THREE = (threeModule as unknown as { default?: unknown }).default ?? threeModule

        await import('vanta/dist/vanta.net.min.js')
        if (cancelled) return

        const net = w.VANTA?.NET
        if (net && container) {
          effectRef.current = net({
            el: container,
            THREE: w.THREE,
            mouseControls: true,
            touchControls: false,
            gyroControls: false,
            minHeight: 200,
            minWidth: 200,
            scale: 1,
            scaleMobile: 1,
            color: 0x789987,
            backgroundColor: 0x090f0d,
            points: 14,
            spacing: 20,
            maxDistance: 24,
            showParticles: false,
          })
        }
      } catch {
        // gagal init (misal WebGL gagal saat runtime) — fallback CSS tetap tampil
        unavailableRef.current = true
      } finally {
        initingRef.current = false
      }
    }

    // Hanya aktif ketika hero terlihat
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            void initEffect()
          } else {
            destroyEffect()
          }
        }
      },
      { threshold: 0.05 },
    )

    observer.observe(container)

    return () => {
      cancelled = true
      observer.disconnect()
      destroyEffect()
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className={className}
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}
    />
  )
}
