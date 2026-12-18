/**
 * Loading state level (frontend) — tampil saat route server-rendered
 * sedang menunggu data (mis. query CMS). Kerangka minimal, tanpa JS.
 */
export default function Loading() {
  return (
    <div
      className="flex min-h-[60vh] flex-col items-center justify-center gap-4"
      role="status"
      aria-live="polite"
    >
      <span
        className="h-10 w-10 animate-pulse rounded-full bg-border"
        aria-hidden="true"
      />
      <span className="text-sm text-muted">Memuat…</span>
    </div>
  )
}
