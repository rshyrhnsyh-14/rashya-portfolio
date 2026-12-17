import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import Reveal from '@/components/fx/Reveal'
import ProjectCard, { type ProjectCardData } from '@/components/ui/ProjectCard'
import SectionHeading from '@/components/ui/SectionHeading'
import type { HeadingSection } from '@/components/blocks/types'
import { getFeaturedProjects } from '@/lib/queries'

/** Featured Projects — hanya proyek yang ditandai Featured dan sudah publish. */
export default async function ProjectsBlock({ section }: { section: HeadingSection }) {
  const limit = section.limit ?? 6
  const result = await getFeaturedProjects(limit)

  if (!result || result.docs.length === 0) return null

  const projects = result.docs as unknown as ProjectCardData[]

  return (
    <section id="projects" className="relative bg-bg-secondary py-24 sm:py-32">
      <div className="container-rashya">
        <SectionHeading kicker="Portofolio" title={section.heading ?? 'Featured Projects'} />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={String(project.id)} delay={Math.min(index * 0.08, 0.4)}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        {section.showViewAll !== false && (
          <Reveal delay={0.2}>
            <div className="mt-12 flex justify-center">
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-muted transition-all duration-300 hover:border-accent hover:text-accent"
              >
                Lihat Semua Proyek
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
