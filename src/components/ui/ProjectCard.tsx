import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

import { resolveMediaUrl, type MediaAsset } from '@/lib/queries'

export interface ProjectCardData {
  id: number | string
  title?: string | null
  slug?: string | null
  shortDescription?: string | null
  category?: string | null
  thumbnail?: string | number | MediaAsset | null
  technologies?: Array<{ id?: string | number; name?: string | null }> | null
}

/** Kartu proyek untuk grid featured dan halaman index. */
export default function ProjectCard({ project }: { project: ProjectCardData }) {
  const thumbnailUrl = resolveMediaUrl(project.thumbnail)
  const technologies = (project.technologies ?? [])
    .map((tech) => tech.name)
    .filter((name): name is string => Boolean(name))

  return (
    <Link
      href={`/projects/${project.slug ?? ''}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-surface transition-all duration-500 hover:border-accent/50 hover:shadow-[0_18px_50px_rgba(0,0,0,0.4)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-bg-secondary">
        {thumbnailUrl ? (
          <Image
            src={thumbnailUrl}
            alt={project.title ?? 'Thumbnail proyek'}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full items-center justify-center font-display text-4xl font-bold text-accent/25">
            {(project.title ?? '?').charAt(0)}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-center justify-between gap-3">
          {project.category && (
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
              {project.category}
            </span>
          )}
          <ArrowUpRight
            size={16}
            className="shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
          />
        </div>

        <h3 className="font-display text-xl font-semibold text-text transition-colors duration-300 group-hover:text-accent">
          {project.title}
        </h3>

        {project.shortDescription && (
          <p className="line-clamp-3 text-sm leading-relaxed text-muted">
            {project.shortDescription}
          </p>
        )}

        {technologies.length > 0 && (
          <ul className="mt-auto flex flex-wrap gap-1.5 pt-3">
            {technologies.slice(0, 5).map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-border/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Link>
  )
}
