'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'

import { cn } from '@/lib/cn'

export interface NavLink {
  label: string
  href: string
}

/**
 * Floating navigation dengan liquid glass.
 * - Scroll-aware: memadat saat scroll.
 * - Active section indicator (IntersectionObserver).
 * - Mobile menu glass panel.
 * - Tidak ada tombol Admin di navigation publik.
 */
export default function SiteNav({
  brand,
  monogram,
  links,
  sectionIds,
}: {
  brand: string
  monogram: string
  links: NavLink[]
  sectionIds: string[]
}) {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (sectionIds.length === 0) return

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (sections.length === 0) return

    observerRef.current?.disconnect()

    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )

    for (const section of sections) observerRef.current.observe(section)

    return () => observerRef.current?.disconnect()
  }, [sectionIds])

  // Tutup menu mobile dengan Escape
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:pt-6">
      <nav
        aria-label="Navigasi utama"
        className={cn(
          'glass-strong flex items-center gap-2 rounded-full transition-all duration-500',
          scrolled ? 'px-3 py-2 shadow-[0_10px_40px_rgba(0,0,0,0.45)]' : 'px-4 py-3',
        )}
      >
        <Link
          href="/"
          className="flex items-center gap-2.5 pr-2"
          onClick={() => setMenuOpen(false)}
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface font-display text-sm font-bold text-accent"
          >
            {monogram}
          </span>
          <span className="font-display text-sm font-bold tracking-[0.28em] text-text">
            {brand}
          </span>
        </Link>

        <span aria-hidden="true" className="hidden h-4 w-px bg-border md:block" />

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const anchorId = link.href.startsWith('#') ? link.href.slice(1) : null
            const isActive = anchorId ? activeSection === anchorId : false

            return (
              <li key={`${link.label}-${link.href}`}>
                <a
                  href={link.href}
                  className={cn(
                    'rounded-full px-3.5 py-1.5 text-[13px] transition-colors duration-300',
                    isActive
                      ? 'bg-surface text-accent'
                      : 'text-muted hover:bg-surface/60 hover:text-text',
                  )}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          className="ml-1 flex h-8 w-8 items-center justify-center rounded-full text-muted transition-colors hover:text-text md:hidden"
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {/* Mobile glass panel */}
      {menuOpen && (
        <div
          className="glass-strong absolute inset-x-4 top-[72px] rounded-2xl p-4 md:hidden"
          role="dialog"
          aria-label="Menu navigasi"
        >
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={`${link.label}-${link.href}-m`}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-4 py-3 text-sm text-muted transition-colors hover:bg-surface hover:text-text"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
