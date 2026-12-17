import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="hero-fallback-bg flex min-h-[100svh] flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="kicker">Error 404</p>
      <h1 className="font-display text-6xl font-extrabold text-text sm:text-7xl">404</h1>
      <p className="max-w-md text-muted">
        Halaman yang Anda cari tidak ditemukan atau belum dipublikasikan.
      </p>
      <Link
        href="/"
        className="mt-2 inline-flex items-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-bg transition-all duration-300 hover:bg-accent-2"
      >
        Kembali ke Beranda
      </Link>
    </div>
  )
}
