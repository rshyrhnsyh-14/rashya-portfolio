const MONTHS_ID = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
]

/** Format tanggal menjadi "Mei 2024" (bulan-tahun) untuk timeline. */
export function formatMonthYear(value?: string | Date | null): string {
  if (!value) return ''
  const date = typeof value === 'string' ? new Date(value) : value
  if (Number.isNaN(date.getTime())) return ''
  return `${MONTHS_ID[date.getMonth()]} ${date.getFullYear()}`
}

/** Format tanggal lengkap "17 Desember 2026". */
export function formatFullDate(value?: string | Date | null): string {
  if (!value) return ''
  const date = typeof value === 'string' ? new Date(value) : value
  if (Number.isNaN(date.getTime())) return ''
  return `${date.getDate()} ${MONTHS_ID[date.getMonth()]} ${date.getFullYear()}`
}

/** Rentang waktu timeline: "Jan 2024 — Sekarang" atau "Jan 2023 — Mei 2024". */
export function formatRange(
  start?: string | Date | null,
  end?: string | Date | null,
  isCurrentlyActive?: boolean | null,
): string {
  const startText = formatMonthYear(start)
  const endText = isCurrentlyActive ? 'Sekarang' : formatMonthYear(end)

  if (!startText && !endText) return ''
  if (!endText) return startText
  if (!startText) return endText

  return `${startText} — ${endText}`
}
