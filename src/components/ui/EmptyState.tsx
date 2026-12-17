import type { ReactNode } from 'react'

/**
 * Empty state yang dirancang — dipakai saat halaman/halaman detail
 * tidak memiliki konten yang dipublikasikan.
 */
export default function EmptyState({
  title,
  description,
  icon,
}: {
  title: string
  description?: string
  icon?: ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-border bg-surface/40 px-8 py-16 text-center">
      {icon}
      <div>
        <h3 className="font-display text-lg font-semibold text-text">{title}</h3>
        {description && <p className="mt-2 max-w-md text-sm text-muted">{description}</p>}
      </div>
    </div>
  )
}
