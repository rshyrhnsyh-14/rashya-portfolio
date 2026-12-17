import type { Metadata } from 'next'

import Reveal from '@/components/fx/Reveal'
import ProjectCard, { type ProjectCardData } from '@/components/ui/ProjectCard'
import EmptyState from '@/components/ui/EmptyState'
import SectionHeading from '@/components/ui/SectionHeading'
import { getAllProjects } from '@/lib/queries'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Kumpulan proyek dan karya.',
  alternates: { canonical: '/projects' },
}

export default async function ProjectsIndexPage() {
  const result = await getAllProjects()
  const projects = (result?.docs ?? []) as unknown as ProjectCardData[]

  return (
    <div className="container-rashya pb-24 pt-40">
      <SectionHeading kicker="Portofolio" title="Semua Proyek" />

      <div className="mt-14">
        {projects.length === 0 ? (
          <EmptyState
            title="Belum ada proyek yang dipublikasikan"
            description="Proyek akan tampil di sini setelah ditambahkan melalui CMS dan dipublikasikan."
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <Reveal key={String(project.id)} delay={Math.min(index * 0.06, 0.4)}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
