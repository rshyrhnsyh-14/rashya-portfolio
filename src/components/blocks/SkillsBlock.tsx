import {
  Cloud,
  Code,
  Cpu,
  Database,
  Frame,
  GitBranch,
  Layers,
  Palette,
  PenTool,
  Sparkles,
  Terminal,
  type LucideIcon,
} from 'lucide-react'

import Reveal from '@/components/fx/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import type { HeadingSection } from '@/components/blocks/types'
import { getSkills } from '@/lib/queries'

const iconMap: Record<string, LucideIcon> = {
  code: Code,
  palette: Palette,
  database: Database,
  terminal: Terminal,
  figma: Frame,
  gitbranch: GitBranch,
  cloud: Cloud,
  cpu: Cpu,
  layers: Layers,
  pentool: PenTool,
}

function getIcon(name?: string | null): LucideIcon {
  if (!name) return Sparkles
  return iconMap[name.toLowerCase().replace(/[^a-z]/g, '')] ?? Sparkles
}

interface SkillData {
  id: number | string
  name?: string | null
  category?: string | null
  description?: string | null
  icon?: string | null
  proficiencyLabel?: string | null
}

/** Skills — dikelompokkan per kategori dari collection Skills. */
export default async function SkillsBlock({ section }: { section: HeadingSection }) {
  const result = await getSkills()
  if (!result || result.docs.length === 0) return null

  const skills = result.docs as unknown as SkillData[]

  // Kelompokkan per kategori, jaga urutan kemunculan kategori
  const categories = new Map<string, SkillData[]>()
  for (const skill of skills) {
    const category = skill.category?.trim() || 'Lainnya'
    const list = categories.get(category) ?? []
    list.push(skill)
    categories.set(category, list)
  }

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="container-rashya">
        <SectionHeading kicker="Keahlian" title={section.heading ?? 'Skills'} />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {[...categories.entries()].map(([category, items], categoryIndex) => (
            <Reveal key={category} delay={Math.min(categoryIndex * 0.1, 0.4)}>
              <div className="h-full rounded-2xl border border-border/70 bg-surface p-7">
                <p className="kicker mb-6">{category}</p>
                <ul className="flex flex-col gap-5">
                  {items.map((skill) => {
                    const Icon = getIcon(skill.icon)

                    return (
                      <li key={String(skill.id)} className="flex items-start gap-4">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border/60 bg-bg text-accent">
                          <Icon size={15} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                            <p className="text-sm font-semibold text-text">{skill.name}</p>
                            {skill.proficiencyLabel && (
                              <span className="rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-accent">
                                {skill.proficiencyLabel}
                              </span>
                            )}
                          </div>
                          {skill.description && (
                            <p className="mt-1 text-sm leading-relaxed text-muted">
                              {skill.description}
                            </p>
                          )}
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
