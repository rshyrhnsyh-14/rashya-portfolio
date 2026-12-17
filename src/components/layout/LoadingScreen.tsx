'use client'

import { useEffect, useState } from 'react'

/**
 * Loading screen pertama kali membuka website.
 * - Indikator spinner tak tentu (bukan fake progress bar).
 * - Sekali per sesi (sessionStorage).
 * - Melebur otomatis; durasi singkat; tanpa JS tampilan disembunyikan (noscript).
 * - prefers-reduced-motion: langsung hilang tanpa animasi.
 */
export default function LoadingScreen() {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const seen = window.sessionStorage.getItem('rashya-loaded')

    if (seen || reducedMotion) {
      // Hilangkan sebelum paint berikutnya, tanpa setState sinkron di effect body
      const raf = requestAnimationFrame(() => setHidden(true))
      return () => cancelAnimationFrame(raf)
    }

    const timer = window.setTimeout(() => {
      setHidden(true)
      window.sessionStorage.setItem('rashya-loaded', '1')
    }, 850)

    return () => window.clearTimeout(timer)
  }, [])

  if (hidden) return null

  return (
    <div
      id="rashya-loading"
      aria-hidden={hidden}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-5"
      style={{
        background: 'var(--color-bg)',
        opacity: hidden ? 0 : 1,
        transition: 'opacity 0.45s ease, visibility 0.45s ease',
      }}
    >
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill="#17211C" />
        <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="13.25" stroke="#304039" strokeWidth="1.5" />
        <text
          x="32"
          y="43"
          textAnchor="middle"
          fill="#789987"
          fontFamily="var(--font-display, sans-serif)"
          fontWeight="800"
          fontSize="30"
        >
          R
        </text>
      </svg>

      <div className="loading-spinner" />

      <noscript>
        <style>{'#rashya-loading{display:none !important}'}</style>
      </noscript>
    </div>
  )
}
