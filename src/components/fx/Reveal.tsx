'use client'

import { motion, MotionConfig } from 'motion/react'
import type { ReactNode } from 'react'

/**
 * Scroll reveal — fade in + slide, sekali per elemen.
 * MotionConfig reducedMotion="user" menghormati preferensi pengguna:
 * animasi otomatis diganti tampilan akhir tanpa gerakan.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial={{ opacity: 0, y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  )
}
