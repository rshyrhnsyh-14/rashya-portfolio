'use client'

import { annotate } from 'rough-notation'
import { useEffect, useRef, type ReactNode } from 'react'

type RoughNotationType = 'underline' | 'box'

/**
 * Efek highlight Rough Notation (satu kali animasi saat pertama terlihat).
 * Fallback: garis bawah statis saat prefers-reduced-motion atau tanpa JS.
 */
export default function RoughNotationMark({
  children,
  color = '#789987',
  type = 'underline',
}: {
  children: ReactNode
  color?: string
  type?: RoughNotationType
}) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion) {
      el.classList.add('rn-static-underline')
      return
    }

    const annotation = annotate(el, {
      type,
      color,
      strokeWidth: 2,
      padding: type === 'box' ? 6 : 3,
      animationDuration: 900,
      iterations: 1,
      multiline: false,
    })

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            // Animasi berjalan sekali, tidak berulang setiap scroll
            annotation.show()
            observer.disconnect()
          }
        }
      },
      { threshold: 0.4 },
    )

    observer.observe(el)

    return () => observer.disconnect()
  }, [color, type])

  return (
    <span ref={ref} className="inline-block">
      {children}
    </span>
  )
}
