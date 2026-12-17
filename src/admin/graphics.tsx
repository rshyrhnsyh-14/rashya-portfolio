/**
 * Branding admin panel Payload — monogram R dengan aksen Oxidized Jade.
 * Dua komponen diekspor dari file yang sama:
 * - Logo: dipakai di sidebar admin
 * - Icon: dipakai sebagai favicon admin / ikon kecil
 */
import React from 'react'

export const Logo = () => (
  <div className="admin-logo" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
    <Monogram size={26} />
    <span
      className="admin-logo__wordmark"
      style={{
        fontWeight: 700,
        letterSpacing: '0.22em',
        fontSize: 14,
        color: 'var(--theme-text)',
      }}
    >
      RASHYA
    </span>
  </div>
)

export const Icon = () => <Monogram size={22} />

function Monogram({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      role="presentation"
    >
      <rect width="32" height="32" rx="8" fill="#17211C" />
      <rect x="0.5" y="0.5" width="31" height="31" rx="7.5" stroke="#304039" />
      <text
        x="16"
        y="21.5"
        textAnchor="middle"
        fill="#789987"
        fontFamily="var(--font-display, sans-serif)"
        fontWeight="700"
        fontSize="15"
      >
        R
      </text>
    </svg>
  )
}
