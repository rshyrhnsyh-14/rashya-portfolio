'use client'

import { useState, type FormEvent } from 'react'

type FormStatus = 'idle' | 'sending' | 'success' | 'error'

/**
 * Contact form publik.
 * - Menyimpan pesan langsung ke CMS (tanpa layanan email berbayar).
 * - Honeypot field anti-spam sederhana.
 * - Validasi server-side tetap berjalan di /api/contact.
 */
export default function ContactForm({ note }: { note?: string }) {
  const [status, setStatus] = useState<FormStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)

    setStatus('sending')
    setErrorMessage('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          subject: formData.get('subject'),
          message: formData.get('message'),
          website: formData.get('website'), // honeypot
        }),
      })

      const data = (await response.json()) as { ok?: boolean; error?: string }

      if (!response.ok || !data.ok) {
        setStatus('error')
        setErrorMessage(data.error ?? 'Terjadi kesalahan. Coba lagi nanti.')
        return
      }

      setStatus('success')
      form.reset()
    } catch {
      setStatus('error')
      setErrorMessage('Tidak dapat menghubungi server. Periksa koneksi internet Anda.')
    }
  }

  const inputClass =
    'w-full rounded-xl border border-border bg-bg/60 px-4 py-3 text-sm text-text placeholder:text-muted/60 transition-colors duration-300 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/40'
  const labelClass = 'mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-muted'

  if (status === 'success') {
    return (
      <div className="glass flex flex-col items-start gap-3 rounded-2xl p-8">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/15 text-accent">
          ✓
        </span>
        <h3 className="font-display text-lg font-semibold text-text">Pesan Terkirim</h3>
        <p className="text-sm text-muted">
          Terima kasih! Pesan Anda sudah masuk dan akan saya baca segera.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-2 text-sm font-medium text-accent underline-offset-4 hover:underline"
        >
          Kirim pesan lain
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="glass flex flex-col gap-4 rounded-2xl p-7 sm:p-8" noValidate>
      {note && <p className="text-sm text-muted">{note}</p>}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            Nama *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            maxLength={100}
            placeholder="Nama Anda"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClass}>
            Email *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={200}
            placeholder="nama@email.com"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className={labelClass}>
          Subjek
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          maxLength={150}
          placeholder="Tentang apa pesan ini?"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="contact-message" className={labelClass}>
          Pesan *
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          maxLength={5000}
          rows={5}
          placeholder="Tulis pesan Anda di sini…"
          className={`${inputClass} resize-y`}
        />
      </div>

      {/* Honeypot — tersembunyi dari manusia, berisi untuk bot */}
      <div aria-hidden="true" style={{ position: 'absolute', left: -9999, top: -9999 }}>
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status === 'error' && (
        <p role="alert" className="rounded-xl border border-red-900/40 bg-red-950/30 px-4 py-3 text-sm text-red-300">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="mt-1 inline-flex items-center justify-center rounded-full bg-accent px-7 py-3 text-sm font-semibold text-bg transition-all duration-300 hover:bg-accent-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === 'sending' ? 'Mengirim…' : 'Kirim Pesan'}
      </button>
    </form>
  )
}
