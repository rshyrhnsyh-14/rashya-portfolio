import Reveal from '@/components/fx/Reveal'

/** Heading section editorial: kicker mono kecil + judul display besar. */
export default function SectionHeading({
  kicker,
  title,
  align = 'left',
}: {
  kicker?: string
  title: string
  align?: 'left' | 'center'
}) {
  return (
    <Reveal>
      <div className={align === 'center' ? 'text-center' : 'text-left'}>
        {kicker && <p className="kicker mb-3">{kicker}</p>}
        <h2 className="font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
          {title}
        </h2>
        <div
          aria-hidden="true"
          className={`mt-5 h-px w-16 origin-left bg-accent/70 ${align === 'center' ? 'mx-auto' : ''}`}
        />
      </div>
    </Reveal>
  )
}
