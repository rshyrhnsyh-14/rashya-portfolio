import type { Metadata } from 'next'
import { Inter, JetBrains_Mono, Syne } from 'next/font/google'
import React from 'react'

import LoadingScreen from '@/components/layout/LoadingScreen'
import SiteFooter from '@/components/layout/SiteFooter'
import SiteNav, { type NavLink } from '@/components/layout/SiteNav'
import {
  getFooterSettings,
  getHomepageSettings,
  getNavigationSettings,
  getSeoSettings,
  getSiteSettings,
  getSocialLinks,
  getThemeSettings,
} from '@/lib/queries'

import './globals.css'

const fontDisplay = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
})

const fontSans = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const fontMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jbmono',
  display: 'swap',
})

const sectionLabels: Record<string, { label: string; href: string }> = {
  hero: { label: 'Home', href: '#hero' },
  about: { label: 'About', href: '#about' },
  projects: { label: 'Projects', href: '#projects' },
  skills: { label: 'Skills', href: '#skills' },
  experience: { label: 'Experience', href: '#experience' },
  education: { label: 'Education', href: '#education' },
  certificates: { label: 'Certificates', href: '#certificates' },
  features: { label: 'Features', href: '#features' },
  articles: { label: 'Journal', href: '#articles' },
  contact: { label: 'Contact', href: '#contact' },
}

export async function generateMetadata(): Promise<Metadata> {
  const [siteSettings, seoSettings] = await Promise.all([getSiteSettings(), getSeoSettings()])

  const siteName =
    typeof siteSettings?.siteName === 'string' && siteSettings.siteName
      ? siteSettings.siteName
      : 'RASHYA'

  const description =
    (typeof seoSettings?.defaultDescription === 'string' && seoSettings.defaultDescription) ||
    (typeof siteSettings?.siteDescription === 'string' && siteSettings.siteDescription) ||
    'Personal portfolio website.'

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

  const ogImageUrl =
    seoSettings?.ogImage && typeof seoSettings.ogImage === 'object'
      ? ((seoSettings.ogImage as { url?: string }).url ?? undefined)
      : undefined

  const twitterHandle =
    typeof seoSettings?.twitterHandle === 'string' ? seoSettings.twitterHandle : undefined

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default:
        (typeof seoSettings?.defaultTitle === 'string' && seoSettings.defaultTitle) ||
        `${siteName} — Personal Portfolio`,
      template: `%s — ${siteName}`,
    },
    description,
    openGraph: {
      type: 'website',
      siteName,
      description,
      url: siteUrl,
      images: ogImageUrl ? [{ url: ogImageUrl }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      site: twitterHandle || undefined,
    },
    alternates: {
      canonical: '/',
    },
  }
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  const [siteSettings, themeSettings, navigationSettings, homepageSettings, footerSettings, socialLinks] =
    await Promise.all([
      getSiteSettings(),
      getThemeSettings(),
      getNavigationSettings(),
      getHomepageSettings(),
      getFooterSettings(),
      getSocialLinks(),
    ])

  const siteName =
    typeof siteSettings?.siteName === 'string' && siteSettings.siteName
      ? siteSettings.siteName
      : 'RASHYA'

  const monogram =
    typeof siteSettings?.monogram === 'string' && siteSettings.monogram
      ? siteSettings.monogram
      : 'R'

  const enableLoadingScreen = themeSettings?.enableLoadingScreen !== false

  // Link navigasi: custom dari CMS, atau otomatis dari section homepage yang aktif
  let navLinks: NavLink[] = []
  const customLinks = Array.isArray(navigationSettings?.links)
    ? (navigationSettings.links as Array<{ label?: string; href?: string }>)
    : []

  if (customLinks.length > 0) {
    navLinks = customLinks
      .filter((link) => link.label && link.href)
      .map((link) => ({ label: link.label as string, href: link.href as string }))
  } else {
    const sections = Array.isArray(homepageSettings?.sections)
      ? (homepageSettings.sections as Array<{ blockType?: string; enabled?: boolean }>)
      : []

    navLinks = sections
      .filter((section) => section.enabled !== false && section.blockType && sectionLabels[section.blockType])
      .map((section) => ({
        label: sectionLabels[section.blockType as string].label,
        href: sectionLabels[section.blockType as string].href,
      }))
  }

  const sectionIds = navLinks
    .filter((link) => link.href.startsWith('#'))
    .map((link) => link.href.slice(1))

  const socialItems = Array.isArray(socialLinks?.items)
    ? (socialLinks.items as Array<{ platform?: string; url?: string; label?: string }>)
    : []

  return (
    <html lang="id" className={`${fontDisplay.variable} ${fontSans.variable} ${fontMono.variable}`}>
      <body className="flex min-h-screen flex-col bg-bg text-text antialiased">
        {enableLoadingScreen && <LoadingScreen />}
        <SiteNav brand={siteName} monogram={monogram} links={navLinks} sectionIds={sectionIds} />
        <main className="flex-1">{children}</main>
        <SiteFooter
          siteName={siteName}
          monogram={monogram}
          footerSettings={footerSettings}
          socialItems={socialItems}
        />
      </body>
    </html>
  )
}
