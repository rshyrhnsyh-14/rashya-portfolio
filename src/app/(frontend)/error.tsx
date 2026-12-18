'use client'

import Link from 'next/link'

/**
 * Error boundary level (frontend). UI dalam Bahasa Indonesia, tanpa
 * detail teknis yang bocor ke pengunjung. Pesan error asli hanya dicatat
 * di log server (search engine tidak melihat halaman ini karena dinamis).
 */
export default function FrontendError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-6 py-24 text-center">
      <p className="text-xs font-medium uppercase tracking-[0.3em] text-muted">Error</p>
      <h1 className="max-w-xl text-3xl font-semibold text-text sm:text-4xl">
        Sesuatu tidak berjalan semestinya
      </h1>
      <p className="max-w-md text-sm leading-relaxed text-muted">
        Halaman gagal dimuat. Ini bisa terjadi ketika server sedang sibuk atau
        konten sedang diperbarui. Silakan coba lagi.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="rounded-full border border-border px-5 py-2 text-sm font-medium text-text transition-colors hover:bg-border/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Coba lagi
        </button>
        <Link
          href="/"
          className="rounded-full bg-accent px-5 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Kembali ke beranda
        </Link>
      </div>
    </div>
  )
}
