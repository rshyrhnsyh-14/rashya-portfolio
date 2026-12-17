import Link from 'next/link'
import {
  AtSign,
  Briefcase,
  Camera,
  Code,
  Globe,
  Mail,
  Palette,
  Play,
  type LucideIcon,
} from 'lucide-react'

// lucide v1 tidak lagi menyediakan ikon brand — dipakai ikon generik
const platformIcons: Record<string, LucideIcon> = {
  github: Code,
  linkedin: Briefcase,
  instagram: Camera,
  twitter: AtSign,
  dribbble: Palette,
  youtube: Play,
  email: Mail,
  globe: Globe,
}

interface SocialItem {
  platform?: string
  url?: string
  label?: string
}

export default function SiteFooter({
  siteName,
  monogram,
  footerSettings,
  socialItems,
}: {
  siteName: string
  monogram: string
  footerSettings: Record<string, unknown> | null
  socialItems: SocialItem[]
}) {
  const year = new Date().getFullYear()
  const customCopyright =
    typeof footerSettings?.copyrightLine === 'string' && footerSettings.copyrightLine
  const footerNote =
    typeof footerSettings?.footerNote === 'string' ? footerSettings.footerNote : ''
  const extraLinks = Array.isArray(footerSettings?.links)
    ? (footerSettings.links as Array<{ label?: string; href?: string }>)
    : []

  return (
    <footer className="mt-auto border-t border-border/60 bg-bg-secondary">
      <div className="container-rashya flex flex-col gap-8 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface font-display text-base font-bold text-accent"
            >
              {monogram}
            </span>
            <div>
              <p className="font-display text-sm font-bold tracking-[0.28em] text-text">
                {siteName}
              </p>
              {footerNote && <p className="mt-2 max-w-xs text-sm text-muted">{footerNote}</p>}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {socialItems.length > 0 && (
              <ul className="flex flex-wrap gap-2">
                {socialItems.map((item, index) => {
                  const Icon = platformIcons[item.platform ?? 'globe'] ?? Globe
                  return (
                    <li key={`${item.platform}-${index}`}>
                      <a
                        href={
                          item.platform === 'email'
                            ? `mailto:${item.url}`
                            : (item.url ?? '#')
                        }
                        target={item.platform === 'email' ? undefined : '_blank'}
                        rel="noopener noreferrer"
                        aria-label={item.label ?? item.platform ?? 'Social link'}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-border/70 text-muted transition-all duration-300 hover:border-accent hover:text-accent"
                      >
                        <Icon size={16} />
                      </a>
                    </li>
                  )
                })}
              </ul>
            )}

            {extraLinks.length > 0 && (
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {extraLinks.map((link, index) =>
                  link.label && link.href ? (
                    <li key={`${link.label}-${index}`}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted transition-colors hover:text-accent"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ) : null,
                )}
              </ul>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-border/50 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">
            {customCopyright ?? `© ${year} ${siteName}`}
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted/70">
            Next.js · Payload CMS · Supabase
          </p>
        </div>
      </div>
    </footer>
  )
}
