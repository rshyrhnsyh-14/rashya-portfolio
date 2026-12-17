import { RichText } from '@payloadcms/richtext-lexical/react'
import type { SerializedEditorState } from 'lexical'

import { cn } from '@/lib/cn'

/** Renderer konten rich text Lexical dari Payload ke halaman publik. */
export default function RichTextRenderer({
  data,
  className,
}: {
  data: unknown
  className?: string
}) {
  if (!data) return null

  return (
    <div className={cn('rich-text', className)}>
      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
      <RichText data={data as any as SerializedEditorState} />
    </div>
  )
}
