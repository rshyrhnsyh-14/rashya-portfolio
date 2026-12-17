import type { MediaAsset } from '@/lib/queries'

/**
 * Tipe struktural untuk data section (blocks) dari CMS.
 * Sengaja dibuat mandiri agar renderer tidak bergantung pada nama
 * tipe hasil generate — strukturnya identik dengan field di src/blocks.
 */

export interface BaseSection {
  id?: string
  blockType: string
  enabled?: boolean
}

export interface HeroSection extends BaseSection {
  blockType: 'hero'
  kicker?: string | null
  title?: string | null
  annotatedWord?: string | null
  subtitle?: string | null
  primaryCtaLabel?: string | null
  primaryCtaHref?: string | null
  secondaryCtaLabel?: string | null
  secondaryCtaHref?: string | null
}

/** Tipe block yang memakai heading + opsi daftar. */
export type HeadingBlockType =
  | 'about'
  | 'projects'
  | 'skills'
  | 'experience'
  | 'education'
  | 'certificates'
  | 'articles'
  | 'contact'

export interface HeadingSection extends BaseSection {
  blockType: HeadingBlockType
  heading?: string | null
  limit?: number | null
  showViewAll?: boolean | null
}

export interface FeaturesSection extends BaseSection {
  blockType: 'features'
  heading?: string | null
  items?: Array<{
    id?: string
    title?: string | null
    description?: string | null
    lottie?: string | number | MediaAsset | null
  }> | null
}

export interface TextSection extends BaseSection {
  blockType: 'text'
  heading?: string | null
  content?: unknown
}

export interface CtaSection extends BaseSection {
  blockType: 'cta'
  heading?: string | null
  text?: string | null
  buttonLabel?: string | null
  buttonHref?: string | null
}

export type HomePageSection =
  | HeroSection
  | HeadingSection
  | FeaturesSection
  | TextSection
  | CtaSection
