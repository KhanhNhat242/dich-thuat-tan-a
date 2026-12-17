import type { CSSProperties, ReactNode } from 'react'

type Tone = 'white' | 'surface' | 'tint'
type Space = 'md' | 'lg' | 'xl'

// Padding dọc theo REQUIREMENTS mục 6.4: 60/96, 64/104, 72/112 px
const spaces: Record<Space, string> = {
  md: 'pt-15 pb-15 lg:pt-24 lg:pb-24',
  lg: 'pt-16 pb-16 lg:pt-26 lg:pb-26',
  xl: 'pt-18 pb-18 lg:pt-28 lg:pb-28',
}

export function Section({
  id,
  tone,
  from,
  space,
  joined = false,
  children,
}: {
  id: string
  tone: Tone
  from: Tone
  space: Space
  /** Cùng nền và cùng chủ đề với section trên: bỏ khoảng đệm đầu để hai phần đọc liền nhau */
  joined?: boolean
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`section-blend container-x ${spaces[space]} ${joined ? 'pt-0! lg:pt-0!' : ''}`}
      style={{ '--from': `var(--color-${from})`, '--to': `var(--color-${tone})` } as CSSProperties}
    >
      {children}
    </section>
  )
}
