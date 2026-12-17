import type { ReactNode } from 'react'

import AboutBlock from '@/components/blocks/AboutBlock'
import ArticlesBlock from '@/components/blocks/ArticlesBlock'
import CertificatesBlock from '@/components/blocks/CertificatesBlock'
import ContactBlock from '@/components/blocks/ContactBlock'
import CtaBlock from '@/components/blocks/CtaBlock'
import EducationBlock from '@/components/blocks/EducationBlock'
import ExperienceBlock from '@/components/blocks/ExperienceBlock'
import FeaturesBlock from '@/components/blocks/FeaturesBlock'
import HeroBlock from '@/components/blocks/HeroBlock'
import ProjectsBlock from '@/components/blocks/ProjectsBlock'
import SkillsBlock from '@/components/blocks/SkillsBlock'
import TextBlock from '@/components/blocks/TextBlock'
import type { HomePageSection } from '@/components/blocks/types'

/**
 * Render sections homepage sesuai urutan block di CMS.
 * Block yang dinonaktifkan (enabled = false) tidak dirender.
 */
export default async function BlockRenderer({
  sections,
  siteName,
  monogram,
}: {
  sections: HomePageSection[]
  siteName?: string
  monogram?: string
}) {
  const nodes: ReactNode[] = []

  for (const section of sections) {
    if (section.enabled === false) continue

    switch (section.blockType) {
      case 'hero':
        nodes.push(
          <HeroBlock
            key={`hero-${nodes.length}`}
            section={section}
            siteName={siteName}
            monogram={monogram}
          />,
        )
        break
      case 'about':
        nodes.push(<AboutBlock key={`about-${nodes.length}`} />)
        break
      case 'projects':
        nodes.push(
          <ProjectsBlock
            key={`projects-${nodes.length}`}
            section={section}
          />,
        )
        break
      case 'skills':
        nodes.push(<SkillsBlock key={`skills-${nodes.length}`} section={section} />)
        break
      case 'experience':
        nodes.push(
          <ExperienceBlock key={`experience-${nodes.length}`} section={section} />,
        )
        break
      case 'education':
        nodes.push(
          <EducationBlock key={`education-${nodes.length}`} section={section} />,
        )
        break
      case 'certificates':
        nodes.push(
          <CertificatesBlock key={`certificates-${nodes.length}`} section={section} />,
        )
        break
      case 'features':
        nodes.push(
          <FeaturesBlock key={`features-${nodes.length}`} section={section} />,
        )
        break
      case 'articles':
        nodes.push(
          <ArticlesBlock key={`articles-${nodes.length}`} section={section} />,
        )
        break
      case 'contact':
        nodes.push(<ContactBlock key={`contact-${nodes.length}`} section={section} />)
        break
      case 'text':
        nodes.push(<TextBlock key={`text-${nodes.length}`} section={section} />)
        break
      case 'cta':
        nodes.push(<CtaBlock key={`cta-${nodes.length}`} section={section} />)
        break
      default:
        // blockType tidak dikenal (misal dari versi lama) — lewati dengan aman
        break
    }
  }

  return <>{nodes}</>
}
