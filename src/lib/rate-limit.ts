/**
 * Rate limiting sederhana berbasis memori untuk route handler publik.
 *
 * CATATAN SERVERLESS: pada Vercel, map ini hidup per-instance function.
 * Untuk portfolio personal dengan trafik wajar, ini sudah memadai
 * sebagai lapisan pertama. Perlindungan tambahan: honeypot field
 * dan validasi server-side di /api/contact.
 */

const WINDOW_MS = 10 * 60 * 1000 // 10 menit
const MAX_REQUESTS = 8

const buckets = new Map<string, number[]>()

function prune(now: number): void {
  for (const [key, timestamps] of buckets) {
    const alive = timestamps.filter((ts) => now - ts < WINDOW_MS)

    if (alive.length === 0) {
      buckets.delete(key)
    } else {
      buckets.set(key, alive)
    }
  }
}

/** Kembalikan true apabila request masih dalam batas. */
export function rateLimit(identifier: string): boolean {
  const now = Date.now()
  prune(now)

  const timestamps = (buckets.get(identifier) ?? []).filter((ts) => now - ts < WINDOW_MS)

  if (timestamps.length >= MAX_REQUESTS) {
    return false
  }

  timestamps.push(now)
  buckets.set(identifier, timestamps)

  return true
}
