import Image from 'next/image'
import { ShieldCheck } from 'lucide-react'

import Reveal from '@/components/fx/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import type { HeadingSection } from '@/components/blocks/types'
import { formatFullDate } from '@/lib/format'
import { getCertificates, resolveMediaUrl } from '@/lib/queries'

interface CertificateData {
  id: number | string
  name?: string | null
  issuer?: string | null
  credentialId?: string | null
  credentialUrl?: string | null
  issueDate?: string | null
  expirationDate?: string | null
  image?: string | number | { url?: string | null; alt?: string | null } | null
  description?: string | null
}

/** Certificates — grid kartu sertifikat dengan link verifikasi. */
export default async function CertificatesBlock({ section }: { section: HeadingSection }) {
  const result = await getCertificates()
  if (!result || result.docs.length === 0) return null

  const certificates = result.docs as unknown as CertificateData[]

  return (
    <section id="certificates" className="relative bg-bg-secondary py-24 sm:py-32">
      <div className="container-rashya">
        <SectionHeading kicker="Kredensial" title={section.heading ?? 'Certificates'} />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((certificate, index) => {
            const imageUrl = resolveMediaUrl(certificate.image)

            return (
              <Reveal key={String(certificate.id)} delay={Math.min(index * 0.08, 0.4)}>
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-surface">
                  {imageUrl && (
                    <div className="relative aspect-[16/9] bg-bg">
                      <Image
                        src={imageUrl}
                        alt={certificate.name ?? 'Gambar sertifikat'}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                  )}

                  <div className="flex flex-1 flex-col gap-2.5 p-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                      {certificate.issuer}
                    </p>
                    <h3 className="font-display text-lg font-semibold leading-snug text-text">
                      {certificate.name}
                    </h3>
                    {certificate.description && (
                      <p className="text-sm leading-relaxed text-muted">{certificate.description}</p>
                    )}

                    <div className="mt-auto flex flex-col gap-2 pt-4">
                      <p className="font-mono text-[11px] text-muted/80">
                        {certificate.credentialId ? `ID: ${certificate.credentialId}` : ''}
                        {certificate.issueDate
                          ? `${certificate.credentialId ? ' · ' : ''}${formatFullDate(certificate.issueDate)}`
                          : ''}
                      </p>
                      {certificate.credentialUrl && (
                        <a
                          href={certificate.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-2"
                        >
                          <ShieldCheck size={14} /> Verifikasi Kredensial
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
