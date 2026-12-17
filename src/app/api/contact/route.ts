import { NextResponse } from 'next/server'

import { rateLimit } from '@/lib/rate-limit'

/**
 * POST /api/contact
 * Menyimpan pesan contact form ke collection contact-messages.
 *
 * Keamanan:
 * - Validasi server-side (panjang, format email).
 * - Rate limiting per-IP (in-memory, 8 request / 10 menit).
 * - Honeypot field "website": bot yang mengisinya diabaikan diam-diam.
 * - Route handler berjalan server-side dan memanggil Local API dengan
 *   overrideAccess; REST create publik untuk collection ini ditutup.
 */
export async function POST(request: Request) {
  try {
    // Rate limit
    const forwardedFor = request.headers.get('x-forwarded-for')
    const ip = forwardedFor?.split(',')[0]?.trim() ?? request.headers.get('x-real-ip') ?? 'unknown'

    if (!rateLimit(ip)) {
      return NextResponse.json(
        { ok: false, error: 'Terlalu banyak pesan dikirim. Coba lagi dalam beberapa menit.' },
        { status: 429 },
      )
    }

    let body: unknown

    try {
      body = await request.json()
    } catch {
      return NextResponse.json({ ok: false, error: 'Format permintaan tidak valid.' }, { status: 400 })
    }

    const data = body as {
      name?: unknown
      email?: unknown
      subject?: unknown
      message?: unknown
      website?: unknown
    }

    // Honeypot — bot terdeteksi, balas sukses palsu
    if (typeof data.website === 'string' && data.website.length > 0) {
      return NextResponse.json({ ok: true })
    }

    // Validasi server-side
    const name = typeof data.name === 'string' ? data.name.trim() : ''
    const email = typeof data.email === 'string' ? data.email.trim() : ''
    const subject = typeof data.subject === 'string' ? data.subject.trim() : ''
    const message = typeof data.message === 'string' ? data.message.trim() : ''

    const errors: string[] = []

    if (name.length === 0 || name.length > 100) {
      errors.push('Nama wajib diisi (maksimal 100 karakter).')
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push('Format email tidak valid.')
    }

    if (subject.length > 150) {
      errors.push('Subjek maksimal 150 karakter.')
    }

    if (message.length === 0 || message.length > 5000) {
      errors.push('Pesan wajib diisi (maksimal 5000 karakter).')
    }

    if (errors.length > 0) {
      return NextResponse.json({ ok: false, error: errors.join(' ') }, { status: 400 })
    }

    // Simpan ke CMS melalui Local API (server-side)
    const { getPayloadClient } = await import('@/lib/queries')
    const payload = await getPayloadClient()

    if (!payload) {
      return NextResponse.json(
        { ok: false, error: 'Layanan belum siap. Coba lagi nanti.' },
        { status: 503 },
      )
    }

    await payload.create({
      collection: 'contact-messages',
      data: {
        senderName: name,
        email,
        subject: subject || '(tanpa subjek)',
        message,
        read: false,
      },
      overrideAccess: true,
      draft: false,
    })

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('[api/contact]', (error as Error).message)
    return NextResponse.json(
      { ok: false, error: 'Terjadi kesalahan internal. Coba lagi nanti.' },
      { status: 500 },
    )
  }
}

export function GET() {
  return NextResponse.json({ ok: false, error: 'Method tidak diizinkan' }, { status: 405 })
}
